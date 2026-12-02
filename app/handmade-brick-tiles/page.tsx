import { Metadata } from 'next';
import { resolveRequestRange, getRequestHost, isHybridHost } from '@/lib/range-resolver';
import { redirect } from 'next/navigation';
import { getProducts, getPillarHeroImage, getPillarToolkitImage, getProjectsByCategory } from '@/lib/products';
import PillarPageTemplate from '@/components/PillarPageTemplate';

export const metadata: Metadata = {
    title: "Handmade Brick Tiles & Cladding | Bespoke Artisanal Masonry India | UrbanClay",
    description: "Architectural grade handmade brick tiles and cladding for heritage restoration and bespoke luxury projects. Precision-fired natural Indian clay for artisanal textures & industrial durability.",
    keywords: [
        'handmade brick tiles india',
        'handmade cladding',
        'bespoke artisanal cladding',
        'rustic brick wall tiles',
        'heritage restoration bricks',
        'reclaimed style bricks',
        'antique brick tiles india',
        'UrbanClay handmade bricks',
        'handcrafted clay tiles',
        'textured brick wall cladding'
    ],
    openGraph: {
        title: 'Handmade Brick Tiles & Artisanal Cladding India | UrbanClay',
        description: 'Heritage-grade handmade clay brick tiles for luxury and restoration projects. Unique textures, varied tones, pan-India delivery.',
        url: 'https://claytile.in/handmade-brick-tiles',
        siteName: 'UrbanClay',
        locale: 'en_IN',
        type: 'website',
        images: [{ url: 'https://claytile.in/images/products/handmade-texture.jpg', width: 1200, height: 630, alt: 'UrbanClay Handmade Brick Tiles — Artisanal Clay Cladding India' }]
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Handmade Brick Tiles | Artisanal Cladding India | UrbanClay',
        description: 'Heritage-grade handmade clay brick tiles for luxury projects. Pan-India delivery.',
        images: ['https://claytile.in/images/products/handmade-texture.jpg']
    },
    alternates: { canonical: 'https://claytile.in/handmade-brick-tiles' }
};

export default async function HandmadeBrickTilesPillar({
    searchParams,
}: {
    searchParams: Promise<{ range?: string }>;
}) {
    const params = await searchParams;
    const resolvedRange = await resolveRequestRange(params.range);
    if (resolvedRange === 'hybrid') redirect(isHybridHost(await getRequestHost()) ? '/products' : '/products?range=hybrid');
    const [products, heroImage, specifierToolkitImage, projects_a, projects_b] = await Promise.all([
        getProducts(),
        getPillarHeroImage('handmade-brick-tiles', 'brick-wall-tiles').then(img => img || "/images/products/pressed-texture.jpg"),
        getPillarToolkitImage('handmade-brick-tiles', 'brick-wall-tiles'),
        getProjectsByCategory('handmade-brick-tiles'),
        getProjectsByCategory('handmade-cladding'),
    ]);
    const allProjects = [...projects_a, ...projects_b];
    // Deduplicate projects by slug
    const projects = Array.from(new Map(allProjects.map(p => [p.slug, p])).values());
    const handmadeProducts = products.filter(p => {
        const searchText = [
            p.title,
            p.subtitle,
            p.range,
            p.tag,
            p.category?.title,
            p.category?.slug
        ].filter(Boolean).join(' ').toLowerCase();

        const terms = ['handmade', 'handcrafted', 'artisanal', 'antique', 'rustic'];
        const matchesTerm = terms.some(t => searchText.includes(t));
        const matchesSlug = ['handmade-series', 'handmade-series-single-tone', 'handmade-linear-series'].includes(p.slug);
        
        return matchesTerm || matchesSlug;
    });

    const faqSchema = {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: [
            {
                '@type': 'Question',
                name: 'How much do handmade brick tiles cost per sqft in India?',
                acceptedAnswer: { '@type': 'Answer', text: 'Handmade brick tiles from UrbanClay are priced between ₹120 and ₹220 per square foot, depending on the texture style, colour variation, and order quantity. Custom heritage-match tiles for restoration projects may be quoted separately.' }
            },
            {
                '@type': 'Question',
                name: 'How to install handmade brick tiles?',
                acceptedAnswer: { '@type': 'Answer', text: 'Handmade brick tiles are installed using a polymer-modified tile adhesive on a prepared substrate. Apply adhesive with a 6mm notched trowel, press tiles firmly, maintain 8-10mm joints, and grout after 24 hours. Due to natural thickness variations (15-20mm), back-buttering individual tiles may be needed.' }
            },
            {
                '@type': 'Question',
                name: 'Handmade brick tiles vs machine-made tiles — which is better?',
                acceptedAnswer: { '@type': 'Answer', text: 'Handmade brick tiles offer unique organic textures, subtle colour variations, and an artisanal character that machine-made tiles cannot replicate. Machine-made tiles are more uniform and slightly cheaper. Choose handmade for heritage restoration, luxury interiors, and projects requiring rustic authenticity.' }
            },
            {
                '@type': 'Question',
                name: 'Where can I buy handmade brick tiles in India?',
                acceptedAnswer: { '@type': 'Answer', text: 'UrbanClay manufactures artisanal handmade brick tiles in India with pan-India delivery. Order samples and full palettes through claytile.in. We supply to architects, interior designers, and homeowners across Mumbai, Delhi, Bangalore, and all major cities.' }
            },
            {
                '@type': 'Question',
                name: 'What is the weight of handmade brick tiles per sqm?',
                acceptedAnswer: { '@type': 'Answer', text: 'Handmade brick tiles weigh approximately 22–30 kg per square metre at 15-20mm thickness. This is significantly lighter than full-depth bricks, making them suitable for interior wall cladding and retrofit applications without structural modifications.' }
            },
            {
                '@type': 'Question',
                name: 'Do handmade brick tiles need maintenance?',
                acceptedAnswer: { '@type': 'Answer', text: 'Handmade brick tiles require minimal maintenance. For interior applications, apply a clear matt sealant to prevent dust absorption in the textured surface. For exteriors, a breathable silicone sealant provides weather protection. No repainting or refinishing is needed. Occasional cleaning with water is sufficient.' }
            },
            {
                '@type': 'Question',
                name: 'Are handmade brick tiles suitable for Indian monsoon?',
                acceptedAnswer: { '@type': 'Answer', text: 'Yes. UrbanClay handmade brick tiles are fired at over 1000°C, resulting in a vitrified, weather-resistant body. When installed with proper waterproof adhesive and grouting, they withstand monsoon conditions without delamination, staining, or efflorescence.' }
            }
        ]
    };

    const howToSchema = {
        '@context': 'https://schema.org',
        '@type': 'HowTo',
        name: 'How to Install Handmade Brick Tiles',
        description: 'Step-by-step guide to installing artisanal handmade brick tiles for interior feature walls, exterior cladding, and heritage restoration projects.',
        totalTime: 'PT6H',
        estimatedCost: { '@type': 'MonetaryAmount', currency: 'INR', value: '120-220 per sqft' },
        step: [
            { '@type': 'HowToStep', position: 1, name: 'Sort and dry-lay the tiles', text: 'Open multiple boxes and mix tiles from different batches to ensure a natural, randomised colour and texture distribution. Dry-lay a section on the floor to preview the pattern and adjust the arrangement before committing to adhesive.' },
            { '@type': 'HowToStep', position: 2, name: 'Prepare the wall surface', text: 'Ensure the substrate is clean, dry, and structurally sound. Apply a coat of bonding primer to painted or smooth concrete surfaces. For plastered walls, score the surface lightly to improve adhesive grip.' },
            { '@type': 'HowToStep', position: 3, name: 'Apply adhesive and back-butter tiles', text: 'Spread polymer-modified tile adhesive on the wall using a 6mm notched trowel. Due to the natural thickness variation in handmade tiles (15-20mm), apply a thin layer of adhesive to the back of each tile (back-buttering) to compensate for unevenness.' },
            { '@type': 'HowToStep', position: 4, name: 'Set tiles in a running bond pattern', text: 'Press each tile firmly into the adhesive bed, twisting slightly to ensure full contact. Maintain 8-10mm joints between tiles. Stagger each course by half a tile width for a classic running bond pattern. Use tile spacers for consistent gaps.' },
            { '@type': 'HowToStep', position: 5, name: 'Cut tiles for edges and corners', text: 'Use an angle grinder with a diamond blade to cut handmade tiles for edges, corners, and around electrical outlets. Score and snap for straight cuts. Wear safety glasses and a dust mask during cutting.' },
            { '@type': 'HowToStep', position: 6, name: 'Grout the joints', text: 'After 24 hours of adhesive curing, fill joints with a grout bag using colour-matched cementitious grout. Tool the joints to a slightly recessed finish to highlight the handmade character of each tile. Wipe excess grout immediately.' },
            { '@type': 'HowToStep', position: 7, name: 'Seal the finished surface', text: 'Once the grout has fully cured (48-72 hours), apply a clear matt or satin sealant using a spray applicator. This protects the porous handmade surface from staining and moisture absorption while preserving the natural texture.' }
        ]
    };

    return (
        <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />
        <PillarPageTemplate
            title="Handmade Brick Tiles & Cladding"
            subtitle="Artisan-Fired. Each Piece Unique. Heritage to Luxury."
            heroTitleOverride={
                <>
                    Handmade <br className="hidden md:block" /> <span className="text-[var(--terracotta)] italic">Clay</span> Cladding.
                </>
            }
            description="Hand-moulded by artisans — no two tiles are identical. Natural texture, shadow, and depth that machines can't replicate. For luxury villas, heritage restoration, and premium interiors. From ₹120/sqft."
            heroImage={heroImage}
            specifierToolkitImage={specifierToolkitImage}
            keyword="Handmade Brick Tile"
            slug="handmade-brick-tiles"
            products={handmadeProducts}
            projects={projects}
            metrics={[
                { label: "Fire Rating", val: "Fire Resistant (A1)", detail: "Stone Fired" },
                { label: "Durability", val: "Aged Character", detail: "Natural Variances" },
                { label: "HVAC Energy", val: "High Insulation", detail: "Porous Breathability" },
                { label: "Installation", val: "Wet Adhesive Fix", detail: "Thin Profile (15mm)" }
            ]}
            faqs={[
                {
                    q: "Why choose handmade over machine-made?",
                    a: "Handmade brick tiles offer an organic, rustic texture with subtle size and color variations that machine-made tiles cannot replicate. They are ideal for projects requiring historical authenticity or a bespoke, vintage atmosphere."
                },
                {
                    q: "Are handmade tiles as durable as wirecut?",
                    a: "Yes. While their appearance is irregular, they are fired at the same extreme temperatures (usually over 1000°C), ensuring they are fully vitrified, strong, and highly weather-resistant."
                },
                {
                    q: "How thick are the tiles?",
                    a: "Our handmade brick tiles generally range from 15mm to 20mm in thickness, making them light enough for easy cladding on existing walls without structural modifications."
                }
            ]}
        />
        </>
    );
}
