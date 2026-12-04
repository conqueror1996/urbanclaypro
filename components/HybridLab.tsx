'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';

const HybridExperience = () => {
    return (
        <section className="relative min-h-[80vh] bg-white overflow-hidden flex items-center">
            {/* Background grid */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
                 style={{ backgroundImage: 'linear-gradient(to right, #000 1px, transparent 1px), linear-gradient(to bottom, #000 1px, transparent 1px)', backgroundSize: '80px 80px' }} />

            <div className="max-w-[1600px] mx-auto w-full px-4 md:px-12 grid lg:grid-cols-12 gap-10 items-center relative z-10 py-16 md:py-24">
                
                <div className="lg:col-span-1 hidden lg:block" />

                <div className="lg:col-span-5 space-y-10">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <span className="inline-block px-4 py-1.5 rounded-full bg-[var(--accent-brand)]/10 border border-[var(--accent-brand)]/20 text-[var(--accent-brand)] text-[10px] sm:text-[11px] font-black uppercase tracking-[0.3em] mb-6">
                            Stone Series Range
                        </span>
                        
                        <h2 className="font-serif text-[#121417] mb-6 leading-[0.9] tracking-tighter" style={{ fontSize: 'clamp(2.25rem, 1.5rem + 3.5vw, 4.5rem)' }}>
                            Real Stone Look. <br/>
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#4A6B82] to-[#6B8FA8] italic font-light">No Stone Price.</span>
                        </h2>

                        <p className="text-lg md:text-xl text-slate-500 font-light leading-relaxed max-w-xl mb-10">
                            Engineered stone panels that look and feel like natural stone — but weigh 60% less, cost 70% less, and need zero maintenance. Ever.
                        </p>

                        <div className="flex flex-wrap gap-8 md:gap-12 pt-8 border-t border-slate-100">
                            <div>
                                <span className="block text-3xl md:text-4xl font-light text-[#121417] mb-1">70<span className="text-base ml-0.5 opacity-40">%</span></span>
                                <span className="text-[10px] uppercase tracking-[0.25em] text-[var(--accent-brand)] font-bold">Cheaper Than<br/>Natural Stone</span>
                            </div>
                            <div>
                                <span className="block text-3xl md:text-4xl font-light text-[#121417] mb-1">60<span className="text-base ml-0.5 opacity-40">%</span></span>
                                <span className="text-[10px] uppercase tracking-[0.25em] text-[var(--accent-brand)] font-bold">Lighter<br/>Weight</span>
                            </div>
                            <div>
                                <span className="block text-3xl md:text-4xl font-light text-[#121417] mb-1">₹85<span className="text-base ml-0.5 opacity-40">/sqft</span></span>
                                <span className="text-[10px] uppercase tracking-[0.25em] text-slate-400 font-bold">Starting<br/>Price</span>
                            </div>
                        </div>
                    </motion.div>
                </div>

                {/* Image Section */}
                <div className="lg:col-span-6 relative group">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, x: 50 }}
                        whileInView={{ opacity: 1, scale: 1, x: 0 }}
                        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                        className="relative aspect-[4/5] md:aspect-square rounded-2xl overflow-hidden shadow-2xl"
                    >
                        <Image 
                            src="/images/hybrid-facade-hero.jpg"
                            alt="UrbanClay Engineered Stone Facade — Cultured Stone Cladding on Modern Villa"
                            fill
                            sizes="(max-width: 1024px) 100vw, 50vw"
                            className="object-cover group-hover:scale-105 transition-transform duration-[3s] ease-out"
                        />
                        
                        {/* Gradient overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-60" />
                        
                        <div className="absolute bottom-8 left-8 right-8">
                             <div className="flex items-center gap-3 mb-3">
                                <div className="w-8 h-px bg-white/60" />
                                <span className="text-[10px] uppercase tracking-[0.3em] text-white/80">Cultured Stone Cladding</span>
                             </div>
                             <p className="text-sm text-white/50 font-light">Premium villa, Mumbai — installed in 3 days</p>
                        </div>
                    </motion.div>
                    
                    {/* Floating card */}
                    <div className="absolute -bottom-4 -left-4 bg-white p-5 rounded-xl border border-slate-100 shadow-xl hidden md:block max-w-[220px]">
                        <p className="text-[11px] leading-relaxed text-slate-500 font-light">
                            <strong className="text-[#121417] block mb-1 uppercase tracking-widest text-[10px]">Zero Maintenance</strong>
                            No sealing, no repainting, no fading. UV-stable mineral pigments — guaranteed 25+ years.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default HybridExperience;
