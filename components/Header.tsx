'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname, useSearchParams } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { useSampleBox } from '@/context/SampleContext'; // Use context to show badge
import { useMaterialRange } from '@/context/MaterialRangeContext';
import MegaMenu from './header/MegaMenu';
import MobileMenu from './header/MobileMenu';

// --- NAVIGATION CONFIGURATION ---


type NavLink = {
    href: string;
    label: string;
    hasDropdown?: boolean;
    isSpecial?: boolean;
};

const CLAY_NAV_LINKS: NavLink[] = [
    { href: '/products', label: 'Products', hasDropdown: true },
    { href: '/projects', label: 'Projects' },
    { href: '/guide', label: 'Selection Guide' },
    { href: '/architects', label: 'For Architects' },
    { href: '/contact', label: 'Contact' }
];

const HYBRID_NAV_LINKS: NavLink[] = [
    { href: '/products', label: 'Collection', hasDropdown: true },
    { href: '/projects', label: 'Cases' },
    { href: '/guide', label: 'Hybrid Guide' },
    { href: '/architects', label: 'Systems' },
    { href: '/contact', label: 'Contact' }
];



export default function Header({ hideAnnouncement = false, range: propRange }: { hideAnnouncement?: boolean, range?: 'clay' | 'hybrid' }) {
    const pathname = usePathname();
    const searchParams = useSearchParams();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
    const { box, setBoxOpen } = useSampleBox();
    const { range: contextRange, setRange } = useMaterialRange();
    const [isMounted, setIsMounted] = useState(false);
    
    // Range from context is the primary reactive source
    const range = contextRange || 'clay';
    const navLinks = range === 'clay' ? CLAY_NAV_LINKS : HYBRID_NAV_LINKS;
    
    const closeTimeoutRef = React.useRef<NodeJS.Timeout | null>(null);

    const handleMouseEnter = (dropdown: string) => {
        if (closeTimeoutRef.current) {
            clearTimeout(closeTimeoutRef.current);
            closeTimeoutRef.current = null;
        }
        setActiveDropdown(dropdown);
    };

    const handleMouseLeave = () => {
        closeTimeoutRef.current = setTimeout(() => {
            setActiveDropdown(null);
        }, 150);
    };

    useEffect(() => {
        setIsMounted(true);
        const handleScroll = () => setIsScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Lock body scroll when mobile menu is open (iOS-safe)
    useEffect(() => {
        if (mobileMenuOpen) {
            const scrollY = window.scrollY;
            document.body.style.position = 'fixed';
            document.body.style.top = `-${scrollY}px`;
            document.body.style.left = '0';
            document.body.style.right = '0';
            document.body.style.overflow = 'hidden';
        } else {
            const top = document.body.style.top;
            document.body.style.position = '';
            document.body.style.top = '';
            document.body.style.left = '';
            document.body.style.right = '';
            document.body.style.overflow = '';
            if (top) {
                window.scrollTo(0, parseInt(top || '0', 10) * -1);
            }
        }
        return () => {
            document.body.style.position = '';
            document.body.style.top = '';
            document.body.style.left = '';
            document.body.style.right = '';
            document.body.style.overflow = '';
        };
    }, [mobileMenuOpen]);

    // Pages that should have white header when not scrolled
    const whiteHeaderPages = ['/architects', '/projects', '/guide', '/journal', '/products'];
    const shouldShowWhiteHeader = whiteHeaderPages.some(page => pathname?.startsWith(page));

    return (
        <header
            suppressHydrationWarning
            className={`fixed top-0 left-0 right-0 z-[100] flex flex-col transition-all duration-500 ease-[cubic-bezier(0.25,0.8,0.25,1)] pb-4 ${isScrolled || mobileMenuOpen || activeDropdown || (isMounted && shouldShowWhiteHeader)
                ? 'bg-[var(--background)] border-b border-[#E5E7EB] shadow-[0_4px_30px_-5px_rgba(0,0,0,0.06)]'
                : 'bg-transparent border-transparent'
                }`}
            onMouseLeave={handleMouseLeave}
        >
            {/* ANNOUNCEMENT BANNER - Structural stability for Hydration */}
            {!hideAnnouncement && (
                <div className="w-full h-auto overflow-hidden">
                    <AnimatePresence>
                        {isMounted && (
                            <motion.div
                                initial={{ y: -50, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                exit={{ y: -50, opacity: 0 }}
                                transition={{ type: "spring", stiffness: 100, damping: 20, delay: 0.1 }}
                                className="w-full"
                            >
                                <Link href={range === 'hybrid' ? '/products?range=hybrid' : '/flexible-brick-tiles'} className="group relative w-full block bg-[var(--background)] hover:bg-[#F0F0F0] transition-colors duration-500 z-50 overflow-hidden mb-2 shadow-sm border-b border-[#E5E7EB]">
                                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 md:py-2.5 flex items-center justify-center relative z-10">
                                        <span className="text-[var(--foreground)] text-[9px] sm:text-[10px] md:text-xs font-medium tracking-[0.1em] sm:tracking-[0.15em] md:tracking-[0.2em] text-center flex items-center justify-center gap-1 sm:gap-1.5 uppercase px-2">
                                            <span className="animate-pulse origin-bottom group-hover:animate-bounce">🚀</span>
                                            <span className="opacity-90 font-bold ml-1 text-[var(--terracotta)] transition-colors hidden sm:inline">NOW TESTING:</span>
                                            <span className="font-semibold tracking-[0.2em] ml-1">{range === 'hybrid' ? 'Concrete Stone Panels' : 'Flexible Brick Tiles'}</span>
                                            <span className="opacity-70 hidden md:inline ml-1 font-normal">{range === 'hybrid' ? '– Engineered Modern Cladding' : '– Ultra Thin 3mm Clay System'}</span>
                                            <span className="ml-1 transform -translate-x-2 opacity-0 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 hidden sm:inline">→</span>
                                        </span>
                                    </div>
                                    <div className="absolute inset-0 z-0 opacity-20 group-hover:opacity-40 transition-opacity duration-500">
                                        <div className="absolute inset-0 w-[200%] h-full animate-slide-shimmer bg-gradient-to-r from-transparent via-[var(--line)] to-transparent skew-x-12" />
                                    </div>
                                </Link>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            )}

            <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4 lg:gap-8 relative pt-1 md:pt-2">
                <Link href={isMounted && range === 'hybrid' ? '/?range=hybrid' : '/'} className="flex items-center group relative z-50 shrink-0">
                    <Image
                        src={isMounted && range === 'hybrid' ? "/urbanclay-hybrid-logo.png" : "/urbanclay-logo.png"}
                        alt="UrbanClay Logo"
                        width={isMounted && range === 'hybrid' ? 501 : 200}
                        height={isMounted && range === 'hybrid' ? 353 : 100}
                        className={`h-10 sm:h-12 md:h-14 lg:h-16 w-auto group-hover:opacity-80 transition-opacity duration-300`}
                        style={isMounted && range === 'hybrid' ? {
                            filter: 'brightness(0) saturate(0) opacity(0.83)'
                        } : undefined}
                        priority
                    />
                </Link>

                {/* Desktop Navigation */}
                <nav className="hidden md:flex flex-1 justify-center items-center gap-5 lg:gap-8 h-full relative z-50">
                    {navLinks.map((link) => {
                        const isSpecial = link.isSpecial;
                        const isActive = pathname === link.href || (link.href !== '/' && pathname.startsWith(link.href));
                        
                        // Dynamically append range to href if in hybrid mode (only after mount)
                        const rangeAwareHref = (isMounted && range === 'hybrid')
                            ? `${link.href}${link.href.includes('?') ? '&' : '?'}range=hybrid`
                            : link.href;

                        return (
                            <div
                                key={link.href}
                                className="relative flex items-center"
                                onMouseEnter={() => link.hasDropdown ? handleMouseEnter('products') : handleMouseLeave()}
                            >
                                <Link
                                    href={rangeAwareHref}
                                    aria-label={link.label}
                                    className={`whitespace-nowrap text-[11px] lg:text-[12px] uppercase tracking-[0.1em] font-bold transition-all duration-300 py-2 ${isActive || (activeDropdown === 'products' && link.hasDropdown)
                                        ? 'text-[var(--terracotta)]'
                                        : 'text-[var(--foreground)]/60 hover:text-[var(--ink)]'
                                        } ${isSpecial ? 'bg-gradient-to-r from-[var(--terracotta)] to-[#4A6B82] bg-clip-text text-transparent' : ''}`}
                                >
                                    {link.label}
                                </Link>
                            </div>
                        );
                    })}
                </nav>

                {/* Desktop CTA Group */}
                <div className="hidden md:flex items-center gap-4 lg:gap-6 relative z-50 shrink-0">
                    <div className="flex items-center pr-4 lg:pr-6 border-r border-[#E5E7EB]">
                        {/* Material Range Toggle - Premium Sliding Switcher */}
                        <div className={`
                            flex items-center p-0.5 rounded-full border border-[#E5E7EB] relative overflow-hidden transition-colors duration-500
                            ${isScrolled || activeDropdown || range === 'hybrid' ? 'bg-slate-100' : 'bg-[#1a1a1a]/5 backdrop-blur-md'}
                        `}>
                            {/* Sliding Active Background */}
                            <motion.div
                                className="absolute top-0.5 bottom-0.5 rounded-full z-0"
                                initial={false}
                                animate={{
                                    left: range === 'clay' ? '2px' : 'calc(50% + 1px)',
                                    width: 'calc(50% - 3px)',
                                    backgroundColor: range === 'clay' ? '#b45a3c' : '#4A6B82'
                                }}
                                transition={{
                                    type: "spring",
                                    stiffness: 400,
                                    damping: 30
                                }}
                                style={{ height: 'calc(100% - 4px)' }}
                            />
                            <button
                                onClick={() => setRange('clay')}
                                className={`
                                    flex-1 px-4 py-1.5 text-[9px] uppercase tracking-[0.15em] font-black rounded-full transition-colors duration-500 relative z-10 whitespace-nowrap
                                    ${(!isMounted || range === 'clay') ? 'text-white' : 'text-slate-400 hover:text-slate-900'}
                                `}
                            >
                                Classic Look
                            </button>
                            <button
                                onClick={() => setRange('hybrid')}
                                className={`
                                    flex-1 px-4 py-1.5 text-[9px] uppercase tracking-[0.15em] font-black rounded-full transition-colors duration-500 relative z-10 whitespace-nowrap
                                    ${(isMounted && range === 'hybrid') ? 'text-white' : 'text-slate-400 hover:text-slate-900'}
                                `}
                            >
                                Modern Look
                            </button>
                        </div>
                    </div>

                    <div className="flex items-center gap-4 lg:gap-6">
                        <div className="hidden lg:flex flex-col items-end justify-center">
                            <span className="text-[8px] font-black uppercase tracking-[0.2em] text-[var(--foreground)]/30 mb-0.5 leading-none">Hotline</span>
                            <a href="tel:+918080081951" className="text-[11px] font-bold text-[var(--ink)] hover:text-[var(--terracotta)] transition-colors tracking-tight leading-none whitespace-nowrap">+91 80800 81951</a>
                        </div>
                        
                        <button
                            onClick={() => setBoxOpen(true)}
                            className={`
                                px-6 py-2.5 text-[10px] font-black uppercase tracking-[0.2em] rounded-full transition-all duration-500 
                                shadow-lg transform hover:-translate-y-0.5 relative overflow-hidden group whitespace-nowrap
                                ${range === 'hybrid' 
                                    ? 'text-white hover:opacity-90 shadow-lg' 
                                    : (isScrolled || activeDropdown ? 'bg-[var(--ink)] text-white hover:bg-[var(--terracotta)]' : 'bg-white text-[var(--foreground)] hover:bg-[var(--line)]')}
                            `}
                            style={range === 'hybrid' ? { backgroundColor: '#4A6B82' } : undefined}
                            aria-label={box.length > 0 ? `Order samples, ${box.length} items in tray` : "Order samples"}
                        >
                            <span className="relative z-10 flex items-center gap-2">
                                 SAMPLES
                                {box.length > 0 && (
                                    <span className={`text-white text-[9px] w-4 h-4 flex items-center justify-center rounded-full ${range === 'hybrid' ? 'bg-white/20' : 'bg-[var(--terracotta)]'}`}>
                                        {box.length}
                                    </span>
                                )}
                            </span>
                        </button>
                    </div>
                </div>

                {/* Mobile Navigation Actions */}
                <div className="flex md:hidden items-center gap-1 relative z-50">
                    {/* Click-to-Call */}
                    <a
                        href="tel:+918080081951"
                        className={`p-3 rounded-xl transition-colors flex items-center justify-center active:scale-95 ${isScrolled || mobileMenuOpen || pathname === '/' ? 'text-[#2A1E16] hover:bg-black/5' : 'text-white hover:bg-white/10'}`}
                        aria-label="Call UrbanClay"
                    >
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                        </svg>
                    </a>

                    {/* Sample Tray Shortcut */}
                    <button
                        onClick={() => setBoxOpen(true)}
                        className={`p-3 rounded-xl transition-colors relative flex items-center justify-center active:scale-95 ${isScrolled || mobileMenuOpen || pathname === '/' ? 'text-[#2A1E16] hover:bg-black/5' : 'text-white hover:bg-white/10'}`}
                        aria-label="View samples"
                    >
                        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                        </svg>
                        {box.length > 0 && (
                            <span className="absolute top-2 right-2 bg-[var(--terracotta)] text-white text-[9px] w-4 h-4 flex items-center justify-center rounded-full border border-white font-bold">
                                {box.length}
                            </span>
                        )}
                    </button>

                    {/* Hamburger Menu Toggle */}
                    <button
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        className={`p-3 -mr-2 rounded-xl transition-colors min-w-[48px] min-h-[48px] flex items-center justify-center active:scale-95 ${isScrolled || mobileMenuOpen || pathname === '/' ? 'text-[#2A1E16] hover:bg-black/5' : 'text-white hover:bg-white/10'}`}
                        aria-label="Toggle mobile menu"
                        aria-expanded={mobileMenuOpen}
                    >
                        <div className="w-6 h-5 flex flex-col justify-between relative">
                            <span className={`w-full h-0.5 bg-current transition-all duration-300 transform origin-center ${mobileMenuOpen ? 'rotate-45 absolute top-1/2 -translate-y-1/2' : ''}`} />
                            <span className={`w-full h-0.5 bg-current transition-all duration-300 ${mobileMenuOpen ? 'opacity-0' : ''}`} />
                            <span className={`w-full h-0.5 bg-current transition-all duration-300 transform origin-center ${mobileMenuOpen ? '-rotate-45 absolute top-1/2 -translate-y-1/2' : ''}`} />
                        </div>
                    </button>
                </div>
            </div>

            {/* MEGA MENU DROPDOWN */}
            <AnimatePresence>
                {activeDropdown === 'products' && (
                    <MegaMenu
                        key={range}
                        currentRange={range}
                        onClose={() => setActiveDropdown(null)}
                        onMouseEnter={() => {
                            if (closeTimeoutRef.current) {
                                clearTimeout(closeTimeoutRef.current);
                                closeTimeoutRef.current = null;
                            }
                        }}
                        onMouseLeave={handleMouseLeave}
                    />
                )}
            </AnimatePresence>

            {/* MOBILE MENU */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <MobileMenu
                        isOpen={mobileMenuOpen}
                        onClose={() => setMobileMenuOpen(false)}
                        pathname={pathname || ''}
                        searchParams={searchParams}
                        navLinks={navLinks}
                        boxLength={box.length}
                        setBoxOpen={setBoxOpen}
                    />
                )}
            </AnimatePresence>
        </header>
    );
}
