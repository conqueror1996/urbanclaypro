'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';

const HybridExperience = () => {
    return (
        <section className="relative min-h-[90vh] bg-white overflow-hidden flex items-center">
            {/* Background Narrative Grid */}
            <div className="absolute inset-0 opacity-5 pointer-events-none" 
                 style={{ backgroundImage: 'linear-gradient(to right, #000 1px, transparent 1px), linear-gradient(to bottom, #000 1px, transparent 1px)', backgroundSize: '80px 80px' }} />

            <div className="max-w-[1600px] mx-auto w-full px-4 md:px-12 grid lg:grid-cols-12 gap-12 items-center relative z-10 py-24">
                
                {/* Visual Anchor: The Future Facade */}
                <div className="lg:col-span-1 border-l border-white/10 h-full hidden lg:block" />

                <div className="lg:col-span-5 space-y-12">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <span className="inline-block px-5 py-2 rounded-full bg-blue-500/5 border border-blue-500/20 text-blue-500 text-[10px] sm:text-[11px] font-black uppercase tracking-[0.4em] mb-8">
                            A New Architectural DNA
                        </span>
                        
                        <h2 className="font-serif text-[#121417] mb-8 leading-[0.85] tracking-tighter" style={{ fontSize: 'clamp(2.5rem, 1.5rem + 4.5vw, 6rem)' }}>
                            The Skin of <br/>
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-400 italic font-light">Tomorrow.</span>
                        </h2>

                        <p className="text-xl md:text-2xl text-slate-500 font-light leading-relaxed max-w-xl mb-12">
                            A radical synthesis of molecular clay and high-tension polymers. Engineered for curvature, designed for eternity.
                        </p>

                        <div className="flex flex-wrap gap-12 pt-8 border-t border-slate-100">
                            <div>
                                <span className="block text-4xl font-light text-[#121417] mb-2">0.8<span className="text-sm ml-1 opacity-40">mm</span></span>
                                <span className="text-[10px] uppercase tracking-[0.3em] text-blue-600 font-bold">Ultra-Thin</span>
                            </div>
                            <div>
                                <span className="block text-4xl font-light text-[#121417] mb-2">12<span className="text-sm ml-1 opacity-40">%</span></span>
                                <span className="text-[10px] uppercase tracking-[0.3em] text-blue-600 font-bold">Flexibility</span>
                            </div>
                            <div>
                                <span className="block text-4xl font-light text-[#121417] mb-2">A1</span>
                                <span className="text-[10px] uppercase tracking-[0.3em] text-slate-400 font-bold">Fire Spec</span>
                            </div>
                        </div>
                    </motion.div>
                </div>

                {/* The "WOW" Image Section */}
                <div className="lg:col-span-6 relative group">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, x: 50 }}
                        whileInView={{ opacity: 1, scale: 1, x: 0 }}
                        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                        className="relative aspect-[4/5] md:aspect-square rounded-2xl overflow-hidden shadow-2xl border border-white/5"
                    >
                        <Image 
                            src="/images/hybrid-facade-hero.jpg"
                            alt="UrbanClay Engineered Stone Facade — Cultured Stone Cladding on Modern Villa"
                            fill
                            className="object-cover group-hover:scale-105 transition-transform duration-[3s] ease-out"
                        />
                        
                        {/* Interactive Overlay Elements */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60" />
                        
                        <div className="absolute bottom-12 left-12 right-12">
                             <div className="flex items-center gap-4 mb-4">
                                <div className="w-12 h-px bg-white/60" />
                                <span className="text-[10px] uppercase tracking-[0.4em] text-white">Detail View: Series 09 Hybrid cladding</span>
                             </div>
                             <p className="text-sm text-white/60 italic font-light">Captured: High-rise commercial core, Mumbai.</p>
                        </div>

                        {/* Floating Tech Marker */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                             <div className="w-24 h-24 border border-blue-500/20 rounded-full animate-ping" />
                             <div className="absolute inset-0 flex items-center justify-center">
                                 <div className="w-2 h-2 bg-blue-500 rounded-full shadow-[0_0_20px_rgba(59,130,246,0.8)]" />
                             </div>
                        </div>
                    </motion.div>
                    
                    {/* Floating Caption */}
                    <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl border border-slate-100 shadow-2xl hidden md:block max-w-[240px]">
                        <p className="text-[11px] leading-relaxed text-slate-500 font-light">
                            <strong className="text-[#121417] block mb-1 uppercase tracking-widest text-[10px]">Material Fusion</strong>
                            Traditional clay minerals fused with reinforced fibers at 1300°C under vacuum carbon compression.
                        </p>
                    </div>
                </div>
            </div>
            
            {/* Bottom Accent */}
            <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/5 to-transparent" />
        </section>
    );
};

export default HybridExperience;
