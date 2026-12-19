import Header from '@/components/Header';
import React from 'react';
import { notFound, permanentRedirect } from 'next/navigation';
import { addStonePrefix } from '@/lib/stone-url';
import { getProject } from '@/lib/products';
import { Metadata } from 'next';
import ProjectDetailView from '@/components/project-page/ProjectDetailView';
import Footer from '@/components/Footer';
import JsonLd from '@/components/JsonLd';
import SpeakableSchema from '@/components/SpeakableSchema';
import { resolveRequestRange, MODERN_DOMAIN, CLASSIC_DOMAIN, getCanonicalUrl } from '@/lib/range-resolver';

export const dynamic = 'force-dynamic';

interface PageProps {
    params: Promise<{ slug: string }>;
    searchParams: Promise<{ range?: string }>;
}

// Common spellings typed in the CMS, corrected in the Google title only
const fixPlaceTypos = (t: string) => t.replace(/Hydrebad/gi, 'Hyderabad').replace(/Banglore/gi, 'Bangalore').replace(/Manglore/gi, 'Mangalore');

export async function generateMetadata({ params, searchParams }: PageProps): Promise<Metadata> {
    const [{ slug }, sp] = await Promise.all([params, searchParams]);
    let range = await resolveRequestRange(sp.range);
    let project = await getProject(slug, range);

    if (!project && !sp.range) {
        const altRange = range === 'clay' ? 'hybrid' : 'clay';
        const alt = await getProject(slug, altRange);
        if (alt) {
            project = alt;
            range = altRange;
        }
    }

    if (!project) {
        return { title: 'Project Not Found | UrbanClay' };
    }

    const productsUsedNames = project.productsUsed?.map(p => p.title) || [];
    const baseKeywords = [project.title, project.location, project.type, 'Architectural Facade', 'UrbanClay Projects'];
    const keywords = Array.from(new Set([...baseKeywords, ...productsUsedNames]));

    const isHybrid = range === 'hybrid';
    const baseUrl = isHybrid ? MODERN_DOMAIN : CLASSIC_DOMAIN;
    const canonical = getCanonicalUrl(`/projects/${slug}`, range);
    const ogImage = project.imageUrl
        ? (project.imageUrl.startsWith('http') ? project.imageUrl : `${baseUrl}${project.imageUrl}`)
        : (isHybrid ? `${MODERN_DOMAIN}/og-image-modern.png` : `${baseUrl}/api/og?type=project&slug=${slug}`);

    return {
        title: fixPlaceTypos(`${project.title} | ${project.location || 'India'} | UrbanClay Projects`),
        description: project.description?.slice(0, 160) || `Explore ${project.title} in ${project.location}. ${isHybrid ? 'Engineered concrete stone' : 'Architectural terracotta materials'} by UrbanClay.`,
        keywords: keywords,
        openGraph: {
            title: project.title,
            description: project.description?.slice(0, 160),
            url: canonical,
            siteName: isHybrid ? 'UrbanClay Stone Series' : 'UrbanClay',
            locale: 'en_IN',
            type: 'article',
            images: [{ url: ogImage, width: 1200, height: 630, alt: project.title }],
        },
        alternates: { canonical },
        twitter: {
            card: 'summary_large_image',
            title: `${project.title} | ${project.location}`,
            description: project.description?.slice(0, 200),
            images: [ogImage],
        },
    };
}

export default async function ProjectDetailPage({ params, searchParams }: PageProps) {
    const [{ slug }, sp] = await Promise.all([params, searchParams]);
    let range = await resolveRequestRange(sp.range);
    let project = await getProject(slug, range);

    if (!project && !sp.range) {
        const altRange = range === 'clay' ? 'hybrid' : 'clay';
        const alt = await getProject(slug, altRange);
        if (alt) {
            // Clay and Stone projects never share a URL: send to the project's own series.
            permanentRedirect(altRange === 'hybrid' ? addStonePrefix(`/projects/${slug}`) : `/projects/${slug}`);
        }
    }

    if (!project) {
        notFound();
    }

    const isHybrid = range === 'hybrid';
    const baseUrl = isHybrid ? MODERN_DOMAIN : CLASSIC_DOMAIN;
    const canonicalUrl = getCanonicalUrl(`/projects/${project.slug}`, range);

    const breadcrumbJsonLd = {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        'itemListElement': [
            { '@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': baseUrl },
            { '@type': 'ListItem', 'position': 2, 'name': 'Projects', 'item': `${baseUrl}/projects` },
            { '@type': 'ListItem', 'position': 3, 'name': project.title, 'item': canonicalUrl }
        ]
    };

    const projectJsonLd = {
        '@context': 'https://schema.org',
        '@type': 'CreativeWork',
        '@id': `${canonicalUrl}#project`,
        'name': project.title,
        'description': project.description || `Architectural project in ${project.location} featuring UrbanClay ${isHybrid ? 'Stone Series' : ''} materials.`,
        'image': project.imageUrl,
        'contentLocation': {
            '@type': 'Place',
            'name': project.location
        },
        'author': { '@id': `${baseUrl}/#organization` },
        'publisher': { '@id': `${baseUrl}/#organization` },
        'about': project.productsUsed?.map(p => ({
            '@type': 'Product',
            'name': p.title,
            'url': `${baseUrl}/products/${p.category || 'collection'}/${p.slug}`
        })) || []
    };

    return (
        <React.Fragment>
            <JsonLd data={[breadcrumbJsonLd, projectJsonLd]} />
            <SpeakableSchema url={canonicalUrl} cssSelectors={['h1', 'p']} />
            <Header range={range} />
            <main>
                <ProjectDetailView project={project} />
            </main>
            <Footer range={range} />
        </React.Fragment>
    );
}
