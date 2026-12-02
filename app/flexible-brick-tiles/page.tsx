import { Metadata } from 'next';
import { resolveRequestRange, getRequestHost, isHybridHost } from '@/lib/range-resolver';
import { redirect } from 'next/navigation';
import { getProducts, getPillarHeroImage, getPillarToolkitImage, getProjectsByCategory } from '@/lib/products';
import PillarPageTemplate from '@/components/PillarPageTemplate';

export const metadata: Metadata = {
    title: "Flexible Brick Tiles | Ultra-Lightweight 3mm Wall Cladding India | UrbanClay",
    description: "Advanced flexible cladding systems offering 3mm ultra-lightweight solutions. Engineered to wrap columns and curved facades with zero structural load and maximum durability. India's most innovative brick veneer.",
    keywords: [
        'flexible brick tiles price india',
        'lightweight brick cladding',
        '3mm clay veneer',
        'bendable brick tiles',
        'curved wall cladding',
        'thin brick tiles india',
        'flexible brick wall tiles',
        'UrbanClay flexible tiles',
        'column cladding brick tiles',
        'ultra thin brick veneer'
    ],
    openGraph: {
        title: 'Flexible Brick Tiles | 3mm Lightweight Wall Cladding India | UrbanClay',
        description: 'Ultra-lightweight 3mm flexible brick tiles for curved facades, columns, and feature walls. Zero structural load. Pan-India delivery.',
        url: 'https://claytile.in/flexible-brick-tiles',
        siteName: 'UrbanClay',
        locale: 'en_IN',
        type: 'website',
        images: [{ url: 'https://claytile.in/images/flexible-brick-showcase.webp', width: 1200, height: 630, alt: 'UrbanClay Flexible Brick Tiles — 3mm Lightweight Cladding India' }]
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Flexible Brick Tiles | 3mm Lightweight India | UrbanClay',
        description: 'Ultra-lightweight 3mm flexible brick tiles for curved facades. Pan-India delivery.',
        images: ['https://claytile.in/images/flexible-brick-showcase.webp']
    },
    alternates: { canonical: 'https://claytile.in/flexible-brick-tiles' }
};

import { getJournalPosts } from '@/lib/journal';

export default async function FlexibleBrickTilesPillar({
    searchParams,
}: {
    searchParams: Promise<{ range?: string }>;
}) {
    const params = await searchParams;
    const resolvedRange = await resolveRequestRange(params.range);
    if (resolvedRange === 'hybrid') redirect(isHybridHost(await getRequestHost()) ? '/products' : '/products?range=hybrid');
    const [products, heroImage, specifierToolkitImage, projects, allJournals] = await Promise.all([
        getProducts(),
        getPillarHeroImage('flexible-brick-tiles', 'flexible-brick-tile').then(img => img || "/images/premium-terracotta-facade.webp"),
        getPillarToolkitImage('flexible-brick-tiles', 'flexible-brick-tile'),
        getProjectsByCategory('flexible-brick-tiles'),
        getJournalPosts()
    ]);
    const flexProducts = products.filter(p => p.category?.slug === 'flexible-brick-tile' || p.category?.slug === 'flexible-brick-tiles' || p.title.toLowerCase().includes('flexible'));
    const flexJournals = allJournals.slice(0, 3);

    const faqSchema = {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: [
            {
                '@type': 'Question',
                name: 'How much do flexible brick tiles cost per sqft in India?',
                acceptedAnswer: { '@type': 'Answer', text: 'Flexible brick tiles from UrbanClay are priced between ₹85 and ₹150 per square foot depending on the texture, colour, and order volume. Despite being a premium product, they offer significant savings on installation labour and structural reinforcement costs.' }
            },
            {
                '@type': 'Question',
                name: 'How to install flexible brick tiles?',
                acceptedAnswer: { '@type': 'Answer', text: 'Flexible brick tiles are installed using a polymer-modified tile adhesive applied directly to a clean, primed surface. The tiles are pressed into the adhesive and can be bent around curves and columns. Joints are grouted after the adhesive sets. No mechanical fixings are needed.' }
            },
            {
                '@type': 'Question',
                name: 'Flexible brick tiles vs traditional brick cladding — which is better?',
                acceptedAnswer: { '@type': 'Answer', text: 'Flexible brick tiles weigh 90% less than traditional brick cladding (3-4 kg/sqm vs 35-45 kg/sqm), install 90% faster, and can wrap around curved surfaces. Traditional bricks offer greater thermal mass and a deeper texture. Choose flexible tiles for retrofits, curves, and lightweight applications.' }
            },
            {
                '@type': 'Question',
                name: 'Where can I buy flexible brick tiles in India?',
                acceptedAnswer: { '@type': 'Answer', text: 'UrbanClay is India\'s leading manufacturer of flexible brick tiles with pan-India delivery. Order directly at claytile.in or request samples through our contact form. We deliver to all major metros and Tier 2 cities.' }
            },
            {
                '@type': 'Question',
                name: 'What is the weight of flexible brick tiles per sqm?',
                acceptedAnswer: { '@type': 'Answer', text: 'Flexible brick tiles weigh just 3 to 4 kg per square metre, making them approximately 90% lighter than conventional brick cladding. This eliminates the need for structural reinforcement and makes them ideal for high-rise facades and retrofit projects.' }
            },
            {
                '@type': 'Question',
                name: 'Do flexible brick tiles need maintenance?',
                acceptedAnswer: { '@type': 'Answer', text: 'Flexible brick tiles are virtually maintenance-free. They are UV-stable, crack-resistant, and do not suffer from efflorescence. Periodic cleaning with water and a soft brush is all that is required. No sealing or repointing is necessary.' }
            },
            {
                '@type': 'Question',
                name: 'Are flexible brick tiles suitable for Indian monsoon?',
                acceptedAnswer: { '@type': 'Answer', text: 'Yes. Flexible brick tiles have very low water absorption and are bonded with waterproof polymer adhesives. They withstand heavy monsoon rains without delamination or water ingress, and their flexibility prevents thermal-expansion cracking common in rigid cladding systems.' }
            }
        ]
    };

    const howToSchema = {
        '@context': 'https://schema.org',
        '@type': 'HowTo',
        name: 'How to Install Flexible Brick Tiles on Curved Surfaces',
        description: 'Step-by-step guide to installing ultra-lightweight 3mm flexible brick tiles on curved walls, columns, and complex geometries.',
        totalTime: 'PT4H',
        estimatedCost: { '@type': 'MonetaryAmount', currency: 'INR', value: '85-150 per sqft' },
        step: [
            { '@type': 'HowToStep', position: 1, name: 'Prepare and prime the surface', text: 'Clean the substrate thoroughly, removing dust, grease, and loose paint. Apply a coat of acrylic bonding primer to ensure strong adhesion. Allow the primer to dry for 1-2 hours until tacky.' },
            { '@type': 'HowToStep', position: 2, name: 'Mark guidelines on the surface', text: 'Using a laser level or chalk line, mark horizontal reference lines at regular intervals to ensure perfectly straight courses. For columns, mark the starting point and wrap direction.' },
            { '@type': 'HowToStep', position: 3, name: 'Apply polymer-modified adhesive', text: 'Spread a 2-3mm layer of flexible polymer-modified adhesive on the wall using a 3mm V-notched trowel. Work in sections of about 1 square metre to prevent the adhesive from skinning over.' },
            { '@type': 'HowToStep', position: 4, name: 'Press and position the flexible tiles', text: 'Press each flexible brick tile firmly into the adhesive, working from the bottom up. For curved surfaces, gently bend the tile to follow the contour. Maintain consistent 8-10mm gaps between tiles.' },
            { '@type': 'HowToStep', position: 5, name: 'Cut tiles for edges and corners', text: 'Use sharp scissors or a utility knife to cut flexible tiles to size at edges, corners, and around openings. The tiles cut cleanly without power tools, making on-site adjustments easy.' },
            { '@type': 'HowToStep', position: 6, name: 'Grout the joints', text: 'After 24 hours of adhesive curing, fill joints using a grout bag or pointing gun with colour-matched flexible grout. Smooth the joints with a damp sponge for a clean, professional finish.' }
        ]
    };

    return (
        <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />
        <PillarPageTemplate
            title="Flexible Brick Tiles"
            subtitle="3mm Thin. Wraps Curves. 90% Lighter."
            heroTitleOverride={
                <>
                    Bend the <br className="hidden md:block" /> <span className="text-[var(--terracotta)] italic">Rules</span> of Clay.
                </>
            }
            description="3mm thick flexible clay tiles that wrap around columns, curves, and irregular surfaces. 90% lighter than full brick — no structural reinforcement needed. Real clay texture, adhesive-fixed. From ₹85/sqft."
            heroImage={heroImage}
            specifierToolkitImage={specifierToolkitImage}
            keyword="Flexible Brick Tile"
            slug="flexible-brick-tiles"
            products={flexProducts}
            projects={projects}
            journals={flexJournals}
            metrics={[
                { label: "Fire Rating", val: "Class A", detail: "Self-Extinguishing" },
                { label: "Durability", val: "Crack Resistant", detail: "Bends 360°" },
                { label: "HVAC Energy", val: "Low Carbon", detail: "3mm Thin" },
                { label: "Installation", val: "Adhesive Fix", detail: "90% Faster" }
            ]}
            faqs={[
                {
                    q: "What is a flexible brick tile made of?",
                    a: "Flexible brick tiles are made from modified natural clay polymers and mineral powders. This combination creates a material that looks and feels exactly like traditional brick, but maintains elasticity and is incredibly thin."
                },
                {
                    q: "Can I use flexible tiles on a curved column?",
                    a: "Yes! That is their primary advantage. Flexible brick tiles can bend up to 360 degrees without cracking, making them perfect for cladding heavy rounded columns or undulating feature walls."
                },
                {
                    q: "What is the weight compared to standard brick tiles?",
                    a: "At roughly 3-4 kg per square meter, flexible brick tiles weigh nearly 90% less than traditional clay brick cladding. This drastically reduces shipping costs and eliminates the need for heavy-duty structural anchoring."
                }
            ]}
        />
        </>
    );
}
