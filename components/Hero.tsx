'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import TextReveal from './TextReveal';
import HeroVisual from './HeroVisual';
import { useSampleBox } from '@/context/SampleContext';
import { useMaterialRange } from '@/context/MaterialRangeContext';
import { Sparkles, Layers, ShieldCheck, Clock, Zap } from 'lucide-react';


interface HeroProps {
    data?: {
        heroImageUrl?: string;
        heroHeading?: string;
        heroSubheading?: string;
    } | null;
    injectedKeyword?: string | null;
    range?: 'clay' | 'hybrid';
}

export default function Hero({ data, injectedKeyword, range: propRange }: HeroProps) {
    const { setBoxOpen } = useSampleBox();
    const { range: contextRange } = useMaterialRange();
    const activeRange = contextRange || 'clay';

    const content = {
        clay: {
            badge: "Global Specification Grade",
            title: (
                <>
                    India&apos;s #1 <br className="hidden md:block" />
                    <span className="text-[var(--terracotta)] italic transition-colors duration-700">Engineered</span> <br className="hidden md:block" />
                    Facade Systems.
                </>
            ),
            description: "Purpose-built for the Indian climate. Zero efflorescence, zero maintenance, infinite durability.",
            primaryBtn: "Explore products",
            secondaryBtn: "Request Quote",
            primaryColor: "var(--terracotta)",
            secondaryColor: "#a85638",
            badges: [
                { text: "A1 Fire Rated", icon: ShieldCheck },
                { text: "1000y+ Life", icon: Clock },
                { text: "Non-Combustible", icon: Zap }
            ]
        },
        hybrid: {
            badge: "Low-Carbon Engineered Cladding",
            title: (
                <>
                    High-Performance <br className="hidden md:block" />
                    <span className="text-blue-600 italic transition-colors duration-700">Enclosure Systems.</span>
                </>
            ),
            description: "", // Removed: Nobody cares at hero level
            primaryBtn: "Explore Systems",
            secondaryBtn: "Get Quote",
            primaryColor: "#0f172a",
            secondaryColor: "#1e293b",
            badges: [
                { text: "Carbon Zero", icon: Sparkles },
                { text: "Bio-Engineered", icon: Layers }
            ]
        }
    }[activeRange];

    return (
        <>
            <section className="relative overflow-hidden transition-colors duration-1000">
                {/* Animated Background */}
                <div className={`absolute inset-0 opacity-50 pointer-events-none transition-all duration-1000 ${activeRange === 'hybrid' ? 'bg-gradient-to-br from-white via-blue-50/30 to-white' : 'bg-gradient-to-b from-[var(--sand)] to-[var(--sand)]'}`} />

                <div className="max-w-7xl mx-auto px-6 pt-[140px] pb-16 md:pt-[192px] lg:pt-[246px] lg:pb-24 relative z-10">
                    <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 0.3, ease: "easeOut" }}
                            className="flex flex-col justify-center"
                        >

                            {injectedKeyword && (
                                <div
                                    data-testid="keyword-badge"
                                    className={`inline-flex items-center gap-2 px-4 py-2 mb-8 rounded-full text-sm font-semibold border backdrop-blur-sm animate-fade-in self-start max-w-full transition-colors duration-700 ${activeRange === 'clay' ? 'bg-[var(--terracotta)]/10 text-[var(--terracotta)] border-[var(--terracotta)]/20' : 'bg-blue-500/10 text-blue-600 border-blue-500/20'}`}
                                >
                                    <span className="relative flex h-2 w-2 flex-shrink-0">
                                        <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${activeRange === 'clay' ? 'bg-[var(--terracotta)]' : 'bg-blue-600'}`}></span>
                                        <span className={`relative inline-flex rounded-full h-2 w-2 ${activeRange === 'clay' ? 'bg-[var(--terracotta)]' : 'bg-blue-600'}`}></span>
                                    </span>
                                    <span className="truncate">Viewing Options for "{injectedKeyword}"</span>
                                </div>
                            )}

                            <div className="cursor-default">
                                <div className="flex items-center gap-3 mb-6 transition-all duration-700">
                                    <span className={`h-[1px] w-8 transition-colors duration-700 ${activeRange === 'clay' ? 'bg-[var(--terracotta)]' : 'bg-[#3b82f6]'}`} />
                                    <span className={`text-[10px] font-black uppercase tracking-[0.2em] transition-colors duration-700 ${activeRange === 'clay' ? 'text-[var(--terracotta)]' : 'text-[#3b82f6]'}`}>
                                        {content.badge}
                                    </span>
                                </div>
                                <h1 className={`font-serif text-5xl md:text-7xl lg:text-8xl leading-[1.2] font-extrabold tracking-tight mb-8 transition-colors duration-1000 ${activeRange === 'hybrid' ? 'text-[#0F172A]' : 'text-[#111]'}`}>
                                    {content.title}
                                </h1>
                            </div>

                            <div className="flex flex-wrap gap-4 mb-10">
                                {content.badges.map((badge, i) => (
                                    <div key={i} className="flex items-center gap-2 px-4 py-2 bg-white/50 backdrop-blur-md border border-[var(--line)] rounded-full shadow-sm">
                                        <badge.icon className={`w-3 h-3 transition-colors duration-700 ${activeRange === 'clay' ? 'text-[var(--terracotta)]' : 'text-[#3b82f6]'}`} />
                                        <span className="text-[10px] font-black uppercase tracking-widest text-[var(--ink)]/60">{badge.text}</span>
                                    </div>
                                ))}
                            </div>

                            {content.description && (
                                <motion.p
                                    key={`desc-${activeRange}`}
                                    className={`text-lg md:text-[22px] font-light leading-snug max-w-lg mb-12 transition-colors duration-1000 ${activeRange === 'hybrid' ? 'text-slate-500' : 'text-[#555]'}`}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.5 }}
                                >
                                    {content.description}
                                </motion.p>
                            )}

                            <div className="mt-8 md:mt-10 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-4">
                                <Link 
                                    href={`/products${activeRange === 'hybrid' ? '?range=hybrid' : ''}`} 
                                    className="contents"
                                >
                                    <motion.button
                                        className="h-[60px] px-12 rounded-full font-semibold text-base tracking-[0.3px] shadow-lg transition-all active:scale-95 flex items-center justify-center font-serif italic text-white"
                                        style={{ backgroundColor: content.primaryColor }}
                                        whileHover={{ y: -2, backgroundColor: content.secondaryColor }}
                                        whileTap={{ scale: 0.98 }}
                                        aria-label={content.primaryBtn}
                                    >
                                        {content.primaryBtn}
                                    </motion.button>
                                </Link>
                                <motion.button
                                    onClick={() => {
                                        const { toast } = require('sonner');
                                        if (window.innerWidth < 1024) {
                                            toast.loading('Starting Specification Desk...');
                                            window.dispatchEvent(new CustomEvent('openSpecDesk'));
                                        } else {
                                            toast.info('Navigating to Specification Desk');
                                            const el = document.getElementById('specify') || document.getElementById('facade-specification-desk');
                                            if (el) {
                                                el.scrollIntoView({ behavior: 'smooth' });
                                            } else {
                                                window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
                                            }
                                        }
                                    }}
                                    className="bg-transparent text-[#222] h-[60px] px-12 rounded-full border border-[#222]/20 font-semibold text-base hover:bg-[#222]/5 transition-all active:scale-95 flex items-center justify-center font-serif italic"
                                    whileHover={{ y: -2 }}
                                    whileTap={{ scale: 0.98 }}
                                    aria-label={content.secondaryBtn}
                                >
                                    {content.secondaryBtn}
                                </motion.button>
                            </div>
                        </motion.div>

                        {/* Right Column: Visual with Heat Haze & Embers */}
                        <div
                            className="relative h-full min-h-[300px] md:min-h-[400px] lg:min-h-[600px] w-full mt-6 flex lg:block"
                        >
                            <HeroVisual
                                imageUrl={data?.heroImageUrl}
                                alt={data?.heroHeading ? `${data.heroHeading} - UrbanClay India` : undefined}
                                range={activeRange}
                            />
                        </div>
                    </div>
                </div>

                {/* Scroll Indicator Removed for Premium Minimalism */}
            </section >
        </>
    );
}
