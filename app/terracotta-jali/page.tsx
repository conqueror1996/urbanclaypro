import { Metadata } from 'next';
import { resolveRequestRange, getRequestHost, isHybridHost } from '@/lib/range-resolver';
import { redirect } from 'next/navigation';
import { getProducts, getPillarHeroImage, getPillarToolkitImage, getProjectsByCategory } from '@/lib/products';
import PillarPageTemplate from '@/components/PillarPageTemplate';

export const metadata: Metadata = {
    title: "Terracotta Jali Screen Blocks & Architectural Clay Breeze Blocks India | UrbanClay",
    description: "Premium architectural terracotta jali blocks for natural ventilation, privacy screens, and facade sun breakers. Handcrafted clay breezeway blocks for sustainable passive cooling.",
    keywords: [
        'terracotta jali blocks india',
        'breezeway clay blocks',
        'clay jali screens architectural',
        'sun breaker terracotta screens',
        'terracotta screen blocks',
        'clay ventilation blocks',
        'UrbanClay terracotta jali',
        'jaali design architecture',
        'terracotta breeze blocks price',
        'passive cooling facade india'
    ],
    openGraph: {
        title: 'Terracotta Jali Screen Blocks | Architectural Clay Breeze Blocks India | UrbanClay',
        description: 'Handcrafted terracotta jali blocks for passive cooling, privacy screens, and facade sun shading. Sustainable architecture solution.',
        url: 'https://claytile.in/terracotta-jali',
        siteName: 'UrbanClay',
        locale: 'en_IN',
        type: 'website',
        images: [{ url: 'https://claytile.in/images/breeze-block-interior.webp', width: 1200, height: 630, alt: 'UrbanClay Terracotta Jali Blocks — Clay Breeze Screens India' }]
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Terracotta Jali Blocks | Clay Breeze Screens India | UrbanClay',
        description: 'Handcrafted clay jali blocks for passive cooling and architectural screening. Pan-India delivery.',
        images: ['https://claytile.in/images/breeze-block-interior.webp']
    },
    alternates: { canonical: 'https://claytile.in/terracotta-jali' }
};

export default async function TerracottaJaliPillar({
    searchParams,
}: {
    searchParams: Promise<{ range?: string }>;
}) {
    const params = await searchParams;
    const resolvedRange = await resolveRequestRange(params.range);
    if (resolvedRange === 'hybrid') redirect(isHybridHost(await getRequestHost()) ? '/products' : '/products?range=hybrid');
    const [products, heroImage, specifierToolkitImage, projects] = await Promise.all([
        getProducts(),
        getPillarHeroImage('terracotta-jaalis', 'terracotta-jali').then(img => img || "/images/products/pressed-texture.jpg"),
        getPillarToolkitImage('terracotta-jaalis', 'terracotta-jali'),
        getProjectsByCategory('terracotta-jaalis'),
    ]);

    // Filter for Jali products - Exclude Cement
    const jaliProducts = products.filter(p => {
        const isJali = p.category?.title?.toLowerCase().includes('jali') ||
            p.tag?.toLowerCase().includes('jali') ||
            p.category?.title?.toLowerCase().includes('jaali') ||
            p.tag?.toLowerCase().includes('jaali');

        const isCement = p.category?.title?.toLowerCase().includes('cement') ||
            p.tag?.toLowerCase().includes('cement') ||
            p.title.toLowerCase().includes('cement');

        return isJali && !isCement;
    });

    const faqSchema = {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: [
            {
                '@type': 'Question',
                name: 'How much does terracotta jali cost per sqft in India?',
                acceptedAnswer: { '@type': 'Answer', text: 'Terracotta jali screen blocks from UrbanClay are priced between ₹180 and ₹450 per square foot, depending on the pattern complexity, block size, and finish. Custom architectural patterns for large facade projects are quoted separately based on tooling requirements.' }
            },
            {
                '@type': 'Question',
                name: 'How to install terracotta jali screen blocks?',
                acceptedAnswer: { '@type': 'Answer', text: 'Terracotta jali blocks are installed by constructing a reinforced frame (RCC or steel), placing blocks in courses with cement mortar, inserting horizontal and vertical reinforcement bars through the block cavities, and grouting the cores. Large spans require structural engineering input.' }
            },
            {
                '@type': 'Question',
                name: 'Terracotta jali vs GRC jali — which is better?',
                acceptedAnswer: { '@type': 'Answer', text: 'Terracotta jali offers superior weather resistance, a natural clay aesthetic that ages beautifully, and is completely non-combustible (A1 fire-rated). GRC (Glass Reinforced Concrete) is lighter and allows more intricate patterns but can crack over time and lacks the warmth of natural clay.' }
            },
            {
                '@type': 'Question',
                name: 'Where can I buy terracotta jali in India?',
                acceptedAnswer: { '@type': 'Answer', text: 'UrbanClay manufactures and supplies terracotta jali blocks across India with delivery to all major cities. Architects and builders can order directly through claytile.in, request samples, or visit our manufacturing facility for custom pattern development.' }
            },
            {
                '@type': 'Question',
                name: 'What is the weight of terracotta jali per sqm?',
                acceptedAnswer: { '@type': 'Answer', text: 'Terracotta jali blocks typically weigh 40–70 kg per square metre depending on the block thickness (50mm to 80mm) and pattern density. The open pattern areas reduce the effective weight compared to a solid wall of the same thickness by 30-50%.' }
            },
            {
                '@type': 'Question',
                name: 'Does terracotta jali need maintenance?',
                acceptedAnswer: { '@type': 'Answer', text: 'Terracotta jali requires minimal maintenance. Being fired at over 1100°C, the blocks are weather-proof and fade-resistant. Periodic cleaning with water to remove dust and biological growth is sufficient. No painting, sealing, or refinishing is needed throughout the product lifespan.' }
            },
            {
                '@type': 'Question',
                name: 'Is terracotta jali suitable for Indian monsoon?',
                acceptedAnswer: { '@type': 'Answer', text: 'Absolutely. Terracotta jali is inherently designed for tropical climates. The open pattern allows rainwater to pass through rather than pooling, and the fired clay body is highly resistant to water absorption and biological growth. They have been used in Indian architecture for centuries precisely because of monsoon resilience.' }
            }
        ]
    };

    const howToSchema = {
        '@context': 'https://schema.org',
        '@type': 'HowTo',
        name: 'How to Install Terracotta Jali Screen Blocks',
        description: 'Complete guide to installing terracotta jali breeze blocks for architectural screening, privacy walls, and passive ventilation facades.',
        totalTime: 'PT12H',
        estimatedCost: { '@type': 'MonetaryAmount', currency: 'INR', value: '180-450 per sqft' },
        step: [
            { '@type': 'HowToStep', position: 1, name: 'Construct the supporting frame', text: 'Build an RCC or steel frame with a base beam, side columns, and a top lintel to support the jali panel. The frame must be designed for the total dead load of the jali blocks plus wind load. Allow 10mm clearance on all sides for movement.' },
            { '@type': 'HowToStep', position: 2, name: 'Set the first course of jali blocks', text: 'Lay a bed of 1:4 cement-sand mortar on the base beam. Place the first row of jali blocks, checking level and alignment carefully. This course sets the reference for the entire panel, so take extra time to ensure accuracy.' },
            { '@type': 'HowToStep', position: 3, name: 'Insert horizontal reinforcement', text: 'After every 2-3 courses, lay a 6mm stainless steel or galvanized reinforcement bar in the horizontal mortar joint. This provides tensile strength and prevents cracking in large jali panels exposed to wind loads.' },
            { '@type': 'HowToStep', position: 4, name: 'Continue stacking courses with mortar', text: 'Apply mortar to the top and sides of each block as you stack courses. Maintain uniform 10mm mortar joints. Use spacers or timber wedges to ensure consistent alignment. Clean excess mortar immediately to avoid staining the jali face.' },
            { '@type': 'HowToStep', position: 5, name: 'Insert vertical reinforcement and grout', text: 'For panels exceeding 2 metres in height, insert vertical reinforcement bars through aligned cavities in the blocks. Fill these cavities with non-shrink grout to lock the reinforcement in place.' },
            { '@type': 'HowToStep', position: 6, name: 'Point the mortar joints', text: 'After the mortar has partially set, use a pointing tool to finish the joints flush or slightly recessed. This step is critical for weatherproofing and ensuring a clean, architectural appearance.' },
            { '@type': 'HowToStep', position: 7, name: 'Cure and clean the finished screen', text: 'Mist the completed jali screen with water twice daily for 7 days to ensure proper mortar curing. After curing, clean the block faces with a damp cloth to remove mortar residue and construction dust.' }
        ]
    };

    return (
        <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />
        <PillarPageTemplate
            title="India’s Most Engineered Terracotta Screen System"
            subtitle="Designed for architects who refuse site failures."
            description="Timeless terracotta screens that balance light, privacy, and airflow. Our jaalis are handcrafted from natural clay, offering a sustainable and aesthetic solution for facades, balconies, and partitions."
            heroImage={heroImage}
            specifierToolkitImage={specifierToolkitImage}
            keyword="Terracotta Jali"
            slug="terracotta-jali"
            products={jaliProducts}
            projects={projects}
            metrics={[
                { label: "Fire Rating", val: "Fire Resistant (A1)", detail: "Non-Combustible" },
                { label: "Durability", val: "Weather Proof", detail: "Fired @ 1100°C" },
                { label: "HVAC Energy", val: "Natural Cooling", detail: "Passive Airflow" },
                { label: "Installation", val: "Reinforced Fix", detail: "Structural Mesh" }
            ]}
            faqs={[
                {
                    q: "What are the common sizes for Jali?",
                    a: "Standard sizes include 8x8x2 inches, 6x6x2 inches, and various rectangular patterns like 9x4x3 inches."
                },
                {
                    q: "Can these be used for exterior walls?",
                    a: "Yes, our terracotta jaalis are weather-resistant and designed for both interior and exterior applications, particularly for sun-shading and natural ventilation."
                },
                {
                    q: "How are they installed?",
                    a: "They are typically installed using mortar or specialized adhesives, reinforcing the structure with horizontal metal bars if the span is large."
                }
            ]}
        />
        </>
    );
}
