import { Metadata } from 'next';
import { resolveRequestRange, getRequestHost, isHybridHost } from '@/lib/range-resolver';
import { redirect } from 'next/navigation';
import { getProducts, getPillarHeroImage, getPillarToolkitImage, getProjectsByCategory } from '@/lib/products';
import { getJournalPosts } from '@/lib/journal';
import PillarPageTemplate from '@/components/PillarPageTemplate';
import {
    generateEnterpriseClayFacadeGraph,
    getRegionalEnterpriseKeywords,
    getRegionalGeoMeta,
} from '@/lib/enterprise-clay-seo';

export const metadata: Metadata = {
    title: "Large Format Terracotta Rainscreen Facade Panels India | UrbanClay",
    description: "High-performance large format terracotta panels and ventilated facade systems. Engineered for zero-failure thermal insulation and A1 fire-rated weather resistance in Indian climates.",
    keywords: [
        'large format terracotta rainscreen cladding india',
        'terracotta facade panels price',
        'ventilated terracotta facade systems',
        'A1 fire rated ceramic facades',
        'UrbanClay terracotta panels',
        'terracotta cladding manufacturer india',
        'rainscreen facade panels',
        'extruded terracotta louvers',
        'terracotta baguettes',
        'sustainable facade cladding india',
        ...getRegionalEnterpriseKeywords('panels'),
    ],
    other: getRegionalGeoMeta('panels'),
    openGraph: {
        title: 'Terracotta Rainscreen Facade Panels | UrbanClay India',
        description: 'Large format terracotta facade panels — A1 fire-rated, thermal insulating, sustainable. For high-rise and commercial buildings across India.',
        url: 'https://claytile.in/terracotta-panels',
        siteName: 'UrbanClay',
        locale: 'en_IN',
        type: 'website',
        images: [{ url: 'https://claytile.in/images/premium-terracotta-facade.webp', width: 1200, height: 630, alt: 'UrbanClay Terracotta Rainscreen Panels — Ventilated Facade India' }]
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Terracotta Facade Panels India | UrbanClay',
        description: 'A1 fire-rated large format terracotta rainscreen panels. Pan-India delivery.',
        images: ['https://claytile.in/images/premium-terracotta-facade.webp']
    },
    alternates: { canonical: 'https://claytile.in/terracotta-panels' }
};

export default async function TerracottaPanelsPillar({
    searchParams,
}: {
    searchParams: Promise<{ range?: string }>;
}) {
    const params = await searchParams;
    const resolvedRange = await resolveRequestRange(params.range);
    if (resolvedRange === 'hybrid') redirect(isHybridHost(await getRequestHost()) ? '/products' : '/products?range=hybrid');
    const [products, heroImage, specifierToolkitImage, projects, allJournals] = await Promise.all([
        getProducts(),
        getPillarHeroImage('terracotta-panels', 'terracotta-panel').then(img => img || "/images/failure-free-facade.webp"),
        getPillarToolkitImage('terracotta-panels', 'terracotta-panel'),
        getProjectsByCategory('terracotta-panels'),
        getJournalPosts(),
    ]);

    // Keep top 3 most recent journal articles to build topical authority
    const panelJournals = allJournals.slice(0, 3);

    // Filter logic: In real-world, we'd add tags, but here we can just do broad matching or mock an array.
    const panelProducts = products.filter(p => {
        const title = p.title.toLowerCase();
        const catSlug = p.category?.slug?.toLowerCase() || '';
        const catTitle = p.category?.title?.toLowerCase() || '';

        const isMatch = title.includes('panel') || title.includes('facade') || catSlug.includes('panel') || catSlug.includes('facade') || catTitle.includes('panel') || catTitle.includes('facade');
        const isExcluded = title.includes('brick') || catSlug.includes('brick') || catTitle.includes('brick') || title.includes('jaali') || title.includes('jali') || catSlug.includes('jali');

        return isMatch && !isExcluded;
    });

    // If we only find a few, let's grab some premium variations

    const faqSchema = {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: [
            {
                '@type': 'Question',
                name: 'How much do terracotta facade panels cost per sqft in India?',
                acceptedAnswer: { '@type': 'Answer', text: 'Large format terracotta facade panels from UrbanClay range from ₹350 to ₹800 per square foot, depending on panel size, profile (flat, grooved, or baguette), colour, and the substructure system included. Custom colours and project-specific engineering add to the cost.' }
            },
            {
                '@type': 'Question',
                name: 'How to install terracotta facade panels?',
                acceptedAnswer: { '@type': 'Answer', text: 'Terracotta facade panels are installed on an aluminium or stainless steel substructure using a mechanical dry-fix clip or tongue-and-groove system. The substructure is anchored to the building structure, and panels click or slide into place without wet trades. This creates a ventilated rainscreen cavity.' }
            },
            {
                '@type': 'Question',
                name: 'Terracotta panels vs ACP cladding — which is better?',
                acceptedAnswer: { '@type': 'Answer', text: 'Terracotta panels are A1 fire-rated (non-combustible), UV-stable, and last 100+ years without fading. ACP (Aluminium Composite Panels) are cheaper but flammable (PE-core variants), fade over time, and have a 15-20 year lifespan. For high-rise and commercial buildings, terracotta is the safer and more sustainable choice.' }
            },
            {
                '@type': 'Question',
                name: 'Where can I buy terracotta facade panels in India?',
                acceptedAnswer: { '@type': 'Answer', text: 'UrbanClay supplies large format terracotta facade panels across India with full project support including design consultation, engineering, and installation supervision. Contact us through claytile.in for samples, technical specifications, and project pricing.' }
            },
            {
                '@type': 'Question',
                name: 'What is the weight of terracotta facade panels per sqm?',
                acceptedAnswer: { '@type': 'Answer', text: 'UrbanClay terracotta facade panels weigh between 28 and 45 kg per square metre depending on the panel thickness (18mm to 30mm) and profile type. This is approximately 40% lighter than traditional stone cladding, reducing structural load requirements significantly.' }
            },
            {
                '@type': 'Question',
                name: 'Do terracotta facade panels need maintenance?',
                acceptedAnswer: { '@type': 'Answer', text: 'Terracotta facade panels are exceptionally low-maintenance. The fired clay surface is self-cleaning in rain, UV-stable, and resistant to biological growth. Individual panels can be replaced without disturbing adjacent panels thanks to the mechanical fixing system. No painting or recoating is ever needed.' }
            },
            {
                '@type': 'Question',
                name: 'Are terracotta facade panels suitable for Indian monsoon?',
                acceptedAnswer: { '@type': 'Answer', text: 'Yes. The ventilated rainscreen system is specifically engineered for heavy rainfall climates. The air cavity behind the panels allows moisture to drain and evaporate, preventing water from reaching the structural wall. Terracotta panels have water absorption below 6%, ensuring they do not retain moisture.' }
            }
        ]
    };

    const howToSchema = {
        '@context': 'https://schema.org',
        '@type': 'HowTo',
        name: 'How to Install Large Format Terracotta Facade Panels',
        description: 'Professional installation guide for large format terracotta rainscreen facade panels using a ventilated aluminium substructure system.',
        totalTime: 'PT16H',
        estimatedCost: { '@type': 'MonetaryAmount', currency: 'INR', value: '350-800 per sqft' },
        step: [
            { '@type': 'HowToStep', position: 1, name: 'Survey and set out the facade grid', text: 'Conduct a detailed survey of the building envelope using a total station or laser scanner. Set out the facade grid with anchor point locations, accounting for structural tolerances, floor-to-floor heights, and expansion joints. Mark all anchor positions on the concrete or masonry substrate.' },
            { '@type': 'HowToStep', position: 2, name: 'Install primary aluminium brackets', text: 'Fix L-shaped or T-shaped aluminium brackets to the structural wall using stainless steel chemical anchors. Each bracket must be load-tested. Adjust brackets with slotted holes to achieve a perfectly plumb and level plane across the entire facade.' },
            { '@type': 'HowToStep', position: 3, name: 'Mount vertical aluminium rails', text: 'Attach extruded aluminium T-profile vertical rails to the brackets. Rails must be vertically plumb and spaced according to the panel module width. Install thermal break pads between brackets and rails to prevent cold bridging.' },
            { '@type': 'HowToStep', position: 4, name: 'Install insulation in the cavity', text: 'Fix mineral wool or rock wool insulation boards to the structural wall between the brackets using mechanical fixings. Ensure continuous insulation coverage with no gaps. The insulation must be non-combustible and rated for ventilated facade applications.' },
            { '@type': 'HowToStep', position: 5, name: 'Hang terracotta panels on the rail system', text: 'Starting from the bottom course, slide each terracotta panel onto the aluminium rail system using the panel\'s integrated keyed groove or clip. Panels self-align on the rails. Maintain 6-8mm open joints between panels for drainage and thermal expansion.' },
            { '@type': 'HowToStep', position: 6, name: 'Install edge trims and flashings', text: 'Fit aluminium edge trims at corners, window reveals, soffits, and parapet caps. Install drip flashings at the base of the facade to direct water away from the building. All flashings must overlap correctly to maintain the rainscreen principle.' },
            { '@type': 'HowToStep', position: 7, name: 'Final inspection and commissioning', text: 'Inspect all panel connections for secure engagement. Check joint widths for consistency. Verify that the ventilation cavity is unobstructed at the base and top to allow free airflow. Clean panel faces and remove protective films.' },
            { '@type': 'HowToStep', position: 8, name: 'Document and hand over', text: 'Prepare as-built drawings showing actual bracket positions, panel layout, and expansion joint locations. Provide the building owner with a maintenance manual covering inspection schedules and panel replacement procedures.' }
        ]
    };

    const enterprisePanelSchema = generateEnterpriseClayFacadeGraph('panels');

    return (
        <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(enterprisePanelSchema) }} />
        <PillarPageTemplate
            title="India’s Most Engineered Terracotta Facade System"
            subtitle="Designed for architects who refuse site failures."
            description="India’s fastest-install rainscreen system. 3x faster than brick, 40% lighter structural load, and engineered for zero-failure performance. The ultimate high-rise facade."
            heroImage={heroImage}
            specifierToolkitImage={specifierToolkitImage}
            keyword="Terracotta Panel"
            slug="terracotta-panels"
            products={panelProducts}
            projects={projects}
            journals={panelJournals}
            metrics={[
                { label: "Fire Rating", val: "Non-Combustible (A1)", detail: "ASTM E84 Tested" },
                { label: "Durability", val: "100+ Years", detail: "Zero-Fade Tech" },
                { label: "HVAC Energy", val: "30% Reduction", detail: "Ventilated Facade" },
                { label: "Installation", val: "Mechanical Dry Fix", detail: "Z-Clip System" }
            ]}
            faqs={[
                {
                    q: "What is a terracotta rainscreen panel?",
                    a: "A terracotta rainscreen panel is a large-format, extruded, and fired clay slab used to create a ventilated building facade. It provides superior thermal insulation while protecting the structural wall from rain and heat."
                },
                {
                    q: "Are these panels fireproof?",
                    a: "Yes! Fired at temperatures exceeding 1100°C, UrbanClay terracotta panels are completely non-combustible with an A1 fire rating."
                },
                {
                    q: "How are they installed?",
                    a: "They are typically installed using an aluminum substructure involving clips or tracks. This dry-installation method allows for easy replacement of individual panels and creates a continuous thermal break."
                }
            ]}
        />
        </>
    );
}
