import { Metadata } from 'next';
import { resolveRequestRange } from '@/lib/range-resolver';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import JsonLd from '@/components/JsonLd';
import LeadCapture from '@/components/LeadCapture';

export const revalidate = 86400;

// ─── CLASSIC SCHEMAS (claytile.in) ────────────────────────────────────────────

const classicLocalBusinessSchema = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': 'https://claytile.in/ahmedabad#business',
    name: 'UrbanClay — Terracotta Tiles Ahmedabad',
    description: 'Premium heat-resistant terracotta tiles, wirecut exposed bricks, flexible clay tiles, terracotta jali and facade panels for Ahmedabad, Gandhinagar and Gujarat.',
    url: 'https://claytile.in/ahmedabad',
    telephone: '+91-8080081951',
    email: 'info@urbanclay.in',
    areaServed: [
        { '@type': 'City', name: 'Ahmedabad', containedInPlace: { '@type': 'State', name: 'Gujarat', containedInPlace: { '@type': 'Country', name: 'India' } } },
        { '@type': 'City', name: 'Gandhinagar' },
        { '@type': 'AdministrativeArea', name: 'Gujarat' },
    ],
    hasMap: 'https://maps.google.com/?q=Ahmedabad,Gujarat',
    openingHoursSpecification: { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], opens: '09:00', closes: '18:00' },
    sameAs: ['https://claytile.in/stone-series', 'https://claytile.in'],
    priceRange: '₹₹',
};

const classicFaqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
        {
            '@type': 'Question',
            name: 'Are terracotta tiles suitable for Ahmedabad\'s extreme heat of 46°C?',
            acceptedAnswer: {
                '@type': 'Answer',
                text: 'Absolutely. Terracotta is the ideal building material for Ahmedabad\'s extreme summers. The natural clay composition provides high thermal mass — keeping building interiors 6–8°C cooler than concrete in summer. Terracotta jali screens are especially effective for passive ventilation in Gujarat homes, allowing cross-breeze while blocking direct sun. Our tiles are kiln-fired at 1100°C, making 46°C surface temperatures negligible.'
            }
        },
        {
            '@type': 'Question',
            name: 'What is the price of terracotta tiles in Ahmedabad?',
            acceptedAnswer: {
                '@type': 'Answer',
                text: 'Terracotta tiles in Ahmedabad start from ₹45/sqft for wirecut exposed bricks. Flexible brick tiles range ₹85–₹150/sqft, handmade brick tiles ₹120–₹220/sqft, and premium facade panels ₹350–₹800/sqft. All prices include GST. Delivery across Ahmedabad and Gandhinagar in 1–2 days from our Mumbai facility.'
            }
        },
        {
            '@type': 'Question',
            name: 'Can terracotta tiles be used in Pols heritage restoration projects in Ahmedabad?',
            acceptedAnswer: {
                '@type': 'Answer',
                text: 'Yes — terracotta is in fact the authentic material historically used in Ahmedabad\'s Pols. For heritage restoration projects, we offer handmade brick tiles and wirecut exposed bricks that match the texture, colour, and profile of original Pol construction. We work with CEPT University architects and heritage consultants for period-appropriate specifications. Contact us for heritage project documentation.'
            }
        },
        {
            '@type': 'Question',
            name: 'Do you supply terracotta jali for Gujarat residential projects?',
            acceptedAnswer: {
                '@type': 'Answer',
                text: 'Yes. Terracotta jali is one of our most popular products in Gujarat, particularly for the passive cooling function it provides in Ahmedabad\'s climate. Available in multiple patterns — from traditional Gujarati motifs to contemporary geometric screens — from ₹120/sqft. We supply to SG Highway villas, Bodakdev bungalows, and Gandhinagar government buildings.'
            }
        },
        {
            '@type': 'Question',
            name: 'How quickly can I get a terracotta sample delivered to Ahmedabad?',
            acceptedAnswer: {
                '@type': 'Answer',
                text: 'Sample boxes are delivered to any Ahmedabad address within 1–2 business days from our Mumbai facility. Samples include wirecut exposed bricks, flexible brick tiles, terracotta jali panels, and facade samples — all curated for your project type. Free for registered architects and interior designers. Standard customers can request samples at a small handling charge, refundable on first order.'
            }
        },
    ]
};

const classicServiceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Terracotta Tile Supply — Ahmedabad',
    provider: { '@id': 'https://claytile.in/ahmedabad#business' },
    areaServed: { '@type': 'City', name: 'Ahmedabad' },
    serviceType: 'Architectural Clay & Terracotta Products Supply',
    description: 'Supply of heat-resistant terracotta tiles, wirecut exposed bricks, flexible brick tiles, terracotta jali and facade panels for residential and commercial projects across Ahmedabad, Gandhinagar, and Gujarat.',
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
        { '@type': 'ListItem', position: 2, name: 'Gujarat', item: 'https://claytile.in/gujarat' },
        { '@type': 'ListItem', position: 3, name: 'Ahmedabad', item: 'https://claytile.in/ahmedabad' },
    ]
};

// ─── MODERN SCHEMAS (urbanclay.in) ────────────────────────────────────────────

const modernLocalBusinessSchema = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': 'https://claytile.in/stone-series/ahmedabad#business',
    name: 'UrbanClay Stone Series — Engineered Stone Cladding Ahmedabad',
    description: 'Cultured stone cladding, EarthCast brick tiles, flexible stone panels and engineered stone facade systems for Ahmedabad architects, builders and GIFT City developers.',
    url: 'https://claytile.in/stone-series/ahmedabad',
    telephone: '+91-8080081951',
    email: 'info@urbanclay.in',
    areaServed: [
        { '@type': 'City', name: 'Ahmedabad', containedInPlace: { '@type': 'State', name: 'Gujarat', containedInPlace: { '@type': 'Country', name: 'India' } } },
        { '@type': 'City', name: 'Gandhinagar' },
        { '@type': 'AdministrativeArea', name: 'GIFT City' },
    ],
    hasMap: 'https://maps.google.com/?q=Ahmedabad,Gujarat',
    openingHoursSpecification: { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], opens: '09:00', closes: '18:00' },
    sameAs: ['https://claytile.in/stone-series', 'https://claytile.in'],
    priceRange: '₹₹₹',
};

const modernFaqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
        {
            '@type': 'Question',
            name: 'How long does delivery of cultured stone cladding from Mumbai to Ahmedabad take?',
            acceptedAnswer: {
                '@type': 'Answer',
                text: 'Delivery from our Mumbai facility to Ahmedabad typically takes 1–2 business days. We dispatch daily via dedicated freight to Gujarat. For urgent projects on SG Highway or GIFT City, we offer next-day express delivery. Contact us by 12 noon for guaranteed next-day Ahmedabad delivery.'
            }
        },
        {
            '@type': 'Question',
            name: 'What is the cost of cultured stone cladding for SG Highway luxury villas?',
            acceptedAnswer: {
                '@type': 'Answer',
                text: 'For SG Highway and Prahlad Nagar luxury villas, our most popular options are: Cultured Stone fieldstone panels at ₹110–₹160/sqft, EarthCast Brick Tile at ₹85–₹130/sqft for a contemporary brick look, and Rope Weave Cladding at ₹140–₹180/sqft for feature walls. A typical SG Highway villa boundary wall (200 sqft) costs ₹22,000–₹36,000 in materials. We offer free samples for villa projects above 300 sqft.'
            }
        },
        {
            '@type': 'Question',
            name: 'Is cultured stone cladding suitable for GIFT City commercial campuses?',
            acceptedAnswer: {
                '@type': 'Answer',
                text: 'Yes — GIFT City corporate campuses are an excellent use case for UrbanClay Stone Series cladding. EarthCast Brick Tile and Linear Stack Stone panels meet the clean, modern aesthetic required for financial district buildings. The panels are lightweight (reducing structural load), UV-stable for Gujarat\'s intense sun, and virtually maintenance-free — ideal for large-scale commercial facades. We provide project-specific installation method statements and CAD details for GIFT City projects.'
            }
        },
        {
            '@type': 'Question',
            name: 'Is cultured stone cladding suitable for Ahmedabad\'s Gujarat climate?',
            acceptedAnswer: {
                '@type': 'Answer',
                text: 'Yes. Our engineered stone panels are specifically formulated for hot, dry climates like Ahmedabad\'s. Water absorption is below 10%, preventing any issues during Gujarat\'s monsoon season. Mineral oxide pigments are UV-stable — no fading in Ahmedabad\'s intense summer sun. The panels are tested to withstand extreme thermal cycling from Gujarat\'s hot summers (46°C+) to cooler winters without cracking or delamination. Zero maintenance required.'
            }
        },
        {
            '@type': 'Question',
            name: 'Can Ahmedabad architects get samples of cultured stone before specifying?',
            acceptedAnswer: {
                '@type': 'Answer',
                text: 'Absolutely. We actively support Ahmedabad architects and interior designers with our sample programme. Sample boxes are couriered to your Ahmedabad office or site within 1–2 business days. Each box includes Cultured Stone, EarthCast Brick Tile, Flexible Sheet, and Rope Weave samples — plus a printed specification sheet with CAD details. Free for registered architects and designers. Contact us at info@urbanclay.in with your practice name.'
            }
        },
    ]
};

const modernServiceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Engineered Stone Cladding Supply — Ahmedabad',
    provider: { '@id': 'https://claytile.in/stone-series/ahmedabad#business' },
    areaServed: { '@type': 'City', name: 'Ahmedabad' },
    serviceType: 'Engineered Stone & Cultured Stone Cladding Supply',
    description: 'Supply of cultured stone panels, EarthCast brick tiles, flexible stone sheets and rope weave cladding for residential, commercial and GIFT City projects across Ahmedabad and Gujarat.',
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
        { '@type': 'ListItem', position: 2, name: 'Gujarat', item: 'https://claytile.in/stone-series/gujarat' },
        { '@type': 'ListItem', position: 3, name: 'Ahmedabad', item: 'https://claytile.in/stone-series/ahmedabad' },
    ]
};

// ─── DATA ─────────────────────────────────────────────────────────────────────

const AHMEDABAD_AREAS = [
    'Satellite', 'Prahlad Nagar', 'Bodakdev', 'Vastrapur', 'SG Highway',
    'Thaltej', 'Bopal', 'South Bopal', 'Gota', 'Chandkheda',
    'Gandhinagar', 'Naroda', 'Maninagar', 'Navrangpura', 'Paldi',
    'Vasna', 'Shahibaug', 'Ghatlodia', 'Motera', 'Shela',
];

const CLASSIC_PRODUCTS = [
    { name: 'Wirecut Exposed Brick', href: '/products/exposed-bricks/elevation-bricks', desc: 'High thermal mass brick — ideal for Ahmedabad\'s 46°C summers. Keeps interiors naturally cooler.', from: '₹45' },
    { name: 'Terracotta Jali', href: '/products/cement-jaali/concrete-breeze-block', desc: 'Breathable screens for Gujarat homes — passive ventilation critical in Ahmedabad\'s climate.', from: '₹120' },
    { name: 'Flexible Brick Tiles', href: '/products/brick-wall-tiles/handmade-series-single-tone', desc: 'Thin clay tiles for feature walls, Pols restoration, and modern SG Highway interiors.', from: '₹85' },
    { name: 'Handmade Brick Tiles', href: '/products/brick-wall-tiles/handmade-series-single-tone', desc: 'Artisanal warmth for luxury interiors in Bodakdev and Prahlad Nagar bungalows.', from: '₹120' },
    { name: 'Terracotta Facade Panels', href: '/products?category=terracotta-panels', desc: 'Premium cladding for Ahmedabad architects — CEPT-specified, heritage and modern.', from: '₹350' },
    { name: 'Clay Wall Tiles', href: '/products/brick-wall-tiles', desc: 'Versatile terracotta wall tiles for kitchens, bathrooms, and courtyard walls in Ahmedabad homes.', from: '₹65' },
];

const MODERN_PRODUCTS = [
    { name: 'Cultured Stone', href: '/stone-series/products', desc: 'Irregular fieldstone panels in warm beige, grey & amber. Iconic for SG Highway villa boundaries and gated community facades.', from: '₹110' },
    { name: 'EarthCast Brick Tile', href: '/stone-series/products', desc: 'Engineered brick-look cladding for GIFT City corporate campuses, commercial exteriors, and contemporary Ahmedabad villas.', from: '₹85' },
    { name: 'Flexible Sheet Stone', href: '/stone-series/products', desc: 'Ultra-thin mesh-backed panels for curved walls, columns, lift lobbies, and podium facades in Ahmedabad high-rises.', from: '₹95' },
    { name: 'Rope Weave Cladding', href: '/stone-series/products', desc: 'Textured 3D cladding for luxury villa feature walls and boutique hospitality projects in Thaltej and Bopal.', from: '₹140' },
    { name: 'Linear Stack Stone', href: '/stone-series/products', desc: 'Horizontal ledgestone panels for ultra-modern Ahmedabad residences and GIFT City commercial lobbies.', from: '₹130' },
    { name: 'Engineered Cobblestone', href: '/stone-series/products', desc: 'Paving-style stone panels for driveway entrances and outdoor amenity areas in Ahmedabad gated communities.', from: '₹110' },
];

const CLASSIC_USE_CASES = [
    { icon: '🏛️', title: 'Pols Heritage Restoration', desc: 'Ahmedabad\'s UNESCO World Heritage Pols demand authentic terracotta — handmade bricks and wirecut tiles that match historical proportions and colour. We work with CEPT University architects for period-accurate specifications.' },
    { icon: '☀️', title: 'Passive Cooling — SG Highway Villas', desc: 'Premium villas on SG Highway and Prahlad Nagar increasingly use terracotta jali screens and brick facades to reduce HVAC load in Ahmedabad\'s 46°C summers — cutting cooling costs by up to 30%.' },
    { icon: '🏛️', title: 'Gandhinagar Government Projects', desc: 'State government buildings and institutional campuses in Gandhinagar specify terracotta for facades — combining heritage aesthetic with practical thermal performance for Gujarat\'s climate.' },
    { icon: '🏘️', title: 'Sabarmati Riverfront Developments', desc: 'New residential and hospitality projects along the Sabarmati riverfront use exposed brick and terracotta panels to blend contemporary design with Ahmedabad\'s rich architectural character.' },
];

const MODERN_USE_CASES = [
    { icon: '🏢', title: 'GIFT City Corporate Campuses', desc: 'Gujarat\'s financial hub demands premium, low-maintenance cladding. EarthCast Brick Tile and Linear Stack Stone panels meet GIFT City\'s modern aesthetic requirements — UV-stable, lightweight, and architecturally impressive.' },
    { icon: '🏡', title: 'SG Highway Luxury Villas', desc: 'Cultured Stone fieldstone cladding on compound walls and entrance facades is Ahmedabad\'s fastest growing premium trend — instantly elevating SG Highway and Thaltej villas with a European estate look.' },
    { icon: '🏨', title: 'Premium Gated Communities', desc: 'Bopal, South Bopal, and Shela gated communities specify modern stone cladding for clubhouses, entrance features, and amenity buildings — creating a consistent luxury identity throughout the development.' },
    { icon: '🏗️', title: 'Commercial & Retail Exteriors', desc: 'Navrangpura and Satellite commercial developments use engineered stone cladding for distinctive, low-maintenance facades that photograph beautifully and require zero upkeep in Ahmedabad\'s dusty environment.' },
];

// ─── METADATA ─────────────────────────────────────────────────────────────────

export async function generateMetadata(
    { searchParams }: { searchParams: Promise<{ range?: string }> }
): Promise<Metadata> {
    const { range: rawRange } = await searchParams;
    const range = await resolveRequestRange(rawRange);
    const isHybrid = range === 'hybrid';

    if (isHybrid) {
        return {
            title: 'Cultured Stone Cladding Ahmedabad | Engineered Stone Panels | UrbanClay Stone Series',
            description: "Ahmedabad's premium supplier of cultured stone cladding, EarthCast brick tiles & flexible stone panels. For architects, builders & GIFT City developers. From ₹85/sqft. 1–2 day delivery to Ahmedabad. Free samples.",
            keywords: [
                'cultured stone cladding ahmedabad',
                'engineered stone panels ahmedabad',
                'stone cladding ahmedabad price per sqft',
                'modern cladding ahmedabad',
                'boundary wall stone cladding ahmedabad',
                'stone facade villa ahmedabad',
                'EarthCast brick tile ahmedabad',
                'manufactured stone ahmedabad',
                'GIFT City commercial cladding',
                'SG highway villa stone cladding',
                'flexible stone sheet ahmedabad',
                'stone veneer panels gujarat',
                'luxury villa cladding ahmedabad',
                'modern exterior cladding gujarat',
                'stone cladding gandhinagar',
                'urbanclay ahmedabad modern look',
                'cultured stone sg highway',
                'engineered stone bopal thaltej',
            ],
            openGraph: {
                title: 'Cultured Stone Cladding Ahmedabad | UrbanClay Stone Series',
                description: "Ahmedabad's premium cultured stone & engineered stone cladding. For SG Highway villas, GIFT City campuses & gated communities. From ₹85/sqft.",
                url: 'https://claytile.in/stone-series/ahmedabad',
                siteName: 'UrbanClay Stone Series',
                locale: 'en_IN',
                type: 'website',
                images: [{ url: 'https://claytile.in/og-image-modern.png', width: 1200, height: 630, alt: 'UrbanClay Stone Series — Stone Cladding Ahmedabad' }]
            },
            twitter: {
                card: 'summary_large_image',
                title: 'Cultured Stone Cladding Ahmedabad | UrbanClay',
                description: "Ahmedabad's premium cultured stone & engineered stone cladding. From ₹85/sqft.",
                images: ['https://claytile.in/og-image-modern.png']
            },
            alternates: { canonical: 'https://claytile.in/stone-series/ahmedabad' }
        };
    }

    return {
        title: 'Terracotta Facade & Brick Tiles in Ahmedabad | UrbanClay',
        description: "Ahmedabad's #1 terracotta & clay tile supplier. Heat-resistant exposed bricks, flexible clay tiles, terracotta jali for 46°C Gujarat summers. Pols heritage restoration. From ₹45/sqft. 1–2 day delivery.",
        keywords: [
            'terracotta tiles ahmedabad',
            'clay brick tiles ahmedabad',
            'flexible brick tiles ahmedabad',
            'exposed brick cladding ahmedabad',
            'terracotta facade ahmedabad price',
            'brick cladding ahmedabad',
            'handmade brick tiles ahmedabad',
            'terracotta jali ahmedabad',
            'clay wall tiles ahmedabad',
            'wirecut bricks ahmedabad',
            'ahmedabad terracotta manufacturer',
            'facade tiles ahmedabad architect',
            'terracotta jali gujarat passive cooling',
            'pols heritage restoration ahmedabad',
            'sg highway villa terracotta',
            'ahmedabad architects CEPT terracotta',
            'gandhinagar government terracotta',
            'sabarmati riverfront brick tiles',
            'heat resistant tiles gujarat',
            'architectural clay products ahmedabad',
        ],
        openGraph: {
            title: 'Terracotta Tiles Ahmedabad | Heat-Resistant Clay Supplier | UrbanClay',
            description: "Ahmedabad's #1 terracotta supplier. Passive-cooling clay tiles for Gujarat's 46°C summers. Pols heritage & modern. Wirecut, flexible tiles, jali from ₹45/sqft.",
            url: 'https://claytile.in/ahmedabad',
            siteName: 'UrbanClay',
            locale: 'en_IN',
            type: 'website',
            images: [{ url: 'https://claytile.in/og-image.png', width: 1200, height: 630, alt: 'UrbanClay — Terracotta Tiles Supplier in Ahmedabad' }]
        },
        twitter: {
            card: 'summary_large_image',
            title: 'Terracotta Tiles Ahmedabad | UrbanClay India',
            description: "Ahmedabad's #1 terracotta supplier. Passive-cooling clay tiles for Gujarat's extreme heat. From ₹45/sqft.",
            images: ['https://claytile.in/og-image.png']
        },
        alternates: { canonical: 'https://claytile.in/ahmedabad' }
    };
}

// ─── PAGE COMPONENT ───────────────────────────────────────────────────────────

export default async function AhmedabadPage(
    { searchParams }: { searchParams: Promise<{ range?: string }> }
) {
    const { range: rawRange } = await searchParams;
    const range = await resolveRequestRange(rawRange);
    const isHybrid = range === 'hybrid';

    if (isHybrid) {
        // ── MODERN LOOK ─────────────────────────────────────────────────────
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
                                    <span style={{ color: '#94A3B8' }}>Ahmedabad</span>
                                </nav>

                                {/* Eyebrow */}
                                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border mb-8" style={{ borderColor: 'rgba(59,130,246,0.3)', backgroundColor: 'rgba(59,130,246,0.08)' }}>
                                    <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: '#6B8FA3' }} />
                                    <span className="text-[10px] font-bold tracking-[0.25em] uppercase" style={{ color: '#6B8FA3' }}>Ahmedabad · Gujarat</span>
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
                                        Ahmedabad
                                    </span>
                                </h1>

                                {/* Sub */}
                                <p className="text-lg md:text-xl leading-relaxed max-w-2xl mb-12 font-light" style={{ color: '#94A3B8' }}>
                                    Cultured Stone panels, EarthCast brick tiles &amp; flexible stone sheets for Ahmedabad&apos;s SG Highway villas, GIFT City campuses &amp; premium residential. Gujarat delivery in 1–2 days.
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
                                        { n: '150+', l: 'Gujarat projects' },
                                        { n: '1–2 days', l: 'Delivery to Gujarat' },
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
                                { stat: '1–2 Days', label: 'Ahmedabad Delivery', note: 'Dispatch from Mumbai' },
                                { stat: '₹85/sqft', label: 'Starting Price', note: 'EarthCast Brick Tile' },
                                { stat: 'GIFT City', label: 'Commercial Specialist', note: 'Corporate campus cladding' },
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
                                <span className="text-[10px] font-bold tracking-[0.2em] text-blue-500 uppercase">Applications</span>
                                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mt-2">Built for Ahmedabad&apos;s Projects</h2>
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
                                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2 mb-3">Delivered to Ahmedabad in 1–2 Days</h2>
                                <p className="text-gray-500 max-w-xl mx-auto">SG Highway, GIFT City, Satellite, Bopal — all covered. Gandhinagar next-day delivery available.</p>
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
                            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8 text-center">Serving All Ahmedabad Areas & Gujarat</h2>
                            <div className="flex flex-wrap gap-3 justify-center">
                                {AHMEDABAD_AREAS.map((area) => (
                                    <span key={area} className="bg-white border border-blue-100 text-gray-700 px-4 py-2 rounded-full text-sm font-medium shadow-sm hover:border-blue-300 transition-colors">
                                        {area}
                                    </span>
                                ))}
                            </div>
                            <p className="text-center text-gray-400 text-sm mt-6">+ Surat, Vadodara, Rajkot. 2–3 day delivery across Gujarat.</p>
                        </div>
                    </section>

                    {/* Lead Capture */}
                    <section className="py-16 px-4">
                        <div className="max-w-2xl mx-auto">
                            <LeadCapture
                                city="Ahmedabad"
                                category="cultured-stone"
                                title="Get Ahmedabad Price List + Free Sample"
                                subtitle="Delivered to your Ahmedabad studio in 1–2 days. Free for architects, interior designers & developers."
                            />
                        </div>
                    </section>

                    {/* FAQ */}
                    <section className="py-20 px-4 bg-[#faf9f8]">
                        <div className="max-w-4xl mx-auto">
                            <h2 className="text-3xl font-bold text-gray-900 mb-10 text-center">Ahmedabad FAQ — Stone Cladding</h2>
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
                            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-[#F5F0EB]">Start Your Ahmedabad Project</h2>
                            <p className="text-[#C8C3BC] text-lg mb-8">Call or WhatsApp. Response within 2 hours. Samples anywhere in Ahmedabad in 1–2 days.</p>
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

    // ── CLASSIC LOOK (default) ───────────────────────────────────────────────
    return (
        <>
            <JsonLd data={classicLocalBusinessSchema} />
            <JsonLd data={classicFaqSchema} />
            <JsonLd data={classicServiceSchema} />
            <JsonLd data={classicBreadcrumbSchema} />

            <Header />

            <main className="min-h-screen bg-white">
                {/* Hero */}
                <section className="bg-gradient-to-br from-[#3d1f0f] via-[#5c2c12] to-[#8B4513] dark-hero py-20 px-4" style={{ backgroundColor: '#1a1512' }}>
                    <div className="max-w-6xl mx-auto">
                        <nav className="text-sm text-orange-200 mb-6 flex gap-2 items-center flex-wrap">
                            <Link href="/" className="hover:text-white transition-colors">Home</Link>
                            <span>›</span>
                            <Link href="/gujarat" className="hover:text-white transition-colors">Gujarat</Link>
                            <span>›</span>
                            <span className="text-white font-medium">Ahmedabad</span>
                        </nav>
                        <div className="flex items-start gap-4 mb-6">
                            <span className="text-5xl">☀️</span>
                            <div>
                                <h1 className="text-4xl md:text-6xl font-bold leading-tight text-[#F5F0EB]">
                                    Terracotta Tiles<br />
                                    <span className="text-orange-300">Ahmedabad</span>
                                </h1>
                                <p className="text-orange-200 text-lg mt-2 font-medium">Gujarat&apos;s #1 Passive-Cooling Clay Tiles — Heritage & Modern</p>
                            </div>
                        </div>
                        <p className="text-xl text-[#C8C3BC] max-w-3xl leading-relaxed mb-8">
                            Ahmedabad summers hit 46°C. Terracotta is the only material that fights back naturally — keeping interiors 6–8°C cooler without air conditioning. From Pols heritage restoration to SG Highway luxury villas, UrbanClay brings India&apos;s finest clay tiles to Gujarat.
                        </p>
                        <div className="flex flex-wrap gap-4 text-sm">
                            {['From ₹45/sqft', '1–2 Day Delivery', 'Passive Cooling Certified', 'Pols Heritage Specialist', 'Free Samples'].map(tag => (
                                <span key={tag} className="bg-white/15 backdrop-blur-sm border border-white/20 px-4 py-2 rounded-full font-medium text-[#F5F0EB]">{tag}</span>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Passive Cooling Highlight */}
                <section className="py-16 px-4 bg-amber-50 border-y border-amber-200">
                    <div className="max-w-6xl mx-auto">
                        <div className="text-center mb-10">
                            <h2 className="text-2xl md:text-3xl font-bold text-[#2A1E16] mb-3">
                                Why Terracotta is Perfect for Ahmedabad&apos;s Climate
                            </h2>
                            <p className="text-gray-600 max-w-2xl mx-auto">
                                Gujarat&apos;s most heat-intensive city deserves the smartest building material. Terracotta jali and clay tiles have kept Ahmedabad homes cool for centuries.
                            </p>
                        </div>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                            {[
                                { stat: '6–8°C', label: 'Cooler interiors', sub: 'vs concrete walls in summer' },
                                { stat: '46°C', label: 'Extreme heat rated', sub: 'kiln-fired at 1100°C' },
                                { stat: '30%', label: 'AC cost savings', sub: 'passive thermal regulation' },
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
                <section className="py-16 px-4 bg-[#faf8f5]">
                    <div className="max-w-6xl mx-auto">
                        <div className="text-center mb-10">
                            <h2 className="text-2xl md:text-3xl font-bold text-[#2A1E16]">Terracotta for Every Ahmedabad Project</h2>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {CLASSIC_USE_CASES.map((item) => (
                                <div key={item.title} className="bg-white rounded-2xl p-7 border border-orange-100 shadow-sm">
                                    <span className="text-3xl mb-4 block">{item.icon}</span>
                                    <h3 className="font-bold text-[#2A1E16] text-lg mb-2">{item.title}</h3>
                                    <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Products Grid */}
                <section className="py-20 px-4 bg-white">
                    <div className="max-w-6xl mx-auto">
                        <h2 className="text-3xl md:text-4xl font-bold text-[#2A1E16] mb-4 text-center">
                            Products Delivered to Ahmedabad
                        </h2>
                        <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
                            All products dispatched same day from Mumbai. 1–2 day delivery across Ahmedabad, Gandhinagar, and Gujarat.
                        </p>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {CLASSIC_PRODUCTS.map((product) => (
                                <Link key={product.name} href={product.href}
                                    className="bg-[#faf8f5] rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all group">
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

                {/* Areas Served */}
                <section className="py-16 px-4 bg-[#faf8f5]">
                    <div className="max-w-6xl mx-auto">
                        <h2 className="text-2xl md:text-3xl font-bold text-[#2A1E16] mb-8 text-center">
                            Serving All Ahmedabad Areas & Gujarat
                        </h2>
                        <div className="flex flex-wrap gap-3 justify-center">
                            {AHMEDABAD_AREAS.map((area) => (
                                <span key={area} className="bg-white border border-orange-200 text-[#5c2c12] px-4 py-2 rounded-full text-sm font-medium shadow-sm hover:bg-orange-50 transition-colors">
                                    {area}
                                </span>
                            ))}
                        </div>
                        <p className="text-center text-gray-500 text-sm mt-6">
                            + Surat, Vadodara, Rajkot, Anand, Bhavnagar. 2–3 day delivery across Gujarat.
                        </p>
                    </div>
                </section>

                {/* Lead Capture */}
                <section className="py-16 px-4 bg-white">
                    <div className="max-w-2xl mx-auto">
                        <LeadCapture
                            city="Ahmedabad"
                            category="terracotta-tiles"
                            title="Get Ahmedabad Price List + Free Sample Box"
                            subtitle="Passive-cooling certified samples delivered to your Ahmedabad office in 1–2 days. Free for architects & designers."
                        />
                    </div>
                </section>

                {/* FAQ */}
                <section className="py-20 px-4 bg-[#faf8f5]">
                    <div className="max-w-4xl mx-auto">
                        <h2 className="text-3xl font-bold text-[#2A1E16] mb-10 text-center">
                            Ahmedabad FAQ — Terracotta Tiles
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
                        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-[#F5F0EB]">Beat Gujarat&apos;s Heat — Naturally</h2>
                        <p className="text-orange-100 text-lg mb-8">Switch to terracotta. Your building stays cooler, your electricity bills drop, and your facade lasts 50+ years.</p>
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
