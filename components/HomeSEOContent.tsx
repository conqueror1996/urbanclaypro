import React from 'react';
import Link from 'next/link';

export default function HomeSEOContent() {
    return (
        <section className="py-24 bg-[#Fbf9f7] text-[#1a1512] relative overflow-hidden">
            <div className="max-w-[1400px] mx-auto px-6 md:px-12">

                {/* --- HEADER SECTION --- */}
                <div className="max-w-4xl mx-auto text-center mb-20">
                    <span className="text-[var(--terracotta)] text-xs font-bold tracking-[0.25em] uppercase mb-6 block">
                        What We Make
                    </span>
                    <h2 className="text-[clamp(2rem,1.3rem+3vw,3.75rem)] font-serif leading-[1.1] text-[#1a1512] mb-8">
                        Clay Facade Systems for <br className="hidden md:block" />
                        <span className="italic text-[#5d554f]">Every Type of Project</span>
                    </h2>
                    <div className="w-px h-16 bg-[#1a1512]/10 mx-auto"></div>
                </div>

                {/* --- EDITORIAL GRID --- */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 border-t border-[#1a1512]/10 pt-16">

                    {/* LEFT: INTRO NARRATIVE */}
                    <div className="lg:col-span-5">
                        <p className="text-xl md:text-2xl font-serif leading-relaxed text-[#1a1512]">
                            <strong>UrbanClay®</strong> manufactures <Link href="/products" className="text-[var(--terracotta)] hover:underline decoration-1 underline-offset-4">terracotta tiles</Link>, exposed brick, flexible cladding, and facade panels at our facility in India.
                        </p>
                        <p className="mt-6 text-[#5d554f] leading-loose">
                            18 years in production. 700+ projects delivered. We supply architects, developers, and homeowners across 100+ Indian cities — with samples shipped in 48 hours.
                        </p>
                    </div>

                    {/* RIGHT: DETAILS GRID */}
                    <div className="lg:col-span-7 grid md:grid-cols-2 gap-12">

                        {/* Column 1: Core Offerings */}
                        <div>
                            <h3 className="text-sm font-bold uppercase tracking-widest mb-6 text-[var(--terracotta)]">Products</h3>
                            <ul className="space-y-6">
                                <li className="group">
                                    <strong className="block text-lg font-serif mb-1 group-hover:text-[var(--terracotta)] transition-colors">Flexible Brick Tiles</strong>
                                    <span className="text-sm text-[#5d554f] leading-relaxed">3mm thin. Wraps curves and columns. From ₹85/sqft.</span>
                                </li>
                                <li className="group">
                                    <strong className="block text-lg font-serif mb-1 group-hover:text-[var(--terracotta)] transition-colors">Exposed Brick</strong>
                                    <span className="text-sm text-[#5d554f] leading-relaxed">Wirecut precision. Zero efflorescence. From ₹45/sqft.</span>
                                </li>
                                <li className="group">
                                    <strong className="block text-lg font-serif mb-1 group-hover:text-[var(--terracotta)] transition-colors">Terracotta Panels</strong>
                                    <span className="text-sm text-[#5d554f] leading-relaxed">Rainscreen facade systems for high-rise. From ₹350/sqft.</span>
                                </li>
                                <li className="group">
                                    <strong className="block text-lg font-serif mb-1 group-hover:text-[var(--terracotta)] transition-colors">Terracotta Jaali</strong>
                                    <span className="text-sm text-[#5d554f] leading-relaxed">Perforated screens for ventilation, privacy, and light control.</span>
                                </li>
                            </ul>
                        </div>

                        {/* Column 2: Why Choose Us */}
                        <div>
                            <h3 className="text-sm font-bold uppercase tracking-widest mb-6 text-[var(--terracotta)]">Why UrbanClay</h3>
                            <ul className="space-y-6">
                                <li className="border-b border-[#1a1512]/5 pb-6 last:border-0 last:pb-0">
                                    <div className="flex items-baseline gap-3 mb-2">
                                        <span className="text-[var(--terracotta)] text-xs">01</span>
                                        <strong className="text-base font-bold">3–5 Day Delivery</strong>
                                    </div>
                                    <p className="text-sm text-[#5d554f]">Pan-India shipping to 100+ cities. Free samples within 48 hours.</p>
                                </li>
                                <li className="border-b border-[#1a1512]/5 pb-6 last:border-0 last:pb-0">
                                    <div className="flex items-baseline gap-3 mb-2">
                                        <span className="text-[var(--terracotta)] text-xs">02</span>
                                        <strong className="text-base font-bold">Natural Clay, Zero Chemicals</strong>
                                    </div>
                                    <p className="text-sm text-[#5d554f]">100% natural clay. Kiln-fired at 1150°C. Fully recyclable.</p>
                                </li>
                                <li className="border-b border-[#1a1512]/5 pb-6 last:border-0 last:pb-0">
                                    <div className="flex items-baseline gap-3 mb-2">
                                        <span className="text-[var(--terracotta)] text-xs">03</span>
                                        <strong className="text-base font-bold">Architect Support</strong>
                                    </div>
                                    <p className="text-sm text-[#5d554f]">Free samples, spec sheets, CAD details, and site visits.</p>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>

                {/* --- FOOTER NOTE --- */}
                <div className="mt-20 pt-10 border-t border-[#1a1512]/10 text-center">
                    <p className="text-sm text-[#5d554f] max-w-2xl mx-auto">
                        Manufacturing facility in India · 18+ years in production · Supplying architects, developers, and homeowners nationwide.
                    </p>
                </div>

            </div>
        </section>
    );
}
