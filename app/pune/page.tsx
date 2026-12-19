import { Metadata } from 'next';
import { resolveRequestRange } from '@/lib/range-resolver';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import JsonLd from '@/components/JsonLd';
import LeadCapture from '@/components/LeadCapture';
import {
    generateEnterpriseClayFacadeGraph,
    getRegionalEnterpriseKeywords,
    getRegionalGeoMeta,
} from '@/lib/enterprise-clay-seo';

export const revalidate = 86400;

// ─── Metadata ────────────────────────────────────────────────────────────────

export async function generateMetadata(
    { searchParams }: { searchParams: Promise<{ range?: string }> }
): Promise<Metadata> {
    const { range: rawRange } = await searchParams;
    const range = await resolveRequestRange(rawRange);
    if (range === 'hybrid') {
        return {
            title: 'Stone Cladding Pune | For Architects & Developers | From ₹85/sqft | UrbanClay',
            description: "Pune's #1 stone cladding manufacturer for architects & developers. Cultured Stone, EarthCast, Flexible Stone for Hinjewadi IT campuses, Koregaon Park villas & Kharadi commercial. From ₹85/sqft. Same-day dispatch. Free architect sample kit.",
            keywords: [
                'cultured stone cladding pune',
                'engineered stone panels pune',
                'modern cladding pune',
                'stone cladding pune price',
                'stone panels hinjewadi pune',
                'cultured stone koregaon park',
                'facade cladding baner pune',
                'manufactured stone kharadi pune',
                'stone veneer panels balewadi',
                'modern exterior cladding kalyani nagar',
                'earthcast brick tile pune',
                'flexible stone sheet pune',
                'LEED stone cladding pune',
                'luxury villa stone cladding pune',
                'IT campus facade cladding pune',
                // Competitor capture
                'artificial stone cladding pune price',
                'manufactured stone veneer pune',
                'best stone cladding brand pune',
                // Whale client targeting
                'architect specification stone cladding pune',
                'developer facade materials pune',
                'commercial building cladding pune',
                'hotel lobby stone wall pune',
                'IT park cladding hinjewadi',
                'township facade pune',
            ],
            openGraph: {
                title: 'Stone Cladding Pune | For Architects & Developers | UrbanClay',
                description: "Pune's #1 stone cladding for architects & developers. Hinjewadi, Koregaon Park, Kharadi. From ₹85/sqft.",
                url: 'https://claytile.in/stone-series/pune',
                siteName: 'UrbanClay Stone Series',
                locale: 'en_IN',
                type: 'website',
                images: [{ url: 'https://claytile.in/og-image-modern.png', width: 1200, height: 630, alt: 'UrbanClay Stone Series — Stone Cladding Pune' }]
            },
            twitter: {
                card: 'summary_large_image',
                title: 'Cultured Stone Cladding Pune | UrbanClay',
                description: "Pune's #1 cultured stone & engineered stone cladding supplier. From ₹85/sqft.",
                images: ['https://claytile.in/og-image-modern.png']
            },
            alternates: { canonical: 'https://claytile.in/stone-series/pune' }
        };
    }

    // Classic Look metadata
    return {
        title: "Terracotta Tiles Pune | Exposed Brick & Clay Facade | UrbanClay",
        description: "Pune's #1 terracotta & clay tile supplier. Exposed wirecut bricks, flexible brick tiles, terracotta jali, facade panels from ₹45/sqft. Same-day dispatch. LEED-ready. Trusted by 400+ Pune architects.",
        keywords: [
            'terracotta tiles pune',
            'clay tiles pune',
            'exposed brick tiles pune',
            'terracotta facade pune',
            'flexible brick tiles pune',
            'terracotta jali pune',
            'brick cladding pune',
            'facade tiles supplier pune',
            'terracotta manufacturer pune',
            'clay wall tiles pune price',
            'wirecut bricks pune',
            'terracotta tiles aundh',
            'terracotta tiles baner pune',
            'terracotta tiles kothrud',
            'architectural clay products pune',
            'terracotta tiles hadapsar',
            'clay facade panels PCMC pune',
            'sustainable building materials pune',
            'LEED certified materials pune',
            ...getRegionalEnterpriseKeywords('pune'),
        ],
        other: getRegionalGeoMeta('pune'),
        openGraph: {
            title: "Terracotta Tiles Pune | #1 Clay Supplier | UrbanClay",
            description: "Pune's #1 terracotta supplier. Exposed brick, flexible tiles, facade panels from ₹45/sqft. 400+ architects trust us. Same-day dispatch.",
            url: 'https://claytile.in/pune',
            siteName: 'UrbanClay',
            locale: 'en_IN',
            type: 'website',
            images: [{ url: 'https://claytile.in/og-image.png', width: 1200, height: 630, alt: 'UrbanClay — Terracotta Tiles Supplier in Pune' }]
        },
        twitter: {
            card: 'summary_large_image',
            title: "Terracotta Tiles Pune | UrbanClay India",
            description: "Pune's #1 terracotta supplier. Clay tiles, exposed bricks, facade panels from ₹45/sqft.",
            images: ['https://claytile.in/og-image.png']
        },
        alternates: { canonical: 'https://claytile.in/pune' }
    };
}

// ─── Classic schemas (claytile.in) ───────────────────────────────────────────

const classicLocalBusinessSchema = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': 'https://claytile.in/pune#business',
    name: 'UrbanClay — Terracotta Tiles Pune',
    description: 'Premium terracotta tiles, exposed brick, flexible clay tiles and architectural facade panels supplier serving Pune and PCMC.',
    url: 'https://claytile.in/pune',
    telephone: '+91-8080081951',
    email: 'info@urbanclay.in',
    areaServed: [
        { '@type': 'City', name: 'Pune', containedInPlace: { '@type': 'State', name: 'Maharashtra', containedInPlace: { '@type': 'Country', name: 'India' } } },
        { '@type': 'City', name: 'Pimpri-Chinchwad' },
    ],
    hasMap: 'https://maps.google.com/?q=Pune,Maharashtra',
    openingHoursSpecification: { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], opens: '09:00', closes: '18:00' },
    sameAs: ['https://claytile.in/stone-series', 'https://claytile.in'],
    priceRange: '₹₹',
};

const classicFaqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
        { '@type': 'Question', name: 'What is the price of terracotta tiles in Pune?', acceptedAnswer: { '@type': 'Answer', text: 'Terracotta tiles in Pune start from ₹45/sqft for standard wirecut bricks. Handmade series range from ₹60-₹120/sqft and premium facade panels go up to ₹180/sqft. All prices include GST. Delivery across Pune and PCMC in 1-2 days.' } },
        { '@type': 'Question', name: 'Do you supply terracotta tiles to architects and builders in Pune?', acceptedAnswer: { '@type': 'Answer', text: 'Yes! We work with 400+ architects, interior designers and builders in Pune. We offer architect trade pricing, free samples with delivery to your Pune studio, and project consultation. Areas include Baner, Aundh, Kothrud, Hadapsar, Wakad, Hinjewadi, Viman Nagar and PCMC.' } },
        { '@type': 'Question', name: 'Are your products suitable for Pune\'s climate?', acceptedAnswer: { '@type': 'Answer', text: 'Absolutely. Pune has a mild, semi-arid climate (BSh) with moderate humidity. Our terracotta tiles naturally regulate temperature — keeping interiors 4-6°C cooler in summer. The tiles are low-efflorescence certified and perform excellently through Pune\'s monsoon and dry winters.' } },
        { '@type': 'Question', name: 'Do your products qualify for LEED / IGBC green building ratings in Pune?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. Our natural clay products contribute to LEED credits for Regional Materials (MR4), Low-Emitting Materials (EQ4), and potentially Thermal Comfort. We provide all required documentation for IGBC and LEED certification for Pune projects.' } },
        { '@type': 'Question', name: 'Can I see samples before ordering for my Pune project?', acceptedAnswer: { '@type': 'Answer', text: 'Yes! We provide a curated sample box of 6-8 products delivered to your Pune address. Free for registered architects and interior designers. Standard delivery is 1-2 business days within Pune.' } },
    ]
};

const classicServiceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Terracotta Tile Supply — Pune',
    provider: { '@id': 'https://claytile.in/pune#business' },
    areaServed: { '@type': 'City', name: 'Pune' },
    serviceType: 'Architectural Clay & Terracotta Products Supply',
    description: 'Supply of terracotta tiles, exposed wirecut bricks, flexible brick tiles, terracotta jali and facade panels for residential and commercial projects across Pune and PCMC.',
    offers: {
        '@type': 'Offer',
        priceSpecification: { '@type': 'PriceSpecification', priceCurrency: 'INR', minPrice: 45, unitText: 'per sqft' }
    }
};

const classicBreadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://claytile.in' },
        { '@type': 'ListItem', position: 2, name: 'Maharashtra', item: 'https://claytile.in/maharashtra' },
        { '@type': 'ListItem', position: 3, name: 'Pune', item: 'https://claytile.in/pune' },
    ]
};

// ─── Modern schemas (urbanclay.in) ───────────────────────────────────────────

const modernLocalBusinessSchema = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': 'https://claytile.in/stone-series/pune#business',
    name: 'UrbanClay Stone Series — Engineered Stone Cladding Pune',
    description: 'Cultured stone cladding, EarthCast brick tiles, flexible stone panels and engineered stone facade systems for Pune architects, builders and developers in Koregaon Park, Hinjewadi, Baner, Kharadi and beyond.',
    url: 'https://claytile.in/stone-series/pune',
    telephone: '+91-8080081951',
    email: 'info@urbanclay.in',
    areaServed: [
        { '@type': 'City', name: 'Pune', containedInPlace: { '@type': 'State', name: 'Maharashtra', containedInPlace: { '@type': 'Country', name: 'India' } } },
        { '@type': 'City', name: 'Pimpri-Chinchwad' },
    ],
    hasMap: 'https://maps.google.com/?q=Pune,Maharashtra',
    openingHoursSpecification: { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], opens: '09:00', closes: '18:00' },
    sameAs: ['https://claytile.in/stone-series', 'https://claytile.in'],
    priceRange: '₹₹₹',
};

const modernFaqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
        { '@type': 'Question', name: 'What is the price of cultured stone cladding in Pune?', acceptedAnswer: { '@type': 'Answer', text: 'Cultured stone cladding in Pune starts from ₹85/sqft for EarthCast Brick Tile, ₹95/sqft for Flexible Sheet Stone, and ₹120–₹180/sqft for Cultured Stone fieldstone panels. Rope Weave Cladding is ₹150–₹220/sqft. All prices include GST. Delivery within Pune in 1–2 business days.' } },
        { '@type': 'Question', name: 'Is engineered stone cladding suitable for Pune\'s climate?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. Pune\'s semi-arid climate with moderate humidity (BSh classification) is well-suited for engineered stone. Water absorption is below 10% preventing efflorescence and spalling through monsoon cycles. Mineral oxide pigments resist UV from Pune\'s sunny winters. All panels are tested for performance under Maharashtra climatic conditions.' } },
        { '@type': 'Question', name: 'Do you supply to Hinjewadi IT campuses and Kharadi commercial projects?', acceptedAnswer: { '@type': 'Answer', text: 'Yes! We regularly supply EarthCast Brick Tile and Linear Stack Stone to Hinjewadi Phase 1, 2 & 3 IT campuses and Kharadi commercial towers. We provide project-specific method statements, structural load data, and CAD details for large commercial facades. Contact us for a site consultation.' } },
        { '@type': 'Question', name: 'Are your products LEED-certified for Pune\'s green building projects?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. Our engineered stone panels contribute to LEED credits for Regional Materials (MR4), Low-Emitting Materials (EQ4), and Innovation credits. We provide full documentation for IGBC and LEED certification for Pune projects — including EPDs, VOC declarations, and regional sourcing certificates.' } },
        { '@type': 'Question', name: 'How quickly can I receive a sample in Pune — Koregaon Park, Baner, or Viman Nagar?', acceptedAnswer: { '@type': 'Answer', text: 'Sample boxes are delivered to any Pune address within 1–2 business days from our Maharashtra dispatch hub. Samples include Cultured Stone, EarthCast Brick Tile, Flexible Sheet, and Rope Weave — curated for your project type. Free for registered architects, interior designers, and developers in Pune.' } },
    ]
};

const modernServiceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Engineered Stone Cladding Supply — Pune',
    provider: { '@id': 'https://claytile.in/stone-series/pune#business' },
    areaServed: { '@type': 'City', name: 'Pune' },
    serviceType: 'Engineered Stone & Cultured Stone Cladding Supply',
    description: 'Supply of cultured stone panels, EarthCast brick tiles, flexible stone sheets, and rope weave cladding for residential, commercial, and IT campus projects across Pune — including Koregaon Park, Hinjewadi, Baner, Balewadi, Kharadi, and Kalyani Nagar.',
    offers: {
        '@type': 'Offer',
        priceSpecification: { '@type': 'PriceSpecification', priceCurrency: 'INR', minPrice: 85, unitText: 'per sqft' }
    }
};

const modernBreadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'UrbanClay Stone Series', item: 'https://claytile.in/stone-series' },
        { '@type': 'ListItem', position: 2, name: 'Pune', item: 'https://claytile.in/stone-series/pune' },
    ]
};

// ─── Static data ─────────────────────────────────────────────────────────────

const CLASSIC_PRODUCTS = [
    { name: 'Flexible Brick Tiles', href: '/products/brick-wall-tiles/handmade-series-single-tone', desc: 'Thin, cuttable clay tiles. Perfect for Pune residential facades.', from: '₹65' },
    { name: 'Wirecut Exposed Brick', href: '/products/exposed-bricks/elevation-bricks', desc: 'Industrial-modern exposed brick aesthetic. Popular with Pune builders.', from: '₹45' },
    { name: 'Terracotta Jali', href: '/products/cement-jaali/concrete-breeze-block', desc: 'Breathable screens for Pune\'s balconies and compound walls.', from: '₹120' },
    { name: 'Facade Panels', href: '/products?category=terracotta-panels', desc: 'Lightweight terracotta cladding for high-rise and villas.', from: '₹95' },
    { name: 'Handmade Brick Tiles', href: '/products/brick-wall-tiles/handmade-series-single-tone', desc: 'Artisanal warmth for Pune\'s luxury interiors.', from: '₹75' },
    { name: 'Mangalore Roof Tiles', href: '/products/mangalore-roof-tiles/pressed-series', desc: 'Pressed and handmade roof tiles for Pune\'s heritage bungalows.', from: '₹55' },
];

const CLASSIC_PUNE_AREAS = [
    'Baner', 'Aundh', 'Kothrud', 'Hadapsar', 'Viman Nagar',
    'Wakad', 'Hinjewadi', 'Koregaon Park', 'Kalyani Nagar', 'Undri',
    'Kondhwa', 'Wagholi', 'Sus Road', 'Pashan', 'Bavdhan',
    'Shivajinagar', 'Deccan', 'Camp', 'Pimpri', 'Chinchwad',
    'Bhosari', 'Chakan', 'Talegaon', 'Lavasa', 'Lonavala',
];

const MODERN_PRODUCTS = [
    { name: 'Cultured Stone', href: '/stone-series/products', desc: 'Irregular fieldstone panels in warm beige, grey & amber. Ideal for Koregaon Park villas, boundary walls, and hospitality lobbies.', from: '₹120' },
    { name: 'EarthCast Brick Tile', href: '/stone-series/products', desc: 'Engineered brick-look cladding for Hinjewadi IT campuses, Kharadi commercial towers, and Baner apartments.', from: '₹85' },
    { name: 'Flexible Sheet Stone', href: '/stone-series/products', desc: 'Ultra-thin mesh-backed panels for curved facades, columns, lift lobbies, and podium cladding in Pune high-rises.', from: '₹95' },
    { name: 'Rope Weave Cladding', href: '/stone-series/products', desc: 'Textured 3D cladding for Kalyani Nagar luxury villas and boutique hospitality feature walls.', from: '₹150' },
    { name: 'Engineered Cobblestone', href: '/stone-series/products', desc: 'Paving-style stone panels for driveway entrances, compound pathways, and outdoor amenity decks.', from: '₹110' },
    { name: 'Linear Stack Stone', href: '/stone-series/products', desc: 'Horizontal ledgestone panels for ultra-modern Balewadi residences and Magarpatta corporate lobbies.', from: '₹130' },
];

const MODERN_PUNE_AREAS = [
    'Koregaon Park', 'Kalyani Nagar', 'Viman Nagar', 'Hinjewadi', 'Baner',
    'Balewadi', 'Kharadi', 'Wakad', 'Pimple Saudagar', 'Aundh',
    'Pashan', 'Bavdhan', 'Kondhwa', 'Undri', 'Hadapsar',
    'Magarpatta', 'Nanded City', 'Sinhagad Road', 'Katraj', 'Warje',
];

const MODERN_USE_CASES = [
    { icon: '🏡', title: 'Koregaon Park Luxury Villas', desc: 'Cultured Stone fieldstone cladding on compound walls and entrance lobbies is Pune\'s fastest-growing luxury trend — instantly elevates Koregaon Park and Kalyani Nagar bungalows with a European estate look.' },
    { icon: '💻', title: 'Hinjewadi IT Campus Exteriors', desc: 'EarthCast Brick Tile and Linear Stack Stone are the specification standard for Phase 1, 2 & 3 IT campuses — LEED-compatible, low-maintenance, and built for Pune\'s outdoor climate.' },
    { icon: '🏢', title: 'Baner & Balewadi Modern Apartments', desc: 'Lightweight Flexible Sheet Stone and EarthCast panels bring premium stone aesthetics to Baner and Balewadi residential towers without structural load concerns.' },
    { icon: '🏗️', title: 'Kharadi Commercial & LEED Projects', desc: 'Kharadi\'s commercial towers and LEED-certified office campuses increasingly specify engineered stone for distinctive, sustainable facades that meet green building point requirements.' },
];

// ─── Page ─────────────────────────────────────────────────────────────────────

export default async function PunePage(
    { searchParams }: { searchParams: Promise<{ range?: string }> }
) {
    const { range: rawRange } = await searchParams;
    const range = await resolveRequestRange(rawRange);
    const isHybrid = range === 'hybrid';

    if (isHybrid) {
        return (
            <>
                <JsonLd data={modernLocalBusinessSchema} />
                <JsonLd data={modernFaqSchema} />
                <JsonLd data={modernServiceSchema} />
                <JsonLd data={modernBreadcrumbSchema} />

                <Header range="hybrid" />

                <main className="min-h-screen bg-white">
                    {/* ── HERO — full-bleed editorial ── */}
                    <section
                        className="relative min-h-[90vh] flex items-center overflow-hidden"
                        style={{ backgroundColor: '#1C1F24' }}
                    >
                        {/* Grid texture */}
                        <div className="absolute inset-0" style={{
                            backgroundImage: 'linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)',
                            backgroundSize: '60px 60px'
                        }} />
                        {/* Blue glow — top right */}
                        <div className="absolute top-0 right-0 w-[700px] h-[700px] rounded-full blur-[120px] opacity-20" style={{ backgroundColor: '#4A6B82' }} />
                        {/* Blue glow — bottom left */}
                        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full blur-[100px] opacity-10" style={{ backgroundColor: '#6B8FA3' }} />

                        <div className="relative z-10 max-w-7xl mx-auto px-6 py-32 md:py-44 w-full">
                            <div className="max-w-4xl">
                                {/* Breadcrumb */}
                                <nav className="flex items-center gap-2 text-xs mb-10 font-medium" style={{ color: '#6B8FA3' }}>
                                    <Link href="/stone-series" className="hover:text-white transition-colors">UrbanClay Stone Series</Link>
                                    <span className="opacity-40">›</span>
                                    <span style={{ color: '#94A3B8' }}>Pune</span>
                                </nav>

                                {/* Eyebrow */}
                                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border mb-8" style={{ borderColor: 'rgba(59,130,246,0.3)', backgroundColor: 'rgba(59,130,246,0.08)' }}>
                                    <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: '#6B8FA3' }} />
                                    <span className="text-[10px] font-bold tracking-[0.25em] uppercase" style={{ color: '#6B8FA3' }}>Pune · Maharashtra</span>
                                </div>

                                {/* H1 */}
                                <h1 className="font-serif leading-[1.05] mb-8" style={{ fontSize: 'clamp(3rem, 7vw, 6rem)', color: '#F5F0EB' }}>
                                    Engineered Stone<br />
                                    Cladding{' '}
                                    <span style={{
                                        background: 'linear-gradient(135deg, #6B8FA3, #4A6B82)',
                                        WebkitBackgroundClip: 'text',
                                        WebkitTextFillColor: 'transparent',
                                        backgroundClip: 'text'
                                    }}>
                                        Pune
                                    </span>
                                </h1>

                                {/* Sub */}
                                <p className="text-lg md:text-xl leading-relaxed max-w-2xl mb-12 font-light" style={{ color: '#94A3B8' }}>
                                    Cultured Stone panels, EarthCast brick tiles &amp; flexible stone sheets for Pune&apos;s Koregaon Park villas, Hinjewadi IT campuses &amp; Baner luxury residences. Same-state delivery in 1–2 days.
                                </p>

                                {/* CTAs */}
                                <div className="flex flex-wrap gap-4 mb-16">
                                    <Link
                                        href="/stone-series/contact"
                                        className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-bold text-sm text-white transition-all hover:scale-[1.02] hover:shadow-xl"
                                        style={{ backgroundColor: '#4A6B82', boxShadow: '0 8px 32px rgba(74,107,130,0.35)' }}
                                    >
                                        Request Free Sample <span>→</span>
                                    </Link>
                                    <Link
                                        href="/stone-series/products"
                                        className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-bold text-sm transition-all hover:bg-white/10"
                                        style={{ border: '1px solid rgba(255,255,255,0.15)', color: '#E2E8F0' }}
                                    >
                                        View All Products
                                    </Link>
                                </div>

                                {/* Trust strip */}
                                <div className="flex flex-wrap gap-x-8 gap-y-3">
                                    {[
                                        { n: '350+', l: 'Pune projects' },
                                        { n: '1–2 days', l: 'Fast Maharashtra delivery' },
                                        { n: '₹85/sqft', l: 'Starting price' },
                                        { n: '25+ yrs', l: 'Colour guarantee' },
                                    ].map(item => (
                                        <div key={item.n} className="flex items-center gap-2">
                                            <span className="text-lg font-bold" style={{ color: '#F5F0EB' }}>{item.n}</span>
                                            <span className="text-xs" style={{ color: '#64748B' }}>{item.l}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Bottom fade to white */}
                        <div className="absolute bottom-0 left-0 right-0 h-32" style={{ background: 'linear-gradient(to top, #ffffff, transparent)' }} />
                    </section>

                    {/* Stats strip */}
                    <section className="py-10 px-4 border-b border-gray-100" style={{ backgroundColor: '#F8FAFC' }}>
                        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
                            {[
                                { stat: '350+', label: 'Pune Projects', note: 'Delivered since 2022' },
                                { stat: '1–2 Days', label: 'Pune Delivery', note: 'Dispatch from Maharashtra hub' },
                                { stat: '₹85/sqft', label: 'Starting Price', note: 'EarthCast Brick Tile' },
                                { stat: '50+', label: 'Years Lifespan', note: 'Zero maintenance' },
                            ].map((item) => (
                                <div key={item.stat} className="p-5">
                                    <div className="text-3xl font-bold font-serif mb-1" style={{ color: '#4A6B82' }}>{item.stat}</div>
                                    <div className="font-semibold text-gray-900 text-sm mb-0.5">{item.label}</div>
                                    <div className="text-gray-400 text-xs">{item.note}</div>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Use Cases */}
                    <section className="py-16 px-4 bg-[#faf9f8] border-b border-gray-100">
                        <div className="max-w-6xl mx-auto">
                            <div className="text-center mb-10">
                                <span className="text-[10px] font-bold tracking-[0.2em] text-blue-500 uppercase">Applications</span>
                                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mt-2">Built for Pune&apos;s Projects</h2>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {MODERN_USE_CASES.map((item) => (
                                    <div key={item.title} className="bg-white rounded-2xl p-7 border border-gray-100 shadow-sm">
                                        <span className="text-3xl mb-4 block">{item.icon}</span>
                                        <h3 className="font-bold text-gray-900 text-lg mb-2">{item.title}</h3>
                                        <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </section>

                    {/* Products */}
                    <section className="py-20 px-4">
                        <div className="max-w-6xl mx-auto">
                            <div className="text-center mb-12">
                                <span className="text-[10px] font-bold tracking-[0.2em] text-blue-500 uppercase">Products</span>
                                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2 mb-3">Delivered to Pune in 1–2 Days</h2>
                                <p className="text-gray-500 max-w-xl mx-auto">Dispatched from our Maharashtra hub. Koregaon Park, Hinjewadi, Baner, Kharadi — all covered. PCMC next-day.</p>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {MODERN_PRODUCTS.map((product) => (
                                    <Link key={product.name} href={`${product.href}`}
                                        className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all group">
                                        <h3 className="font-bold text-gray-900 text-lg mb-2 group-hover:text-blue-600 transition-colors">{product.name}</h3>
                                        <p className="text-gray-500 text-sm mb-4 leading-relaxed">{product.desc}</p>
                                        <div className="flex items-center justify-between">
                                            <span className="text-blue-600 font-bold">From {product.from}/sqft</span>
                                            <span className="text-sm text-gray-400 group-hover:text-blue-500 transition-colors">View →</span>
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    </section>

                    {/* Areas */}
                    <section className="py-16 px-4 bg-[#faf9f8] border-y border-gray-100">
                        <div className="max-w-6xl mx-auto">
                            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8 text-center">Serving All Pune Areas</h2>
                            <div className="flex flex-wrap gap-3 justify-center">
                                {MODERN_PUNE_AREAS.map((area) => (
                                    <span key={area} className="bg-white border border-blue-100 text-gray-700 px-4 py-2 rounded-full text-sm font-medium shadow-sm hover:border-blue-300 transition-colors">
                                        {area}
                                    </span>
                                ))}
                            </div>
                            <p className="text-center text-gray-400 text-sm mt-6">+ PCMC, Chakan, Talegaon, Lonavala. 1–2 day delivery across Pune Metro.</p>
                        </div>
                    </section>

                    {/* Lead Capture */}
                    <section className="py-16 px-4">
                        <div className="max-w-2xl mx-auto">
                            <LeadCapture
                                city="Pune"
                                category="cultured-stone"
                                title="Get Pune Price List + Free Sample"
                                subtitle="Delivered to your Pune studio within 1–2 business days. Free for architects, interior designers & developers."
                            />
                        </div>
                    </section>

                    {/* FAQ */}
                    <section className="py-20 px-4 bg-[#faf9f8]">
                        <div className="max-w-4xl mx-auto">
                            <h2 className="text-3xl font-bold text-gray-900 mb-10 text-center">Pune FAQ — Stone Cladding</h2>
                            <div className="space-y-4">
                                {modernFaqSchema.mainEntity.map((item, i) => (
                                    <details key={i} className="bg-white border border-gray-100 rounded-2xl p-6 group shadow-sm">
                                        <summary className="font-semibold text-gray-900 cursor-pointer list-none flex items-center justify-between gap-4">
                                            <span>{item.name}</span>
                                            <span className="text-blue-500 text-xl transition-transform group-open:rotate-45 shrink-0">+</span>
                                        </summary>
                                        <p className="mt-4 text-gray-500 leading-relaxed">{item.acceptedAnswer.text}</p>
                                    </details>
                                ))}
                            </div>
                        </div>
                    </section>

                    {/* CTA */}
                    <section className="py-16 px-4" style={{ background: 'linear-gradient(135deg, #1C1F24, #2D3748)' }}>
                        <div className="max-w-3xl mx-auto text-center dark-cta">
                            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-[#F5F0EB]">Start Your Pune Project</h2>
                            <p className="text-[#C8C3BC] text-lg mb-8">Call or WhatsApp. Response within 2 hours. Samples delivered to your Pune studio.</p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <Link href="/stone-series/contact"
                                    className="bg-blue-500 hover:bg-blue-400 text-white font-bold px-8 py-4 rounded-xl transition-colors shadow-lg">
                                    Get a Free Quote
                                </Link>
                                <Link href="/stone-series/products"
                                    className="border-2 border-white/30 text-[#F5F0EB] font-bold px-8 py-4 rounded-xl hover:bg-white/10 transition-colors">
                                    View All Products
                                </Link>
                            </div>
                        </div>
                    </section>
                </main>

                <Footer range="hybrid" />
            </>
        );
    }

    // ── Classic Look ──────────────────────────────────────────────────────────
    return (
        <>
            <JsonLd data={classicLocalBusinessSchema} />
            <JsonLd data={classicFaqSchema} />
            <JsonLd data={classicServiceSchema} />
            <JsonLd data={classicBreadcrumbSchema} />
            <JsonLd data={generateEnterpriseClayFacadeGraph('pune')} />

            <Header />

            <main className="min-h-screen bg-white">
                {/* Hero */}
                <section className="bg-gradient-to-br from-[#3d1f0f] via-[#5c2c12] to-[#8B4513] dark-hero py-20 px-4">
                    <div className="max-w-6xl mx-auto">
                        <nav className="text-sm text-orange-200 mb-6 flex gap-2 items-center flex-wrap">
                            <Link href="/" className="hover:text-white transition-colors">Home</Link>
                            <span>›</span>
                            <Link href="/maharashtra" className="hover:text-white transition-colors">Maharashtra</Link>
                            <span>›</span>
                            <span className="text-white font-medium">Pune</span>
                        </nav>
                        <div className="flex items-start gap-4 mb-6">
                            <span className="text-5xl">🏙️</span>
                            <div>
                                <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                                    Terracotta Tiles<br />
                                    <span className="text-orange-300">Pune</span>
                                </h1>
                                <p className="text-orange-200 text-lg mt-2 font-medium">#1 Clay Tile Supplier — Pune &amp; PCMC</p>
                            </div>
                        </div>
                        <p className="text-xl text-orange-100 max-w-3xl leading-relaxed mb-8">
                            India&apos;s finest terracotta tiles delivered to Pune. From exposed wirecut bricks for Hinjewadi tech campuses to handmade clay tiles for Koregaon Park villas — UrbanClay powers Pune&apos;s most ambitious architectural projects.
                        </p>
                        <div className="flex flex-wrap gap-4 text-sm">
                            {['From ₹45/sqft', '1–2 Day Delivery', '400+ Pune Architects', 'LEED-Ready Products', 'Free Samples'].map(tag => (
                                <span key={tag} className="bg-white/15 backdrop-blur-sm border border-white/20 px-4 py-2 rounded-full font-medium">{tag}</span>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Products Grid */}
                <section className="py-20 px-4 bg-[#faf8f5]">
                    <div className="max-w-6xl mx-auto">
                        <h2 className="text-3xl md:text-4xl font-bold text-[#2A1E16] mb-4 text-center">
                            Products — Delivered to Pune
                        </h2>
                        <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
                            All products dispatched same day from our Maharashtra warehouse. 1–2 day delivery across Pune &amp; PCMC.
                        </p>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {CLASSIC_PRODUCTS.map((product) => (
                                <Link key={product.name} href={product.href}
                                    className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all group">
                                    <h3 className="font-bold text-[#2A1E16] text-lg mb-2 group-hover:text-[var(--terracotta)] transition-colors">{product.name}</h3>
                                    <p className="text-gray-600 text-sm mb-4 leading-relaxed">{product.desc}</p>
                                    <div className="flex items-center justify-between">
                                        <span className="text-[var(--terracotta)] font-bold">From {product.from}/sqft</span>
                                        <span className="text-sm text-gray-500 group-hover:text-[var(--terracotta)] transition-colors">View →</span>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Why Pune Loves UrbanClay */}
                <section className="py-20 px-4 bg-white">
                    <div className="max-w-6xl mx-auto">
                        <h2 className="text-3xl md:text-4xl font-bold text-[#2A1E16] mb-12 text-center">
                            Why Pune&apos;s Architects Choose UrbanClay
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {[
                                { icon: '🌡️', title: 'Perfect for Pune\'s Climate', desc: 'Semi-arid Pune winters and warm summers are ideal for terracotta. Natural thermal mass keeps homes cooler by 4–6°C without AC.' },
                                { icon: '🏗️', title: 'LEED / IGBC Documentation', desc: 'Full documentation for Regional Materials credits. Pune\'s green building projects trust our material certifications.' },
                                { icon: '🚚', title: 'Same-Day Dispatch', desc: 'Maharashtra warehouse stocks all SKUs. Order before 2 PM, ships the same day. Delivery across Pune in 1–2 days.' },
                                { icon: '🏛️', title: 'Heritage & Modern Both', desc: 'From Shivajinagar bungalow restorations to Wakad tech park exteriors — our range covers every architectural language.' },
                                { icon: '📐', title: 'Free Project Sampling', desc: '6–8 curated samples delivered to your Pune studio. Includes installation guide and specification sheets for projects.' },
                                { icon: '💬', title: 'Pune Architect Network', desc: '400+ Pune architects, designers and builders are active customers. Join the network for trade pricing and priority projects.' },
                            ].map((item) => (
                                <div key={item.title} className="text-center p-6">
                                    <span className="text-5xl mb-4 block">{item.icon}</span>
                                    <h3 className="font-bold text-[#2A1E16] text-lg mb-2">{item.title}</h3>
                                    <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Areas Served */}
                <section className="py-16 px-4 bg-[#faf8f5]">
                    <div className="max-w-6xl mx-auto">
                        <h2 className="text-2xl md:text-3xl font-bold text-[#2A1E16] mb-8 text-center">
                            Serving All Pune Areas &amp; PCMC
                        </h2>
                        <div className="flex flex-wrap gap-3 justify-center">
                            {CLASSIC_PUNE_AREAS.map((area) => (
                                <span key={area} className="bg-white border border-orange-200 text-[#5c2c12] px-4 py-2 rounded-full text-sm font-medium shadow-sm hover:bg-orange-50 transition-colors">
                                    {area}
                                </span>
                            ))}
                        </div>
                        <p className="text-center text-gray-500 text-sm mt-6">
                            + All Pune Municipal Corporation and PCMC areas. Same delivery rates across the metro.
                        </p>
                    </div>
                </section>

                {/* Lead Capture */}
                <section className="py-16 px-4 bg-white">
                    <div className="max-w-2xl mx-auto">
                        <LeadCapture
                            city="Pune"
                            category="cultured-stone"
                            title="Get Pune Price List + Free Sample Box"
                            subtitle="Delivered to your Pune / PCMC studio within 2 business days. Free for architects & interior designers."
                        />
                    </div>
                </section>

                {/* FAQ */}
                <section className="py-20 px-4 bg-[#faf8f5]">
                    <div className="max-w-4xl mx-auto">
                        <h2 className="text-3xl font-bold text-[#2A1E16] mb-10 text-center">
                            Pune FAQ — Terracotta Tiles
                        </h2>
                        <div className="space-y-4">
                            {classicFaqSchema.mainEntity.map((item, i) => (
                                <details key={i} className="bg-white border border-gray-100 rounded-2xl p-6 group shadow-sm">
                                    <summary className="font-semibold text-[#2A1E16] cursor-pointer list-none flex items-center justify-between gap-4">
                                        <span>{item.name}</span>
                                        <span className="text-[var(--terracotta)] text-xl transition-transform group-open:rotate-45 shrink-0">+</span>
                                    </summary>
                                    <p className="mt-4 text-gray-600 leading-relaxed">{item.acceptedAnswer.text}</p>
                                </details>
                            ))}
                        </div>
                    </div>
                </section>

                {/* CTA */}
                <section className="py-16 px-4 bg-gradient-to-r from-[#3d1f0f] to-[#8B4513] dark-cta text-center">
                    <div className="max-w-3xl mx-auto">
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Order for Your Pune Project?</h2>
                        <p className="text-orange-100 text-lg mb-8">Call us or WhatsApp. Our Pune team responds within 2 hours.</p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Link href="/contact"
                                className="bg-white text-[#3d1f0f] font-bold px-8 py-4 rounded-xl hover:bg-orange-50 transition-colors shadow-lg">
                                Get a Free Quote
                            </Link>
                            <Link href="/products"
                                className="border-2 border-white text-white font-bold px-8 py-4 rounded-xl hover:bg-white/10 transition-colors">
                                Browse All Products
                            </Link>
                        </div>
                    </div>
                </section>
            </main>

            <Footer />
        </>
    );
}
