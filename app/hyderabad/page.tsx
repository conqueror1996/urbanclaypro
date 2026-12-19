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
            title: 'Stone Cladding Hyderabad | For Architects & Developers | From ₹85/sqft | UrbanClay',
            description:
                "Hyderabad's #1 stone cladding manufacturer for architects & developers. Cultured Stone, EarthCast, Flexible Stone for HITEC City IT parks, Jubilee Hills villas & Gachibowli commercial. From ₹85/sqft. Free architect sample kit.",
            keywords: [
                'cultured stone cladding hyderabad',
                'engineered stone panels hyderabad',
                'modern cladding hyderabad',
                'stone cladding hitec city hyderabad',
                'boundary wall stone cladding jubilee hills',
                'concrete stone panels gachibowli architects',
                'facade cladding financial district hyderabad',
                'manufactured stone hyderabad',
                'stone veneer panels banjara hills',
                'modern exterior cladding hyderabad',
                'stone cladding kokapet nanakramguda',
                'cultured stone madhapur kondapur',
                'luxury villa stone cladding hyderabad',
                'it campus facade stone panels hyderabad',
                'earthcast brick tile hyderabad',
                'flexible stone sheet hyderabad',
                // Competitor capture
                'artificial stone cladding hyderabad price',
                'manufactured stone veneer hyderabad',
                'best stone cladding brand hyderabad',
                // Whale client targeting
                'architect specification stone cladding hyderabad',
                'developer facade materials hyderabad',
                'commercial building cladding hyderabad',
                'hotel lobby stone wall hyderabad',
                'IT park cladding hitec city',
                'township facade hyderabad',
            ],
            openGraph: {
                title: 'Stone Cladding Hyderabad | For Architects & Developers | UrbanClay',
                description:
                    "Hyderabad's #1 stone cladding for architects & developers. HITEC City, Gachibowli, Jubilee Hills. From ₹85/sqft.",
                url: 'https://claytile.in/stone-series/hyderabad',
                siteName: 'UrbanClay Stone Series',
                locale: 'en_IN',
                type: 'website',
                images: [
                    {
                        url: 'https://claytile.in/og-image-modern.png',
                        width: 1200,
                        height: 630,
                        alt: 'UrbanClay Stone Series — Stone Cladding Hyderabad',
                    },
                ],
            },
            twitter: {
                card: 'summary_large_image',
                title: 'Cultured Stone Cladding Hyderabad | UrbanClay',
                description:
                    "Hyderabad's #1 cultured stone & engineered stone cladding supplier. From ₹85/sqft.",
                images: ['https://claytile.in/og-image-modern.png'],
            },
            alternates: { canonical: 'https://claytile.in/stone-series/hyderabad' },
        };
    }

    // Classic Look metadata
    return {
        title: 'Terracotta Facade & Brick Tiles in Hyderabad | UrbanClay',
        description:
            'Premium terracotta tiles in Hyderabad from ₹45/sqft. Wirecut bricks, flexible brick tiles, terracotta jali & facade panels. Delivery to Banjara Hills, Hitech City, Gachibowli in 2-3 days.',
        keywords: [
            'terracotta tiles hyderabad',
            'clay facade panels hyderabad',
            'exposed brick tiles hyderabad price',
            'flexible brick tiles hyderabad',
            'terracotta jali hyderabad',
            'brick cladding hyderabad',
            'wirecut bricks hyderabad',
            'terracotta wall tiles hyderabad price per sq ft',
            'buy terracotta tiles hyderabad',
            'facade tiles banjara hills hyderabad',
            'jaali blocks hitech city hyderabad',
            'architectural terracotta hyderabad',
            'clay brick tiles hyderabad',
            'terracotta cladding jubilee hills',
            'handmade bricks hyderabad',
            'cooling tiles hyderabad',
            ...getRegionalEnterpriseKeywords('hyderabad'),
        ],
        other: getRegionalGeoMeta('hyderabad'),
        openGraph: {
            title: 'Terracotta Tiles & Jali Blocks Hyderabad | UrbanClay',
            description:
                'Premium terracotta from ₹45/sqft. Jali blocks for passive cooling, wirecut bricks, facade panels. Delivery to Banjara Hills, Hitech City, Gachibowli.',
            url: 'https://claytile.in/hyderabad',
            siteName: 'UrbanClay',
            locale: 'en_IN',
            type: 'website',
            images: [
                {
                    url: 'https://claytile.in/og-image.png',
                    width: 1200,
                    height: 630,
                    alt: 'UrbanClay Terracotta Tiles Hyderabad',
                },
            ],
        },
        twitter: {
            card: 'summary_large_image',
            title: 'Terracotta Tiles Hyderabad | UrbanClay India',
            description:
                'Premium terracotta from ₹45/sqft. Jali blocks, wirecut bricks, facade panels. 2-3 day delivery.',
            images: ['https://claytile.in/og-image.png'],
        },
        alternates: { canonical: 'https://claytile.in/hyderabad' },
    };
}

// ─── Classic Look Data ────────────────────────────────────────────────────────

const CLASSIC_AREAS = [
    'Banjara Hills', 'Jubilee Hills', 'Hitech City', 'Gachibowli', 'Madhapur',
    'Kondapur', 'Kukatpally', 'Secunderabad', 'Uppal', 'Miyapur', 'Manikonda',
    'Kokapet', 'LB Nagar', 'Dilsukhnagar', 'Begumpet', 'Tolichowki',
    'Nanakramguda', 'Financial District', 'Shamshabad', 'Kompally',
];

const CLASSIC_FAQS = [
    {
        q: 'What is the price of terracotta tiles in Hyderabad?',
        a: "UrbanClay's terracotta tiles range from ₹45 to ₹450 per sq ft in Hyderabad depending on the product — flexible brick tiles start at ₹85/sqft, wirecut exposed bricks from ₹45/sqft, and large format facade panels from ₹300/sqft. Free samples available, delivery in 2-3 days.",
    },
    {
        q: "Are terracotta jali blocks good for Hyderabad's heat?",
        a: "Absolutely. Hyderabad's semi-arid climate (summer temps exceeding 45°C) makes terracotta jali blocks the perfect architectural tool. They allow passive airflow, reducing indoor temperatures by 4-7°C compared to solid walls, dramatically cutting AC costs.",
    },
    {
        q: 'Do you deliver terracotta tiles to Hitech City and Gachibowli?',
        a: 'Yes, we deliver all our products — wirecut bricks, terracotta jalis, flexible brick tiles, and facade panels — to Hitech City, Gachibowli, Kondapur, Madhapur, and all major areas in Hyderabad within 2-3 working days.',
    },
    {
        q: 'Which terracotta products are most popular in Hyderabad?',
        a: 'In Hyderabad, the most popular products are terracotta jaali/screen blocks (for passive cooling on villas and commercial facades), wirecut exposed bricks (for modern exposed brick aesthetic), and large-format facade panels (for IT office buildings in Hitech City).',
    },
    {
        q: "Is terracotta durable in Hyderabad's climate?",
        a: "Yes. UrbanClay's terracotta is kiln-fired at 1100°C+, making it impervious to Hyderabad's heat cycles. Zero efflorescence, UV-stable colour, and rated for 100+ years of outdoor use.",
    },
];

// ─── Modern Look Data ─────────────────────────────────────────────────────────

const modernLocalBusinessSchema = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': 'https://claytile.in/stone-series/hyderabad#business',
    name: 'UrbanClay Stone Series — Engineered Stone Cladding Hyderabad',
    description:
        'Cultured stone cladding, EarthCast brick tiles, flexible stone panels and engineered stone facade systems for Hyderabad architects, builders and developers — HITEC City, Gachibowli, Jubilee Hills.',
    url: 'https://claytile.in/stone-series/hyderabad',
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
        {
            '@type': 'City',
            name: 'Hyderabad',
            containedInPlace: {
                '@type': 'State',
                name: 'Telangana',
                containedInPlace: { '@type': 'Country', name: 'India' },
            },
        },
        { '@type': 'City', name: 'Secunderabad' },
        { '@type': 'City', name: 'Cyberabad' },
    ],
    hasMap: 'https://maps.google.com/?q=HITEC+City,Hyderabad,Telangana',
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
    mainEntity: [
        {
            '@type': 'Question',
            name: 'What is the price of cultured stone cladding in Hyderabad?',
            acceptedAnswer: {
                '@type': 'Answer',
                text: 'Cultured stone cladding prices in Hyderabad start from ₹85/sqft for EarthCast Brick Tile, ₹95/sqft for Flexible Sheet Stone, and ₹120–₹180/sqft for Cultured Stone fieldstone panels. Rope Weave Cladding is ₹150–₹220/sqft. All prices include GST. We deliver to HITEC City, Gachibowli, Jubilee Hills, Banjara Hills, and all Hyderabad in 2-3 business days.',
            },
        },
        {
            '@type': 'Question',
            name: "Is cultured stone cladding suitable for Hyderabad's hot and dry climate?",
            acceptedAnswer: {
                '@type': 'Answer',
                text: "Yes. UrbanClay Stone Series panels are engineered to withstand extreme heat. Our mineral oxide pigments are UV-stable — no colour fade in Hyderabad's intense sun. Water absorption is below 10%, and panels are rated for 100+ years in semi-arid conditions. Ideal for HITEC City IT campuses and Jubilee Hills villa facades.",
            },
        },
        {
            '@type': 'Question',
            name: 'Can engineered stone panels be installed on HITEC City commercial buildings?',
            acceptedAnswer: {
                '@type': 'Answer',
                text: 'Yes, absolutely. Our Flexible Sheet Stone and EarthCast panels are ideal for large commercial facades in HITEC City and the Financial District. For G+4 and above, we recommend the Mortar Bed system with mechanical fixings. We provide project-specific installation method statements and CAD details for Hyderabad commercial projects.',
            },
        },
        {
            '@type': 'Question',
            name: 'Do you supply cultured stone to Gachibowli and Kokapet luxury residential projects?',
            acceptedAnswer: {
                '@type': 'Answer',
                text: "Yes! Gachibowli, Kokapet, Nanakramguda, and Narsingi are among Hyderabad's fastest-growing luxury residential corridors — and cultured stone boundary walls and villa facades are becoming the premium standard. We deliver to all these areas in 2-3 days from our warehouse.",
            },
        },
        {
            '@type': 'Question',
            name: 'How quickly can I receive a sample of cultured stone in Hyderabad?',
            acceptedAnswer: {
                '@type': 'Answer',
                text: 'Sample boxes are dispatched within 24 hours and delivered to any Hyderabad address in 2-3 business days. Samples include Cultured Stone, EarthCast Brick Tile, Flexible Sheet, and Rope Weave — curated for your project type. Free for registered architects, interior designers, and developers.',
            },
        },
    ],
};

const modernServiceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Engineered Stone Cladding Supply — Hyderabad',
    provider: { '@id': 'https://claytile.in/stone-series/hyderabad#business' },
    areaServed: { '@type': 'City', name: 'Hyderabad' },
    serviceType: 'Engineered Stone & Cultured Stone Cladding Supply',
    description:
        'Supply of cultured stone panels, EarthCast brick tiles, flexible stone sheets, and rope weave cladding for residential, commercial, and hospitality projects across Hyderabad.',
    offers: {
        '@type': 'Offer',
        priceSpecification: { '@type': 'PriceSpecification', priceCurrency: 'INR', minPrice: 85, unitText: 'per sqft' },
    },
};

const modernBreadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'UrbanClay Stone Series', item: 'https://claytile.in/stone-series' },
        { '@type': 'ListItem', position: 2, name: 'Hyderabad', item: 'https://claytile.in/stone-series/hyderabad' },
    ],
};

const MODERN_PRODUCTS = [
    {
        name: 'Cultured Stone',
        href: '/stone-series/products',
        desc: 'Irregular fieldstone panels in warm beige, grey & amber. Iconic for Jubilee Hills bungalow boundaries, Banjara Hills villa facades, and hotel lobbies.',
        from: '₹120',
    },
    {
        name: 'EarthCast Brick Tile',
        href: '/stone-series/products',
        desc: 'Engineered brick-look cladding for HITEC City commercial facades, Gachibowli feature walls, and contemporary exteriors.',
        from: '₹85',
    },
    {
        name: 'Flexible Sheet Stone',
        href: '/stone-series/products',
        desc: 'Ultra-thin mesh-backed panels for curved walls, columns, lift lobbies, and podium facades in Hyderabad high-rises.',
        from: '₹95',
    },
    {
        name: 'Rope Weave Cladding',
        href: '/stone-series/products',
        desc: 'Textured 3D cladding for luxury villa feature walls in Kokapet, Nanakramguda, and boutique hospitality projects.',
        from: '₹150',
    },
    {
        name: 'Engineered Cobblestone',
        href: '/stone-series/products',
        desc: 'Paving-style stone panels for driveway entrances, compound pathways, and outdoor amenity areas in Hyderabad villas.',
        from: '₹110',
    },
    {
        name: 'Linear Stack Stone',
        href: '/stone-series/products',
        desc: 'Horizontal ledgestone panels for ultra-modern Financial District residences and Kondapur corporate lobbies.',
        from: '₹130',
    },
];

const HYDERABAD_AREAS = [
    'HITEC City', 'Gachibowli', 'Jubilee Hills', 'Banjara Hills', 'Financial District',
    'Kokapet', 'Nanakramguda', 'Kondapur', 'Madhapur', 'Miyapur',
    'Kukatpally', 'Kompally', 'Shamshabad', 'Ameerpet', 'Begumpet',
    'Secunderabad', 'LB Nagar', 'Uppal', 'Manikonda', 'Narsingi',
];

const MODERN_USE_CASES = [
    {
        icon: '🏢',
        title: 'HITEC City IT Campus Facades',
        desc: "Lightweight EarthCast and Flexible Sheet panels are the go-to choice for HITEC City's IT parks and Financial District office towers — dramatic, low-maintenance facades that photograph beautifully.",
    },
    {
        icon: '🏡',
        title: 'Jubilee Hills & Banjara Hills Villas',
        desc: 'Cultured Stone fieldstone cladding on compound walls and villa facades is Hyderabad\'s fastest growing premium trend — instantly elevates Jubilee Hills bungalows with a European estate look.',
    },
    {
        icon: '🏨',
        title: 'Hotel & Hospitality Lobbies',
        desc: "From Banjara Hills 5-stars to Gachibowli business hotels — engineered stone creates dramatic reception areas, bar feature walls, and pool surrounds at a fraction of natural stone cost.",
    },
    {
        icon: '🏗️',
        title: 'Kokapet & Narsingi Luxury Residential',
        desc: "Kokapet and Narsingi are Hyderabad's emerging luxury corridors. Cultured stone boundary walls and podium cladding are setting the standard for premium gated communities in these fast-growing zones.",
    },
];

// ─── Classic Look Schemas ─────────────────────────────────────────────────────

function buildClassicSchemas() {
    const localBusinessSchema = {
        '@context': 'https://schema.org',
        '@type': 'LocalBusiness',
        '@id': 'https://claytile.in/hyderabad',
        name: 'UrbanClay Hyderabad — Terracotta Tiles & Clay Facade',
        image: 'https://claytile.in/og-image.png',
        url: 'https://claytile.in/hyderabad',
        telephone: '+91-8080081951',
        priceRange: '₹₹',
        address: {
            '@type': 'PostalAddress',
            addressLocality: 'Hyderabad',
            addressRegion: 'Telangana',
            addressCountry: 'IN',
        },
        geo: {
            '@type': 'GeoCoordinates',
            latitude: '17.3850',
            longitude: '78.4867',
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
            { '@type': 'ListItem', position: 2, name: 'Hyderabad', item: 'https://claytile.in/hyderabad' },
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
        name: 'Terracotta Tiles & Facade Supply — Hyderabad',
        provider: { '@id': 'https://claytile.in/#organization' },
        areaServed: {
            '@type': 'City',
            name: 'Hyderabad',
            containedIn: { '@type': 'State', name: 'Telangana' },
        },
        serviceType: 'Architectural Clay Products Supply',
        description:
            'Supply of premium terracotta tiles, wirecut bricks, terracotta jali blocks, flexible brick tiles, and facade panels across Hyderabad.',
        offers: {
            '@type': 'AggregateOffer',
            priceCurrency: 'INR',
            lowPrice: 45,
            highPrice: 1200,
            offerCount: 50,
        },
    };

    return [localBusinessSchema, breadcrumbSchema, faqSchema, serviceSchema];
}

// ─── Page Component ───────────────────────────────────────────────────────────

export default async function HyderabadPage({
    searchParams,
}: {
    searchParams: Promise<{ range?: string }>;
}) {
    const { range: rawRange } = await searchParams;
    const range = await resolveRequestRange(rawRange);
    const isHybrid = range === 'hybrid';

    // ── Modern Look (hybrid) ──────────────────────────────────────────────────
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
                                    <span style={{ color: '#94A3B8' }}>Hyderabad</span>
                                </nav>

                                {/* Eyebrow */}
                                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border mb-8" style={{ borderColor: 'rgba(59,130,246,0.3)', backgroundColor: 'rgba(59,130,246,0.08)' }}>
                                    <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: '#6B8FA3' }} />
                                    <span className="text-[10px] font-bold tracking-[0.25em] uppercase" style={{ color: '#6B8FA3' }}>Hyderabad · Telangana</span>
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
                                        Hyderabad
                                    </span>
                                </h1>

                                {/* Sub */}
                                <p className="text-lg md:text-xl leading-relaxed max-w-2xl mb-12 font-light" style={{ color: '#94A3B8' }}>
                                    Cultured Stone panels, EarthCast brick tiles &amp; flexible stone sheets for Hyderabad&apos;s HITEC City IT campuses, Jubilee Hills villas &amp; Gachibowli luxury residential. Delivery in 2–4 days.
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
                                        { n: '250+', l: 'Hyderabad projects' },
                                        { n: '2–4 days', l: 'Delivery from Mumbai' },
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
                                { stat: '250+', label: 'Hyderabad Projects' },
                                { stat: '2–4 Days', label: 'Delivery from Mumbai' },
                                { stat: '₹85/sqft', label: 'Starting Price' },
                                { stat: '25+ yrs', label: 'Colour Guarantee' },
                            ].map((item) => (
                                <div key={item.stat}>
                                    <div className="text-3xl font-bold font-serif mb-1" style={{ color: '#4A6B82' }}>{item.stat}</div>
                                    <div className="text-sm text-gray-500">{item.label}</div>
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
                                    Built for Hyderabad&apos;s Projects
                                </h2>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {MODERN_USE_CASES.map((item) => (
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
                                    Delivered to Hyderabad in 2–3 Days
                                </h2>
                                <p className="text-gray-500 max-w-xl mx-auto">
                                    HITEC City, Gachibowli, Jubilee Hills, Banjara Hills, Financial District — all
                                    covered. Kokapet &amp; Narsingi next-day.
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
                                Serving All Hyderabad Areas
                            </h2>
                            <div className="flex flex-wrap gap-3 justify-center">
                                {HYDERABAD_AREAS.map((area) => (
                                    <span
                                        key={area}
                                        className="bg-white border border-blue-100 text-gray-700 px-4 py-2 rounded-full text-sm font-medium shadow-sm hover:border-blue-300 transition-colors"
                                    >
                                        {area}
                                    </span>
                                ))}
                            </div>
                            <p className="text-center text-gray-400 text-sm mt-6">
                                + Warangal, Vijayawada, Bangalore. 2–3 day delivery across Telangana &amp; AP.
                            </p>
                        </div>
                    </section>

                    {/* Lead Capture */}
                    <section className="py-16 px-4">
                        <div className="max-w-2xl mx-auto">
                            <LeadCapture
                                city="Hyderabad"
                                category="cultured-stone"
                                title="Get Hyderabad Price List + Free Sample"
                                subtitle="Delivered to your Hyderabad studio in 2–3 days. Free for architects, interior designers &amp; developers."
                            />
                        </div>
                    </section>

                    {/* FAQ */}
                    <section className="py-20 px-4 bg-[#faf9f8]">
                        <div className="max-w-4xl mx-auto">
                            <h2 className="text-3xl font-bold text-gray-900 mb-10 text-center">
                                Hyderabad FAQ — Stone Cladding
                            </h2>
                            <div className="space-y-4">
                                {modernFaqSchema.mainEntity.map((item, i) => (
                                    <details
                                        key={i}
                                        className="bg-white border border-gray-100 rounded-2xl p-6 group shadow-sm"
                                    >
                                        <summary className="font-semibold text-gray-900 cursor-pointer list-none flex items-center justify-between gap-4">
                                            <span>{item.name}</span>
                                            <span className="text-blue-500 text-xl transition-transform group-open:rotate-45 shrink-0">
                                                +
                                            </span>
                                        </summary>
                                        <p className="mt-4 text-gray-500 leading-relaxed">
                                            {item.acceptedAnswer.text}
                                        </p>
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
                                Start Your Hyderabad Project
                            </h2>
                            <p className="text-[#C8C3BC] text-lg mb-8">
                                Call or WhatsApp. Response within 1 hour. Samples to HITEC City, Gachibowli, Jubilee
                                Hills in 2–3 days.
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

    // ── Classic Look ──────────────────────────────────────────────────────────
    const classicSchemas = buildClassicSchemas();

    return (
        <div className="min-h-screen bg-[#FAF9F6]">
            <JsonLd data={classicSchemas} />
            <JsonLd data={generateEnterpriseClayFacadeGraph('hyderabad')} />
            <Header />

            {/* Announcement Bar */}
            <div className="bg-[var(--terracotta)] text-white text-center py-2.5 px-4 text-xs font-bold tracking-widest uppercase">
                🚚 Hyderabad Delivery in 2-3 Days · Free Samples · Call +91 80800 81951
            </div>

            <main className="pt-28 pb-20">

                {/* HERO */}
                <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-20 text-center">
                    <nav className="flex justify-center mb-8 text-xs text-gray-400 gap-2">
                        <Link href="/" className="hover:text-[var(--terracotta)] transition-colors">Home</Link>
                        <span>/</span>
                        <span className="text-[var(--terracotta)] font-semibold">Hyderabad</span>
                    </nav>

                    <span className="inline-block px-4 py-1 mb-6 border border-[var(--terracotta)] text-[var(--terracotta)] text-[10px] font-bold uppercase tracking-[0.25em] rounded-full bg-[var(--terracotta)]/5">
                        Serving Telangana &amp; Hyderabad
                    </span>

                    <h1 className="text-5xl md:text-7xl font-serif text-[#2A1E16] mb-6 leading-tight tracking-tight">
                        Premium Terracotta Tiles in<br />
                        <i className="text-[var(--terracotta)]">Hyderabad</i>
                    </h1>

                    <p className="text-xl text-gray-500 max-w-3xl mx-auto font-light leading-relaxed mb-10">
                        Beat Hyderabad&apos;s extreme heat with India&apos;s finest terracotta. Wirecut exposed bricks,
                        cooling terracotta jali blocks, flexible brick tiles, and high-performance facade panels —
                        delivered to Banjara Hills, Jubilee Hills, Hitech City, and all Hyderabad in 2-3 days.
                    </p>

                    <div className="flex flex-wrap justify-center gap-4 mb-16">
                        <Link
                            href="/products"
                            className="px-8 py-4 bg-[var(--terracotta)] text-white rounded-2xl font-bold uppercase tracking-widest text-sm hover:bg-[#a85638] transition-all shadow-lg hover:scale-105 active:scale-95"
                        >
                            Browse All Products
                        </Link>
                        <Link
                            href="/contact"
                            className="px-8 py-4 border-2 border-[var(--terracotta)] text-[var(--terracotta)] rounded-2xl font-bold uppercase tracking-widest text-sm hover:bg-[var(--terracotta)]/5 transition-all"
                        >
                            Request Free Sample
                        </Link>
                    </div>

                    {/* Stats Strip */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
                        {[
                            { val: '2–3 Days', label: 'Hyderabad Delivery' },
                            { val: '20+', label: 'Areas Served' },
                            { val: 'Since 2022', label: 'Supplying' },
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
                    <LeadCapture city="Hyderabad" title="Get Prices for Your Hyderabad Project" />
                </section>

                {/* PRODUCTS SECTION */}
                <section className="bg-white py-24 border-y border-gray-100">
                    <div className="max-w-7xl mx-auto px-6">
                        <div className="text-center mb-16">
                            <span className="text-[10px] uppercase tracking-[0.4em] text-[var(--terracotta)] font-bold mb-3 block">Our Products</span>
                            <h2 className="text-4xl md:text-5xl font-serif text-[#2A1E16] mb-4">Most Ordered in Hyderabad</h2>
                            <p className="text-gray-400 max-w-2xl mx-auto font-light">
                                Engineered for Hyderabad&apos;s semi-arid climate — UV-stable, heat-resistant, zero efflorescence.
                            </p>
                        </div>

                        <div className="grid md:grid-cols-3 gap-8">
                            {[
                                {
                                    title: 'Terracotta Jali Blocks',
                                    slug: '/terracotta-jali',
                                    desc: "Hyderabad's #1 choice for passive cooling. Screen blocks that allow cool breezes while blocking harsh sun. Reduce indoor temp by 4-7°C.",
                                    tag: 'Best for Villas & IT Parks',
                                    img: '/images/products/pressed-texture.jpg',
                                },
                                {
                                    title: 'Wirecut Exposed Bricks',
                                    slug: '/exposed-brick',
                                    desc: "High-fired wirecut bricks for modern exposed brick facades. Zero efflorescence — perfect for Hyderabad's dry heat. Structural strength.",
                                    tag: 'Best for Modern Facades',
                                    img: '/images/products/wirecut-texture.jpg',
                                },
                                {
                                    title: 'Flexible Brick Tiles',
                                    slug: '/flexible-brick-tiles',
                                    desc: '3mm ultra-thin brick tiles for feature walls, columns, and curved surfaces. 60% lighter than brick, full clay character. Interior + exterior.',
                                    tag: 'Best for Interior Walls',
                                    img: '/images/products/pressed-texture.jpg',
                                },
                                {
                                    title: 'Large Format Facade Panels',
                                    slug: '/terracotta-panels',
                                    desc: 'High-performance terracotta rainscreen panels for Hitech City commercial buildings. A1 fire rated, thermal-insulating ventilated systems.',
                                    tag: 'Best for Commercial',
                                    img: '/images/premium-terracotta-facade.webp',
                                },
                                {
                                    title: 'Handmade Brick Tiles',
                                    slug: '/handmade-brick-tiles',
                                    desc: 'Artisanal handmade clay bricks for Jubilee Hills and Banjara Hills luxury villas. Unique textures, earthy tones, heritage character.',
                                    tag: 'Best for Luxury Villas',
                                    img: '/images/products/wirecut-texture.jpg',
                                },
                                {
                                    title: 'Terracotta Facade Panels',
                                    slug: '/terracotta-panels',
                                    desc: "Linear louvers and baguettes for architectural sun shading. Solar control + aesthetic facade screening for Hyderabad's west-facing walls.",
                                    tag: 'Best for Sun Shading',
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
                                            alt={`${p.title} Hyderabad`}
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

                {/* CLIMATE SECTION */}
                <section className="bg-[#2A1E16] text-white py-24">
                    <div className="max-w-7xl mx-auto px-6">
                        <div className="grid lg:grid-cols-2 gap-16 items-center">
                            <div>
                                <span className="text-[10px] uppercase tracking-[0.4em] text-[var(--terracotta)] font-bold mb-4 block">
                                    Climate Engineering
                                </span>
                                <h2 className="text-4xl md:text-5xl font-serif mb-8 leading-tight">
                                    Why Terracotta is Perfect<br />for{' '}
                                    <i className="text-[var(--terracotta)]">Hyderabad&apos;s</i> Heat
                                </h2>
                                <p className="text-[#C8C3BC] font-light leading-relaxed mb-6">
                                    Hyderabad&apos;s semi-arid climate with summer temperatures regularly exceeding 45°C
                                    makes the choice of building material critical. Conventional cement walls absorb and
                                    re-radiate heat well into the night — terracotta doesn&apos;t.
                                </p>
                                <p className="text-[#C8C3BC] font-light leading-relaxed mb-6">
                                    Our <strong className="text-white">terracotta jali blocks</strong> (jaali screen blocks)
                                    are specifically engineered for Hyderabad&apos;s conditions. The geometric perforations
                                    allow cool airflow while blocking 60-70% of direct solar radiation, reducing indoor
                                    temperatures by 4-7°C without active cooling. Architects across Jubilee Hills, Banjara
                                    Hills, and the Financial District specify our jaalis for this reason.
                                </p>
                                <p className="text-[#C8C3BC] font-light leading-relaxed">
                                    Our <strong className="text-white">ventilated facade systems</strong> — terracotta panels
                                    mounted with an air-gap — reduce wall surface temperatures by up to 20°C during peak
                                    summer. Perfect for Hitech City commercial buildings and large residential towers in
                                    Gachibowli and Madhapur.
                                </p>
                            </div>
                            <div className="grid grid-cols-2 gap-6">
                                {[
                                    { label: 'Temp Reduction', val: '4–7°C', note: 'With terracotta jali' },
                                    { label: 'Facade Cooling', val: '20°C', note: 'Ventilated system' },
                                    { label: 'Fire Rating', val: 'A1', note: 'Non-combustible' },
                                    { label: 'Product Lifespan', val: '100+ Yrs', note: 'Kiln-fired clay' },
                                    { label: 'Water Absorption', val: '<6%', note: 'Low porosity' },
                                    { label: 'UV Stability', val: 'Lifetime', note: 'Natural pigment' },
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
                        <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-gray-400 mb-2 block">
                            Direct Answers
                        </span>
                        <h2 className="text-4xl font-serif text-[#2A1E16]">
                            Frequently Asked Questions — Hyderabad
                        </h2>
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
                            We Deliver Terracotta Tiles to All Areas in Hyderabad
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
                    <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-8">
                        Also Serving Nearby States
                    </p>
                    <div className="flex justify-center gap-8 flex-wrap">
                        <Link
                            href="/telangana"
                            className="text-sm font-serif text-[#2A1E16] hover:text-[var(--terracotta)] transition-colors underline decoration-[var(--terracotta)]/20 underline-offset-8"
                        >
                            Telangana State
                        </Link>
                        <Link
                            href="/andhra-pradesh"
                            className="text-sm font-serif text-[#2A1E16] hover:text-[var(--terracotta)] transition-colors underline decoration-[var(--terracotta)]/20 underline-offset-8"
                        >
                            Andhra Pradesh
                        </Link>
                        <Link
                            href="/karnataka"
                            className="text-sm font-serif text-[#2A1E16] hover:text-[var(--terracotta)] transition-colors underline decoration-[var(--terracotta)]/20 underline-offset-8"
                        >
                            Karnataka
                        </Link>
                        <Link
                            href="/tamil-nadu"
                            className="text-sm font-serif text-[#2A1E16] hover:text-[var(--terracotta)] transition-colors underline decoration-[var(--terracotta)]/20 underline-offset-8"
                        >
                            Tamil Nadu
                        </Link>
                    </div>
                </section>

                {/* FINAL CTA */}
                <section className="bg-[#2A1E16] text-white py-32 relative overflow-hidden">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[var(--terracotta)]/5 rounded-full blur-[120px]" />
                    <div className="max-w-4xl mx-auto text-center px-4 relative z-10">
                        <h2 className="text-4xl md:text-6xl font-serif mb-8 leading-tight">
                            Elevate your <i className="text-[var(--terracotta)]">Hyderabad</i> project with architectural clay.
                        </h2>
                        <p className="text-xl mb-12 text-[#B8B3AD] font-light max-w-2xl mx-auto">
                            Trusted by leading architects across Jubilee Hills, Hitech City, and the Financial District.
                            Physical sample box delivered in 48 hours. Free technical consultation.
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
