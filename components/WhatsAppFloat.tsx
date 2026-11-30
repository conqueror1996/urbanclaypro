'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { usePathname } from 'next/navigation';
import { useMaterialRange } from '@/context/MaterialRangeContext';

export default function WhatsAppFloat() {
    const [isVisible, setIsVisible] = useState(false);
    const [isDesktop, setIsDesktop] = useState(false);
    const pathname = usePathname();
    const { range } = useMaterialRange();

    // Detect desktop (md breakpoint = 768px) — mobile users have MobileActionBar WhatsApp CTA
    useEffect(() => {
        const mql = window.matchMedia('(min-width: 768px)');
        setIsDesktop(mql.matches);
        const handler = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
        mql.addEventListener('change', handler);
        return () => mql.removeEventListener('change', handler);
    }, []);

    // Show after 3 seconds on desktop public pages only
    useEffect(() => {
        if (!isDesktop) return;
        if (pathname?.startsWith('/dashboard') || pathname?.startsWith('/studio')) return;

        const timer = setTimeout(() => {
            setIsVisible(true);
        }, 3000);
        return () => clearTimeout(timer);
    }, [pathname, isDesktop]);

    const whatsappNumber = "918080081951";

    // Context-aware pre-filled message based on current page
    const getMessage = () => {
        const isHybrid = range === 'hybrid';
        const productLine = isHybrid ? 'Modern Look engineered stone' : 'Classic Look terracotta';

        if (pathname?.startsWith('/products/')) {
            const slug = pathname.split('/products/')[1]?.split('?')[0];
            const productName = slug?.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase()) || 'your product';
            return `Hi UrbanClay, I'm interested in ${productName}. Please share pricing and sample details.`;
        }
        if (pathname?.startsWith('/products')) {
            return `Hi UrbanClay, I'm looking at your ${productLine} collection. Can you help me choose the right product?`;
        }
        if (pathname?.startsWith('/contact')) {
            return `Hi UrbanClay, I'd like to discuss a project. Can we connect?`;
        }
        // City pages
        const cityPages = ['mumbai', 'delhi', 'bengaluru', 'pune', 'hyderabad', 'chennai', 'kolkata', 'ahmedabad', 'jaipur', 'goa', 'kochi', 'vizag', 'chandigarh', 'coimbatore', 'nagpur', 'nashik', 'aurangabad'];
        const currentCity = cityPages.find(city => pathname?.includes(`/${city}`));
        if (currentCity) {
            const cityName = currentCity.charAt(0).toUpperCase() + currentCity.slice(1);
            return `Hi UrbanClay, I'm from ${cityName} and interested in ${productLine} for my project. What's the delivery timeline?`;
        }
        if (pathname === '/' || pathname === '') {
            return isHybrid
                ? `Hi UrbanClay, I'm interested in your Modern Look engineered stone panels. Can I get samples?`
                : `Hi UrbanClay, I'm interested in your premium clay wall cladding. Can I get samples?`;
        }
        return `Hi UrbanClay, I'm browsing your website and interested in your ${productLine}. Can we talk?`;
    };

    const openWhatsApp = () => {
        window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(getMessage())}`, '_blank');
    };

    // Desktop only — mobile users use MobileActionBar WhatsApp CTA
    if (!isDesktop || !isVisible || pathname?.startsWith('/dashboard') || pathname?.startsWith('/studio') || pathname?.startsWith('/pay')) return null;

    return (
        <AnimatePresence>
            <div className="fixed bottom-8 right-8 z-[9999] flex flex-col items-end gap-2" style={{ position: 'fixed', bottom: '2rem', right: '2rem' }}>
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    className="flex flex-col items-end gap-2"
                >
                {/* Chat Bubble */}
                <div className="bg-white px-4 py-3 rounded-2xl rounded-br-none shadow-xl border border-gray-100 relative mb-1">
                    <p className="text-xs font-bold text-gray-800">
                        Need help choosing? <span className="text-[#25D366]">Chat now!</span>
                    </p>
                    <p className="text-[10px] text-gray-500 mt-0.5">Typically replies in 5 min</p>
                    <div className="absolute -bottom-2 right-4 w-4 h-4 bg-white transform rotate-45 border-r border-b border-gray-100" />
                </div>

                {/* WhatsApp Button */}
                <button
                    onClick={openWhatsApp}
                    className="group relative flex items-center justify-center w-14 h-14 bg-[#25D366] hover:bg-[#20bd5a] text-white rounded-full shadow-lg shadow-green-500/20 hover:shadow-green-500/40 transition-all hover:scale-110 active:scale-95"
                    aria-label="Chat on WhatsApp"
                >
                    {/* Pulse ring */}
                    <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-20" />

                    <svg className="w-7 h-7 fill-current relative z-10" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                    </svg>
                </button>

                {/* Dismiss */}
                <button
                    onClick={() => setIsVisible(false)}
                    aria-label="Close WhatsApp"
                    className="text-[10px] text-gray-400 hover:text-gray-600 transition-colors"
                >
                    dismiss
                </button>
                </motion.div>
            </div>
        </AnimatePresence>
    );
}
