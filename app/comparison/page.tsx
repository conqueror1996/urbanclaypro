import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ComparisonTable from '@/components/ComparisonTable';
import ScrollReveal from '@/components/ScrollReveal';
import JsonLd from '@/components/JsonLd';
import SpeakableSchema from '@/components/SpeakableSchema';
import { resolveRequestRange, MODERN_DOMAIN, CLASSIC_DOMAIN, getCanonicalUrl } from '@/lib/range-resolver';

export const revalidate = 3600;

export async function generateMetadata({
    searchParams,
}: {
    searchParams: Promise<{ range?: string }>;
}): Promise<Metadata> {
    const params = await searchParams;
    const range = await resolveRequestRange(params.range);
    const isHybrid = range === 'hybrid';
    const canonical = getCanonicalUrl('/comparison', range);

    if (isHybrid) {
        return {
            title: 'Cultured Stone vs Natural Stone vs ACP Comparison (India) | UrbanClay Stone Series',
            description: 'Side-by-side comparison of UrbanClay Engineered Stone (₹85–₹180/sqft) vs Natural Quarried Stone (₹200–₹2,000/sqft) vs ACP Cladding — weight, 10-year cost, lifespan & monsoon performance.',
            keywords: [
                'cultured stone vs natural stone india',
                'engineered stone vs acp panel price',
                'stone cladding 10 year cost india',
                'lightweight wall cladding comparison',
                'urbanclay modern look comparison',
            ],
            openGraph: {
                title: 'Cultured Stone vs Natural Stone vs ACP Comparison | UrbanClay Stone Series',
                description: '60% lighter weight and 70% lower 10-year cost than natural stone. Complete engineered stone comparison matrix for Indian architects.',
                url: canonical,
                siteName: 'UrbanClay Stone Series',
                locale: 'en_IN',
                type: 'article',
                images: [{ url: `${MODERN_DOMAIN}/og-image-modern.png`, width: 1200, height: 630 }],
            },
            alternates: { canonical },
        };
    }

    return {
        title: 'Clay Cladding vs Exterior Paint vs Conventional Brick | Cost & Tech Comparison | UrbanClay',
        description: 'Compare UrbanClay kiln-fired terracotta cladding (1150°C+, <6% absorption, zero efflorescence) against local bricks, exterior paint & natural stone over 10 years in India.',
        keywords: [
            'clay brick cladding vs exterior paint cost',
            'wirecut bricks vs local red bricks',
            'terracotta facade vs acp panels',
            'efflorescence comparison bricks india',
            'urbanclay technical comparison',
        ],
        openGraph: {
            title: 'UrbanClay® vs Conventional Clay & Paint | 10-Year Performance Matrix',
            description: 'See why wirecut & flexible brick cladding costs less than exterior repainting over 10 years while cutting indoor heat.',
            url: canonical,
            siteName: 'UrbanClay',
            locale: 'en_IN',
            type: 'article',
            images: [{ url: `${CLASSIC_DOMAIN}/og-image.png`, width: 1200, height: 630 }],
        },
        alternates: { canonical },
    };
}

const MODERN_BENCHMARK_ROWS = [
    { metric: 'Installed Supply Price / sqft', urbanclay: '₹85 – ₹180 / sqft', naturalStone: '₹200 – ₹2,000 / sqft', acp: '₹150 – ₹350 / sqft' },
    { metric: 'Wall Dead Load (Weight / m²)', urbanclay: '12 – 55 kg/m² (60% lighter)', naturalStone: '60 – 110 kg/m² (Heavy)', acp: '5 – 8 kg/m²' },
    { metric: 'Back Tolerance & Speed', urbanclay: '±1mm calibrated — 3× faster', naturalStone: 'Irregular split backs — slow', acp: 'Subframe fabrication required' },
    { metric: '10-Year Total Cost (100 sqft)', urbanclay: '₹10,500 – ₹18,000 (Zero sealing)', naturalStone: '₹45,000+ (Periodic sealing)', acp: '₹25,000 (Panel wash & fades)' },
    { metric: 'Coastal Salt Spray & UV', urbanclay: '500hr ASTM B117 · Permanent oxides', naturalStone: 'Porous — needs chemical seal', acp: 'PVDF coating degrades / dents' },
    { metric: 'Curved Walls & Columns', urbanclay: 'Flexible Sheet wraps 50cm radius', naturalStone: 'Impossible without heavy CNC', acp: 'Limited — oil-canning distortion' },
];

const CLASSIC_FAQS = [
    {
        q: 'Why is wirecut clay cladding cheaper than exterior weathercoat paint over 10 years?',
        a: 'On a 100 sqft exterior wall in India, paint costs ~₹2,500 initially and needs repainting every 5 years (₹5,000+ in labour, scaffolding, and paint across 10 years = ₹7,500+ total, ongoing forever). Wirecut clay brick cladding costs ~₹7,000 one-time with zero repainting for 50+ years.',
    },
    {
        q: 'How does UrbanClay prevent the white powdery efflorescence seen on local bricks?',
        a: 'Local kiln bricks fired at 800–900°C retain soluble salts that leach out during monsoons. UrbanClay clay systems are sintered above 1000–1150°C using washed low-alkali clay (<0.05% soluble salt) for virtually zero efflorescence.',
    },
];

const MODERN_FAQS = [
    {
        q: 'How much dead load do engineered stone panels save compared to natural stone?',
        a: 'UrbanClay Cultured Stone weighs 45–55 kg/m² and Flexible Stone Sheets weigh 12–18 kg/m² — up to 60–80% lighter than 60–110 kg/m² natural granite or slate slabs, eliminating heavy MS sub-frames on mid-rise facades.',
    },
    {
        q: 'Does cultured stone fade under harsh Indian summer UV or heavy coastal monsoons?',
        a: 'No. Rather than surface paint, UrbanClay embeds inorganic iron oxide pigments integrally throughout the concrete matrix and passes 500-hour ASTM B117 coastal salt-spray exposure.',
    },
];

export default async function ComparisonPage({
    searchParams,
}: {
    searchParams: Promise<{ range?: string }>;
}) {
    const params = await searchParams;
    const range = await resolveRequestRange(params.range);
    const isHybrid = range === 'hybrid';
    const baseUrl = isHybrid ? MODERN_DOMAIN : CLASSIC_DOMAIN;
    const canonicalUrl = getCanonicalUrl('/comparison', range);
    const suffix = isHybrid ? '?range=hybrid' : '';
    const faqs = isHybrid ? MODERN_FAQS : CLASSIC_FAQS;

    const tableSchema = {
        '@context': 'https://schema.org',
        '@type': 'Table',
        name: isHybrid
            ? 'Cultured Stone vs Natural Stone vs ACP Cladding Comparison (India)'
            : 'UrbanClay Terracotta vs Conventional Brick & Exterior Paint Comparison (India)',
        about: isHybrid
            ? 'Price, weight, 10-year total cost, and UV/coastal durability comparison of wall cladding materials in India.'
            : 'Dimensional tolerance, firing temperature, soluble salts, water absorption, and 10-year maintenance comparison in India.',
    };

    const faqSchema = {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqs.map(f => ({
            '@type': 'Question',
            name: f.q,
            acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
    };

    const breadcrumbSchema = {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
            { '@type': 'ListItem', position: 1, name: isHybrid ? 'UrbanClay Stone Series' : 'UrbanClay', item: baseUrl },
            { '@type': 'ListItem', position: 2, name: 'Comparison', item: canonicalUrl },
        ],
    };

    return (
        <main className="min-h-screen bg-[var(--sand)] text-[var(--ink)]">
            <JsonLd data={[tableSchema, faqSchema, breadcrumbSchema]} />
            <SpeakableSchema url={canonicalUrl} cssSelectors={['h1', '.speakable-answer', '.faq-answer']} />
            <Header range={range} />

            <section className="pt-32 pb-16 md:pt-48 md:pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
                <ScrollReveal>
                    <div className="text-center mb-16">
                        <span className="text-[var(--terracotta)] font-bold tracking-[0.2em] uppercase text-xs mb-4 block">
                            {isHybrid ? 'Stone Series Performance Matrix' : 'The Technical Edge'}
                        </span>
                        <h1 className="text-4xl md:text-6xl font-serif text-[#2A1E16] mb-6">
                            {isHybrid ? (
                                <>Cultured Stone vs. <br />Natural Stone &amp; ACP</>
                            ) : (
                                <>UrbanClay® vs. <br />Conventional Market</>
                            )}
                        </h1>
                        <p className="speakable-answer max-w-2xl mx-auto text-lg text-[#5d554f] leading-relaxed">
                            {isHybrid
                                ? 'Engineered stone cladding delivers quarried-stone depth at 60% less weight, calibrated ±1mm thickness, and up to 70% lower 10-year lifecycle cost than natural stone or ACP.'
                                : 'Why architects replace exterior paint and local bricks with UrbanClay kiln-fired terracotta systems — transparent 10-year lifecycle and structural specs.'}
                        </p>
                    </div>
                </ScrollReveal>

                <ScrollReveal>
                    {isHybrid ? (
                        <div className="overflow-x-auto rounded-3xl border border-[var(--ink)]/10 bg-white shadow-2xl">
                            <table className="w-full text-left text-sm min-w-[680px]">
                                <thead>
                                    <tr className="bg-[#1C1F24] text-white">
                                        <th className="py-6 px-6 font-serif text-lg">Comparison Metric</th>
                                        <th className="py-6 px-6 font-bold text-[#8FB3CC]">UrbanClay Stone Series</th>
                                        <th className="py-6 px-6 font-medium text-white/70">Natural Quarried Stone</th>
                                        <th className="py-6 px-6 font-medium text-white/70">ACP / HPL Cladding</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-[var(--ink)]/10">
                                    {MODERN_BENCHMARK_ROWS.map((row) => (
                                        <tr key={row.metric} className="hover:bg-slate-50/80 transition-colors">
                                            <td className="py-5 px-6 font-semibold text-[#121417]">{row.metric}</td>
                                            <td className="py-5 px-6 font-bold text-[#4A6B82] bg-[#4A6B82]/[0.04]">{row.urbanclay}</td>
                                            <td className="py-5 px-6 text-slate-500">{row.naturalStone}</td>
                                            <td className="py-5 px-6 text-slate-500">{row.acp}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    ) : (
                        <ComparisonTable />
                    )}
                </ScrollReveal>

                {/* Visible FAQs matching FAQPage Schema */}
                <section className="mt-20 max-w-4xl mx-auto">
                    <h2 className="text-2xl md:text-3xl font-serif text-[#2A1E16] mb-8 text-center">
                        Key Cost &amp; Durability Questions
                    </h2>
                    <div className="space-y-4">
                        {faqs.map((faq, idx) => (
                            <details key={idx} open className="bg-white rounded-2xl border border-[var(--ink)]/10 p-6">
                                <summary className="cursor-pointer font-serif text-lg font-medium text-[#2A1E16] list-none flex justify-between items-center gap-4">
                                    <span>{faq.q}</span>
                                    <span className="text-[var(--terracotta)] text-xl">+</span>
                                </summary>
                                <p className="faq-answer mt-3 pt-3 border-t border-[var(--ink)]/10 text-sm text-[#5d554f] leading-relaxed">
                                    {faq.a}
                                </p>
                            </details>
                        ))}
                    </div>
                </section>
            </section>

            <section className="bg-white py-20 border-t border-[var(--line)]">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-3xl font-serif text-[#2A1E16] mb-8">Ready to specify with confidence?</h2>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link href={`/products${suffix}`} className="px-8 py-4 rounded-full bg-[var(--terracotta)] text-white font-semibold hover:opacity-90 transition-opacity">
                            {isHybrid ? 'Explore Modern Stone Collection' : 'Explore Clay Systems'}
                        </Link>
                        <Link href={`/contact${suffix}`} className="px-8 py-4 rounded-full border border-[var(--ink)]/15 hover:bg-[var(--sand)] transition-colors text-[var(--ink)] font-medium">
                            Request Free Sample Box
                        </Link>
                    </div>
                </div>
            </section>

            <Footer range={range} />
        </main>
    );
}
