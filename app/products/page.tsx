import React from 'react';
import { getProducts } from '@/lib/products';
import ProductsPageAnimate from '@/components/ProductsPageAnimate';
import { Metadata } from 'next';
import { getCategoryMetadata, HYBRID_CATEGORY_METADATA, resolveHybridCategoryKey } from '@/lib/seo-metadata';
import { resolveRequestRange, MODERN_DOMAIN, CLASSIC_DOMAIN } from '@/lib/range-resolver';
import FAQSchema from '@/components/FAQSchema';
import JsonLd from '@/components/JsonLd';
import SpeakableSchema from '@/components/SpeakableSchema';

interface ProductsPageProps {
    searchParams: Promise<{ category?: string; search?: string; range?: string }>;
}

export async function generateMetadata({ searchParams }: ProductsPageProps): Promise<Metadata> {
    const { category, search, range: rawRange } = await searchParams;
    const range = await resolveRequestRange(rawRange);

    if (range === 'hybrid') {
        if (category) {
            const hybridKey = resolveHybridCategoryKey(category);
            const hybridData = hybridKey ? HYBRID_CATEGORY_METADATA[hybridKey] : null;
            if (hybridData) {
                return {
                    title: hybridData.metaTitle,
                    description: hybridData.metaDescription,
                    keywords: hybridData.keywords,
                    openGraph: {
                        title: hybridData.metaTitle,
                        description: hybridData.metaDescription,
                        url: `${MODERN_DOMAIN}/products/${hybridKey}`,
                        siteName: 'UrbanClay Stone Series',
                        type: 'website',
                        locale: 'en_IN',
                        images: [{ url: `${MODERN_DOMAIN}/og-image-modern.png`, width: 1200, height: 630, alt: `${hybridData.displayTitle} — UrbanClay Stone Series` }],
                    },
                    twitter: {
                        card: 'summary_large_image',
                        title: hybridData.metaTitle,
                        description: hybridData.metaDescription,
                        images: [`${MODERN_DOMAIN}/og-image-modern.png`],
                    },
                    alternates: { canonical: `${MODERN_DOMAIN}/products/${hybridKey}` },
                };
            }
        }

        return {
            title: 'Engineered Stone Cladding Collection | For Architects & Developers | UrbanClay',
            description: "Architect-grade engineered stone panels from ₹85/sqft. Cultured Stone, EarthCast Brick, Flexible Sheet & Rope Weave — pan-India delivery for villas, IT campuses & commercial facades.",
            keywords: [
                'engineered concrete stone panels india',
                'modern cladding systems',
                'concrete facade panels',
                'architectural stone veneer india',
                'cultured stone panels',
                'urbanclay modern look',
                'earthcast concrete brick',
                'flexible sheet stone',
                'rope weave cladding',
                'manufactured stone veneer india',
                'artificial stone cladding price',
                'cultured stone manufacturer india',
            ],
            openGraph: {
                title: 'Engineered Stone Collection | UrbanClay Stone Series',
                description: "Architect-specified engineered stone cladding from ₹85/sqft. Cultured Stone, EarthCast, Flexible Sheet & Rope Weave.",
                url: `${MODERN_DOMAIN}/products`,
                siteName: 'UrbanClay Stone Series',
                type: 'website',
                locale: 'en_IN',
                images: [{ url: `${MODERN_DOMAIN}/og-image-modern.png`, width: 1200, height: 630, alt: 'UrbanClay Stone Series Collection' }],
            },
            twitter: {
                card: 'summary_large_image',
                title: 'Engineered Stone Collection | UrbanClay Stone Series',
                description: "Cultured Stone, EarthCast Brick, Flexible Sheet Stone & Rope Weave Panels from ₹85/sqft.",
                images: [`${MODERN_DOMAIN}/og-image-modern.png`],
            },
            alternates: { canonical: `${MODERN_DOMAIN}/products` },
        };
    }

    if (search) {
        const cleanTerm = search.replace(/[-_]/g, ' ').replace(/\+/g, ' ');
        const titleTerm = cleanTerm.split(' ').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');

        return {
            title: `${titleTerm} | Terracotta & Clay Cladding - UrbanClay India`,
            description: `Explore UrbanClay's architectural range for ${titleTerm}. Low-efflorescence clay tiles & exposed bricks delivered pan-India.`,
            keywords: [cleanTerm, `${cleanTerm} price`, `${cleanTerm} suppliers`, 'urbanclay', 'terracotta tiles'],
            openGraph: {
                title: `Premium ${titleTerm} | UrbanClay`,
                description: `India's trusted architectural supplier for ${titleTerm}.`,
                url: `${CLASSIC_DOMAIN}/products?search=${encodeURIComponent(search)}`,
                images: [{ url: `${CLASSIC_DOMAIN}/images/products/wirecut-texture.jpg`, width: 1200, height: 630 }]
            },
            alternates: {
                canonical: `${CLASSIC_DOMAIN}/products?search=${encodeURIComponent(search)}`
            }
        };
    }

    if (category) {
        const categoryMetadata = await getCategoryMetadata(category);
        if (categoryMetadata) {
            return {
                ...categoryMetadata,
                alternates: {
                    canonical: `${CLASSIC_DOMAIN}/products?category=${category}`
                }
            };
        }
    }

    return {
        title: 'Terracotta Tiles & Clay Bricks Collection | UrbanClay India',
        description: "Browse India's widest range of low-efflorescence terracotta tiles, 3mm flexible brick tiles, exposed wirecut bricks, jaali screens, and facade cladding systems.",
        keywords: [
            'clay products',
            'clay building materials',
            'architectural clay products',
            'terracotta tiles india',
            'clay brick tile suppliers',
            'terracotta jaali price',
            'exposed brick wall cost',
            'facade cladding materials',
            'floor tiles india',
            'urbanclay catalog',
        ],
        openGraph: {
            title: 'Clay Products & Terracotta Collection | UrbanClay',
            description: "Explore India's premier range of clay products: facade panels, flexible tiles, wirecut bricks & pavers.",
            url: `${CLASSIC_DOMAIN}/products`,
            siteName: 'UrbanClay',
            type: 'website',
            locale: 'en_IN',
            images: [{ url: `${CLASSIC_DOMAIN}/images/products/wirecut-texture.jpg`, width: 1200, height: 630, alt: 'UrbanClay Clay Collection' }]
        },
        twitter: {
            card: 'summary_large_image',
            title: 'Clay Products & Terracotta Collection | UrbanClay',
            images: [`${CLASSIC_DOMAIN}/images/products/wirecut-texture.jpg`],
        },
        alternates: {
            canonical: `${CLASSIC_DOMAIN}/products`
        }
    };
}

export const revalidate = 60;

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
    const resolvedParams = await searchParams;
    const range = await resolveRequestRange(resolvedParams.range);
    const isHybrid = range === 'hybrid';
    const products = await getProducts(range);

    const baseUrl = isHybrid ? MODERN_DOMAIN : CLASSIC_DOMAIN;

    const collectionSchema = {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        '@id': `${baseUrl}/products#collection`,
        name: isHybrid ? 'UrbanClay Stone Series — Engineered Stone Collection' : 'UrbanClay Clay Series — Terracotta & Clay Products',
        description: isHybrid
            ? "India's premier engineered concrete stone panels, cultured stone cladding, and modern facade systems."
            : "India's finest terracotta facade panels, flexible brick tiles, exposed wirecut bricks, and clay floor tiles.",
        url: `${baseUrl}/products`,
        publisher: { '@id': `${baseUrl}/#organization` },
        numberOfItems: products?.length || 0,
        ...(products?.length > 0 && {
            mainEntity: {
                '@type': 'ItemList',
                numberOfItems: products.length,
                itemListElement: products.slice(0, 16).map((p, i) => ({
                    '@type': 'ListItem',
                    position: i + 1,
                    name: p.title,
                    url: `${baseUrl}/products/${p.category?.slug || 'collection'}/${p.slug}`
                }))
            }
        })
    };

    const breadcrumbSchema = {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
            { '@type': 'ListItem', position: 1, name: isHybrid ? 'UrbanClay Stone Series' : 'UrbanClay', item: baseUrl },
            { '@type': 'ListItem', position: 2, name: isHybrid ? 'Modern Stone Catalog' : 'Products', item: `${baseUrl}/products` },
        ],
    };

    return (
        <>
            <JsonLd data={[collectionSchema, breadcrumbSchema]} />
            <FAQSchema range={range} />
            <SpeakableSchema url={`${baseUrl}/products`} cssSelectors={['h1', 'p']} />
            <ProductsPageAnimate
                products={products}
                initialCategory={resolvedParams.category}
                initialSearch={resolvedParams.search}
                range={range}
            />
        </>
    );
}
