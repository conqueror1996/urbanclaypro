'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Star, Truck, Shield, MapPin, Phone } from 'lucide-react';

const TRUST_STATS = [
    { icon: Star, value: '4.9★', label: 'Google Rating', sublabel: '156 reviews' },
    { icon: Shield, value: '1,000+', label: 'Homes Delivered', sublabel: 'Pan-India' },
    { icon: MapPin, value: '15+', label: 'Cities Covered', sublabel: 'Direct delivery' },
    { icon: Truck, value: '48hr', label: 'Sample Delivery', sublabel: 'Free, anywhere' },
];

const PRICE_COMPARISON = [
    { material: 'Exterior Paint', initial: '₹15–30/sqft', maintenance: 'Repaint every 5yr', tenYear: '₹7,500', winner: false },
    { material: 'Clay Brick Cladding', initial: '₹45–95/sqft', maintenance: 'Zero — lifetime', tenYear: '₹7,000', winner: true, tag: 'Best Value' },
    { material: 'Cement Texture', initial: '₹40–80/sqft', maintenance: 'Repaint every 7yr', tenYear: '₹10,000', winner: false },
    { material: 'Natural Stone', initial: '₹200–2000/sqft', maintenance: 'Sealing required', tenYear: '₹45,000', winner: false },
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
}

export default function TrustBar({ firms }: TrustBarProps) {
    const displayFirms = (firms && firms.length > 0) ? firms : DEFAULT_FIRMS;

    return (
        <section className="section-padding border-y border-[var(--line)] overflow-hidden bg-white/50 backdrop-blur-sm">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* ── Trust Stats Row ─────────────────────────────────── */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 mb-12 md:mb-16">
                    {TRUST_STATS.map((stat) => (
                        <motion.div
                            key={stat.label}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-center"
                        >
                            <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[var(--terracotta)]/10 mb-3">
                                <stat.icon size={18} className="text-[var(--terracotta)]" />
                            </div>
                            <div className="font-serif font-bold text-[var(--ink)]" style={{ fontSize: 'clamp(1.5rem, 1rem + 1.5vw, 2.25rem)' }}>
                                {stat.value}
                            </div>
                            <div className="text-xs font-semibold uppercase tracking-[0.15em] text-[var(--ink)] mt-1">
                                {stat.label}
                            </div>
                            <div className="text-[11px] text-[#999] mt-0.5">{stat.sublabel}</div>
                        </motion.div>
                    ))}
                </div>

                {/* ── Price Comparison — Inline ────────────────────────── */}
                <div className="mb-12 md:mb-16">
                    <h2
                        className="text-center font-serif text-[var(--ink)] tracking-tight mb-2"
                        style={{ fontSize: 'clamp(1.5rem, 1rem + 2vw, 2.5rem)' }}
                    >
                        Why Smart Homeowners <br className="hidden sm:block" />
                        <span className="italic text-[var(--terracotta)]">Choose Clay.</span>
                    </h2>
                    <p className="text-center text-sm text-[#777] mb-8 max-w-md mx-auto">
                        10-year cost for a 100 sqft wall — clay costs less than paint over time.
                    </p>

                    {/* Mobile: stacked cards */}
                    <div className="md:hidden space-y-3">
                        {PRICE_COMPARISON.map((row) => (
                            <div
                                key={row.material}
                                className={`rounded-xl p-4 border ${row.winner
                                    ? 'border-[var(--terracotta)] bg-[var(--terracotta)]/5 ring-1 ring-[var(--terracotta)]/20'
                                    : 'border-[var(--line)] bg-white'
                                }`}
                            >
                                <div className="flex items-center justify-between mb-2">
                                    <span className="font-semibold text-[var(--ink)] text-sm">{row.material}</span>
                                    {row.tag && (
                                        <span className="text-[10px] font-bold uppercase tracking-wider bg-[var(--terracotta)] text-white px-2 py-0.5 rounded-full">
                                            {row.tag}
                                        </span>
                                    )}
                                </div>
                                <div className="grid grid-cols-3 gap-2 text-xs text-[#666]">
                                    <div>
                                        <div className="text-[10px] uppercase tracking-wider text-[#999] mb-0.5">Price</div>
                                        <div className="font-medium text-[var(--ink)]">{row.initial}</div>
                                    </div>
                                    <div>
                                        <div className="text-[10px] uppercase tracking-wider text-[#999] mb-0.5">Upkeep</div>
                                        <div className="font-medium text-[var(--ink)]">{row.maintenance}</div>
                                    </div>
                                    <div>
                                        <div className="text-[10px] uppercase tracking-wider text-[#999] mb-0.5">10yr Cost</div>
                                        <div className={`font-bold ${row.winner ? 'text-[var(--terracotta)]' : 'text-[var(--ink)]'}`}>
                                            {row.tenYear}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Desktop: table */}
                    <div className="hidden md:block overflow-hidden rounded-xl border border-[var(--line)]">
                        <table className="w-full text-sm">
                            <thead>
                                <tr className="bg-[var(--ink)] text-white/90">
                                    <th className="text-left py-3 px-5 font-medium tracking-wide text-xs uppercase">Material</th>
                                    <th className="text-left py-3 px-5 font-medium tracking-wide text-xs uppercase">Price/sqft</th>
                                    <th className="text-left py-3 px-5 font-medium tracking-wide text-xs uppercase">Maintenance</th>
                                    <th className="text-right py-3 px-5 font-medium tracking-wide text-xs uppercase">10yr Cost (100sqft)</th>
                                </tr>
                            </thead>
                            <tbody>
                                {PRICE_COMPARISON.map((row, i) => (
                                    <tr
                                        key={row.material}
                                        className={`border-t border-[var(--line)] ${row.winner
                                            ? 'bg-[var(--terracotta)]/5 font-medium'
                                            : i % 2 === 0 ? 'bg-white' : 'bg-gray-50/50'
                                        }`}
                                    >
                                        <td className="py-3.5 px-5 flex items-center gap-2">
                                            {row.material}
                                            {row.tag && (
                                                <span className="text-[9px] font-bold uppercase tracking-wider bg-[var(--terracotta)] text-white px-1.5 py-0.5 rounded-full">
                                                    {row.tag}
                                                </span>
                                            )}
                                        </td>
                                        <td className="py-3.5 px-5">{row.initial}</td>
                                        <td className="py-3.5 px-5">{row.maintenance}</td>
                                        <td className={`py-3.5 px-5 text-right font-bold ${row.winner ? 'text-[var(--terracotta)]' : ''}`}>
                                            {row.tenYear}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* ── Architect Firms — Kept but secondary ────────────── */}
                <div className="flex flex-col items-center mb-6">
                    <span className="text-[var(--terracotta)] font-black tracking-[0.3em] uppercase text-[10px] mb-3">Trusted By</span>
                </div>

                <div className="md:hidden overflow-hidden -mx-6">
                    <motion.div
                        animate={{ x: [0, -1000] }}
                        transition={{ x: { repeat: Infinity, repeatType: "loop", duration: 30, ease: "linear" } }}
                        className="flex items-center gap-12 whitespace-nowrap pl-6"
                    >
                        {[...displayFirms, ...displayFirms, ...displayFirms].map((firm, idx) => (
                            <div key={`${firm.name}-${idx}`} className="flex-shrink-0 grayscale opacity-40">
                                <span className="text-lg font-serif italic text-[#777] tracking-tight font-normal">{firm.name}</span>
                            </div>
                        ))}
                    </motion.div>
                </div>

                <div className="hidden md:flex flex-wrap items-center justify-center gap-x-12 gap-y-8 md:gap-x-24">
                    {displayFirms.map((firm, idx) => (
                        <div key={`${firm.name}-${idx}`} className="flex-shrink-0 grayscale opacity-30 hover:opacity-100 transition-opacity duration-500 cursor-default">
                            <span className="text-lg md:text-xl font-serif italic text-[#777] tracking-tight font-normal">{firm.name}</span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
