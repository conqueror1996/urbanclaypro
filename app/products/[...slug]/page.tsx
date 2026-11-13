import JsonLd from '@/components/JsonLd';
import Breadcrumbs from '@/components/Breadcrumbs';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

import React from 'react';
import { notFound, redirect } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { getProduct, getRelatedProducts, getCollectionBySlug, getProducts } from '@/lib/products';
import { getJournalPosts } from '@/lib/journal';
import { generateProductSchema, generateHybridProductSchema, generateBreadcrumbSchema } from '@/lib/schema';


// Components
import ProductPageAnimate from '@/components/ProductPageAnimate';
import PremiumProductCard from '@/components/PremiumProductCard';
// import ProductHero from '@/components/product-page/ProductHero';
// import CoverageCalculator from '@/components/product-page/CoverageCalculator';
// import PatternVisualizer from '@/components/product-page/PatternVisualizer';
// import TechnicalDetails from '@/components/product-page/TechnicalDetails';
import ProductShowcase from '@/components/ProductShowcase';

import { Metadata } from 'next';
import { getCategoryFaqs } from '@/lib/seo-faqs';
import { truncate, CATEGORY_METADATA, resolveCategoryKey, getCategoryMetadata } from '@/lib/seo-metadata';

// Enable ISR for better performance and SEO health
export const revalidate = 60; // Revalidate every 60 seconds

interface PageProps {
    params: Promise<{ slug: string }>;
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

// Generate Metadata for BOTH Products and Categories
const DEFAULT_OG_IMAGE = 'https://claytile.in/api/og?title=UrbanClay&subtitle=Premium%20Terracotta%20Products';

// Generate Metadata for BOTH Products and Categories
export async function generateMetadata({ params, searchParams }: PageProps): Promise<Metadata> {
    const { slug } = await params;
    const { variant } = await searchParams;
    const pathSlug = Array.isArray(slug) ? slug[slug.length - 1] : slug;

    const { range: rawRange } = await searchParams;
    let selectedRange: 'clay' | 'hybrid' = (Array.isArray(rawRange) ? rawRange[0] : rawRange) === 'hybrid' ? 'hybrid' : 'clay';

    // 1. Try resolving as Product
    let product = await getProduct(pathSlug, selectedRange);

    // Auto-detect range if not found in primary
    if (!product && !rawRange) {
        const potentialHybrid = await getProduct(pathSlug, 'hybrid');
        if (potentialHybrid) {
            product = potentialHybrid;
            selectedRange = 'hybrid';
        }
    }

    if (product) {
        // ... (Existing Product Metadata Logic)
        const cmsKeywords = product.seo?.keywords || [];
        const variantKeywords = product.variants?.map((v: any) => v.name) || [];
        const baseKeywords = [
            product.title,
            product.category?.title || product.tag || 'Terracotta',
            'UrbanClay',
            'India',
            // High-value ranking terms
            'Architectural Terracotta',
            'Clay Facade Cladding',
            'Wirecut Bricks',
            'Terracotta Jaali',
            'Sustainable Facades',
            // Competitor & Market Terms (Aggressive Expansion)
            'Facing Bricks',
            'Clay Pavers',
            'Weathering Tiles',
            'Handmade Bricks',
            'Roofing Tiles',
            'Decorative Wall Tiles',
            'Exposed Brick Cladding',
            // User Targeted Keywords
            'wirecut brick',
            'exposed brick',
            'clay bricks',
            'clay tile',
            'clay brick tile',
            'thin brick',
            'wall cladding brick',
            'clay floor tile',
            'clay facade tile',
            'antique brick'
        ];
        const uniqueKeywords = Array.from(new Set([...cmsKeywords, ...variantKeywords, ...baseKeywords]));

        const categoryBrand = product.category?.title || product.tag || 'Terracotta';
        let metaTitle = product.seo?.metaTitle || `${product.title} - ${categoryBrand} | UrbanClay India`;
        let metaDescription = truncate(product.seo?.metaDescription || product.description || `Buy premium ${product.title} ${categoryBrand}. Architectural terracotta, wirecut cladding & sustainable facades by UrbanClay India. Pan-India delivery.`, 160);

        // Gather all possible images for a rich preview
        const DEFAULT_OG_IMAGE_RANGE = selectedRange === 'hybrid'
            ? 'https://urbanclay.in/api/og?title=UrbanClay+Modern&subtitle=Engineered+Stone+Panels'
            : DEFAULT_OG_IMAGE;
        const productImages = [
            product.seo?.openGraphImage,
            product.imageUrl,
            ...(product.images || []),
            ...(product.variants?.map((v: any) => v.imageUrl) || [])
        ].filter((img): img is string => !!img);

        const uniqueOgImages = Array.from(new Set(productImages)).slice(0, 5);
        let currentOgImages = uniqueOgImages;

        let canonicalUrl = selectedRange === 'hybrid'
            ? `https://urbanclay.in/products/${product.category?.slug || 'collection'}/${product.slug}?range=hybrid`
            : `https://claytile.in/products/${product.category?.slug || 'collection'}/${product.slug}`;

        // Handle Variant Specific Metadata
        const variantName = typeof variant === 'string' ? variant : undefined;
        const selectedVariant = variantName ? product.variants?.find((v: any) => v.name === variantName) : null;

        if (selectedVariant) {
            // 1. Title: Manual Variant SEO > Dynamic Variant Title
            metaTitle = selectedVariant.seo?.metaTitle || `${selectedVariant.name} ${product.title} | ${categoryBrand} Catalog`;

            // 2. Description: Manual Variant SEO > Rich Dynamic Description (emphasizing natural 'flaws' & character)
            const variantContext = `The ${selectedVariant.name} variant of ${product.title} features unique earthen textures and natural variations.`;
            const characterSnippet = `Authentic ${categoryBrand.toLowerCase()} with rustic character and beautiful natural flaws.`;

            metaDescription = truncate(
                selectedVariant.seo?.metaDescription ||
                `${variantContext} ${characterSnippet} ${product.description || ''}`,
                160
            );

            // 3. Keywords: Variant Keywords + Product Keywords
            const variantSpecificKeywords = selectedVariant.seo?.keywords || [selectedVariant.name, `${selectedVariant.name} ${product.title}`];
            uniqueKeywords.push(...variantSpecificKeywords);

            // 4. Images: Manual Variant OG > Variant Image > Product Images
            if (selectedVariant.seo?.openGraphImage) {
                currentOgImages = [selectedVariant.seo.openGraphImage, ...uniqueOgImages.filter(img => img !== selectedVariant.seo?.openGraphImage)];
            } else if (selectedVariant.imageUrl) {
                currentOgImages = [selectedVariant.imageUrl, ...uniqueOgImages.filter(img => img !== selectedVariant.imageUrl)];
            }

            // 5. Update Canonical — append variant properly
            if (selectedRange === 'hybrid') {
                canonicalUrl = canonicalUrl.includes('?')
                    ? `${canonicalUrl}&variant=${encodeURIComponent(selectedVariant.name)}`
                    : `${canonicalUrl}?variant=${encodeURIComponent(selectedVariant.name)}&range=hybrid`;
            } else {
                canonicalUrl += `?variant=${encodeURIComponent(selectedVariant.name)}`;
            }
        }

        // Safety Fallback for Product Images
        if (currentOgImages.length === 0) {
            currentOgImages = [DEFAULT_OG_IMAGE_RANGE];
        }

        return {
            title: metaTitle,
            description: metaDescription,
            keywords: uniqueKeywords,
            openGraph: {
                title: metaTitle,
                description: metaDescription,
                images: currentOgImages.map(url => ({
                    url,
                    width: 1200,
                    height: 630,
                    alt: metaTitle
                }))
            },
            twitter: {
                card: 'summary_large_image',
                images: currentOgImages
            },
            alternates: {
                canonical: canonicalUrl
            }
        };
    }

    // 2. Try resolving as Dynamic Collection (Sanity Category or Collection)
    let dynamicCollection = await getCollectionBySlug(pathSlug, selectedRange);

    if (!dynamicCollection && !rawRange) {
        const potentialHybrid = await getCollectionBySlug(pathSlug, 'hybrid');
        if (potentialHybrid) {
            dynamicCollection = potentialHybrid;
            selectedRange = 'hybrid';
        }
    }

    if (dynamicCollection) {
        // Fetch products in this collection to extract images and keywords if SEO is sparse
        const allProducts = await getProducts();

        // Improved Matching Logic: Case-insensitive and slug-aware
        const tagsToMatch = dynamicCollection.filterTags || [dynamicCollection.title, pathSlug];
        const categoryProducts = allProducts.filter((p: any) =>
            tagsToMatch.some((tag: string) =>
                tag && (
                    p.category?.title === tag ||
                    p.tag === tag ||
                    p.category?.slug === tag ||
                    p.category?.slug === tag?.toLowerCase().replace(/ /g, '-') ||
                    // Add direct slug match just in case
                    tag.toLowerCase() === (p.category?.title || '').toLowerCase()
                )
            )
        );

        // Extract multiple images from products for a rich card
        const productImages = categoryProducts.map(p => p.imageUrl).filter(Boolean).slice(0, 4);
        const collectionImage = dynamicCollection.imageUrl || dynamicCollection.seo?.openGraphImage;
        const seoImages = dynamicCollection.seo?.openGraphImages || [];

        const combinedImages = [
            ...(collectionImage ? [collectionImage] : []),
            ...seoImages,
            ...productImages
        ];

        let uniqueImages = Array.from(new Set(combinedImages)).filter((img): img is string => !!img).slice(0, 5);

        // Safety Fallback for Collection Images (Fixes "Floor Tile" issue if empty)
        if (uniqueImages.length === 0) {
            console.warn(`No images found for collection: ${pathSlug}, using default.`);
            uniqueImages = [DEFAULT_OG_IMAGE];
        }

        // Comprehensive Keywords
        const productTitles = categoryProducts.map(p => p.title);
        const productTags = categoryProducts.flatMap(p => p.tag ? [p.tag] : []);
        const baseKeywords = [
            dynamicCollection.title,
            'UrbanClay',
            'India',
            'Sustainable Architecture',
            'Clay Facade Systems',
            'Wirecut Cladding',
            'Exposed Brick',
            // Broad Market Coverage
            'Wall Cladding',
            'Floor Tiles',
            'Design-forward Brick Solutions',
            'Natural Clay Products'
        ];
        const uniqueKeywords = Array.from(new Set([
            ...(dynamicCollection.seo?.keywords || []),
            ...baseKeywords,
            ...productTitles,
            ...productTags
        ]));

        const metaTitle = dynamicCollection.seo?.metaTitle || `${dynamicCollection.title} Collection | Premium Terracotta | UrbanClay`;
        const metaDescription = truncate(dynamicCollection.seo?.metaDescription || dynamicCollection.description || `Explore our exclusive ${dynamicCollection.title} collection. Sustainable, handcrafted terracotta solutions for modern architecture.`, 155);

        return {
            title: metaTitle,
            description: metaDescription,
            keywords: uniqueKeywords,
            openGraph: {
                title: metaTitle,
                description: metaDescription,
                images: uniqueImages.map(url => ({
                    url,
                    width: 1200,
                    height: 630,
                    alt: `${dynamicCollection.title} - UrbanClay`
                })),
                type: 'website',
                url: `https://claytile.in/products/${pathSlug}`,
            },
            twitter: {
                card: 'summary_large_image',
                title: metaTitle,
                description: metaDescription,
                images: uniqueImages,
            },
            alternates: {
                canonical: `https://claytile.in/products/${pathSlug}`
            }
        };
    }

    // 3. Fallback to Hardcoded Category
    const categoryMetadata = await getCategoryMetadata(pathSlug);
    if (categoryMetadata) {
        return {
            ...categoryMetadata,
            alternates: {
                canonical: `https://claytile.in/products/${pathSlug}`
            }
        };
    }

    return { title: 'Not Found | UrbanClay' };
}

export default async function SmartProductRouter({ params, searchParams }: PageProps) {
    const { slug } = await params;
    const { variant, range: rawRange } = await searchParams;
    
    // Sanitize range parameter to handle both string and array types safely
    let selectedRange: 'clay' | 'hybrid' = (Array.isArray(rawRange) ? rawRange[0] : rawRange) === 'hybrid' ? 'hybrid' : 'clay';
    const pathSlug = Array.isArray(slug) ? slug[slug.length - 1] : slug;

    // A. CHECK FOR PRODUCT (Priority)
    let product = await getProduct(pathSlug, selectedRange);

    // Auto-detect range if not found in primary
    if (!product && !rawRange) {
        const potentialHybrid = await getProduct(pathSlug, 'hybrid');
        if (potentialHybrid) {
            product = potentialHybrid;
            selectedRange = 'hybrid';
        }
    }

    if (product) {
        // Render Product Page
        const categoryIdentifier = product.category?.slug || product.tag;
        const relatedProducts = await getRelatedProducts(categoryIdentifier, pathSlug, selectedRange); 
        const journalPosts = (await getJournalPosts()).slice(0, 3);
        const quoteUrl = `/?product=${encodeURIComponent(product.title)}${typeof variant === 'string' ? `&variant=${encodeURIComponent(variant)}` : ''}#quote`;

        // Parse Price Logic
        const priceInfo = (() => {
            const raw = product.priceRange || '';
            const cleaned = raw.replace(/[^0-9\-\.]/g, '');
            if (!cleaned) return null;

            if (cleaned.includes('-')) {
                const [min, max] = cleaned.split('-');
                return { type: 'AggregateOffer', min: min, max: max };
            }
            return { type: 'Offer', price: cleaned };
        })();

        // Resolve Variant for JSON-LD (consistent with Metadata)
        const variantName = typeof variant === 'string' ? variant : undefined;
        const selectedVariant = variantName ? product.variants?.find((v: any) => v.name === variantName) : null;

        // Generate unique FAQs for this product (Prioritize CMS > Dynamic Category)
        const productFaqs = (product.faq && product.faq.length > 0) 
            ? product.faq 
            : getCategoryFaqs(product.category?.title || product.tag || 'Terracotta', product.title, selectedRange);

        const faqJsonLd = {
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            'mainEntity': productFaqs.map((f: any) => ({
                '@type': 'Question',
                'name': f.question,
                'acceptedAnswer': {
                    '@type': 'Answer',
                    'text': f.answer
                }
            }))
        };

        const canonicalUrl = selectedRange === 'hybrid'
            ? `https://urbanclay.in/products/${categoryIdentifier}/${product.slug}${selectedVariant ? `?variant=${encodeURIComponent(selectedVariant.name)}&range=hybrid` : '?range=hybrid'}`
            : `https://claytile.in/products/${categoryIdentifier}/${product.slug}${selectedVariant ? `?variant=${encodeURIComponent(selectedVariant.name)}` : ''}`;

        // Use range-aware schema generator
        const jsonLd = selectedRange === 'hybrid'
            ? generateHybridProductSchema(product, canonicalUrl)
            : generateProductSchema(product, canonicalUrl);

        // Override specific fields if variant is selected (Schema Generator is generic)
        if (selectedVariant) {
            jsonLd.name = `${selectedVariant.name} - ${product.title}`;
            jsonLd.image = [selectedVariant.imageUrl || product.imageUrl];
            jsonLd.description = `Buy ${selectedVariant.name} ${product.title}. ${product.description || ''}`;
        }

        const breadcrumbJsonLd = generateBreadcrumbSchema([
            { name: 'Home', item: '' },
            { name: 'Products', item: '/products' },
            { name: product.category?.title || 'Collection', item: `/products/${categoryIdentifier}` },
            { name: product.title, item: `/products/${categoryIdentifier}/${product.slug}` }
        ], selectedRange === 'hybrid' ? 'https://urbanclay.in' : 'https://claytile.in');


        return (
            <div className="bg-[var(--background)] min-h-screen">
                <JsonLd data={[jsonLd, faqJsonLd, breadcrumbJsonLd]} />
                <Header range={selectedRange} />
                <ProductPageAnimate
                    product={product}
                    relatedProducts={relatedProducts}
                    quoteUrl={quoteUrl}
                    variantName={typeof variant === 'string' ? variant : undefined}
                    journalPosts={journalPosts}
                />
                <Footer />
            </div>
        );
    }

    // B. TRY RESOLVING DYNAMIC COLLECTION (Sanity)
    let dynamicCollection = await getCollectionBySlug(pathSlug, selectedRange);

    if (!dynamicCollection && !rawRange) {
        const potentialHybrid = await getCollectionBySlug(pathSlug, 'hybrid');
        if (potentialHybrid) {
            dynamicCollection = potentialHybrid;
            selectedRange = 'hybrid';
        }
    }

    // C. TRY RESOLVING HARDCODED CATEGORY (Fallback)
    const categoryKey = resolveCategoryKey(pathSlug);
    const categoryData = categoryKey ? CATEGORY_METADATA[categoryKey] : null;

    // Unified Logic for Collection Page
    const collection = dynamicCollection || (categoryData ? {
        title: categoryData.displayTitle,
        description: categoryData.metaDescription,
        // For hardcoded categories, we map keys to tags/slugs manually below
        filterTags: [categoryData.displayTitle, categoryKey],
        imageUrl: null
    } : null);

    if (collection) {
        const { title, description } = collection;

        // Fetch ALL products, then filter server-side
        const allProducts = await getProducts(selectedRange);

        // Dynamic Filter Logic
        // If we have explicit filter tags from Sanity, use them.
        // Otherwise use the title and slug matching (legacy logic).
        const tagsToMatch = collection.filterTags || [title, categoryKey];

        const categoryProducts = Array.isArray(allProducts) ? allProducts.filter((p: any) =>
            tagsToMatch.some((tag: string) =>
                tag && (
                    p.category?.title === tag ||
                    p.tag === tag ||
                    p.category?.slug === tag ||
                    p.category?.slug === tag?.toLowerCase().replace(/ /g, '-')
                )
            )
        ) : [];

        const faqs = getCategoryFaqs(title, undefined, selectedRange);
        const faqJsonLd = {
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            'mainEntity': faqs.map(f => ({
                '@type': 'Question',
                'name': f.question,
                'acceptedAnswer': {
                    '@type': 'Answer',
                    'text': f.answer
                }
            }))
        };

        const jsonLdCat = {
            '@context': 'https://schema.org',
            '@type': 'CollectionPage',
            name: `${title} Collection`,
            description: description,
            url: `https://claytile.in/products/${pathSlug}${selectedRange === 'hybrid' ? '?range=hybrid' : ''}`
        };

        const breadcrumbJsonLd = {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            'itemListElement': [
                { '@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': 'https://claytile.in' },
                { '@type': 'ListItem', 'position': 2, 'name': 'Products', 'item': 'https://claytile.in/products' },
                { '@type': 'ListItem', 'position': 3, 'name': title, 'item': `https://claytile.in/products/${pathSlug}` }
            ]
        };

        return (
            <div className="bg-[var(--background)] min-h-screen text-[var(--foreground)] overflow-x-hidden">
                <JsonLd data={[jsonLdCat, faqJsonLd, breadcrumbJsonLd]} />
                <Header range={selectedRange} />
                <main className="pt-36 lg:pt-48 pb-20 px-4 md:px-6 max-w-[1800px] mx-auto min-h-screen">
                    {/* Category Hero */}
                    <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8 border-b border-[var(--line)] pb-12">
                        <div>
                            <span className="text-[var(--terracotta)] font-bold tracking-[0.2em] uppercase text-xs mb-6 block">
                                Collection
                            </span>
                            <h1 className="text-4xl md:text-7xl font-serif text-[var(--foreground)] leading-[0.9] mb-6 break-words">
                                {title}
                            </h1>
                            {/* SEO Power Text */}
                            <p className="max-w-2xl text-[var(--foreground)]/70 text-lg font-light leading-relaxed">
                                {description}
                            </p>
                        </div>

                        {/* Render cover image if available (Dynamic Sanity Only) */}
                        {collection.imageUrl && (
                            <div className="hidden md:block w-32 h-32 rounded-lg overflow-hidden border border-[var(--line)]">
                                <Image src={collection.imageUrl} alt={title} width={200} height={200} className="object-cover w-full h-full" />
                            </div>
                        )}
                    </div>

                    {/* Products Grid */}
                    <div className="space-y-20">
                        {categoryProducts.length > 0 ? (
                            categoryProducts.map((product: any) => (
                                <div key={product._id} className="section-series">
                                    {/* Simplified Series Header */}
                                    <div className="flex items-center gap-4 mb-8">
                                        <div className="w-2 h-2 rounded-full bg-[var(--terracotta)]"></div>
                                        <h3 className="text-2xl font-serif text-[var(--foreground)]">
                                            {product.title} <span className="text-[var(--foreground)]/70 text-lg font-sans font-light italic ml-2">Series</span>
                                        </h3>
                                        <div className="h-px bg-[var(--line)] flex-1" />
                                        <Link href={`/products/${product.category?.slug || 'collection'}/${product.slug}`} className="text-xs uppercase tracking-widest text-[var(--terracotta)] hover:text-[var(--foreground)] transition-colors">
                                            View Specs →
                                        </Link>
                                    </div>

                                    {/* Variants Grid */}
                                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-x-4 md:gap-x-8 gap-y-12">
                                        {(product.variants || [{ name: 'Standard', imageUrl: product.imageUrl }]).map((variant: any, idx: number) => (
                                            <PremiumProductCard
                                                key={idx}
                                                product={product}
                                                variant={variant}
                                                index={idx}
                                            />
                                        ))}
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="py-20 text-center text-white/30">
                                <p>No products found in this category currently.</p>
                                <Link href="/products" className="text-[var(--terracotta)] underline mt-4 inline-block">View Full Catalog</Link>
                            </div>
                        )}
                    </div>

                    {/* SEO Power Text (Bottom Content) */}
                    {collection.bottomContent && (
                        <div className="mt-32 pt-20 border-t border-[var(--line)] max-w-4xl mx-auto">
                            <div className="prose prose-invert prose-lg text-[var(--foreground)]/70 leading-loose whitespace-pre-wrap font-light">
                                <h2 className="text-2xl font-serif text-[var(--foreground)] mb-8">More about {title}</h2>
                                {collection.bottomContent}
                            </div>
                        </div>
                    )}
                </main>
                <Footer />
            </div>
        );
    }

    // D. 404 (Fallback)
    notFound();
}
