export interface InspirationItem {
    id: string;
    _key?: string;
    title: string;
    category: string;
    image: string;
    imageAssetId?: string;
    productName: string;
    productSlug: string;
    priceTag: string;
    size?: 'large' | 'medium' | 'small';
}

export const INSPIRATION_CATEGORIES = ['Exterior', 'Interior', 'Commercial', 'Landscape'] as const;

export const CLASSIC_PRODUCT_LINKS = [
    { label: 'Terracotta Panels', slug: 'terracotta-panels', priceTag: 'From ₹85/sqft' },
    { label: 'Exposed Brick Tiles', slug: 'exposed-brick', priceTag: 'From ₹45/sqft' },
    { label: 'Flexible Brick Tiles', slug: 'flexible-brick-tiles', priceTag: 'From ₹85/sqft' },
    { label: 'Handmade Brick Tiles', slug: 'handmade-brick-tiles', priceTag: 'From ₹120/sqft' },
    { label: 'Terracotta Jaali', slug: 'terracotta-jali', priceTag: 'From ₹180/sqft' },
    { label: 'All Classic Products', slug: 'products', priceTag: 'From ₹40/sqft' },
];

export const MODERN_PRODUCT_LINKS = [
    { label: 'Cultured Stone', slug: 'cultured-stone', priceTag: 'From ₹110/sqft' },
    { label: 'EarthCast Concrete Brick', slug: 'concrete-brick-tile', priceTag: 'From ₹85/sqft' },
    { label: 'Flexible Sheet Stone', slug: 'flexible-sheet', priceTag: 'From ₹95/sqft' },
    { label: 'Rope Weave 3D Panels', slug: 'rope-weave', priceTag: 'From ₹140/sqft' },
    { label: 'All Modern Products', slug: 'products', priceTag: 'From ₹85/sqft' },
];

export const CLAY_INSPIRATIONS: InspirationItem[] = [
    {
        id: 'villa-facade',
        title: 'Modern Villa Facade',
        category: 'Exterior',
        image: '/images/inspiration/villa-facade.jpg',
        productName: 'Terracotta Panels',
        productSlug: 'terracotta-panels',
        priceTag: 'From ₹85/sqft',
        size: 'large',
    },
    {
        id: 'living-room',
        title: 'Living Room Accent Wall',
        category: 'Interior',
        image: '/images/inspiration/living-room-brick.jpg',
        productName: 'Exposed Brick Tiles',
        productSlug: 'exposed-brick',
        priceTag: 'From ₹45/sqft',
        size: 'medium',
    },
    {
        id: 'restaurant',
        title: 'Restaurant Feature Wall',
        category: 'Commercial',
        image: '/images/inspiration/restaurant-brick.jpg',
        productName: 'Wirecut Brick Tiles',
        productSlug: 'exposed-brick',
        priceTag: 'From ₹40/sqft',
        size: 'medium',
    },
    {
        id: 'office-lobby',
        title: 'Corporate Office Lobby',
        category: 'Commercial',
        image: '/images/inspiration/office-lobby.jpg',
        productName: 'Flexible Brick Tiles',
        productSlug: 'flexible-brick-tiles',
        priceTag: 'From ₹65/sqft',
        size: 'medium',
    },
    {
        id: 'courtyard',
        title: 'Courtyard Privacy Screen',
        category: 'Landscape',
        image: '/images/inspiration/courtyard-jali.jpg',
        productName: 'Terracotta Jali',
        productSlug: 'terracotta-jali',
        priceTag: 'From ₹120/piece',
        size: 'large',
    },
    {
        id: 'bathroom',
        title: 'Spa Bathroom Floor',
        category: 'Interior',
        image: '/images/inspiration/bathroom-rustic.jpg',
        productName: 'Handmade Brick Tiles',
        productSlug: 'handmade-brick-tiles',
        priceTag: 'From ₹55/sqft',
        size: 'medium',
    },
    {
        id: 'hotel-wall',
        title: 'Hotel Reception Wall',
        category: 'Commercial',
        image: '/images/inspiration/hotel-stone-wall.jpg',
        productName: 'Wirecut Exposed Brick',
        productSlug: 'exposed-brick',
        priceTag: 'From ₹65/sqft',
        size: 'medium',
    },
    {
        id: 'penthouse',
        title: 'Penthouse Terrace',
        category: 'Exterior',
        image: '/images/inspiration/penthouse-terrace.jpg',
        productName: 'Brick Cladding',
        productSlug: 'exposed-brick',
        priceTag: 'From ₹45/sqft',
        size: 'medium',
    },
];

export const HYBRID_INSPIRATIONS: InspirationItem[] = [
    {
        id: 'modern-hotel',
        title: 'Boutique Hotel Lobby',
        category: 'Commercial',
        image: '/images/inspiration/modern-hotel-stone.jpg',
        productName: 'Cultured Stone',
        productSlug: 'cultured-stone',
        priceTag: 'From ₹110/sqft',
        size: 'large',
    },
    {
        id: 'modern-living',
        title: 'Penthouse Living Room',
        category: 'Interior',
        image: '/images/inspiration/modern-living-stone.jpg',
        productName: 'Flexible Stone Sheet',
        productSlug: 'flexible-sheet',
        priceTag: 'From ₹95/sqft',
        size: 'medium',
    },
    {
        id: 'modern-terrace',
        title: 'Rooftop Terrace Lounge',
        category: 'Exterior',
        image: '/images/inspiration/modern-terrace-stone.jpg',
        productName: 'EarthCast Stone Panels',
        productSlug: 'concrete-brick-tile',
        priceTag: 'From ₹85/sqft',
        size: 'medium',
    },
];

const CLASSIC_PILLAR_ROUTES = new Set([
    'terracotta-panels',
    'exposed-brick',
    'flexible-brick-tiles',
    'handmade-brick-tiles',
    'terracotta-jali',
    'terracotta-tiles-india',
]);

/**
 * Resolves a card link for Classic Look (clay) vs Modern Look (hybrid),
 * supporting pillar slugs, catalog slugs, and full paths.
 */
export function getInspirationHref(productSlug: string | undefined, range: 'clay' | 'hybrid'): string {
    const clean = (productSlug || '').trim().replace(/^\/+/, '');
    const stonePrefix = range === 'hybrid' ? '/stone-series' : '';

    if (!clean || clean === 'products') {
        return `${stonePrefix}/products`;
    }
    if (clean.startsWith('products/')) {
        return `${stonePrefix}/${clean}`;
    }
    if (range === 'clay' && CLASSIC_PILLAR_ROUTES.has(clean)) {
        return `/${clean}`;
    }
    return `${stonePrefix}/products/${clean}`;
}
