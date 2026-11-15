import React from 'react';
import { getProducts } from '@/lib/products';
import ProductsPageAnimate from '@/components/ProductsPageAnimate';
// import Products from '@/components/Products';
// import Breadcrumbs from '@/components/Breadcrumbs';
// import Header from '@/components/Header';
// import Footer from '@/components/Footer';
import { Metadata } from 'next';

import { getCategoryMetadata, HYBRID_CATEGORY_METADATA, resolveHybridCategoryKey } from '@/lib/seo-metadata';
import { capitalizeWords } from '@/lib/utils'; // Helper or inline

interface ProductsPageProps {
    searchParams: Promise<{ category?: string; search?: string; range?: string }>;
}

export async function generateMetadata({ searchParams }: ProductsPageProps): Promise<Metadata> {
    const { category, search, range } = await searchParams;

    // 0. Modern Look (hybrid) — always return hybrid-specific metadata
    if (range === 'hybrid') {
        return {
            title: 'Engineered Stone Cladding Collection | For Architects & Developers | UrbanClay',
            description: "Architect-grade engineered stone panels from ₹85/sqft. Cultured Stone, EarthCast Brick, Flexible Sheet — bulk pricing for developers, IT campuses & commercial projects. Factory-direct, pan-India.",
            keywords: [
                'engineered concrete stone panels india',
                'modern cladding systems',
                'concrete facade panels',
                'architectural stone veneer india',
                'cultured stone panels',
                'urbanclay modern look',
                'hybrid concrete stone',
                'modern facade materials',
                // Competitor capture
                'manufactured stone veneer india',
                'artificial stone cladding price',
                'veneer stone panels india',
                'cultured stone manufacturer india',
                'flexible cladding panels india',
                // Whale client targeting
                'architect specification cladding',
                'developer facade panels',
                'commercial building stone cladding',
                'high rise cladding panels india',
                'hotel exterior wall cladding',
                'IT campus facade cladding',
            ],
            openGraph: {
                title: 'Engineered Stone Collection | UrbanClay for Architects & Developers',
                description: "Architect-specified engineered stone cladding. Bulk developer pricing from ₹85/sqft. IT parks, hotels, villas & commercial projects.",
                url: 'https://urbanclay.in/products',
                siteName: 'UrbanClay',
                type: 'website',
                locale: 'en_IN',
                images: [{ url: 'https://urbanclay.in/images/modern-concrete-hero.webp', width: 1200, height: 630, alt: 'UrbanClay Modern Look Collection' }],
            },
            alternates: { canonical: 'https://urbanclay.in/products' },
        };
    }

    // 1. Dynamic Search Handling (Highest Priority for Long-Tail SEO)
    if (search) {
        // Beautify the search term for the title
        const cleanTerm = search.replace(/[-_]/g, ' ').replace(/\+/g, ' ');
        const titleTerm = cleanTerm.split(' ').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');

        return {
            title: `${titleTerm} | Premium Quality - UrbanClay India`,
            description: `Looking for ${titleTerm}? Explore UrbanClay's premium range of terracotta and clay products. Sustainable, durable, and delivered pan-India. Get a quote today.`,
            keywords: [cleanTerm, `${cleanTerm} price`, `${cleanTerm} suppliers`, 'urbanclay', 'terracotta tiles'],
            openGraph: {
                title: `Premium ${titleTerm} from UrbanClay`,
                description: `India's trusted manufacturer for ${cleanTerm}. High-quality, low-efflorescence clay products.`,
                url: `https://claytile.in/products?search=${encodeURIComponent(search)}`,
                images: [{ url: 'https://claytile.in/images/products/wirecut-texture.jpg' }]
            },
            alternates: {
                canonical: `https://claytile.in/products?search=${encodeURIComponent(search)}`
            }
        };
    }

    // 2. Category Handling — Hybrid or Classic
    if (category) {
        // 2a. Hybrid category metadata (urbanclay.in)
        if (range === 'hybrid') {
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
                        url: `https://urbanclay.in/products?category=${category}&range=hybrid`,
                        siteName: 'UrbanClay',
                        type: 'website',
                        locale: 'en_IN',
                        images: [{ url: 'https://urbanclay.in/og-image-modern.png', width: 1200, height: 630, alt: `${hybridData.displayTitle} — UrbanClay Modern Look` }],
                    },
                    twitter: {
                        card: 'summary_large_image',
                        title: hybridData.metaTitle,
                        description: hybridData.metaDescription,
                        images: ['https://urbanclay.in/og-image-modern.png'],
                    },
                    alternates: {
                        canonical: `https://urbanclay.in/products?category=${category}&range=hybrid`
                    }
                };
            }
        }

        // 2b. Classic category metadata (claytile.in)
        const categoryMetadata = await getCategoryMetadata(category);
        if (categoryMetadata) {
            return {
                ...categoryMetadata,
                alternates: {
                    canonical: `https://claytile.in/products?category=${category}`
                }
            };
        }
    }

    // 3. Default Metadata
    return {
        title: 'Terracotta Tiles & Clay Bricks Collection | UrbanClay India',
        description: 'Browse India\'s widest range of low-efflorescence terracotta tiles, exposed wirecut bricks, jaali panels, and facade cladding systems.',
        keywords: [
            'clay products',
            'clay building materials',
            'architectural clay products',
            'terracotta tiles',
            'clay brick tile suppliers',
            'terracotta jaali price',
            'exposed brick wall cost',
            'facade cladding materials',
            'roof tiles manufacturers',
            'floor tiles india',
            'urbanclay catalog',
            'sustainable construction materials'
        ],
        openGraph: {
            title: 'Clay Products & Terracotta Collection | UrbanClay',
            description: 'Explore India\'s premium range of clay products: Facade panels, wirecut bricks, roof tiles, and floor pavers. Sustainable & durable.',
            url: 'https://claytile.in/products',
            siteName: 'UrbanClay',
            type: 'website',
            locale: 'en_IN',
            images: [
                {
                    url: 'https://claytile.in/images/products/wirecut-texture.jpg',
                    width: 1200,
                    height: 630,
                    alt: 'UrbanClay Premium Clay Products Collection'
                }
            ]
        },
        alternates: {
            canonical: 'https://claytile.in/products'
        }
    };
}

export const revalidate = 60;

import FAQSchema from '@/components/FAQSchema';
import JsonLd from '@/components/JsonLd';

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
    const resolvedParams = await searchParams;
    const range = (resolvedParams.range as 'clay' | 'hybrid') || 'clay';
    const isHybrid = range === 'hybrid';
    const products = await getProducts(range);

    const baseUrl = isHybrid ? 'https://urbanclay.in' : 'https://claytile.in';

    const collectionSchema = {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        '@id': `${baseUrl}/products`,
        name: isHybrid ? 'UrbanClay Modern Look — Engineered Stone Collection' : 'UrbanClay Classic Look — Terracotta & Clay Products',
        description: isHybrid
            ? "India's premier engineered concrete stone panels, cultured stone cladding, and modern facade systems."
            : "India's finest terracotta facade panels, flexible brick tiles, exposed wirecut bricks, and clay floor tiles.",
        url: `${baseUrl}/products`,
        publisher: { '@id': `${baseUrl}/#organization` },
        numberOfItems: products?.length || 0,
        ...(products?.length > 0 && {
            itemListElement: products.slice(0, 10).map((p, i) => ({
                '@type': 'ListItem',
                position: i + 1,
                name: p.title,
                url: `${baseUrl}/products/${p.category?.slug || 'collection'}/${p.slug}${isHybrid ? '?range=hybrid' : ''}`
            }))
        })
    };

    return (
        <>
            <JsonLd data={collectionSchema} />
            <FAQSchema />
            <ProductsPageAnimate
                products={products}
                initialCategory={resolvedParams.category}
                initialSearch={resolvedParams.search}
            />
        </>
    );
}
