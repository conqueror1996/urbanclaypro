'use client';

import React, { useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, useScroll, useTransform } from 'framer-motion';

interface InspirationItem {
    id: string;
    title: string;
    category: string;
    image: string;
    productName: string;
    productSlug: string;
    priceTag: string;
    size?: 'large' | 'medium' | 'small';
}

const CLAY_INSPIRATIONS: InspirationItem[] = [
    {
        id: 'villa-facade',
        title: 'Modern Villa Facade',
        category: 'Exterior',
        image: '/images/inspiration/villa-facade.jpg',
        productName: 'Terracotta Panels',
        productSlug: 'terracotta-panels',
        priceTag: 'From ₹85/sqft',
        size: 'large',
    },
    {
        id: 'living-room',
        title: 'Living Room Accent Wall',
        category: 'Interior',
        image: '/images/inspiration/living-room-brick.jpg',
        productName: 'Exposed Brick Tiles',
        productSlug: 'exposed-brick',
        priceTag: 'From ₹45/sqft',
        size: 'medium',
    },
    {
        id: 'restaurant',
        title: 'Restaurant Feature Wall',
        category: 'Commercial',
        image: '/images/inspiration/restaurant-brick.jpg',
        productName: 'Wirecut Brick Tiles',
        productSlug: 'exposed-brick',
        priceTag: 'From ₹40/sqft',
        size: 'medium',
    },
    {
        id: 'office-lobby',
        title: 'Corporate Office Lobby',
        category: 'Commercial',
        image: '/images/inspiration/office-lobby.jpg',
        productName: 'Flexible Brick Tiles',
        productSlug: 'flexible-brick-tiles',
        priceTag: 'From ₹65/sqft',
        size: 'medium',
    },
    {
        id: 'courtyard',
        title: 'Courtyard Privacy Screen',
        category: 'Landscape',
        image: '/images/inspiration/courtyard-jali.jpg',
        productName: 'Terracotta Jali',
        productSlug: 'terracotta-jali',
        priceTag: 'From ₹120/piece',
        size: 'large',
    },
    {
        id: 'bathroom',
        title: 'Spa Bathroom Floor',
        category: 'Interior',
        image: '/images/inspiration/bathroom-rustic.jpg',
        productName: 'Handmade Brick Tiles',
        productSlug: 'handmade-brick-tiles',
        priceTag: 'From ₹55/sqft',
        size: 'medium',
    },
    {
        id: 'hotel-wall',
        title: 'Hotel Reception Wall',
        category: 'Commercial',
        image: '/images/inspiration/hotel-stone-wall.jpg',
        productName: 'Cultured Stone',
        productSlug: 'products',
        priceTag: 'From ₹110/sqft',
        size: 'medium',
    },
    {
        id: 'penthouse',
        title: 'Penthouse Terrace',
        category: 'Exterior',
        image: '/images/inspiration/penthouse-terrace.jpg',
        productName: 'Brick Cladding',
        productSlug: 'exposed-brick',
        priceTag: 'From ₹45/sqft',
        size: 'medium',
    },
];

const HYBRID_INSPIRATIONS: InspirationItem[] = [
    {
        id: 'modern-hotel',
        title: 'Boutique Hotel Lobby',
        category: 'Commercial',
        image: '/images/inspiration/modern-hotel-stone.jpg',
        productName: 'Cultured Stone',
        productSlug: 'products',
        priceTag: 'From ₹110/sqft',
        size: 'large',
    },
    {
        id: 'modern-living',
        title: 'Penthouse Living Room',
        category: 'Interior',
        image: '/images/inspiration/modern-living-stone.jpg',
        productName: 'Flexible Stone Sheet',
        productSlug: 'products',
        priceTag: 'From ₹95/sqft',
        size: 'large',
    },
    {
        id: 'modern-terrace',
        title: 'Rooftop Terrace Lounge',
        category: 'Exterior',
        image: '/images/inspiration/modern-terrace-stone.jpg',
        productName: 'Stone Panels',
        productSlug: 'products',
        priceTag: 'From ₹95/sqft',
        size: 'medium',
    },
    {
        id: 'modern-office',
        title: 'Corporate Office Lobby',
        category: 'Commercial',
        image: '/images/inspiration/office-lobby.jpg',
        productName: 'EarthCast Brick',
        productSlug: 'products',
        priceTag: 'From ₹85/sqft',
        size: 'medium',
    },
    {
        id: 'modern-bathroom',
        title: 'Luxury Spa Bathroom',
        category: 'Interior',
        image: '/images/inspiration/bathroom-rustic.jpg',
        productName: 'Stone Floor Tiles',
        productSlug: 'products',
        priceTag: 'From ₹75/sqft',
        size: 'medium',
    },
    {
        id: 'modern-penthouse',
        title: 'Sky Deck with Stone Cladding',
        category: 'Exterior',
        image: '/images/inspiration/penthouse-terrace.jpg',
        productName: 'EarthCast Brick',
        productSlug: 'products',
        priceTag: 'From ₹85/sqft',
        size: 'medium',
    },
];

function InspirationCard({ item, index }: { item: InspirationItem; index: number }) {
    const [isHovered, setIsHovered] = useState(false);
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ['start end', 'end start'],
    });
    const imgY = useTransform(scrollYProgress, [0, 1], ['0%', '8%']);

    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6, delay: index * 0.08 }}
            className="group relative cursor-pointer"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            <Link href={`/products/${item.productSlug}`} className="block h-full">
                <div className="relative overflow-hidden rounded-2xl md:rounded-3xl bg-[var(--ink)]/5 h-full">
                    {/* Image with parallax */}
                    <div className="relative aspect-[4/5] md:aspect-auto md:h-full min-h-[280px] overflow-hidden">
                        <motion.div style={{ y: imgY }} className="absolute inset-[-10%]">
                            <Image
                                src={item.image}
                                alt={item.title}
                                fill
                                className="object-cover transition-transform duration-700 group-hover:scale-105"
                                sizes="(max-width: 768px) 75vw, (max-width: 1200px) 33vw, 25vw"
                            />
                        </motion.div>
                    </div>

                    {/* Gradient overlay — always visible on mobile, hover on desktop */}
                    <div className={`absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent transition-opacity duration-500 ${isHovered ? 'opacity-100' : 'md:opacity-0 opacity-100'}`} />

                    {/* Category pill — top left */}
                    <div className="absolute top-3 left-3 md:top-4 md:left-4">
                        <span className="bg-white/90 backdrop-blur-sm text-[var(--ink)] text-[10px] md:text-xs font-bold uppercase tracking-wider px-2.5 py-1 md:px-3 md:py-1.5 rounded-full">
                            {item.category}
                        </span>
                    </div>

                    {/* Content overlay — bottom */}
                    <div className={`absolute bottom-0 left-0 right-0 p-4 md:p-5 transition-all duration-500 ${isHovered ? 'translate-y-0 opacity-100' : 'md:translate-y-4 md:opacity-0 translate-y-0 opacity-100'}`}>
                        <h3 className="text-white font-serif text-base md:text-lg leading-tight mb-1">
                            {item.title}
                        </h3>
                        <div className="flex items-center justify-between gap-2">
                            <span className="text-white/70 text-xs md:text-sm">
                                {item.productName}
                            </span>
                            <span className="text-white font-bold text-xs md:text-sm bg-white/15 backdrop-blur-sm px-2 py-0.5 rounded-full whitespace-nowrap">
                                {item.priceTag}
                            </span>
                        </div>
                    </div>
                </div>
            </Link>
        </motion.div>
    );
}

interface InspirationWallProps {
    range?: 'clay' | 'hybrid';
}

export default function InspirationWall({ range = 'clay' }: InspirationWallProps) {
    const items = range === 'hybrid' ? HYBRID_INSPIRATIONS : CLAY_INSPIRATIONS;
    const scrollRef = useRef<HTMLDivElement>(null);
    const [activeFilter, setActiveFilter] = useState('All');

    const categories = ['All', ...Array.from(new Set(items.map(i => i.category)))];
    const filtered = activeFilter === 'All' ? items : items.filter(i => i.category === activeFilter);

    return (
        <section className="py-16 md:py-24 bg-[var(--sand)]">
            <div className="max-w-7xl mx-auto px-4 md:px-8">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-8 md:mb-12 gap-4">
                    <div>
                        <motion.span
                            initial={{ opacity: 0, y: 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-[var(--terracotta)] text-xs font-bold uppercase tracking-[0.2em] block mb-3"
                        >
                            Design Ideas
                        </motion.span>
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="font-serif text-3xl md:text-4xl lg:text-5xl text-[var(--ink)] leading-tight"
                        >
                            See it in your space
                        </motion.h2>
                        <motion.p
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                            className="text-gray-500 mt-2 text-sm md:text-base max-w-md"
                        >
                            How architects and designers use our materials in real projects.
                        </motion.p>
                    </div>

                    {/* Filter pills — desktop */}
                    <div className="hidden md:flex gap-2">
                        {categories.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setActiveFilter(cat)}
                                className={`px-4 py-2 rounded-full text-sm font-bold transition-all ${
                                    activeFilter === cat
                                        ? 'bg-[var(--ink)] text-white'
                                        : 'bg-white text-gray-500 hover:bg-gray-100 border border-gray-200'
                                }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Filter pills — mobile horizontal scroll */}
                <div className="flex md:hidden gap-2 mb-6 overflow-x-auto pb-2 scrollbar-hide -mx-4 px-4">
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            onClick={() => setActiveFilter(cat)}
                            className={`px-4 py-2 rounded-full text-xs font-bold transition-all whitespace-nowrap shrink-0 ${
                                activeFilter === cat
                                    ? 'bg-[var(--ink)] text-white'
                                    : 'bg-white text-gray-500 border border-gray-200'
                            }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                {/* Mobile: Horizontal scroll */}
                <div
                    ref={scrollRef}
                    className="md:hidden flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 -mx-4 px-4 scrollbar-hide"
                >
                    {filtered.map((item, i) => (
                        <div
                            key={item.id}
                            className="snap-center shrink-0 w-[72vw] sm:w-[55vw]"
                        >
                            <InspirationCard item={item} index={i} />
                        </div>
                    ))}
                </div>

                {/* Desktop: Masonry grid */}
                <div className="hidden md:grid md:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-5 auto-rows-[280px] lg:auto-rows-[320px]">
                    {filtered.map((item, i) => (
                        <div
                            key={item.id}
                            className={
                                item.size === 'large'
                                    ? 'md:col-span-2 md:row-span-2'
                                    : 'md:col-span-1 md:row-span-1'
                            }
                        >
                            <InspirationCard item={item} index={i} />
                        </div>
                    ))}
                </div>

                {/* CTA */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mt-10 md:mt-14"
                >
                    <Link
                        href="/products"
                        className="inline-flex items-center gap-2 bg-[var(--ink)] text-white px-8 py-4 rounded-full font-bold text-sm uppercase tracking-wider hover:bg-[var(--terracotta)] transition-colors shadow-lg"
                    >
                        Browse All Products
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                    </Link>
                </motion.div>
            </div>
        </section>
    );
}
