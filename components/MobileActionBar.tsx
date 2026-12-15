'use client';

import React, { useState, useEffect } from 'react';
import { Phone, MessageCircle, Package } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { useSampleBox } from '@/context/SampleContext';
import { useMaterialRange } from '@/context/MaterialRangeContext';

export default function MobileActionBar() {
    const pathname = usePathname();
    const { setBoxOpen, box } = useSampleBox();
    const { range } = useMaterialRange();
    const [isVisible, setIsVisible] = useState(false);
    const [lastScrollY, setLastScrollY] = useState(0);

    useEffect(() => {
        // Show after user scrolls 300px (they're engaged)
        const handleScroll = () => {
            const currentY = window.scrollY;
            if (currentY > 300) {
                setIsVisible(true);
            }
            // Hide if user scrolls back to very top
            if (currentY < 100) {
                setIsVisible(false);
            }
            setLastScrollY(currentY);
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, [lastScrollY]);

    // Don't show on dashboard, studio, or pay pages
    // On product pages the bar stays visible all the time; the product's price/quote bar sits just above it
    const isProductDetail = !!pathname?.startsWith('/products/') && pathname.split('/').filter(Boolean).length >= 3;
    if (pathname?.startsWith('/dashboard') || pathname?.startsWith('/studio') || pathname?.startsWith('/pay')) {
        return null;
    }

    const whatsappNumber = "918080081951";
    const isHybrid = range === 'hybrid';
    const whatsappMessage = isHybrid
        ? "Hi UrbanClay, I'm interested in your Stone Series engineered stone. Can I get samples and pricing?"
        : "Hi UrbanClay, I'm interested in your clay wall cladding. Can I get samples and pricing?";

    return (
        <>
            {/* Spacer so content isn't hidden behind the bar */}
            <div className="h-[60px] md:hidden" />

            {/* The sticky bar — mobile only */}
            <div
                className={`fixed bottom-0 left-0 right-0 z-[9998] md:hidden transition-transform duration-300 ${
                    isVisible || isProductDetail ? 'translate-y-0' : 'translate-y-full'
                }`}
            >
                {/* Glass backdrop */}
                <div className="bg-white/95 backdrop-blur-xl border-t border-gray-200 shadow-[0_-4px_20px_rgba(0,0,0,0.08)] pb-[env(safe-area-inset-bottom)]">
                    <div className="grid grid-cols-3 gap-0">
                        {/* Call */}
                        <a
                            href="tel:+918080081951"
                            className="flex flex-col items-center justify-center h-[60px] gap-1 active:bg-gray-100 transition-colors"
                        >
                            <Phone className="w-5 h-5 text-gray-700" />
                            <span className="text-[10px] font-bold uppercase tracking-wider text-gray-600">Call Now</span>
                        </a>

                        {/* WhatsApp — Primary action */}
                        <a
                            href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex flex-col items-center justify-center h-[60px] gap-1 bg-[#25D366] active:bg-[#20bd5a] transition-colors"
                        >
                            <MessageCircle className="w-5 h-5 text-white" />
                            <span className="text-[10px] font-bold uppercase tracking-wider text-white">WhatsApp</span>
                        </a>

                        {/* Get Sample */}
                        <button
                            onClick={() => setBoxOpen(true)}
                            className="relative flex flex-col items-center justify-center h-[60px] gap-1 active:bg-gray-100 transition-colors"
                        >
                            <Package className="w-5 h-5 text-gray-700" />
                            <span className="text-[10px] font-bold uppercase tracking-wider text-gray-600">Samples</span>
                            {box.length > 0 && (
                                <span className="absolute top-2 right-1/4 w-4 h-4 bg-[var(--terracotta)] text-white text-[9px] font-bold rounded-full flex items-center justify-center">
                                    {box.length}
                                </span>
                            )}
                        </button>
                    </div>
                </div>
            </div>
        </>
    );
}
