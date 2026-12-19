import React from 'react';
import Link from 'next/link';
import { CLASSIC_HOMEPAGE_FAQS, HYBRID_HOMEPAGE_FAQS } from '@/lib/seo-faqs';

interface HomeSEOContentProps {
    range?: 'clay' | 'hybrid';
}

export default function HomeSEOContent({ range = 'clay' }: HomeSEOContentProps) {
    const isModern = range === 'hybrid';
    const stonePrefix = isModern ? '/stone-series' : '';
    const faqs = isModern ? HYBRID_HOMEPAGE_FAQS : CLASSIC_HOMEPAGE_FAQS;

    const cities = isModern
        ? ['Mumbai', 'Delhi', 'Bengaluru', 'Hyderabad', 'Chennai', 'Pune', 'Ahmedabad', 'Kolkata', 'Goa', 'Nagpur', 'Nashik', 'Aurangabad']
        : ['Mumbai', 'Delhi', 'Bengaluru', 'Hyderabad', 'Chennai', 'Pune', 'Ahmedabad', 'Kolkata', 'Goa', 'Jaipur', 'Kochi', 'Chandigarh'];

    return (
        <section className="py-20 md:py-28 bg-[var(--background)] text-[var(--foreground)] border-t border-[var(--line)] relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* ── GEO DIRECT ANSWER BLOCK (AI Citation Target) ── */}
                <article className="bg-white/70 border border-[var(--line)] rounded-3xl p-8 md:p-12 mb-16 shadow-sm">
                    <span className="text-[var(--terracotta)] text-[10px] font-black tracking-[0.22em] uppercase mb-4 block">
                        {isModern ? 'Engineered Concrete Stone Summary' : 'Architectural Clay Systems Summary'}
                    </span>
                    <h2 className="text-2xl md:text-4xl font-serif text-[var(--ink)] mb-5 leading-tight">
                        {isModern
                            ? 'What Is UrbanClay® Stone Series Engineered Stone Cladding?'
                            : 'Why Architects Specify UrbanClay® Clay Series Terracotta Cladding'}
                    </h2>
                    <p className="speakable-answer hero-description text-base md:text-lg text-[var(--foreground)]/80 leading-relaxed max-w-4xl font-light mb-8">
                        {isModern
                            ? 'UrbanClay® Stone Series supplies factory-cast engineered concrete stone panels — Cultured Stone (₹110–₹160/sqft), EarthCast Brick Tiles (₹85–₹130/sqft), 8–12mm Flexible Sheet Stone (₹95–₹140/sqft), and Rope Weave 3D Panels (₹140–₹180/sqft). At 60% less weight than quarried natural stone and rated ≥17 MPa compressive strength, panels ship pan-India from Mumbai with zero maintenance and 25+ year UV-stable mineral colour.'
                            : 'UrbanClay® Clay Series supplies high-fired natural clay and terracotta facade systems across India — Wirecut Exposed Bricks (₹45–₹95/sqft), 3mm Flexible Brick Tiles (₹85–₹150/sqft), Handmade Clay Brick Tiles (₹120–₹220/sqft), Terracotta Jali Screens (₹180–₹450/sqft), and Rainscreen Facade Panels (₹350–₹800/sqft). Fired at 1000–1200°C for <6–8% absorption and near-zero efflorescence, clay systems lower cooling loads and eliminate exterior repainting for 50+ years.'}
                    </p>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                        {(isModern
                            ? [
                                { title: 'Cultured Stone', spec: '₹110–₹160/sqft • 25–35mm • 45–55 kg/m²', href: `${stonePrefix}/products/cultured-stone` },
                                { title: 'EarthCast Brick Tile', spec: '₹85–₹130/sqft • 20–28mm • ≥20 MPa', href: `${stonePrefix}/products/concrete-brick-tile` },
                                { title: 'Flexible Sheet Stone', spec: '₹95–₹140/sqft • 8–12mm • Curves 50cm', href: `${stonePrefix}/products/flexible-sheet` },
                                { title: 'Rope Weave 3D Panels', spec: '₹140–₹180/sqft • 30–40mm • Feature Walls', href: `${stonePrefix}/products/rope-weave` },
                            ]
                            : [
                                { title: 'Flexible Brick Tiles', spec: '₹85–₹150/sqft • 3mm • 6–8 kg/m²', href: '/flexible-brick-tiles' },
                                { title: 'Exposed Wirecut Brick', spec: '₹45–₹95/sqft • ≥15 MPa • Low Salt', href: '/exposed-brick' },
                                { title: 'Terracotta Panels', spec: '₹350–₹800/sqft • Rainscreen • LEED/IGBC', href: '/terracotta-panels' },
                                { title: 'Terracotta Jali', spec: '₹180–₹450/sqft • 4–7°C Cooling', href: '/terracotta-jali' },
                            ]
                        ).map(card => (
                            <Link
                                key={card.title}
                                href={card.href}
                                className="group block rounded-2xl border border-[var(--line)] bg-[var(--background)]/50 p-5 hover:border-[var(--terracotta)] transition-all"
                            >
                                <div className="font-serif text-lg font-semibold text-[var(--ink)] group-hover:text-[var(--terracotta)] transition-colors mb-1">
                                    {card.title} →
                                </div>
                                <div className="text-xs text-[var(--foreground)]/65 font-medium">{card.spec}</div>
                            </Link>
                        ))}
                    </div>
                </article>

                {/* ── TECHNICAL BENCHMARK COMPARISON TABLE (10-Year & Spec Citation) ── */}
                <div className="mb-16">
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
                        <div>
                            <span className="text-[var(--terracotta)] text-[10px] font-black uppercase tracking-[0.2em] block mb-2">
                                Specification Benchmark
                            </span>
                            <h2 className="text-2xl md:text-3xl font-serif text-[var(--ink)]">
                                {isModern
                                    ? 'Engineered Stone vs Natural Stone vs ACP (India)'
                                    : 'Clay Cladding vs Exterior Paint vs Natural Stone (India)'}
                            </h2>
                        </div>
                        <Link
                            href={`${stonePrefix}/comparison`}
                            className="text-xs font-bold uppercase tracking-widest text-[var(--terracotta)] hover:underline"
                        >
                            Full Comparison Matrix →
                        </Link>
                    </div>

                    <div className="overflow-x-auto rounded-2xl border border-[var(--line)] bg-white shadow-sm">
                        <table className="w-full text-left text-sm min-w-[640px]">
                            <thead>
                                <tr className="border-b border-[var(--line)] bg-[var(--sand)]/60">
                                    <th className="py-4 px-5 font-bold uppercase text-[10px] tracking-wider text-[var(--foreground)]/60">Material</th>
                                    <th className="py-4 px-4 font-bold uppercase text-[10px] tracking-wider text-[var(--foreground)]/60">Supply Price / sqft</th>
                                    <th className="py-4 px-4 font-bold uppercase text-[10px] tracking-wider text-[var(--foreground)]/60">Dead Load</th>
                                    <th className="py-4 px-4 font-bold uppercase text-[10px] tracking-wider text-[var(--foreground)]/60">10-Year Cost (100 sqft)</th>
                                    <th className="py-4 px-4 font-bold uppercase text-[10px] tracking-wider text-[var(--foreground)]/60">Lifespan & Care</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[var(--line)]/60">
                                {(isModern
                                    ? [
                                        ['UrbanClay Cultured Stone', '₹110–₹160', '45–55 kg/m²', '₹13,000', '25–50 yrs · Zero sealing', true],
                                        ['UrbanClay EarthCast Brick', '₹85–₹130', '38–48 kg/m²', '₹10,500', '25–50 yrs · Zero efflorescence', true],
                                        ['UrbanClay Flexible Sheet', '₹95–₹140', '12–18 kg/m²', '₹11,500', '25+ yrs · Wraps curves (50cm)', true],
                                        ['Quarried Natural Stone', '₹200–₹2,000', '60–110 kg/m²', '₹45,000+', 'Needs chemical sealing every 3yr', false],
                                        ['ACP / HPL Cladding', '₹150–₹350', '5–8 kg/m²', '₹25,000', '15–20 yrs · Fading & panel cleaning', false],
                                    ]
                                    : [
                                        ['Wirecut Exposed Brick', '₹45–₹95', '35–55 kg/m²', '₹7,000', '50+ yrs · Zero maintenance', true],
                                        ['Flexible Brick Tile (3mm)', '₹85–₹150', '6–8 kg/m²', '₹11,500', '30+ yrs · Direct over plaster', true],
                                        ['Handmade Brick Tile', '₹120–₹220', '15–40 kg/m²', '₹16,000', '50+ yrs · Artisan heritage texture', true],
                                        ['Exterior Weathercoat Paint', '₹15–₹30', '—', '₹7,500+', 'Repaint every 5 years ongoing', false],
                                        ['Quarried Natural Stone', '₹200–₹2,000', '60–110 kg/m²', '₹45,000+', 'Heavy anchors + periodic sealing', false],
                                    ]
                                ).map(([mat, price, load, tenYr, life, highlight], idx) => (
                                    <tr key={idx} className={highlight ? 'bg-[var(--terracotta)]/[0.04]' : ''}>
                                        <td className="py-4 px-5 font-semibold text-[var(--ink)]">{mat}</td>
                                        <td className="py-4 px-4 font-mono text-xs">{price}</td>
                                        <td className="py-4 px-4 text-xs text-[var(--foreground)]/70">{load}</td>
                                        <td className="py-4 px-4 font-semibold text-[var(--terracotta)]">{tenYr}</td>
                                        <td className="py-4 px-4 text-xs text-[var(--foreground)]/75">{life}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* ── VISIBLE FAQ SECTION (100% Parity with FAQPage Schema) ── */}
                <div className="mb-16">
                    <div className="mb-8">
                        <span className="text-[var(--terracotta)] text-[10px] font-black uppercase tracking-[0.2em] block mb-2">
                            Frequently Asked Technical Questions
                        </span>
                        <h2 className="text-2xl md:text-3xl font-serif text-[var(--ink)]">
                            {isModern ? 'Engineered Stone Selection & Installation FAQ' : 'Terracotta & Clay Cladding Technical FAQ'}
                        </h2>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                        {faqs.map((item, idx) => (
                            <details
                                key={idx}
                                open={idx < 2}
                                className="group rounded-2xl border border-[var(--line)] bg-white p-5 transition-all"
                            >
                                <summary className="cursor-pointer list-none font-serif text-base md:text-lg font-medium text-[var(--ink)] flex items-start justify-between gap-4">
                                    <span>{item.question}</span>
                                    <span className="text-[var(--terracotta)] font-sans text-lg leading-none shrink-0">+</span>
                                </summary>
                                <p className="faq-answer mt-3 pt-3 border-t border-[var(--line)]/60 text-sm text-[var(--foreground)]/75 leading-relaxed">
                                    {item.answer}
                                </p>
                            </details>
                        ))}
                    </div>
                </div>

                {/* ── PAN-INDIA DELIVERY HUBS ── */}
                <div className="pt-8 border-t border-[var(--line)] flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div>
                        <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[var(--foreground)]/45 block mb-2">
                            Pan-India Specification & Dispatch Hubs
                        </span>
                        <div className="flex flex-wrap gap-2">
                            {cities.map(city => {
                                const slug = city.toLowerCase().replace(/\s+/g, '');
                                return (
                                    <Link
                                        key={city}
                                        href={`${stonePrefix}/${slug}`}
                                        className="px-3 py-1 rounded-full text-xs border border-[var(--line)] bg-white hover:border-[var(--terracotta)] hover:text-[var(--terracotta)] transition-colors"
                                    >
                                        {city}
                                    </Link>
                                );
                            })}
                        </div>
                    </div>
                    <div className="shrink-0 flex gap-3">
                        <Link
                            href={`${stonePrefix}/guide`}
                            className="px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider border border-[var(--line)] bg-white hover:border-[var(--terracotta)] transition-colors"
                        >
                            Selection Guide
                        </Link>
                        <Link
                            href={`${stonePrefix}/architects`}
                            className="px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider bg-[var(--terracotta)] text-white hover:opacity-90 transition-opacity"
                        >
                            For Architects →
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
}
