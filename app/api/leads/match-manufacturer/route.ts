import { NextResponse } from 'next/server';
import { writeClient } from '@/sanity/lib/write-client';
import { rankManufacturers, type GeoPoint } from '@/lib/geo-utils';
import { sendBulkProcurementInquiries } from '@/lib/procurement-agent';

export const dynamic = 'force-dynamic';

/**
 * POST /api/leads/match-manufacturer
 * 
 * Called after a lead is submitted. Finds the best manufacturers,
 * optionally auto-sends procurement inquiries.
 * 
 * Body: {
 *   leadId: string,
 *   productName: string,
 *   quantity: string,
 *   city: string,
 *   lat?: number,
 *   lng?: number,
 *   timeline?: string,
 *   autoContact?: boolean,     // If true, sends emails to top manufacturers
 *   sellingPrice?: number,     // Default ₹120/sqft
 *   maxManufacturers?: number, // Default 3
 * }
 */
export async function POST(request: Request) {
    try {
        // Auth check
        const authHeader = request.headers.get('authorization');
        const cronSecret = process.env.CRON_SECRET;
        const adminPassword = process.env.ADMIN_PASSWORD;

        // Allow from server actions (no auth needed if internal), cron, or admin
        const isInternal = request.headers.get('x-internal-call') === 'true';
        const isCron = authHeader === `Bearer ${cronSecret}`;
        const isAdmin = authHeader === `Bearer ${adminPassword}`;

        if (!isInternal && !isCron && !isAdmin) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const body = await request.json();
        const {
            leadId,
            productName,
            quantity,
            city,
            lat,
            lng,
            timeline,
            autoContact = false,
            sellingPrice = 120,
            maxManufacturers = 3,
            specificRequirements,
        } = body;

        if (!productName || !city) {
            return NextResponse.json({ error: 'productName and city are required' }, { status: 400 });
        }

        // Resolve client location
        let clientLocation: GeoPoint;
        if (lat && lng) {
            clientLocation = { lat, lng };
        } else {
            // Fallback: look up city from locations database
            const { CITIES } = await import('@/lib/locations');
            const citySlug = city.toLowerCase().replace(/\s+/g, '-');
            const knownCity = CITIES[citySlug];
            if (knownCity?.coordinates) {
                clientLocation = knownCity.coordinates;
            } else {
                // Default to Mumbai if city not found
                clientLocation = { lat: 19.076, lng: 72.8777 };
            }
        }

        // Fetch all active manufacturers from Sanity
        const manufacturers = await writeClient.fetch(`
            *[_type == "manufacturer" && isActive != false] {
                _id,
                name,
                city,
                geoLocation,
                rating,
                qualityScore,
                onTimeDeliveryRate,
                leadTimeDays,
                capacity,
                deliveryRadiusKm,
                isActive,
                phone,
                email,
                products[] {
                    "product": product-> { _id, title },
                    manualProductName,
                    purchaseCost,
                    sizesAvailable,
                    colorsAvailable
                }
            }
        `);

        // Run matching engine
        const matches = rankManufacturers(
            manufacturers,
            clientLocation,
            productName,
            sellingPrice
        );

        const topMatches = matches.slice(0, maxManufacturers);

        // Auto-contact manufacturers if requested
        let procurementResult = null;
        if (autoContact && leadId && topMatches.length > 0) {
            procurementResult = await sendBulkProcurementInquiries(
                topMatches,
                {
                    leadId,
                    productName,
                    quantity: quantity || 'To be confirmed',
                    deliveryCity: city,
                    timeline,
                    specificRequirements,
                },
                maxManufacturers
            );
        }

        // Update lead with matched manufacturers info
        if (leadId) {
            await writeClient.patch(leadId).set({
                matchedManufacturers: topMatches.map(m => ({
                    _key: m.manufacturerId,
                    manufacturerId: m.manufacturerId,
                    name: m.manufacturerName,
                    city: m.city,
                    distanceKm: m.distanceKm,
                    costPerSqft: m.purchaseCostPerSqft,
                    landedCost: m.landedCostPerSqft,
                    matchScore: m.matchScore,
                    marginPercent: m.estimatedMarginPercent,
                })),
            }).commit().catch(err => {
                // Field may not exist in schema yet — just log
                console.warn('Could not update lead with matches:', err.message);
            });
        }

        return NextResponse.json({
            success: true,
            totalManufacturers: manufacturers.length,
            matchesFound: matches.length,
            topMatches: topMatches.map(m => ({
                name: m.manufacturerName,
                city: m.city,
                distanceKm: m.distanceKm,
                costPerSqft: m.purchaseCostPerSqft,
                freightPerSqft: m.freightPerSqft,
                landedCostPerSqft: m.landedCostPerSqft,
                marginPercent: m.estimatedMarginPercent,
                matchScore: m.matchScore,
                rating: m.rating,
                leadTimeDays: m.leadTimeDays,
                sizesAvailable: m.sizesAvailable,
                colorsAvailable: m.colorsAvailable,
            })),
            procurement: procurementResult,
        });
    } catch (error) {
        console.error('❌ Manufacturer matching error:', error);
        return NextResponse.json(
            { error: 'Failed to match manufacturers', details: String(error) },
            { status: 500 }
        );
    }
}
