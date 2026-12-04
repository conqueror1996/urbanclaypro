import React from 'react';
import { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HybridGuidePage from '@/components/hybrid/HybridGuidePage';
import JsonLd from '@/components/JsonLd';
import SpeakableSchema from '@/components/SpeakableSchema';
import { getProducts } from '@/lib/products';
import GuidePageAnimate from '@/components/GuidePageAnimate';
import { resolveRequestRange, MODERN_DOMAIN, CLASSIC_DOMAIN, getCanonicalUrl } from '@/lib/range-resolver';

interface GuidePageProps {
    searchParams: Promise<{ range?: string }>;
}

export async function generateMetadata({ searchParams }: GuidePageProps): Promise<Metadata> {
    const { range: rawRange } = await searchParams;
    const range = await resolveRequestRange(rawRange);

    if (range === 'hybrid') {
        const canonical = getCanonicalUrl('/guide', 'hybrid');
        return {
            title: 'How to Choose Engineered Stone Cladding India | UrbanClay Stone Series Guide',
            description: 'Complete guide to selecting, specifying & installing UrbanClay engineered concrete stone panels. Cultured Stone, EarthCast, Flexible Sheet & Rope Weave comparison, substrate matrix & pricing pan-India.',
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
                title: 'Engineered Stone Selection Guide | UrbanClay Stone Series',
                description: 'Product comparison, installation guide, substrate compatibility and pricing for engineered concrete stone panels pan-India.',
                url: canonical,
                siteName: 'UrbanClay Stone Series',
                locale: 'en_IN',
                type: 'article',
                images: [{ url: `${MODERN_DOMAIN}/og-image-modern.png`, width: 1200, height: 630, alt: 'UrbanClay Stone Series — Engineered Stone Selection Guide' }],
            },
            twitter: {
                card: 'summary_large_image',
                title: 'Engineered Stone Selection Guide | UrbanClay',
                description: 'How to choose cultured stone & concrete panels for modern Indian architecture.',
                images: [`${MODERN_DOMAIN}/og-image-modern.png`],
            },
            alternates: { canonical },
        };
    }

    const canonical = getCanonicalUrl('/guide', 'clay');
    return {
        title: 'Terracotta & Clay Cladding Selection Guide | 5 Systems Compared | UrbanClay',
        description: 'Expert architectural guide on choosing between Exposed Wirecut Brick, 3mm Flexible Brick Tiles, Handmade Bricks, Terracotta Facade Panels & Terracotta Jali in India.',
        keywords: [
            'terracotta selection guide',
            'brick laying patterns',
            'terracotta maintenance',
            'clay tile installation tips',
            'efflorescence prevention',
            'facade weatherproofing',
            'flexible brick tile vs wirecut brick',
        ],
        openGraph: {
            title: 'Terracotta Selection & Specification Guide | UrbanClay',
            description: 'Complete architectural guide comparing 5 clay & terracotta facade systems by price, weight, thickness & use case.',
            url: canonical,
            siteName: 'UrbanClay',
            locale: 'en_IN',
            type: 'article',
            images: [{ url: `${CLASSIC_DOMAIN}/images/guide-hero-clay.jpg`, width: 1200, height: 630, alt: 'UrbanClay Selection Guide' }]
        },
        twitter: {
            card: 'summary_large_image',
            title: 'Terracotta Selection Guide | UrbanClay India',
            images: [`${CLASSIC_DOMAIN}/images/guide-hero-clay.jpg`],
        },
        alternates: { canonical },
    };
}

export const revalidate = 60;

export default async function SelectionGuide({ searchParams }: GuidePageProps) {
    const { range: rawRange } = await searchParams;
    const range = await resolveRequestRange(rawRange);

    const classicHowToSchema = {
        '@context': 'https://schema.org',
        '@type': 'HowTo',
        name: 'How to Choose & Maintain Terracotta Tiles and Brick Cladding',
        description: 'A complete guide to selecting the right terracotta tile, brick pattern, and maintenance routine for architectural projects in India.',
        url: `${CLASSIC_DOMAIN}/guide`,
        publisher: { '@id': `${CLASSIC_DOMAIN}/#organization` },
        step: [
            { '@type': 'HowToStep', position: 1, name: 'Identify Application', text: 'Determine if the surface is interior feature wall, exterior facade, curved column, floor, or ventilation screen.' },
            { '@type': 'HowToStep', position: 2, name: 'Choose System & Weight', text: 'Select 3mm Flexible Brick Tiles (6–8 kg/m²) for curves and retrofits, Wirecut Bricks for crisp masonry, or Rainscreen Panels for high-rises.' },
            { '@type': 'HowToStep', position: 3, name: 'Calculate Coverage', text: 'Measure wall area in sq ft and add 10% wastage allowance for edge cuts.' },
            { '@type': 'HowToStep', position: 4, name: 'Specify Fixing System', text: 'Use C2TE polymer adhesive for thin/flexible cladding or aluminium 6063-T5 dry clips for rainscreen facades.' },
            { '@type': 'HowToStep', position: 5, name: 'Order Free Samples', text: 'Test physical samples under actual project lighting before confirming bulk production.' },
        ]
    };

    const classicFaqSchema = {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: [
            { '@type': 'Question', name: 'Which UrbanClay terracotta system is lightest for existing walls and curves?', acceptedAnswer: { '@type': 'Answer', text: '3mm Flexible Brick Tiles weigh just 6–8 kg/m² (90% lighter than full clay brick) and wrap around circular columns down to 30cm radius using polymer tile adhesive.' } },
            { '@type': 'Question', name: 'What is the price range across all 5 UrbanClay clay facade systems?', acceptedAnswer: { '@type': 'Answer', text: 'Wirecut Exposed Bricks start at ₹45–₹95/sqft, Flexible Brick Tiles ₹85–₹150/sqft, Handmade Brick Tiles ₹120–₹220/sqft, Terracotta Jali ₹180–₹450/sqft, and Terracotta Rainscreen Panels ₹350–₹800/sqft.' } },
            { '@type': 'Question', name: 'Which clay facade system qualifies for high-rise commercial towers and LEED/IGBC credits?', acceptedAnswer: { '@type': 'Answer', text: 'Ventilated Terracotta Facade Panels use dry mechanical aluminium clipping with a ventilated thermal cavity, carrying Class A1 fire safety and contributing to IGBC/LEED energy and regional material credits.' } },
        ]
    };

    const classicBreadcrumbSchema = {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'UrbanClay', item: CLASSIC_DOMAIN },
            { '@type': 'ListItem', position: 2, name: 'Selection Guide', item: `${CLASSIC_DOMAIN}/guide` },
        ]
    };

    const hybridHowToSchema = {
        '@context': 'https://schema.org',
        '@type': 'HowTo',
        name: 'How to Choose & Install Engineered Stone Panels — UrbanClay Stone Series',
        description: 'Complete guide to selecting and installing UrbanClay engineered concrete stone cladding panels for modern architecture.',
        url: `${MODERN_DOMAIN}/guide`,
        publisher: { '@id': `${MODERN_DOMAIN}/#organization` },
        step: [
            { '@type': 'HowToStep', position: 1, name: 'Choose Panel Type', text: 'Select Cultured Stone for natural fieldstone look, EarthCast for modern brick aesthetic, Flexible Sheet for curved surfaces, or Rope Weave for 3D relief texture.' },
            { '@type': 'HowToStep', position: 2, name: 'Confirm Substrate', text: 'Check substrate type: brick, block, concrete, or cement board. Ensure surface is flat, clean, and structurally sound.' },
            { '@type': 'HowToStep', position: 3, name: 'Calculate Quantity', text: 'Measure wall area in sq ft and add 8–10% wastage for corner returns and openings.' },
            { '@type': 'HowToStep', position: 4, name: 'Choose Install Method', text: 'Use Mortar Bed for full stone panels outdoors, C2TE polymer adhesive for EarthCast/Flexible Sheet, and mechanical anchors above G+4.' },
            { '@type': 'HowToStep', position: 5, name: 'Request Sample Pack', text: 'Order a free sample pack to verify stone relief and mineral pigment tone under project lighting.' },
        ]
    };

    if (range === 'hybrid') {
        const hybridFaqSchema = {
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: [
                { '@type': 'Question', name: 'What is engineered stone cladding?', acceptedAnswer: { '@type': 'Answer', text: 'Engineered stone cladding (also called cultured stone or manufactured stone) is a factory-cast concrete composite product replicating natural fieldstone, brick, or ledgestone at 60% less weight with UV-stable iron oxide pigments and zero maintenance.' } },
                { '@type': 'Question', name: 'What is the price of cultured stone cladding in India?', acceptedAnswer: { '@type': 'Answer', text: 'UrbanClay Stone Series panels range ₹85–₹180/sqft: EarthCast Brick Tile ₹85–₹130/sqft, Flexible Sheet Stone ₹95–₹140/sqft, Cultured Stone ₹110–₹160/sqft, and Rope Weave ₹140–₹180/sqft with 2–5 day pan-India dispatch.' } },
                { '@type': 'Question', name: 'What is the difference between cultured stone and natural stone?', acceptedAnswer: { '@type': 'Answer', text: 'Natural stone is quarried, heavy (60–110 kg/m²), irregular, and requires periodic sealing. Cultured stone weighs 12–55 kg/m², has calibrated ±1mm thickness, costs 40–60% less, and requires zero maintenance.' } },
                { '@type': 'Question', name: 'Can engineered stone be used on boundary walls and compound walls?', acceptedAnswer: { '@type': 'Answer', text: 'Yes — boundary wall and exterior villa facade cladding are signature applications for Cultured Stone and EarthCast panels, offering ≥17–20 MPa strength and 500-hour coastal salt-spray durability.' } },
                { '@type': 'Question', name: 'How long does engineered stone cladding last in India?', acceptedAnswer: { '@type': 'Answer', text: 'Panels carry UV-stable integral iron oxide colour rated for 25+ years without fading and 50+ years structural lifespan with 50+ freeze-thaw cycles.' } },
            ]
        };
        const hybridBreadcrumbSchema = {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'UrbanClay Stone Series', item: MODERN_DOMAIN },
                { '@type': 'ListItem', position: 2, name: 'Selection Guide', item: `${MODERN_DOMAIN}/guide` },
            ]
        };

        return (
            <>
                <JsonLd data={[hybridHowToSchema, hybridFaqSchema, hybridBreadcrumbSchema]} />
                <SpeakableSchema url={`${MODERN_DOMAIN}/guide`} cssSelectors={['h1', 'h2', '.speakable-answer', '.faq-answer']} />
                <HybridGuidePage />
            </>
        );
    }

    const productImages = await getClayProductImages();

    return (
        <div className="bg-[var(--background)] text-[var(--foreground)]">
            <JsonLd data={[classicHowToSchema, classicFaqSchema, classicBreadcrumbSchema]} />
            <SpeakableSchema url={`${CLASSIC_DOMAIN}/guide`} cssSelectors={['h1', 'h2', '.speakable-answer', '.faq-answer']} />
            <Header range={range} />
            <GuidePageAnimate heroImage="/images/guide-hero-clay.jpg" productImages={productImages} />
            <Footer range={range} />
        </div>
    );
}

/** Fetch real product images from Sanity for each guide system card */
async function getClayProductImages(): Promise<Record<string, string>> {
    try {
        const products = await getProducts('clay');
        const imageMap: Record<string, string> = {};

        const slugMapping: Record<string, string[]> = {
            'exposed-brick': ['wirecut-brick-tile-kilnedge', 'elevation-bricks', 'capusule-brick'],
            'flexible-brick': ['flexible-brick-tile'],
            'handmade': ['handmade-series-single-tone', 'handmade-series', 'handmade-linear-series'],
            'terracotta-panels': ['facade-panel'],
            'terracotta-jali': ['clay-breeze-blocks', 'concrete-breeze-block'],
            'wirecut': ['wirecut-brick-tile-kilnedge', 'elevation-bricks'],
            'pressed': ['pressed-series', 'pressed-floor-tile', 'precision-press-smooth-series'],
        };

        for (const [systemId, slugs] of Object.entries(slugMapping)) {
            for (const slug of slugs) {
                const product = products.find(p => p.slug === slug);
                if (product) {
                    const img = product.imageUrl || product.variants?.[0]?.imageUrl;
                    if (img) {
                        imageMap[systemId] = img;
                        break;
                    }
                }
            }
        }

        return imageMap;
    } catch {
        return {};
    }
}
