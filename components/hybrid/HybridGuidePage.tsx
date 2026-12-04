'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const PRODUCTS = [
    {
        id: 'cultured-stone',
        name: 'Cultured Stone',
        subtitle: 'Natural stone look, engineered precision',
        description: 'Randomly coursed panels replicating natural fieldstone and quarrystone. Factory-cast for consistent thickness and zero variation — ideal for modern rustic facades.',
        image: '/images/products/hybrid/cultured_stone.png',
        bestFor: ['Natural stone aesthetic at fraction of cost', 'Feature walls & accent facades', 'Residential & boutique commercial', 'Large format panels needed'],
        specs: { thickness: '25–35mm', weight: '45–55 kg/m²', finish: 'Natural Stone Texture', system: 'Mortar Bed' },
        link: '/products/cultured-stone?range=hybrid',
    },
    {
        id: 'earthcast',
        name: 'EarthCast Brick Tile',
        subtitle: 'The concrete brick — industrial-modern edge',
        description: 'Precision-cast concrete brick tile with sharp edges and uniform coursing. Zero efflorescence. The industrial aesthetic — raw, clean, and unflinching.',
        image: '/images/products/hybrid/earthcast.webp',
        bestFor: ['Industrial / loft aesthetic', 'Interior feature walls', 'Commercial & F&B spaces', 'Uniform, grid-like pattern required'],
        specs: { thickness: '20–28mm', weight: '38–48 kg/m²', finish: 'Smooth / Sandblast', system: 'Adhesive / Mortar' },
        link: '/products/concrete-brick-tile?range=hybrid',
    },
    {
        id: 'flexible-sheet',
        name: 'Flexible Sheet',
        subtitle: 'Curves and complex surfaces, solved',
        description: 'Ultra-thin engineered stone sheet (8–12mm) with a mesh backing that conforms to curves, columns, and irregular surfaces — without cutting individual units.',
        image: '/images/products/hybrid/flexible-sheet.webp',
        bestFor: ['Curved walls & columns', 'Soffit and ceiling cladding', 'Fast installation on flat surfaces', 'Lightweight requirement'],
        specs: { thickness: '8–12mm', weight: '12–18 kg/m²', finish: 'Stone / Brick', system: 'Adhesive Bond' },
        link: '/products/flexible-sheet?range=hybrid',
    },
    {
        id: 'rope-weave',
        name: 'Rope Weave',
        subtitle: 'Textural luxury — a surface with personality',
        description: 'Woven rope-pattern relief surface cast in engineered concrete. A bold textural statement — designed for interiors where the wall itself is the art.',
        image: '/images/products/hybrid/rope-knit.webp',
        bestFor: ['Luxury interior feature walls', 'Hotel lobbies & reception', 'Statement retail environments', 'High-touch experiential spaces'],
        specs: { thickness: '30–40mm', weight: '50–60 kg/m²', finish: 'Rope Weave Relief', system: 'Mortar Bed' },
        link: '/products/rope-weave?range=hybrid',
    },
];

const DECISION_STEPS = [
    {
        question: 'What surface are you cladding?',
        options: [
            { label: 'Exterior facade / outdoor wall', next: 1 },
            { label: 'Interior feature wall', next: 2 },
            { label: 'Curved surface / column / soffit', result: 'flexible-sheet' },
        ]
    },
    {
        question: 'What aesthetic are you targeting? (Exterior)',
        options: [
            { label: 'Natural stone / rustic feel', result: 'cultured-stone' },
            { label: 'Industrial / raw brick look', result: 'earthcast' },
            { label: 'Bold textural pattern', result: 'rope-weave' },
        ]
    },
    {
        question: 'What aesthetic are you targeting? (Interior)',
        options: [
            { label: 'Natural stone / organic warmth', result: 'cultured-stone' },
            { label: 'Industrial / concrete / modern edge', result: 'earthcast' },
            { label: 'Luxury texture / sculptural wall', result: 'rope-weave' },
        ]
    },
];


export default function HybridGuidePage() {
    const [activeProduct, setActiveProduct] = useState(PRODUCTS[0]);
    const [step, setStep] = useState(0);
    const [result, setResult] = useState<string | null>(null);
    const [path, setPath] = useState<number[]>([]);

    const handleOption = (option: { label: string; next?: number; result?: string }) => {
        if (option.result) {
            setResult(option.result);
        } else if (option.next !== undefined) {
            setPath([...path, step]);
            setStep(option.next);
        }
    };

    const resetFinder = () => {
        setStep(0);
        setResult(null);
        setPath([]);
    };

    const resultProduct = result ? PRODUCTS.find(p => p.id === result) : null;

    return (
        <div className="min-h-screen bg-[#F8F9FA] text-gray-900 selection:text-white">
            <Header range="hybrid" />

            {/* HERO */}
            <section className="relative pt-32 pb-24 md:pt-44 md:pb-32 px-6 overflow-hidden" style={{ backgroundColor: '#1C1F24' }}>
                <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 20% 50%, #4A6B82 0%, transparent 60%), radial-gradient(circle at 80% 20%, #4A6B82 0%, transparent 50%)' }} />
                <div className="max-w-5xl mx-auto relative z-10 text-center">
                    <span className="inline-block py-1.5 px-4 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-400 text-[10px] font-bold tracking-[0.2em] uppercase mb-6">
                        Hybrid Guide
                    </span>
                    <h1 className="font-serif text-[clamp(2.25rem,1.5rem+3.5vw,4.5rem)] mb-6 leading-tight" style={{ color: '#F5F0EB' }}>
                        How to Choose<br />
                        <span style={{ color: '#4A6B82' }}>Engineered Stone</span>
                    </h1>
                    <p className="max-w-2xl mx-auto text-lg md:text-xl leading-relaxed font-light" style={{ color: '#C8C3BC' }}>
                        Our complete guide to selecting, specifying, and understanding UrbanClay Stone Series — engineered concrete stone panels for contemporary architecture.
                    </p>
                    <div className="flex flex-wrap gap-4 justify-center mt-10">
                        <a href="#products" className="px-6 py-3 rounded-full text-sm font-bold text-white transition-all hover:opacity-90" style={{ backgroundColor: '#4A6B82' }}>
                            Compare Products
                        </a>
                        <a href="#finder" className="px-6 py-3 rounded-full border border-white/20 text-sm font-bold text-white hover:bg-white/10 transition-all">
                            Product Finder →
                        </a>
                    </div>
                </div>
            </section>

            {/* WHAT IS ENGINEERED STONE */}
            <section className="py-20 px-6 max-w-6xl mx-auto">
                <div className="grid md:grid-cols-2 gap-16 items-center">
                    <div>
                        <span className="text-xs font-bold tracking-widest text-blue-500 uppercase">What Is It?</span>
                        <h2 className="font-serif text-4xl text-gray-900 mt-3 mb-6">Engineered Concrete Stone — Not Natural, Not Fake</h2>
                        <p className="text-gray-500 leading-relaxed mb-5">
                            UrbanClay Stone Series panels are factory-manufactured from Portland cement, fine aggregates, iron oxide pigments, and mineral admixtures — cast under controlled conditions for consistent thickness, density, and colour.
                        </p>
                        <p className="text-gray-500 leading-relaxed mb-5">
                            Unlike natural stone, every panel is identical in thickness (±1mm tolerance) — making installation predictable and waste-free. Unlike cheap cladding, the colour is mineral-based and UV-stable — it will not fade.
                        </p>
                        <p className="text-gray-500 leading-relaxed">
                            The result: the look of stone or aged brick, with the precision of an engineered product.
                        </p>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        {[
                            { label: 'Weight vs. Natural Stone', value: '60% lighter', icon: '⚖️' },
                            { label: 'Colour Stability', value: 'UV-stable pigments', icon: '☀️' },
                            { label: 'Thickness Tolerance', value: '±1mm precision', icon: '📐' },
                            { label: 'Efflorescence', value: 'Near-zero', icon: '✅' },
                        ].map(stat => (
                            <div key={stat.label} className="bg-gray-50 rounded-2xl p-6 border border-gray-100">
                                <div className="text-3xl mb-3">{stat.icon}</div>
                                <div className="font-bold text-lg text-gray-900">{stat.value}</div>
                                <div className="text-xs text-gray-500 mt-1">{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* PRODUCT COMPARE */}
            <section id="products" className="py-20 px-6 bg-gray-50">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-12">
                        <span className="text-xs font-bold tracking-widest text-blue-500 uppercase">Product Range</span>
                        <h2 className="font-serif text-4xl text-gray-900 mt-3">Compare All Products</h2>
                        <p className="text-gray-500 mt-3">Click each product to see specs and best-use scenarios</p>
                    </div>

                    {/* Product Grid Tabs */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-10">
                        {PRODUCTS.map(p => (
                            <button
                                key={p.id}
                                onClick={() => setActiveProduct(p)}
                                className="relative group rounded-2xl overflow-hidden aspect-square border-2 transition-all duration-300"
                                style={activeProduct.id === p.id
                                    ? { borderColor: '#4A6B82', boxShadow: '0 0 0 3px rgba(74,107,130,0.2)' }
                                    : { borderColor: 'transparent' }
                                }
                            >
                                {/* Background image */}
                                <div className="absolute inset-0 bg-gray-200">
                                    {/* eslint-disable-next-line @next/next/no-img-element */}
                                    <img
                                        src={p.image}
                                        alt={p.name}
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                        onError={e => { (e.target as HTMLImageElement).style.display = 'none'; }}
                                    />
                                </div>
                                {/* Gradient overlay */}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                                {/* Active indicator */}
                                {activeProduct.id === p.id && (
                                    <div className="absolute top-3 right-3 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold text-white" style={{ backgroundColor: '#4A6B82' }}>✓</div>
                                )}
                                {/* Label */}
                                <div className="absolute bottom-0 left-0 right-0 p-4 text-left">
                                    <p className="text-[#C8C3BC] text-[9px] font-bold uppercase tracking-widest">{p.subtitle}</p>
                                    <h3 className="font-bold text-sm text-white leading-tight mt-0.5">{p.name}</h3>
                                </div>
                            </button>
                        ))}
                    </div>

                    {/* Detail Panel */}
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeProduct.id}
                            initial={{ opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -15 }}
                            transition={{ duration: 0.25 }}
                            className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100 grid md:grid-cols-5"
                        >
                            {/* Image side — wider */}
                            <div className="md:col-span-2 relative min-h-[300px] md:min-h-[440px] bg-gray-100">
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img src={activeProduct.image} alt={activeProduct.name} className="absolute inset-0 w-full h-full object-cover" onError={e => { (e.target as HTMLImageElement).style.display = 'none'; }} />
                                <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-black/70 to-transparent" />
                                {/* Specs badges overlaid on image */}
                                <div className="absolute top-4 left-4 flex flex-col gap-2">
                                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold text-white backdrop-blur-sm" style={{ backgroundColor: 'rgba(59,130,246,0.85)' }}>
                                        Stone Series
                                    </span>
                                </div>
                                <div className="absolute bottom-6 left-6 right-6">
                                    <span className="text-[#C8C3BC] text-[10px] font-bold uppercase tracking-widest">{activeProduct.subtitle}</span>
                                    <h3 className="font-serif text-2xl text-white mt-1">{activeProduct.name}</h3>
                                </div>
                            </div>

                            {/* Content side */}
                            <div className="md:col-span-3 p-8 md:p-10 flex flex-col">
                                <p className="text-gray-600 leading-relaxed mb-8 text-base">{activeProduct.description}</p>

                                {/* Specs Grid */}
                                <div className="grid grid-cols-2 gap-3 mb-8">
                                    {Object.entries(activeProduct.specs).map(([k, v]) => (
                                        <div key={k} className="rounded-xl p-4 border border-gray-100" style={{ backgroundColor: '#F8FAFF' }}>
                                            <div className="text-[10px] font-bold text-gray-400 uppercase tracking-wider capitalize mb-1">{k.replace(/([A-Z])/g, ' $1')}</div>
                                            <div className="font-bold text-sm text-gray-900">{v}</div>
                                        </div>
                                    ))}
                                </div>

                                {/* Best For */}
                                <div className="mb-8">
                                    <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">Best For</h4>
                                    <div className="flex flex-wrap gap-2">
                                        {activeProduct.bestFor.map((b, i) => (
                                            <span key={i} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium text-blue-700 border border-blue-100" style={{ backgroundColor: 'rgba(74,107,130,0.06)' }}>
                                                <span className="text-blue-400">✓</span> {b}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                <Link
                                    href={activeProduct.link}
                                    className="mt-auto inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-bold text-white transition-all hover:opacity-90 self-start shadow-md "
                                    style={{ backgroundColor: '#4A6B82' }}
                                >
                                    View Full Collection →
                                </Link>
                            </div>
                        </motion.div>
                    </AnimatePresence>
                </div>
            </section>

            {/* PRODUCT FINDER */}
            <section id="finder" className="py-20 px-6 max-w-4xl mx-auto">
                <div className="text-center mb-12">
                    <span className="text-xs font-bold tracking-widest text-blue-500 uppercase">Not Sure?</span>
                    <h2 className="font-serif text-4xl text-gray-900 mt-3">Product Finder</h2>
                    <p className="text-gray-500 mt-3">Answer 2 questions — we'll recommend the right product.</p>
                </div>

                <div className="bg-gray-50 rounded-3xl p-8 md:p-12 border border-gray-100">
                    {!result ? (
                        <div>
                            <div className="mb-8">
                                <div className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Question {step + 1}</div>
                                <h3 className="font-serif text-2xl text-gray-900">{DECISION_STEPS[step].question}</h3>
                            </div>
                            <div className="space-y-3">
                                {DECISION_STEPS[step].options.map((opt, i) => (
                                    <button
                                        key={i}
                                        onClick={() => handleOption(opt)}
                                        className="w-full text-left p-4 rounded-xl border border-gray-200 bg-white hover:border-blue-400 hover:shadow-md transition-all group"
                                    >
                                        <div className="flex items-center justify-between">
                                            <span className="font-medium text-gray-800 group-hover:text-blue-600">{opt.label}</span>
                                            <span className="text-gray-400 group-hover:text-blue-500">→</span>
                                        </div>
                                    </button>
                                ))}
                            </div>
                            {path.length > 0 && (
                                <button onClick={resetFinder} className="mt-6 text-sm text-gray-400 hover:text-gray-600">← Start over</button>
                            )}
                        </div>
                    ) : resultProduct ? (
                        <motion.div initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }}>
                            <div className="text-center mb-6">
                                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-bold mb-4" style={{ backgroundColor: 'rgba(74,107,130,0.08)', color: '#4A6B82' }}>
                                    ✓ We recommend
                                </div>
                                <h3 className="font-serif text-3xl text-gray-900">{resultProduct.name}</h3>
                                <p className="text-gray-500 mt-2">{resultProduct.subtitle}</p>
                            </div>
                            <p className="text-gray-600 text-center leading-relaxed mb-8">{resultProduct.description}</p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <Link
                                    href={resultProduct.link}
                                    className="px-8 py-3 rounded-full text-sm font-bold text-white text-center transition-all hover:opacity-90"
                                    style={{ backgroundColor: '#4A6B82' }}
                                >
                                    View {resultProduct.name} →
                                </Link>
                                <button onClick={resetFinder} className="px-8 py-3 rounded-full border border-gray-200 text-sm font-bold text-gray-600 hover:bg-gray-50 transition-all">
                                    Start over
                                </button>
                            </div>
                        </motion.div>
                    ) : null}
                    <div className="mt-16 pt-12 border-t border-gray-200 max-w-3xl mx-auto text-left">
                        <h2 className="font-serif text-3xl text-gray-900 mb-6 text-center">Engineered Stone Selection FAQs</h2>
                        <div className="space-y-3">
                            {[
                                {
                                    q: 'What is engineered stone cladding?',
                                    a: 'Engineered stone cladding (also called cultured stone or manufactured stone) is a factory-cast concrete composite product replicating natural fieldstone, brick, or ledgestone at 60% less weight with UV-stable iron oxide pigments and zero maintenance.',
                                },
                                {
                                    q: 'What is the price of cultured stone cladding in India?',
                                    a: 'UrbanClay Stone Series panels range ₹85–₹180/sqft: EarthCast Brick Tile ₹85–₹130/sqft, Flexible Sheet Stone ₹95–₹140/sqft, Cultured Stone ₹110–₹160/sqft, and Rope Weave ₹140–₹180/sqft with 2–5 day pan-India dispatch.',
                                },
                                {
                                    q: 'What is the difference between cultured stone and natural stone?',
                                    a: 'Natural stone is quarried, heavy (60–110 kg/m²), irregular, and requires periodic sealing. Cultured stone weighs 12–55 kg/m², has calibrated ±1mm thickness, costs 40–60% less, and requires zero maintenance.',
                                },
                                {
                                    q: 'Can engineered stone be used on boundary walls and compound walls?',
                                    a: 'Yes — boundary wall and exterior villa facade cladding are signature applications for Cultured Stone and EarthCast panels, offering ≥17–20 MPa strength and 500-hour coastal salt-spray durability.',
                                },
                                {
                                    q: 'How long does engineered stone cladding last in India?',
                                    a: 'Panels carry UV-stable integral iron oxide colour rated for 25+ years without fading and 50+ years structural lifespan with 50+ freeze-thaw cycles.',
                                },
                            ].map((item, i) => (
                                <details key={i} open={i === 0} className="bg-white rounded-2xl border border-gray-200 p-5">
                                    <summary className="cursor-pointer font-semibold text-gray-900 list-none flex justify-between items-center gap-4">
                                        <span>{item.q}</span>
                                        <span className="text-[#4A6B82] text-xl">+</span>
                                    </summary>
                                    <p className="faq-answer mt-3 pt-3 border-t border-gray-100 text-sm text-gray-600 leading-relaxed">
                                        {item.a}
                                    </p>
                                </details>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-20 px-6 text-center bg-white">
                <div className="max-w-2xl mx-auto">
                    <h2 className="font-serif text-4xl text-gray-900 mb-4">Ready to Specify?</h2>
                    <p className="text-gray-500 mb-8">Talk to our team about your project — samples, pricing, and technical drawings available.</p>
                    <Link
                        href="/contact?range=hybrid"
                        className="inline-block px-10 py-4 rounded-full text-white font-bold text-sm shadow-lg transition-all hover:opacity-90"
                        style={{ backgroundColor: '#4A6B82' }}
                    >
                        Get a Quote →
                    </Link>
                </div>
            </section>

            <Footer range="hybrid" />
        </div>
    );
}

