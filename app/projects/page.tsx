import React from 'react';
import { getProjects } from '@/lib/products';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ProjectsPageAnimate from '@/components/ProjectsPageAnimate';
import { Metadata } from 'next';
import dynamic from 'next/dynamic';
import JsonLd from '@/components/JsonLd';
import SpeakableSchema from '@/components/SpeakableSchema';
import { resolveRequestRange, MODERN_DOMAIN, CLASSIC_DOMAIN, getCanonicalUrl } from '@/lib/range-resolver';

const ProjectAtlas = dynamic(() => import('@/components/ProjectAtlas'), {
    loading: () => <div className="h-[600px] bg-[#2A1E16] animate-pulse" />
});

interface ProjectsPageProps {
    searchParams: Promise<{ range?: string }>;
}

export async function generateMetadata({ searchParams }: ProjectsPageProps): Promise<Metadata> {
    const { range: rawRange } = await searchParams;
    const range = await resolveRequestRange(rawRange);

    if (range === 'hybrid') {
        const canonical = getCanonicalUrl('/projects', 'hybrid');
        return {
            title: 'Stone Series Projects & Engineered Stone Case Studies | UrbanClay',
            description: 'Explore our portfolio of cultured stone, EarthCast concrete brick & flexible stone sheet facade projects across Mumbai, Goa, Bengaluru & pan-India.',
            keywords: [
                'modern concrete facade projects india',
                'engineered stone cladding case studies',
                'cultured stone villa mumbai goa',
                'concrete panel facade india',
                'urbanclay modern look portfolio',
            ],
            openGraph: {
                title: 'Stone Series Projects | UrbanClay Portfolio',
                description: 'Architectural engineered concrete stone cladding projects across India.',
                url: canonical,
                siteName: 'UrbanClay Stone Series',
                type: 'website',
                locale: 'en_IN',
                images: [{ url: `${MODERN_DOMAIN}/og-image-modern.png`, width: 1200, height: 630, alt: 'UrbanClay Stone Series Portfolio' }],
            },
            twitter: {
                card: 'summary_large_image',
                title: 'Stone Series Projects | UrbanClay Portfolio',
                images: [`${MODERN_DOMAIN}/og-image-modern.png`],
            },
            alternates: { canonical },
        };
    }

    const canonical = getCanonicalUrl('/projects', 'clay');
    return {
        title: 'Architectural Projects & Case Studies | UrbanClay India',
        description: 'Explore our portfolio of terracotta facades, exposed brick houses, flexible brick tiles, and commercial clay projects across India.',
        keywords: [
            'architectural projects india',
            'terracotta facade case studies',
            'exposed brick house designs',
            'modern indian architecture',
            'sustainable building projects',
            'urbanclay portfolio',
            'facade design ideas'
        ],
        openGraph: {
            title: 'Architectural Projects | UrbanClay Portfolio',
            description: 'Showcasing terracotta facade, exposed brick, and clay architecture across India.',
            url: canonical,
            siteName: 'UrbanClay',
            type: 'website',
            locale: 'en_IN',
            images: [{ url: `${CLASSIC_DOMAIN}/images/premium-terracotta-facade.webp`, width: 1200, height: 630, alt: 'UrbanClay Architectural Projects' }],
        },
        twitter: {
            card: 'summary_large_image',
            title: 'Architectural Projects | UrbanClay Portfolio',
            images: [`${CLASSIC_DOMAIN}/images/premium-terracotta-facade.webp`],
        },
        alternates: { canonical },
    };
}

export const revalidate = 60;

export default async function ProjectsPage({ searchParams }: ProjectsPageProps) {
    const { range: rawRange } = await searchParams;
    const range = await resolveRequestRange(rawRange);
    const rawProjects = await getProjects(range);

    const uniqueProjectsMap = new Map();
    for (const p of rawProjects) {
        if (uniqueProjectsMap.has(p.slug)) {
            const existing = uniqueProjectsMap.get(p.slug);
            if (!existing.imageUrl && p.imageUrl) {
                uniqueProjectsMap.set(p.slug, p);
            }
        } else {
            uniqueProjectsMap.set(p.slug, p);
        }
    }

    const projects = Array.from(uniqueProjectsMap.values()).map(p => ({
        ...p,
        imageUrl: p.imageUrl || ''
    }));

    const baseUrl = range === 'hybrid' ? MODERN_DOMAIN : CLASSIC_DOMAIN;
    const canonicalUrl = getCanonicalUrl('/projects', range);

    const projectsCollectionSchema = {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        '@id': `${canonicalUrl}#collection`,
        name: range === 'hybrid' ? 'UrbanClay Stone Series — Project Portfolio' : 'UrbanClay Clay Series — Architectural Projects',
        description: range === 'hybrid'
            ? 'Portfolio of engineered concrete stone and modern cladding projects across India.'
            : 'Portfolio of terracotta facade, exposed brick, and clay cladding projects across India.',
        url: canonicalUrl,
        publisher: { '@id': `${baseUrl}/#organization` },
        numberOfItems: projects.length,
        ...(projects.length > 0 && {
            mainEntity: {
                '@type': 'ItemList',
                numberOfItems: projects.length,
                itemListElement: projects.slice(0, 12).map((p, i) => ({
                    '@type': 'ListItem',
                    position: i + 1,
                    name: p.title,
                    url: `${baseUrl}/projects/${p.slug}`
                }))
            }
        })
    };

    const breadcrumbSchema = {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
            { '@type': 'ListItem', position: 1, name: range === 'hybrid' ? 'UrbanClay Stone Series' : 'UrbanClay', item: baseUrl },
            { '@type': 'ListItem', position: 2, name: 'Projects', item: canonicalUrl },
        ]
    };

    return (
        <div className="bg-[var(--background)] text-[var(--foreground)] min-h-screen">
            <JsonLd data={[projectsCollectionSchema, breadcrumbSchema]} />
            <SpeakableSchema url={canonicalUrl} cssSelectors={['h1', 'p']} />
            <Header range={range} />
            <ProjectsPageAnimate
                projects={projects}
                AtlasComponent={<ProjectAtlas projects={projects} />}
                range={range}
            />
            <Footer range={range} />
        </div>
    );
}
