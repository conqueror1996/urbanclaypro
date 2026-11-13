import React from 'react';
import dynamic from 'next/dynamic';
import { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HybridGuidePage from '@/components/hybrid/HybridGuidePage';
import { getGuideData } from '@/lib/products';
import JsonLd from '@/components/JsonLd';

// Heavy animation component — load only on client after page paint
const GuidePageAnimate = dynamic(() => import('@/components/GuidePageAnimate'), {
    ssr: false,
    loading: () => <div className="w-full h-[70vh] bg-[#1a1512]" />,
});

interface GuidePageProps {
    searchParams: Promise<{ range?: string }>;
}

export async function generateMetadata({ searchParams }: GuidePageProps): Promise<Metadata> {
    const { range } = await searchParams;
    if (range === 'hybrid') {
        return {
            title: 'How to Choose Engineered Stone Cladding India | UrbanClay Modern Look Guide',
            description: 'Complete guide to selecting, specifying & installing UrbanClay engineered concrete stone panels. Cultured Stone, EarthCast, Flexible Sheet — product comparison, installation systems, substrate guide. Free samples pan-India.',
            keywords: [
                'engineered stone cladding india',
                'cultured stone panels india',
                'concrete stone cladding selection guide',
                'modern stone cladding installation india',
                'urbanclay modern look guide',
                'engineered stone vs natural stone india',
                'boundary wall stone cladding india',
                'facade stone panels price india',
                'concrete panel specification architects',
                'cultured stone mumbai delhi bangalore',
                'manufactured stone cladding india',
                'stone veneer panels india',
            ],
            openGraph: {
                title: 'Engineered Stone Selection Guide | UrbanClay Modern Look',
                description: 'Product comparison, installation guide, substrate compatibility and pricing for engineered concrete stone panels pan-India.',
                url: 'https://urbanclay.in/guide',
                siteName: 'UrbanClay Modern Look',
                locale: 'en_IN',
                type: 'article',
                images: [{ url: 'https://urbanclay.in/og-image-modern.png', width: 1200, height: 630, alt: 'UrbanClay Modern Look — Engineered Stone Selection Guide' }],
            },
            twitter: {
                card: 'summary_large_image',
                title: 'Engineered Stone Selection Guide | UrbanClay',
                description: 'How to choose cultured stone & concrete panels for modern Indian architecture.',
                images: ['https://urbanclay.in/og-image-modern.png'],
            },
            alternates: { canonical: 'https://urbanclay.in/guide' },
        };
    }
    return {
        title: 'Selection Guide & Maintenance | UrbanClay',
        description: 'Expert guide on choosing the right terracotta tiles, brick patterns, and maintenance tips for architectural projects.',
        keywords: [
            'terracotta selection guide',
            'brick laying patterns',
            'terracotta maintenance',
            'clay tile installation tips',
            'efflorescence prevention',
            'facade weatherproofing'
        ],
        openGraph: {
            title: 'Terracotta Selection & Maintenance Guide',
            description: 'Complete guide to choosing and caring for your clay surfaces.',
            url: 'https://claytile.in/guide',
            siteName: 'UrbanClay',
            locale: 'en_IN',
            type: 'article',
            images: [{ url: 'https://claytile.in/images/guide-cover.jpg', width: 1200, height: 630, alt: 'UrbanClay Selection Guide' }]
        },
        alternates: { canonical: 'https://claytile.in/guide' },
    };
}

export const revalidate = 60;

export default async function SelectionGuide({ searchParams }: GuidePageProps) {
    const { range } = await searchParams;

    // JSON-LD: HowTo schema for Classic (terracotta selection)
    const classicHowToSchema = {
        '@context': 'https://schema.org',
        '@type': 'HowTo',
        name: 'How to Choose & Maintain Terracotta Tiles and Brick Cladding',
        description: 'A complete guide to selecting the right terracotta tile, brick pattern, and maintenance routine for your architectural project.',
        url: 'https://claytile.in/guide',
        publisher: { '@id': 'https://claytile.in/#organization' },
        step: [
            { '@type': 'HowToStep', name: 'Identify Application', text: 'Determine if the surface is interior, exterior, facade, floor, or roof. This determines product category.' },
            { '@type': 'HowToStep', name: 'Choose Finish & Colour', text: 'Select from natural red, chocolate, grey, or buff tones. Consider whether you want a fired matt, wire-cut texture, or smooth finish.' },
            { '@type': 'HowToStep', name: 'Calculate Coverage', text: 'Measure wall area in sq ft. Add 10% wastage for cuts. Use our coverage calculator for exact quantities.' },
            { '@type': 'HowToStep', name: 'Specify the System', text: 'For facades: choose between dry-hung rainscreen or adhesive-fixed. For walls: standard tile adhesive. For floors: heavy-duty tile adhesive.' },
            { '@type': 'HowToStep', name: 'Order Samples', text: 'Request free samples to check colour and texture against your project lighting conditions before bulk ordering.' },
        ]
    };

    // JSON-LD: HowTo schema for Modern Look (engineered stone selection)
    const hybridHowToSchema = {
        '@context': 'https://schema.org',
        '@type': 'HowTo',
        name: 'How to Choose & Install Engineered Stone Panels — UrbanClay Modern Look',
        description: 'Complete guide to selecting and installing UrbanClay engineered concrete stone cladding panels for modern architecture.',
        url: 'https://urbanclay.in/guide',
        publisher: { '@id': 'https://urbanclay.in/#organization' },
        step: [
            { '@type': 'HowToStep', name: 'Choose Panel Type', text: 'Select Cultured Stone for natural fieldstone look, EarthCast for modern brick aesthetic, Flexible Sheet for curved surfaces, or Rope Weave for unique texture.' },
            { '@type': 'HowToStep', name: 'Confirm Substrate', text: 'Check substrate type: brick, block, concrete, or steel stud. Ensure surface is flat, clean, and structurally sound.' },
            { '@type': 'HowToStep', name: 'Calculate Quantity', text: 'Measure wall area. Add 8% for wastage. EarthCast covers 0.5 sqm per pack; Cultured Stone 0.4 sqm per box.' },
            { '@type': 'HowToStep', name: 'Choose Install Method', text: 'Direct adhesive bond for most applications. Mechanical anchor for high-rise or wet areas. Flexible Sheet needs flexible adhesive only.' },
            { '@type': 'HowToStep', name: 'Request Sample Pack', text: 'Order a free sample pack to verify colour and texture match under your project lighting before committing to full order.' },
        ]
    };

    if (range === 'hybrid') {
        const hybridFaqSchema = {
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: [
                { '@type': 'Question', name: 'What is engineered stone cladding?', acceptedAnswer: { '@type': 'Answer', text: 'Engineered stone cladding (also called cultured stone or manufactured stone) is a factory-made concrete composite product that replicates the look of natural stone, brick, or fieldstone. It is lighter, more consistent, and more affordable than natural stone. UrbanClay Modern Look panels are engineered in India for Indian climate conditions — UV-stable pigments, low water absorption, and 50+ year lifespan.' } },
                { '@type': 'Question', name: 'What is the price of cultured stone cladding in India?', acceptedAnswer: { '@type': 'Answer', text: 'Cultured stone cladding prices in India range from ₹85–₹220/sqft depending on the product type. EarthCast Brick Tile starts at ₹85/sqft, Flexible Sheet Stone at ₹95/sqft, and Cultured Stone fieldstone at ₹120–₹180/sqft. Rope Weave Cladding is ₹150–₹220/sqft. All prices include GST. Pan-India delivery in 3–5 days.' } },
                { '@type': 'Question', name: 'What is the difference between cultured stone and natural stone?', acceptedAnswer: { '@type': 'Answer', text: 'Natural stone is quarried, heavy (60–80 kg/m²), irregular, and expensive. Cultured stone is factory-manufactured, lighter (12–55 kg/m²), consistent in size and colour, and 40–60% cheaper. Engineered stone also performs better in Indian monsoon conditions with lower water absorption and zero efflorescence.' } },
                { '@type': 'Question', name: 'Can engineered stone be used on boundary walls and compound walls?', acceptedAnswer: { '@type': 'Answer', text: 'Yes — compound and boundary wall cladding is one of the most popular applications for UrbanClay Modern Look panels. Cultured Stone and EarthCast Brick Tile are specifically designed for exterior use, with mineral oxide pigments for UV stability and compressive strength ≥17 MPa. Delivery pan-India within 3–5 days.' } },
                { '@type': 'Question', name: 'How long does engineered stone cladding last in India?', acceptedAnswer: { '@type': 'Answer', text: 'UrbanClay Modern Look panels are rated for 50+ years lifespan under Indian conditions. Mineral oxide pigments are UV-stable and do not fade. The panels pass 50+ freeze-thaw cycles and BIS standards for water absorption. No painting, oiling, or polishing required — truly zero maintenance.' } },
            ]
        };
        const hybridBreadcrumbSchema = {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'UrbanClay Modern Look', item: 'https://urbanclay.in' },
                { '@type': 'ListItem', position: 2, name: 'Selection Guide', item: 'https://urbanclay.in/guide' },
            ]
        };

        // GEO: Speakable schema — tells voice AI (Google Assistant, Siri, Gemini)
        // which sections are authoritative answer content to read aloud
        const speakableSchema = {
            '@context': 'https://schema.org',
            '@type': 'WebPage',
            name: 'How to Choose Engineered Stone Cladding India | UrbanClay Modern Look Guide',
            url: 'https://urbanclay.in/guide',
            speakable: {
                '@type': 'SpeakableSpecification',
                cssSelector: ['h1', 'h2', '.speakable-answer'],
                xpath: [
                    '/html/head/title',
                    '/html/head/meta[@name=\'description\']/@content',
                ],
            },
            significantLink: [
                'https://urbanclay.in/products',
                'https://urbanclay.in/contact',
                'https://urbanclay.in/architects',
            ],
        };

        return (
            <>
                <JsonLd data={hybridHowToSchema} />
                <JsonLd data={hybridFaqSchema} />
                <JsonLd data={hybridBreadcrumbSchema} />
                <JsonLd data={speakableSchema} />
                <HybridGuidePage />
            </>
        );
    }

    const guideData = await getGuideData();
    return (
        <div className="bg-[var(--background)] text-[var(--foreground)]">
            <JsonLd data={classicHowToSchema} />
            <Header />
            <GuidePageAnimate heroImage={guideData?.heroImageUrl} />
            <Footer />
        </div>
    );
}
