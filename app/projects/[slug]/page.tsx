import Header from '@/components/Header';
import React from 'react';
import { notFound } from 'next/navigation';
import { getProject } from '@/lib/products';
import { Metadata } from 'next';
import ProjectDetailView from '@/components/project-page/ProjectDetailView';
import Footer from '@/components/Footer';
import JsonLd from '@/components/JsonLd';

// Force dynamic rendering
export const dynamic = 'force-dynamic';

interface PageProps {
    params: Promise<{ slug: string }>;
    searchParams: Promise<{ range?: string }>;
}

export async function generateMetadata({ params, searchParams }: PageProps): Promise<Metadata> {
    const [{ slug }, sp] = await Promise.all([params, searchParams]);
    const range = sp.range === 'hybrid' ? 'hybrid' : 'clay';
    const project = await getProject(slug, range);

    if (!project) {
        return {
            title: 'Project Not Found | UrbanClay',
        };
    }

    const productsUsedNames = project.productsUsed?.map(p => p.title) || [];
    const baseKeywords = [project.title, project.location, project.type, 'Architectural Facade', 'UrbanClay Projects'];
    const keywords = Array.from(new Set([...baseKeywords, ...productsUsedNames]));

    const isHybrid = range === 'hybrid';
    const baseUrl = isHybrid ? 'https://urbanclay.in' : 'https://claytile.in';

    return {
        title: `${project.title} | ${isHybrid ? 'Modern Look' : 'Premium'} ${project.type || 'Architectural'} in ${project.location || 'India'} | UrbanClay`,
        description: project.description?.slice(0, 160) || `Explore the architectural excellence of ${project.title} in ${project.location}. ${isHybrid ? 'Engineered concrete stone' : 'Premium terracotta materials'} by UrbanClay.`,
        keywords: keywords,
        openGraph: {
            title: project.title,
            description: project.description?.slice(0, 160),
            url: `${baseUrl}/projects/${slug}${isHybrid ? '?range=hybrid' : ''}`,
            siteName: 'UrbanClay',
            locale: 'en_IN',
            type: 'website',
            images: [
                {
                    url: project.imageUrl || `/api/og?type=project&slug=${slug}`,
                    width: 1200,
                    height: 630,
                    alt: project.title,
                },
            ],
        },
        alternates: {
            canonical: `${baseUrl}/projects/${slug}${isHybrid ? '?range=hybrid' : ''}`
        },
        twitter: {
            card: 'summary_large_image',
            title: `${project.title} | ${project.location}`,
            description: project.description?.slice(0, 200),
            images: [project.imageUrl || `/api/og?type=project&slug=${slug}`],
        },
    };
}

export default async function ProjectDetailPage({ params, searchParams }: PageProps) {
    const [{ slug }, sp] = await Promise.all([params, searchParams]);
    const range = sp.range === 'hybrid' ? 'hybrid' : 'clay';
    const project = await getProject(slug, range);

    if (!project) {
        notFound();
    }

    const isHybrid = range === 'hybrid';
    const baseUrl = isHybrid ? 'https://urbanclay.in' : 'https://claytile.in';

    const breadcrumbJsonLd = {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        'itemListElement': [
            { '@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': baseUrl },
            { '@type': 'ListItem', 'position': 2, 'name': 'Projects', 'item': `${baseUrl}/projects` },
            { '@type': 'ListItem', 'position': 3, 'name': project.title, 'item': `${baseUrl}/projects/${project.slug}${isHybrid ? '?range=hybrid' : ''}` }
        ]
    };

    const projectJsonLd = {
        '@context': 'https://schema.org',
        '@type': 'CreativeWork',
        'name': project.title,
        'description': project.description || `Architectural project in ${project.location} featuring UrbanClay ${isHybrid ? 'Modern Look' : ''} materials.`,
        'image': project.imageUrl,
        'contentLocation': {
            '@type': 'Place',
            'name': project.location
        },
        'author': {
            '@type': 'Organization',
            'name': 'UrbanClay'
        },
        'about': project.productsUsed?.map(p => ({
            '@type': 'Product',
            'name': p.title,
            'url': `${baseUrl}/products/${p.category || 'collection'}/${p.slug}${isHybrid ? '?range=hybrid' : ''}`
        })) || []
    };

    return (
        <React.Fragment>
            <JsonLd data={[breadcrumbJsonLd, projectJsonLd]} />
            <Header range={range} />
            <main>
                <ProjectDetailView project={project} />
            </main>
            <Footer />
        </React.Fragment>
    );
}
