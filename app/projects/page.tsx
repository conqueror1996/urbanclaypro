import React from 'react';
import { getProjects } from '@/lib/products';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ProjectsPageAnimate from '@/components/ProjectsPageAnimate';
import { Metadata } from 'next';
import dynamic from 'next/dynamic';
import JsonLd from '@/components/JsonLd';

const ProjectAtlas = dynamic(() => import('@/components/ProjectAtlas'), {
    loading: () => <div className="h-[600px] bg-[#2A1E16] animate-pulse" />
});

interface ProjectsPageProps {
    searchParams: Promise<{ range?: string }>;
}

export async function generateMetadata({ searchParams }: ProjectsPageProps): Promise<Metadata> {
    const { range } = await searchParams;
    if (range === 'hybrid') {
        return {
            title: 'Modern Look Projects & Case Studies | UrbanClay',
            description: 'Explore our portfolio of engineered concrete stone and modern cladding projects across India. See how architects use UrbanClay Modern Look.',
            keywords: [
                'modern concrete facade projects india',
                'engineered stone cladding case studies',
                'modern architecture india',
                'concrete panel facade',
                'urbanclay modern look portfolio',
            ],
            openGraph: {
                title: 'Modern Look Projects | UrbanClay Portfolio',
                description: 'Showcasing the best engineered concrete and modern cladding architecture in India.',
                url: 'https://urbanclay.in/projects',
                siteName: 'UrbanClay',
                type: 'website',
                locale: 'en_IN',
                images: ['https://urbanclay.in/images/modern-concrete-hero.webp'],
            },
            alternates: { canonical: 'https://urbanclay.in/projects' },
        };
    }
    return {
        title: 'Architectural Projects & Case Studies | UrbanClay India',
        description: 'Explore our portfolio of terracotta facades, exposed brick houses, and commercial projects across India. See how architects use UrbanClay.',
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
            description: 'Showcasing the best terracotta and clay architecture in India.',
            url: 'https://claytile.in/projects',
            siteName: 'UrbanClay',
            type: 'website',
            locale: 'en_IN',
            images: ['https://claytile.in/images/premium-terracotta-facade.webp'],
        },
        alternates: { canonical: 'https://claytile.in/projects' },
    };
}

export const revalidate = 60;

export default async function ProjectsPage({ searchParams }: ProjectsPageProps) {
    const { range: rawRange } = await searchParams;
    const range = rawRange === 'hybrid' ? 'hybrid' : 'clay';
    const rawProjects = await getProjects(range);

    // Deduplicate by slug, prioritizing the entry with an image if there are duplicates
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

    // Type Safety Fix: ensure imageUrl is string
    const projects = Array.from(uniqueProjectsMap.values()).map(p => ({
        ...p,
        imageUrl: p.imageUrl || '' // Fallback to empty string if undefined
    }));

    const baseUrl = range === 'hybrid' ? 'https://urbanclay.in' : 'https://claytile.in';

    const projectsCollectionSchema = {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        '@id': `${baseUrl}/projects`,
        name: range === 'hybrid' ? 'UrbanClay Modern Look — Project Portfolio' : 'UrbanClay Classic Look — Architectural Projects',
        description: range === 'hybrid'
            ? 'Portfolio of engineered concrete stone and modern cladding projects across India.'
            : 'Portfolio of terracotta facade, exposed brick, and clay cladding projects across India.',
        url: `${baseUrl}/projects`,
        publisher: { '@id': `${baseUrl}/#organization` },
        numberOfItems: projects.length,
        ...(projects.length > 0 && {
            itemListElement: projects.slice(0, 10).map((p, i) => ({
                '@type': 'ListItem',
                position: i + 1,
                name: p.title,
                url: `${baseUrl}/projects/${p.slug}${range === 'hybrid' ? '?range=hybrid' : ''}`
            }))
        })
    };

    return (
        <div className="bg-[var(--background)] text-[var(--foreground)] min-h-screen">
            <JsonLd data={projectsCollectionSchema} />
            <Header range={range} />
            <ProjectsPageAnimate
                projects={projects}
                AtlasComponent={<ProjectAtlas projects={projects} />}
            />
            <Footer />
        </div>
    );
}
