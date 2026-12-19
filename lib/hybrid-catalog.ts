import { Product, Project } from './types';

/**
 * Flagship catalog definitions for Modern Look (urbanclay.in).
 * Serves as rich structured fallback when the Hybrid Sanity dataset does not yet
 * contain product/project entries, ensuring zero 404s, complete schema/GEO data,
 * and rich user/crawler experiences across /products, /products/[...slug],
 * /projects, /llms.txt, and /sitemap.xml.
 */

export interface HybridCollectionFallback {
    _id: string;
    title: string;
    slug: string;
    description: string;
    bottomContent: string;
    imageUrl: string;
    filterTags: string[];
    seo: {
        metaTitle: string;
        metaDescription: string;
        keywords: string[];
        openGraphImage: string;
        openGraphImages: string[];
    };
}

export const HYBRID_COLLECTIONS: HybridCollectionFallback[] = [
    {
        _id: 'hybrid-cat-cultured-stone',
        title: 'Cultured Stone',
        slug: 'cultured-stone',
        description:
            'Factory-cast engineered fieldstone and ledgestone panels — 60% lighter than quarried natural stone, ±1mm calibrated thickness, UV-stable mineral pigments, and zero efflorescence.',
        bottomContent:
            'UrbanClay Stone Series Cultured Stone panels replicate rough-hewn natural fieldstone, stacked slate, and splitface limestone at 45–55 kg/m² weight (versus 110+ kg/m² natural stone). Rated ≥17 MPa compressive strength, <10% water absorption, 50+ freeze-thaw cycles, and 500-hour ASTM B117 coastal salt-spray resistance. Priced from ₹110–₹160/sqft pan-India with free architect sample kits.',
        imageUrl: '/images/products/hybrid/cultured_stone.png',
        filterTags: ['Cultured Stone', 'cultured-stone', 'Engineered Stone', 'engineered-stone'],
        seo: {
            metaTitle: 'Cultured Stone Panels India | Engineered Stone Cladding | UrbanClay Stone Series',
            metaDescription:
                'Factory-cast Cultured Stone cladding panels in India from ₹110/sqft. 60% lighter than natural stone, UV-stable mineral pigments, 50+ year life. Pan-India architect supply.',
            keywords: [
                'cultured stone india',
                'cultured stone cladding price',
                'engineered stone panels india',
                'manufactured stone veneer india',
                'artificial stone wall cladding',
                'villa exterior stone cladding',
                'boundary wall stone cladding india',
            ],
            openGraphImage: 'https://claytile.in/images/products/hybrid/cultured_stone.png',
            openGraphImages: [
                'https://claytile.in/images/products/hybrid/cultured_stone.png',
                'https://claytile.in/images/hybrid-facade-hero.jpg',
            ],
        },
    },
    {
        _id: 'hybrid-cat-earthcast',
        title: 'EarthCast Concrete Brick Tile',
        slug: 'concrete-brick-tile',
        description:
            'Precision-cast concrete brick tiles with crisp architectural edges, uniform grey and stone coursing, ≥20 MPa compressive strength, and zero efflorescence.',
        bottomContent:
            'EarthCast Brick Tiles deliver an industrial-modern exposed masonry look without the salt leaching or dimensional variance of kiln-baked clay bricks. Measuring 230×75×20mm (38–48 kg/m²) with <8% water absorption and integral mineral oxide colour, EarthCast is ideal for corporate lobbies, IT campuses, hospitality interiors, and modern residential facades. Priced ₹85–₹130/sqft.',
        imageUrl: '/images/products/hybrid/earthcast.webp',
        filterTags: ['EarthCast', 'concrete-brick-tile', 'Concrete Wall Panels', 'concrete-wall-panels'],
        seo: {
            metaTitle: 'EarthCast Concrete Brick Tiles | Engineered Brick Cladding | UrbanClay Stone Series',
            metaDescription:
                'EarthCast precision-cast concrete brick tiles from ₹85/sqft. Crisp edges, zero efflorescence, ≥20 MPa strength for modern offices, retail & exterior facades pan-India.',
            keywords: [
                'concrete brick tiles india',
                'earthcast brick tile',
                'engineered concrete brick cladding',
                'grey concrete brick wall tiles',
                'industrial exposed brick concrete',
                'modern concrete facade tiles india',
            ],
            openGraphImage: 'https://claytile.in/images/products/hybrid/earthcast.webp',
            openGraphImages: ['https://claytile.in/images/products/hybrid/earthcast.webp'],
        },
    },
    {
        _id: 'hybrid-cat-flexible-sheet',
        title: 'Flexible Sheet Stone Veneer',
        slug: 'flexible-sheet',
        description:
            'Ultra-thin (8–12mm, 12–18 kg/m²) fiberglass-mesh engineered stone sheets built to wrap tight curves, columns, arches, and high-rise ceilings with adhesive-only fixings.',
        bottomContent:
            'Flexible Sheet Stone eliminates heavy stone scaffolding on curved architectural forms. Weighing only 12–18 kg/m², each sheet bends around radii down to 50cm and bonds directly to concrete, drywall, plywood, or existing tiles with C2TE flexible polymer adhesive. Ideal for commercial high-rises, column wraps, curved reception desks, and soffits. Priced ₹95–₹140/sqft.',
        imageUrl: '/images/products/hybrid/flexible-sheet.webp',
        filterTags: ['Flexible Sheet', 'flexible-sheet', 'Modern Cladding', 'modern-cladding'],
        seo: {
            metaTitle: 'Flexible Stone Sheets | Curved Wall Stone Veneer India | UrbanClay Stone Series',
            metaDescription:
                'Ultra-lightweight Flexible Stone Sheets (12–18 kg/m²) from ₹95/sqft. Wraps columns, curves & arches without structural load. Direct adhesive install pan-India.',
            keywords: [
                'flexible stone veneer india',
                'flexible stone sheets price',
                'curved wall stone cladding',
                'column wrap stone veneer',
                'thin stone cladding sheets india',
                'lightweight exterior stone sheet',
            ],
            openGraphImage: 'https://claytile.in/images/products/hybrid/flexible-sheet.webp',
            openGraphImages: ['https://claytile.in/images/products/hybrid/flexible-sheet.webp'],
        },
    },
    {
        _id: 'hybrid-cat-rope-weave',
        title: 'Rope Weave Stone Panels',
        slug: 'rope-weave',
        description:
            'Three-dimensional woven-relief engineered concrete panels designed for high-impact interior feature walls, boutique hospitality suites, and luxury lobbies.',
        bottomContent:
            'Rope Weave combines precision architectural moulding with deep tactile shadow lines (30–40mm relief depth, 300×300mm modular format, ≥17 MPa strength). Engineered with high-density cementitious composite and mineral oxide pigments for scratch-resistant, maintenance-free luxury feature walls across hotels, boardrooms, and penthouses. Priced ₹140–₹180/sqft.',
        imageUrl: '/images/products/hybrid/rope-knit.webp',
        filterTags: ['Rope Weave', 'rope-weave'],
        seo: {
            metaTitle: 'Rope Weave 3D Stone Panels | Textured Wall Cladding India | UrbanClay Stone Series',
            metaDescription:
                '3D woven-texture engineered stone panels from ₹140/sqft. Modular 300×300mm architectural relief tiles for luxury hotel lobbies, boardrooms & feature walls.',
            keywords: [
                'rope weave stone panels',
                '3d textured stone cladding india',
                'woven concrete wall panels',
                'luxury feature wall cladding india',
                'hotel lobby textured wall panels',
            ],
            openGraphImage: 'https://claytile.in/images/products/hybrid/rope-knit.webp',
            openGraphImages: ['https://claytile.in/images/products/hybrid/rope-knit.webp'],
        },
    },
];

export const HYBRID_PRODUCTS: Product[] = [
    {
        _id: 'hybrid-prod-cultured-stone',
        title: 'Cultured Stone Fieldstone Panels',
        sku: 'UC-MOD-CS-01',
        slug: 'cultured-stone-panels',
        subtitle: '60% Lighter Natural Fieldstone Replica',
        tag: 'Engineered Stone',
        category: {
            title: 'Cultured Stone',
            slug: 'cultured-stone',
            description: HYBRID_COLLECTIONS[0].description,
        },
        range: 'hybrid',
        priceTier: 'Mid-Range',
        priceRange: '₹110 - ₹160/sqft',
        description:
            'UrbanClay Stone Series Cultured Stone Panels deliver the rugged character of quarried fieldstone and ledgestone at 45–55 kg/m² — 60% lighter than natural stone with ±1mm backing calibration. Cast with UV-stable iron oxide mineral pigments for zero fading across 25+ years and rated for 500-hour coastal salt spray.',
        distinctiveCharacter:
            'Factory-cast Portland cement composite reinforced with mineral aggregates, designed for Indian monsoons, high UV exposure, and rapid mortar-bed installation on villas, IT campuses, and boundary walls.',
        imageUrl: '/images/products/hybrid/cultured_stone.png',
        images: [
            '/images/products/hybrid/cultured_stone.png',
            '/images/hybrid-facade-hero.jpg',
            '/images/inspiration/modern-living-stone.jpg',
        ],
        specs: {
            size: 'Random Coursed (100–450mm × 50–250mm)',
            thickness: '25–35mm',
            weight: '45–55 kg/m²',
            waterAbsorption: '< 10%',
            compressiveStrength: '≥ 17 MPa (25 MPa Batch Peak)',
            firingTemperature: 'Controlled Ambient/Steam Cured',
            application: 'Villa Facades, Boundary Walls, Resort Exteriors & Feature Walls',
        },
        variants: [
            {
                _key: 'nordic-slate',
                slug: 'nordic-slate-fieldstone',
                name: 'Nordic Slate Fieldstone',
                color: 'Charcoal Grey',
                family: 'Fieldstone',
                imageUrl: '/images/products/hybrid/cultured_stone.png',
                gallery: ['/images/products/hybrid/cultured_stone.png', '/images/inspiration/modern-hotel-stone.jpg'],
                badge: 'Architect Choice',
                seo: {
                    metaTitle: 'Nordic Slate Cultured Stone Panels | UrbanClay Stone Series',
                    metaDescription: 'Nordic Slate Charcoal Fieldstone engineered stone cladding from ₹110/sqft. 60% lighter than natural slate.',
                },
            },
            {
                _key: 'ash-limestone',
                slug: 'ash-limestone-ledgestone',
                name: 'Ash Limestone Ledgestone',
                color: 'Warm Grey / Sandstone',
                family: 'Ledgestone',
                imageUrl: '/images/inspiration/modern-terrace-stone.jpg',
                badge: 'Villa Exterior',
            },
            {
                _key: 'basalt-splitface',
                slug: 'basalt-splitface-monolith',
                name: 'Basalt Splitface Monolith',
                color: 'Graphite Black',
                family: 'Monolith',
                imageUrl: '/images/inspiration/modern-living-stone.jpg',
                badge: 'High-Rise Approved',
            },
        ],
        faq: [
            {
                question: 'How is UrbanClay Cultured Stone different from natural quarried stone?',
                answer: 'UrbanClay Cultured Stone weighs 45–55 kg/m² (60% lighter than 110+ kg/m² quarried stone), costs 40–60% less installed (₹110–₹160/sqft vs ₹250–₹2000/sqft), has uniform ±1mm calibrated backs for fast laying, and requires zero periodic sealing.',
            },
            {
                question: 'Will Cultured Stone fade in strong Indian sunlight or coastal rain?',
                answer: 'No. We blend iron oxide mineral pigments integrally throughout the cementitious matrix rather than surface painting. It passes 50+ freeze-thaw cycles and 500-hour ASTM B117 salt-spray testing for Mumbai, Goa, and Chennai coastal buildings.',
            },
            {
                question: 'What is the minimum order and delivery timeline for Cultured Stone?',
                answer: 'Standard dispatch covers pan-India orders starting at 50 sqft, with Mumbai dispatch in 24 hours and major metros (Delhi NCR, Bengaluru, Hyderabad, Chennai, Pune, Ahmedabad) delivered in 2–5 working days.',
            },
        ],
        seo: HYBRID_COLLECTIONS[0].seo,
    },
    {
        _id: 'hybrid-prod-earthcast',
        title: 'EarthCast Concrete Brick Tile',
        sku: 'UC-MOD-EC-02',
        slug: 'earthcast-concrete-brick-tile',
        subtitle: 'Precision Architectural Concrete Brick',
        tag: 'Concrete Brick',
        category: {
            title: 'EarthCast Concrete Brick Tile',
            slug: 'concrete-brick-tile',
            description: HYBRID_COLLECTIONS[1].description,
        },
        range: 'hybrid',
        priceTier: 'Mid-Range',
        priceRange: '₹85 - ₹130/sqft',
        description:
            'EarthCast Concrete Brick Tiles combine clean monochrome modernism with crisp 230×75×20mm precision. Engineered for zero efflorescence, zero salt leaching, and ≥20 MPa compressive strength across commercial offices, F&B hospitality spaces, and contemporary exteriors.',
        distinctiveCharacter:
            'High-density cast concrete brick tile engineered for minimal water absorption (<8%) and razor-sharp shadow lines without warping or firing distortion.',
        imageUrl: '/images/products/hybrid/earthcast.webp',
        images: ['/images/products/hybrid/earthcast.webp', '/images/hybrid-stone-detail.jpg'],
        specs: {
            size: '230 × 75mm (Modular Thin Brick)',
            thickness: '20–28mm',
            weight: '38–48 kg/m²',
            waterAbsorption: '< 8%',
            compressiveStrength: '≥ 20 MPa',
            firingTemperature: 'Steam-Cured Concrete Composite',
            application: 'Office Lobbies, IT Parks, Cafe Interiors & Modern Facades',
        },
        variants: [
            {
                _key: 'raw-concrete-ash',
                slug: 'raw-concrete-ash',
                name: 'Raw Concrete Ash',
                color: 'Concrete Grey',
                family: 'EarthCast Smooth',
                imageUrl: '/images/products/hybrid/earthcast.webp',
                badge: 'Best Seller',
            },
            {
                _key: 'sandblasted-graphite',
                slug: 'sandblasted-graphite',
                name: 'Sandblasted Graphite',
                color: 'Dark Slate',
                family: 'EarthCast Textured',
                imageUrl: '/images/hybrid-stone-detail.jpg',
                badge: 'Commercial Grade',
            },
        ],
        faq: [
            {
                question: 'Why choose EarthCast Concrete Brick Tile over traditional clay brick?',
                answer: 'EarthCast gives you contemporary architectural greys, charcoal, and sand tones with zero efflorescence (no white salt streaks), higher dimensional accuracy (±1mm), and clean polymer-adhesive compatibility from ₹85/sqft.',
            },
            {
                question: 'Can EarthCast tiles be installed in wet or exterior areas?',
                answer: 'Yes. With <8% water absorption and ≥20 MPa compressive strength, EarthCast performs reliably on exterior facades, compound walls, and high-humidity interiors when bonded with C2TE adhesive.',
            },
        ],
        seo: HYBRID_COLLECTIONS[1].seo,
    },
    {
        _id: 'hybrid-prod-flexible-sheet',
        title: 'Flexible Sheet Stone Veneer',
        sku: 'UC-MOD-FS-03',
        slug: 'flexible-sheet-stone-veneer',
        subtitle: 'Ultra-Thin Bendable Stone Cladding (8–12mm)',
        tag: 'Flexible Sheet',
        category: {
            title: 'Flexible Sheet Stone Veneer',
            slug: 'flexible-sheet',
            description: HYBRID_COLLECTIONS[2].description,
        },
        range: 'hybrid',
        priceTier: 'Mid-Range',
        priceRange: '₹95 - ₹140/sqft',
        description:
            'Ultra-thin 8–12mm engineered stone veneer laminated onto high-tensile fiberglass mesh. Weighing just 12–18 kg/m², Flexible Sheet Stone wraps columns, curved walls, arches, and ceiling soffits down to a 50cm radius using direct adhesive bond.',
        distinctiveCharacter:
            'Designed for retrofits over existing plaster or tiles and complex curved commercial elevations where heavy quarried stone is structurally impossible.',
        imageUrl: '/images/products/hybrid/flexible-sheet.webp',
        images: ['/images/products/hybrid/flexible-sheet.webp', '/images/inspiration/modern-hotel-stone.jpg'],
        specs: {
            size: '300 × 600mm (Sheet Format)',
            thickness: '8–12mm',
            weight: '12–18 kg/m²',
            waterAbsorption: '< 12% (Hydrophobic Sealer Ready)',
            compressiveStrength: '≥ 15 MPa',
            firingTemperature: 'Fiber-Mesh Laminated Composite',
            application: 'Curved Walls, Circular Columns, Arches, Ceilings & High-Rise Retrofits',
        },
        variants: [
            {
                _key: 'flexible-graphite',
                slug: 'flexible-graphite-slate',
                name: 'Flexible Graphite Slate',
                color: 'Slate Grey',
                family: 'Flexible Veneer',
                imageUrl: '/images/products/hybrid/flexible-sheet.webp',
                badge: 'Curved Surfaces',
            },
            {
                _key: 'warm-sandstone-flex',
                slug: 'warm-sandstone-flex',
                name: 'Warm Sandstone Flex',
                color: 'Sandstone',
                family: 'Flexible Veneer',
                imageUrl: '/images/inspiration/modern-terrace-stone.jpg',
                badge: '12–18 kg/m²',
            },
        ],
        faq: [
            {
                question: 'How tight a curve can Flexible Sheet Stone wrap?',
                answer: 'UrbanClay Flexible Sheet Stone safely wraps cylindrical columns and curved walls with a radius as tight as 50cm using flexible C2TE polymer adhesive.',
            },
            {
                question: 'Does Flexible Sheet Stone require mechanical anchors?',
                answer: 'For standard interior walls, ceilings, and exterior facades up to G+3, direct polymer adhesive bond suffices due to the ultra-low 12–18 kg/m² dead load. Above G+4, we specify supplementary mechanical fixings.',
            },
        ],
        seo: HYBRID_COLLECTIONS[2].seo,
    },
    {
        _id: 'hybrid-prod-rope-weave',
        title: 'Rope Weave 3D Stone Panels',
        sku: 'UC-MOD-RW-04',
        slug: 'rope-weave-stone-panels',
        subtitle: 'Tactile Woven-Relief Architectural Panels',
        tag: '3D Relief Panel',
        category: {
            title: 'Rope Weave Stone Panels',
            slug: 'rope-weave',
            description: HYBRID_COLLECTIONS[3].description,
        },
        range: 'hybrid',
        priceTier: 'Premium',
        priceRange: '₹140 - ₹180/sqft',
        description:
            'Sculptural woven-rope pattern relief panels cast in high-density engineered concrete composite. Modular 300×300mm units with 30–40mm deep texture create dramatic shadow geometry for luxury hotel lobbies, reception backdrops, and bespoke penthouse interiors.',
        distinctiveCharacter:
            'High-relief geometric stone textile engineered for effortless seamless tiling and dramatic grazing LED illumination.',
        imageUrl: '/images/products/hybrid/rope-knit.webp',
        images: ['/images/products/hybrid/rope-knit.webp', '/images/inspiration/modern-living-stone.jpg'],
        specs: {
            size: '300 × 300mm Modular',
            thickness: '30–40mm',
            weight: '50–60 kg/m²',
            waterAbsorption: '< 10%',
            compressiveStrength: '≥ 17 MPa',
            firingTemperature: 'High-Density Precision Cast',
            application: 'Luxury Hotel Lobbies, Corporate Boardrooms, Penthouse Feature Walls',
        },
        variants: [
            {
                _key: 'carved-travertine-weave',
                slug: 'carved-travertine-weave',
                name: 'Carved Travertine Weave',
                color: 'Warm Limestone',
                family: 'Rope Weave',
                imageUrl: '/images/products/hybrid/rope-knit.webp',
                badge: 'Signature Texture',
            },
            {
                _key: 'obsidian-knit-panel',
                slug: 'obsidian-knit-panel',
                name: 'Obsidian Knit Panel',
                color: 'Deep Charcoal',
                family: 'Rope Weave',
                imageUrl: '/images/inspiration/modern-hotel-stone.jpg',
                badge: 'Luxury Hospitality',
            },
        ],
        faq: [
            {
                question: 'Where are Rope Weave engineered panels typically specified?',
                answer: 'Architects primarily specify Rope Weave for five-star hotel lobbies, corporate executive suites, luxury showroom backdrops, and residential double-height feature walls lit by linear grazing light.',
            },
            {
                question: 'Can Rope Weave panels be rotated to create custom geometric patterns?',
                answer: 'Yes. Each 300×300mm module can be rotated 90° during mortar-bed installation to produce woven herringbone, basketweave, or continuous linear relief compositions.',
            },
        ],
        seo: HYBRID_COLLECTIONS[3].seo,
    },
];

export const HYBRID_PROJECTS: Project[] = [
    {
        title: 'Andheri Penthouse Stone Atrium',
        slug: 'andheri-penthouse-stone-atrium',
        location: 'Mumbai, Maharashtra',
        type: 'Luxury Residential Interior',
        description:
            'Double-height feature wall clad in Cultured Stone Ash Limestone and Nordic Slate panels with concealed linear grazing lighting. Total 1,850 sqft completed in 4 days with zero dust or structural load concerns.',
        imageUrl: '/images/inspiration/modern-living-stone.jpg',
        gallery: ['/images/inspiration/modern-living-stone.jpg', '/images/products/hybrid/cultured_stone.png'],
        productsUsed: [
            { title: 'Cultured Stone Fieldstone Panels', slug: 'cultured-stone-panels', category: 'cultured-stone', imageUrl: '/images/products/hybrid/cultured_stone.png' },
        ],
    },
    {
        title: 'Assagao Monolith Villa Terrace',
        slug: 'assagao-monolith-villa-terrace',
        location: 'North Goa, Goa',
        type: 'Hospitality & Luxury Villa',
        description:
            'Coastal resort facade engineered with salt-spray-resistant Cultured Stone panels and Flexible Sheet curved soffits designed for heavy Goan monsoons without algae staining.',
        imageUrl: '/images/inspiration/modern-terrace-stone.jpg',
        gallery: ['/images/inspiration/modern-terrace-stone.jpg', '/images/hybrid-facade-hero.jpg'],
        productsUsed: [
            { title: 'Cultured Stone Fieldstone Panels', slug: 'cultured-stone-panels', category: 'cultured-stone', imageUrl: '/images/products/hybrid/cultured_stone.png' },
            { title: 'Flexible Sheet Stone Veneer', slug: 'flexible-sheet-stone-veneer', category: 'flexible-sheet', imageUrl: '/images/products/hybrid/flexible-sheet.webp' },
        ],
    },
    {
        title: 'BKC Executive Hospitality Lobby',
        slug: 'bkc-executive-hospitality-lobby',
        location: 'Mumbai, Maharashtra',
        type: 'Commercial & Hospitality',
        description:
            'Monumental reception spine blending Rope Weave 3D panels and EarthCast concrete brick tiles for a zero-efflorescence monochrome architectural statement.',
        imageUrl: '/images/inspiration/modern-hotel-stone.jpg',
        gallery: ['/images/inspiration/modern-hotel-stone.jpg', '/images/products/hybrid/rope-knit.webp'],
        productsUsed: [
            { title: 'Rope Weave 3D Stone Panels', slug: 'rope-weave-stone-panels', category: 'rope-weave', imageUrl: '/images/products/hybrid/rope-knit.webp' },
            { title: 'EarthCast Concrete Brick Tile', slug: 'earthcast-concrete-brick-tile', category: 'concrete-brick-tile', imageUrl: '/images/products/hybrid/earthcast.webp' },
        ],
    },
];

/** Resolve a Modern Look collection by exact slug or alias (used by /products/[slug]) */
export function findHybridCollection(slug: string): HybridCollectionFallback | undefined {
    // Exact names only. Loose keyword matching ("flexible", "concrete", "sheet") used to pull
    // Clay slugs such as flexible-brick-tile or concrete-breeze-block into Stone pages.
    const clean = slug.toLowerCase();
    const direct = HYBRID_COLLECTIONS.find(c => c.slug === clean);
    if (direct) return direct;
    const aliases: Record<string, number> = {
        'cultured-stone-panels': 0,
        'engineered-stone': 0,
        'earthcast': 1,
        'earthcast-brick-tile': 1,
        'earthcast-concrete-brick-tile': 1,
        'flexible-stone-sheet': 2,
        'flexible-sheet-stone': 2,
        'flexible-sheet-stone-veneer': 2,
        'rope-weave-panels': 3,
        'rope-weave-stone-panels': 3,
    };
    return clean in aliases ? HYBRID_COLLECTIONS[aliases[clean]] : undefined;
}

/** Resolve a Modern Look product by exact product slug (leaves category slugs to collection router) */
export function findHybridProduct(slug: string): Product | undefined {
    const clean = slug.toLowerCase();
    const exact = HYBRID_PRODUCTS.find(p => p.slug === clean);
    if (exact) return exact;
    if (clean === 'earthcast' || clean === 'earthcast-brick-tile') return HYBRID_PRODUCTS[1];
    if (clean === 'flexible-stone-sheet') return HYBRID_PRODUCTS[2];
    if (clean === 'rope-weave-panels') return HYBRID_PRODUCTS[3];
    return undefined;
}

export function findHybridProject(slug: string): Project | undefined {
    return HYBRID_PROJECTS.find(p => p.slug === slug);
}
