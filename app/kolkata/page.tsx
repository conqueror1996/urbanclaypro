import { Metadata } from 'next';
import { resolveRequestRange } from '@/lib/range-resolver';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import JsonLd from '@/components/JsonLd';
import LeadCapture from '@/components/LeadCapture';

export const revalidate = 86400;

// ─── CLASSIC metadata (default) ──────────────────────────────────────────────
const classicMetadata: Metadata = {
    title: 'Terracotta Facade & Brick Tiles in Kolkata | UrbanClay',
    description: "Kolkata's #1 terracotta & clay tile supplier. Vitrified clay tiles, flexible brick tiles, heritage restoration cladding, terracotta jali from ₹45/sqft. Humidity-resistant for Bengal's 90%+ monsoon climate. Same-day dispatch.",
    keywords: [
        'terracotta tiles kolkata',
        'clay brick tiles kolkata',
        'flexible brick tiles kolkata',
        'exposed brick cladding kolkata',
        'heritage restoration kolkata',
        'colonial bungalow cladding kolkata',
        'terracotta facade kolkata price',
        'alipore terracotta tiles',
        'brick cladding kolkata',
        'handmade brick tiles kolkata',
        'terracotta jali kolkata',
        'clay wall tiles kolkata',
        'wirecut bricks kolkata',
        'salt lake city tiles kolkata',
        'rajarhat new town cladding',
        'kolkata terracotta manufacturer',
        'facade tiles kolkata architect',
        'humidity resistant tiles bengal',
        'rabindranath tagore era restoration tiles',
        'clay tiles howrah',
    ],
    openGraph: {
        title: 'Terracotta Tiles Kolkata | Heritage Clay Supplier | UrbanClay',
        description: "Kolkata's #1 terracotta supplier. Humidity-resistant clay tiles for Bengal's monsoon climate. Heritage bungalow restoration, exposed brick, flexible tiles from ₹45/sqft.",
        url: 'https://claytile.in/kolkata',
        siteName: 'UrbanClay',
        locale: 'en_IN',
        type: 'website',
        images: [{ url: 'https://claytile.in/og-image.png', width: 1200, height: 630, alt: 'UrbanClay — Terracotta Tiles Supplier in Kolkata' }],
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Terracotta Tiles Kolkata | UrbanClay India',
        description: "Kolkata's #1 terracotta supplier. Heritage clay tiles for 90%+ monsoon humidity. From ₹45/sqft.",
        images: ['https://claytile.in/og-image.png'],
    },
    alternates: { canonical: 'https://claytile.in/kolkata' },
};

// ─── MODERN metadata (range=hybrid) ──────────────────────────────────────────
const modernMetadata: Metadata = {
    title: 'Cultured Stone Cladding Kolkata | Engineered Stone Panels | UrbanClay Stone Series',
    description: "Kolkata's premium engineered stone & cultured stone cladding supplier. EarthCast brick tile, flexible stone panels, Rope Weave for New Town Rajarhat IT campuses & Alipore luxury apartments. From ₹85/sqft. 3–5 day delivery.",
    keywords: [
        'cultured stone cladding kolkata',
        'engineered stone panels kolkata',
        'stone cladding kolkata price per sqft',
        'modern cladding kolkata',
        'boundary wall stone cladding kolkata',
        'stone facade villa kolkata',
        'EarthCast brick tile kolkata',
        'manufactured stone kolkata',
        'new town rajarhat cladding',
        'salt lake sector v stone panels',
        'alipore luxury cladding',
        'flexible stone sheet kolkata',
        'it campus cladding kolkata',
        'cultured stone west bengal',
        'stone veneer panels kolkata',
        'modern exterior cladding kolkata architect',
    ],
    openGraph: {
        title: 'Cultured Stone Cladding Kolkata | UrbanClay Stone Series',
        description: "Kolkata's #1 cultured stone & engineered stone cladding supplier for New Town, Salt Lake & Alipore. From ₹85/sqft. 3–5 day delivery.",
        url: 'https://claytile.in/stone-series/kolkata',
        siteName: 'UrbanClay Stone Series',
        locale: 'en_IN',
        type: 'website',
        images: [{ url: 'https://claytile.in/og-image-modern.png', width: 1200, height: 630, alt: 'UrbanClay Stone Series — Stone Cladding Kolkata' }],
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Cultured Stone Cladding Kolkata | UrbanClay',
        description: "Kolkata's cultured stone & engineered stone cladding supplier. From ₹85/sqft. 3–5 day delivery.",
        images: ['https://claytile.in/og-image-modern.png'],
    },
    alternates: { canonical: 'https://claytile.in/stone-series/kolkata' },
};

export async function generateMetadata({
    searchParams,
}: {
    searchParams: Promise<{ range?: string }>;
}): Promise<Metadata> {
    const { range: rawRange } = await searchParams;
    const range = await resolveRequestRange(rawRange);
    return range === 'hybrid' ? modernMetadata : classicMetadata;
}

// ─── CLASSIC SCHEMAS ──────────────────────────────────────────────────────────
const classicLocalBusiness = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': 'https://claytile.in/kolkata#business',
    name: 'UrbanClay — Terracotta Tiles Kolkata',
    description: 'Premium humidity-resistant terracotta tiles, exposed brick, flexible clay tiles, heritage bungalow cladding, and terracotta facade panels for Kolkata and West Bengal.',
    url: 'https://claytile.in/kolkata',
    telephone: '+91-8080081951',
    email: 'info@urbanclay.in',
    areaServed: [
        { '@type': 'City', name: 'Kolkata', containedInPlace: { '@type': 'State', name: 'West Bengal', containedInPlace: { '@type': 'Country', name: 'India' } } },
        { '@type': 'AdministrativeArea', name: 'West Bengal' },
    ],
    hasMap: 'https://maps.google.com/?q=Kolkata,West+Bengal',
    openingHoursSpecification: { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], opens: '09:00', closes: '18:00' },
    sameAs: ['https://claytile.in/stone-series', 'https://claytile.in'],
    priceRange: '₹₹',
};

const classicFaq = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
        { '@type': 'Question', name: "Are terracotta tiles suitable for Kolkata's 90%+ monsoon humidity?", acceptedAnswer: { '@type': 'Answer', text: "Absolutely. UrbanClay terracotta tiles are vitrified at 1100°C, making them dense, low-absorption, and engineered for Bengal's extreme monsoon humidity. Unlike regular clay, our kiln-fired bricks have water absorption below 6%, preventing salt efflorescence and mold ingress. This is why terracotta has clad Kolkata's heritage bungalows for over 150 years — and continues to be the most climate-appropriate building material for West Bengal." } },
        { '@type': 'Question', name: "What is the price of terracotta tiles in Kolkata?", acceptedAnswer: { '@type': 'Answer', text: "Terracotta tiles in Kolkata start from ₹45/sqft for wirecut exposed bricks. Flexible brick tiles range ₹85–₹150/sqft, handmade clay tiles ₹120–₹220/sqft, and terracotta facade panels ₹350–₹800/sqft. All prices include GST. Delivery across Kolkata in 2–3 days; surrounding West Bengal districts in 3–5 days." } },
        { '@type': 'Question', name: "Can terracotta tiles be used for Alipore and Ballygunge heritage bungalow restoration?", acceptedAnswer: { '@type': 'Answer', text: "Yes — this is one of our most common Kolkata use cases. Colonial-era bungalows in Alipore, Bhowanipore, and Park Street often used handmade brick cladding and terracotta jaali screens. We provide heritage-matched wirecut and handmade brick tiles that replicate Rabindranath Tagore-era aesthetics while meeting modern durability standards. We can supply samples matched to existing heritage brickwork on request." } },
        { '@type': 'Question', name: "Do you deliver terracotta tiles to Salt Lake City, New Town, and Howrah?", acceptedAnswer: { '@type': 'Answer', text: "Yes! We serve all Kolkata districts including Salt Lake Sector V, New Town Rajarhat, Action Area, Howrah, Barrackpore, Barasat, Garia, and Jadavpur. Standard Kolkata metro delivery is 2–3 business days. Outer areas like Barasat, Barrackpore, and Khardah receive delivery in 3–4 days. Contact us for freight rates to districts beyond Kolkata." } },
        { '@type': 'Question', name: "Which terracotta products are most popular in Kolkata?", acceptedAnswer: { '@type': 'Answer', text: "In Kolkata, the most popular products are: (1) Wirecut Exposed Brick for bungalow feature walls and boundary walls in Ballygunge and Dhakuria, (2) Handmade Clay Tiles for heritage restoration in Alipore and Bhowanipore, (3) Terracotta Jali screens for natural ventilation — essential in Kolkata's humid climate, (4) Flexible Brick Tiles for contemporary residences in New Town Rajarhat and Salt Lake Sector V." } },
        { '@type': 'Question', name: "Can I get a sample of terracotta tiles delivered to Kolkata?", acceptedAnswer: { '@type': 'Answer', text: "Yes. We dispatch curated sample boxes of 6–8 products to any Kolkata address within 2–3 business days. Free for registered architects, interior designers, and conservation professionals. Standard customers can request samples at a small handling charge, fully refundable on first order." } },
    ],
};

const classicService = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Terracotta Tile Supply — Kolkata',
    provider: { '@id': 'https://claytile.in/kolkata#business' },
    areaServed: { '@type': 'City', name: 'Kolkata' },
    serviceType: 'Architectural Clay & Terracotta Products Supply',
    description: 'Supply of humidity-resistant terracotta tiles, exposed wirecut bricks, flexible brick tiles, terracotta jali and heritage facade panels for residential, heritage restoration, and commercial projects across Kolkata and West Bengal.',
    offers: {
        '@type': 'Offer',
        priceSpecification: { '@type': 'PriceSpecification', priceCurrency: 'INR', minPrice: 45, unitText: 'per sqft' },
    },
};

const classicBreadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://claytile.in' },
        { '@type': 'ListItem', position: 2, name: 'West Bengal', item: 'https://claytile.in/west-bengal' },
        { '@type': 'ListItem', position: 3, name: 'Kolkata', item: 'https://claytile.in/kolkata' },
    ],
};

// ─── MODERN SCHEMAS ───────────────────────────────────────────────────────────
const modernLocalBusiness = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': 'https://claytile.in/stone-series/kolkata#business',
    name: 'UrbanClay Stone Series — Engineered Stone Cladding Kolkata',
    description: 'Cultured stone cladding, EarthCast brick tiles, flexible stone panels and engineered stone facade systems for Kolkata architects, builders, and IT campus developers in New Town Rajarhat and Salt Lake Sector V.',
    url: 'https://claytile.in/stone-series/kolkata',
    telephone: '+91-8080081951',
    email: 'info@urbanclay.in',
    areaServed: [
        { '@type': 'City', name: 'Kolkata', containedInPlace: { '@type': 'State', name: 'West Bengal', containedInPlace: { '@type': 'Country', name: 'India' } } },
        { '@type': 'AdministrativeArea', name: 'New Town Rajarhat' },
        { '@type': 'AdministrativeArea', name: 'Salt Lake City' },
    ],
    hasMap: 'https://maps.google.com/?q=Kolkata,West+Bengal',
    openingHoursSpecification: { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], opens: '09:00', closes: '18:00' },
    sameAs: ['https://claytile.in/stone-series', 'https://claytile.in'],
    priceRange: '₹₹₹',
};

const modernFaq = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
        { '@type': 'Question', name: 'How long does delivery take from Mumbai to Kolkata for stone cladding?', acceptedAnswer: { '@type': 'Answer', text: 'Delivery from our Mumbai facility to Kolkata typically takes 3–5 business days via surface freight (LTL/FTL) for large project orders, or 2–3 days via air cargo for urgent sample deliveries. We coordinate directly with freight partners experienced in Kolkata and West Bengal logistics. All consignments are insured and tracked. Contact us for exact freight rates based on order volume.' } },
        { '@type': 'Question', name: 'Is engineered stone cladding humidity-resistant for Kolkata monsoons?', acceptedAnswer: { '@type': 'Answer', text: "Yes — UrbanClay Stone Series panels are specifically engineered for high-humidity climates. Our cultured stone has water absorption below 10% and EarthCast Brick Tile below 8%, preventing moisture ingress, salt spalling, and mold growth in Kolkata's 90%+ monsoon humidity. Mineral oxide pigments are UV-stable, resisting colour fade even in Bengal's intense post-monsoon sun. The products are tested for 50+ cycles." } },
        { '@type': 'Question', name: 'Can engineered stone be used for New Town Rajarhat IT campus cladding?', acceptedAnswer: { '@type': 'Answer', text: "Absolutely. EarthCast Brick Tile and Linear Stack Stone panels are ideal for New Town Rajarhat's IT campuses and commercial towers. These panels are lightweight (3–6 kg/sqft), dramatically reducing structural load compared to natural stone. They are available in large-format options for fast installation, and we provide project-specific CAD details, installation method statements, and specification sheets for Kolkata architects and PMCs. Contact us for a complimentary project consultation." } },
        { '@type': 'Question', name: 'Can I receive a sample of cultured stone at my Kolkata architect office?', acceptedAnswer: { '@type': 'Answer', text: "Yes. We dispatch curated sample boxes via courier to any Kolkata address. Samples include Cultured Stone, EarthCast Brick Tile, Flexible Sheet, and Rope Weave panels — typically delivered within 3–4 business days. Free for registered architects, interior designers, and developers working on West Bengal projects. Standard clients pay a small handling charge refundable on order." } },
        { '@type': 'Question', name: 'What is the price of cultured stone cladding for West Bengal projects?', acceptedAnswer: { '@type': 'Answer', text: "Cultured stone cladding for Kolkata and West Bengal projects is priced at: EarthCast Brick Tile ₹85–₹130/sqft, Flexible Stone Sheet ₹95–₹140/sqft, Cultured Stone fieldstone panels ₹110–₹160/sqft, Rope Weave Cladding ₹140–₹180/sqft. Freight from Mumbai to Kolkata is additional and varies by order size — bulk orders above 500 sqft receive preferential freight rates. All prices include GST." } },
    ],
};

const modernService = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Engineered Stone Cladding Supply — Kolkata',
    provider: { '@id': 'https://claytile.in/stone-series/kolkata#business' },
    areaServed: { '@type': 'City', name: 'Kolkata' },
    serviceType: 'Engineered Stone & Cultured Stone Cladding Supply',
    description: 'Supply of cultured stone panels, EarthCast brick tiles, flexible stone sheets, and rope weave cladding for residential, IT campus, luxury apartment, and hospitality projects across Kolkata and West Bengal.',
    offers: {
        '@type': 'Offer',
        priceSpecification: { '@type': 'PriceSpecification', priceCurrency: 'INR', minPrice: 85, unitText: 'per sqft' },
    },
};

const modernBreadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'UrbanClay Stone Series', item: 'https://claytile.in/stone-series' },
        { '@type': 'ListItem', position: 2, name: 'Kolkata', item: 'https://claytile.in/stone-series/kolkata' },
    ],
};

// ─── DATA ─────────────────────────────────────────────────────────────────────
const KOLKATA_AREAS = [
    'Alipore', 'Ballygunge', 'Park Street', 'New Alipore', 'Bhowanipore',
    'Tollygunge', 'Jadavpur', 'Salt Lake City', 'New Town Rajarhat', 'Action Area',
    'Sector V IT Hub', 'Howrah', 'Dumdum', 'Garia', 'Barasat',
    'Barrackpore', 'Khardah', 'Ultadanga', 'Kasba', 'Dhakuria',
];

const CLASSIC_PRODUCTS = [
    { name: 'Wirecut Exposed Brick', href: '/products/exposed-bricks/elevation-bricks', desc: 'Dense, humidity-resistant kiln-fired bricks — ideal for Kolkata bungalow elevations and compound walls.', from: '₹45' },
    { name: 'Handmade Clay Tiles', href: '/products/brick-wall-tiles/handmade-series-single-tone', desc: 'Artisanal tiles matching Rabindranath Tagore-era Alipore and Bhowanipore bungalow aesthetics.', from: '₹120' },
    { name: 'Flexible Brick Tiles', href: '/products/brick-wall-tiles/handmade-series-single-tone', desc: 'Ultra-thin clay tiles for feature walls in New Town Rajarhat residences and IT lobbies.', from: '₹85' },
    { name: 'Terracotta Jali', href: '/products/cement-jaali/concrete-breeze-block', desc: 'Breathable screens for natural ventilation — critical in Kolkata\'s 90%+ monsoon humidity.', from: '₹120' },
    { name: 'Facade Panels', href: '/products?category=terracotta-panels', desc: 'Terracotta cladding panels for colonial restoration and contemporary projects in Salt Lake City.', from: '₹350' },
    { name: 'Clay Brick Tiles', href: '/products/brick-wall-tiles/handmade-series-single-tone', desc: 'Vitrified low-absorption clay tiles — the most humidity-resistant cladding for Bengal\'s climate.', from: '₹65' },
];

const MODERN_PRODUCTS = [
    { name: 'Cultured Stone', href: '/stone-series/products', desc: 'Irregular fieldstone panels in warm beige, grey & amber — ideal for Alipore luxury villa boundary walls and hotel lobbies.', from: '₹110' },
    { name: 'EarthCast Brick Tile', href: '/stone-series/products', desc: 'Engineered brick-look cladding for New Town Rajarhat IT campuses and commercial exteriors.', from: '₹85' },
    { name: 'Flexible Sheet Stone', href: '/stone-series/products', desc: 'Mesh-backed ultra-thin panels for curved facades, lift lobbies, and high-rise podiums in Salt Lake Sector V.', from: '₹95' },
    { name: 'Rope Weave Cladding', href: '/stone-series/products', desc: 'Textured 3D cladding for luxury residential feature walls and boutique hospitality projects in Kolkata.', from: '₹140' },
    { name: 'Linear Stack Stone', href: '/stone-series/products', desc: 'Horizontal ledgestone panels for contemporary offices and corporate campuses in Action Area, New Town.', from: '₹130' },
    { name: 'Engineered Cobblestone', href: '/stone-series/products', desc: 'Paving-style stone panels for driveway entrances and outdoor amenity areas in premium Kolkata residences.', from: '₹110' },
];

const CLASSIC_USE_CASES = [
    { icon: '🏛️', title: 'Heritage Bungalow Restoration', desc: 'Alipore, Bhowanipore, and Park Street colonial-era bungalows require handmade clay tiles that match century-old brickwork. Our heritage-matched wirecut and handmade series are specified by Kolkata conservation architects.' },
    { icon: '🌧️', title: 'Monsoon-Proof Exterior Cladding', desc: "Kolkata's 90%+ monsoon humidity demands dense, low-absorption clay tiles. Our vitrified terracotta has below 6% water absorption — preventing salt efflorescence, mold, and spalling on exterior walls." },
    { icon: '🏘️', title: 'Residential Bungalow Facades', desc: 'Ballygunge, Dhakuria, and New Alipore bungalow owners increasingly specify exposed wirecut bricks and flexible clay tiles for contemporary facades that honour Kolkata\'s architectural heritage.' },
    { icon: '💻', title: 'IT Campus Interiors — New Town', desc: 'Flexible brick tiles create distinctive feature walls in Sector V and New Town Rajarhat IT campuses — adding warmth to otherwise sterile corporate interiors at an affordable price point.' },
];

const MODERN_USE_CASES = [
    { icon: '🏢', title: 'IT Campus Exterior Facades — New Town Rajarhat', desc: 'EarthCast Brick Tile and Linear Stack Stone panels are the go-to choice for Kolkata\'s booming New Town IT campuses — lightweight, low-maintenance, and architecturally distinctive.' },
    { icon: '🏡', title: 'Luxury Villa Boundary Walls — Alipore', desc: 'Cultured Stone fieldstone cladding on compound walls is Alipore\'s fastest-growing premium trend. Instantly transforms luxury residences with a European estate aesthetic.' },
    { icon: '🏨', title: 'Hotel & Hospitality Lobbies', desc: 'From Kolkata\'s boutique hotels to business properties in New Town — engineered stone creates dramatic reception areas, bar feature walls, and pool surrounds at a fraction of natural stone cost.' },
    { icon: '🏗️', title: 'Premium Apartment Podiums — Salt Lake', desc: 'Salt Lake City\'s premium residential towers specify flexible stone sheets for podium facades, entrance lobbies, and rooftop amenity areas — dramatically lighter than natural stone with no structural penalty.' },
];

// ─── PAGE ─────────────────────────────────────────────────────────────────────
export default async function KolkataPage({
    searchParams,
}: {
    searchParams: Promise<{ range?: string }>;
}) {
    const { range: rawRange } = await searchParams;
    const range = await resolveRequestRange(rawRange);
    const isHybrid = range === 'hybrid';

    if (isHybrid) {
        // ═══ MODERN LOOK ═══
        return (
            <>
                <JsonLd data={modernLocalBusiness} />
                <JsonLd data={modernFaq} />
                <JsonLd data={modernService} />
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
                                    <span style={{ color: '#94A3B8' }}>Kolkata</span>
                                </nav>

                                {/* Eyebrow */}
                                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border mb-8" style={{ borderColor: 'rgba(59,130,246,0.3)', backgroundColor: 'rgba(59,130,246,0.08)' }}>
                                    <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: '#6B8FA3' }} />
                                    <span className="text-[10px] font-bold tracking-[0.25em] uppercase" style={{ color: '#6B8FA3' }}>Kolkata · West Bengal</span>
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
                                        Kolkata
                                    </span>
                                </h1>

                                {/* Sub */}
                                <p className="text-lg md:text-xl leading-relaxed max-w-2xl mb-12 font-light" style={{ color: '#94A3B8' }}>
                                    Cultured Stone panels, EarthCast brick tiles &amp; flexible stone sheets for Kolkata&apos;s Alipore heritage villas, Salt Lake IT hub &amp; New Town Rajarhat luxury residential. Delivery in 3–4 days.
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
                                        { n: '100+', l: 'Bengal projects' },
                                        { n: '3–4 days', l: 'Delivery from Mumbai' },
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
                                { stat: '100+', label: 'Bengal Projects', note: 'Delivered across West Bengal' },
                                { stat: '3–4 Days', label: 'Kolkata Delivery', note: 'Surface + air cargo options' },
                                { stat: '₹85/sqft', label: 'Starting Price', note: 'EarthCast Brick Tile' },
                                { stat: '<10%', label: 'Water Absorption', note: 'Engineered for Bengal monsoons' },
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
                                <span className="text-[10px] font-bold tracking-[0.2em] text-blue-500 uppercase">Applications</span>
                                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mt-2">Built for Kolkata&apos;s Projects</h2>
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
                                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2 mb-3">Delivered to Kolkata in 3–5 Days</h2>
                                <p className="text-gray-500 max-w-xl mx-auto">New Town Rajarhat, Salt Lake City, Alipore, Howrah — all covered. Bulk orders above 500 sqft receive preferential freight rates.</p>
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

                    {/* Pricing strip */}
                    <section className="py-12 px-4 bg-blue-50 border-y border-blue-100">
                        <div className="max-w-6xl mx-auto">
                            <h2 className="text-xl font-bold text-gray-900 mb-6 text-center">Kolkata Price Reference — Engineered Stone Cladding</h2>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                {[
                                    { product: 'EarthCast Brick Tile', price: '₹85–₹130/sqft' },
                                    { product: 'Flexible Stone Sheet', price: '₹95–₹140/sqft' },
                                    { product: 'Cultured Stone', price: '₹110–₹160/sqft' },
                                    { product: 'Rope Weave Panel', price: '₹140–₹180/sqft' },
                                ].map((item) => (
                                    <div key={item.product} className="bg-white rounded-xl p-4 border border-blue-100 text-center shadow-sm">
                                        <div className="font-bold text-blue-600 text-lg mb-1">{item.price}</div>
                                        <div className="text-gray-600 text-sm">{item.product}</div>
                                    </div>
                                ))}
                            </div>
                            <p className="text-center text-gray-400 text-xs mt-4">Prices include GST. Freight Mumbai → Kolkata additional. Bulk discounts available above 500 sqft.</p>
                        </div>
                    </section>

                    {/* Areas */}
                    <section className="py-16 px-4 bg-[#faf9f8] border-y border-gray-100">
                        <div className="max-w-6xl mx-auto">
                            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8 text-center">Serving All Kolkata Areas &amp; West Bengal</h2>
                            <div className="flex flex-wrap gap-3 justify-center">
                                {KOLKATA_AREAS.map((area) => (
                                    <span key={area} className="bg-white border border-blue-100 text-gray-700 px-4 py-2 rounded-full text-sm font-medium shadow-sm hover:border-blue-300 transition-colors">
                                        {area}
                                    </span>
                                ))}
                            </div>
                            <p className="text-center text-gray-400 text-sm mt-6">+ Siliguri, Durgapur, Asansol, Bhubaneswar. 5–7 day delivery to outer West Bengal &amp; Odisha.</p>
                        </div>
                    </section>

                    {/* Lead Capture */}
                    <section className="py-16 px-4">
                        <div className="max-w-2xl mx-auto">
                            <LeadCapture
                                city="Kolkata"
                                category="cultured-stone"
                                title="Get Kolkata Price List + Free Sample"
                                subtitle="Sample box delivered to your Kolkata studio in 3–4 days. Free for architects, interior designers & developers."
                            />
                        </div>
                    </section>

                    {/* FAQ */}
                    <section className="py-20 px-4 bg-[#faf9f8]">
                        <div className="max-w-4xl mx-auto">
                            <h2 className="text-3xl font-bold text-gray-900 mb-10 text-center">Kolkata FAQ — Stone Cladding</h2>
                            <div className="space-y-4">
                                {modernFaq.mainEntity.map((item, i) => (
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
                            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-[#F5F0EB]">Start Your Kolkata Project</h2>
                            <p className="text-[#C8C3BC] text-lg mb-8">Call or WhatsApp. Response within 1 hour. Samples dispatched same day — delivered to Kolkata in 3–4 days.</p>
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

    // ═══ CLASSIC LOOK (default) ═══
    return (
        <>
            <JsonLd data={classicLocalBusiness} />
            <JsonLd data={classicFaq} />
            <JsonLd data={classicService} />
            <JsonLd data={classicBreadcrumb} />

            <Header />

            <main className="min-h-screen bg-white">
                {/* Hero */}
                <section style={{ backgroundColor: '#1a1512' }} className="dark-hero py-20 px-4">
                    <div className="max-w-6xl mx-auto">
                        <nav className="text-sm text-orange-200 mb-6 flex gap-2 items-center flex-wrap">
                            <Link href="/" className="hover:text-white transition-colors">Home</Link>
                            <span>›</span>
                            <Link href="/west-bengal" className="hover:text-white transition-colors">West Bengal</Link>
                            <span>›</span>
                            <span className="text-white font-medium">Kolkata</span>
                        </nav>
                        <div className="flex items-start gap-4 mb-6">
                            <span className="text-5xl">🏛️</span>
                            <div>
                                <h1 className="text-4xl md:text-6xl font-bold leading-tight text-[#F5F0EB]">
                                    Terracotta Tiles<br />
                                    <span className="text-orange-300">Kolkata</span>
                                </h1>
                                <p className="text-orange-200 text-lg mt-2 font-medium">Heritage Clay &amp; Humidity-Resistant Tiles for Bengal&apos;s Climate</p>
                            </div>
                        </div>
                        <p className="text-xl text-[#C8C3BC] max-w-3xl leading-relaxed mb-8">
                            Kolkata&apos;s 90%+ monsoon humidity demands building materials that endure — terracotta has clad Bengal&apos;s heritage bungalows for 150+ years. UrbanClay brings India&apos;s finest vitrified clay tiles for heritage restoration, bungalow facades, and contemporary IT campuses in New Town Rajarhat.
                        </p>
                        <div className="flex flex-wrap gap-4 text-sm">
                            {['From ₹45/sqft', '2–3 Day Delivery', 'Heritage Restoration', 'Humidity-Resistant', 'Free Samples'].map(tag => (
                                <span key={tag} className="bg-white/15 backdrop-blur-sm border border-white/20 px-4 py-2 rounded-full font-medium text-[#F5F0EB]">{tag}</span>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Heritage + Humidity Highlight */}
                <section className="py-16 px-4 bg-amber-50 border-y border-amber-200">
                    <div className="max-w-6xl mx-auto">
                        <div className="text-center mb-10">
                            <h2 className="text-2xl md:text-3xl font-bold text-[#2A1E16] mb-3">
                                Why Terracotta is Perfect for Kolkata&apos;s Climate &amp; Heritage
                            </h2>
                            <p className="text-gray-600 max-w-2xl mx-auto">
                                India&apos;s most historic city deserves the most enduring building material. Vitrified clay tiles are the only facade solution that handles Bengal&apos;s extreme humidity while honouring Kolkata&apos;s architectural legacy.
                            </p>
                        </div>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                            {[
                                { stat: '<6%', label: 'Water absorption', sub: 'Monsoon-proof vitrified clay' },
                                { stat: '150+', label: 'Years of heritage', sub: 'Terracotta in Bengal bungalows' },
                                { stat: '₹45', label: 'Starting price', sub: 'per sqft, wirecut bricks' },
                                { stat: '0 VOC', label: 'Zero toxic off-gassing', sub: '100% natural clay' },
                            ].map((item) => (
                                <div key={item.label} className="text-center bg-white rounded-2xl p-6 shadow-sm border border-amber-100">
                                    <div className="text-3xl font-bold text-[var(--terracotta)] mb-1">{item.stat}</div>
                                    <div className="font-semibold text-[#2A1E16] text-sm mb-1">{item.label}</div>
                                    <div className="text-gray-500 text-xs">{item.sub}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Use Cases */}
                <section className="py-16 px-4 bg-white">
                    <div className="max-w-6xl mx-auto">
                        <div className="text-center mb-10">
                            <h2 className="text-2xl md:text-3xl font-bold text-[#2A1E16] mb-3">Kolkata Project Types We Serve</h2>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {CLASSIC_USE_CASES.map((item) => (
                                <div key={item.title} className="bg-[#faf8f5] rounded-2xl p-7 border border-orange-100">
                                    <span className="text-3xl mb-4 block">{item.icon}</span>
                                    <h3 className="font-bold text-[#2A1E16] text-lg mb-2">{item.title}</h3>
                                    <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Products Grid */}
                <section className="py-20 px-4 bg-[#faf8f5]">
                    <div className="max-w-6xl mx-auto">
                        <h2 className="text-3xl md:text-4xl font-bold text-[#2A1E16] mb-4 text-center">
                            Products Delivered to Kolkata
                        </h2>
                        <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
                            All products dispatched same day. 2–3 day delivery across Kolkata metro. 3–5 days to outer West Bengal districts.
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

                {/* Pricing strip */}
                <section className="py-12 px-4 bg-orange-50 border-y border-orange-100">
                    <div className="max-w-6xl mx-auto">
                        <h2 className="text-xl font-bold text-[#2A1E16] mb-6 text-center">Kolkata Price Reference — Terracotta &amp; Clay Tiles</h2>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            {[
                                { product: 'Wirecut Exposed Brick', price: '₹45–₹95/sqft' },
                                { product: 'Flexible Brick Tile', price: '₹85–₹150/sqft' },
                                { product: 'Handmade Clay Tile', price: '₹120–₹220/sqft' },
                                { product: 'Terracotta Panel', price: '₹350–₹800/sqft' },
                            ].map((item) => (
                                <div key={item.product} className="bg-white rounded-xl p-4 border border-orange-100 text-center shadow-sm">
                                    <div className="font-bold text-[var(--terracotta)] text-lg mb-1">{item.price}</div>
                                    <div className="text-gray-600 text-sm">{item.product}</div>
                                </div>
                            ))}
                        </div>
                        <p className="text-center text-gray-400 text-xs mt-4">All prices include GST. Delivery across Kolkata in 2–3 days.</p>
                    </div>
                </section>

                {/* Areas Served */}
                <section className="py-16 px-4 bg-white">
                    <div className="max-w-6xl mx-auto">
                        <h2 className="text-2xl md:text-3xl font-bold text-[#2A1E16] mb-8 text-center">
                            Serving All Kolkata Areas &amp; West Bengal
                        </h2>
                        <div className="flex flex-wrap gap-3 justify-center">
                            {KOLKATA_AREAS.map((area) => (
                                <span key={area} className="bg-[#faf8f5] border border-orange-200 text-[#5c2c12] px-4 py-2 rounded-full text-sm font-medium shadow-sm hover:bg-orange-50 transition-colors">
                                    {area}
                                </span>
                            ))}
                        </div>
                        <p className="text-center text-gray-500 text-sm mt-6">
                            + Siliguri, Durgapur, Asansol, Bhubaneswar. 5–7 day delivery to outer West Bengal &amp; Odisha.
                        </p>
                    </div>
                </section>

                {/* Lead Capture */}
                <section className="py-16 px-4 bg-[#faf8f5]">
                    <div className="max-w-2xl mx-auto">
                        <LeadCapture
                            city="Kolkata"
                            category="terracotta-tiles"
                            title="Get Kolkata Price List + Free Sample Box"
                            subtitle="Heritage-matched terracotta samples delivered to your Kolkata office in 2–3 days. Free for architects, conservation professionals & designers."
                        />
                    </div>
                </section>

                {/* FAQ */}
                <section className="py-20 px-4 bg-white">
                    <div className="max-w-4xl mx-auto">
                        <h2 className="text-3xl font-bold text-[#2A1E16] mb-10 text-center">
                            Kolkata FAQ — Terracotta &amp; Clay Tiles
                        </h2>
                        <div className="space-y-4">
                            {classicFaq.mainEntity.map((item, i) => (
                                <details key={i} className="bg-[#faf8f5] border border-gray-100 rounded-2xl p-6 group shadow-sm">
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
                        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-[#F5F0EB]">Build Kolkata&apos;s Heritage — Naturally</h2>
                        <p className="text-orange-100 text-lg mb-8">Switch to terracotta. The only building material that honours Kolkata&apos;s heritage and survives Bengal&apos;s monsoons for decades.</p>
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
