import React from 'react';
import { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ArchitectPageAnimate from '@/components/ArchitectPageAnimate';
import HybridSystemsPage from '@/components/hybrid/HybridSystemsPage';
import JsonLd from '@/components/JsonLd';
import SpeakableSchema from '@/components/SpeakableSchema';
import { resolveRequestRange, MODERN_DOMAIN, CLASSIC_DOMAIN, getCanonicalUrl } from '@/lib/range-resolver';

interface ArchitectsPageProps {
    searchParams: Promise<{ range?: string }>;
}

export async function generateMetadata({ searchParams }: ArchitectsPageProps): Promise<Metadata> {
    const { range: rawRange } = await searchParams;
    const range = await resolveRequestRange(rawRange);

    if (range === 'hybrid') {
        const canonical = getCanonicalUrl('/architects', 'hybrid');
        return {
            title: 'Engineered Stone Installation Systems & Technical Specs India | UrbanClay Stone Series',
            description: 'Complete technical specifications, substrate compatibility matrix, mortar-bed & adhesive installation systems, and CAD details for UrbanClay Stone Series engineered stone panels.',
            keywords: [
                'cultured stone installation india',
                'engineered stone technical specifications india',
                'concrete stone panel installation guide',
                'modern cladding installation system',
                'facade stone substrate guide india',
                'stone cladding installation method statement',
                'cultured stone architect specification',
                'modern cladding for architects india',
                'concrete panel compressive strength india',
                'stone cladding technical data sheet',
            ],
            openGraph: {
                title: 'Engineered Stone Installation Systems | UrbanClay Stone Series',
                description: 'Technical specifications and installation systems for engineered concrete stone. Substrate guide, tools, and CAD details.',
                url: canonical,
                siteName: 'UrbanClay Stone Series',
                locale: 'en_IN',
                type: 'article',
                images: [{ url: `${MODERN_DOMAIN}/og-image-modern.png`, width: 1200, height: 630, alt: 'UrbanClay Stone Series — Technical Systems Guide' }],
            },
            twitter: {
                card: 'summary_large_image',
                title: 'Engineered Stone Installation Systems | UrbanClay',
                images: [`${MODERN_DOMAIN}/og-image-modern.png`],
            },
            alternates: { canonical },
        };
    }

    const canonical = getCanonicalUrl('/architects', 'clay');
    return {
        title: 'For Architects | Terracotta BIM, CAD & Rainscreen Specs | UrbanClay',
        description: 'The architectural resource studio for terracotta facade systems, rainscreen shop drawings, BIM objects, wind-load calculations & free physical sample boxes pan-India.',
        keywords: [
            'architects resources',
            'terracotta bim objects',
            'clay facade specifications',
            'custom terracotta profiles',
            'architectural terracotta india',
            'facade engineering support'
        ],
        openGraph: {
            title: 'For Architects | UrbanClay Studio',
            description: 'BIM Assets, Technical Specs & Bespoke Clay Facade Support for Indian Architects.',
            url: canonical,
            siteName: 'UrbanClay',
            locale: 'en_IN',
            type: 'website',
            images: [{ url: `${CLASSIC_DOMAIN}/images/architect-hero-confidence.webp`, width: 1200, height: 630, alt: 'UrbanClay for Architects' }]
        },
        twitter: {
            card: 'summary_large_image',
            title: 'For Architects | UrbanClay Studio',
            images: [`${CLASSIC_DOMAIN}/images/architect-hero-confidence.webp`],
        },
        alternates: { canonical },
    };
}

export const revalidate = 60;

export default async function ArchitectsPage({ searchParams }: ArchitectsPageProps) {
    const { range: rawRange } = await searchParams;
    const range = await resolveRequestRange(rawRange);

    const classicTechArticleSchema = {
        '@context': 'https://schema.org',
        '@type': 'TechArticle',
        headline: 'Technical Guide for Architects — Terracotta Facade Systems',
        description: 'BIM assets, technical specifications, substrate guides, and bespoke terracotta facade engineering across India.',
        url: `${CLASSIC_DOMAIN}/architects`,
        author: { '@id': `${CLASSIC_DOMAIN}/#organization` },
        publisher: { '@id': `${CLASSIC_DOMAIN}/#organization` },
        keywords: ['terracotta facade bim', 'clay facade specification', 'rainscreen cladding technical', 'architect resources india'],
        about: [
            { '@type': 'Thing', name: 'Terracotta Rainscreen Facade Systems' },
            { '@type': 'Thing', name: 'BIM Objects for Clay Cladding' },
            { '@type': 'Thing', name: 'Custom Terracotta Profiles India' },
        ],
        mainEntityOfPage: { '@type': 'WebPage', '@id': `${CLASSIC_DOMAIN}/architects` }
    };

    const classicBreadcrumbSchema = {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'UrbanClay', item: CLASSIC_DOMAIN },
            { '@type': 'ListItem', position: 2, name: 'For Architects', item: `${CLASSIC_DOMAIN}/architects` },
        ]
    };

    const hybridTechArticleSchema = {
        '@context': 'https://schema.org',
        '@type': 'TechArticle',
        headline: 'Engineered Stone Installation Systems — UrbanClay Stone Series Technical Guide',
        description: 'Complete technical specifications, substrate compatibility matrix, installation methods, and tools guide for UrbanClay engineered concrete stone panels.',
        url: `${MODERN_DOMAIN}/architects`,
        author: { '@id': `${MODERN_DOMAIN}/#organization` },
        publisher: { '@id': `${MODERN_DOMAIN}/#organization` },
        keywords: ['engineered stone installation india', 'concrete panel technical spec', 'modern cladding system', 'cultured stone installation guide', 'stone cladding substrate compatibility'],
        about: [
            { '@type': 'Thing', name: 'Engineered Stone Installation Systems' },
            { '@type': 'Thing', name: 'Substrate Compatibility for Stone Cladding' },
            { '@type': 'Thing', name: 'Mortar Bed vs Adhesive Bond vs Direct Fix' },
        ],
        mainEntityOfPage: { '@type': 'WebPage', '@id': `${MODERN_DOMAIN}/architects` }
    };

    if (range === 'hybrid') {
        const hybridFaqSchema = {
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: [
                { '@type': 'Question', name: 'What installation system is best for engineered stone cladding?', acceptedAnswer: { '@type': 'Answer', text: 'For most exterior applications, the Mortar Bed System works best on brick, block, concrete, and cement render substrates. For interior or lightweight applications, Adhesive Bond (C2TE) is fastest. For curved surfaces, columns, and soffits, use Direct Fix with Flexible Sheet Stone.' } },
                { '@type': 'Question', name: 'What are the technical specs of UrbanClay cultured stone panels?', acceptedAnswer: { '@type': 'Answer', text: 'Cultured Stone: compressive strength ≥17 MPa, water absorption <10%, 50+ freeze-thaw cycles, non-combustible, 25–35mm thickness, 45–55 kg/m². EarthCast Brick Tile: ≥20 MPa, <8% absorption, 20–28mm, 38–48 kg/m². Flexible Sheet: ≥15 MPa, 8–12mm, 12–18 kg/m². All use UV-stable mineral oxide pigments.' } },
                { '@type': 'Question', name: 'Is engineered stone cladding suitable for high-rise buildings?', acceptedAnswer: { '@type': 'Answer', text: 'Yes, with supplementary mechanical anchors above G+4 alongside the mortar bed system. Contact our specification desk for project-specific installation method statements and wind-load guidance.' } },
                { '@type': 'Question', name: 'Can you provide CAD details and specification clauses?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. We supply CAD/DXF installation sections, method statement PDFs, and tender specification clauses pan-India upon request.' } },
                { '@type': 'Question', name: 'What substrate preparation is required before installing engineered stone?', acceptedAnswer: { '@type': 'Answer', text: 'Substrates must be structurally sound, clean, and plumb within 5mm per meter. Apply bonding primer on porous walls, and cure scratch coats 24 hours prior to mortar-bed cladding.' } },
            ]
        };
        const hybridBreadcrumbSchema = {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'UrbanClay Stone Series', item: MODERN_DOMAIN },
                { '@type': 'ListItem', position: 2, name: 'Technical Systems', item: `${MODERN_DOMAIN}/architects` },
            ]
        };
        return (
            <>
                <JsonLd data={[hybridTechArticleSchema, hybridFaqSchema, hybridBreadcrumbSchema]} />
                <SpeakableSchema url={`${MODERN_DOMAIN}/architects`} cssSelectors={['h1', 'h2', '.faq-answer']} />
                <HybridSystemsPage />
            </>
        );
    }

    const data = null;
    return (
        <div className="min-h-screen bg-[var(--background)] text-[var(--foreground)] selection:bg-[var(--terracotta)] selection:text-white">
            <JsonLd data={[classicTechArticleSchema, classicBreadcrumbSchema]} />
            <SpeakableSchema url={`${CLASSIC_DOMAIN}/architects`} cssSelectors={['h1', 'h2', 'p']} />
            <Header range={range} />
            <ArchitectPageAnimate heroImage={data} />
            <Footer range={range} />
        </div>
    );
}
