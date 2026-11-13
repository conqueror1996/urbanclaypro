'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { useMaterialRange } from '@/context/MaterialRangeContext';

export default function Sustainability() {
    const { range } = useMaterialRange();

    const isHybrid = range === 'hybrid';

    return (
        <section className={`section-padding relative overflow-hidden transition-colors duration-1000 ${isHybrid ? 'bg-white text-[var(--ink)]' : 'bg-[var(--sand)]'}`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    <div className="relative z-10">
                        <motion.span 
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            className={`${isHybrid ? 'text-blue-400' : 'text-[var(--terracotta)]'} font-semibold tracking-widest uppercase text-[10px] md:text-xs mb-2 block`}
                        >
                            {isHybrid ? 'Future Circularity' : 'Our Responsibility'}
                        </motion.span>
                        <h2 className={`mb-6 md:mb-8 font-extrabold ${isHybrid ? 'text-white' : 'text-[var(--ink)]'}`}>
                            {isHybrid ? (
                                <>Molecular Longevity. <br /> Carbon-Negative Architecture.</>
                            ) : (
                                <>100% Natural. <br /> 1000 Years of Durability.</>
                            )}
                        </h2>
                        <p className={`${isHybrid ? 'text-white/60' : 'text-[var(--ink)]/80'} text-lg md:text-xl leading-relaxed mb-12 font-normal`}>
                            {isHybrid ? (
                                "Hybrid systems redefine the architectural skin. By fusing recycled minerals with high-tension polymers, we create a climate-immune surface that offsets carbon while outperforming traditional masonry."
                            ) : (
                                "Clay is the ultimate circular material. Sourced from the earth and refined by fire, it is designed to outlast the structures it protects. No toxic binders, no plastics—just pure, timeless geology."
                            )}
                        </p>

                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 mb-12">
                            <div>
                                <span className={`block text-2xl md:text-3xl font-serif mb-1 ${isHybrid ? 'text-white' : 'text-[var(--ink)]'}`}>
                                    {isHybrid ? '0%' : 'IGBC'}
                                </span>
                                <span className={`text-[9px] md:text-[10px] uppercase tracking-wider font-black ${isHybrid ? 'text-blue-400' : 'text-[var(--ink)]/60'}`}>
                                    {isHybrid ? 'Carbon Footprint' : 'Platinum Ready'}
                                </span>
                            </div>
                            <div>
                                <span className={`block text-2xl md:text-3xl font-serif mb-1 ${isHybrid ? 'text-white' : 'text-[var(--ink)]'}`}>
                                    {isHybrid ? 'A1' : 'GRIHA'}
                                </span>
                                <span className={`text-[9px] md:text-[10px] uppercase tracking-wider font-black ${isHybrid ? 'text-blue-400' : 'text-[var(--ink)]/60'}`}>
                                    {isHybrid ? 'Fire Rated' : 'Certified'}
                                </span>
                            </div>
                            <div>
                                <span className={`block text-2xl md:text-3xl font-serif mb-1 ${isHybrid ? 'text-white' : 'text-[var(--ink)]'}`}>
                                    {isHybrid ? '100%' : 'Low'}
                                </span>
                                <span className={`text-[9px] md:text-[10px] uppercase tracking-wider font-black ${isHybrid ? 'text-blue-400' : 'text-[var(--ink)]/60'}`}>
                                    {isHybrid ? 'Recyclable' : 'Embodied CO2'}
                                </span>
                            </div>
                            <div>
                                <span className={`block text-2xl md:text-3xl font-serif mb-1 ${isHybrid ? 'text-white' : 'text-[var(--ink)]'}`}>
                                    {isHybrid ? 'UV' : '0%'}
                                </span>
                                <span className={`text-[9px] md:text-[10px] uppercase tracking-wider font-black ${isHybrid ? 'text-blue-400' : 'text-[var(--ink)]/60'}`}>
                                    {isHybrid ? 'Immune' : 'Chemical Waste'}
                                </span>
                            </div>
                        </div>

                        <div className={`p-6 border rounded-2xl backdrop-blur-md ${isHybrid ? 'bg-white/5 border-white/10' : 'bg-white/40 border-white/60'}`}>
                            <h4 className={`text-xs font-bold uppercase tracking-widest mb-2 ${isHybrid ? 'text-white' : 'text-[var(--ink)]'}`}>
                                {isHybrid ? 'Engineered for Indian Extremes' : 'Architectural Standard in India'}
                            </h4>
                            <p className={`text-xs leading-relaxed font-medium ${isHybrid ? 'text-white/40' : 'text-[var(--ink)]/60'}`}>
                                {isHybrid ? (
                                    "Tested against severe coastal salinity and monsoon impact. Hybrid skins maintain zero efflorescence and thermal stability in temperatures up to 50°C."
                                ) : (
                                    "UrbanClay systems are purpose-built for the Indian tropical climate, ensuring zero efflorescence during monsoons and high thermal insulation during extreme summers."
                                )}
                            </p>
                        </div>
                    </div>

                    <div className="relative">
                        <div className={`aspect-square rounded-full overflow-hidden border-[16px] shadow-2xl transition-all duration-1000 ${isHybrid ? 'border-white/5' : 'border-white/50'}`}>
                            <img
                                src={isHybrid ? "/images/hybrid-abstract.png" : "/images/sustainability-abstract.webp"}
                                alt={isHybrid ? "Future circular materials" : "Sustainable clay cycles"}
                                className="w-full h-full object-cover scale-110"
                            />
                        </div>
                        {/* Decorative Leaf */}
                        <div className="absolute top-0 right-0 p-4 bg-[var(--background)] rounded-full shadow-lg">
                            <svg className="w-6 h-6 text-[var(--terracotta)]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>
                        </div>
                    </div>
                </div>
            </div>

            {/* Artistic Background Element */}
            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1/3 aspect-square bg-[var(--terracotta)]/5 rounded-full blur-[120px] pointer-events-none" />
            <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 100, repeat: Infinity, ease: "linear" }}
                className="absolute -right-20 -bottom-20 opacity-[0.03] pointer-events-none"
            >
                <img src="/logo-icon.svg" alt="" className="w-96 h-96" />
            </motion.div>
        </section>
    );
}
