'use client';

import React from 'react';
import UrbanClayImage from '@/components/UrbanClayImage';
import Link from 'next/link';
import { motion, useScroll, useTransform } from 'framer-motion';
import Breadcrumbs from '@/components/Breadcrumbs';

interface GuidePageAnimateProps {
    heroImage?: string | null;
    productImages?: Record<string, string>;
}

export default function GuidePageAnimate({ heroImage, productImages = {} }: GuidePageAnimateProps) {
    const { scrollY } = useScroll();
    const heroY = useTransform(scrollY, [0, 500], [0, 150]);
    const heroOpacity = useTransform(scrollY, [0, 400], [1, 0.4]);

    const defaultHeroImage = "/images/guide-hero-clay.jpg";

    const systemCards = [
        {
            id: 'exposed-brick',
            title: 'Exposed Brick',
            tag: 'Wirecut & Structural',
            price: '₹45–₹95/sqft',
            weight: '35–55 kg/m²',
            thickness: '20–25mm',
            description: 'Precision wirecut clay bricks for load-bearing walls and clean modern facades. Sharp edges, uniform size, zero efflorescence.',
            bestFor: ['Modern facades', 'Load-bearing walls', 'Industrial interiors', 'Budget projects'],
            image: productImages['exposed-brick'] || '/images/products/wirecut-texture.jpg',
            link: '/products?category=Exposed%20Brick',
            accent: '#b45a3c',
        },
        {
            id: 'flexible-brick',
            title: 'Flexible Brick Tiles',
            tag: 'Ultra-Thin 3mm',
            price: '₹85–₹150/sqft',
            weight: '6–8 kg/m²',
            thickness: '3mm',
            description: 'Bendable clay tiles that wrap columns, curves and irregular surfaces. 90% lighter than full brick — zero structural load.',
            bestFor: ['Curved walls & columns', 'Renovation over existing tile', 'High-rise where weight matters', 'Restaurant & hotel interiors'],
            image: productImages['flexible-brick'] || '/images/terracotta-texture.webp',
            link: '/flexible-brick-tiles',
            accent: '#a85638',
        },
        {
            id: 'handmade',
            title: 'Handmade Brick Tiles',
            tag: 'Artisan Crafted',
            price: '₹120–₹220/sqft',
            weight: '15–25 kg/m²',
            thickness: '12–18mm',
            description: 'Hand-moulded by artisans — each piece unique. Natural variations create depth and character impossible to replicate with machines.',
            bestFor: ['Luxury villas & resorts', 'Heritage restoration', 'Statement feature walls', 'Premium F&B spaces'],
            image: productImages['handmade'] || '/images/products/pressed-texture.jpg',
            link: '/handmade-brick-tiles',
            accent: '#8B4513',
        },
        {
            id: 'terracotta-panels',
            title: 'Terracotta Facade Panels',
            tag: 'Rainscreen Systems',
            price: '₹350–₹800/sqft',
            weight: '25–45 kg/m²',
            thickness: '18–30mm',
            description: 'Large-format precision panels for architect-grade rainscreen facades. Ventilated cavity system for thermal performance and weather protection.',
            bestFor: ['High-rise facades', 'Commercial buildings', 'Green building (LEED/IGBC)', 'Premium residential towers'],
            image: productImages['terracotta-panels'] || '/images/guide-hero-dark.png',
            link: '/terracotta-panels',
            accent: '#c45a3c',
        },
        {
            id: 'terracotta-jali',
            title: 'Terracotta Jali',
            tag: 'Perforated Screens',
            price: '₹180–₹450/sqft',
            weight: '20–40 kg/m²',
            thickness: '40–100mm',
            description: 'Perforated terracotta screens for privacy, ventilation and dappled light. Custom patterns available for signature facade identity.',
            bestFor: ['Boundary walls & privacy screens', 'Staircase ventilation', 'Temple & institutional facades', 'Parking ventilation'],
            image: productImages['terracotta-jali'] || '/images/terracotta-texture.webp',
            link: '/terracotta-jali',
            accent: '#a0522d',
        },
    ];

    const comparisonData = [
        { property: 'Price Range', exposed: '₹45–95', flexible: '₹85–150', handmade: '₹120–220', panels: '₹350–800', jali: '₹180–450' },
        { property: 'Thickness', exposed: '20–25mm', flexible: '3mm', handmade: '12–18mm', panels: '18–30mm', jali: '40–100mm' },
        { property: 'Weight', exposed: '35–55', flexible: '6–8', handmade: '15–25', panels: '25–45', jali: '20–40' },
        { property: 'Curves', exposed: '✗', flexible: '✓', handmade: '✗', panels: '✗', jali: '✗' },
        { property: 'Exterior', exposed: '✓', flexible: '✓', handmade: '✓', panels: '✓', jali: '✓' },
        { property: 'Load-Bearing', exposed: '✓', flexible: '✗', handmade: '✗', panels: '✗', jali: '✗' },
        { property: 'Renovation', exposed: '✗', flexible: '✓', handmade: 'Limited', panels: '✗', jali: '✗' },
        { property: 'Fire Rating', exposed: 'A1', flexible: 'A1', handmade: 'A1', panels: 'A1', jali: 'A1' },
    ];

    return (
        <main className="bg-[var(--background)] text-[var(--foreground)] min-h-screen selection:bg-[var(--terracotta)] selection:text-white">

            {/* ━━━ HERO ━━━ */}
            <section className="relative overflow-hidden">
                <motion.div
                    style={{ y: heroY, opacity: heroOpacity }}
                    className="absolute inset-0 z-0"
                >
                    <UrbanClayImage
                        src={heroImage || defaultHeroImage}
                        alt="Selection Guide Hero"
                        fill
                        className="object-cover object-center brightness-[0.35]"
                        priority
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-[#1a1512]/40 via-transparent to-[#1a1512]" />
                </motion.div>

                <div className="max-w-7xl mx-auto px-6 pt-[140px] pb-16 md:pt-[192px] lg:pt-[246px] lg:pb-32 relative z-50">
                    <div className="max-w-4xl mx-auto text-center">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, ease: "easeOut" }}
                            className="relative z-[60]"
                        >
                            <div className="flex justify-center mb-8 opacity-80 text-white">
                                <Breadcrumbs items={[{ name: 'Selection Guide', href: '/guide' }]} />
                            </div>

                            <div className="flex items-center justify-center gap-3 mb-6">
                                <span className="h-[1px] w-6 bg-[var(--terracotta)]" />
                                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-white">Selection Guide</span>
                                <span className="h-[1px] w-6 bg-[var(--terracotta)]" />
                            </div>

                            <h1 className="text-[clamp(2.25rem,1.4rem+4vw,5.5rem)] font-serif !text-white tracking-tighter leading-[0.95] mb-8 drop-shadow-[0_4px_12px_rgba(0,0,0,0.6)]">
                                5 Clay Systems. <br />
                                <span className="italic font-light !text-white">One Right Choice.</span>
                            </h1>

                            <p className="text-lg md:text-[22px] font-light !text-white/90 leading-snug max-w-2xl mx-auto mb-6 drop-shadow-[0_4px_12px_rgba(0,0,0,0.4)]">
                                From ₹45/sqft wirecut to ₹800/sqft rainscreen panels — find the exact system for your project in under 2 minutes.
                            </p>

                            {/* Quick stat bar */}
                            <div className="flex flex-wrap items-center justify-center gap-6 md:gap-10 mb-12 text-white/70">
                                <div className="text-center">
                                    <div className="text-2xl md:text-3xl font-serif text-white">5</div>
                                    <div className="text-[10px] uppercase tracking-[0.15em] font-bold">Systems</div>
                                </div>
                                <div className="w-px h-8 bg-white/20 hidden md:block" />
                                <div className="text-center">
                                    <div className="text-2xl md:text-3xl font-serif text-white">₹45</div>
                                    <div className="text-[10px] uppercase tracking-[0.15em] font-bold">Starting/sqft</div>
                                </div>
                                <div className="w-px h-8 bg-white/20 hidden md:block" />
                                <div className="text-center">
                                    <div className="text-2xl md:text-3xl font-serif text-white">A1</div>
                                    <div className="text-[10px] uppercase tracking-[0.15em] font-bold">Fire Rated</div>
                                </div>
                                <div className="w-px h-8 bg-white/20 hidden md:block" />
                                <div className="text-center">
                                    <div className="text-2xl md:text-3xl font-serif text-white">50+</div>
                                    <div className="text-[10px] uppercase tracking-[0.15em] font-bold">Year Lifespan</div>
                                </div>
                            </div>

                            <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-4">
                                <Link
                                    href="#systems"
                                    className="bg-[var(--terracotta)] text-white h-[56px] px-10 rounded-full font-semibold text-base tracking-[0.3px] shadow-lg hover:shadow-xl hover:bg-[#a85638] transition-all active:scale-95 flex items-center justify-center w-full sm:w-auto"
                                >
                                    Explore All 5 Systems ↓
                                </Link>
                                <Link
                                    href="#comparison"
                                    className="bg-transparent text-white h-[56px] px-10 rounded-full border border-white/20 font-semibold text-base hover:bg-white/10 transition-all active:scale-95 flex items-center justify-center w-full sm:w-auto backdrop-blur-sm"
                                >
                                    Quick Comparison Table
                                </Link>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* ━━━ 5 SYSTEM CARDS ━━━ */}
            <section id="systems" className="py-16 md:py-28 relative z-10 scroll-mt-24">
                <div className="max-w-7xl mx-auto px-4 md:px-6">
                    <div className="text-center mb-16 md:mb-24">
                        <span className="text-[var(--terracotta)] text-[10px] font-black uppercase tracking-[0.2em] mb-4 block">Complete Clay Facade Range</span>
                        <h2 className="text-[clamp(1.75rem,1.2rem+2.8vw,3.5rem)] font-serif text-[var(--foreground)] mb-4">Every System. Every Spec.</h2>
                        <p className="text-[var(--foreground)]/60 max-w-lg mx-auto">Pick the right clay system based on your budget, application, and design intent.</p>
                    </div>

                    <div className="space-y-20 md:space-y-32">
                        {systemCards.map((system, idx) => (
                            <motion.div
                                key={system.id}
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-100px" }}
                                transition={{ duration: 0.6, ease: "easeOut" }}
                                className={`flex flex-col md:flex-row gap-8 md:gap-16 items-stretch ${idx % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}
                            >
                                {/* Image */}
                                <div className="flex-1 relative aspect-[4/5] md:aspect-[3/4] w-full rounded-2xl md:rounded-3xl overflow-hidden group shadow-2xl">
                                    <UrbanClayImage
                                        src={system.image}
                                        alt={system.title}
                                        fill
                                        className="object-cover transition-transform duration-1000 group-hover:scale-105"
                                    />
                                    {/* Price badge */}
                                    <div className="absolute top-4 left-4 md:top-6 md:left-6 bg-white/95 backdrop-blur-sm rounded-xl px-4 py-2.5 shadow-lg">
                                        <div className="text-[10px] uppercase tracking-[0.15em] font-bold text-[var(--foreground)]/50 mb-0.5">From</div>
                                        <div className="text-lg font-serif font-bold text-[var(--foreground)]">{system.price.split('–')[0]}/sqft</div>
                                    </div>
                                    {/* Tag */}
                                    <div className="absolute bottom-4 left-4 md:bottom-6 md:left-6">
                                        <span className="bg-black/70 backdrop-blur-sm text-white text-[10px] font-bold uppercase tracking-[0.15em] px-3 py-1.5 rounded-full">
                                            {system.tag}
                                        </span>
                                    </div>
                                </div>

                                {/* Content */}
                                <div className="flex-1 flex flex-col justify-center py-2 md:py-8">
                                    <div className="flex items-center gap-4 mb-4">
                                        <span className="text-[var(--terracotta)] font-serif text-5xl md:text-6xl font-light opacity-30">0{idx + 1}</span>
                                    </div>

                                    <h3 className="text-3xl md:text-4xl font-serif mb-2 text-[var(--foreground)]">{system.title}</h3>
                                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--terracotta)] mb-6">{system.tag}</p>

                                    <p className="text-[var(--foreground)]/70 leading-relaxed text-base md:text-lg font-light mb-8 border-l-2 border-[var(--terracotta)]/30 pl-5">
                                        {system.description}
                                    </p>

                                    {/* Quick specs */}
                                    <div className="grid grid-cols-3 gap-4 mb-8 p-4 bg-[var(--foreground)]/[0.03] rounded-xl">
                                        <div>
                                            <div className="text-[10px] uppercase tracking-[0.12em] font-bold text-[var(--foreground)]/40 mb-1">Price</div>
                                            <div className="text-sm font-semibold text-[var(--foreground)]">{system.price}</div>
                                        </div>
                                        <div>
                                            <div className="text-[10px] uppercase tracking-[0.12em] font-bold text-[var(--foreground)]/40 mb-1">Thickness</div>
                                            <div className="text-sm font-semibold text-[var(--foreground)]">{system.thickness}</div>
                                        </div>
                                        <div>
                                            <div className="text-[10px] uppercase tracking-[0.12em] font-bold text-[var(--foreground)]/40 mb-1">Weight</div>
                                            <div className="text-sm font-semibold text-[var(--foreground)]">{system.weight}</div>
                                        </div>
                                    </div>

                                    {/* Best for */}
                                    <div className="mb-8">
                                        <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-[var(--terracotta)] mb-4">Best For</h4>
                                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                            {system.bestFor.map(f => (
                                                <li key={f} className="text-sm text-[var(--foreground)]/70 flex items-center gap-2.5">
                                                    <span className="w-1.5 h-1.5 rounded-full bg-[var(--terracotta)] shrink-0" />
                                                    {f}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>

                                    <Link
                                        href={system.link}
                                        className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--terracotta)] hover:gap-4 transition-all group/link"
                                    >
                                        View {system.title} Collection
                                        <span className="transition-transform group-hover/link:translate-x-1">→</span>
                                    </Link>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ━━━ FULL COMPARISON TABLE ━━━ */}
            <section id="comparison" className="py-16 md:py-28 bg-[#1a1512] text-white rounded-t-[2rem] md:rounded-t-[3rem] relative overflow-hidden scroll-mt-24">
                {/* Noise texture */}
                <div className="absolute inset-0 opacity-[0.06] pointer-events-none" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }} />

                <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10">
                    <div className="text-center mb-16">
                        <span className="text-[var(--terracotta)] text-[10px] font-black uppercase tracking-[0.2em] mb-4 block">At a Glance</span>
                        <h2 className="text-[clamp(1.75rem,1.2rem+2.8vw,3.5rem)] font-serif text-white mb-4">
                            Full Spec Comparison
                        </h2>
                        <p className="text-white/50 max-w-lg mx-auto">All 5 systems side-by-side. Choose based on specs, not guesswork.</p>
                    </div>

                    <div className="bg-white/[0.05] border border-white/10 rounded-2xl overflow-hidden backdrop-blur-sm">
                        <div className="overflow-x-auto">
                            <table className="w-full text-left text-sm min-w-[700px]">
                                <thead>
                                    <tr className="border-b border-white/10">
                                        <th className="py-5 px-5 font-serif text-base font-medium text-white/60 w-[18%]">Spec</th>
                                        <th className="py-5 px-4 font-bold text-[var(--terracotta)] text-center w-[16.4%]">Exposed<br /><span className="font-normal text-white/40 text-xs">Wirecut</span></th>
                                        <th className="py-5 px-4 font-bold text-white/90 text-center w-[16.4%]">Flexible<br /><span className="font-normal text-white/40 text-xs">3mm Tile</span></th>
                                        <th className="py-5 px-4 font-bold text-white/90 text-center w-[16.4%]">Handmade<br /><span className="font-normal text-white/40 text-xs">Artisan</span></th>
                                        <th className="py-5 px-4 font-bold text-white/90 text-center w-[16.4%]">Panels<br /><span className="font-normal text-white/40 text-xs">Rainscreen</span></th>
                                        <th className="py-5 px-4 font-bold text-white/90 text-center w-[16.4%]">Jali<br /><span className="font-normal text-white/40 text-xs">Perforated</span></th>
                                    </tr>
                                </thead>
                                <tbody className="text-white/70">
                                    {comparisonData.map((row, i) => (
                                        <tr key={row.property} className={i < comparisonData.length - 1 ? 'border-b border-white/5' : ''}>
                                            <td className="py-4 px-5 font-medium text-white/80">{row.property}</td>
                                            <td className="py-4 px-4 text-center">{row.exposed}</td>
                                            <td className="py-4 px-4 text-center">{row.flexible}</td>
                                            <td className="py-4 px-4 text-center">{row.handmade}</td>
                                            <td className="py-4 px-4 text-center">{row.panels}</td>
                                            <td className="py-4 px-4 text-center">{row.jali}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* Visible FAQs matching Guide FAQPage Schema */}
                    <div className="mt-20 pt-14 border-t border-white/10 max-w-4xl mx-auto">
                        <h3 className="text-2xl md:text-3xl font-serif text-white mb-8 text-center">
                            Selection &amp; Specification Questions
                        </h3>
                        <div className="space-y-4">
                            {[
                                {
                                    q: 'Which UrbanClay terracotta system is lightest for existing walls and curves?',
                                    a: '3mm Flexible Brick Tiles weigh just 6–8 kg/m² (90% lighter than full clay brick) and wrap around circular columns down to 30cm radius using polymer tile adhesive.',
                                },
                                {
                                    q: 'What is the price range across all 5 UrbanClay clay facade systems?',
                                    a: 'Wirecut Exposed Bricks start at ₹45–₹95/sqft, Flexible Brick Tiles ₹85–₹150/sqft, Handmade Brick Tiles ₹120–₹220/sqft, Terracotta Jali ₹180–₹450/sqft, and Terracotta Rainscreen Panels ₹350–₹800/sqft.',
                                },
                                {
                                    q: 'Which clay facade system qualifies for high-rise commercial towers and LEED/IGBC credits?',
                                    a: 'Ventilated Terracotta Facade Panels use dry mechanical aluminium clipping with a ventilated thermal cavity, carrying Class A1 fire safety and contributing to IGBC/LEED energy and regional material credits.',
                                },
                            ].map((item, idx) => (
                                <details key={idx} open={idx === 0} className="bg-white/[0.04] border border-white/10 rounded-2xl p-5">
                                    <summary className="cursor-pointer font-serif text-lg text-white list-none flex justify-between items-center gap-4">
                                        <span>{item.q}</span>
                                        <span className="text-[var(--terracotta)] text-xl">+</span>
                                    </summary>
                                    <p className="faq-answer mt-3 pt-3 border-t border-white/10 text-sm text-white/75 leading-relaxed">
                                        {item.a}
                                    </p>
                                </details>
                            ))}
                        </div>
                    </div>

                    {/* Bottom CTA */}
                    <div className="mt-16 text-center">
                        <p className="text-white/50 mb-6 text-sm font-light">Still unsure? Get physical samples delivered to compare.</p>
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                            <a
                                href="https://wa.me/918080081951?text=Hi%2C%20I%27m%20an%20architect%20and%20need%20help%20choosing%20the%20right%20clay%20system%20for%20my%20project."
                                target="_blank"
                                rel="noopener noreferrer"
                                className="bg-[var(--terracotta)] text-white h-[56px] px-10 rounded-full font-semibold text-base shadow-lg hover:shadow-xl hover:bg-[#a85638] transition-all active:scale-95 flex items-center justify-center w-full sm:w-auto gap-2"
                            >
                                Request Free Sample Kit
                            </a>
                            <Link
                                href="/products"
                                className="bg-transparent text-white h-[56px] px-10 rounded-full border border-white/20 font-semibold text-base hover:bg-white/10 transition-all active:scale-95 flex items-center justify-center w-full sm:w-auto"
                            >
                                Browse Full Collection
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
}
