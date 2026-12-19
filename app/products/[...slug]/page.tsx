import JsonLd from '@/components/JsonLd';
import SpeakableSchema from '@/components/SpeakableSchema';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

import React from 'react';
import { notFound, permanentRedirect } from 'next/navigation';
import { addStonePrefix } from '@/lib/stone-url';
import Link from 'next/link';
import Image from 'next/image';
import { getProduct, getRelatedProducts, getCollectionBySlug, getProducts } from '@/lib/products';
import { getJournalPosts } from '@/lib/journal';
import { generateProductSchema, generateHybridProductSchema, generateBreadcrumbSchema } from '@/lib/schema';
import { productSeo, CATEGORY_SEO } from '@/lib/seo-overrides';
import { resolveRequestRange, getCanonicalUrl, getRangeBaseUrl, MODERN_DOMAIN, CLASSIC_DOMAIN } from '@/lib/range-resolver';
import { findHybridCollection, HYBRID_PRODUCTS } from '@/lib/hybrid-catalog';
import ProductPageAnimate from '@/components/ProductPageAnimate';
import PremiumProductCard from '@/components/PremiumProductCard';
import { Metadata } from 'next';
import { getCategoryFaqs } from '@/lib/seo-faqs';
import {
    truncate,
    CATEGORY_METADATA,
    HYBRID_CATEGORY_METADATA,
    resolveCategoryKey,
    resolveHybridCategoryKey,
    getCategoryMetadata,
} from '@/lib/seo-metadata';

export const revalidate = 60;

interface PageProps {
    params: Promise<{ slug: string[] | string }>;
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

const DEFAULT_OG_IMAGE_CLAY = `${CLASSIC_DOMAIN}/og-image.png`;
const DEFAULT_OG_IMAGE_HYBRID = `${MODERN_DOMAIN}/og-image-modern.png`;

export async function generateMetadata({ params, searchParams }: PageProps): Promise<Metadata> {
    const { slug } = await params;
    const sp = await searchParams;
    const { variant, range: rawRange } = sp;
    const pathSlug = Array.isArray(slug) ? slug[slug.length - 1] : slug;

    let selectedRange = await resolveRequestRange(rawRange);

    // 1. Try resolving as Product
    let product = await getProduct(pathSlug, selectedRange);

    if (!product && !rawRange) {
        const alternateRange = selectedRange === 'clay' ? 'hybrid' : 'clay';
        const potentialAlt = await getProduct(pathSlug, alternateRange);
        if (potentialAlt) {
            product = potentialAlt;
            selectedRange = alternateRange;
        }
    }

    if (product) {
        const isHybrid = selectedRange === 'hybrid' || product.range === 'hybrid';
        const effectiveRange: 'clay' | 'hybrid' = isHybrid ? 'hybrid' : 'clay';
        const baseUrl = getRangeBaseUrl(effectiveRange);

        const cmsKeywords = product.seo?.keywords || [];
        const variantKeywords = product.variants?.map((v: any) => v.name) || [];
        const baseKeywords = isHybrid
            ? [
                product.title,
                product.category?.title || product.tag || 'Engineered Stone',
                'UrbanClay Stone Series',
                'Cultured Stone India',
                'Engineered Concrete Stone Cladding',
                'Manufactured Stone Veneer India',
                'Artificial Stone Panels',
                'Exterior Facade Cladding India',
            ]
            : [
                product.title,
                product.category?.title || product.tag || 'Terracotta',
                'UrbanClay',
                'India',
                'Architectural Terracotta',
                'Clay Facade Cladding',
                'Wirecut Bricks',
                'Terracotta Jaali',
                'Sustainable Facades',
                'Exposed Brick Cladding',
                'Flexible Brick Tiles',
            ];
        const uniqueKeywords = Array.from(new Set([...cmsKeywords, ...variantKeywords, ...baseKeywords]));

        const categoryBrand = product.category?.title || product.tag || (isHybrid ? 'Engineered Stone' : 'Terracotta');
        let metaTitle =
            product.seo?.metaTitle ||
            `${product.title} — ${categoryBrand} | ${isHybrid ? 'UrbanClay Stone Series' : 'UrbanClay India'}`;
        let metaDescription = truncate(
            product.seo?.metaDescription ||
                product.description ||
                (isHybrid
                    ? `Buy ${product.title} engineered stone panels in India. 60% lighter than natural stone, UV-stable pigments, zero maintenance. Free samples pan-India.`
                    : `Buy architectural ${product.title} ${categoryBrand} by UrbanClay India. High-fired clay facade systems delivered pan-India.`),
            160
        );

        // Hand-written search title/description win over CMS fields (several CMS descriptions were copied from other products)
        const seoOverride = !isHybrid ? productSeo(product.category?.slug, product.slug) : undefined;
        if (seoOverride) {
            metaTitle = seoOverride.title;
            metaDescription = seoOverride.description;
        }

        const defaultOg = isHybrid ? DEFAULT_OG_IMAGE_HYBRID : DEFAULT_OG_IMAGE_CLAY;
        const productImages = [
            product.seo?.openGraphImage,
            product.imageUrl,
            ...(product.images || []),
            ...(product.variants?.map((v: any) => v.imageUrl) || []),
        ]
            .filter((img): img is string => !!img)
            .map((img) => (img.startsWith('http') ? img : `${baseUrl}${img.startsWith('/') ? '' : '/'}${img}`));

        const uniqueOgImages = Array.from(new Set(productImages)).slice(0, 5);
        let currentOgImages = uniqueOgImages;

        const categorySlug = product.category?.slug || 'collection';
        const variantName = typeof variant === 'string' ? variant : undefined;
        const selectedVariant = variantName ? product.variants?.find((v: any) => v.name === variantName) : null;

        // Colour variants (?variant=...) are the same page with a different photo: point Google at the
        // main product page so all ranking signals collect on one URL instead of being split.
        let canonicalUrl = getCanonicalUrl(`/products/${categorySlug}/${product.slug}`, effectiveRange);

        if (selectedVariant) {
            metaTitle =
                selectedVariant.seo?.metaTitle ||
                `${selectedVariant.name} ${product.title} | ${categoryBrand}`;

            const variantContext = isHybrid
                ? `${selectedVariant.name} ${product.title} offers consistent ±1mm precision, UV-stable mineral pigments, and 60% less weight.`
                : `The ${selectedVariant.name} variant of ${product.title} features authentic kiln-fired clay grain and near-zero efflorescence.`;

            metaDescription = truncate(
                selectedVariant.seo?.metaDescription || `${variantContext} ${seoOverride?.description || product.description || ''}`,
                160
            );

            const variantSpecificKeywords = selectedVariant.seo?.keywords || [
                selectedVariant.name,
                `${selectedVariant.name} ${product.title}`,
            ];
            uniqueKeywords.push(...variantSpecificKeywords);

            if (selectedVariant.seo?.openGraphImage) {
                const img = selectedVariant.seo.openGraphImage.startsWith('http')
                    ? selectedVariant.seo.openGraphImage
                    : `${baseUrl}${selectedVariant.seo.openGraphImage}`;
                currentOgImages = [img, ...uniqueOgImages.filter((u) => u !== img)];
            } else if (selectedVariant.imageUrl) {
                const img = selectedVariant.imageUrl.startsWith('http')
                    ? selectedVariant.imageUrl
                    : `${baseUrl}${selectedVariant.imageUrl}`;
                currentOgImages = [img, ...uniqueOgImages.filter((u) => u !== img)];
            }
        }

        if (currentOgImages.length === 0) {
            currentOgImages = [defaultOg];
        }

        return {
            title: metaTitle,
            description: metaDescription,
            keywords: uniqueKeywords,
            openGraph: {
                title: metaTitle,
                description: metaDescription,
                url: canonicalUrl,
                siteName: isHybrid ? 'UrbanClay Stone Series' : 'UrbanClay',
                locale: 'en_IN',
                type: 'website',
                images: currentOgImages.map((url) => ({
                    url,
                    width: 1200,
                    height: 630,
                    alt: metaTitle,
                })),
            },
            twitter: {
                card: 'summary_large_image',
                title: metaTitle,
                description: metaDescription,
                images: currentOgImages,
            },
            alternates: {
                canonical: canonicalUrl,
            },
        };
    }

    // 2. Try resolving as Dynamic Collection (Sanity or Hybrid Fallback)
    let dynamicCollection = await getCollectionBySlug(pathSlug, selectedRange);

    if (!dynamicCollection && !rawRange) {
        const alternateRange = selectedRange === 'clay' ? 'hybrid' : 'clay';
        const potentialAlt = await getCollectionBySlug(pathSlug, alternateRange);
        if (potentialAlt) {
            dynamicCollection = potentialAlt;
            selectedRange = alternateRange;
        }
    }

    if (dynamicCollection) {
        const isHybrid = selectedRange === 'hybrid';
        const baseUrl = getRangeBaseUrl(selectedRange);
        const allProducts = await getProducts(selectedRange);

        const tagsToMatch = dynamicCollection.filterTags || [dynamicCollection.title, pathSlug];
        const categoryProducts = allProducts.filter((p: any) =>
            tagsToMatch.some(
                (tag: string) =>
                    tag &&
                    (p.category?.title === tag ||
                        p.tag === tag ||
                        p.category?.slug === tag ||
                        p.category?.slug === tag?.toLowerCase().replace(/ /g, '-') ||
                        tag.toLowerCase() === (p.category?.title || '').toLowerCase())
            )
        );

        const productImages = categoryProducts
            .map((p) => p.imageUrl)
            .filter(Boolean)
            .slice(0, 4);
        const collectionImage = dynamicCollection.imageUrl || dynamicCollection.seo?.openGraphImage;
        const seoImages = dynamicCollection.seo?.openGraphImages || [];

        const combinedImages = [
            ...(collectionImage ? [collectionImage] : []),
            ...seoImages,
            ...productImages,
        ]
            .filter((img): img is string => !!img)
            .map((img) => (img.startsWith('http') ? img : `${baseUrl}${img.startsWith('/') ? '' : '/'}${img}`));

        let uniqueImages = Array.from(new Set(combinedImages)).slice(0, 5);
        if (uniqueImages.length === 0) {
            uniqueImages = [isHybrid ? DEFAULT_OG_IMAGE_HYBRID : DEFAULT_OG_IMAGE_CLAY];
        }

        const productTitles = categoryProducts.map((p) => p.title);
        const baseKeywords = isHybrid
            ? [
                dynamicCollection.title,
                'UrbanClay Stone Series',
                'Engineered Stone India',
                'Cultured Stone Cladding',
                'Concrete Facade Panels',
            ]
            : [
                dynamicCollection.title,
                'UrbanClay',
                'India',
                'Sustainable Architecture',
                'Clay Facade Systems',
                'Wirecut Cladding',
                'Exposed Brick',
            ];
        const uniqueKeywords = Array.from(
            new Set([...(dynamicCollection.seo?.keywords || []), ...baseKeywords, ...productTitles])
        );

        const catSeo = !isHybrid ? CATEGORY_SEO[pathSlug] : undefined;   // hand-written search title/description win
        const metaTitle =
            catSeo?.title ||
            dynamicCollection.seo?.metaTitle ||
            `${dynamicCollection.title} Collection | ${isHybrid ? 'UrbanClay Stone Series' : 'UrbanClay India'}`;
        const metaDescription = catSeo?.description || truncate(
            dynamicCollection.seo?.metaDescription ||
                dynamicCollection.description ||
                `Explore our ${dynamicCollection.title} collection for contemporary architecture in India.`,
            155
        );
        const canonical = getCanonicalUrl(`/products/${pathSlug}`, selectedRange);

        return {
            title: metaTitle,
            description: metaDescription,
            keywords: uniqueKeywords,
            openGraph: {
                title: metaTitle,
                description: metaDescription,
                images: uniqueImages.map((url) => ({
                    url,
                    width: 1200,
                    height: 630,
                    alt: `${dynamicCollection.title} — UrbanClay`,
                })),
                type: 'website',
                url: canonical,
            },
            twitter: {
                card: 'summary_large_image',
                title: metaTitle,
                description: metaDescription,
                images: uniqueImages,
            },
            alternates: {
                canonical,
            },
        };
    }

    // 3. Fallback to Hardcoded Category (Hybrid or Classic)
    const hybridKey = resolveHybridCategoryKey(pathSlug);
    if (hybridKey) {
        const hybridMeta = HYBRID_CATEGORY_METADATA[hybridKey];
        const canonical = getCanonicalUrl(`/products/${hybridKey}`, 'hybrid');
        return {
            title: hybridMeta.metaTitle,
            description: hybridMeta.metaDescription,
            keywords: hybridMeta.keywords,
            openGraph: {
                title: hybridMeta.metaTitle,
                description: hybridMeta.metaDescription,
                url: canonical,
                siteName: 'UrbanClay Stone Series',
                type: 'website',
                locale: 'en_IN',
                images: [{ url: DEFAULT_OG_IMAGE_HYBRID, width: 1200, height: 630, alt: hybridMeta.displayTitle }],
            },
            twitter: {
                card: 'summary_large_image',
                title: hybridMeta.metaTitle,
                description: hybridMeta.metaDescription,
                images: [DEFAULT_OG_IMAGE_HYBRID],
            },
            alternates: { canonical },
        };
    }

    const categoryMetadata = await getCategoryMetadata(pathSlug);
    if (categoryMetadata) {
        return {
            ...categoryMetadata,
            alternates: {
                canonical: getCanonicalUrl(`/products/${pathSlug}`, 'clay'),
            },
        };
    }

    return { title: 'Not Found | UrbanClay' };
}

export default async function SmartProductRouter({ params, searchParams }: PageProps) {
    const { slug } = await params;
    const { variant, range: rawRange } = await searchParams;

    let selectedRange = await resolveRequestRange(rawRange);
    const pathSlug = Array.isArray(slug) ? slug[slug.length - 1] : slug;

    // Clay and Stone never share a URL: an item of the other series is sent to its own address.
    const sendToOtherSeries = (other: 'clay' | 'hybrid'): never => {
        const clean = `/products/${(Array.isArray(slug) ? slug : [slug]).join('/')}`;
        const qs = typeof variant === 'string' ? `?variant=${encodeURIComponent(variant)}` : '';
        return permanentRedirect(`${other === 'hybrid' ? addStonePrefix(clean) : clean}${qs}`);
    };

    // A. CHECK FOR PRODUCT (Priority)
    let product = await getProduct(pathSlug, selectedRange);

    if (!product && !rawRange) {
        const alternateRange = selectedRange === 'clay' ? 'hybrid' : 'clay';
        const potentialAlt = await getProduct(pathSlug, alternateRange);
        if (potentialAlt) {
            sendToOtherSeries(alternateRange);
        }
    }

    if (product) {
        const isHybrid = selectedRange === 'hybrid' || product.range === 'hybrid';
        const effectiveRange: 'clay' | 'hybrid' = isHybrid ? 'hybrid' : 'clay';
        const baseUrl = getRangeBaseUrl(effectiveRange);

        const categoryIdentifier = product.category?.slug || product.tag || 'collection';
        const relatedProducts = await getRelatedProducts(categoryIdentifier, pathSlug, effectiveRange);
        const fallbackRelated =
            isHybrid && relatedProducts.length === 0
                ? HYBRID_PRODUCTS.filter((p) => p.slug !== product!.slug).slice(0, 3)
                : relatedProducts;
        const journalPosts = isHybrid ? [] : (await getJournalPosts()).slice(0, 3);
        const quoteUrl = `${isHybrid ? '/stone-series' : '/'}?product=${encodeURIComponent(product.title)}${typeof variant === 'string' ? `&variant=${encodeURIComponent(variant)}` : ''}#quote`;

        const variantName = typeof variant === 'string' ? variant : undefined;
        const selectedVariant = variantName ? product.variants?.find((v: any) => v.name === variantName) : null;

        const productFaqs =
            product.faq && product.faq.length > 0
                ? product.faq
                : getCategoryFaqs(product.category?.title || product.tag || (isHybrid ? 'Engineered Stone' : 'Terracotta'), product.title, effectiveRange);

        const faqJsonLd = {
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: productFaqs.map((f: any) => ({
                '@type': 'Question',
                name: f.question,
                acceptedAnswer: {
                    '@type': 'Answer',
                    text: f.answer,
                },
            })),
        };

        const canonicalUrl = getCanonicalUrl(
            `/products/${categoryIdentifier}/${product.slug}`,
            effectiveRange,
            selectedVariant ? { variant: selectedVariant.name } : undefined
        );

        const jsonLd = isHybrid
            ? generateHybridProductSchema(product, canonicalUrl)
            : generateProductSchema(
                // Google reads this description too: use the correct one when the CMS text belongs to another product
                (() => {
                    const o = productSeo(product.category?.slug, product.slug);
                    return o ? { ...product, description: o.description, seo: { ...(product.seo || {}), metaDescription: o.description } } : product;
                })(),
                canonicalUrl
            );

        if (selectedVariant) {
            jsonLd.name = `${selectedVariant.name} - ${product.title}`;
            jsonLd.image = [selectedVariant.imageUrl || product.imageUrl].filter(Boolean) as string[];
            jsonLd.description = `${selectedVariant.name} ${product.title}. ${productSeo(product.category?.slug, product.slug)?.description || product.description || ''}`;
        }

        const breadcrumbJsonLd = generateBreadcrumbSchema(
            [
                { name: 'Home', item: '' },
                { name: 'Products', item: '/products' },
                { name: product.category?.title || 'Collection', item: `/products/${categoryIdentifier}` },
                { name: product.title, item: `/products/${categoryIdentifier}/${product.slug}` },
            ],
            baseUrl
        );

        return (
            <div className="bg-[var(--background)] min-h-screen">
                <JsonLd data={[jsonLd, faqJsonLd, breadcrumbJsonLd]} />
                <SpeakableSchema url={canonicalUrl} cssSelectors={['h1', '.product-summary', '.faq-answer']} />
                <Header range={effectiveRange} />
                <ProductPageAnimate
                    product={product}
                    relatedProducts={fallbackRelated}
                    quoteUrl={quoteUrl}
                    variantName={variantName}
                    journalPosts={journalPosts}
                    faqs={productFaqs}
                />
                <Footer range={effectiveRange} />
            </div>
        );
    }

    // B. TRY RESOLVING DYNAMIC COLLECTION (Sanity or Hybrid Catalog)
    let dynamicCollection = await getCollectionBySlug(pathSlug, selectedRange);

    if (!dynamicCollection && !rawRange) {
        const alternateRange = selectedRange === 'clay' ? 'hybrid' : 'clay';
        const potentialAlt = await getCollectionBySlug(pathSlug, alternateRange);
        if (potentialAlt) {
            sendToOtherSeries(alternateRange);
        }
    }

    // C. TRY RESOLVING HARDCODED CATEGORY (Hybrid or Classic)
    const hybridColFallback = selectedRange === 'hybrid' ? findHybridCollection(pathSlug) : undefined;
    const categoryKey = resolveCategoryKey(pathSlug);
    const categoryData = categoryKey ? CATEGORY_METADATA[categoryKey] : null;

    // A Clay category asked for under /stone-series belongs on the Clay side.
    if (selectedRange === 'hybrid' && !dynamicCollection && !hybridColFallback && categoryData) {
        sendToOtherSeries('clay');
    }

    const collection =
        dynamicCollection ||
        hybridColFallback ||
        (categoryData
            ? {
                title: categoryData.displayTitle,
                description: categoryData.metaDescription,
                filterTags: [categoryData.displayTitle, categoryKey],
                imageUrl: null,
                bottomContent: null,
            }
            : null);

    if (collection) {
        const { title, description } = collection;
        const isHybrid = selectedRange === 'hybrid';
        const baseUrl = getRangeBaseUrl(selectedRange);
        const canonicalUrl = getCanonicalUrl(`/products/${pathSlug}`, selectedRange);

        const allProducts = await getProducts(selectedRange);
        const tagsToMatch = collection.filterTags || [title, pathSlug, categoryKey];

        const categoryProducts = Array.isArray(allProducts)
            ? allProducts.filter((p: any) =>
                tagsToMatch.some(
                    (tag: string) =>
                        tag &&
                        (p.category?.title === tag ||
                            p.tag === tag ||
                            p.category?.slug === tag ||
                            p.category?.slug === tag?.toLowerCase().replace(/ /g, '-'))
                )
            )
            : [];

        const faqs = getCategoryFaqs(pathSlug, title, selectedRange);
        const faqJsonLd = {
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: faqs.map((f) => ({
                '@type': 'Question',
                name: f.question,
                acceptedAnswer: {
                    '@type': 'Answer',
                    text: f.answer,
                },
            })),
        };

        const jsonLdCat = {
            '@context': 'https://schema.org',
            '@type': 'CollectionPage',
            '@id': `${canonicalUrl}#collection`,
            name: `${title} Collection`,
            description: description,
            url: canonicalUrl,
            publisher: { '@id': `${baseUrl}/#organization` },
            numberOfItems: categoryProducts.length,
            ...(categoryProducts.length > 0 && {
                mainEntity: {
                    '@type': 'ItemList',
                    numberOfItems: categoryProducts.length,
                    itemListElement: categoryProducts.map((p: any, i: number) => ({
                        '@type': 'ListItem',
                        position: i + 1,
                        name: p.title,
                        url: getCanonicalUrl(`/products/${p.category?.slug || pathSlug}/${p.slug}`, selectedRange),
                    })),
                },
            }),
        };

        const breadcrumbJsonLd = generateBreadcrumbSchema(
            [
                { name: 'Home', item: '' },
                { name: 'Products', item: '/products' },
                { name: title, item: `/products/${pathSlug}` },
            ],
            baseUrl
        );

        return (
            <div className="bg-[var(--background)] min-h-screen text-[var(--foreground)] overflow-x-clip">
                <JsonLd data={[jsonLdCat, faqJsonLd, breadcrumbJsonLd]} />
                <SpeakableSchema url={canonicalUrl} cssSelectors={['h1', '.speakable-answer', '.faq-answer']} />
                <Header range={selectedRange} />
                <main className="pt-36 lg:pt-48 pb-20 px-4 md:px-6 max-w-[1800px] mx-auto min-h-screen">
                    <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8 border-b border-[var(--line)] pb-12">
                        <div>
                            <span className="text-[var(--terracotta)] font-bold tracking-[0.2em] uppercase text-xs mb-6 block">
                                {isHybrid ? 'Stone Series Collection' : 'Clay Collection'}
                            </span>
                            <h1 className="text-4xl md:text-7xl font-serif text-[var(--foreground)] leading-[0.9] mb-6 break-words">
                                {title}
                            </h1>
                            <p className="speakable-answer max-w-2xl text-[var(--foreground)]/75 text-lg font-light leading-relaxed">
                                {description}
                            </p>
                        </div>

                        {collection.imageUrl && (
                            <div className="hidden md:block w-36 h-36 rounded-2xl overflow-hidden border border-[var(--line)] shrink-0">
                                <Image
                                    src={collection.imageUrl}
                                    alt={`${title} — ${isHybrid ? 'UrbanClay Stone Series' : 'UrbanClay India'}`}
                                    width={200}
                                    height={200}
                                    className="object-cover w-full h-full"
                                />
                            </div>
                        )}
                    </div>

                    <div className="space-y-20">
                        {categoryProducts.length > 0 ? (
                            categoryProducts.map((prod: any) => (
                                <div key={prod._id} className="section-series">
                                    <div className="flex items-center gap-4 mb-8">
                                        <div className="w-2 h-2 rounded-full bg-[var(--terracotta)]"></div>
                                        <h2 className="text-2xl font-serif text-[var(--foreground)]">
                                            {prod.title}{' '}
                                            <span className="text-[var(--foreground)]/70 text-lg font-sans font-light italic ml-2">
                                                Series
                                            </span>
                                        </h2>
                                        <div className="h-px bg-[var(--line)] flex-1" />
                                        <Link
                                            href={`${isHybrid ? '/stone-series' : ''}/products/${prod.category?.slug || pathSlug}/${prod.slug}`}
                                            className="text-xs uppercase tracking-widest text-[var(--terracotta)] hover:text-[var(--foreground)] transition-colors"
                                        >
                                            View Specs →
                                        </Link>
                                    </div>

                                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-x-4 md:gap-x-8 gap-y-12">
                                        {(prod.variants || [{ name: 'Standard', imageUrl: prod.imageUrl }]).map((v: any, idx: number) => (
                                            <PremiumProductCard
                                                key={idx}
                                                product={prod}
                                                variant={v}
                                                index={idx}
                                            />
                                        ))}
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="py-20 text-center text-[var(--foreground)]/50">
                                <p>No products listed in this category yet.</p>
                                <Link
                                    href={`${isHybrid ? '/stone-series' : ''}/products`}
                                    className="text-[var(--terracotta)] underline mt-4 inline-block"
                                >
                                    View Full Catalog
                                </Link>
                            </div>
                        )}
                    </div>

                    {collection.bottomContent && (
                        <div className="mt-24 pt-16 border-t border-[var(--line)] max-w-4xl mx-auto">
                            <h2 className="text-2xl md:text-3xl font-serif text-[var(--foreground)] mb-6">
                                Architectural Overview — {title}
                            </h2>
                            <div className="text-[var(--foreground)]/75 leading-loose whitespace-pre-wrap font-light text-base">
                                {collection.bottomContent}
                            </div>
                        </div>
                    )}

                    {/* Visible Collection FAQs matching FAQPage Schema */}
                    {faqs.length > 0 && (
                        <section className="mt-20 pt-16 border-t border-[var(--line)] max-w-4xl mx-auto">
                            <h2 className="text-2xl md:text-3xl font-serif text-[var(--foreground)] mb-8">
                                Frequently Asked Questions — {title}
                            </h2>
                            <div className="space-y-4">
                                {faqs.map((f, idx) => (
                                    <details
                                        key={idx}
                                        open={idx === 0}
                                        className="rounded-2xl border border-[var(--line)] bg-white p-5"
                                    >
                                        <summary className="cursor-pointer font-serif text-lg font-medium text-[var(--foreground)] list-none flex justify-between items-center gap-4">
                                            <span>{f.question}</span>
                                            <span className="text-[var(--terracotta)] text-xl">+</span>
                                        </summary>
                                        <p className="faq-answer mt-3 pt-3 border-t border-[var(--line)]/50 text-sm text-[var(--foreground)]/75 leading-relaxed">
                                            {f.answer}
                                        </p>
                                    </details>
                                ))}
                            </div>
                        </section>
                    )}
                </main>
                <Footer range={selectedRange} />
            </div>
        );
    }

    notFound();
}
