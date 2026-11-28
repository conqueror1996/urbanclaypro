/**
 * IndiaMART Supplier Discovery Engine
 * 
 * Automatically searches IndiaMART for manufacturers matching a product + location.
 * Uses Google Custom Search API (site:indiamart.com) for discovery.
 * Falls back to direct IndiaMART search URL parsing.
 * 
 * Flow:
 * 1. Lead comes in with product + city
 * 2. This module searches IndiaMART for suppliers
 * 3. Parses results → extracts company name, location, price hints, contact
 * 4. Shortlists top 3-4 by relevance
 * 5. Saves to Sanity as manufacturer documents (auto-discovered)
 * 6. Triggers procurement agent to contact them
 */

import { writeClient } from '@/sanity/lib/write-client';
import { CITIES, type CityData } from '@/lib/locations';

export interface DiscoveredSupplier {
    name: string;
    location: string;
    indiaMArtUrl: string;
    priceHint?: string;         // e.g. "₹80 - ₹120 / Square Feet"
    pricePerSqft?: number;      // Parsed number
    rating?: string;
    snippet: string;            // Search result snippet
    source: 'google' | 'indiamart';
}

/**
 * Search IndiaMART for suppliers via Google Custom Search API.
 * Free tier: 100 queries/day — more than enough for lead-based searches.
 * 
 * Setup: Get API key from https://console.cloud.google.com
 *        Create Custom Search Engine at https://cse.google.com
 *        Set it to search only indiamart.com
 * 
 * Env vars needed:
 *   GOOGLE_SEARCH_API_KEY — Google Custom Search JSON API key
 *   GOOGLE_SEARCH_ENGINE_ID — Custom Search Engine ID (cx)
 */
async function searchViaGoogle(
    product: string,
    city: string,
    maxResults: number = 8
): Promise<DiscoveredSupplier[]> {
    const apiKey = process.env.GOOGLE_SEARCH_API_KEY;
    const engineId = process.env.GOOGLE_SEARCH_ENGINE_ID;

    if (!apiKey || !engineId) {
        console.warn('⚠️ Google Search API not configured — falling back to IndiaMART direct');
        return [];
    }

    const query = `site:indiamart.com ${product} ${city} manufacturer supplier`;
    const url = `https://www.googleapis.com/customsearch/v1?key=${apiKey}&cx=${engineId}&q=${encodeURIComponent(query)}&num=${Math.min(maxResults, 10)}`;

    try {
        const res = await fetch(url, { signal: AbortSignal.timeout(10000) });
        if (!res.ok) {
            console.error('Google Search API error:', res.status, await res.text());
            return [];
        }

        const data = await res.json();
        const items = data.items || [];

        return items.map((item: any) => {
            const supplier = parseSearchResult(item.title, item.snippet, item.link);
            return supplier;
        }).filter((s: DiscoveredSupplier | null): s is DiscoveredSupplier => s !== null);
    } catch (error) {
        console.error('Google Search failed:', error);
        return [];
    }
}

/**
 * Fallback: Search IndiaMART directly via their search URL.
 * Fetches the search results page and extracts supplier info from the HTML.
 */
async function searchViaIndiaMART(
    product: string,
    city: string,
    maxResults: number = 8
): Promise<DiscoveredSupplier[]> {
    const searchUrl = `https://dir.indiamart.com/search.mp?ss=${encodeURIComponent(product)}&cq=${encodeURIComponent(city)}`;

    try {
        const res = await fetch(searchUrl, {
            headers: {
                'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
                'Accept': 'text/html,application/xhtml+xml',
            },
            signal: AbortSignal.timeout(10000),
        });

        if (!res.ok) return [];

        const html = await res.text();
        return parseIndiaMArtSearchHTML(html, maxResults);
    } catch (error) {
        console.error('IndiaMART direct search failed:', error);
        return [];
    }
}

/**
 * Parse a Google search result into a DiscoveredSupplier.
 */
function parseSearchResult(title: string, snippet: string, url: string): DiscoveredSupplier | null {
    // Skip non-supplier pages (blogs, buying guides, etc.)
    if (!url.includes('indiamart.com')) return null;
    if (url.includes('/proddetail/') || url.includes('/impcat/') || url.includes('/search.mp')) {
        // Product listing or category page — still useful
    }

    // Extract company name from title
    // IndiaMART titles are usually: "Product Name - Manufacturer Name, City"
    const titleParts = title.split(' - ');
    const companyPart = titleParts.length > 1 ? titleParts[titleParts.length - 1] : title;
    // Remove "IndiaMART" suffix
    const companyName = companyPart.replace(/\s*\|?\s*IndiaMART$/i, '').replace(/,\s*\w+$/i, '').trim();

    // Extract price hint from snippet
    const priceMatch = snippet.match(/₹\s*([\d,.]+)\s*[-–/]\s*(?:₹\s*)?([\d,.]+)?(?:\s*\/?\s*(?:sq\s*(?:ft|feet)|square\s*(?:ft|feet|foot)|piece|unit|nos|kg))?/i)
        || snippet.match(/([\d,.]+)\s*(?:rs|inr|₹)\s*(?:per|\/)\s*(?:sq\s*ft|piece|unit)/i);

    let priceHint = priceMatch ? priceMatch[0] : undefined;
    let pricePerSqft: number | undefined;

    if (priceMatch) {
        const firstNum = parseFloat(priceMatch[1].replace(/,/g, ''));
        if (!isNaN(firstNum) && firstNum > 10 && firstNum < 5000) {
            pricePerSqft = firstNum;
        }
    }

    // Also try to find price in format "Get Best Price"
    if (!priceHint && snippet.toLowerCase().includes('price')) {
        const pMatch = snippet.match(/(?:price|rate)[:\s]*₹?\s*([\d,.]+)/i);
        if (pMatch) {
            priceHint = `~₹${pMatch[1]}`;
            pricePerSqft = parseFloat(pMatch[1].replace(/,/g, ''));
        }
    }

    // Extract location from snippet or title
    const locationMatch = snippet.match(/(?:in|from|located|based)\s+(?:in\s+)?([A-Z][a-z]+(?:\s+[A-Z][a-z]+)?)/);
    const location = locationMatch ? locationMatch[1] : '';

    if (!companyName || companyName.length < 3) return null;

    return {
        name: companyName,
        location: location,
        indiaMArtUrl: url,
        priceHint,
        pricePerSqft,
        snippet: snippet.slice(0, 200),
        source: 'google',
    };
}

/**
 * Parse IndiaMART search results HTML to extract suppliers.
 */
function parseIndiaMArtSearchHTML(html: string, maxResults: number): DiscoveredSupplier[] {
    const suppliers: DiscoveredSupplier[] = [];

    // IndiaMART uses data attributes and class names for supplier cards
    // Extract using regex patterns (not full DOM parsing to keep it lightweight)
    const companyPattern = /class="[^"]*companyname[^"]*"[^>]*>([^<]+)</gi;
    const pricePattern = /class="[^"]*prc[^"]*"[^>]*>([^<]*₹[^<]+)</gi;
    const locationPattern = /class="[^"]*cityname[^"]*"[^>]*>([^<]+)</gi;
    const urlPattern = /href="(https?:\/\/[^"]*indiamart\.com\/[^"]+)"/gi;

    const companies: string[] = [];
    const prices: string[] = [];
    const locations: string[] = [];
    const urls: string[] = [];

    let match;
    while ((match = companyPattern.exec(html)) !== null) companies.push(match[1].trim());
    while ((match = pricePattern.exec(html)) !== null) prices.push(match[1].trim());
    while ((match = locationPattern.exec(html)) !== null) locations.push(match[1].trim());
    while ((match = urlPattern.exec(html)) !== null) {
        if (!urls.includes(match[1]) && match[1].includes('/proddetail/')) urls.push(match[1]);
    }

    for (let i = 0; i < Math.min(companies.length, maxResults); i++) {
        const priceText = prices[i] || '';
        const priceNum = parseFloat(priceText.replace(/[^\d.]/g, ''));

        suppliers.push({
            name: companies[i],
            location: locations[i] || '',
            indiaMArtUrl: urls[i] || '',
            priceHint: priceText || undefined,
            pricePerSqft: !isNaN(priceNum) && priceNum > 10 && priceNum < 5000 ? priceNum : undefined,
            snippet: '',
            source: 'indiamart',
        });
    }

    return suppliers;
}

/**
 * Rank discovered suppliers by relevance:
 * - Lower price = better
 * - Closer to client city = better
 * - Has price info = better (more transparent)
 */
function rankSuppliers(
    suppliers: DiscoveredSupplier[],
    clientCity: string
): DiscoveredSupplier[] {
    return suppliers
        .sort((a, b) => {
            let scoreA = 0, scoreB = 0;

            // Price: lower is better
            if (a.pricePerSqft && b.pricePerSqft) {
                scoreA += a.pricePerSqft < b.pricePerSqft ? 2 : 0;
                scoreB += b.pricePerSqft < a.pricePerSqft ? 2 : 0;
            }
            // Having a price at all is better
            if (a.pricePerSqft) scoreA += 1;
            if (b.pricePerSqft) scoreB += 1;

            // Location match: same city is better
            const clientLower = clientCity.toLowerCase();
            if (a.location.toLowerCase().includes(clientLower)) scoreA += 3;
            if (b.location.toLowerCase().includes(clientLower)) scoreB += 3;

            // Having a URL is better (can be contacted)
            if (a.indiaMArtUrl) scoreA += 1;
            if (b.indiaMArtUrl) scoreB += 1;

            return scoreB - scoreA;
        })
        // De-duplicate by company name
        .filter((supplier, index, arr) => {
            const lowerName = supplier.name.toLowerCase();
            return arr.findIndex(s => s.name.toLowerCase() === lowerName) === index;
        });
}

/**
 * Save discovered suppliers to Sanity as manufacturer documents.
 * Marks them as auto-discovered so admin can review.
 */
async function saveToSanity(
    suppliers: DiscoveredSupplier[],
    productName: string,
    clientCity: string,
    leadId?: string
): Promise<string[]> {
    const savedIds: string[] = [];

    for (const supplier of suppliers) {
        try {
            // Check if manufacturer already exists (by name, case-insensitive)
            const existing = await writeClient.fetch(
                `*[_type == "manufacturer" && lower(name) == $name][0]._id`,
                { name: supplier.name.toLowerCase() }
            );

            if (existing) {
                savedIds.push(existing);
                continue; // Already in our database
            }

            // Look up city coordinates from our database
            const citySlug = (supplier.location || clientCity).toLowerCase().replace(/\s+/g, '-');
            const knownCity = CITIES[citySlug];

            const doc = await writeClient.create({
                _type: 'manufacturer',
                name: supplier.name,
                location: supplier.location || clientCity,
                city: supplier.location || clientCity,
                isActive: true,
                range: 'both', // Default, admin can refine
                indiamartUrl: supplier.indiaMArtUrl || undefined,
                ...(knownCity?.coordinates ? {
                    geoLocation: {
                        _type: 'geopoint',
                        lat: knownCity.coordinates.lat,
                        lng: knownCity.coordinates.lng,
                    },
                } : {}),
                products: supplier.pricePerSqft ? [{
                    _type: 'productWithCost',
                    _key: `auto_${Date.now()}`,
                    manualProductName: productName,
                    purchaseCost: supplier.pricePerSqft,
                }] : [],
                performanceNotes: `Auto-discovered from IndiaMART on ${new Date().toLocaleDateString('en-IN')}.${supplier.priceHint ? ` Listed price: ${supplier.priceHint}` : ''} Source: ${supplier.source}. Needs admin review.`,
            });

            savedIds.push(doc._id);
            console.log(`💾 Saved new manufacturer: ${supplier.name} (${doc._id})`);
        } catch (error) {
            console.error(`Failed to save ${supplier.name}:`, error);
        }
    }

    return savedIds;
}

/**
 * MAIN FUNCTION: Auto-discover suppliers from IndiaMART for a product + city.
 * 
 * 1. Searches Google for IndiaMART listings
 * 2. Falls back to direct IndiaMART search
 * 3. Ranks by price + proximity
 * 4. Returns top 3-4 and saves to Sanity
 */
export async function discoverSuppliers(
    productName: string,
    clientCity: string,
    maxResults: number = 4,
    leadId?: string
): Promise<{
    suppliers: DiscoveredSupplier[];
    savedManufacturerIds: string[];
    source: string;
}> {
    console.log(`🔍 Discovering suppliers for "${productName}" near ${clientCity}...`);

    // Try Google Custom Search first
    let suppliers = await searchViaGoogle(productName, clientCity, maxResults * 2);
    let source = 'google';

    // Fallback to direct IndiaMART search
    if (suppliers.length < 2) {
        console.log('📡 Trying IndiaMART direct search...');
        const imSuppliers = await searchViaIndiaMART(productName, clientCity, maxResults * 2);
        suppliers = [...suppliers, ...imSuppliers];
        source = suppliers.length > 0 ? (imSuppliers.length > 0 ? 'indiamart+google' : 'google') : 'indiamart';
    }

    if (suppliers.length === 0) {
        // Last resort: broader search without city
        suppliers = await searchViaGoogle(productName, '', maxResults * 2);
        if (suppliers.length === 0) {
            suppliers = await searchViaIndiaMART(productName, '', maxResults * 2);
        }
        source = 'broad_search';
    }

    // Rank and shortlist
    const ranked = rankSuppliers(suppliers, clientCity);
    const shortlisted = ranked.slice(0, maxResults);

    console.log(`✅ Found ${suppliers.length} suppliers, shortlisted ${shortlisted.length} for "${productName}"`);

    // Save to Sanity
    const savedIds = await saveToSanity(shortlisted, productName, clientCity, leadId);

    return {
        suppliers: shortlisted,
        savedManufacturerIds: savedIds,
        source,
    };
}
