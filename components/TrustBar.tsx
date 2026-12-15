'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Truck, Shield, MapPin, ChevronDown } from 'lucide-react';

const TRUST_STATS = [
    { icon: Star, value: '₹40+', label: 'Per Sq Ft', sublabel: 'Factory-direct pricing' },
    { icon: Shield, value: '1,000+', label: 'Homes Delivered', sublabel: 'Pan-India' },
    { icon: MapPin, value: '15+', label: 'Cities Covered', sublabel: 'Direct delivery' },
    { icon: Truck, value: '48hr', label: 'Sample Delivery', sublabel: 'Free, anywhere' },
];

// ── Classic Look (clay) ─────────────────────────────────────────────────────
const CLAY_COMPARISON = [
    { material: 'Exterior Paint', initial: '₹15–30', maintenance: 'Repaint every 5yr', tenYear: '₹7,500', winner: false },
    { material: 'Clay Brick', initial: '₹45–95', maintenance: 'Zero — lifetime', tenYear: '₹7,000', winner: true, tag: 'Best Value' },
    { material: 'Natural Stone', initial: '₹200–2000', maintenance: 'Sealing needed', tenYear: '₹45,000', winner: false },
];

const CLAY_FAQS = [
    {
        q: 'Does clay cladding really cost less than paint over time?',
        a: 'Yes. Paint needs repainting every 5-7 years (₹15-30/sqft each time). Clay brick cladding is a one-time ₹45-95/sqft investment with zero maintenance for 50+ years. Over 10 years, a 100 sqft wall costs ₹7,000 with clay vs ₹7,500 with paint.',
    },
    {
        q: 'Can these tiles be installed over my existing wall?',
        a: 'Yes. Our clay brick tiles and flexible tiles are lightweight (6-22 kg/sqm) and install directly on concrete, plastered walls, or even drywall using flexible tile adhesive. No demolition needed.',
    },
    {
        q: 'Do you deliver and install in my city?',
        a: 'We deliver pan-India to 15+ cities. Mumbai same-day, Pune/Nashik 1-2 days, Delhi/Bangalore/Hyderabad 3-5 days. Installation guidance included — or we can connect you with our certified installers.',
    },
];

// ── Modern Look (engineered stone) ──────────────────────────────────────────
const STONE_COMPARISON = [
    { material: 'Natural Stone', initial: '₹200–2000', maintenance: 'Sealing every 3yr', tenYear: '₹45,000', winner: false },
    { material: 'Cultured Stone', initial: '₹85–160', maintenance: 'Zero — lifetime', tenYear: '₹12,000', winner: true, tag: 'Best Value' },
    { material: 'ACP Panels', initial: '₹150–350', maintenance: 'Cleaning + fading', tenYear: '₹25,000', winner: false },
];

const STONE_FAQS = [
    {
        q: 'How is cultured stone different from natural stone?',
        a: 'Cultured stone is factory-cast concrete that looks identical to natural stone but weighs 60% less and costs 70% less. No quarry needed — UV-stable mineral pigments give permanent colour. 25-year warranty.',
    },
    {
        q: 'Can stone cladding be installed on existing walls?',
        a: 'Yes. Our engineered stone panels are 25-40mm thick and install with mortar or adhesive directly on concrete, plaster, or brick walls. No structural reinforcement needed.',
    },
    {
        q: 'Is engineered stone durable in coastal / humid cities?',
        a: 'Yes. Rated for 500hr salt spray (ASTM B117) and freeze-thaw to -20°C. Ideal for Mumbai, Chennai, Goa, and all coastal locations. Zero water absorption issues.',
    },
];

const DEFAULT_FIRMS = [
    { name: 'Morphogenesis' },
    { name: 'Sanjay Puri' },
    { name: 'Studio Lotus' },
    { name: 'Abin Design Studio' },
    { name: 'Malik Architecture' },
];

interface TrustBarProps {
    firms?: { name: string }[];
    range?: string;
}

export default function TrustBar({ firms, range }: TrustBarProps) {
    const displayFirms = (firms && firms.length > 0) ? firms : DEFAULT_FIRMS;
    const [openFaq, setOpenFaq] = useState<number | null>(null);

    const isModern = range === 'hybrid';
    const comparison = isModern ? STONE_COMPARISON : CLAY_COMPARISON;
    const faqs = isModern ? STONE_FAQS : CLAY_FAQS;
    const headline = isModern ? 'Engineered Stone.' : 'Clay.';

    return (
        <section className="section-padding border-y border-[var(--line)] overflow-hidden bg-white/50 backdrop-blur-sm">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* ── Trust Stats Row ─────────────────────────────────── */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 mb-10 md:mb-14">
                    {TRUST_STATS.map((stat) => (
                        <div key={stat.label} className="text-center">
                            <div className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[var(--terracotta)]/10 mb-2">
                                <stat.icon size={16} className="text-[var(--terracotta)]" />
                            </div>
                            <div className="font-serif font-bold text-[var(--ink)]" style={{ fontSize: 'clamp(1.25rem, 0.9rem + 1.2vw, 2rem)' }}>
                                {stat.value}
                            </div>
                            <div className="!text-[10px] font-semibold uppercase tracking-[0.15em] text-[var(--ink)] mt-0.5 !leading-snug">
                                {stat.label}
                            </div>
                            <div className="!text-[10px] text-[#999] !leading-snug">{stat.sublabel}</div>
                        </div>
                    ))}
                </div>

                {/* ── Two-column: Comparison + FAQ ──────────────────── */}
                <div className="grid md:grid-cols-2 gap-6 md:gap-10">

                    {/* Left: Price Comparison */}
                    <div>
                        <h2
                            className="font-serif text-[var(--ink)] tracking-tight mb-1"
                            style={{ fontSize: 'clamp(1.25rem, 0.9rem + 1.5vw, 2rem)' }}
                        >
                            Why Smart Homeowners{' '}
                            <span className="italic text-[var(--terracotta)]">Choose {headline}</span>
                        </h2>
                        <p className="!text-xs text-[#999] mb-5 !leading-normal">10-year cost for 100 sqft wall</p>

                        <div className="space-y-2">
                            {comparison.map((row) => (
                                <div
                                    key={row.material}
                                    className={`rounded-lg px-3 sm:px-4 py-3 flex items-center justify-between gap-2 sm:gap-3 border ${row.winner
                                        ? 'border-[var(--terracotta)] bg-[var(--terracotta)]/5'
                                        : 'border-[var(--line)] bg-white'
                                    }`}
                                >
                                    <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 min-w-0">
                                        <span className="!text-xs sm:!text-sm font-medium text-[var(--ink)] !leading-snug">{row.material}</span>
                                        {row.tag && (
                                            <span className="!text-[8px] sm:!text-[9px] !leading-none font-bold uppercase tracking-wider bg-[var(--terracotta)] !text-white px-2 py-1 rounded-full whitespace-nowrap shrink-0">
                                                {row.tag}
                                            </span>
                                        )}
                                    </div>
                                    <div className="text-right shrink-0">
                                        <div className="!text-[9px] sm:!text-[10px] text-[#999] !leading-tight whitespace-nowrap">{row.initial}/sqft → {row.maintenance}</div>
                                        <div className={`!text-xs sm:!text-sm font-bold !leading-snug ${row.winner ? 'text-[var(--terracotta)]' : 'text-[var(--ink)]'}`}>
                                            {row.tenYear}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Right: Quick FAQ accordion */}
                    <div>
                        <h2
                            className="font-serif text-[var(--ink)] tracking-tight mb-1"
                            style={{ fontSize: 'clamp(1.25rem, 0.9rem + 1.5vw, 2rem)' }}
                        >
                            Common <span className="italic text-[var(--terracotta)]">Questions</span>
                        </h2>
                        <p className="!text-xs text-[#999] mb-5 !leading-normal">Quick answers for homeowners</p>

                        <div className="space-y-2">
                            {faqs.map((faq, i) => (
                                <div key={i} className="border border-[var(--line)] rounded-lg overflow-hidden bg-white">
                                    <button
                                        onClick={() => setOpenFaq(openFaq === i ? null : i)}
                                        className="w-full text-left px-4 py-3 flex items-center justify-between gap-3"
                                    >
                                        <span className="!text-xs sm:!text-sm font-medium text-[var(--ink)] !leading-snug">{faq.q}</span>
                                        <ChevronDown
                                            size={16}
                                            className={`flex-shrink-0 text-[#999] transition-transform duration-200 ${openFaq === i ? 'rotate-180' : ''}`}
                                        />
                                    </button>
                                    <AnimatePresence>
                                        {openFaq === i && (
                                            <motion.div
                                                initial={{ height: 0, opacity: 0 }}
                                                animate={{ height: 'auto', opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }}
                                                transition={{ duration: 0.2 }}
                                                className="overflow-hidden"
                                            >
                                                <p className="px-4 pb-3 text-sm text-[#666] leading-relaxed faq-answer">
                                                    {faq.a}
                                                </p>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* ── Architect Firms — compact single line ────────── */}
                <div className="mt-10 pt-6 border-t border-[var(--line)]">
                    <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 md:gap-x-12">
                        <span className="!text-[9px] font-bold uppercase tracking-[0.2em] text-[#bbb] !leading-none">Specified by</span>
                        {displayFirms.map((firm, idx) => (
                            <span key={`${firm.name}-${idx}`} className="!text-xs sm:!text-sm font-serif italic text-[#bbb] tracking-tight !leading-snug">
                                {firm.name}
                            </span>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
