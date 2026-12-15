'use client';

import React from 'react';
import { createPortal } from 'react-dom';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { useMaterialRange } from '@/context/MaterialRangeContext';

const CLAY_CATEGORIES = [
    {
        title: 'Flexible Brick Tiles',
        subtitle: 'Ultra-Thin Cladding',
        href: '/flexible-brick-tiles',
        color: 'from-[#b45a3c] to-[#96472d]',
        image: '/images/menu-flexible.jpg'
    },
    {
        title: 'Terracotta Panels',
        subtitle: 'Rainscreen Facades',
        href: '/terracotta-panels',
        color: 'from-[#8c7b70] to-[#5d554f]',
        image: '/images/menu-cladding.jpg'
    },
    {
        title: 'Exposed Bricks',
        subtitle: 'Authentic Masonry',
        href: '/exposed-brick',
        color: 'from-[#d6cbb8] to-[#bfae96]',
        image: '/images/menu-exposed.jpg'
    },
    {
        title: 'Handmade Cladding',
        subtitle: 'Artisanal Brick Tiles',
        href: '/handmade-brick-tiles',
        color: 'from-[#EBE5E0] to-[#d6cbb8]',
        image: '/images/menu-handmade.jpg'
    },
    {
        title: 'Terracotta Jaali',
        subtitle: 'Breathable Screens',
        href: '/terracotta-jali',
        color: 'from-[#2A1E16] to-[#1a1512]',
        image: '/images/menu-jaali.jpg'
    }
];

const HYBRID_CATEGORIES = [
    {
        title: 'Cultured Stone Cladding',
        subtitle: 'Eco-Engineered Stone',
        href: '/products/cultured-stone?range=hybrid',
        color: 'from-[#8c7b70] to-[#5d554f]',
        image: '/images/products/hybrid/cultured_stone.png'
    },
    {
        title: 'Flexible Brick Tile',
        subtitle: 'Ultra-Thin Hybrid',
        href: '/products/flexible-brick-tiles?range=hybrid',
        color: 'from-[#b45a3c] to-[#96472d]',
        image: '/images/megamenu/menu_flexible_brick_1775251589486.webp'
    },
    {
        title: 'Concrete Brick Tile',
        subtitle: 'Industrial Tectonic',
        href: '/products/concrete-brick-tile?range=hybrid',
        color: 'from-[#6b7280] to-[#374151]',
        image: '/images/products/hybrid/earthcast.webp'
    },
    {
        title: 'Flexible Sheet',
        subtitle: 'Rollable Surface',
        href: '/products/flexible-sheet?range=hybrid',
        color: 'from-[#374151] to-[#111827]',
        image: '/images/products/hybrid/flexible-sheet.webp'
    },
    {
        title: 'RopeWeave Cladding',
        subtitle: 'Woven Architecture',
        href: '/products/rope-weave?range=hybrid',
        color: 'from-[#9ca3af] to-[#4b5563]',
        image: '/images/products/hybrid/rope-knit.webp'
    }
];

interface MobileNavLink {
    href: string;
    label: string;
    hasDropdown?: boolean;
    isSpecial?: boolean;
}

interface MobileMenuProps {
    isOpen: boolean;
    onClose: () => void;
    pathname: string;
    searchParams?: unknown;
    navLinks: MobileNavLink[];
    boxLength: number;
    setBoxOpen: (open: boolean) => void;
}

export default function MobileMenu({
    onClose,
    pathname,
    navLinks,
    boxLength,
    setBoxOpen
}: MobileMenuProps) {
    const { range, setRange } = useMaterialRange();
    const categories = range === 'clay' ? CLAY_CATEGORIES : HYBRID_CATEGORIES;

    // Use portal to render outside the fixed <header> — fixes iOS scroll inside fixed parent
    if (typeof document === 'undefined') return null;

    return createPortal(
        <>
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={onClose}
                className="fixed inset-0 bg-black/40 backdrop-blur-sm md:hidden z-[9998]"
            />
            <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: 0 }}
                exit={{ x: '-100%' }}
                transition={{ type: 'spring', damping: 30, stiffness: 300 }}
                className="fixed left-0 top-0 bottom-0 w-[85%] max-w-[320px] bg-[var(--background)] shadow-2xl md:hidden z-[9999] overflow-y-auto overscroll-contain border-r border-[var(--line)]"
                style={{ WebkitOverflowScrolling: 'touch' }}
                data-lenis-prevent
            >
                <div className="p-5 sm:p-6 pb-24 flex flex-col gap-6 min-h-full">
                    {/* Header in Menu */}
                    <div className="flex items-center justify-between gap-2 mb-2">
                        <Link href={range === 'hybrid' ? '/?range=hybrid' : '/'} onClick={onClose} className="shrink-0">
                            <Image
                                src={range === 'hybrid' ? "/urbanclay-hybrid-logo.png" : "/urbanclay-logo.png"}
                                alt="UrbanClay"
                                width={120}
                                height={32}
                                className="h-7 sm:h-8 w-auto"
                                style={range === 'hybrid' ? { width: 'auto', filter: 'brightness(0) saturate(0) opacity(0.83)' } : { width: 'auto' }}
                            />
                        </Link>

                        {/* Mobile Range Toggle — clean architectural pill */}
                        <div className="flex bg-[#F0F0EE] p-[3px] rounded-full border border-[#E0DDD8] relative overflow-hidden h-9 sm:h-10 shadow-inner shrink-0">
                            {/* Sliding Active Pill */}
                            <motion.div
                                className="absolute top-[3px] bottom-[3px] rounded-full z-0"
                                initial={false}
                                animate={{
                                    left: range === 'clay' ? '3px' : 'calc(50% + 1.5px)',
                                    width: 'calc(50% - 4.5px)',
                                    backgroundColor: range === 'clay' ? '#b45a3c' : '#2b2b2b'
                                }}
                                transition={{
                                    type: "spring",
                                    stiffness: 400,
                                    damping: 30
                                }}
                            />

                            <button
                                onClick={() => setRange('clay')}
                                className={`flex-1 px-2 sm:px-2.5 py-1 !text-[7.5px] sm:!text-[8.5px] !leading-none font-black uppercase tracking-[0.05em] rounded-full transition-colors duration-300 relative z-10 whitespace-nowrap !min-h-0 flex items-center justify-center ${range === 'clay' ? 'text-white' : 'text-[#6B6B6B]'}`}
                            >
                                Clay Series
                            </button>
                            <button
                                onClick={() => setRange('hybrid')}
                                className={`flex-1 px-2 sm:px-2.5 py-1 !text-[7.5px] sm:!text-[8.5px] !leading-none font-black uppercase tracking-[0.05em] rounded-full transition-colors duration-300 relative z-10 whitespace-nowrap !min-h-0 flex items-center justify-center ${range === 'hybrid' ? 'text-white' : 'text-[#6B6B6B]'}`}
                            >
                                Stone Series
                            </button>
                        </div>
                    </div>

                    <nav className="flex flex-col gap-2">
                        <div className="py-2">
                            <h4 className="text-[11px] font-bold uppercase tracking-[0.2em] text-gray-400 mb-6 flex items-center gap-2">
                                <span className="w-4 h-px bg-gray-200" />
                                Products
                            </h4>
                            <div className="pl-2 flex flex-col gap-1 border-l border-gray-100">
                                {categories.map((cat, idx) => {
                                    const isActive = pathname === cat.href;
                                    const rangeAwareHref = range === 'hybrid'
                                        ? `${cat.href}${cat.href.includes('?') ? '&' : '?'}range=hybrid`
                                        : cat.href;
                                    return (
                                        <Link
                                            key={idx}
                                            href={rangeAwareHref}
                                            onClick={onClose}
                                            className={`py-3.5 flex flex-col group active:bg-gray-50 transition-colors rounded-lg px-2 -mx-2 mb-1 ${isActive ? 'bg-gray-50' : ''}`}
                                        >
                                            <span className={`text-[13px] font-bold uppercase tracking-wider transition-colors leading-none mb-1.5 ${isActive ? (range === 'clay' ? 'text-[var(--terracotta)]' : 'text-[#4A6B82]') : 'text-[var(--ink)]'}`}>
                                                {cat.title}
                                            </span>
                                            <span className="text-[11px] uppercase tracking-[0.1em] text-gray-500 font-medium leading-none">{cat.subtitle}</span>
                                        </Link>
                                    );
                                })}
                                <Link
                                    href={range === 'hybrid' ? '/products?range=hybrid' : '/products'}
                                    onClick={onClose}
                                    className="mt-4 py-4 text-[11px] font-black uppercase tracking-[0.2em] text-[var(--terracotta)] flex items-center gap-2 group border-t border-gray-50"
                                >
                                    View All Products
                                    <span className="group-hover:translate-x-1 transition-transform">→</span>
                                </Link>
                            </div>
                        </div>

                        <div className="h-px bg-gray-100 my-2" />

                        {navLinks.filter(l => l.label !== 'Products').map((link) => {
                            const isActive = pathname === link.href || (link.href !== '/' && pathname.startsWith(link.href));
                            const rangeAwareHref = range === 'hybrid'
                                ? `${link.href}${link.href.includes('?') ? '&' : '?'}range=hybrid`
                                : link.href;
                            return (
                                <Link
                                    key={link.href}
                                    href={rangeAwareHref}
                                    onClick={onClose}
                                    className={`min-h-[52px] py-4 text-lg font-serif font-medium flex justify-between items-center border-b border-gray-50 last:border-0 active:bg-gray-50 transition-colors rounded-lg px-2 -mx-2 ${isActive ? 'text-[var(--terracotta)] font-bold bg-gray-50' : 'text-[var(--ink)]'}`}
                                >
                                    {link.label}
                                    <svg className={`w-4 h-4 ${isActive ? 'text-[var(--terracotta)]' : 'text-gray-600'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                                </Link>
                            );
                        })}
                    </nav>

                    <div className="mt-auto pt-8 space-y-4">
                        <button
                            onClick={() => {
                                setBoxOpen(true);
                                onClose();
                            }}
                            className="w-full min-h-[52px] py-4 bg-[var(--terracotta)] text-white font-bold rounded-xl uppercase tracking-wider text-sm shadow-lg shadow-orange-900/10 flex items-center justify-center gap-2 active:scale-95 transition-transform"
                            aria-label={boxLength > 0 ? `Get samples, ${boxLength} items in tray` : "Get samples"}
                        >
                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" /></svg>
                            Get Samples {boxLength > 0 && <span className="bg-white text-[var(--terracotta)] w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold">{boxLength}</span>}
                        </button>
                        <div className="text-center pt-2">
                            <p className="text-xs text-gray-600 mb-2">Need help?</p>
                            <a href="tel:+918080081951" className="text-base font-medium text-[var(--ink)] block min-h-[44px] flex items-center justify-center hover:text-[var(--terracotta)] transition-colors">+91 80800 81951</a>
                        </div>
                    </div>
                </div>
            </motion.div>
        </>,
        document.body
    );
}
