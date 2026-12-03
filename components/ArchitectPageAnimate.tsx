'use client';

import React, { useState } from 'react';
import UrbanClayImage from '@/components/UrbanClayImage';
import Link from 'next/link';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import Breadcrumbs from '@/components/Breadcrumbs';
import SampleModal from '@/components/SampleModal';
import { useSampleBox } from '@/context/SampleContext';

interface ArchitectPageAnimateProps {
    heroImage?: string | null;
}

/* ─── PROOF DATA: Real projects for social proof ─── */
const FEATURED_PROJECTS = [
    {
        title: 'Highrise Residential Complex',
        location: 'Mumbai, Maharashtra',
        firm: 'Leading Architecture Studio',
        product: 'Terracotta Rainscreen Panels',
        area: '12,000 sq.ft',
        image: '/images/premium-terracotta-facade.webp',
        href: '/projects',
    },
    {
        title: 'Commercial Office Tower',
        location: 'Bengaluru, Karnataka',
        firm: 'Design Collective',
        product: 'Flexible Brick Tiles',
        area: '8,500 sq.ft',
        image: '/images/commercial-facade-cladding.webp',
        href: '/projects',
    },
    {
        title: 'Boutique Hotel Facade',
        location: 'Goa',
        firm: 'Coastal Architecture Firm',
        product: 'Handmade Cladding Tiles',
        area: '4,200 sq.ft',
        image: '/images/engineered-facade-masterpiece.webp',
        href: '/projects',
    },
];

/* ─── PRODUCT QUICK-BROWSE DATA ─── */
const PRODUCT_CATEGORIES = [
    {
        title: 'Flexible Brick Tiles',
        tagline: 'Ultra-thin 3mm clay. Curves, columns, anything.',
        image: '/images/megamenu/menu_flexible_brick_1775251589486.webp',
        href: '/flexible-brick-tiles',
        priceFrom: '85',
    },
    {
        title: 'Terracotta Panels',
        tagline: 'Rainscreen facade. Built for high-rise.',
        image: '/images/megamenu/menu_terracotta_panel_1775251606050.webp',
        href: '/terracotta-panels',
        priceFrom: '120',
    },
    {
        title: 'Exposed Bricks',
        tagline: 'Authentic masonry. Zero maintenance.',
        image: '/images/megamenu/menu_exposed_brick_smooth_1775251795568.webp',
        href: '/exposed-brick',
        priceFrom: '65',
    },
    {
        title: 'Handmade Cladding',
        tagline: 'Artisan-crafted. No two tiles alike.',
        image: '/images/megamenu/menu_handmade_brick_1775251638671.webp',
        href: '/handmade-brick-tiles',
        priceFrom: '95',
    },
    {
        title: 'Terracotta Jaali',
        tagline: 'Breathable screens. Light + privacy.',
        image: '/images/megamenu/menu_terracotta_jaali_1775251656687.webp',
        href: '/terracotta-jali',
        priceFrom: '110',
    },
];

/* ─── HOW IT WORKS STEPS ─── */
const STEPS = [
    {
        num: '01',
        title: 'Share Your Vision',
        desc: 'Send us your elevation drawing, mood board, or just a reference photo. We\'ll recommend the right product, pattern, and finish for your project.',
        icon: (
            <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.41a2.25 2.25 0 013.182 0l2.909 2.91m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
            </svg>
        ),
    },
    {
        num: '02',
        title: 'Get Samples Delivered',
        desc: 'We ship 3–5 actual tile samples to your office within 48 hours. Free of charge, anywhere in India.',
        icon: (
            <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
            </svg>
        ),
    },
    {
        num: '03',
        title: 'We Support Installation',
        desc: 'Our technical team provides fixing details, CAD drawings, site visits, and installation guidance until project completion.',
        icon: (
            <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M11.42 15.17l-5.92-5.92a2.12 2.12 0 113 3l5.92 5.92m0 0l3.53 3.53a2.12 2.12 0 003-3l-3.54-3.54m0 0L19.5 9m-7.08 6.17L9 12.75" />
            </svg>
        ),
    },
];


export default function ArchitectPageAnimate({ heroImage }: ArchitectPageAnimateProps) {
    const { scrollY } = useScroll();
    const smoothScrollY = useSpring(scrollY, { damping: 40, stiffness: 180 });
    const heroY = useTransform(smoothScrollY, [0, 500], [0, 150]);
    const heroOpacity = useTransform(smoothScrollY, [0, 400], [1, 0.4]);

    const defaultHeroImage = '/images/architect-hero-confidence.webp';
    const [sampleModalOpen, setSampleModalOpen] = useState(false);
    const { setBoxOpen } = useSampleBox();

    const openWhatsApp = () => {
        window.open(
            `https://wa.me/918080081951?text=${encodeURIComponent(
                "Hi UrbanClay, I'm an architect looking for facade samples for my project. Can we connect?"
            )}`,
            '_blank'
        );
    };

    return (
        <main className="relative z-10">
            <SampleModal isOpen={sampleModalOpen} onClose={() => setSampleModalOpen(false)} />

            {/* ════════════════════════════════════════════════════
                SECTION 1: HERO — Trust + One Clear CTA
            ════════════════════════════════════════════════════ */}
            <section className="relative overflow-hidden">
                <motion.div style={{ y: heroY, opacity: heroOpacity }} className="absolute inset-0 z-0">
                    <UrbanClayImage
                        src={heroImage || defaultHeroImage}
                        alt="UrbanClay delivered facade project"
                        fill
                        sizes="100vw"
                        className="object-cover object-center brightness-[0.35]"
                        priority
                    />
                </motion.div>

                <div className="max-w-7xl mx-auto px-6 pt-[140px] pb-16 md:pt-[192px] lg:pt-[246px] lg:pb-32 relative z-50">
                    <div className="max-w-3xl">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                            className="relative z-[60]"
                        >
                            <div className="mb-8 opacity-80 text-white">
                                <Breadcrumbs items={[{ name: 'For Architects', href: '/architects' }]} />
                            </div>

                            <h1 className="text-[clamp(2.5rem,1.5rem+4.5vw,5rem)] font-serif !text-white tracking-tight leading-[1.05] mb-6 drop-shadow-[0_4px_12px_rgba(0,0,0,0.6)]">
                                Specify with<br />
                                <span className="italic font-light">Confidence</span>
                            </h1>

                            <p className="text-lg md:text-xl font-light !text-white/90 leading-relaxed max-w-xl mb-10 drop-shadow-[0_4px_12px_rgba(0,0,0,0.4)]">
                                Free samples, technical specs & on-site support — delivered to your studio in 48 hours.
                            </p>

                            <div className="flex flex-col sm:flex-row items-start gap-4">
                                <button
                                    onClick={() => setSampleModalOpen(true)}
                                    className="bg-[var(--terracotta)] text-white h-[56px] px-10 rounded-full font-bold text-sm tracking-wide shadow-lg hover:shadow-xl hover:bg-[#a85638] transition-all active:scale-95 flex items-center justify-center gap-2 w-full sm:w-auto"
                                >
                                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" /></svg>
                                    Get Your Project Kit
                                </button>
                                <button
                                    onClick={openWhatsApp}
                                    className="bg-white/10 backdrop-blur-sm text-white h-[56px] px-8 rounded-full border border-white/20 font-semibold text-sm hover:bg-white/20 transition-all active:scale-95 flex items-center justify-center gap-2 w-full sm:w-auto"
                                >
                                    <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" /></svg>
                                    Chat on WhatsApp
                                </button>
                            </div>

                            {/* Trust micro-stats */}
                            <div className="mt-12 flex flex-wrap gap-8 text-white/70 text-sm">
                                <div><span className="text-white font-bold text-2xl block">500+</span>Projects delivered</div>
                                <div><span className="text-white font-bold text-2xl block">48hr</span>Sample delivery</div>
                                <div><span className="text-white font-bold text-2xl block">18+</span>Years experience</div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>


            {/* ════════════════════════════════════════════════════
                SECTION 2: PROOF — "Architects Who Built With Us"
            ════════════════════════════════════════════════════ */}
            <section className="py-20 md:py-28 bg-[var(--background)] relative z-20">
                <div className="max-w-7xl mx-auto px-6">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="mb-12 md:mb-16"
                    >
                        <span className="text-[var(--terracotta)] font-bold tracking-[0.2em] uppercase text-[10px] md:text-xs mb-3 block">Field Evidence</span>
                        <h2 className="text-[clamp(1.75rem,1.2rem+2.5vw,3rem)] font-serif text-[var(--ink)] mb-4">
                            Architects Who Built With Us
                        </h2>
                        <p className="text-[var(--foreground)]/60 text-base md:text-lg max-w-xl leading-relaxed">
                            Real projects. Real facades. See what your peers are specifying.
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
                        {FEATURED_PROJECTS.map((project, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1, duration: 0.6 }}
                            >
                                <Link href={project.href} className="group block">
                                    <div className="aspect-[4/3] rounded-2xl overflow-hidden relative mb-4">
                                        <UrbanClayImage
                                            src={project.image}
                                            alt={project.title}
                                            fill
                                            sizes="(max-width: 768px) 100vw, 33vw"
                                            className="object-cover transition-transform duration-700 group-hover:scale-105"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                                        <div className="absolute bottom-4 left-4 right-4">
                                            <span className="inline-block bg-white/90 backdrop-blur-sm text-[var(--ink)] text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full">
                                                {project.product}
                                            </span>
                                        </div>
                                    </div>
                                    <h3 className="font-bold text-[var(--ink)] text-lg mb-1 group-hover:text-[var(--terracotta)] transition-colors">{project.title}</h3>
                                    <p className="text-sm text-[var(--foreground)]/50">{project.location} · {project.area}</p>
                                </Link>
                            </motion.div>
                        ))}
                    </div>

                    <div className="mt-10 text-center">
                        <Link href="/projects" className="inline-flex items-center gap-2 text-sm font-bold text-[var(--terracotta)] hover:underline underline-offset-4">
                            View all projects
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                        </Link>
                    </div>
                </div>
            </section>


            {/* ════════════════════════════════════════════════════
                SECTION 3: HOW IT WORKS — 3 Steps, No Mystery
            ════════════════════════════════════════════════════ */}
            <section className="py-20 md:py-28 bg-[#F5F2EE] relative z-20">
                <div className="max-w-7xl mx-auto px-6">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-14 md:mb-20"
                    >
                        <span className="text-[var(--terracotta)] font-bold tracking-[0.2em] uppercase text-[10px] md:text-xs mb-3 block">Simple Process</span>
                        <h2 className="text-[clamp(1.75rem,1.2rem+2.5vw,3rem)] font-serif text-[var(--ink)] mb-4">
                            From Brief to Building — 3 Steps
                        </h2>
                        <p className="text-[var(--foreground)]/60 text-base md:text-lg max-w-xl mx-auto leading-relaxed">
                            No paperwork. No waiting. Just tell us what you need.
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
                        {STEPS.map((step, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.15, duration: 0.6 }}
                                className="relative"
                            >
                                {/* Connector line (desktop only) */}
                                {idx < STEPS.length - 1 && (
                                    <div className="hidden md:block absolute top-12 left-[calc(50%+40px)] right-[-calc(50%-40px)] w-[calc(100%-20px)] h-px bg-[var(--terracotta)]/20" />
                                )}

                                <div className="bg-white rounded-2xl p-8 md:p-10 text-center border border-[var(--line)] shadow-sm hover:shadow-lg transition-shadow duration-500 h-full flex flex-col">
                                    <div className="w-16 h-16 rounded-2xl bg-[var(--terracotta)]/10 text-[var(--terracotta)] flex items-center justify-center mx-auto mb-6">
                                        {step.icon}
                                    </div>
                                    <span className="text-[10px] font-black uppercase tracking-[0.3em] text-[var(--foreground)]/30 mb-3 block">Step {step.num}</span>
                                    <h3 className="text-xl font-bold text-[var(--ink)] mb-3">{step.title}</h3>
                                    <p className="text-sm text-[var(--foreground)]/60 leading-relaxed flex-grow">{step.desc}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>


            {/* ════════════════════════════════════════════════════
                SECTION 4: PRODUCTS AT A GLANCE — Visual Browse
            ════════════════════════════════════════════════════ */}
            <section className="py-20 md:py-28 bg-[var(--background)] relative z-20">
                <div className="max-w-7xl mx-auto px-6">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="mb-12 md:mb-16"
                    >
                        <span className="text-[var(--terracotta)] font-bold tracking-[0.2em] uppercase text-[10px] md:text-xs mb-3 block">Our Range</span>
                        <h2 className="text-[clamp(1.75rem,1.2rem+2.5vw,3rem)] font-serif text-[var(--ink)] mb-4">
                            Products at a Glance
                        </h2>
                        <p className="text-[var(--foreground)]/60 text-base md:text-lg max-w-xl leading-relaxed">
                            Tap any product to see specs, sizes, and colors. Or just ask us — we'll recommend the best fit.
                        </p>
                    </motion.div>

                    {/* Horizontal scroll on mobile, grid on desktop */}
                    <div className="flex md:grid md:grid-cols-5 gap-4 md:gap-5 overflow-x-auto pb-4 md:pb-0 snap-x snap-mandatory scrollbar-hide -mx-6 px-6 md:mx-0 md:px-0">
                        {PRODUCT_CATEGORIES.map((cat, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.08, duration: 0.5 }}
                                className="snap-start shrink-0 w-[200px] md:w-auto"
                            >
                                <Link href={cat.href} className="group block">
                                    <div className="aspect-[3/4] rounded-2xl overflow-hidden relative">
                                        <UrbanClayImage
                                            src={cat.image}
                                            alt={cat.title}
                                            fill
                                            sizes="(max-width: 768px) 200px, 20vw"
                                            className="object-cover transition-transform duration-700 group-hover:scale-105"
                                        />
                                        {/* Dark gradient to hide baked-in image text and ensure readability */}
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
                                        <div className="absolute bottom-0 left-0 right-0 p-4 md:p-5">
                                            <h3 className="font-bold text-white text-[15px] md:text-base mb-1 drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] group-hover:text-[var(--terracotta)] transition-colors">{cat.title}</h3>
                                            <p className="text-white/70 text-[12px] leading-snug mb-1.5 drop-shadow-[0_1px_3px_rgba(0,0,0,0.6)]">{cat.tagline}</p>
                                            <span className="text-[11px] text-white/50">From ₹{cat.priceFrom}/sq.ft</span>
                                        </div>
                                    </div>
                                </Link>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>


            {/* ════════════════════════════════════════════════════
                SECTION 5: FINAL CTA — "Get Your Project Kit"
            ════════════════════════════════════════════════════ */}
            <section className="py-16 md:py-28 bg-[var(--ink)] text-white relative overflow-hidden">
                {/* Grain texture */}
                <div className="absolute inset-0 opacity-[0.08] mix-blend-overlay pointer-events-none"
                    style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")` }}
                />

                <div className="max-w-4xl mx-auto px-6 relative z-10 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7 }}
                    >
                        <h2 className="text-[clamp(2rem,1.5rem+3vw,3.5rem)] font-serif mb-6 leading-tight">
                            Ready to Specify?<br />
                            <span className="italic font-light text-white/80">Get everything in one box.</span>
                        </h2>

                        <p className="text-white/60 text-base md:text-lg max-w-lg mx-auto mb-10 leading-relaxed">
                            We'll send you actual tile samples, a product catalogue, technical spec sheets, and installation guides — free, within 48 hours.
                        </p>

                        {/* What's in the kit */}
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12 max-w-2xl mx-auto">
                            {[
                                { label: 'Tile Samples', icon: '📦' },
                                { label: 'Catalogue', icon: '📖' },
                                { label: 'Tech Specs', icon: '📋' },
                                { label: 'Install Guide', icon: '🔧' },
                            ].map((item, idx) => (
                                <div key={idx} className="bg-white/5 border border-white/10 rounded-xl py-4 px-3">
                                    <div className="text-2xl mb-2">{item.icon}</div>
                                    <span className="text-[11px] font-bold uppercase tracking-wider text-white/70">{item.label}</span>
                                </div>
                            ))}
                        </div>

                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                            <button
                                onClick={() => setSampleModalOpen(true)}
                                className="bg-[var(--terracotta)] text-white h-[56px] px-12 rounded-full font-bold text-sm tracking-wide shadow-lg hover:shadow-xl hover:bg-[#a85638] transition-all active:scale-95 flex items-center justify-center gap-2 w-full sm:w-auto"
                            >
                                Get Your Free Project Kit →
                            </button>
                            <button
                                onClick={openWhatsApp}
                                className="bg-[#25D366] text-white h-[56px] px-8 rounded-full font-bold text-sm shadow-lg hover:shadow-xl hover:bg-[#20bd5a] transition-all active:scale-95 flex items-center justify-center gap-2 w-full sm:w-auto"
                            >
                                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" /></svg>
                                WhatsApp Us Directly
                            </button>
                        </div>

                        <p className="mt-6 text-white/30 text-xs">
                            Free delivery · No obligation · Typically 48-hour dispatch
                        </p>
                    </motion.div>
                </div>
            </section>
        </main>
    );
}
