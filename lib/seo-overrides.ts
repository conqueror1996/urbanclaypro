/**
 * Search titles and descriptions for product and category pages (what Google shows in results).
 * Invisible on the page itself. These take priority over CMS (Sanity) SEO fields, because several CMS
 * descriptions were copy-pasted from other products (e.g. the roof tile page described "brick cladding tiles").
 * Facts used here come from the product data: sizes, price ranges shown on the site, uses.
 * Keep titles under ~65 characters and descriptions under ~155.
 */
export type SeoOverride = { title: string; description: string };

export const PRODUCT_SEO: Record<string, SeoOverride> = {
    // ── Facade / wall cladding ─────────────────────────────────────────────
    'terracotta-panels/facade-panel': {
        title: 'Terracotta Facade Panel 300x600 mm – Rainscreen Tile | UrbanClay',
        description: 'Terracotta facade panels (300 x 600 x 18 mm) for ventilated rainscreen cladding on offices, homes and institutions. Dry-fixed on aluminium sub-frame. Get a quote.',
    },
    'brick-wall-tiles/precision-press-smooth-series': {
        title: 'Precision Press Smooth Brick Cladding Tiles 230x75 mm | UrbanClay',
        description: 'Smooth terracotta brick cladding tiles (230 x 75 x 18 mm) for facades, elevations and feature walls. ₹110–130/sq ft. Free samples, pan-India delivery.',
    },
    'brick-wall-tiles/precision-press-textured-series': {
        title: 'Precision Press Textured Brick Facade Tiles | UrbanClay',
        description: 'Textured clay brick facade tiles for elevations and exterior walls. ₹140–160/sq ft, kiln-fired natural clay, weatherproof. Free samples, pan-India delivery.',
    },
    'brick-wall-tiles/wirecut-brick-tile-kilnedge': {
        title: 'Wirecut Brick Cladding Tiles (KilnEdge) for Facades | UrbanClay',
        description: 'Wirecut brick cladding tiles with sharp edges: the exposed-brick look on any plastered wall. ₹150–195/sq ft. Free samples, pan-India delivery.',
    },
    'brick-wall-tiles/handmade-series-single-tone': {
        title: 'Handmade Brick Cladding Tiles – Single Tone | UrbanClay India',
        description: 'Handmade clay brick wall tiles (230 x 70 mm) for facades and interiors. ₹175–290/sq ft, kiln-fired, low maintenance. Free samples, pan-India delivery.',
    },
    'brick-wall-tiles/handmade-series': {
        title: 'Handmade Brick Tiles – Wild Colors Facade Cladding | UrbanClay',
        description: 'Multi-tone handmade brick cladding tiles (230 x 70 mm) for rustic facades and feature walls. ₹180–230/sq ft, kiln-fired clay. Free samples, pan-India delivery.',
    },
    'brick-wall-tiles/handmade-linear-series': {
        title: 'Handmade Linear Brick Tiles 300x55 mm | UrbanClay India',
        description: 'Long, slim handmade clay brick tiles (300 x 55 x 18 mm) for modern linear facades and feature walls. Kiln-fired and weatherproof. Free samples, pan-India delivery.',
    },
    'flexible-brick-tile/flexible-brick-tile': {
        title: 'Flexible Brick Tiles for Curved Walls & Round Columns | UrbanClay',
        description: 'Lightweight flexible brick tiles that bend around round columns, arches and curved walls. Real brick look, almost no load on the wall. Free samples.',
    },
    'exposed-bricks/elevation-bricks': {
        title: 'Wirecut Exposed Elevation Bricks 230x105x75 mm | UrbanClay',
        description: 'Wirecut exposed bricks (230 x 105 x 75 mm) for unplastered facades, compound walls and brick jaali. ₹22–29 per brick, 10–12% water absorption. Pan-India delivery.',
    },
    'custom-collection/capusule-brick': {
        title: 'Capsule Brick – 3D Textured Facade Brick | UrbanClay',
        description: 'Capsule-shaped clay brick (195 x 60 mm face) for textured 3D facade and feature-wall patterns. ₹28–35 per piece, kiln-fired. Free samples, pan-India delivery.',
    },
    'terracotta-jaalis/clay-breeze-blocks': {
        title: 'Terracotta Jaali / Clay Breeze Blocks 205x205 mm | UrbanClay',
        description: 'Terracotta jaali breeze blocks (205 x 205 x 60 mm) for ventilated facades, staircase screens and boundary walls. ₹40–90 per block. Free samples, pan-India delivery.',
    },
    'cement-jaali/concrete-breeze-block': {
        title: 'Concrete Breeze Blocks / Cement Jaali 200x200 mm | UrbanClay',
        description: 'Cement jaali breeze blocks (200 x 200 mm) for compound walls, parking and screen walls. Strong, low maintenance, modern patterns. Pan-India delivery from Mumbai.',
    },
    // ── Roof, ceiling, floor ───────────────────────────────────────────────
    'mangalore-roof-tiles/pressed-series': {
        title: 'Mangalore Roof Tiles – Pressed Clay Roofing Tiles | UrbanClay',
        description: 'Pressed Mangalore clay roof tiles for sloping roofs of homes, farmhouses and resorts. About 1.4 tiles per sq ft, ₹45–50 per tile. Pan-India delivery.',
    },
    'ceiling-tiles/designer-clay-celing-tile': {
        title: 'Clay Ceiling Tiles 12x8 inch – Designer Terracotta | UrbanClay',
        description: 'Designer terracotta ceiling tiles (300 x 200 mm) in 10 relief patterns, laid under Mangalore roof tiles for a cool, finished clay ceiling. Free samples.',
    },
    'premium-floor-tiles/pressed-floor-tile': {
        title: 'Terracotta Floor Tiles 300x300 mm – Pressed Clay | UrbanClay',
        description: 'Pressed terracotta floor tiles (300 x 300 mm) for verandahs, courtyards and heritage-style homes. ₹70–80 per tile, cool underfoot, natural clay. Pan-India delivery.',
    },
    'premium-floor-tiles/hexagonal-clay-floor-tile': {
        title: 'Hexagonal Terracotta Floor Tiles | UrbanClay India',
        description: 'Hexagonal clay floor tiles for patterned verandah, courtyard and cafe floors. ₹50–70 per tile, natural kiln-fired terracotta. Free samples, pan-India delivery.',
    },
};

export const CATEGORY_SEO: Record<string, SeoOverride> = {
    'terracotta-panels': {
        title: 'Terracotta Panels Collection – Ventilated Facade Cladding | UrbanClay',
        description: 'Terracotta rainscreen facade panels for commercial and residential buildings, dry-fixed on an aluminium sub-frame. Natural, non-combustible clay. Get a quote.',
    },
    'brick-wall-tiles': {
        title: 'Brick Cladding Tiles for Exterior & Interior Walls | UrbanClay',
        description: 'Real clay brick cladding tiles for facades, elevations and feature walls: wirecut, handmade, smooth and textured. From ₹110/sq ft. Free samples, pan-India delivery.',
    },
    'exposed-bricks': {
        title: 'Wirecut Exposed Bricks & Facing Bricks Collection | UrbanClay',
        description: 'Wirecut exposed bricks for unplastered facades, compound walls and brick jaali. From ₹22 per brick, low water absorption. Pan-India delivery from Mumbai.',
    },
    'terracotta-jaalis': {
        title: 'Terracotta Jaali & Clay Breeze Blocks for Facades | UrbanClay',
        description: 'Clay jaali breeze blocks for ventilated facades, staircase screens and boundary walls. Many designs, from ₹40 per block. Free samples, pan-India delivery.',
    },
    'cement-jaali': {
        title: 'Cement Jaali & Concrete Breeze Blocks | UrbanClay India',
        description: 'Concrete breeze blocks and cement jaali for compound walls, parking areas and screen walls. Strong, low maintenance, modern patterns. Pan-India delivery.',
    },
    'flexible-brick-tile': {
        title: 'Flexible Brick Tiles for Curved Walls & Columns | UrbanClay',
        description: 'Bendable brick tiles for round columns, arches and curved walls. Real brick look, lightweight, fast to fix. Free samples and delivery across India.',
    },
    'custom-collection': {
        title: 'Custom Clay Bricks & 3D Facade Bricks | UrbanClay India',
        description: 'Custom and 3D clay bricks such as the Capsule Brick for textured facades and feature walls. Kiln-fired natural clay. Free samples, pan-India delivery.',
    },
    'mangalore-roof-tiles': {
        title: 'Mangalore Roof Tiles & Clay Roofing Tiles | UrbanClay India',
        description: 'Mangalore clay roof tiles for sloping roofs of homes, farmhouses and resorts. Kiln-fired for cooler interiors, ₹45–50 per tile. Pan-India delivery.',
    },
    'ceiling-tiles': {
        title: 'Clay Ceiling Tiles – Terracotta Roof Ceiling | UrbanClay India',
        description: 'Designer terracotta ceiling tiles laid under Mangalore roof tiles: a finished clay ceiling that keeps rooms cooler. 10 relief patterns. Free samples.',
    },
    'premium-floor-tiles': {
        title: 'Terracotta Floor Tiles – Square & Hexagonal | UrbanClay India',
        description: 'Terracotta floor tiles for verandahs, courtyards and heritage homes: 300 x 300 mm pressed and hexagonal designs. Cool underfoot, natural clay. Pan-India delivery.',
    },
};

/** Look up a product by "category/slug" first, then by slug alone. */
export function productSeo(categorySlug: string | undefined, slug: string): SeoOverride | undefined {
    if (categorySlug && PRODUCT_SEO[`${categorySlug}/${slug}`]) return PRODUCT_SEO[`${categorySlug}/${slug}`];
    const hit = Object.entries(PRODUCT_SEO).find(([k]) => k.endsWith(`/${slug}`));
    return hit?.[1];
}

/** Journal articles that duplicate another (thinner, older copy -> fuller article). Used as canonical. */
export const JOURNAL_DUPLICATE_OF: Record<string, string> = {
    'brick-tiles-vs-natural-stone': 'brick-tiles-vs-natural-stone-comparison',
    'guide-exposed-brick-masonry': 'ultimate-guide-exposed-brick-masonry',
    'breeze-blocks-modern-homes-jaali': 'breeze-block-revival-modern-homes',
};
