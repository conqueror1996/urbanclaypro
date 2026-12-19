'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter, usePathname, useSearchParams } from 'next/navigation';
import { Product } from '@/lib/products';
import { useSampleBox } from '@/context/SampleContext';
// import PatternVisualizer from '@/components/product-page/PatternVisualizer';
import Breadcrumbs from '@/components/Breadcrumbs';
import RelatedArticles from '@/components/RelatedArticles';
import { RelatedArticle } from '@/components/RelatedArticles';
import ProductShowcase from '@/components/ProductShowcase';
import SocialShare from '@/components/SocialShare';

// const WallStyler = dynamic(() => import('./WallStyler'), {
//     ssr: false,
//     loading: () => <div className="w-full h-full bg-[#1a1512] animate-pulse rounded-3xl" />
// });
import { generateLuxurySpecs, generateArtisticDescription, generateUniqueNarrative } from '@/lib/catalogue-content';
import QuoteModal from '@/components/QuoteModal'; // Assuming this exists or used by QuoteUrl logic
import { priceUnit } from '@/lib/price-unit';
import { rangeHref } from '@/lib/stone-url';
import { useMaterialRange } from '@/context/MaterialRangeContext';

type ResourceFileRef = {
    fileUrl?: string;
    title?: string;
};

type WindowWithAnalytics = Window & {
    gtag?: (command: string, eventName: string, params: Record<string, string>) => void;
    _sampleBtnRef?: HTMLButtonElement;
};

interface ProductPageAnimateProps {
    product: Product;
    relatedProducts: Product[];
    quoteUrl: string;
    variantName?: string;
    journalPosts?: RelatedArticle[];
    faqs?: { question: string; answer: string }[];
}

const CuratedProductCard = ({ product }: { product: Product }) => {
    const { range: series } = useMaterialRange();
    const cardHref = rangeHref(`/products/${product.category?.slug ? `${product.category.slug}/` : ''}${product.slug}`, series);
    const [currentImageIndex, setCurrentImageIndex] = useState(0);

    // Combine main image and variants, filtering duplicates and nulls
    const images = React.useMemo(() => {
        const main = product.imageUrl;
        const variants = product.variants?.map(v => v.imageUrl) || [];
        const all = [main, ...variants].filter(Boolean) as string[];
        return [...new Set(all)]; // unique
    }, [product]);

    React.useEffect(() => {
        if (images.length <= 1) return;
        const interval = setInterval(() => {
            setCurrentImageIndex(prev => (prev + 1) % images.length);
        }, 25000); // 25 seconds
        return () => clearInterval(interval);
    }, [images.length]);

    const activeImage = images[currentImageIndex];

    return (
        <Link href={cardHref} className="group block h-full bg-[var(--background)] rounded-3xl p-6 border border-[var(--line)] hover:border-[var(--terracotta)]/30 transition-all shadow-sm hover:shadow-xl">
            <div className="aspect-[3/4] bg-[var(--sand)] rounded-xl overflow-hidden relative mb-4">
                <AnimatePresence mode='wait'>
                    {activeImage && (
                        <motion.div
                            key={activeImage}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 1 }}
                            className="absolute inset-0 w-full h-full"
                        >
                            <Image
                                src={activeImage}
                                alt={`${product.title} Flexible Brick Tile & ${product.category?.title || 'Terracotta Panel'} - Handmade Exposed Brick by UrbanClay`}
                                fill
                                sizes="(max-width: 768px) 50vw, 25vw"
                                className="object-cover group-hover:scale-105 transition-transform duration-700"
                            />
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
            <div className="text-center">
                <h4 className="text-[var(--foreground)] font-bold text-lg leading-tight group-hover:text-[var(--terracotta)] transition-colors mb-2">
                    {product.title}
                </h4>
                <span className="block text-[10px] font-normal uppercase tracking-[0.2em] text-[var(--foreground)]/70 mb-2">
                    {product.category?.title || 'Terracotta'}
                </span>
                {images.length > 1 && (
                    <div className="flex justify-center gap-1.5 mt-4">
                        {images.map((_, i) => (
                            <div key={i} className={`h-1 rounded-full transition-all duration-300 ${i === currentImageIndex ? 'w-5 bg-[var(--terracotta)]' : 'bg-[var(--line)] w-1.5'}`} />
                        ))}
                    </div>
                )}
            </div>
        </Link>
    );
};



export default function ProductPageAnimate({ product, relatedProducts, variantName, journalPosts, faqs }: ProductPageAnimateProps) {
    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();
    const { addToBox, isInBox, setBoxOpen } = useSampleBox();

    // Active Variant State
    const initialVariant = variantName ? product.variants?.find(v => v.name === variantName) : null;
    const [selectedVariant, setSelectedVariant] = useState(initialVariant);
    const [activeImageIndex, setActiveImageIndex] = useState(0);
    const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);
    const [flyingImage, setFlyingImage] = useState<{ src: string, x: number, y: number } | null>(null);
    const isSampleDisabled = product.category?.slug === 'facades' || product.tag === 'Terracotta Panels';

    // Active Parallax only on Desktop


    // Image Handling - Show only current variant/product gallery, not all variants
    // ALWAYS auto-select first variant as fallback to hide the generic 'Range' image
    React.useEffect(() => {
        // If no variant selected through URL or state
        if (!selectedVariant && product.variants && product.variants.length > 0) {
            const firstVariant = product.variants[0];
            if (firstVariant.imageUrl) {
                setSelectedVariant(firstVariant);
            }
        }
    }, [product, selectedVariant]);

    const galleryImages = selectedVariant
        ? [selectedVariant.imageUrl, ...(selectedVariant.gallery || [])].filter(Boolean) as string[]
        : (product.images?.map(i => typeof i === "string" ? i : i.url) || []).filter(Boolean) as string[];

    const displayImages = galleryImages.length > 0 ? galleryImages : [''];
    const activeImage = displayImages[activeImageIndex] || displayImages[0];

    // Reset image index when gallery changes
    React.useEffect(() => {
        setActiveImageIndex(0);
    }, [selectedVariant?.name, galleryImages.length]);

    // Auto-rotate images every 20 seconds
    React.useEffect(() => {
        if (displayImages.length <= 1) return; // Don't rotate if only one image
        const interval = setInterval(() => {
            setActiveImageIndex(prev => (prev + 1) % displayImages.length);
        }, 20000); // 20 seconds
        return () => clearInterval(interval);
    }, [displayImages.length]);

    const handleVariantSelect = (variantName: string) => {
        const v = product.variants?.find(v => v.name === variantName) || null;
        setSelectedVariant(v);
        setActiveImageIndex(0);

        // Update URL to reflect selected variant
        const current = new URLSearchParams(Array.from(searchParams.entries()));
        if (v) {
            current.set('variant', v.name);
        } else {
            current.delete('variant');
        }
        const search = current.toString();
        const query = search ? `?${search}` : '';

        router.replace(`${pathname}${query}`, { scroll: false });

        // Track Variant Selection
        const win = typeof window !== 'undefined' ? (window as WindowWithAnalytics) : null;
        if (win?.gtag && v) {
            win.gtag('event', 'select_content', {
                content_type: 'product_variant',
                item_id: `${product.slug}-${v.name}`,
                variant_name: v.name
            });
        }
    };

    return (
        <main className="bg-[var(--background)] text-[var(--foreground)] min-h-screen selection:bg-[var(--terracotta)] selection:text-white pb-0 lg:pb-0 overflow-x-clip w-full relative">

            {/* --- HERO SECTION: Swiss Hierarchy --- */}
            <section className="relative min-h-[90vh] flex flex-col pt-36 lg:pt-48 pb-12 px-4 md:px-12 max-w-[1800px] mx-auto overflow-hidden">

                {/* Background Text - Large decorative text (Hidden on mobile to prevent overlap) */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none select-none z-0 hidden lg:block">
                    <h2 className="text-[20vw] md:text-[15vw] font-serif font-bold text-[var(--line)]/20 whitespace-nowrap tracking-tighter">
                        {product.title.split(' ')[0]}
                    </h2>
                </div>

                {/* Mobile Breadcrumbs: Standard Flow (Scrollable) */}
                <div className="lg:hidden w-full mb-6 z-10 relative overflow-x-auto no-scrollbar whitespace-nowrap px-1">
                    <Breadcrumbs range={product.range} />
                </div>

                <div className="flex-1 grid lg:grid-cols-12 gap-4 lg:gap-24 items-center">

                    {/* LEFT: Typography & Context --- added min-w-0 to prevent grid overflow */}
                    <div className="lg:col-span-5 relative z-10 flex flex-col justify-center order-2 lg:order-1 min-w-0">
                        <div className="mb-8 hidden lg:block">
                            <Breadcrumbs range={product.range} />
                        </div>

                        <motion.div
                            initial={{ opacity: 0, y: 40 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8 }}
                            className="flex flex-col items-start"
                        >
                            {/* Micro-Metadata: Category */}
                            <span className="inline-block mb-3 lg:mb-6 text-[var(--terracotta)] font-bold tracking-[0.2em] uppercase text-[10px] lg:text-xs">
                                {product.category?.title || 'Collection'}
                            </span>

                            {/* H1: Commanding, Minimal - Reduced mobile size to prevent crowding */}
                            <h1 className="text-[clamp(1.875rem,1rem+4vw,6rem)] font-serif text-[var(--foreground)] leading-[1] md:leading-[0.9] mb-4 lg:mb-8 tracking-tight break-words hyphens-auto w-full max-w-full overflow-hidden">
                                {product.title}
                                {(selectedVariant?.name || product.variants?.find(v => v.imageUrl === activeImage)?.name) && (
                                    <span className="block text-[clamp(1.5rem,1rem+3vw,3.75rem)] text-[var(--terracotta)] mt-3 font-light italic break-words">
                                        {selectedVariant?.name || product.variants?.find(v => v.imageUrl === activeImage)?.name}
                                    </span>
                                )}
                            </h1>

                            {/* Body: Breathable, High Readability */}
                            <p className="text-base md:text-xl text-[var(--foreground)]/70 font-light leading-relaxed mb-6 lg:mb-10 max-w-xl border-l-[3px] border-[var(--terracotta)] pl-6">
                                {product.subtitle || generateArtisticDescription(product)}
                            </p>

                            {/* Micro: Origin Data */}
                            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-[10px] lg:text-xs font-mono text-[var(--foreground)]/70 uppercase tracking-[0.15em] mb-4 lg:mb-8">
                                <span className="flex items-center gap-2">
                                    <span className="w-1.5 h-1.5 rounded-full bg-[var(--line)]"></span>
                                    Est. 2022
                                </span>
                                <span className="flex items-center gap-2">
                                    <span className="w-1.5 h-1.5 rounded-full bg-[var(--line)]"></span>
                                    Mumbai Studio
                                </span>
                                <span className="flex items-center gap-2 text-[var(--terracotta)] font-bold">
                                    <span className="w-1.5 h-1.5 rounded-full bg-[var(--terracotta)]"></span>
                                    Pan-India Delivery
                                </span>
                            </div>

                            {/* Trust & Technical Edge Badges - Better spacing on mobile */}
                            <div className="grid grid-cols-4 gap-x-3 gap-y-6 sm:gap-x-6 lg:gap-6 w-full mb-10 pb-10 border-b border-[var(--line)]">
                                {([
                                    { label: 'A1 Fire Rated', icon: '🔥' },
                                    { label: product.range === 'hybrid' ? 'Ultra Lightweight' : 'Zero Efflorescence', icon: product.range === 'hybrid' ? '🪶' : '✨' },
                                    { label: 'Weather Proof', icon: '⛈️' },
                                    { label: product.range === 'hybrid' ? 'Eco Engineered' : 'Natural Clay', icon: product.range === 'hybrid' ? '🧪' : '🏺' }
                                ]).map((badge, i) => (
                                    <div key={i} className="flex flex-col items-center lg:items-start text-center lg:text-left gap-1.5 min-w-0">
                                        <span className="text-xl sm:text-2xl mb-0.5">{badge.icon}</span>
                                        <span className="text-[8px] sm:text-[10px] font-bold uppercase tracking-[0.05em] sm:tracking-[0.1em] text-[var(--foreground)]/70 leading-tight break-words">{badge.label}</span>
                                    </div>
                                ))}
                            </div>

                            {/* Social Share & Quick WhatsApp CTA */}
                            <div className="flex flex-wrap items-center gap-4 mt-4 lg:mt-0">
                                <SocialShare
                                    url={`https://claytile.in${pathname}${selectedVariant ? `?variant=${encodeURIComponent(selectedVariant.name)}` : ''}`}
                                    title={`Check out ${selectedVariant?.name || product.title} by UrbanClay`}
                                    image={activeImage}
                                />
                                <div className="h-8 w-px bg-[var(--line)] mx-2" />
                                <a
                                    href={`https://wa.me/918080081951?text=Hi, I am interested in ${product.title}${selectedVariant ? ` (${selectedVariant.name})` : ''}. Could you please send more details?`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-[#25D366] hover:opacity-80 transition-opacity"
                                >
                                    <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" /></svg>
                                    Expert Technical Support
                                </a>
                            </div>

                            {/* Price Showcase - Added Request */}


                        </motion.div>
                    </div>

                    {/* RIGHT: Product Container + Chips (Visual Block) --- added min-w-0 */}
                    <div className="lg:col-span-7 w-full flex flex-col gap-6 lg:gap-10 items-center justify-center order-1 lg:order-2 min-w-0">

                        <div className="relative w-full aspect-[4/3] rounded-[2rem] lg:rounded-[3rem] overflow-hidden bg-[var(--background)] border border-[var(--line)] shadow-2xl group">

                            {/* Disclaimer on Border */}
                            <div className="absolute z-20 pointer-events-none inset-y-4 left-0 w-4 flex items-center justify-center md:inset-y-auto md:top-2 md:left-0 md:right-0 md:w-auto md:block md:text-center md:py-1">
                                <p className="!text-[6.5px] sm:!text-[7px] md:!text-[8px] !leading-none text-gray-600 font-medium uppercase tracking-[0.06em] sm:tracking-[0.1em] md:tracking-widest whitespace-nowrap [writing-mode:vertical-rl] rotate-180 md:[writing-mode:horizontal-tb] md:rotate-0 md:whitespace-normal">
                                    Note: Color &amp; appearance may vary
                                </p>
                            </div>

                                    <div className="absolute inset-0 bg-gradient-to-br from-[var(--terracotta)]/5 to-transparent z-0" />

                                    <AnimatePresence>
                                        <motion.div
                                            key={activeImage}
                                            initial={{ opacity: 0, scale: 1.05 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            exit={{ opacity: 0 }}
                                            transition={{ duration: 0.8, ease: "easeOut" }}
                                            className="absolute inset-0 z-10 p-4 md:p-12"
                                        >
                                            <div className="relative w-full h-full shadow-2xl rounded-2xl overflow-hidden">
                                                {activeImage && (
                                                    <Image
                                                        src={activeImage}
                                                        alt={`${product.title} ${product.category?.title || 'Terracotta Panel'} - Flexible Brick Tile & Exposed Brick by UrbanClay`}
                                                        fill
                                                        sizes="(max-width: 768px) 100vw, 50vw"
                                                        className="object-cover"
                                                        priority
                                                        quality={80}
                                                    />
                                                )}
                                                {/* Main Image Badge Overlay */}
                                                {((selectedVariant?.badge) || (!selectedVariant && product.variants?.find(v => v.imageUrl === activeImage)?.badge)) && (
                                                    <div className={`absolute top-6 right-6 px-3 py-1.5 text-xs font-bold uppercase text-white rounded shadow-sm z-20 ${(selectedVariant?.badge || product.variants?.find(v => v.imageUrl === activeImage)?.badge) === 'Hot' ? 'bg-red-600' : 'bg-[var(--terracotta)]'}`}>
                                                        {(selectedVariant?.badge || product.variants?.find(v => v.imageUrl === activeImage)?.badge)}
                                                    </div>
                                                )}
                                            </div>
                                        </motion.div>


                                    </AnimatePresence>

                                    {displayImages.length > 1 && (
                                        <div className="absolute bottom-6 md:bottom-8 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1 md:gap-2 bg-[var(--background)]/85 backdrop-blur-md px-1.5 py-1 md:px-2.5 md:py-1.5 rounded-full border border-[var(--line)] shadow-sm transition-all">
                                            <button
                                                onClick={() => setActiveImageIndex((i) => (i - 1 + displayImages.length) % displayImages.length)}
                                                aria-label="Previous image"
                                                className="w-7 h-7 md:w-8 md:h-8 !min-h-0 rounded-full flex items-center justify-center hover:bg-[var(--line)] active:bg-[var(--line)] text-[var(--foreground)] !text-xs md:!text-sm !leading-none transition-colors shrink-0"
                                            >
                                                ←
                                            </button>
                                            <span className="!text-[10px] md:!text-[11px] !leading-none font-mono font-medium text-[var(--foreground)]/75 whitespace-nowrap px-1.5 min-w-[2.25rem] md:min-w-[2.75rem] text-center">
                                                {activeImageIndex + 1} / {displayImages.length}
                                            </span>
                                            <button
                                                onClick={() => setActiveImageIndex((i) => (i + 1) % displayImages.length)}
                                                aria-label="Next image"
                                                className="w-7 h-7 md:w-8 md:h-8 !min-h-0 rounded-full flex items-center justify-center hover:bg-[var(--line)] active:bg-[var(--line)] text-[var(--foreground)] !text-xs md:!text-sm !leading-none transition-colors shrink-0"
                                            >
                                                →
                                            </button>
                                        </div>
                                    )}
                            </div>

                            {/* --- VARIANT CHIPS: MOBILE (Horizontal Scroll) --- */}
                            <div className="w-full max-w-[90vw] lg:hidden mt-4 flex flex-col items-center">
                                {product.variants && product.variants.length > 0 && (
                                    <div className="flex overflow-x-auto no-scrollbar gap-4 px-4 py-2 snap-x w-full justify-start md:justify-center">
                                        {product.variants.map((v, i) => (
                                            <button
                                                key={v._key || i}
                                                onClick={() => handleVariantSelect(v.name)}
                                                className={`group/chip flex-shrink-0 relative w-14 h-14 rounded-full overflow-hidden border-2 transition-all duration-300 snap-center ${selectedVariant?.name === v.name || (!selectedVariant && activeImage === v.imageUrl)
                                                    ? 'border-[var(--terracotta)] ring-2 ring-[var(--terracotta)] ring-offset-2 ring-offset-[#120d0b] scale-110'
                                                    : 'border-white/20'
                                                    }`}
                                                title={v.name}
                                            >
                                                {v.imageUrl ? (
                                                    <Image
                                                        src={v.imageUrl}
                                                        alt={v.altText || `${v.name} ${product.title} - Flexible Brick Tile & Handmade Brick Panel`}
                                                        fill
                                                        sizes="56px"
                                                        className="object-cover"
                                                    />
                                                ) : (
                                                    <div className="w-full h-full bg-[#3a3430]" />
                                                )}

                                                {/* Quick Add Overlay - Mobile: Always Visible Corner Badge */}
                                                {!isSampleDisabled && (
                                                    <div className="absolute inset-0 z-10 pointer-events-none">
                                                        <div
                                                            className={`absolute bottom-0 right-0 w-6 h-6 flex items-center justify-center cursor-pointer pointer-events-auto transition-all ${isInBox(`${product.slug}-${v.name}`)
                                                                ? 'bg-[var(--terracotta)] text-white'
                                                                : 'bg-black/60 text-white hover:bg-[var(--terracotta)]'
                                                                }`}
                                                            style={{ borderTopLeftRadius: '12px' }}
                                                            onClick={(e) => {
                                                                e.stopPropagation();
                                                                if (isInBox(`${product.slug}-${v.name}`)) {
                                                                    setBoxOpen(true);
                                                                    return;
                                                                }

                                                                const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
                                                                setFlyingImage({
                                                                    src: v.imageUrl || activeImage,
                                                                    x: rect.left + rect.width / 2,
                                                                    y: rect.top + rect.height / 2
                                                                });

                                                                setTimeout(() => {
                                                                    addToBox({
                                                                        id: `${product.slug}-${v.name}`,
                                                                        name: `${product.title} - ${v.name}`,
                                                                        color: '#b45a3c',
                                                                        texture: v.imageUrl || activeImage
                                                                    });
                                                                    setBoxOpen(true);
                                                                    setFlyingImage(null);
                                                                }, 800);
                                                            }}
                                                        >
                                                            {isInBox(`${product.slug}-${v.name}`) ? (
                                                                <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                                                            ) : (
                                                                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
                                                            )}
                                                        </div>
                                                    </div>
                                                )}
                                            </button>
                                        ))}
                                    </div>
                                )}
                                <div className="mt-2 text-center h-6">
                                    {(selectedVariant || product.variants?.find(v => v.imageUrl === activeImage)) && (
                                        <motion.div
                                            initial={{ opacity: 0, y: 5 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            key={selectedVariant?.name || activeImage}
                                            className="text-[var(--terracotta)] text-[10px] font-bold uppercase tracking-widest flex items-center justify-center gap-2"
                                        >
                                            <span className="w-1 h-1 rounded-full bg-[var(--terracotta)]"></span>
                                            {selectedVariant?.name || product.variants?.find(v => v.imageUrl === activeImage)?.name}
                                        </motion.div>


                                    )}
                                </div>
                            </div>

                        </div>
                    </div>

                    {/* --- VARIANT CHIPS: DESKTOP (Full Width Grid) --- */}
                    <div className="mt-20 w-full hidden lg:flex flex-col items-center border-t border-[var(--line)] pt-12">
                        <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[var(--foreground)]/70 mb-8">Select Variant</span>
                        {product.variants && product.variants.length > 0 && (
                            <div className="flex flex-wrap justify-center gap-6">
                                {product.variants.map((v, i) => (
                                    <button
                                        key={v._key || i}
                                        onClick={() => handleVariantSelect(v.name)}
                                        className={`group/btn relative w-20 h-20 rounded-full overflow-hidden border-2 transition-all duration-300 ${selectedVariant?.name === v.name || (!selectedVariant && activeImage === v.imageUrl)
                                            ? 'border-[var(--terracotta)] ring-2 ring-[var(--terracotta)] ring-offset-4 ring-offset-[var(--background)] scale-110'
                                            : 'border-[var(--line)] hover:border-[var(--terracotta)] hover:scale-105'
                                            }`}
                                        title={v.name}
                                    >
                                        {v.imageUrl ? (
                                            <Image
                                                src={v.imageUrl}
                                                alt={v.altText || `${v.name} ${product.title} - Flexible Brick Tile & Handmade Brick`}
                                                fill
                                                sizes="80px"
                                                className="object-cover"
                                            />
                                        ) : (
                                            <div className="w-full h-full bg-[#3a3430]" />
                                        )}

                                        {/* Quick Add Overlay */}
                                        {!isSampleDisabled && (
                                            <div
                                                className="absolute inset-0 z-10 opacity-0 group-hover/btn:opacity-100 flex items-center justify-center transition-opacity pointer-events-none bg-black/20"
                                            >
                                                <div
                                                    className="w-10 h-10 rounded-full bg-[var(--background)]/80 flex items-center justify-center cursor-pointer pointer-events-auto hover:bg-[var(--terracotta)] hover:scale-110 transition-all backdrop-blur-sm shadow-xl border border-[var(--line)]"
                                                    onClick={(e) => {
                                                        e.stopPropagation();
                                                        if (isInBox(`${product.slug}-${v.name}`)) {
                                                            setBoxOpen(true);
                                                            return;
                                                        }

                                                        const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
                                                        setFlyingImage({
                                                            src: v.imageUrl || activeImage,
                                                            x: rect.left + rect.width / 2,
                                                            y: rect.top + rect.height / 2
                                                        });

                                                        setTimeout(() => {
                                                            addToBox({
                                                                id: `${product.slug}-${v.name}`,
                                                                name: `${product.title} - ${v.name}`,
                                                                color: '#b45a3c',
                                                                texture: v.imageUrl || activeImage
                                                            });
                                                            setBoxOpen(true);
                                                            setFlyingImage(null);
                                                        }, 800);
                                                    }}
                                                >
                                                    {isInBox(`${product.slug}-${v.name}`) ? (
                                                        <svg className="w-5 h-5 text-[var(--terracotta)]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                                                    ) : (
                                                        <svg className="w-6 h-6 text-[var(--foreground)]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
                                                    )}
                                                </div>
                                            </div>
                                        )}
                                    </button>
                                ))}
                            </div>
                        )}
                        <div className="mt-6 text-center h-8">
                            {(selectedVariant || product.variants?.find(v => v.imageUrl === activeImage)) && (
                                <motion.div
                                    initial={{ opacity: 0, y: 5 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    key={selectedVariant?.name || activeImage}
                                    className="text-[var(--terracotta)] text-sm font-bold uppercase tracking-widest flex items-center justify-center gap-2"
                                >
                                    <span className="w-1.5 h-1.5 rounded-full bg-[var(--terracotta)]"></span>
                                    {selectedVariant?.name || product.variants?.find(v => v.imageUrl === activeImage)?.name}
                                </motion.div>


                            )}
                        </div>
                    </div>
            </section>

            {/* --- OVERVIEW & SPECS: Centered Layout (Sidebar Removed) --- */}
            <section className="py-20 md:py-32 px-4 md:px-12 max-w-[1800px] mx-auto border-t border-[var(--line)]">
                <div className="max-w-5xl mx-auto space-y-24">

                    {/* 1. Narrative Section */}
                    <div className="group">
                        <div className="flex items-center gap-4 mb-8">
                            <span className="text-[var(--terracotta)] text-3xl font-serif">01</span>
                            <div className="h-px w-16 bg-[var(--line)]" />
                            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[var(--foreground)]/70">The Narrative</span>
                        </div>
                        <h2 className="text-[clamp(1.75rem,1.2rem+2.4vw,3rem)] font-serif mb-8 text-[var(--foreground)] leading-tight">
                            Distinctive Character
                        </h2>
                        <div className="prose prose-invert prose-lg md:prose-xl max-w-none text-[var(--foreground)] leading-loose font-light">
                            <p>{generateUniqueNarrative(product)}</p>
                        </div>
                    </div>

                    {/* 2. Technical Profile - Dark Blueprint Mode */}
                    <div className="group">
                        <div className="flex items-center gap-4 mb-8">
                            <span className="text-[var(--terracotta)] text-3xl font-serif">02</span>
                            <div className="h-px w-16 bg-[var(--line)]" />
                            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[var(--foreground)]/70">Technical Profile</span>
                        </div>

                        <div className="bg-white/50 backdrop-blur-sm rounded-[40px] overflow-hidden relative border-none shadow-none">
                            {/* Header */}
                            <div className="p-8 md:p-12 border-b border-[var(--line)]/30 flex flex-col md:flex-row md:items-end justify-between gap-6">
                                <div>
                                    <h2 className="text-3xl font-serif text-[var(--foreground)]">System Specifications</h2>
                                    <p className="text-[10px] mt-3 text-[var(--foreground)]/50 uppercase tracking-[0.3em] font-black">Performance Grade • ISO 10545 Certified</p>
                                </div>
                                <div className="px-4 py-2 bg-[var(--line)]/20 rounded-full text-[9px] font-black text-[var(--foreground)]/40 tracking-[0.2em] uppercase border border-[var(--line)]/10">
                                    REF CODE: {product.slug.toUpperCase().slice(0, 8)}
                                </div>
                            </div>

                            {/* The Grid */}
                            <div className="p-8 md:p-14">
                                <div className="grid md:grid-cols-2 gap-x-16 gap-y-12">
                                    {generateLuxurySpecs(product, selectedVariant).map((spec, i) => (
                                        <div key={i} className="flex flex-col border-b border-[var(--line)]/20 pb-6 last:border-0 hover:bg-[var(--line)]/10 transition-all duration-500 rounded-2xl px-4 -mx-4 group/spec">
                                            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[var(--foreground)]/70 block mb-2">
                                                {spec.label}
                                            </span>
                                            <div>
                                                <span className="block text-xl font-bold leading-none tracking-tight uppercase mb-2 text-[var(--foreground)] break-words">
                                                    {spec.value}
                                                </span>
                                                <p className="text-xs leading-relaxed text-[var(--foreground)]/70 font-medium">
                                                    {spec.detail}
                                                </p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* 2.5. Architect's Toolkit (Resources) */}
                    {((product.resources?.technicalSheets?.length ?? 0) > 0 || (product.resources?.bimModels?.length ?? 0) > 0 || !!product.texturePackage?.downloadFile) && (
                        <div className="group">
                            <div className="flex items-center gap-4 mb-4">
                            </div>
                            <div className="bg-[var(--sand)] border border-[var(--line)] rounded-3xl p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
                                <div>
                                    <h3 className="text-2xl font-serif text-[var(--foreground)] mb-2">Architect&apos;s Toolkit</h3>
                                    <p className="text-[var(--foreground)]/80 text-sm max-w-md font-light">Download high-res textures, BIM objects, and technical specifications for your project documentation.</p>
                                </div>
                                <div className="flex flex-wrap gap-3">
                                    {product.resources?.technicalSheets?.map((sheet: ResourceFileRef, i: number) => (
                                        <a key={i} href={`${sheet.fileUrl}?dl=`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-4 py-3 bg-[var(--background)] hover:bg-[var(--line)] border border-[var(--line)] rounded-xl transition-all">
                                            <svg className="w-5 h-5 text-[var(--terracotta)]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
                                            <div className="text-left">
                                                <span className="block text-xs font-bold text-[var(--foreground)] uppercase tracking-wider">Spec Sheet</span>
                                                <span className="block text-[9px] text-[var(--foreground)]/70">PDF</span>
                                            </div>
                                        </a>
                                    ))}
                                    {product.resources?.bimModels?.map((model: ResourceFileRef, i: number) => (
                                        <a key={i} href={`${model.fileUrl}?dl=`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-4 py-3 bg-[var(--background)] hover:bg-[var(--line)] border border-[var(--line)] rounded-xl transition-all">
                                            <svg className="w-5 h-5 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>
                                            <div className="text-left">
                                                <span className="block text-xs font-bold text-[var(--foreground)] uppercase tracking-wider">Revit / BIM</span>
                                                <span className="block text-[9px] text-[var(--foreground)]/70">RFA / IFC</span>
                                            </div>
                                        </a>
                                    ))}
                                    {product.texturePackage?.downloadFile && (
                                        <a href={`${product.texturePackage.downloadFile}?dl=`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-4 py-3 bg-[var(--background)] hover:bg-[var(--line)] border border-[var(--line)] rounded-xl transition-all">
                                            <svg className="w-5 h-5 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                                            <div className="text-left">
                                                <span className="block text-xs font-bold text-[var(--foreground)] uppercase tracking-wider">4K Texture</span>
                                                <span className="block text-[9px] text-[var(--foreground)]/70">JPG / MAPS</span>
                                            </div>
                                        </a>
                                    )}
                                </div>
                            </div>
                        </div>
                    )}

                    {/* 3. Frequently Asked Questions (LLM Optimization) */}
                    <div className="group">
                        <div className="flex items-center gap-4 mb-8">
                            <span className="text-[var(--terracotta)] text-3xl font-serif">03</span>
                            <div className="h-px w-16 bg-[var(--line)]" />
                            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[var(--foreground)]/70">Expert Inputs</span>
                        </div>

                        <div className="grid md:grid-cols-2 gap-8">
                            {/* FAQ Column */}
                            <div className="space-y-4">
                                <h3 className="text-2xl font-serif text-[var(--foreground)] mb-6">Common Questions</h3>
                                {(faqs && faqs.length > 0 ? faqs : (product.faq && product.faq.length > 0 ? product.faq : [
                                    {
                                        question: `Is ${product.title} suitable for exterior facades?`,
                                        answer: product.range === 'hybrid'
                                            ? `${product.title} is an engineered stone cladding system rated for UV stability, 500-hour coastal salt spray, and Indian monsoon durability.`
                                            : `${product.title} is high-fired terracotta, engineered to withstand extreme weather, UV radiation, and heavy rain, making it ideal for Indian facades.`
                                    },
                                    {
                                        question: `What is the thickness and size of ${product.title}?`,
                                        answer: `This ${selectedVariant?.name || 'collection'} features a standard thickness of ${selectedVariant?.variantSpecs?.thickness || product.specs?.thickness || 'approx. 15-25mm'}${(selectedVariant?.variantSpecs?.dimensions || product.specs?.size) ? ` and dimensions of ${selectedVariant?.variantSpecs?.dimensions || product.specs?.size}` : ''}, calibrated for fast installation and minimal structural load.`
                                    },
                                    {
                                        question: "How can I order a sample?",
                                        answer: "Add samples directly to your tray from this page for pan-India courier dispatch within 24-48 hours."
                                    }
                                ])).map((faq, i) => (
                                    <details key={i} open={i === 0} className="group/faq bg-[var(--background)] border border-[var(--line)] rounded-xl overflow-hidden open:bg-[var(--line)]/20 transition-all duration-300">
                                        <summary className="p-4 cursor-pointer font-medium text-[var(--foreground)] flex justify-between items-center select-none marker:content-none hover:bg-[var(--line)]/10 transition-colors">
                                            <span className="pr-8">{faq.question}</span>
                                            <span className="text-[var(--terracotta)] text-xl group-open/faq:rotate-45 transition-transform shrink-0">+</span>
                                        </summary>
                                        <div className="faq-answer px-4 pb-4 text-[var(--foreground)]/70 text-sm leading-relaxed border-t border-[var(--line)]/10 pt-4">
                                            {faq.answer}
                                        </div>
                                    </details>
                                ))}
                            </div>

                            {/* Technical Cheat Sheet (Table for AI Parsing) */}
                            <div>
                                <h3 className="text-2xl font-serif text-[var(--foreground)] mb-6">Data Sheet</h3>
                                <div className="border border-[var(--line)] rounded-2xl overflow-hidden">
                                    <table className="w-full text-left text-sm">
                                        <tbody className="divide-y divide-[var(--line)]">
                                            {[
                                                ...((selectedVariant?.variantSpecs?.dimensions || product.specs?.size)
                                                    ? [["Dimensions", selectedVariant?.variantSpecs?.dimensions || product.specs?.size]]
                                                    : []),
                                                ["Material", product.range === 'hybrid' ? "Engineered Composite" : "Natural Terracotta Clay"],
                                                [product.range === 'hybrid' ? "Curing Temp" : "Firing Temp", product.range === 'hybrid' ? "Ambient / Forced" : "> 1000°C"],
                                                ["Water Absorption", product.range === 'hybrid' ? "< 1%" : "< 12%"],
                                                ["Efflorescence", "Nil"],
                                                ["Weight Advantage", product.range === 'hybrid' ? "60% Lighter" : "High Thermal Mass"],
                                                ["Origin", "Made in India"],
                                                ["Application", "Interior & Exterior"]
                                            ].map(([k, v], i) => (
                                                <tr key={i} className="hover:bg-[var(--line)]/20">
                                                    <th className="py-3 px-4 text-[var(--foreground)]/70 font-medium uppercase tracking-wider text-[10px] w-1/2">{k}</th>
                                                    <td className="py-3 px-4 text-[var(--foreground)] font-mono">{v}</td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </section >

            {/* --- CURATED PALETTE (Related) --- */}
            {
                relatedProducts && relatedProducts.length > 0 && (
                    <section className="py-20 md:py-32 border-t border-[var(--line)] relative bg-[var(--background)]">
                        <div className="max-w-[1800px] mx-auto px-4 md:px-6 relative z-10">
                            <div className="mb-12">
                                <h2 className="text-3xl font-serif text-[var(--foreground)]">Curated Palette</h2>
                            </div>
                            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
                                {relatedProducts.slice(0, 4).map((bgProduct) => (
                                    <CuratedProductCard key={bgProduct.slug} product={bgProduct} />
                                ))}
                            </div>
                        </div>
                    </section>
                )
            }

            {/* Related Articles Section */}

            {product.relatedProjects && product.relatedProjects.length > 0 && (
                <div className="max-w-[1400px] mx-auto px-4 md:px-8 mb-16">
                    <ProductShowcase
                        projects={product.relatedProjects}
                        title={`Case Studies featuring ${product.title}`}
                        description={`Explore how leading architects integrated ${product.title} into their designs.`}
                    />
                </div>
            )}

            <RelatedArticles posts={journalPosts} />

            <QuoteModal isOpen={isQuoteModalOpen} onClose={() => setIsQuoteModalOpen(false)} productName={product.title} variantName={selectedVariant?.name} />

            {/* --- UNIFIED STICKY DOCK (Mobile & Desktop) --- */}
            <div className="fixed bottom-0 left-0 right-0 z-50 bg-[var(--background)]/90 backdrop-blur-xl border-t border-[var(--line)] shadow-[0_-10px_40px_rgba(0,0,0,0.1)] pb-[env(safe-area-inset-bottom)]">
                <div className="max-w-[1800px] mx-auto w-full px-4 md:px-8 py-2 md:py-4 flex flex-col md:flex-row items-center justify-between gap-2 md:gap-4">

                    {/* Price Display - Responsive */}
                    <div className="flex md:flex-col items-center md:items-start justify-between md:justify-center w-full md:w-auto px-1 md:px-0">
                        <div className="flex items-baseline gap-1.5">
                            <span className="text-lg md:text-2xl font-serif text-[var(--foreground)]">
                                {(() => {
                                    const raw = product.priceRange?.split('/')[0] || 'Inquire';
                                    const cleaned = raw.replace(/₹|rs\.?|inr|\s/gi, '').trim();
                                    if (cleaned && /^\d+/.test(cleaned)) {
                                        return `₹${cleaned.replace('-', ' - ')}`;
                                    }
                                    return raw;
                                })()}
                            </span>
                            {product.priceRange && <span className="text-[9px] md:text-xs text-[var(--foreground)]/70 font-light lowercase">/ {priceUnit(product.priceRange)}</span>}
                        </div>
                        <span className="text-[7px] md:text-[9px] text-[var(--foreground)]/70 font-bold tracking-widest uppercase md:mt-0.5">*Quantity based pricing</span>
                    </div>

                    {/* Buttons Container */}
                    <div className="flex w-full md:w-auto gap-2 items-center h-11 md:h-14">
                        {/* Quick WhatsApp Support / Brand Icon */}
                        <a
                            href={`https://wa.me/918080081951?text=Hi, I am looking at ${product.title}. Can you help me with a technical query?`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-11 md:w-14 h-full flex items-center justify-center bg-[var(--line)]/50 hover:bg-[var(--line)] border border-[var(--line)] rounded-xl text-[#25D366] active:scale-95 transition-all shadow-sm shrink-0"
                            title="Chat with an Expert"
                        >
                            <svg className="w-5 h-5 md:w-6 md:h-6 fill-current" viewBox="0 0 24 24">
                                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                            </svg>
                        </a>

                        {!isSampleDisabled && (
                            <button
                                ref={(el) => {
                                    if (el) (window as WindowWithAnalytics)._sampleBtnRef = el;
                                }}
                                onClick={(e) => {
                                    if (isInBox(selectedVariant ? `${product.slug}-${selectedVariant.name}` : product.slug)) {
                                        setBoxOpen(true);
                                        return;
                                    }

                                    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
                                    const startX = rect.left + rect.width / 2;
                                    const startY = rect.top + rect.height / 2;

                                    setFlyingImage({
                                        src: activeImage,
                                        x: startX,
                                        y: startY
                                    });

                                    setTimeout(() => {
                                        const itemToAdd = {
                                            id: selectedVariant ? `${product.slug}-${selectedVariant.name}` : product.slug,
                                            name: selectedVariant ? `${product.title} - ${selectedVariant.name}` : product.title,
                                            color: '#b45a3c',
                                            texture: activeImage
                                        };
                                        addToBox(itemToAdd);
                                        setBoxOpen(true);
                                        setFlyingImage(null);
                                    }, 800);
                                }}
                                className={`flex-1 md:w-48 py-2 md:py-4 border rounded-xl font-bold uppercase tracking-[0.1em] text-[9px] md:text-[10px] active:scale-95 transition-all flex flex-col md:flex-row items-center justify-center gap-0.5 md:gap-2 leading-tight
                                    ${isInBox(selectedVariant ? `${product.slug}-${selectedVariant.name}` : product.slug)
                                        ? 'bg-[var(--terracotta)]/5 border-[var(--terracotta)] text-[var(--terracotta)]'
                                        : 'bg-[var(--background)] border-[var(--line)] hover:border-[var(--terracotta)]/40 text-[var(--foreground)]'
                                    }`}
                            >
                                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    {isInBox(selectedVariant ? `${product.slug}-${selectedVariant.name}` : product.slug)
                                        ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                        : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                                    }
                                </svg>
                                <span className="text-center">{isInBox(selectedVariant ? `${product.slug}-${selectedVariant.name}` : product.slug) ? 'In Tray' : 'Order Sample'}</span>
                            </button>
                        )}

                        <button
                            onClick={() => setIsQuoteModalOpen(true)}
                            className="flex-[1.8] md:w-56 py-2 md:py-4 bg-[var(--terracotta)] hover:bg-[#a85638] text-white rounded-xl text-center font-bold uppercase tracking-[0.1em] text-[9px] md:text-[10px] active:scale-95 transition-all shadow-lg shadow-orange-900/10 leading-tight"
                        >
                            Get Professional Quote
                        </button>
                    </div>
                </div>
            </div>


            {/* --- Flying Image Animation --- */}
            <AnimatePresence>
                {flyingImage && (
                    <motion.div
                        initial={{
                            position: 'fixed',
                            top: flyingImage.y,
                            left: flyingImage.x,
                            width: 60,
                            height: 60,
                            opacity: 1,
                            zIndex: 100,
                            scale: 1,
                            borderRadius: '50%'
                        }}
                        animate={{
                            top: [flyingImage.y, window.innerHeight - 80],
                            left: [flyingImage.x, window.innerWidth - 80],
                            scale: [1, 0.5, 0.2],
                            opacity: [1, 1, 0]
                        }}
                        transition={{
                            duration: 0.8,
                            ease: [0.16, 1, 0.3, 1], // Cubic bezier for premium feel
                            times: [0, 1]
                        }}
                        style={{ pointerEvents: 'none' }}
                    >
                        <div className="w-full h-full relative rounded-full overflow-hidden border-2 border-[var(--terracotta)] shadow-[0_0_20px_rgba(180,90,60,0.5)]">
                            <Image
                                src={flyingImage.src}
                                alt="Flying Sample"
                                fill
                                className="object-cover"
                            />
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

        </main >
    );
}
