import React from 'react';
import { Metadata } from 'next';
import OurStoryContent from '@/components/OurStoryContent';
import { getAboutPageData } from '@/lib/company';
import JsonLd from '@/components/JsonLd';
import SpeakableSchema from '@/components/SpeakableSchema';
import { resolveRequestRange, MODERN_DOMAIN, CLASSIC_DOMAIN, getCanonicalUrl } from '@/lib/range-resolver';

export async function generateMetadata({
    searchParams,
}: {
    searchParams: Promise<{ range?: string }>;
}): Promise<Metadata> {
    const params = await searchParams;
    const range = await resolveRequestRange(params.range);
    const isHybrid = range === 'hybrid';
    const canonical = getCanonicalUrl('/our-story', range);

    if (isHybrid) {
        return {
            title: 'Our Story & Engineering Ethos | UrbanClay Stone Series',
            description: 'From Mumbai workshops to pan-India architectural projects — how UrbanClay Stone Series engineers lightweight Cultured Stone, EarthCast concrete bricks & flexible stone veneers.',
            keywords: ['urbanclay modern look story', 'engineered stone cladding india', 'cultured stone mumbai', 'architectural concrete veneers'],
            openGraph: {
                title: 'The UrbanClay Stone Series Story',
                description: 'Engineered stone precision crafted for contemporary Indian architecture.',
                url: canonical,
                siteName: 'UrbanClay Stone Series',
                locale: 'en_IN',
                type: 'website',
                images: [{ url: `${MODERN_DOMAIN}/og-image-modern.png`, width: 1200, height: 630, alt: 'UrbanClay Stone Series Story' }]
            },
            alternates: { canonical },
        };
    }

    return {
        title: 'Our Story & Heritage | UrbanClay',
        description: 'Discover our journey since 2006 supplying architectural terracotta, kiln-fired exposed bricks, flexible brick tiles, and sustainable clay facades across India.',
        keywords: [
            'urbanclay history',
            'terracotta heritage',
            'sustainable building materials',
            'clay craftsmanship',
            'architectural clay india'
        ],
        openGraph: {
            title: 'The UrbanClay Story',
            description: 'A journey of earth, fire, and architectural innovation since 2006.',
            url: canonical,
            siteName: 'UrbanClay',
            locale: 'en_IN',
            type: 'website',
            images: [{ url: `${CLASSIC_DOMAIN}/images/raw-brick.jpg`, width: 1200, height: 630, alt: 'UrbanClay Clay Heritage' }]
        },
        alternates: { canonical },
    };
}

export default async function OurStory({
    searchParams,
}: {
    searchParams: Promise<{ range?: string }>;
}) {
    const params = await searchParams;
    const range = await resolveRequestRange(params.range);
    const isHybrid = range === 'hybrid';
    const data = await getAboutPageData();
    const baseUrl = isHybrid ? MODERN_DOMAIN : CLASSIC_DOMAIN;
    const canonicalUrl = getCanonicalUrl('/our-story', range);

    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'AboutPage',
        '@id': `${canonicalUrl}#about`,
        url: canonicalUrl,
        mainEntity: {
            '@type': 'Organization',
            '@id': `${baseUrl}/#organization`,
            name: isHybrid ? 'UrbanClay Stone Series' : 'UrbanClay',
            foundingDate: '2018-05-15',
            description: isHybrid
                ? 'UrbanClay Stone Series supplies precision-cast cultured stone, EarthCast brick tiles, flexible stone sheets, and Rope Weave 3D panels pan-India.'
                : 'UrbanClay supplies sustainable, high-precision terracotta cladding, flexible brick tiles, exposed wirecut bricks, and jaali systems pan-India.',
            url: baseUrl,
            logo: isHybrid ? `${MODERN_DOMAIN}/urbanclay-hybrid-logo.png` : `${CLASSIC_DOMAIN}/urbanclay-logo.png`,
            sameAs: [
                'https://www.linkedin.com/company/urbanclay',
                'https://www.instagram.com/urbanclay.in',
                'https://www.youtube.com/@urbanclay'
            ]
        }
    };

    return (
        <>
            <JsonLd data={jsonLd} />
            <SpeakableSchema url={canonicalUrl} cssSelectors={['h1', 'p']} />
            <OurStoryContent data={data} range={range} />
        </>
    );
}
