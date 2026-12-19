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
            title: 'Stone Cladding Mumbai | For Architects & Developers | From ₹85/sqft | UrbanClay',
            description: "Mumbai's #1 stone cladding manufacturer for architects & developers. Cultured Stone, EarthCast, Flexible Stone — bulk pricing for IT parks, hotels, high-rises & villas. Same-day dispatch from Andheri West. Free architect sample kit.",
            keywords: [
                'cultured stone cladding mumbai',
                'engineered stone panels mumbai',
                'modern cladding mumbai',
                'stone cladding mumbai price',
                'boundary wall stone cladding mumbai',
                'concrete stone panels mumbai architects',
                'facade cladding mumbai',
                'manufactured stone mumbai',
                'stone veneer panels mumbai',
                'modern exterior cladding mumbai',
                'stone cladding bandra powai andheri',
                'cultured stone navi mumbai thane',
                'luxury villa stone cladding mumbai',
                'high rise facade stone panels mumbai',
                'earthcast brick tile mumbai',
                'flexible stone sheet mumbai',
                // Competitor capture
                'artificial stone cladding mumbai price',
                'manufactured stone veneer mumbai',
                'best stone cladding brand mumbai',
                'stone cladding manufacturer mumbai',
                // Whale client targeting
                'architect specification stone cladding mumbai',
                'developer facade materials mumbai',
                'commercial building cladding mumbai',
                'hotel lobby stone wall mumbai',
                'corporate office feature wall mumbai',
                'IT park cladding mumbai',
                'township facade mumbai',
            ],
            openGraph: {
                title: 'Stone Cladding Mumbai | For Architects & Developers | UrbanClay',
                description: "Mumbai's #1 stone cladding for architects & developers. Cultured Stone, EarthCast — from ₹85/sqft. Same-day dispatch.",
                url: 'https://claytile.in/stone-series/mumbai',
                siteName: 'UrbanClay Stone Series',
                locale: 'en_IN',
                type: 'website',
                images: [{ url: 'https://claytile.in/og-image-modern.png', width: 1200, height: 630, alt: 'UrbanClay Stone Series — Stone Cladding Mumbai' }]
            },
            twitter: {
                card: 'summary_large_image',
                title: 'Stone Cladding Mumbai | For Architects & Developers | UrbanClay',
                description: "Mumbai's #1 stone cladding for architects & developers. From ₹85/sqft. Same-day dispatch.",
                images: ['https://claytile.in/og-image-modern.png']
            },
            alternates: { canonical: 'https://claytile.in/stone-series/mumbai' }
        };
    }

    // Classic Look metadata
    return {
        title: 'Terracotta Tiles Mumbai | Exposed Brick & Clay Facade | UrbanClay',
        description: "Mumbai's #1 terracotta & clay tile supplier. Exposed wirecut bricks, flexible brick tiles, terracotta jali & facade panels from ₹45/sqft. Same-day dispatch from Andheri West. LEED-ready. Trusted by 500+ Mumbai architects.",
        keywords: [
            'terracotta tiles mumbai',
            'clay tiles mumbai',
            'exposed brick tiles mumbai',
            'terracotta facade mumbai',
            'flexible brick tiles mumbai',
            'terracotta jali mumbai',
            'brick cladding mumbai',
            'facade tiles supplier mumbai',
            'terracotta manufacturer mumbai',
            'clay wall tiles mumbai price',
            'wirecut bricks mumbai',
            'terracotta tiles bandra',
            'terracotta tiles andheri',
            'terracotta tiles powai',
            'architectural clay products mumbai',
            'terracotta tiles navi mumbai',
            'terracotta tiles thane',
            'clay facade panels mumbai',
            'sustainable building materials mumbai',
            'LEED certified materials mumbai',
            ...getRegionalEnterpriseKeywords('mumbai'),
        ],
        other: getRegionalGeoMeta('mumbai'),
        openGraph: {
            title: 'Terracotta Tiles Mumbai | #1 Clay Supplier | UrbanClay',
            description: "Mumbai's #1 terracotta supplier. Exposed brick, flexible tiles, facade panels from ₹45/sqft. 500+ architects trust us. Same-day dispatch from Andheri West.",
            url: 'https://claytile.in/mumbai',
            siteName: 'UrbanClay',
            locale: 'en_IN',
            type: 'website',
            images: [{ url: 'https://claytile.in/og-image.png', width: 1200, height: 630, alt: 'UrbanClay — Terracotta Tiles Supplier in Mumbai' }]
        },
        twitter: {
            card: 'summary_large_image',
            title: 'Terracotta Tiles Mumbai | UrbanClay India',
            description: "Mumbai's #1 terracotta supplier. Clay tiles, exposed bricks, facade panels from ₹45/sqft.",
            images: ['https://claytile.in/og-image.png']
        },
        alternates: { canonical: 'https://claytile.in/mumbai' }
    };
}

// ─── Classic schemas (claytile.in) ───────────────────────────────────────────

const classicLocalBusinessSchema = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': 'https://claytile.in/mumbai#business',
    name: 'UrbanClay — Terracotta Tiles Mumbai',
    description: 'Premium terracotta tiles, exposed brick, flexible clay tiles and architectural facade panels supplier headquartered in Andheri West, serving Mumbai, Navi Mumbai and Thane.',
    url: 'https://claytile.in/mumbai',
    telephone: '+91-8080081951',
    email: 'info@urbanclay.in',
    address: {
        '@type': 'PostalAddress',
        streetAddress: '203 Anurag Business Center, Chembur',
        addressLocality: 'Mumbai',
        addressRegion: 'Maharashtra',
        postalCode: '400071',
        addressCountry: 'IN',
    },
    areaServed: [
        { '@type': 'City', name: 'Mumbai', containedInPlace: { '@type': 'State', name: 'Maharashtra', containedInPlace: { '@type': 'Country', name: 'India' } } },
        { '@type': 'City', name: 'Navi Mumbai' },
        { '@type': 'City', name: 'Thane' },
    ],
    hasMap: 'https://maps.google.com/?q=Andheri+West,Mumbai,Maharashtra',
    openingHoursSpecification: { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], opens: '09:00', closes: '18:00' },
    sameAs: ['https://claytile.in/stone-series', 'https://claytile.in'],
    priceRange: '₹₹',
};

const classicFaqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
        { '@type': 'Question', name: 'What is the price of terracotta tiles in Mumbai?', acceptedAnswer: { '@type': 'Answer', text: 'Terracotta tiles in Mumbai start from ₹45/sqft for standard wirecut bricks. Handmade series range from ₹60–₹120/sqft and premium facade panels go up to ₹180/sqft. All prices include GST. Same-day dispatch from our Andheri West facility, delivered to any Mumbai address within 1–2 hours.' } },
        { '@type': 'Question', name: 'Do you supply terracotta tiles to architects and builders in Mumbai?', acceptedAnswer: { '@type': 'Answer', text: 'Yes! We work with 500+ architects, interior designers and builders in Mumbai. We offer architect trade pricing, free samples with delivery to your studio, and project consultation. Areas include Bandra, Powai, Andheri, Juhu, Worli, Lower Parel, BKC, South Mumbai, Navi Mumbai and Thane.' } },
        { '@type': 'Question', name: 'Are your products suitable for Mumbai\'s coastal climate?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. Mumbai\'s coastal humidity and salt air are well handled by kiln-fired terracotta. Our tiles are low-efflorescence certified and salt-spray tested. Natural clay performs excellently through Mumbai\'s monsoon cycles without spalling or staining.' } },
        { '@type': 'Question', name: 'Do your products qualify for LEED / IGBC green building ratings in Mumbai?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. Our natural clay products contribute to LEED credits for Regional Materials (MR4), Low-Emitting Materials (EQ4), and potentially Thermal Comfort. We provide all required documentation for IGBC and LEED certification for Mumbai projects.' } },
        { '@type': 'Question', name: 'Can I see samples before ordering for my Mumbai project?', acceptedAnswer: { '@type': 'Answer', text: 'Yes! We provide a curated sample box of 6–8 products delivered same-day to any Mumbai address from our Andheri West studio. Includes Flexible Brick Tiles, Wirecut Exposed Brick, Terracotta Jali, and Facade Panels. Free for registered architects and interior designers.' } },
    ]
};

const classicServiceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Terracotta Tile Supply — Mumbai',
    provider: { '@id': 'https://claytile.in/mumbai#business' },
    areaServed: { '@type': 'City', name: 'Mumbai' },
    serviceType: 'Architectural Clay & Terracotta Products Supply',
    description: 'Supply of terracotta tiles, exposed wirecut bricks, flexible brick tiles, terracotta jali and facade panels for residential and commercial projects across Mumbai, Navi Mumbai and Thane.',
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
        { '@type': 'ListItem', position: 3, name: 'Mumbai', item: 'https://claytile.in/mumbai' },
    ]
};

// ─── Modern schemas (urbanclay.in) ───────────────────────────────────────────

const modernLocalBusinessSchema = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': 'https://claytile.in/stone-series/mumbai#business',
    name: 'UrbanClay Stone Series — Engineered Stone Cladding Mumbai',
    description: 'Cultured stone cladding, EarthCast brick tiles, flexible stone panels and engineered stone facade systems for Mumbai architects, builders and developers.',
    url: 'https://claytile.in/stone-series/mumbai',
    telephone: '+91-8080081951',
    email: 'info@urbanclay.in',
    address: {
        '@type': 'PostalAddress',
        streetAddress: '203 Anurag Business Center, Chembur',
        addressLocality: 'Mumbai',
        addressRegion: 'Maharashtra',
        postalCode: '400071',
        addressCountry: 'IN',
    },
    areaServed: [
        { '@type': 'City', name: 'Mumbai', containedInPlace: { '@type': 'State', name: 'Maharashtra', containedInPlace: { '@type': 'Country', name: 'India' } } },
        { '@type': 'City', name: 'Navi Mumbai' },
        { '@type': 'City', name: 'Thane' },
    ],
    hasMap: 'https://maps.google.com/?q=Andheri+West,Mumbai,Maharashtra',
    openingHoursSpecification: { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], opens: '09:00', closes: '18:00' },
    sameAs: ['https://claytile.in/stone-series', 'https://claytile.in'],
    priceRange: '₹₹₹',
};

const modernFaqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
        { '@type': 'Question', name: 'What is the price of cultured stone cladding in Mumbai?', acceptedAnswer: { '@type': 'Answer', text: 'Cultured stone cladding prices in Mumbai start from ₹85/sqft for EarthCast Brick Tile, ₹95/sqft for Flexible Sheet Stone, and ₹120–₹180/sqft for Cultured Stone fieldstone panels. Rope Weave Cladding is ₹150–₹220/sqft. All prices include GST. Same-day dispatch from our Andheri West facility, delivered to any Mumbai address within 1–2 hours.' } },
        { '@type': 'Question', name: 'Is cultured stone cladding suitable for Mumbai\'s coastal climate?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. UrbanClay Stone Series panels are specifically engineered for coastal conditions. Water absorption is kept below 10% (Cultured Stone) and 8% (EarthCast), preventing salt ingress and spalling. Mineral oxide pigments resist UV degradation from coastal sunlight. The panels are tested for 50+ freeze-thaw cycles and pass BIS durability standards.' } },
        { '@type': 'Question', name: 'Can engineered stone cladding be used on Mumbai high-rise buildings?', acceptedAnswer: { '@type': 'Answer', text: 'Yes, with the correct mechanical anchor installation system. For G+4 and above, we recommend the Mortar Bed system with mechanical fixings rather than adhesive-only. We provide project-specific installation method statements, structural load calculations, and CAD details for Mumbai high-rise projects. Contact us for a consultation.' } },
        { '@type': 'Question', name: 'Do you supply to Navi Mumbai, Thane, and Bandra-Kurla Complex?', acceptedAnswer: { '@type': 'Answer', text: 'Yes! We are headquartered in Andheri West and deliver to all Mumbai areas — Bandra, Powai, South Mumbai, Navi Mumbai, Thane, BKC, and surrounding suburbs — within 1–2 hours or same-day. We also serve Pune, Nagpur, and all Maharashtra locations.' } },
        { '@type': 'Question', name: 'How quickly can I receive a sample of cultured stone in Mumbai?', acceptedAnswer: { '@type': 'Answer', text: 'Sample boxes are delivered to any Mumbai address same-day or next-day from our Andheri West studio. Samples include Cultured Stone, EarthCast Brick Tile, Flexible Sheet, and Rope Weave — all curated for your project type. Free for registered architects, interior designers, and developers.' } },
    ]
};

const modernServiceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Engineered Stone Cladding Supply — Mumbai',
    provider: { '@id': 'https://claytile.in/stone-series/mumbai#business' },
    areaServed: { '@type': 'City', name: 'Mumbai' },
    serviceType: 'Engineered Stone & Cultured Stone Cladding Supply',
    description: 'Supply of cultured stone panels, EarthCast brick tiles, flexible stone sheets, and rope weave cladding for residential, commercial, and hospitality projects across Mumbai.',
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
        { '@type': 'ListItem', position: 2, name: 'Mumbai', item: 'https://claytile.in/stone-series/mumbai' },
    ]
};

// ─── Static data ─────────────────────────────────────────────────────────────

const CLASSIC_PRODUCTS = [
    { name: 'Flexible Brick Tiles', href: '/products/brick-wall-tiles/handmade-series-single-tone', desc: 'Thin, cuttable clay tiles. Perfect for Mumbai residential facades and high-rise feature walls.', from: '₹65' },
    { name: 'Wirecut Exposed Brick', href: '/products/exposed-bricks/elevation-bricks', desc: 'Industrial-modern exposed brick aesthetic. Popular with Mumbai builders and architects.', from: '₹45' },
    { name: 'Terracotta Jali', href: '/products/cement-jaali/concrete-breeze-block', desc: 'Breathable screens for Mumbai balconies, compound walls and ventilated facades.', from: '₹120' },
    { name: 'Facade Panels', href: '/products?category=terracotta-panels', desc: 'Lightweight terracotta cladding for high-rise buildings and Mumbai bungalows.', from: '₹95' },
    { name: 'Handmade Brick Tiles', href: '/products/brick-wall-tiles/handmade-series-single-tone', desc: 'Artisanal warmth for Juhu and Bandra luxury interiors and boutique hotels.', from: '₹75' },
    { name: 'Mangalore Roof Tiles', href: '/products/mangalore-roof-tiles/pressed-series', desc: 'Pressed and handmade roof tiles for Mumbai heritage bungalows and villas.', from: '₹55' },
];

const CLASSIC_MUMBAI_AREAS = [
    'Bandra West', 'Juhu', 'Powai', 'Andheri West', 'Versova',
    'Worli', 'Lower Parel', 'BKC', 'South Mumbai', 'Malabar Hill',
    'Navi Mumbai', 'Thane', 'Mulund', 'Goregaon', 'Malad',
    'Kandivali', 'Borivali', 'Vasai', 'Virar', 'Panvel',
    'Dadar', 'Parel', 'Matunga', 'Chembur', 'Kurla',
];

const MODERN_PRODUCTS = [
    { name: 'Cultured Stone', href: '/stone-series/products', desc: 'Irregular fieldstone panels in warm beige, grey & amber. Iconic for bungalow boundaries, villa facades, and hotel lobbies.', from: '₹120' },
    { name: 'EarthCast Brick Tile', href: '/stone-series/products', desc: 'Engineered brick-look cladding for contemporary Mumbai facades, feature walls, and commercial exteriors.', from: '₹85' },
    { name: 'Flexible Sheet Stone', href: '/stone-series/products', desc: 'Ultra-thin mesh-backed panels for curved walls, columns, lift lobbies, and podium facades in Mumbai high-rises.', from: '₹95' },
    { name: 'Rope Weave Cladding', href: '/stone-series/products', desc: 'Textured 3D cladding for luxury villa feature walls and boutique hospitality projects.', from: '₹150' },
    { name: 'Engineered Cobblestone', href: '/stone-series/products', desc: 'Paving-style stone panels for driveway entrances, compound pathways, and outdoor amenity areas.', from: '₹110' },
    { name: 'Linear Stack Stone', href: '/stone-series/products', desc: 'Horizontal ledgestone panels for ultra-modern Mumbai residences and corporate lobbies.', from: '₹130' },
];

const MUMBAI_AREAS = [
    'Bandra West', 'Juhu', 'Powai', 'Andheri West', 'Versova',
    'Worli', 'Lower Parel', 'BKC', 'South Mumbai', 'Malabar Hill',
    'Navi Mumbai', 'Thane', 'Mulund', 'Goregaon', 'Malad',
    'Kandivali', 'Borivali', 'Vasai', 'Virar', 'Panvel',
];

const MODERN_USE_CASES = [
    { icon: '🏢', title: 'High-Rise Facade Cladding', desc: 'Lightweight Flexible Sheet and EarthCast panels are ideal for Mumbai\'s high-rise residential towers — dramatically lighter than natural stone with no structural load concerns.' },
    { icon: '🏡', title: 'Luxury Villa Boundary Walls', desc: 'Cultured Stone fieldstone cladding on compound walls is Mumbai\'s fastest growing premium trend — instantly elevates Juhu and Bandra bungalows with a European estate look.' },
    { icon: '🏨', title: 'Hotel & Hospitality Lobbies', desc: 'From South Mumbai 5-stars to Powai business hotels — engineered stone creates dramatic reception areas, bar feature walls, and pool surrounds at a fraction of natural stone cost.' },
    { icon: '🏗️', title: 'Commercial & IT Campus Exteriors', desc: 'BKC and Lower Parel corporate campuses increasingly specify modern stone cladding for distinctive, low-maintenance facades that photograph beautifully.' },
];

// ─── Page ─────────────────────────────────────────────────────────────────────

export default async function MumbaiPage(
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
                        {/* Grid texture overlay */}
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
                                    <span style={{ color: '#94A3B8' }}>Mumbai</span>
                                </nav>

                                {/* Eyebrow */}
                                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border mb-8" style={{ borderColor: 'rgba(59,130,246,0.3)', backgroundColor: 'rgba(59,130,246,0.08)' }}>
                                    <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: '#6B8FA3' }} />
                                    <span className="text-[10px] font-bold tracking-[0.25em] uppercase" style={{ color: '#6B8FA3' }}>Mumbai · Maharashtra</span>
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
                                        Mumbai
                                    </span>
                                </h1>

                                {/* Sub */}
                                <p className="text-lg md:text-xl leading-relaxed max-w-2xl mb-12 font-light" style={{ color: '#94A3B8' }}>
                                    Cultured Stone, EarthCast Brick Tile &amp; Flexible Stone Panels —
                                    manufactured in Mumbai, delivered same-day to any address across the city.
                                    Trusted by 500+ architects, builders &amp; developers.
                                </p>

                                {/* CTAs */}
                                <div className="flex flex-wrap gap-4 mb-16">
                                    <Link
                                        href="/stone-series/contact"
                                        className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-bold text-sm text-white transition-all hover:scale-[1.02] hover:shadow-xl"
                                        style={{ backgroundColor: '#4A6B82', boxShadow: '0 8px 32px rgba(74,107,130,0.35)' }}
                                    >
                                        Request Free Sample
                                        <span>→</span>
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
                                        { n: '500+', l: 'Mumbai projects' },
                                        { n: 'Same-day', l: 'Delivery from Andheri West' },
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

                        {/* Bottom fade */}
                        <div className="absolute bottom-0 left-0 right-0 h-32" style={{ background: 'linear-gradient(to top, #ffffff, transparent)' }} />
                    </section>

                    {/* Stats strip */}
                    <section className="py-12 px-6 border-b border-slate-100" style={{ backgroundColor: '#F8FAFC' }}>
                        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                            {[
                                { stat: '500+', label: 'Mumbai Projects', note: 'Delivered since 2022' },
                                { stat: 'Same Day', label: 'Mumbai Delivery', note: 'Dispatch from Andheri West' },
                                { stat: '₹85/sqft', label: 'Starting Price', note: 'EarthCast Brick Tile' },
                                { stat: '25+ yrs', label: 'Colour Guarantee', note: 'Zero maintenance required' },
                            ].map((item) => (
                                <div key={item.stat}>
                                    <div className="text-3xl md:text-4xl font-bold font-serif mb-1" style={{ color: '#4A6B82' }}>{item.stat}</div>
                                    <div className="font-semibold text-slate-800 text-sm mb-0.5">{item.label}</div>
                                    <div className="text-slate-400 text-xs">{item.note}</div>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Use Cases */}
                    <section className="py-16 px-4 bg-[#faf9f8] border-b border-gray-100">
                        <div className="max-w-6xl mx-auto">
                            <div className="text-center mb-10">
                                <span className="text-[10px] font-bold tracking-[0.2em] text-blue-500 uppercase">Applications</span>
                                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mt-2">Built for Mumbai&apos;s Projects</h2>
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
                                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2 mb-3">Delivered to Mumbai Same-Day</h2>
                                <p className="text-gray-500 max-w-xl mx-auto">Dispatched from Andheri West. BKC, South Mumbai, Bandra, Powai — all covered. Navi Mumbai + Thane next day.</p>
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
                            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8 text-center">Serving All Mumbai Areas</h2>
                            <div className="flex flex-wrap gap-3 justify-center">
                                {MUMBAI_AREAS.map((area) => (
                                    <span key={area} className="bg-white border border-blue-100 text-gray-700 px-4 py-2 rounded-full text-sm font-medium shadow-sm hover:border-blue-300 transition-colors">
                                        {area}
                                    </span>
                                ))}
                            </div>
                            <p className="text-center text-gray-400 text-sm mt-6">+ Pune, Nashik, Nagpur. 1–2 day delivery to Maharashtra.</p>
                        </div>
                    </section>

                    {/* Lead Capture */}
                    <section className="py-16 px-4">
                        <div className="max-w-2xl mx-auto">
                            <LeadCapture
                                city="Mumbai"
                                category="cultured-stone"
                                title="Get Mumbai Price List + Free Sample"
                                subtitle="Same-day delivery to your Mumbai studio. Free for architects, interior designers & developers."
                            />
                        </div>
                    </section>

                    {/* FAQ */}
                    <section className="py-20 px-4 bg-[#faf9f8]">
                        <div className="max-w-4xl mx-auto">
                            <h2 className="text-3xl font-bold text-gray-900 mb-10 text-center">Mumbai FAQ — Stone Cladding</h2>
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
                            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-[#F5F0EB]">Start Your Mumbai Project</h2>
                            <p className="text-[#C8C3BC] text-lg mb-8">Call or WhatsApp. Response within 1 hour. Same-day samples anywhere in Mumbai.</p>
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
            <JsonLd data={generateEnterpriseClayFacadeGraph('mumbai')} />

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
                            <span className="text-white font-medium">Mumbai</span>
                        </nav>
                        <div className="flex items-start gap-4 mb-6">
                            <span className="text-5xl" aria-hidden="true">🌊</span>
                            <div>
                                <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                                    Terracotta Tiles<br />
                                    <span className="text-orange-300">Mumbai</span>
                                </h1>
                                <p className="text-orange-200 text-lg mt-2 font-medium">#1 Clay Tile Supplier — Mumbai, Navi Mumbai &amp; Thane</p>
                            </div>
                        </div>
                        <p className="text-xl text-orange-100 max-w-3xl leading-relaxed mb-8">
                            India&apos;s finest terracotta tiles delivered across Mumbai. From exposed wirecut bricks for BKC commercial towers to handmade clay tiles for Juhu bungalows — UrbanClay powers Mumbai&apos;s most ambitious architectural projects.
                        </p>
                        <div className="flex flex-wrap gap-4 text-sm">
                            {['From ₹45/sqft', 'Same-Day Mumbai Delivery', '500+ Mumbai Architects', 'LEED-Ready Products', 'Free Samples'].map(tag => (
                                <span key={tag} className="bg-white/15 backdrop-blur-sm border border-white/20 px-4 py-2 rounded-full font-medium">{tag}</span>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Products Grid */}
                <section className="py-20 px-4 bg-[#faf8f5]">
                    <div className="max-w-6xl mx-auto">
                        <h2 className="text-3xl md:text-4xl font-bold text-[#2A1E16] mb-4 text-center">
                            Products — Delivered to Mumbai
                        </h2>
                        <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
                            All products dispatched same day from our Andheri West warehouse. 1–2 hour delivery across Mumbai &amp; same-day Navi Mumbai + Thane.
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

                {/* Why Mumbai Loves UrbanClay */}
                <section className="py-20 px-4 bg-white">
                    <div className="max-w-6xl mx-auto">
                        <h2 className="text-3xl md:text-4xl font-bold text-[#2A1E16] mb-12 text-center">
                            Why Mumbai&apos;s Architects Choose UrbanClay
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {[
                                { icon: '🌊', title: 'Coastal Climate Tested', desc: 'Mumbai\'s salt air and high humidity are no match for kiln-fired terracotta. Our tiles are salt-spray tested and low-efflorescence certified for coastal conditions.' },
                                { icon: '🏗️', title: 'LEED / IGBC Documentation', desc: 'Full documentation for Regional Materials credits. Mumbai\'s green building projects trust our material certifications for IGBC and LEED rating.' },
                                { icon: '🚚', title: 'Same-Day Mumbai Delivery', desc: 'Andheri West warehouse stocks all SKUs. Order before 2 PM — dispatched same day. Delivery across all Mumbai areas in 1–2 hours.' },
                                { icon: '🏛️', title: 'Heritage & Modern Both', desc: 'From Art Deco South Mumbai restorations to Powai tech park exteriors — our range covers every Mumbai architectural style.' },
                                { icon: '📐', title: 'Free Project Sampling', desc: '6–8 curated samples delivered same-day to your Mumbai studio. Includes installation guide and specification sheets.' },
                                { icon: '💬', title: 'Mumbai Architect Network', desc: '500+ Mumbai architects, designers and builders are active customers. Join the network for trade pricing and priority service.' },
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
                            Serving All Mumbai Areas
                        </h2>
                        <div className="flex flex-wrap gap-3 justify-center">
                            {CLASSIC_MUMBAI_AREAS.map((area) => (
                                <span key={area} className="bg-white border border-orange-200 text-[#5c2c12] px-4 py-2 rounded-full text-sm font-medium shadow-sm hover:bg-orange-50 transition-colors">
                                    {area}
                                </span>
                            ))}
                        </div>
                        <p className="text-center text-gray-500 text-sm mt-6">
                            + All BMC wards, Navi Mumbai and Thane Municipal areas. Same-day delivery rates across the metro.
                        </p>
                    </div>
                </section>

                {/* Lead Capture */}
                <section className="py-16 px-4 bg-white">
                    <div className="max-w-2xl mx-auto">
                        <LeadCapture
                            city="Mumbai"
                            category="terracotta"
                            title="Get Mumbai Price List + Free Sample Box"
                            subtitle="Delivered same-day to your Mumbai studio from Andheri West. Free for architects & interior designers."
                        />
                    </div>
                </section>

                {/* FAQ */}
                <section className="py-20 px-4 bg-[#faf8f5]">
                    <div className="max-w-4xl mx-auto">
                        <h2 className="text-3xl font-bold text-[#2A1E16] mb-10 text-center">
                            Mumbai FAQ — Terracotta Tiles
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
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Order for Your Mumbai Project?</h2>
                        <p className="text-orange-100 text-lg mb-8">Call us or WhatsApp. Our Mumbai team responds within 1 hour. Same-day delivery anywhere in Mumbai.</p>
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
