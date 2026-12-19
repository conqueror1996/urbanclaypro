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
            title: 'Stone Cladding Chennai | For Architects & Developers | From ₹85/sqft | UrbanClay',
            description:
                "Chennai's #1 stone cladding manufacturer for architects & developers. Cultured Stone, EarthCast, Flexible Stone for OMR IT corridor, Boat Club villas & ECR projects. From ₹85/sqft. Free architect sample kit.",
            keywords: [
                'cultured stone cladding chennai',
                'engineered stone panels chennai',
                'modern cladding chennai',
                'stone cladding chennai price',
                'boundary wall stone cladding chennai',
                'facade cladding chennai architects',
                'manufactured stone chennai',
                'stone veneer panels chennai',
                'modern exterior cladding chennai',
                'stone cladding boat club road chennai',
                'cultured stone nungambakkam adyar',
                'luxury villa stone cladding ecr',
                'omr commercial stone facade chennai',
                'earthcast brick tile chennai',
                'flexible stone sheet chennai',
                // Competitor capture
                'artificial stone cladding chennai price',
                'manufactured stone veneer chennai',
                'best stone cladding brand chennai',
                // Whale client targeting
                'architect specification stone cladding chennai',
                'developer facade materials chennai',
                'commercial building cladding chennai',
                'hotel lobby stone wall chennai',
                'IT park cladding omr chennai',
                'township facade chennai',
            ],
            openGraph: {
                title: 'Stone Cladding Chennai | For Architects & Developers | UrbanClay',
                description:
                    "Chennai's #1 stone cladding for architects & developers. OMR, Boat Club, ECR, Nungambakkam. From ₹85/sqft.",
                url: 'https://claytile.in/stone-series/chennai',
                siteName: 'UrbanClay Stone Series',
                locale: 'en_IN',
                type: 'website',
                images: [
                    {
                        url: 'https://claytile.in/og-image-modern.png',
                        width: 1200,
                        height: 630,
                        alt: 'UrbanClay Stone Series — Stone Cladding Chennai',
                    },
                ],
            },
            twitter: {
                card: 'summary_large_image',
                title: 'Cultured Stone Cladding Chennai | UrbanClay Stone Series',
                description: "Chennai's #1 cultured stone & engineered stone cladding supplier. From ₹85/sqft.",
                images: ['https://claytile.in/og-image-modern.png'],
            },
            alternates: { canonical: 'https://claytile.in/stone-series/chennai' },
        };
    }

    // Classic Look metadata
    return {
        title: 'Terracotta Facade & Brick Tiles in Chennai | UrbanClay',
        description:
            'Premium terracotta tiles in Chennai from ₹45/sqft. Salt-resistant clay tiles, weathering roof tiles, flexible brick tiles. Delivery to Adyar, Anna Nagar, OMR, ECR in 2-3 days.',
        keywords: [
            'terracotta tiles chennai price',
            'clay tiles chennai',
            'exposed brick tiles chennai',
            'flexible brick tiles chennai',
            'terracotta wall tiles chennai',
            'brick cladding chennai',
            'wirecut bricks chennai',
            'buy terracotta tiles chennai',
            'facade tiles anna nagar chennai',
            'terracotta jali chennai',
            'weathering tiles chennai',
            'architectural terracotta chennai',
            'terracotta tiles besant nagar',
            'clay wall tiles omr chennai',
            'terracotta cladding adyar',
            'salt resistant clay tiles chennai',
            'rooftop cooling tiles chennai',
            ...getRegionalEnterpriseKeywords('chennai'),
        ],
        other: getRegionalGeoMeta('chennai'),
        openGraph: {
            title: 'Terracotta Tiles Chennai | Salt-Resistant Clay Facade | UrbanClay',
            description:
                'Salt-resistant terracotta from ₹45/sqft. Weathering tiles, clay facade, flexible brick tiles. Delivery to Adyar, Anna Nagar, OMR, ECR, Besant Nagar.',
            url: 'https://claytile.in/chennai',
            siteName: 'UrbanClay',
            locale: 'en_IN',
            type: 'website',
            images: [{ url: 'https://claytile.in/og-image.png', width: 1200, height: 630, alt: 'UrbanClay Terracotta Tiles Chennai' }],
        },
        twitter: {
            card: 'summary_large_image',
            title: 'Terracotta Tiles Chennai | UrbanClay India',
            description: 'Salt-resistant terracotta from ₹45/sqft. Weathering tiles, clay facade. 2-3 day delivery.',
            images: ['https://claytile.in/og-image.png'],
        },
        alternates: { canonical: 'https://claytile.in/chennai' },
    };
}

// ─── Classic Look Data ────────────────────────────────────────────────────────

const CLASSIC_AREAS = [
    'Adyar', 'Anna Nagar', 'Besant Nagar', 'ECR', 'OMR', 'Velachery',
    'T Nagar', 'Mylapore', 'Alwarpet', 'Nungambakkam', 'Kilpauk', 'Egmore',
    'Perambur', 'Tambaram', 'Sholinganallur', 'Perungudi', 'Thoraipakkam',
    'Medavakkam', 'Chromepet', 'Ambattur', 'Avadi', 'Porur',
];

const CLASSIC_FAQS = [
    {
        q: 'What is the price of terracotta tiles in Chennai?',
        a: "UrbanClay's terracotta tile prices in Chennai start from ₹45/sqft for wirecut exposed bricks, ₹85/sqft for flexible brick tiles, ₹120/sqft for handmade brick tiles, and ₹350-₹900/sqft for large-format facade panels. Free sample delivery to Chennai within 48 hours. Call +91 80800 81951.",
    },
    {
        q: "Are your terracotta tiles salt-resistant for Chennai's coastal climate?",
        a: "Yes. Chennai's coastal salt air is a major challenge for building materials. UrbanClay's terracotta is kiln-fired at over 1100°C, making it vitrified and highly resistant to salt penetration, efflorescence, and coastal weathering. Our pressed and wirecut tiles are specifically suitable for ECR, Besant Nagar, and other coastal zones.",
    },
    {
        q: 'Do you supply weathering tiles for rooftops in Chennai?',
        a: "Yes, our terracotta weathering tiles and pressed floor pavers are ideal for Chennai's flat rooftop culture — they insulate against direct sun radiation, reducing rooftop surface temperature by up to 15°C. This directly reduces AC load. Available in natural red, chocolate, and buff tones.",
    },
    {
        q: 'Do you deliver to OMR, ECR, and Anna Nagar?',
        a: 'Yes, we deliver all products including wirecut bricks, flexible brick tiles, terracotta jali blocks, handmade bricks, and facade panels to OMR, ECR, Anna Nagar, Adyar, T Nagar, Velachery, and all Chennai areas within 2-3 working days from dispatch.',
    },
    {
        q: "Can terracotta tiles work in Chennai's monsoon-heavy weather?",
        a: "Absolutely. Our terracotta tiles are tested for water absorption, freeze-thaw cycles, and high-humidity environments. The key advantage: unlike cement tiles, terracotta is breathable — it absorbs minor humidity and releases it, preventing water trapping, damp patches, and moss growth in Chennai's monsoon season.",
    },
];

// ─── Modern Look Data ─────────────────────────────────────────────────────────

const MODERN_LOCAL_BUSINESS_SCHEMA = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': 'https://claytile.in/stone-series/chennai#business',
    name: 'UrbanClay Stone Series — Engineered Stone Cladding Chennai',
    description:
        'Cultured stone cladding, EarthCast brick tiles, flexible stone panels and engineered stone facade systems for Chennai architects, builders and developers.',
    url: 'https://claytile.in/stone-series/chennai',
    telephone: '+91-8080081951',
    email: 'info@urbanclay.in',
    address: {
        '@type': 'PostalAddress',
        streetAddress: 'OMR, Sholinganallur',
        addressLocality: 'Chennai',
        addressRegion: 'Tamil Nadu',
        postalCode: '600119',
        addressCountry: 'IN',
    },
    areaServed: [
        { '@type': 'City', name: 'Chennai', containedInPlace: { '@type': 'State', name: 'Tamil Nadu', containedInPlace: { '@type': 'Country', name: 'India' } } },
        { '@type': 'City', name: 'Kanchipuram' },
        { '@type': 'City', name: 'Chengalpattu' },
    ],
    hasMap: 'https://maps.google.com/?q=Sholinganallur,Chennai,Tamil+Nadu',
    openingHoursSpecification: {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        opens: '09:00',
        closes: '18:00',
    },
    sameAs: ['https://claytile.in/stone-series', 'https://claytile.in'],
    priceRange: '₹₹₹',
};

const MODERN_FAQ_SCHEMA = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
        {
            '@type': 'Question',
            name: 'What is the price of cultured stone cladding in Chennai?',
            acceptedAnswer: {
                '@type': 'Answer',
                text: 'Cultured stone cladding prices in Chennai start from ₹85/sqft for EarthCast Brick Tile, ₹95/sqft for Flexible Sheet Stone, and ₹120–₹180/sqft for Cultured Stone fieldstone panels. Rope Weave Cladding is ₹150–₹220/sqft. All prices include GST. Fast delivery across Chennai including Boat Club Road, Poes Garden, OMR, ECR, and Nungambakkam.',
            },
        },
        {
            '@type': 'Question',
            name: "Is cultured stone cladding suitable for Chennai's coastal heat and salt air?",
            acceptedAnswer: {
                '@type': 'Answer',
                text: "Yes. UrbanClay Stone Series panels are engineered for Chennai's demanding coastal climate — intense UV, sea salt, and high humidity. Water absorption is below 10% (Cultured Stone) and 8% (EarthCast), preventing salt ingress and spalling. Mineral oxide pigments resist UV degradation. Ideal for ECR beach houses and Besant Nagar villas.",
            },
        },
        {
            '@type': 'Question',
            name: 'Can engineered stone cladding withstand Chennai monsoon rains?',
            acceptedAnswer: {
                '@type': 'Answer',
                text: "Absolutely. Our panels are tested for high water exposure, humidity cycling, and tropical rain. The mesh-backed Flexible Sheet Stone and Cultured Stone panels maintain adhesion integrity even through Chennai's intense northeast monsoon. We provide project-specific waterproofing guidelines for coastal and waterfront installations.",
            },
        },
        {
            '@type': 'Question',
            name: 'Do you supply to Boat Club Road, OMR IT corridor, and ECR beach houses?',
            acceptedAnswer: {
                '@type': 'Answer',
                text: 'Yes! We deliver across all premium Chennai zones — Boat Club Road, Poes Garden, Nungambakkam, Alwarpet, Adyar, ECR, OMR, Sholinganallur, Thoraipakkam, and beyond. Same-week delivery on standard orders, with express options available for urgent project timelines.',
            },
        },
        {
            '@type': 'Question',
            name: 'How do I get a sample of cultured stone cladding in Chennai?',
            acceptedAnswer: {
                '@type': 'Answer',
                text: 'Sample boxes are delivered to any Chennai address within 2-3 days. Samples include Cultured Stone, EarthCast Brick Tile, Flexible Sheet, and Rope Weave — all curated for your project type. Free for registered architects, interior designers, and developers. Call +91 80800 81951 or fill the form above.',
            },
        },
    ],
};

const MODERN_SERVICE_SCHEMA = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Engineered Stone Cladding Supply — Chennai',
    provider: { '@id': 'https://claytile.in/stone-series/chennai#business' },
    areaServed: { '@type': 'City', name: 'Chennai' },
    serviceType: 'Engineered Stone & Cultured Stone Cladding Supply',
    description:
        'Supply of cultured stone panels, EarthCast brick tiles, flexible stone sheets, and rope weave cladding for residential, commercial, and hospitality projects across Chennai.',
    offers: {
        '@type': 'Offer',
        priceSpecification: { '@type': 'PriceSpecification', priceCurrency: 'INR', minPrice: 85, unitText: 'per sqft' },
    },
};

const MODERN_BREADCRUMB_SCHEMA = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'UrbanClay Stone Series', item: 'https://claytile.in/stone-series' },
        { '@type': 'ListItem', position: 2, name: 'Chennai', item: 'https://claytile.in/stone-series/chennai' },
    ],
};

const MODERN_PRODUCTS = [
    { name: 'Cultured Stone', href: '/stone-series/products', desc: 'Irregular fieldstone panels in warm beige, grey & amber. Iconic for Boat Club Road and Poes Garden villa facades, compound walls, and hotel lobbies.', from: '₹120' },
    { name: 'EarthCast Brick Tile', href: '/stone-series/products', desc: 'Engineered brick-look cladding for contemporary Chennai facades, OMR IT campus exteriors, and commercial feature walls.', from: '₹85' },
    { name: 'Flexible Sheet Stone', href: '/stone-series/products', desc: 'Ultra-thin mesh-backed panels for curved walls, columns, lift lobbies, and ECR beach villa facades. Salt-resistant and UV-stable.', from: '₹95' },
    { name: 'Rope Weave Cladding', href: '/stone-series/products', desc: 'Textured 3D cladding for luxury villa feature walls in Nungambakkam, Alwarpet, and boutique hospitality projects on ECR.', from: '₹150' },
    { name: 'Engineered Cobblestone', href: '/stone-series/products', desc: 'Paving-style stone panels for driveway entrances, compound pathways, and outdoor amenity areas in Adyar and Besant Nagar.', from: '₹110' },
    { name: 'Linear Stack Stone', href: '/stone-series/products', desc: 'Horizontal ledgestone panels for ultra-modern Chennai residences and OMR corporate campuses seeking a sleek architectural finish.', from: '₹130' },
];

const MODERN_AREAS = [
    'Boat Club Road', 'Poes Garden', 'Nungambakkam', 'Alwarpet', 'Adyar',
    'Besant Nagar', 'Mylapore', 'Anna Nagar', 'Velachery', 'OMR (Old Mahabalipuram Road)',
    'ECR (East Coast Road)', 'Sholinganallur', 'Perungudi', 'Thoraipakkam', 'Ambattur',
    'Avadi', 'Tambaram', 'Chromepet', 'Porur', 'Mogappair',
];

const MODERN_USE_CASES = [
    {
        icon: '🏖️',
        title: 'ECR Beach House Facades',
        desc: "ECR beach houses demand materials that handle salt breeze, monsoon rains, and intense coastal UV. Our Cultured Stone and Flexible Sheet panels are engineered for Chennai's east coast — zero spalling, zero fading over decades.",
    },
    {
        icon: '🏡',
        title: 'Boat Club & Poes Garden Villas',
        desc: "Chennai's most prestigious addresses — Boat Club Road and Poes Garden — are increasingly specifying cultured stone compound walls and villa facades. Our fieldstone panels deliver a European estate look with zero maintenance.",
    },
    {
        icon: '💻',
        title: 'OMR IT Corridor Campuses',
        desc: "The OMR stretch from Sholinganallur to Siruseri hosts hundreds of IT campuses. EarthCast Brick Tile and Linear Stack Stone facades create distinctive, low-maintenance corporate exteriors that photograph beautifully.",
    },
    {
        icon: '🌴',
        title: 'Nungambakkam Luxury Interiors',
        desc: "Nungambakkam and Alwarpet luxury apartments use Rope Weave and Flexible Sheet Stone for dramatic lobby feature walls, lift surrounds, and restaurant interiors — a fraction of natural stone cost with equal visual impact.",
    },
];

// ─── Classic Look Schemas ─────────────────────────────────────────────────────

function ClassicSchemas() {
    const localBusiness = {
        '@context': 'https://schema.org',
        '@type': 'LocalBusiness',
        '@id': 'https://claytile.in/chennai',
        name: 'UrbanClay Chennai — Terracotta Tiles & Clay Facade',
        image: 'https://claytile.in/og-image.png',
        url: 'https://claytile.in/chennai',
        telephone: '+91-8080081951',
        priceRange: '₹₹',
        address: {
            '@type': 'PostalAddress',
            addressLocality: 'Chennai',
            addressRegion: 'Tamil Nadu',
            addressCountry: 'IN',
        },
        geo: { '@type': 'GeoCoordinates', latitude: '13.0827', longitude: '80.2707' },
        openingHoursSpecification: [{
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
            opens: '09:00',
            closes: '19:00',
        }],
        areaServed: CLASSIC_AREAS.map(a => ({ '@type': 'Place', name: a })),
        parentOrganization: { '@id': 'https://claytile.in/#organization' },
    };

    const breadcrumb = {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://claytile.in' },
            { '@type': 'ListItem', position: 2, name: 'Chennai', item: 'https://claytile.in/chennai' },
        ],
    };

    const faq = {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: CLASSIC_FAQS.map(f => ({
            '@type': 'Question',
            name: f.q,
            acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
    };

    const service = {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: 'Terracotta Tiles & Salt-Resistant Clay Facade — Chennai',
        provider: { '@id': 'https://claytile.in/#organization' },
        areaServed: { '@type': 'City', name: 'Chennai', containedIn: { '@type': 'State', name: 'Tamil Nadu' } },
        serviceType: 'Architectural Clay Products & Coastal Building Materials',
        description: 'Salt-resistant terracotta tiles, weathering roof tiles, wirecut bricks, flexible brick tiles, and facade panels for Chennai coastal and urban architecture.',
        offers: {
            '@type': 'AggregateOffer',
            priceCurrency: 'INR',
            lowPrice: 45,
            highPrice: 900,
            offerCount: 50,
        },
    };

    return <JsonLd data={[localBusiness, breadcrumb, faq, service, generateEnterpriseClayFacadeGraph('chennai')]} />;
}

// ─── Page Component ───────────────────────────────────────────────────────────

export default async function ChennaiPage({
    searchParams,
}: {
    searchParams: Promise<{ range?: string }>;
}) {
    const { range: rawRange } = await searchParams;
    const range = await resolveRequestRange(rawRange);

    // ── MODERN LOOK (hybrid) ──────────────────────────────────────────────────
    if (range === 'hybrid') {
        return (
            <>
                <JsonLd data={MODERN_LOCAL_BUSINESS_SCHEMA} />
                <JsonLd data={MODERN_FAQ_SCHEMA} />
                <JsonLd data={MODERN_SERVICE_SCHEMA} />
                <JsonLd data={MODERN_BREADCRUMB_SCHEMA} />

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
                                    <span style={{ color: '#94A3B8' }}>Chennai</span>
                                </nav>

                                {/* Eyebrow */}
                                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border mb-8" style={{ borderColor: 'rgba(59,130,246,0.3)', backgroundColor: 'rgba(59,130,246,0.08)' }}>
                                    <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: '#6B8FA3' }} />
                                    <span className="text-[10px] font-bold tracking-[0.25em] uppercase" style={{ color: '#6B8FA3' }}>Chennai · Tamil Nadu</span>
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
                                        Chennai
                                    </span>
                                </h1>

                                {/* Sub */}
                                <p className="text-lg md:text-xl leading-relaxed max-w-2xl mb-12 font-light" style={{ color: '#94A3B8' }}>
                                    Cultured Stone panels, EarthCast brick tiles &amp; flexible stone sheets for Chennai&apos;s Boat Club villas, OMR IT corridor &amp; ECR coastal homes. Salt-spray rated. Delivery in 2–3 days.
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
                                        { n: '200+', l: 'Chennai projects' },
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
                                { stat: '200+', label: 'Chennai Projects' },
                                { stat: '2–3 Days', label: 'Chennai Delivery' },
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
                                <span className="text-[10px] font-bold tracking-[0.2em] text-blue-500 uppercase">Applications</span>
                                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mt-2">Built for Chennai&apos;s Projects</h2>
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
                                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2 mb-3">Delivered to Chennai</h2>
                                <p className="text-gray-500 max-w-xl mx-auto">Boat Club Road, OMR, ECR, Nungambakkam, Adyar — all covered. Express options available for urgent project timelines.</p>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {MODERN_PRODUCTS.map((product) => (
                                    <Link key={product.name} href={product.href}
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
                            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8 text-center">Serving All Chennai Areas</h2>
                            <div className="flex flex-wrap gap-3 justify-center">
                                {MODERN_AREAS.map((area) => (
                                    <span key={area} className="bg-white border border-blue-100 text-gray-700 px-4 py-2 rounded-full text-sm font-medium shadow-sm hover:border-blue-300 transition-colors">
                                        {area}
                                    </span>
                                ))}
                            </div>
                            <p className="text-center text-gray-400 text-sm mt-6">+ Kanchipuram, Vellore, Coimbatore. 2–3 day delivery across Tamil Nadu.</p>
                        </div>
                    </section>

                    {/* Lead Capture */}
                    <section className="py-16 px-4">
                        <div className="max-w-2xl mx-auto">
                            <LeadCapture
                                city="Chennai"
                                category="cultured-stone"
                                title="Get Chennai Price List + Free Sample"
                                subtitle="Delivery to your Chennai studio in 2-3 days. Free for architects, interior designers & developers."
                            />
                        </div>
                    </section>

                    {/* FAQ */}
                    <section className="py-20 px-4 bg-[#faf9f8]">
                        <div className="max-w-4xl mx-auto">
                            <h2 className="text-3xl font-bold text-gray-900 mb-10 text-center">Chennai FAQ — Stone Cladding</h2>
                            <div className="space-y-4">
                                {MODERN_FAQ_SCHEMA.mainEntity.map((item, i) => (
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
                            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-[#F5F0EB]">Start Your Chennai Project</h2>
                            <p className="text-[#C8C3BC] text-lg mb-8">Call or WhatsApp. Response within 1 hour. Samples to any Chennai address in 2-3 days.</p>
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

    // ── CLASSIC LOOK (default) ────────────────────────────────────────────────
    return (
        <div className="min-h-screen bg-[#FAF9F6]">
            <ClassicSchemas />
            <Header />

            {/* Announcement Bar */}
            <div className="bg-[var(--terracotta)] text-white text-center py-2.5 px-4 text-xs font-bold tracking-widest uppercase">
                🌊 Salt-Resistant Coastal Grade · Free Samples to Chennai in 48hrs · +91 80800 81951
            </div>

            <main className="pt-28 pb-20">

                {/* HERO */}
                <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-20 text-center">
                    <nav className="flex justify-center mb-8 text-xs text-gray-400 gap-2">
                        <Link href="/" className="hover:text-[var(--terracotta)] transition-colors">Home</Link>
                        <span>/</span>
                        <span className="text-[var(--terracotta)] font-semibold">Chennai</span>
                    </nav>

                    <span className="inline-block px-4 py-1 mb-6 border border-[var(--terracotta)] text-[var(--terracotta)] text-[10px] font-bold uppercase tracking-[0.25em] rounded-full bg-[var(--terracotta)]/5">
                        Serving Chennai &amp; Tamil Nadu
                    </span>

                    <h1 className="text-5xl md:text-7xl font-serif text-[#2A1E16] mb-6 leading-tight tracking-tight">
                        Terracotta Tiles &amp; Clay Facade<br />
                        in <i className="text-[var(--terracotta)]">Chennai</i>
                    </h1>

                    <p className="text-xl text-gray-500 max-w-3xl mx-auto font-light leading-relaxed mb-10">
                        Chennai&apos;s coastal climate demands materials that withstand salt air, monsoon rains, and intense heat. Our salt-resistant, kiln-fired terracotta tiles — wirecut bricks, weathering floor tiles, flexible brick cladding, and terracotta jali screens — are engineered for the Tamil Nadu coast. Delivered to Adyar, Anna Nagar, OMR, ECR, and all Chennai in 2-3 days.
                    </p>

                    <div className="flex flex-wrap justify-center gap-4 mb-16">
                        <Link href="/products" className="px-8 py-4 bg-[var(--terracotta)] text-white rounded-2xl font-bold uppercase tracking-widest text-sm hover:bg-[#a85638] transition-all shadow-lg hover:scale-105">
                            Browse All Products
                        </Link>
                        <Link href="/contact" className="px-8 py-4 border-2 border-[var(--terracotta)] text-[var(--terracotta)] rounded-2xl font-bold uppercase tracking-widest text-sm hover:bg-[var(--terracotta)]/5 transition-all">
                            Free Sample to Chennai
                        </Link>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
                        {[
                            { val: '2–3 Days', label: 'Chennai Delivery' },
                            { val: '22+', label: 'Areas Served' },
                            { val: 'Salt-Resistant', label: 'Coastal Grade' },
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
                    <LeadCapture city="Chennai" title="Get Prices for Your Chennai Project" />
                </section>

                {/* PRODUCTS */}
                <section className="bg-white py-24 border-y border-gray-100">
                    <div className="max-w-7xl mx-auto px-6">
                        <div className="text-center mb-16">
                            <span className="text-[10px] uppercase tracking-[0.4em] text-[var(--terracotta)] font-bold mb-3 block">Our Products</span>
                            <h2 className="text-4xl md:text-5xl font-serif text-[#2A1E16] mb-4">Most Ordered in Chennai</h2>
                            <p className="text-gray-400 max-w-2xl mx-auto font-light">Salt-resistant, kiln-fired at 1100°C+. Engineered for Chennai&apos;s coastal humidity, monsoons, and heat.</p>
                        </div>
                        <div className="grid md:grid-cols-3 gap-8">
                            {[
                                {
                                    title: 'Weathering Floor Tiles',
                                    slug: '/products',
                                    desc: "Chennai's rooftop staple. Dense terracotta weathering tiles insulate rooftop surfaces, reducing surface temp by 15°C. Prevents heat from penetrating into rooms below.",
                                    tag: 'Best for Rooftops',
                                    img: '/images/products/pressed-texture.jpg',
                                },
                                {
                                    title: 'Wirecut Exposed Bricks',
                                    slug: '/exposed-brick',
                                    desc: 'High-fired wirecut bricks for exposed brick facades in ECR and OMR homes. Zero efflorescence, salt-resistant. Modern exposed brick aesthetic for Chennai villas.',
                                    tag: 'Best for ECR & OMR',
                                    img: '/images/products/wirecut-texture.jpg',
                                },
                                {
                                    title: 'Flexible Brick Tiles',
                                    slug: '/flexible-brick-tiles',
                                    desc: 'Ultra-thin 3mm brick tiles for feature walls, columns, and interior walls. Lightweight — no structural load on existing walls. Interior and exterior use.',
                                    tag: 'Best for Interiors',
                                    img: '/images/products/pressed-texture.jpg',
                                },
                                {
                                    title: 'Terracotta Jali Screens',
                                    slug: '/terracotta-jali',
                                    desc: 'Clay jali blocks for natural ventilation and privacy. Essential for Chennai balconies — provide shade against west sun while allowing sea breeze flow.',
                                    tag: 'Best for Balconies',
                                    img: '/images/premium-terracotta-facade.webp',
                                },
                                {
                                    title: 'Handmade Brick Tiles',
                                    slug: '/handmade-brick-tiles',
                                    desc: 'Artisanal handmade clay bricks for Mylapore, Alwarpet, and Besant Nagar heritage homes. Warm tones, rustic textures — timeless Tamil Nadu aesthetic.',
                                    tag: 'Best for Heritage Homes',
                                    img: '/images/products/wirecut-texture.jpg',
                                },
                                {
                                    title: 'Large Format Facade Panels',
                                    slug: '/terracotta-panels',
                                    desc: 'Ventilated terracotta facade systems for OMR commercial buildings. A1 fire rated, salt-resistant. Reduces facade heat absorption for coastal Chennai towers.',
                                    tag: 'Best for Commercial',
                                    img: '/images/products/pressed-texture.jpg',
                                },
                            ].map((p, i) => (
                                <Link key={i} href={p.slug} className="group bg-[#FAF9F6] rounded-3xl overflow-hidden border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-500">
                                    <div className="h-52 overflow-hidden relative">
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent z-10" />
                                        <img src={p.img} alt={`${p.title} Chennai`} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                                        <span className="absolute bottom-4 left-4 z-20 text-[9px] font-bold uppercase tracking-widest text-white/80">{p.tag}</span>
                                    </div>
                                    <div className="p-6">
                                        <h3 className="font-serif text-xl text-[#2A1E16] mb-2 group-hover:text-[var(--terracotta)] transition-colors">{p.title}</h3>
                                        <p className="text-sm text-gray-500 leading-relaxed font-light mb-4">{p.desc}</p>
                                        <span className="text-[10px] font-bold uppercase tracking-widest text-[var(--terracotta)]">View Specifications →</span>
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
                                <span className="text-[10px] uppercase tracking-[0.4em] text-[var(--terracotta)] font-bold mb-4 block">Coastal Engineering</span>
                                <h2 className="text-4xl md:text-5xl font-serif mb-8 leading-tight">
                                    Why Terracotta is the Right<br />Choice for <i className="text-[var(--terracotta)]">Chennai</i>
                                </h2>
                                <p className="text-[#C8C3BC] font-light leading-relaxed mb-6">
                                    Chennai presents one of India&apos;s toughest material challenges: intense coastal humidity, salt-laden sea air, monsoon rains, and summer temperatures exceeding 42°C. Most building materials fail prematurely — cement tiles efflorescence, metal cladding corrodes, synthetic panels fade.
                                </p>
                                <p className="text-[#C8C3BC] font-light leading-relaxed mb-6">
                                    UrbanClay&apos;s kiln-fired terracotta — fired at over 1100°C — is chemically inert. The firing process vitrifies the clay surface, closing micro-pores and making our tiles <strong className="text-white">salt-impermeable</strong>, moisture-resistant, and immune to the coastal weathering that destroys lesser materials. Buildings clad in our terracotta in Besant Nagar, ECR, and Marina Beach zones look as good in 50 years as on day one.
                                </p>
                                <p className="text-[#C8C3BC] font-light leading-relaxed">
                                    For Chennai&apos;s flat rooftops: our <strong className="text-white">terracotta weathering tiles</strong> reduce rooftop surface temperature by up to 15°C, dramatically cutting the heat load transmitted to rooms below — a major AC cost reduction. This is why they&apos;re standard on 70% of new construction in Besant Nagar, Adyar, and T Nagar.
                                </p>
                            </div>
                            <div className="grid grid-cols-2 gap-6">
                                {[
                                    { label: 'Rooftop Cooling', val: '15°C', note: 'Surface temp reduction' },
                                    { label: 'Salt Resistance', val: '100+Yrs', note: 'Vitrified surface' },
                                    { label: 'Fire Rating', val: 'A1', note: 'Non-combustible' },
                                    { label: 'Water Absorption', val: '<3%', note: 'Dense terracotta' },
                                    { label: 'Moss Resistance', val: 'High', note: 'Anti-fungal properties' },
                                    { label: 'Sample Delivery', val: '48 hrs', note: 'Free to Chennai' },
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

                {/* FAQ */}
                <section className="py-24 max-w-5xl mx-auto px-6">
                    <div className="text-center mb-16">
                        <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-gray-400 mb-2 block">Direct Answers</span>
                        <h2 className="text-4xl font-serif text-[#2A1E16]">Frequently Asked Questions — Chennai</h2>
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
                        <h3 className="text-sm font-bold uppercase tracking-widest text-[#2A1E16]/40 mb-10">We Deliver Terracotta Tiles to All Areas in Chennai</h3>
                        <div className="flex flex-wrap justify-center gap-3">
                            {CLASSIC_AREAS.map(a => (
                                <span key={a} className="text-xs font-medium text-gray-600 bg-white px-5 py-3 rounded-2xl border border-gray-100 shadow-sm hover:text-[var(--terracotta)] hover:border-[var(--terracotta)]/30 transition-colors cursor-default">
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
                        <Link href="/tamil-nadu" className="text-sm font-serif text-[#2A1E16] hover:text-[var(--terracotta)] transition-colors underline decoration-[var(--terracotta)]/20 underline-offset-8">Tamil Nadu State</Link>
                        <Link href="/karnataka" className="text-sm font-serif text-[#2A1E16] hover:text-[var(--terracotta)] transition-colors underline decoration-[var(--terracotta)]/20 underline-offset-8">Karnataka</Link>
                        <Link href="/bengaluru" className="text-sm font-serif text-[#2A1E16] hover:text-[var(--terracotta)] transition-colors underline decoration-[var(--terracotta)]/20 underline-offset-8">Bangalore</Link>
                        <Link href="/andhra-pradesh" className="text-sm font-serif text-[#2A1E16] hover:text-[var(--terracotta)] transition-colors underline decoration-[var(--terracotta)]/20 underline-offset-8">Andhra Pradesh</Link>
                    </div>
                </section>

                {/* FINAL CTA */}
                <section className="bg-[#2A1E16] text-white py-32 relative overflow-hidden">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[var(--terracotta)]/5 rounded-full blur-[120px]" />
                    <div className="max-w-4xl mx-auto text-center px-4 relative z-10">
                        <h2 className="text-4xl md:text-6xl font-serif mb-8 leading-tight">
                            Elevate your <i className="text-[var(--terracotta)]">Chennai</i> project with salt-resistant clay.
                        </h2>
                        <p className="text-xl mb-12 text-[#B8B3AD] font-light max-w-2xl mx-auto">
                            Trusted by leading architects across Besant Nagar, Adyar, ECR and OMR. Physical sample box delivered to Chennai in 48 hours.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-6 justify-center">
                            <Link href="/contact" className="px-12 py-6 bg-[var(--terracotta)] text-white rounded-2xl font-bold uppercase tracking-widest hover:bg-[#a85638] transition-all shadow-2xl hover:scale-105 active:scale-95">
                                Request Sample Box
                            </Link>
                            <Link href="/products" className="px-12 py-6 border border-white/20 text-white rounded-2xl font-bold uppercase tracking-widest hover:bg-white/5 transition-all">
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
