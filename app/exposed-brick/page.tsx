import { Metadata } from 'next';
import { resolveRequestRange, getRequestHost, isHybridHost } from '@/lib/range-resolver';
import { redirect } from 'next/navigation';
import { getProducts, getPillarHeroImage, getPillarToolkitImage, getProjectsByCategory } from '@/lib/products';
import PillarPageTemplate from '@/components/PillarPageTemplate';

export const metadata: Metadata = {
    title: "Wirecut Exposed Red Brick Masonry | Architectural Facing Bricks India | UrbanClay",
    description: "Premium high-strength wirecut clay bricks engineered for structural and aesthetic excellence. High-fired facing bricks with near-zero efflorescence for both interior and exterior architectural masonry.",
    keywords: [
        'wirecut exposed red brick masonry',
        'architectural facing bricks india',
        'interior exposed brick walls',
        'premium red bricks for elevation',
        'zero efflorescence bricks',
        'exposed brick cladding',
        'UrbanClay exposed brick',
        'clay facing bricks mumbai',
        'exposed brick tiles india',
        'brick wall interior design'
    ],
    openGraph: {
        title: 'Wirecut Exposed Red Brick Masonry | UrbanClay India',
        description: 'Premium high-fired facing bricks — zero efflorescence, high compressive strength. Structural & aesthetic exposed brick for interior and exterior walls.',
        url: 'https://claytile.in/exposed-brick',
        siteName: 'UrbanClay',
        locale: 'en_IN',
        type: 'website',
        images: [{ url: 'https://claytile.in/images/products/wirecut-texture.jpg', width: 1200, height: 630, alt: 'UrbanClay Exposed Brick — Wirecut Facing Bricks India' }]
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Wirecut Exposed Red Brick Masonry | UrbanClay India',
        description: 'Premium wirecut facing bricks — zero efflorescence, structural grade. Pan-India delivery.',
        images: ['https://claytile.in/images/products/wirecut-texture.jpg']
    },
    alternates: { canonical: 'https://claytile.in/exposed-brick' }
};

export default async function ExposedBrickPillar({
    searchParams,
}: {
    searchParams: Promise<{ range?: string }>;
}) {
    const params = await searchParams;

    // This is a Classic Look (clay) only page — redirect Modern Look users
    if ((await resolveRequestRange(params.range)) === 'hybrid') {
        redirect(isHybridHost(await getRequestHost()) ? '/products' : '/products?range=hybrid');
    }

    const [products, heroImage, specifierToolkitImage, projects] = await Promise.all([
        getProducts(),
        getPillarHeroImage('exposed-bricks', 'exposed-brick').then(img => img || "/images/products/wirecut-texture.jpg"),
        getPillarToolkitImage('exposed-bricks', 'exposed-brick'),
        getProjectsByCategory('exposed-bricks'),
    ]);
    const brickProducts = products.filter(p => p.category?.slug === 'exposed-bricks' || p.category?.slug === 'exposed-brick' || (p.title.toLowerCase().includes('brick') && !p.title.toLowerCase().includes('tile') && !p.title.toLowerCase().includes('flexible') && !p.title.toLowerCase().includes('handmade')));

    const faqSchema = {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: [
            {
                '@type': 'Question',
                name: 'How much does exposed brick cost per sqft in India?',
                acceptedAnswer: { '@type': 'Answer', text: 'Premium wirecut exposed bricks from UrbanClay cost between ₹45 and ₹95 per square foot depending on the finish, size, and order quantity. This includes standard facing bricks and premium textured varieties. Bulk project pricing is available on request.' }
            },
            {
                '@type': 'Question',
                name: 'How to install exposed brick cladding?',
                acceptedAnswer: { '@type': 'Answer', text: 'Exposed brick cladding is installed by first preparing the substrate wall with a scratch coat of cement plaster, then applying a polymer-modified adhesive mortar, placing each brick with consistent 10mm joints, filling joints with pointing mortar, and finally sealing with a clear breathable sealant.' }
            },
            {
                '@type': 'Question',
                name: 'Exposed brick vs stone cladding — which is better?',
                acceptedAnswer: { '@type': 'Answer', text: 'Exposed brick offers superior thermal mass, a warmer aesthetic, and lower cost per sqft compared to natural stone cladding. Stone cladding is heavier and more expensive but offers a different visual character. For Indian climates, exposed brick provides better passive cooling and is more readily available.' }
            },
            {
                '@type': 'Question',
                name: 'Where can I buy exposed brick in India?',
                acceptedAnswer: { '@type': 'Answer', text: 'UrbanClay supplies premium exposed bricks pan-India with delivery to major cities including Mumbai, Delhi, Bangalore, Hyderabad, Chennai, Pune, and Ahmedabad. You can order directly through claytile.in or contact our sales team for project-specific quotes.' }
            },
            {
                '@type': 'Question',
                name: 'What is the weight of exposed brick per sqm?',
                acceptedAnswer: { '@type': 'Answer', text: 'Standard wirecut exposed bricks weigh approximately 35–45 kg per square metre when laid as a single-wythe wall. Brick slips or thin brick cladding variants weigh significantly less at around 18–25 kg per sqm, making them suitable for retrofit and interior applications.' }
            },
            {
                '@type': 'Question',
                name: 'Does exposed brick need maintenance?',
                acceptedAnswer: { '@type': 'Answer', text: 'Exposed brick is extremely low-maintenance. A one-time application of a breathable silicone sealant protects against moisture ingress and staining. For interior walls, occasional dusting is sufficient. UrbanClay bricks are near-zero efflorescence, eliminating the most common maintenance issue with standard bricks.' }
            },
            {
                '@type': 'Question',
                name: 'Is exposed brick suitable for Indian monsoon?',
                acceptedAnswer: { '@type': 'Answer', text: 'Yes. UrbanClay exposed bricks are high-fired at over 1200°C, making them highly weather-resistant with very low water absorption (under 8%). Combined with proper pointing and a breathable sealant, they perform excellently through heavy monsoon seasons across India.' }
            }
        ]
    };

    const howToSchema = {
        '@context': 'https://schema.org',
        '@type': 'HowTo',
        name: 'How to Install Wirecut Exposed Brick Cladding',
        description: 'A step-by-step guide to installing wirecut exposed brick cladding on interior and exterior walls for a durable, authentic brick finish.',
        totalTime: 'PT8H',
        estimatedCost: { '@type': 'MonetaryAmount', currency: 'INR', value: '45-95 per sqft' },
        step: [
            { '@type': 'HowToStep', position: 1, name: 'Prepare the substrate wall', text: 'Ensure the wall surface is clean, structurally sound, and level. Apply a scratch coat of 1:4 cement-sand plaster and allow it to cure for at least 24 hours. Dampen the surface before proceeding.' },
            { '@type': 'HowToStep', position: 2, name: 'Plan the brick layout', text: 'Dry-lay a row of bricks along the base to determine the bond pattern (running bond or stack bond). Mark vertical and horizontal guidelines using a spirit level and chalk line. Plan cuts around openings.' },
            { '@type': 'HowToStep', position: 3, name: 'Mix the adhesive mortar', text: 'Prepare a polymer-modified adhesive mortar to a thick, buttery consistency. For structural bricks, use a 1:4 cement-sand mix with a bonding agent. Ensure even mixing with no dry pockets.' },
            { '@type': 'HowToStep', position: 4, name: 'Apply mortar and set bricks', text: 'Apply a 10-12mm layer of mortar to the wall using a notched trowel. Press each brick firmly into the mortar bed, maintaining consistent 10mm joints. Use spacers to ensure uniform gaps.' },
            { '@type': 'HowToStep', position: 5, name: 'Level and align each course', text: 'Check each course with a spirit level as you progress. Tap bricks gently with a rubber mallet to adjust positioning. Stagger vertical joints for structural integrity and visual appeal.' },
            { '@type': 'HowToStep', position: 6, name: 'Point the joints', text: 'Once the mortar has set partially (after 2-3 hours), fill the joints with pointing mortar using a pointing gun or trowel. Tool the joints to a concave or flush finish as desired.' },
            { '@type': 'HowToStep', position: 7, name: 'Clean and seal the surface', text: 'After 24 hours of curing, clean any mortar smears from brick faces using a damp sponge and diluted acid wash if needed. Apply a clear, breathable silicone sealant to protect against moisture and staining.' }
        ]
    };

    return (
        <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />
        <PillarPageTemplate
            title="Exposed Brick"
            subtitle="Wirecut Precision. Zero Efflorescence. Structural Grade."
            heroTitleOverride={
                <>
                    Built Once. <br className="hidden md:block" /> Built <span className="text-[var(--terracotta)] italic">Right</span>.
                </>
            }
            description="High-fired wirecut clay bricks for structural walls and exposed facades. Near-zero efflorescence, high compressive strength, monsoon-proof. From ₹45/sqft."
            heroImage={heroImage}
            specifierToolkitImage={specifierToolkitImage}
            keyword="Exposed Brick"
            slug="exposed-brick"
            products={brickProducts}
            projects={projects}
            metrics={[
                { label: "Fire Rating", val: "Fireproof", detail: "1200°C Fired" },
                { label: "Durability", val: "Lifelong", detail: "Natural Clay" },
                { label: "HVAC Energy", val: "High Thermal Mass", detail: "Passive Insulation" },
                { label: "Installation", val: "Structural Masonry", detail: "Zero Efflorescence" }
            ]}
            faqs={[
                {
                    q: "Does exposed brick suffer from efflorescence (white salt)?",
                    a: "UrbanClay exposes clay to extreme firing temperatures, burning off organic impurities. Our premium exposed bricks are specifically designed to be highly resistant to efflorescence compared to standard local bricks."
                },
                {
                    q: "Can I use exposed brick indoors?",
                    a: "Absolutely. Exposed brick is highly popular for interior feature walls, industrial lofts, and warm living spaces. We recommend a simple clear sealant to prevent any dust accumulation indoors."
                },
                {
                    q: "What's the difference between wirecut and pressed bricks?",
                    a: "Wirecut bricks are extruded and cut with a wire, giving them sharp edges and a clean, modern aesthetic. Pressed bricks are moulded, often resulting in a denser core and traditional rustic texture."
                }
            ]}
        />
        </>
    );
}
