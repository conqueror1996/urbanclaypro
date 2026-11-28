/**
 * Geo utilities for distance calculation and location matching.
 * Uses Haversine formula — no external API needed.
 */

export interface GeoPoint {
    lat: number;
    lng: number;
}

/**
 * Calculate the distance between two geographic points using the Haversine formula.
 * @returns Distance in kilometers
 */
export function haversineDistance(a: GeoPoint, b: GeoPoint): number {
    const R = 6371; // Earth's radius in km
    const dLat = toRad(b.lat - a.lat);
    const dLng = toRad(b.lng - a.lng);
    const sinLat = Math.sin(dLat / 2);
    const sinLng = Math.sin(dLng / 2);
    const h = sinLat * sinLat + Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * sinLng * sinLng;
    return R * 2 * Math.atan2(Math.sqrt(h), Math.sqrt(1 - h));
}

function toRad(deg: number): number {
    return deg * (Math.PI / 180);
}

/**
 * Estimate freight cost per sqft based on distance.
 * Uses a simple tiered model — adjust rates as needed.
 */
export function estimateFreightPerSqft(distanceKm: number): number {
    if (distanceKm <= 50) return 3;
    if (distanceKm <= 150) return 6;
    if (distanceKm <= 300) return 10;
    if (distanceKm <= 500) return 15;
    if (distanceKm <= 1000) return 22;
    return 30; // 1000km+
}

/**
 * Calculate margin percentage.
 */
export function calcMarginPercent(costPrice: number, sellingPrice: number): number {
    if (sellingPrice <= 0) return 0;
    return Math.round(((sellingPrice - costPrice) / sellingPrice) * 100);
}

/**
 * Calculate landed cost (manufacturer cost + freight + packaging).
 */
export function calcLandedCost(purchaseCost: number, distanceKm: number, packagingPerSqft: number = 3): number {
    return purchaseCost + estimateFreightPerSqft(distanceKm) + packagingPerSqft;
}

export interface ManufacturerMatch {
    manufacturerId: string;
    manufacturerName: string;
    city: string;
    distanceKm: number;
    purchaseCostPerSqft: number;
    freightPerSqft: number;
    landedCostPerSqft: number;
    rating: number;
    qualityScore: number;
    onTimeRate: number;
    leadTimeDays: number;
    capacitySqft: number;
    matchScore: number;
    estimatedMarginPercent: number;
    phone?: string;
    email?: string;
    sizesAvailable?: string[];
    colorsAvailable?: string[];
}

interface ManufacturerData {
    _id: string;
    name: string;
    city?: string;
    geoLocation?: { lat: number; lng: number };
    rating?: number;
    qualityScore?: number;
    onTimeDeliveryRate?: number;
    leadTimeDays?: number;
    capacity?: number;
    deliveryRadiusKm?: number;
    isActive?: boolean;
    phone?: string;
    email?: string;
    products?: Array<{
        product?: { _ref: string; title?: string };
        manualProductName?: string;
        purchaseCost?: number;
        sizesAvailable?: string[];
        colorsAvailable?: string[];
    }>;
}

/**
 * Score and rank manufacturers for a given lead.
 * 
 * Scoring weights:
 * - Distance (closer = better):    40%
 * - Cost (cheaper = better):       30%
 * - Rating (higher = better):      20%
 * - Reliability (on-time = better): 10%
 */
export function rankManufacturers(
    manufacturers: ManufacturerData[],
    clientLocation: GeoPoint,
    productName: string,
    sellingPricePerSqft: number = 120
): ManufacturerMatch[] {
    const matches: ManufacturerMatch[] = [];

    for (const mfr of manufacturers) {
        // Skip inactive
        if (mfr.isActive === false) continue;

        // Must have geo coordinates
        if (!mfr.geoLocation?.lat || !mfr.geoLocation?.lng) continue;

        // Find matching product & cost
        const matchedProduct = mfr.products?.find(p => {
            const refTitle = p.product?.title?.toLowerCase() || '';
            const manual = p.manualProductName?.toLowerCase() || '';
            const search = productName.toLowerCase();
            return refTitle.includes(search) || manual.includes(search) || search.includes(refTitle) || search.includes(manual);
        });

        // Use product-specific cost or skip if no product match and no general cost
        const purchaseCost = matchedProduct?.purchaseCost || 0;
        if (purchaseCost <= 0) continue;

        const distanceKm = Math.round(haversineDistance(clientLocation, mfr.geoLocation));

        // Check delivery radius (if set)
        if (mfr.deliveryRadiusKm && distanceKm > mfr.deliveryRadiusKm) continue;

        const freightPerSqft = estimateFreightPerSqft(distanceKm);
        const landedCostPerSqft = calcLandedCost(purchaseCost, distanceKm);
        const marginPercent = calcMarginPercent(landedCostPerSqft, sellingPricePerSqft);

        // Normalize scores to 0-1 range
        const distanceScore = 1 / (1 + distanceKm / 100); // 100km = 0.5, closer = higher
        const costScore = 1 / (1 + purchaseCost / 100);    // ₹100 = 0.5, cheaper = higher
        const ratingScore = (mfr.rating || 3) / 5;          // 1-5 → 0.2-1.0
        const reliabilityScore = (mfr.onTimeDeliveryRate || 70) / 100; // 0-100% → 0-1

        // Weighted composite score
        const matchScore = Math.round(
            (distanceScore * 0.4 + costScore * 0.3 + ratingScore * 0.2 + reliabilityScore * 0.1) * 100
        );

        matches.push({
            manufacturerId: mfr._id,
            manufacturerName: mfr.name,
            city: mfr.city || 'Unknown',
            distanceKm,
            purchaseCostPerSqft: purchaseCost,
            freightPerSqft,
            landedCostPerSqft,
            rating: mfr.rating || 0,
            qualityScore: mfr.qualityScore || 0,
            onTimeRate: mfr.onTimeDeliveryRate || 0,
            leadTimeDays: mfr.leadTimeDays || 0,
            capacitySqft: mfr.capacity || 0,
            matchScore,
            estimatedMarginPercent: marginPercent,
            phone: mfr.phone,
            email: mfr.email,
            sizesAvailable: matchedProduct?.sizesAvailable,
            colorsAvailable: matchedProduct?.colorsAvailable,
        });
    }

    // Sort by match score (highest first)
    matches.sort((a, b) => b.matchScore - a.matchScore);

    return matches;
}
