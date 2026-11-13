import React from 'react';
import { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ArchitectPageAnimate from '@/components/ArchitectPageAnimate';
import HybridSystemsPage from '@/components/hybrid/HybridSystemsPage';
import { getArchitectsGuideData } from '@/lib/products';
import JsonLd from '@/components/JsonLd';

interface ArchitectsPageProps {
    searchParams: Promise<{ range?: string }>;
}

export async function generateMetadata({ searchParams }: ArchitectsPageProps): Promise<Metadata> {
    const { range } = await searchParams;
    if (range === 'hybrid') {
        return {
            title: 'Engineered Stone Installation Systems & Technical Specs India | UrbanClay Modern Look',
            description: 'Complete technical specifications, installation systems, and substrate guides for UrbanClay engineered concrete stone panels. Mortar bed, adhesive bond, direct-fix systems. For architects and specifiers.',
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
                title: 'Engineered Stone Installation Systems | UrbanClay Modern Look',
                description: 'Technical specifications and installation systems for engineered concrete stone. Substrate guide, tools, and CAD details.',
                url: 'https://urbanclay.in/architects',
                siteName: 'UrbanClay Modern Look',
                locale: 'en_IN',
                type: 'article',
                images: [{ url: 'https://urbanclay.in/og-image-modern.png', width: 1200, height: 630, alt: 'UrbanClay Modern Look — Technical Systems Guide' }],
            },
            twitter: {
                card: 'summary_large_image',
                title: 'Engineered Stone Installation Systems | UrbanClay',
                images: ['https://urbanclay.in/og-image-modern.png'],
            },
            alternates: { canonical: 'https://urbanclay.in/architects' },
        };
    }
    return {
        title: 'For Architects | UrbanClay Studio',
        description: 'The digital atelier for architects. Access high-fidelity BIM assets, technical specifications, and bespoke manufacturing services.',
        keywords: [
            'architects resources',
            'terracotta bim objects',
            'clay facade specifications',
            'custom terracotta manufacturing',
            'architectural terracotta india',
            'facade engineering support'
        ],
        openGraph: {
            title: 'For Architects | UrbanClay Studio',
            description: 'BIM Assets, Technical Specs & Bespoke Manufacturing for Architects.',
            url: 'https://claytile.in/architects',
            siteName: 'UrbanClay',
            locale: 'en_IN',
            type: 'website',
            images: [{ url: 'https://claytile.in/images/architect-hero-confidence.webp', width: 1200, height: 630, alt: 'UrbanClay for Architects' }]
        },
        alternates: { canonical: 'https://claytile.in/architects' },
    };
}

export const revalidate = 60;

export default async function ArchitectsPage({ searchParams }: ArchitectsPageProps) {
    const { range } = await searchParams;

    const classicTechArticleSchema = {
        '@context': 'https://schema.org',
        '@type': 'TechArticle',
        headline: 'Technical Guide for Architects — Terracotta Facade Systems',
        description: 'BIM assets, technical specifications, substrate guides, and bespoke manufacturing services for terracotta facade systems.',
        url: 'https://claytile.in/architects',
        author: { '@id': 'https://claytile.in/#organization' },
        publisher: { '@id': 'https://claytile.in/#organization' },
        keywords: ['terracotta facade bim', 'clay facade specification', 'rainscreen cladding technical', 'architect resources india'],
        about: [
            { '@type': 'Thing', name: 'Terracotta Rainscreen Facade Systems' },
            { '@type': 'Thing', name: 'BIM Objects for Clay Cladding' },
            { '@type': 'Thing', name: 'Custom Terracotta Manufacturing India' },
        ],
        mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://claytile.in/architects' }
    };

    const hybridTechArticleSchema = {
        '@context': 'https://schema.org',
        '@type': 'TechArticle',
        headline: 'Engineered Stone Installation Systems — UrbanClay Modern Look Technical Guide',
        description: 'Complete technical specifications, substrate compatibility matrix, installation methods, and tools guide for UrbanClay engineered concrete stone panels.',
        url: 'https://urbanclay.in/architects',
        author: { '@id': 'https://urbanclay.in/#organization' },
        publisher: { '@id': 'https://urbanclay.in/#organization' },
        keywords: ['engineered stone installation india', 'concrete panel technical spec', 'modern cladding system', 'cultured stone installation guide', 'stone cladding substrate compatibility'],
        about: [
            { '@type': 'Thing', name: 'Engineered Stone Installation Systems' },
            { '@type': 'Thing', name: 'Substrate Compatibility for Stone Cladding' },
            { '@type': 'Thing', name: 'Mortar Bed vs Adhesive Bond vs Direct Fix' },
        ],
        mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://urbanclay.in/architects' }
    };

    if (range === 'hybrid') {
        const hybridFaqSchema = {
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: [
                { '@type': 'Question', name: 'What installation system is best for engineered stone cladding?', acceptedAnswer: { '@type': 'Answer', text: 'For most exterior applications, the Mortar Bed System is the gold standard — it works on brick, block, concrete, and cement render substrates. For interior or lightweight applications, the Adhesive Bond System is fastest. For curved surfaces, columns, and soffits, use the Direct Fix system with Flexible Sheet panels.' } },
                { '@type': 'Question', name: 'What are the technical specs of UrbanClay cultured stone panels?', acceptedAnswer: { '@type': 'Answer', text: 'Cultured Stone: compressive strength ≥17 MPa, water absorption <10%, 50+ freeze-thaw cycles, non-combustible, 25–35mm thickness, 45–55 kg/m². EarthCast Brick Tile: ≥20 MPa, <8% absorption, 20–28mm, 38–48 kg/m². Flexible Sheet: ≥15 MPa, 8–12mm, 12–18 kg/m² (lightest option). All products use UV-stable mineral oxide pigments.' } },
                { '@type': 'Question', name: 'Is engineered stone cladding suitable for high-rise buildings?', acceptedAnswer: { '@type': 'Answer', text: 'Yes, with the correct mechanical anchor system. For high-rise applications (above G+4), we recommend the Mortar Bed system with additional mechanical fixings rather than adhesive-only. Contact our technical team for project-specific installation method statements and load calculations.' } },
                { '@type': 'Question', name: 'Can you provide CAD details and specification clauses?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. We provide CAD/DXF installation section details, full installation method statement PDFs, and NBS-style specification clauses for tender documentation. Contact us via email or WhatsApp with your project details to receive the technical package.' } },
                { '@type': 'Question', name: 'What substrate preparation is required before installing engineered stone?', acceptedAnswer: { '@type': 'Answer', text: 'The substrate must be structurally sound, clean, free of loose material, and plumb within 5mm per meter. For porous substrates, apply a bonding primer before adhesive. For the mortar bed system, a scratch coat (key coat) must cure 24 hours before panel installation. Surface temperature should be between 5°C and 35°C during installation.' } },
            ]
        };
        const hybridBreadcrumbSchema = {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'UrbanClay Modern Look', item: 'https://urbanclay.in' },
                { '@type': 'ListItem', position: 2, name: 'Technical Systems', item: 'https://urbanclay.in/architects' },
            ]
        };
        return (
            <>
                <JsonLd data={hybridTechArticleSchema} />
                <JsonLd data={hybridFaqSchema} />
                <JsonLd data={hybridBreadcrumbSchema} />
                <HybridSystemsPage />
            </>
        );
    }

    const data = await getArchitectsGuideData();
    return (
        <div className="min-h-screen bg-[var(--background)] text-[var(--foreground)] selection:bg-[var(--terracotta)] selection:text-white">
            <JsonLd data={classicTechArticleSchema} />
            <Header />
            <ArchitectPageAnimate heroImage={data?.heroImageUrl} />
            <Footer />
        </div>
    );
}
