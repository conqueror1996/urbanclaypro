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

export async function generateMetadata({
    searchParams,
}: {
    searchParams: Promise<{ range?: string }>;
}): Promise<Metadata> {
    const { range: rawRange } = await searchParams;
    const range = await resolveRequestRange(rawRange);

    if (range === 'hybrid') {
        return {
            title: 'Stone Cladding Bengaluru | For Architects & Developers | From ₹85/sqft | UrbanClay',
            description:
                "Bengaluru's #1 stone cladding manufacturer for architects & developers. Cultured Stone, EarthCast, Flexible Stone for Whitefield IT parks, Koramangala villas & commercial facades. From ₹85/sqft. Free architect sample kit.",
            keywords: [
                'cultured stone cladding bengaluru',
                'engineered stone panels bangalore',
                'modern stone cladding bangalore',
                'stone cladding bangalore price',
                'boundary wall stone cladding bangalore',
                'concrete stone panels bangalore architects',
                'facade cladding bangalore',
                'manufactured stone bangalore',
                'stone veneer panels bangalore',
                'modern exterior cladding bangalore',
                'stone cladding whitefield koramangala',
                'cultured stone indiranagar bangalore',
                'luxury villa stone cladding bangalore',
                'it campus facade stone panels bangalore',
                'earthcast brick tile bangalore',
                'flexible stone sheet bangalore',
                // Competitor capture
                'artificial stone cladding bangalore price',
                'manufactured stone veneer bangalore',
                'best stone cladding brand bangalore',
                'stone cladding manufacturer bangalore',
                // Whale client targeting
                'architect specification stone cladding bangalore',
                'developer facade materials bangalore',
                'commercial building cladding bangalore',
                'hotel lobby stone wall bangalore',
                'corporate office feature wall bangalore',
                'IT park cladding whitefield',
                'township facade bangalore',
            ],
            openGraph: {
                title: 'Stone Cladding Bengaluru | For Architects & Developers | UrbanClay',
                description:
                    "Bengaluru's #1 stone cladding for architects & developers. Whitefield IT parks, Koramangala villas. From ₹85/sqft.",
                url: 'https://claytile.in/stone-series/bengaluru',
                siteName: 'UrbanClay Stone Series',
                locale: 'en_IN',
                type: 'website',
                images: [
                    {
                        url: 'https://claytile.in/og-image-modern.png',
                        width: 1200,
                        height: 630,
                        alt: 'UrbanClay Stone Series — Stone Cladding Bengaluru',
                    },
                ],
            },
            twitter: {
                card: 'summary_large_image',
                title: 'Cultured Stone Cladding Bengaluru | UrbanClay',
                description:
                    "Bengaluru's #1 cultured stone & engineered stone cladding supplier. From ₹85/sqft.",
                images: ['https://claytile.in/og-image-modern.png'],
            },
            alternates: { canonical: 'https://claytile.in/stone-series/bengaluru' },
        };
    }

    // Classic Look metadata
    return {
        title: 'Terracotta Facade & Brick Tiles in Bangalore | UrbanClay',
        description:
            'Premium terracotta tiles in Bangalore from ₹45/sqft. LEED-compliant clay tiles, exposed bricks, flexible brick tiles, terracotta jali. Delivery to Koramangala, Whitefield, Indiranagar in 2-3 days.',
        keywords: [
            'terracotta tiles bangalore price',
            'terracotta tiles bengaluru',
            'clay facade panels bangalore',
            'exposed brick tiles bangalore',
            'flexible brick tiles bangalore price',
            'terracotta jali bangalore',
            'brick cladding bangalore',
            'wirecut bricks bangalore price per piece',
            'buy terracotta tiles bangalore',
            'facade tiles koramangala bangalore',
            'architectural terracotta bangalore',
            'terracotta wall cladding bangalore',
            'handmade bricks bangalore',
            'clay tiles indiranagar bangalore',
            'terracotta tiles whitefield',
            'LEED terracotta bangalore',
            'green building clay tiles bangalore',
            ...getRegionalEnterpriseKeywords('bengaluru'),
        ],
        other: getRegionalGeoMeta('bengaluru'),
        openGraph: {
            title: 'Terracotta Tiles Bangalore | LEED Clay Facade & Brick | UrbanClay',
            description:
                'Premium terracotta from ₹45/sqft. LEED-compliant, eco-friendly clay tiles for Bangalore green buildings. Delivery to Koramangala, Whitefield, Indiranagar.',
            url: 'https://claytile.in/bengaluru',
            siteName: 'UrbanClay',
            locale: 'en_IN',
            type: 'website',
            images: [
                {
                    url: 'https://claytile.in/og-image.png',
                    width: 1200,
                    height: 630,
                    alt: 'UrbanClay Terracotta Tiles Bangalore',
                },
            ],
        },
        twitter: {
            card: 'summary_large_image',
            title: 'Terracotta Tiles Bangalore | UrbanClay India',
            description:
                'Premium terracotta from ₹45/sqft. LEED-compliant, eco-friendly. 2-3 day delivery to Bangalore.',
            images: ['https://claytile.in/og-image.png'],
        },
        alternates: { canonical: 'https://claytile.in/bengaluru' },
    };
}

// ─── Classic Look data ────────────────────────────────────────────────────────

const CLASSIC_AREAS = [
    'Koramangala', 'Indiranagar', 'Whitefield', 'Jayanagar', 'JP Nagar',
    'HSR Layout', 'Sarjapur Road', 'Electronic City', 'Hebbal', 'Yelahanka',
    'Bannerghatta Road', 'Bellandur', 'Marathahalli', 'Rajajinagar',
    'Malleswaram', 'Sadashivanagar', 'Devanahalli', 'Kengeri', 'Yelahanka New Town',
    'Hennur', 'Thanisandra', 'Bagaluru',
];

const CLASSIC_FAQS = [
    {
        q: 'What is the price of terracotta tiles in Bangalore?',
        a: "UrbanClay's terracotta tile prices in Bangalore range from ₹45 to ₹1,200 per sq ft. Wirecut exposed bricks start at ₹45/sqft, flexible brick tiles from ₹85/sqft, handmade brick tiles from ₹120/sqft, and large-format terracotta facade panels from ₹350/sqft. Free sample delivery to Bangalore within 48 hours.",
    },
    {
        q: 'Are your terracotta tiles LEED/IGBC compliant for green building projects in Bangalore?',
        a: "Yes. UrbanClay's terracotta products are made from 100% natural kiln-fired clay — no chemical binders or synthetic materials. They contribute to green building point credits under Material & Resources (recycled/natural content) and Indoor Air Quality (zero VOC) categories. We provide product datasheets and EPDs for IGBC submissions.",
    },
    {
        q: 'Do you deliver to Whitefield, Electronic City, and Sarjapur?',
        a: 'Yes, we deliver all products — wirecut bricks, flexible brick tiles, terracotta jalis, handmade bricks, facade panels — to Whitefield, Electronic City, Sarjapur Road, Koramangala, Indiranagar, and all Bangalore areas in 2-3 working days.',
    },
    {
        q: 'Which terracotta products are architects specifying in Bangalore?',
        a: "Bangalore architects are specifying our flexible brick tiles for curved feature walls, large-format ventilated facade panels for tech campuses, terracotta jaali screens for passive cooling balconies, and handmade brick tiles for heritage and luxury residential projects.",
    },
    {
        q: 'Can I see physical samples before ordering for my Bangalore project?',
        a: 'Yes! We ship a free physical sample box — 4-6 samples of your chosen products — to any Bangalore address within 48 hours. Contact us at +91 80800 81951 or fill the sample request form on our website.',
    },
];

// ─── Modern Look (hybrid) data ────────────────────────────────────────────────

const MODERN_AREAS = [
    'Whitefield', 'Koramangala', 'Indiranagar', 'Sadashivanagar', 'Jayanagar',
    'JP Nagar', 'HSR Layout', 'Bellandur', 'Sarjapur Road', 'Electronic City',
    'Marathahalli', 'Yelahanka', 'Hebbal', 'Rajajinagar', 'Malleshwaram',
    'Basavanagudi', 'Bannerghatta Road', 'Banashankari', 'Kengeri', 'Devanahalli',
];

const MODERN_PRODUCTS = [
    {
        name: 'Cultured Stone',
        href: '/stone-series/products',
        desc: 'Irregular fieldstone panels in warm beige, grey & amber. Iconic for Sadashivanagar bungalow boundaries, villa facades, and boutique hotel lobbies.',
        from: '₹120',
    },
    {
        name: 'EarthCast Brick Tile',
        href: '/stone-series/products',
        desc: 'Engineered brick-look cladding for contemporary Bengaluru facades, Koramangala startup offices, and commercial exteriors.',
        from: '₹85',
    },
    {
        name: 'Flexible Sheet Stone',
        href: '/stone-series/products',
        desc: 'Ultra-thin mesh-backed panels for curved walls, columns, lift lobbies, and podium facades in Whitefield IT campuses.',
        from: '₹95',
    },
    {
        name: 'Rope Weave Cladding',
        href: '/stone-series/products',
        desc: 'Textured 3D cladding for Indiranagar luxury villa feature walls and boutique hospitality projects across Bengaluru.',
        from: '₹150',
    },
    {
        name: 'Engineered Cobblestone',
        href: '/stone-series/products',
        desc: 'Paving-style stone panels for driveway entrances, compound pathways, and outdoor amenity areas in Sarjapur Road villas.',
        from: '₹110',
    },
    {
        name: 'Linear Stack Stone',
        href: '/stone-series/products',
        desc: 'Horizontal ledgestone panels for ultra-modern Electronic City corporate campuses and Bengaluru residential towers.',
        from: '₹130',
    },
];

const USE_CASES = [
    {
        icon: '💻',
        title: 'IT Campus & Tech Park Facades',
        desc: "Whitefield and Electronic City's sprawling campuses increasingly specify modern engineered stone cladding for distinctive, low-maintenance facades — EarthCast and Flexible Sheet panels are the go-to choice.",
    },
    {
        icon: '🚀',
        title: 'Koramangala Startup Offices',
        desc: 'Bengaluru\'s startup corridor demands spaces that impress. Cultured Stone and Rope Weave cladding turn office entries and feature walls into architectural statements that match the city\'s innovative energy.',
    },
    {
        icon: '🏡',
        title: 'Luxury Villa & Bungalow Walls',
        desc: 'Indiranagar luxury homes and Sadashivanagar bungalows lead the trend of Cultured Stone fieldstone cladding — instantly elevating compound walls and facades with a timeless estate look.',
    },
    {
        icon: '🏗️',
        title: 'Sarjapur Road Residential Projects',
        desc: "Bengaluru's fastest-growing residential corridor. Developers on Sarjapur Road and Bellandur specify Linear Stack Stone and EarthCast for towers and row-house clusters that stand apart.",
    },
];

const MODERN_FAQS = [
    {
        q: 'What is the price of cultured stone cladding in Bengaluru?',
        a: 'Cultured stone cladding prices in Bengaluru start from ₹85/sqft for EarthCast Brick Tile, ₹95/sqft for Flexible Sheet Stone, and ₹120–₹180/sqft for Cultured Stone fieldstone panels. Rope Weave Cladding is ₹150–₹220/sqft. All prices include GST. We deliver to all Bengaluru areas in 2–3 working days.',
    },
    {
        q: 'Is cultured stone cladding suitable for Bengaluru\'s climate?',
        a: "Yes. Bengaluru's temperate climate with seasonal rains makes it ideal for engineered stone cladding. UrbanClay Stone Series panels are tested for moisture resistance with water absorption below 10% — preventing salt ingress. UV-stable mineral oxide pigments maintain colour under Bengaluru's strong sunlight.",
    },
    {
        q: 'Can I use engineered stone panels on my Whitefield IT campus or large commercial building?',
        a: 'Absolutely. For large commercial projects, we recommend the Mortar Bed system with mechanical fixings. We provide project-specific installation method statements, structural load calculations, and CAD details for Bengaluru commercial and IT campus projects. Contact us for a consultation and site visit.',
    },
    {
        q: 'Do you supply to Koramangala, Indiranagar, Sadashivanagar, and Electronic City?',
        a: 'Yes! We deliver to all Bengaluru areas — Whitefield, Koramangala, Indiranagar, Sadashivanagar, HSR Layout, Electronic City, Sarjapur Road, Bellandur, Marathahalli, and all surrounding localities — in 2–3 working days. We also serve Mysuru, Mangaluru, and all Karnataka locations.',
    },
    {
        q: 'How quickly can I receive a sample of cultured stone in Bengaluru?',
        a: 'Sample boxes are dispatched within 24 hours and delivered to any Bengaluru address in 2–3 working days. Samples include Cultured Stone, EarthCast Brick Tile, Flexible Sheet, and Rope Weave — all curated for your project type. Free for registered architects, interior designers, and developers. Call +91 80800 81951.',
    },
];

// ─── Page component ───────────────────────────────────────────────────────────

export default async function BengaluruPage({
    searchParams,
}: {
    searchParams: Promise<{ range?: string }>;
}) {
    const { range: rawRange } = await searchParams;
    const range = await resolveRequestRange(rawRange);

    // ═══════════════════════════════════════════════════════════════════════════
    // MODERN LOOK (hybrid)
    // ═══════════════════════════════════════════════════════════════════════════
    if (range === 'hybrid') {
        const modernLocalBusiness = {
            '@context': 'https://schema.org',
            '@type': 'LocalBusiness',
            '@id': 'https://claytile.in/stone-series/bengaluru#business',
            name: 'UrbanClay Stone Series — Engineered Stone Cladding Bengaluru',
            description:
                'Cultured stone cladding, EarthCast brick tiles, flexible stone panels and engineered stone facade systems for Bengaluru architects, builders and developers.',
            url: 'https://claytile.in/stone-series/bengaluru',
            telephone: '+91-8080081951',
            email: 'info@urbanclay.in',
            address: {
                '@type': 'PostalAddress',
                addressLocality: 'Bengaluru',
                addressRegion: 'Karnataka',
                addressCountry: 'IN',
            },
            areaServed: [
                {
                    '@type': 'City',
                    name: 'Bengaluru',
                    containedInPlace: {
                        '@type': 'State',
                        name: 'Karnataka',
                        containedInPlace: { '@type': 'Country', name: 'India' },
                    },
                },
                { '@type': 'City', name: 'Mysuru' },
                { '@type': 'City', name: 'Mangaluru' },
            ],
            openingHoursSpecification: {
                '@type': 'OpeningHoursSpecification',
                dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
                opens: '09:00',
                closes: '18:00',
            },
            sameAs: ['https://claytile.in/stone-series', 'https://claytile.in'],
            priceRange: '₹₹₹',
        };

        const modernFaqSchema = {
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: MODERN_FAQS.map((f) => ({
                '@type': 'Question',
                name: f.q,
                acceptedAnswer: { '@type': 'Answer', text: f.a },
            })),
        };

        const modernServiceSchema = {
            '@context': 'https://schema.org',
            '@type': 'Service',
            name: 'Engineered Stone Cladding Supply — Bengaluru',
            provider: { '@id': 'https://claytile.in/stone-series/bengaluru#business' },
            areaServed: { '@type': 'City', name: 'Bengaluru' },
            serviceType: 'Engineered Stone & Cultured Stone Cladding Supply',
            description:
                'Supply of cultured stone panels, EarthCast brick tiles, flexible stone sheets, and rope weave cladding for residential, commercial, and IT campus projects across Bengaluru.',
            offers: {
                '@type': 'Offer',
                priceSpecification: {
                    '@type': 'PriceSpecification',
                    priceCurrency: 'INR',
                    minPrice: 85,
                    unitText: 'per sqft',
                },
            },
        };

        const modernBreadcrumb = {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'UrbanClay Stone Series', item: 'https://claytile.in/stone-series' },
                { '@type': 'ListItem', position: 2, name: 'Bengaluru', item: 'https://claytile.in/stone-series/bengaluru' },
            ],
        };

        return (
            <>
                <JsonLd data={modernLocalBusiness} />
                <JsonLd data={modernFaqSchema} />
                <JsonLd data={modernServiceSchema} />
                <JsonLd data={modernBreadcrumb} />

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
                                    <span style={{ color: '#94A3B8' }}>Bengaluru</span>
                                </nav>

                                {/* Eyebrow */}
                                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border mb-8" style={{ borderColor: 'rgba(59,130,246,0.3)', backgroundColor: 'rgba(59,130,246,0.08)' }}>
                                    <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: '#6B8FA3' }} />
                                    <span className="text-[10px] font-bold tracking-[0.25em] uppercase" style={{ color: '#6B8FA3' }}>Bengaluru · Karnataka</span>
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
                                        Bengaluru
                                    </span>
                                </h1>

                                {/* Sub */}
                                <p className="text-lg md:text-xl leading-relaxed max-w-2xl mb-12 font-light" style={{ color: '#94A3B8' }}>
                                    Cultured Stone panels, EarthCast brick tiles &amp; flexible stone sheets for Bengaluru&apos;s Whitefield IT campuses, Koramangala offices &amp; Indiranagar luxury villas. Delivery in 2–3 days.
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

                                {/* Trust strip — 4 metrics */}
                                <div className="flex flex-wrap gap-x-8 gap-y-3">
                                    {[
                                        { n: '300+', l: 'Bengaluru projects' },
                                        { n: '2–3 days', l: 'Delivery from Mumbai' },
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
                                { stat: '300+', label: 'Bengaluru Projects', note: 'Delivered since 2022' },
                                { stat: '2–3 Days', label: 'City Delivery', note: 'All Bengaluru areas' },
                                { stat: '₹85/sqft', label: 'Starting Price', note: 'EarthCast Brick Tile' },
                                { stat: '50+', label: 'Years Lifespan', note: 'Zero maintenance' },
                            ].map((item) => (
                                <div key={item.stat}>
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
                                <span className="text-[10px] font-bold tracking-[0.2em] text-blue-500 uppercase">
                                    Applications
                                </span>
                                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mt-2">
                                    Built for Bengaluru&apos;s Projects
                                </h2>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {USE_CASES.map((item) => (
                                    <div
                                        key={item.title}
                                        className="bg-white rounded-2xl p-7 border border-gray-100 shadow-sm"
                                    >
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
                                <span className="text-[10px] font-bold tracking-[0.2em] text-blue-500 uppercase">
                                    Products
                                </span>
                                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2 mb-3">
                                    Delivered to Bengaluru in 2–3 Days
                                </h2>
                                <p className="text-gray-500 max-w-xl mx-auto">
                                    Whitefield, Koramangala, Indiranagar, Electronic City — all covered. Mysuru & Mangaluru
                                    within 3–4 days.
                                </p>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {MODERN_PRODUCTS.map((product) => (
                                    <Link
                                        key={product.name}
                                        href={product.href}
                                        className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all group"
                                    >
                                        <h3 className="font-bold text-gray-900 text-lg mb-2 group-hover:text-blue-600 transition-colors">
                                            {product.name}
                                        </h3>
                                        <p className="text-gray-500 text-sm mb-4 leading-relaxed">{product.desc}</p>
                                        <div className="flex items-center justify-between">
                                            <span className="text-blue-600 font-bold">From {product.from}/sqft</span>
                                            <span className="text-sm text-gray-400 group-hover:text-blue-500 transition-colors">
                                                View →
                                            </span>
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    </section>

                    {/* Areas */}
                    <section className="py-16 px-4 bg-[#faf9f8] border-y border-gray-100">
                        <div className="max-w-6xl mx-auto">
                            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8 text-center">
                                Serving All Bengaluru Areas
                            </h2>
                            <div className="flex flex-wrap gap-3 justify-center">
                                {MODERN_AREAS.map((area) => (
                                    <span
                                        key={area}
                                        className="bg-white border border-blue-100 text-gray-700 px-4 py-2 rounded-full text-sm font-medium shadow-sm hover:border-blue-300 transition-colors"
                                    >
                                        {area}
                                    </span>
                                ))}
                            </div>
                            <p className="text-center text-gray-400 text-sm mt-6">
                                + Mysuru, Mangaluru, Hubballi. 3–4 day delivery across Karnataka.
                            </p>
                        </div>
                    </section>

                    {/* Lead Capture */}
                    <section className="py-16 px-4">
                        <div className="max-w-2xl mx-auto">
                            <LeadCapture
                                city="Bengaluru"
                                category="cultured-stone"
                                title="Get Bengaluru Price List + Free Sample"
                                subtitle="Delivered to your Bengaluru studio in 2–3 days. Free for architects, interior designers & developers."
                            />
                        </div>
                    </section>

                    {/* FAQ */}
                    <section className="py-20 px-4 bg-[#faf9f8]">
                        <div className="max-w-4xl mx-auto">
                            <h2 className="text-3xl font-bold text-gray-900 mb-10 text-center">
                                Bengaluru FAQ — Stone Cladding
                            </h2>
                            <div className="space-y-4">
                                {MODERN_FAQS.map((faq, i) => (
                                    <details
                                        key={i}
                                        className="bg-white border border-gray-100 rounded-2xl p-6 group shadow-sm"
                                    >
                                        <summary className="font-semibold text-gray-900 cursor-pointer list-none flex items-center justify-between gap-4">
                                            <span>{faq.q}</span>
                                            <span className="text-blue-500 text-xl transition-transform group-open:rotate-45 shrink-0">
                                                +
                                            </span>
                                        </summary>
                                        <p className="mt-4 text-gray-500 leading-relaxed">{faq.a}</p>
                                    </details>
                                ))}
                            </div>
                        </div>
                    </section>

                    {/* CTA */}
                    <section
                        className="py-16 px-4"
                        style={{ background: 'linear-gradient(135deg, #1C1F24, #2D3748)' }}
                    >
                        <div className="max-w-3xl mx-auto text-center dark-cta">
                            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-[#F5F0EB]">
                                Start Your Bengaluru Project
                            </h2>
                            <p className="text-[#C8C3BC] text-lg mb-8">
                                Call or WhatsApp. Response within 1 hour. Free samples anywhere in Bengaluru within 2–3 days.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <Link
                                    href="/stone-series/contact"
                                    className="bg-blue-500 hover:bg-blue-400 text-white font-bold px-8 py-4 rounded-xl transition-colors shadow-lg"
                                >
                                    Get a Free Quote
                                </Link>
                                <Link
                                    href="/stone-series/products"
                                    className="border-2 border-white/30 text-[#F5F0EB] font-bold px-8 py-4 rounded-xl hover:bg-white/10 transition-colors"
                                >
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

    // ═══════════════════════════════════════════════════════════════════════════
    // CLASSIC LOOK (default)
    // ═══════════════════════════════════════════════════════════════════════════

    const localBusinessSchema = {
        '@context': 'https://schema.org',
        '@type': 'LocalBusiness',
        '@id': 'https://claytile.in/bengaluru',
        name: 'UrbanClay Bangalore — Terracotta Tiles & Clay Facade',
        image: 'https://claytile.in/og-image.png',
        url: 'https://claytile.in/bengaluru',
        telephone: '+91-8080081951',
        priceRange: '₹₹',
        address: {
            '@type': 'PostalAddress',
            addressLocality: 'Bengaluru',
            addressRegion: 'Karnataka',
            addressCountry: 'IN',
        },
        geo: {
            '@type': 'GeoCoordinates',
            latitude: '12.9716',
            longitude: '77.5946',
        },
        openingHoursSpecification: [
            {
                '@type': 'OpeningHoursSpecification',
                dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
                opens: '09:00',
                closes: '19:00',
            },
        ],
        areaServed: CLASSIC_AREAS.map((a) => ({ '@type': 'Place', name: a })),
        parentOrganization: { '@id': 'https://claytile.in/#organization' },
    };

    const breadcrumbSchema = {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://claytile.in' },
            { '@type': 'ListItem', position: 2, name: 'Bangalore', item: 'https://claytile.in/bengaluru' },
        ],
    };

    const faqSchema = {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: CLASSIC_FAQS.map((f) => ({
            '@type': 'Question',
            name: f.q,
            acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
    };

    const serviceSchema = {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: 'Terracotta Tiles & Green Building Materials — Bangalore',
        provider: { '@id': 'https://claytile.in/#organization' },
        areaServed: {
            '@type': 'City',
            name: 'Bengaluru',
            containedIn: { '@type': 'State', name: 'Karnataka' },
        },
        serviceType: 'Architectural Clay Products & Green Building Materials',
        description:
            'LEED/IGBC-compliant terracotta tiles, wirecut bricks, flexible brick tiles, terracotta jali, and facade panels for Bangalore green building projects.',
        offers: {
            '@type': 'AggregateOffer',
            priceCurrency: 'INR',
            lowPrice: 45,
            highPrice: 1200,
            offerCount: 50,
        },
    };

    return (
        <div className="min-h-screen bg-[#FAF9F6]">
            <JsonLd data={[localBusinessSchema, breadcrumbSchema, faqSchema, serviceSchema, generateEnterpriseClayFacadeGraph('bengaluru')]} />
            <Header />

            {/* Announcement Bar */}
            <div className="bg-[var(--terracotta)] text-white text-center py-2.5 px-4 text-xs font-bold tracking-widest uppercase">
                🌿 LEED / IGBC Compliant · Free Samples to Bangalore in 48hrs · +91 80800 81951
            </div>

            <main className="pt-28 pb-20">

                {/* HERO */}
                <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-20 text-center">
                    <nav className="flex justify-center mb-8 text-xs text-gray-400 gap-2">
                        <Link href="/" className="hover:text-[var(--terracotta)] transition-colors">Home</Link>
                        <span>/</span>
                        <span className="text-[var(--terracotta)] font-semibold">Bangalore</span>
                    </nav>

                    <span className="inline-block px-4 py-1 mb-6 border border-[var(--terracotta)] text-[var(--terracotta)] text-[10px] font-bold uppercase tracking-[0.25em] rounded-full bg-[var(--terracotta)]/5">
                        Serving Bangalore &amp; Karnataka
                    </span>

                    <h1 className="text-5xl md:text-7xl font-serif text-[#2A1E16] mb-6 leading-tight tracking-tight">
                        Terracotta Tiles &amp; Clay Facade<br />
                        in <i className="text-[var(--terracotta)]">Bangalore</i>
                    </h1>

                    <p className="text-xl text-gray-500 max-w-3xl mx-auto font-light leading-relaxed mb-10">
                        India&apos;s most eco-conscious city deserves the most sustainable building material. LEED/IGBC-compliant terracotta tiles, flexible brick cladding, exposed wirecut bricks, and terracotta jali screens — delivered to Koramangala, Whitefield, Indiranagar, and all Bangalore in 2-3 days.
                    </p>

                    <div className="flex flex-wrap justify-center gap-4 mb-16">
                        <Link
                            href="/products"
                            className="px-8 py-4 bg-[var(--terracotta)] text-white rounded-2xl font-bold uppercase tracking-widest text-sm hover:bg-[#a85638] transition-all shadow-lg hover:scale-105"
                        >
                            Browse All Products
                        </Link>
                        <Link
                            href="/contact"
                            className="px-8 py-4 border-2 border-[var(--terracotta)] text-[var(--terracotta)] rounded-2xl font-bold uppercase tracking-widest text-sm hover:bg-[var(--terracotta)]/5 transition-all"
                        >
                            Free Sample to Bangalore
                        </Link>
                    </div>

                    {/* Stats */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
                        {[
                            { val: '2–3 Days', label: 'Bangalore Delivery' },
                            { val: '22+', label: 'Areas Served' },
                            { val: 'LEED/IGBC', label: 'Green Compliant' },
                            { val: '500+', label: 'Projects Done' },
                        ].map((s, i) => (
                            <div key={i} className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm text-center">
                                <p className="text-2xl font-serif text-[var(--terracotta)] mb-1">{s.val}</p>
                                <p className="text-xs text-gray-400 uppercase tracking-widest font-semibold">{s.label}</p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* LEAD CAPTURE */}
                <section className="max-w-4xl mx-auto px-6 mb-24">
                    <LeadCapture city="Bengaluru" category="cultured-stone" title="Get Prices for Your Bangalore Project" />
                </section>

                {/* PRODUCTS SECTION */}
                <section className="bg-white py-24 border-y border-gray-100">
                    <div className="max-w-7xl mx-auto px-6">
                        <div className="text-center mb-16">
                            <span className="text-[10px] uppercase tracking-[0.4em] text-[var(--terracotta)] font-bold mb-3 block">Our Products</span>
                            <h2 className="text-4xl md:text-5xl font-serif text-[#2A1E16] mb-4">Most Specified by Bangalore Architects</h2>
                            <p className="text-gray-400 max-w-2xl mx-auto font-light">100% natural kiln-fired clay — LEED/IGBC compliant. Zero VOC, fully recyclable, lifetime durability.</p>
                        </div>

                        <div className="grid md:grid-cols-3 gap-8">
                            {[
                                {
                                    title: 'Flexible Brick Tiles',
                                    slug: '/flexible-brick-tiles',
                                    desc: "Bangalore's #1 for feature walls and curved surfaces. 3mm ultra-thin, 60% lighter than brick. Interior and exterior. Perfect for tech campus reception walls.",
                                    tag: 'Most Specified',
                                    img: '/images/products/pressed-texture.jpg',
                                },
                                {
                                    title: 'Wirecut Exposed Bricks',
                                    slug: '/exposed-brick',
                                    desc: 'High-fired wirecut bricks for exposed brick facades. Rustic aesthetic with zero efflorescence. Popular for Indiranagar cafes and Koramangala offices.',
                                    tag: 'Best for Commercial',
                                    img: '/images/products/wirecut-texture.jpg',
                                },
                                {
                                    title: 'Terracotta Jali Screens',
                                    slug: '/terracotta-jali',
                                    desc: 'Geometric clay breeze blocks for passive cooling balconies and compound walls. Bangalore villas love these for privacy + ventilation + aesthetics.',
                                    tag: 'Best for Villas',
                                    img: '/images/products/pressed-texture.jpg',
                                },
                                {
                                    title: 'Handmade Brick Tiles',
                                    slug: '/handmade-brick-tiles',
                                    desc: 'Artisanal handmade clay bricks for Sadashivanagar and Jayanagar luxury homes. Each piece unique — earthy textures, rich tones, heritage character.',
                                    tag: 'Best for Luxury Homes',
                                    img: '/images/products/wirecut-texture.jpg',
                                },
                                {
                                    title: 'Large Format Facade Panels',
                                    slug: '/terracotta-panels',
                                    desc: 'High-performance rainscreen panels for Electronic City and Whitefield tech campuses. A1 fire rated. LEED-compliant. Advanced dry-cladding system.',
                                    tag: 'Best for Tech Parks',
                                    img: '/images/premium-terracotta-facade.webp',
                                },
                                {
                                    title: 'Terracotta Floor Tiles',
                                    slug: '/products',
                                    desc: 'Natural terracotta floor tiles for Bangalore homes. Cool underfoot in summer. Eco-friendly. Perfect for verandas, courtyards, and sustainable architecture.',
                                    tag: 'Best for Flooring',
                                    img: '/images/products/pressed-texture.jpg',
                                },
                            ].map((p, i) => (
                                <Link
                                    key={i}
                                    href={p.slug}
                                    className="group bg-[#FAF9F6] rounded-3xl overflow-hidden border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-500"
                                >
                                    <div className="h-52 overflow-hidden relative">
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent z-10" />
                                        <img
                                            src={p.img}
                                            alt={`${p.title} Bangalore`}
                                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                        />
                                        <span className="absolute bottom-4 left-4 z-20 text-[9px] font-bold uppercase tracking-widest text-white/80">
                                            {p.tag}
                                        </span>
                                    </div>
                                    <div className="p-6">
                                        <h3 className="font-serif text-xl text-[#2A1E16] mb-2 group-hover:text-[var(--terracotta)] transition-colors">
                                            {p.title}
                                        </h3>
                                        <p className="text-sm text-gray-500 leading-relaxed font-light mb-4">{p.desc}</p>
                                        <span className="text-[10px] font-bold uppercase tracking-widest text-[var(--terracotta)]">
                                            View Specifications →
                                        </span>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>
                </section>

                {/* GREEN BUILDING SECTION */}
                <section className="bg-[#2A1E16] text-white py-24">
                    <div className="max-w-7xl mx-auto px-6">
                        <div className="grid lg:grid-cols-2 gap-16 items-center">
                            <div>
                                <span className="text-[10px] uppercase tracking-[0.4em] text-[var(--terracotta)] font-bold mb-4 block">Green Building</span>
                                <h2 className="text-4xl md:text-5xl font-serif mb-8 leading-tight">
                                    LEED &amp; IGBC Compliant<br />Terracotta for <i className="text-[var(--terracotta)]">Bangalore</i>
                                </h2>
                                <p className="text-[#C8C3BC] font-light leading-relaxed mb-6">
                                    Bangalore is India&apos;s green building capital — with more LEED and IGBC certified projects than any other Indian city. UrbanClay&apos;s terracotta products are the natural choice: 100% natural clay, zero synthetic binders, zero VOC emissions, fully recyclable at end-of-life.
                                </p>
                                <p className="text-[#C8C3BC] font-light leading-relaxed mb-6">
                                    Our products contribute to multiple IGBC and LEED credit categories: <strong className="text-white">Materials &amp; Resources</strong> (locally sourced, natural material), <strong className="text-white">Indoor Environmental Quality</strong> (zero VOC, breathable), and <strong className="text-white">Energy &amp; Atmosphere</strong> (thermal mass reduces HVAC load). We provide full EPDs and product declarations for your certification submissions.
                                </p>
                                <p className="text-[#C8C3BC] font-light leading-relaxed">
                                    From Electronic City tech campuses to Sadashivanagar luxury villas, Bangalore architects trust UrbanClay for sustainable clay facades that meet both aesthetic and certification standards.
                                </p>
                            </div>
                            <div className="grid grid-cols-2 gap-6">
                                {[
                                    { label: 'VOC Emissions', val: 'Zero', note: 'Natural clay only' },
                                    { label: 'Recyclability', val: '100%', note: 'Fully recyclable' },
                                    { label: 'Fire Rating', val: 'A1', note: 'Non-combustible' },
                                    { label: 'Lifespan', val: '100+ Yrs', note: 'Kiln-fired clay' },
                                    { label: 'Green Credits', val: 'Multiple', note: 'LEED/IGBC' },
                                    { label: 'Delivery', val: '48 hrs', note: 'Sample to Bangalore' },
                                ].map((m, i) => (
                                    <div key={i} className="bg-white/5 rounded-2xl p-6 border border-white/10">
                                        <p className="text-2xl font-serif text-[var(--terracotta)] mb-1">{m.val}</p>
                                        <p className="text-sm font-semibold text-white mb-1">{m.label}</p>
                                        <p className="text-xs text-white/40">{m.note}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                {/* FAQ SECTION */}
                <section className="py-24 max-w-5xl mx-auto px-6">
                    <div className="text-center mb-16">
                        <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-gray-400 mb-2 block">Direct Answers</span>
                        <h2 className="text-4xl font-serif text-[#2A1E16]">Frequently Asked Questions — Bangalore</h2>
                    </div>
                    <div className="space-y-4">
                        {CLASSIC_FAQS.map((faq, i) => (
                            <div key={i} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8 hover:shadow-md transition-shadow">
                                <h3 className="text-lg font-serif text-[#2A1E16] mb-3">{faq.q}</h3>
                                <p className="text-sm text-gray-500 leading-relaxed font-light">{faq.a}</p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* AREAS SERVED */}
                <section className="bg-gray-50 py-16 border-y border-gray-100">
                    <div className="max-w-7xl mx-auto px-6 text-center">
                        <h3 className="text-sm font-bold uppercase tracking-widest text-[#2A1E16]/40 mb-10">
                            We Deliver Terracotta Tiles to All Areas in Bangalore
                        </h3>
                        <div className="flex flex-wrap justify-center gap-3">
                            {CLASSIC_AREAS.map((a) => (
                                <span
                                    key={a}
                                    className="text-xs font-medium text-gray-600 bg-white px-5 py-3 rounded-2xl border border-gray-100 shadow-sm hover:text-[var(--terracotta)] hover:border-[var(--terracotta)]/30 transition-colors cursor-default"
                                >
                                    Terracotta Tiles {a}
                                </span>
                            ))}
                        </div>
                    </div>
                </section>

                {/* NEARBY HUBS */}
                <section className="py-16 max-w-7xl mx-auto px-6 text-center">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-8">Also Serving Nearby States</p>
                    <div className="flex justify-center gap-8 flex-wrap">
                        <Link href="/karnataka" className="text-sm font-serif text-[#2A1E16] hover:text-[var(--terracotta)] transition-colors underline decoration-[var(--terracotta)]/20 underline-offset-8">Karnataka State</Link>
                        <Link href="/tamil-nadu" className="text-sm font-serif text-[#2A1E16] hover:text-[var(--terracotta)] transition-colors underline decoration-[var(--terracotta)]/20 underline-offset-8">Tamil Nadu</Link>
                        <Link href="/telangana" className="text-sm font-serif text-[#2A1E16] hover:text-[var(--terracotta)] transition-colors underline decoration-[var(--terracotta)]/20 underline-offset-8">Telangana</Link>
                        <Link href="/hyderabad" className="text-sm font-serif text-[#2A1E16] hover:text-[var(--terracotta)] transition-colors underline decoration-[var(--terracotta)]/20 underline-offset-8">Hyderabad</Link>
                    </div>
                </section>

                {/* FINAL CTA */}
                <section className="bg-[#2A1E16] text-white py-32 relative overflow-hidden">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[var(--terracotta)]/5 rounded-full blur-[120px]" />
                    <div className="max-w-4xl mx-auto text-center px-4 relative z-10">
                        <h2 className="text-4xl md:text-6xl font-serif mb-8 leading-tight">
                            Elevate your <i className="text-[var(--terracotta)]">Bangalore</i> project with sustainable clay.
                        </h2>
                        <p className="text-xl mb-12 text-[#B8B3AD] font-light max-w-2xl mx-auto">
                            Trusted by leading architects across Koramangala, Whitefield, and Electronic City. Free sample box to Bangalore in 48 hours.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-6 justify-center">
                            <Link
                                href="/contact"
                                className="px-12 py-6 bg-[var(--terracotta)] text-white rounded-2xl font-bold uppercase tracking-widest hover:bg-[#a85638] transition-all shadow-2xl hover:scale-105 active:scale-95"
                            >
                                Request Sample Box
                            </Link>
                            <Link
                                href="/products"
                                className="px-12 py-6 border border-white/20 text-white rounded-2xl font-bold uppercase tracking-widest hover:bg-white/5 transition-all"
                            >
                                Browse Full Catalog
                            </Link>
                        </div>
                    </div>
                </section>

            </main>
            <Footer />
        </div>
    );
}
