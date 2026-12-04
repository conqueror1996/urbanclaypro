'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const INSTALL_SYSTEMS = [
    {
        id: 'mortar-bed',
        name: 'Mortar Bed',
        tag: 'Most Common',
        tagColor: '#4A6B82',
        description: 'Full-bed mortar application — the gold standard for exterior installations and high-load environments. Works on all product types.',
        steps: [
            'Clean, plumb, and prepare the substrate — remove all loose material',
            'Apply polymer-modified scratch coat (key coat) and allow 24h cure',
            'Back-butter each panel with mortar and press firmly into surface',
            'Set grout joints using spacers — 3–10 mm depending on product',
            'Grout after 24–48 hours using non-sanded or sanded grout',
            'Apply penetrating sealer after full cure (28 days)',
        ],
        substrate: ['Brick', 'CMU block', 'Concrete', 'Cement render'],
        products: ['Cultured Stone', 'EarthCast Brick Tile', 'Rope Weave'],
    },
    {
        id: 'adhesive-bond',
        name: 'Adhesive Bond',
        tag: 'Fastest Install',
        tagColor: '#10B981',
        description: 'High-strength polymer adhesive. Ideal for lightweight products and interior installations — no waiting between layers.',
        steps: [
            'Ensure surface is clean, dry, and structurally sound',
            'Prime with bonding agent if substrate is porous',
            'Apply tile adhesive using 6mm v-notch trowel',
            'Press panel firmly with slight twisting motion for full contact',
            'Fill or leave grout joints — allow 24h before grouting',
            'Apply sealer for any exterior use',
        ],
        substrate: ['Plasterboard (interior)', 'Cement board', 'Existing tiles', 'Concrete (primed)'],
        products: ['Flexible Sheet', 'EarthCast Brick Tile (interior)'],
    },
    {
        id: 'direct-fix',
        name: 'Direct Fix',
        tag: 'For Curves',
        tagColor: '#8B5CF6',
        description: 'Specifically for Flexible Sheet panels — the mesh backing conforms to curves, columns, and irregular substrates.',
        steps: [
            'Measure and cut sheets with angle grinder or saw',
            'Dry-lay to confirm fit before adhesive application',
            'Apply adhesive to substrate using flat trowel',
            'Press sheet and use rubber float to bed into surface',
            'Overlap mesh joints at seams for seamless appearance',
            'Wipe clean with damp cloth within 30 minutes',
        ],
        substrate: ['Any structurally sound surface', 'Curved walls', 'Columns', 'Soffits'],
        products: ['Flexible Sheet'],
    },
];

const SPECS_TABLE = [
    { property: 'Compressive Strength', culturedStone: '≥ 17 MPa', earthcast: '≥ 20 MPa', flexible: '≥ 15 MPa', ropeWeave: '≥ 17 MPa' },
    { property: 'Water Absorption', culturedStone: '< 10%', earthcast: '< 8%', flexible: '< 12%', ropeWeave: '< 10%' },
    { property: 'Freeze-Thaw Cycles', culturedStone: '50+ cycles', earthcast: '50+ cycles', flexible: '30 cycles (interior)', ropeWeave: '50+ cycles' },
    { property: 'UV Stability', culturedStone: 'Mineral oxide pigments', earthcast: 'Integral colour', flexible: 'Mineral oxide pigments', ropeWeave: 'Mineral oxide pigments' },
    { property: 'Fire Rating', culturedStone: 'Non-combustible', earthcast: 'Non-combustible', flexible: 'Non-combustible', ropeWeave: 'Non-combustible' },
    { property: 'Thickness', culturedStone: '25–35 mm', earthcast: '20–28 mm', flexible: '8–12 mm', ropeWeave: '30–40 mm' },
    { property: 'Weight', culturedStone: '45–55 kg/m²', earthcast: '38–48 kg/m²', flexible: '12–18 kg/m²', ropeWeave: '50–60 kg/m²' },
    { property: 'Standard Panel Size', culturedStone: 'Random coursed', earthcast: '230 × 75 mm', flexible: '300 × 600 mm', ropeWeave: '300 × 300 mm' },
];

const SUBSTRATE_MATRIX = [
    { substrate: 'Brick Wall', mortar: true, adhesive: true, direct: true },
    { substrate: 'Concrete', mortar: true, adhesive: true, direct: true },
    { substrate: 'Plasterboard', mortar: false, adhesive: true, direct: true },
    { substrate: 'Curved Surface', mortar: false, adhesive: false, direct: true },
];

const TOOLS_NEEDED = [
    { name: 'Angle Grinder', desc: 'Diamond blade for cutting panels', icon: '⚙️' },
    { name: 'Notched Trowel', desc: '6mm v-notch for adhesive, 10mm for mortar', icon: '🔧' },
    { name: 'Rubber Mallet', desc: 'Seat panels without surface damage', icon: '🔨' },
    { name: 'Level & Plumb Bob', desc: 'Install from a true level baseline — always', icon: '📐' },
    { name: 'Plastic Spacers', desc: '3–10 mm depending on joint width', icon: '📏' },
    { name: 'Grout Float', desc: 'For joint filling and cleanup', icon: '🪣' },
    { name: 'Penetrating Sealer', desc: 'Silicone-based for exterior installs', icon: '🛡️' },
    { name: 'Safety Equipment', desc: 'Gloves, glasses, dust mask for cutting', icon: '🥽' },
];

export default function HybridSystemsPage() {
    const [activeSystem, setActiveSystem] = useState(INSTALL_SYSTEMS[0]);
    const [showFullSpecs, setShowFullSpecs] = useState(false);

    return (
        <div className="min-h-screen bg-white text-gray-900">
            <Header range="hybrid" />

            {/* HERO — dark navy, off-white text */}
            <section className="relative pt-32 pb-24 md:pt-44 md:pb-32 px-6 overflow-hidden" style={{ backgroundColor: '#1C1F24' }}>
                <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 80% 50%, #4A6B82 0%, transparent 60%), radial-gradient(circle at 20% 80%, #8B5CF6 0%, transparent 50%)' }} />
                <div className="max-w-5xl mx-auto relative z-10 text-center">
                    <span className="inline-block py-1.5 px-4 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-400 text-[10px] font-bold tracking-[0.2em] uppercase mb-6">
                        Systems
                    </span>
                    <h1 className="font-serif text-[clamp(2.25rem,1.5rem+3.5vw,4.5rem)] mb-6 leading-tight" style={{ color: '#F5F0EB' }}>
                        Technical<br />
                        <span style={{ color: '#4A6B82' }}>Specifications</span>
                    </h1>
                    <p className="max-w-2xl mx-auto text-lg md:text-xl leading-relaxed font-light" style={{ color: '#C8C3BC' }}>
                        Installation systems, substrate guides, and full technical data for UrbanClay Stone Series engineered concrete stone panels.
                    </p>
                    <div className="flex flex-wrap gap-4 justify-center mt-10">
                        <a href="#systems" className="px-6 py-3 rounded-full text-sm font-bold text-white transition-all hover:opacity-90" style={{ backgroundColor: '#4A6B82' }}>
                            Installation Systems
                        </a>
                        <a href="#specs" className="px-6 py-3 rounded-full border border-white/20 text-sm font-bold text-[#F5F0EB] hover:bg-white/10 transition-all">
                            Tech Specs →
                        </a>
                    </div>
                </div>
            </section>

            {/* SUBSTRATE MATRIX — clean minimal grid */}
            <section className="border-b border-gray-100">
                <div className="max-w-5xl mx-auto px-6 py-16">
                    <div className="flex items-baseline gap-4 mb-10">
                        <span className="text-[10px] font-bold tracking-[0.2em] text-blue-500 uppercase">Substrate</span>
                        <h2 className="font-serif text-2xl text-gray-900">Compatibility Matrix</h2>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                            <thead>
                                <tr className="border-b border-gray-100">
                                    <th className="text-left pb-3 font-bold text-[10px] tracking-widest text-gray-400 uppercase pr-8">Surface</th>
                                    <th className="text-center pb-3 font-bold text-[10px] tracking-widest text-gray-400 uppercase px-6">Mortar Bed</th>
                                    <th className="text-center pb-3 font-bold text-[10px] tracking-widest text-gray-400 uppercase px-6">Adhesive Bond</th>
                                    <th className="text-center pb-3 font-bold text-[10px] tracking-widest text-gray-400 uppercase px-6">Direct Fix</th>
                                </tr>
                            </thead>
                            <tbody>
                                {SUBSTRATE_MATRIX.map((row, i) => (
                                    <tr key={row.substrate} className={`border-b border-gray-50 ${i === SUBSTRATE_MATRIX.length - 1 ? 'border-b-0' : ''}`}>
                                        <td className="py-4 font-medium text-gray-900 pr-8">{row.substrate}</td>
                                        <td className="py-4 text-center px-6">
                                            <span className={`inline-block w-5 h-5 rounded-full text-xs font-bold leading-5 ${row.mortar ? 'bg-blue-500 text-white' : 'bg-gray-100 text-gray-300'}`}>
                                                {row.mortar ? '✓' : '–'}
                                            </span>
                                        </td>
                                        <td className="py-4 text-center px-6">
                                            <span className={`inline-block w-5 h-5 rounded-full text-xs font-bold leading-5 ${row.adhesive ? 'bg-emerald-500 text-white' : 'bg-gray-100 text-gray-300'}`}>
                                                {row.adhesive ? '✓' : '–'}
                                            </span>
                                        </td>
                                        <td className="py-4 text-center px-6">
                                            <span className={`inline-block w-5 h-5 rounded-full text-xs font-bold leading-5 ${row.direct ? 'bg-violet-500 text-white' : 'bg-gray-100 text-gray-300'}`}>
                                                {row.direct ? '✓' : '–'}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </section>

            {/* INSTALLATION SYSTEMS */}
            <section id="systems" className="py-20 px-6">
                <div className="max-w-6xl mx-auto">
                    <div className="flex items-baseline gap-4 mb-12">
                        <span className="text-[10px] font-bold tracking-[0.2em] text-blue-500 uppercase">Installation</span>
                        <h2 className="font-serif text-3xl text-gray-900">Three Systems</h2>
                    </div>

                    {/* System selector — pill tabs */}
                    <div className="flex flex-wrap gap-2 mb-10 p-1 bg-gray-50 rounded-2xl w-fit">
                        {INSTALL_SYSTEMS.map(sys => (
                            <button
                                key={sys.id}
                                onClick={() => setActiveSystem(sys)}
                                className="px-5 py-2.5 rounded-xl text-sm font-bold transition-all"
                                style={activeSystem.id === sys.id
                                    ? { backgroundColor: '#fff', color: '#111827', boxShadow: '0 1px 4px rgba(0,0,0,0.08)' }
                                    : { backgroundColor: 'transparent', color: '#9CA3AF' }
                                }
                            >
                                {sys.name}
                            </button>
                        ))}
                    </div>

                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeSystem.id}
                            initial={{ opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -12 }}
                            transition={{ duration: 0.18 }}
                        >
                            {/* System header */}
                            <div className="flex flex-wrap items-center gap-3 mb-8">
                                <h3 className="font-serif text-2xl text-gray-900">{activeSystem.name}</h3>
                                <span className="text-[10px] font-bold px-2.5 py-1 rounded-full text-white" style={{ backgroundColor: activeSystem.tagColor }}>
                                    {activeSystem.tag}
                                </span>
                            </div>
                            <p className="text-gray-500 mb-10 max-w-xl">{activeSystem.description}</p>

                            <div className="grid md:grid-cols-5 gap-10">
                                {/* Steps — numbered list, clean */}
                                <div className="md:col-span-3">
                                    <div className="text-[10px] font-bold tracking-widest text-gray-400 uppercase mb-5">Step-by-Step</div>
                                    <ol className="space-y-4">
                                        {activeSystem.steps.map((step, i) => (
                                            <li key={i} className="flex gap-5 items-start">
                                                <span
                                                    className="flex-shrink-0 w-6 h-6 rounded-full text-[10px] font-bold flex items-center justify-center text-white mt-0.5"
                                                    style={{ backgroundColor: activeSystem.tagColor }}
                                                >
                                                    {i + 1}
                                                </span>
                                                <span className="text-[15px] text-gray-700 leading-relaxed">{step}</span>
                                            </li>
                                        ))}
                                    </ol>
                                </div>

                                {/* Sidebar */}
                                <div className="md:col-span-2 space-y-8 border-l border-gray-100 pl-10">
                                    <div>
                                        <div className="text-[10px] font-bold tracking-widest text-gray-400 uppercase mb-4">Compatible Surfaces</div>
                                        <ul className="space-y-2.5">
                                            {activeSystem.substrate.map((s, i) => (
                                                <li key={i} className="text-sm text-gray-700 flex items-center gap-2.5">
                                                    <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ backgroundColor: activeSystem.tagColor }} />
                                                    {s}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                    <div>
                                        <div className="text-[10px] font-bold tracking-widest text-gray-400 uppercase mb-4">Products</div>
                                        <ul className="space-y-2.5">
                                            {activeSystem.products.map((p, i) => (
                                                <li key={i} className="text-sm font-semibold text-gray-900">{p}</li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </AnimatePresence>
                </div>
            </section>

            {/* TECHNICAL SPECS TABLE */}
            <section id="specs" className="py-20 px-6 bg-gray-50/60 border-y border-gray-100">
                <div className="max-w-6xl mx-auto">
                    <div className="flex items-baseline gap-4 mb-12">
                        <span className="text-[10px] font-bold tracking-[0.2em] text-blue-500 uppercase">Data Sheet</span>
                        <h2 className="font-serif text-3xl text-gray-900">Technical Specifications</h2>
                    </div>

                    <div className="overflow-x-auto rounded-2xl border border-gray-100 bg-white shadow-sm">
                        <table className="w-full text-sm">
                            <thead>
                                <tr style={{ backgroundColor: '#1C1F24' }}>
                                    <th className="text-left px-6 py-4 text-[#C8C3BC] font-bold text-[10px] uppercase tracking-wider">Property</th>
                                    <th className="text-left px-6 py-4 text-[#F5F0EB] font-bold text-[10px] uppercase tracking-wider">Cultured Stone</th>
                                    <th className="text-left px-6 py-4 text-[#F5F0EB] font-bold text-[10px] uppercase tracking-wider">EarthCast</th>
                                    <th className="text-left px-6 py-4 text-[#F5F0EB] font-bold text-[10px] uppercase tracking-wider">Flexible Sheet</th>
                                    <th className="text-left px-6 py-4 text-[#F5F0EB] font-bold text-[10px] uppercase tracking-wider">Rope Weave</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-50">
                                {(showFullSpecs ? SPECS_TABLE : SPECS_TABLE.slice(0, 5)).map((row) => (
                                    <tr key={row.property} className="hover:bg-blue-50/30 transition-colors">
                                        <td className="px-6 py-4 font-semibold text-gray-800 text-[13px]">{row.property}</td>
                                        <td className="px-6 py-4 text-gray-600 text-[13px]">{row.culturedStone}</td>
                                        <td className="px-6 py-4 text-gray-600 text-[13px]">{row.earthcast}</td>
                                        <td className="px-6 py-4 text-gray-600 text-[13px]">{row.flexible}</td>
                                        <td className="px-6 py-4 text-gray-600 text-[13px]">{row.ropeWeave}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                        {!showFullSpecs && (
                            <div className="text-center py-4 border-t border-gray-50">
                                <button onClick={() => setShowFullSpecs(true)} className="text-[13px] font-bold text-blue-500 hover:text-blue-600 transition-colors">
                                    Show all {SPECS_TABLE.length} specifications ↓
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </section>

            {/* TOOLS — 2-column list, minimal */}
            <section className="py-20 px-6">
                <div className="max-w-6xl mx-auto">
                    <div className="flex items-baseline gap-4 mb-12">
                        <span className="text-[10px] font-bold tracking-[0.2em] text-blue-500 uppercase">What You Need</span>
                        <h2 className="font-serif text-3xl text-gray-900">Tools & Materials</h2>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-px bg-gray-100 rounded-2xl overflow-hidden border border-gray-100">
                        {TOOLS_NEEDED.map((tool) => (
                            <div key={tool.name} className="bg-white px-7 py-5 flex items-start gap-4">
                                <span className="text-xl mt-0.5 flex-shrink-0">{tool.icon}</span>
                                <div>
                                    <div className="font-semibold text-gray-900 text-sm">{tool.name}</div>
                                    <div className="text-xs text-gray-400 mt-0.5 leading-relaxed">{tool.desc}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ARCHITECT TECHNICAL FAQs (Matches FAQPage Schema) */}
            <section className="py-16 px-6 bg-gray-50/50 border-t border-gray-100">
                <div className="max-w-4xl mx-auto">
                    <div className="flex items-baseline gap-4 mb-10">
                        <span className="text-[10px] font-bold tracking-[0.2em] text-blue-500 uppercase">Architect Q&amp;A</span>
                        <h2 className="font-serif text-3xl text-gray-900">Specification &amp; Installation FAQs</h2>
                    </div>
                    <div className="space-y-3">
                        {[
                            {
                                q: 'What installation system is best for engineered stone cladding?',
                                a: 'For most exterior applications, the Mortar Bed System works best on brick, block, concrete, and cement render substrates. For interior or lightweight applications, Adhesive Bond (C2TE) is fastest. For curved surfaces, columns, and soffits, use Direct Fix with Flexible Sheet Stone.',
                            },
                            {
                                q: 'What are the technical specs of UrbanClay cultured stone panels?',
                                a: 'Cultured Stone: compressive strength ≥17 MPa, water absorption <10%, 50+ freeze-thaw cycles, non-combustible, 25–35mm thickness, 45–55 kg/m². EarthCast Brick Tile: ≥20 MPa, <8% absorption, 20–28mm, 38–48 kg/m². Flexible Sheet: ≥15 MPa, 8–12mm, 12–18 kg/m². All use UV-stable mineral oxide pigments.',
                            },
                            {
                                q: 'Is engineered stone cladding suitable for high-rise buildings?',
                                a: 'Yes, with supplementary mechanical anchors above G+4 alongside the mortar bed system. Contact our specification desk for project-specific installation method statements and wind-load guidance.',
                            },
                            {
                                q: 'Can you provide CAD details and specification clauses?',
                                a: 'Yes. We supply CAD/DXF installation sections, method statement PDFs, and tender specification clauses pan-India upon request.',
                            },
                            {
                                q: 'What substrate preparation is required before installing engineered stone?',
                                a: 'Substrates must be structurally sound, clean, and plumb within 5mm per meter. Apply bonding primer on porous walls, and cure scratch coats 24 hours prior to mortar-bed cladding.',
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
            </section>

            <Footer range="hybrid" />
        </div>
    );
}
