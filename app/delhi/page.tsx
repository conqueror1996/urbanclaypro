import { Metadata } from 'next';
import { resolveRequestRange } from '@/lib/range-resolver';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import JsonLd from '@/components/JsonLd';
import LeadCapture from '@/components/LeadCapture';

export const revalidate = 86400;

// ─── Metadata ────────────────────────────────────────────────────────────────

export async function generateMetadata(
    { searchParams }: { searchParams: Promise<{ range?: string }> }
): Promise<Metadata> {
    const { range: rawRange } = await searchParams;
    const range = await resolveRequestRange(rawRange);
    if (range === 'hybrid') {
        return {
            title: 'Stone Cladding Delhi NCR | For Architects & Developers | From ₹85/sqft | UrbanClay',
            description: "Delhi NCR's premium stone cladding manufacturer for architects & developers. Cultured Stone, EarthCast, Flexible Stone for Gurgaon villas, Noida IT campuses & Delhi commercial projects. From ₹85/sqft. Free architect sample kit.",
            keywords: [
                'cultured stone cladding delhi',
                'engineered stone panels delhi ncr',
                'stone cladding gurgaon',
                'modern cladding noida',
                'stone facade villa delhi',
                'boundary wall cladding delhi',
                'manufactured stone delhi',
                'stone veneer panels delhi ncr',
                'concrete stone cladding faridabad',
                'modern exterior cladding gurgaon',
                'cultured stone dlf gurugram',
                'stone cladding it campus noida',
                'luxury villa cladding delhi',
                'high rise facade stone panels delhi',
                'earthcast brick tile delhi',
                'flexible stone sheet delhi ncr',
                // Competitor capture
                'artificial stone cladding delhi price',
                'manufactured stone veneer delhi ncr',
                'best stone cladding brand delhi',
                'stone cladding manufacturer delhi',
                // Whale client targeting
                'architect specification stone cladding delhi',
                'developer facade materials delhi ncr',
                'commercial building cladding delhi',
                'hotel lobby stone wall delhi',
                'corporate office feature wall gurgaon',
                'IT park cladding noida',
                'township facade delhi ncr',
            ],
            openGraph: {
                title: 'Stone Cladding Delhi NCR | For Architects & Developers | UrbanClay',
                description: "Delhi NCR's premium stone cladding for architects & developers. Gurgaon villas, Noida IT campuses, Delhi commercial. From ₹85/sqft.",
                url: 'https://claytile.in/stone-series/delhi',
                siteName: 'UrbanClay Stone Series',
                locale: 'en_IN',
                type: 'website',
                images: [{ url: 'https://claytile.in/og-image-modern.png', width: 1200, height: 630, alt: 'UrbanClay Stone Series — Stone Cladding Delhi NCR' }]
            },
            twitter: {
                card: 'summary_large_image',
                title: 'Stone Cladding Delhi NCR | For Architects & Developers | UrbanClay',
                description: "Delhi NCR's premium stone cladding for architects & developers. From ₹85/sqft.",
                images: ['https://claytile.in/og-image-modern.png']
            },
            alternates: { canonical: 'https://claytile.in/stone-series/delhi' }
        };
    }

    // Classic Look metadata
    return {
        title: 'Terracotta Tiles Delhi | Exposed Brick & Clay Facade | UrbanClay',
        description: "Delhi's #1 terracotta & clay tile supplier. Exposed wirecut bricks, flexible brick tiles, terracotta jali & facade panels from ₹45/sqft. 3–5 day delivery across Delhi NCR. LEED-ready. Trusted by architects.",
        keywords: [
            'terracotta tiles delhi',
            'clay tiles delhi',
            'exposed brick tiles delhi',
            'terracotta facade delhi',
            'flexible brick tiles delhi ncr',
            'terracotta jali delhi',
            'brick cladding delhi',
            'facade tiles supplier delhi',
            'terracotta manufacturer delhi',
            'clay wall tiles delhi price',
            'wirecut bricks delhi',
            'terracotta tiles gurgaon',
            'terracotta tiles noida',
            'terracotta tiles ghaziabad',
            'architectural clay products delhi',
            'terracotta tiles faridabad',
            'clay facade panels delhi ncr',
            'sustainable building materials delhi',
            'LEED certified materials delhi ncr',
        ],
        openGraph: {
            title: 'Terracotta Tiles Delhi | #1 Clay Supplier | UrbanClay',
            description: "Delhi's #1 terracotta supplier. Exposed brick, flexible tiles, facade panels from ₹45/sqft. Same-day dispatch from Mumbai. 3–5 days Delhi NCR delivery.",
            url: 'https://claytile.in/delhi',
            siteName: 'UrbanClay',
            locale: 'en_IN',
            type: 'website',
            images: [{ url: 'https://claytile.in/og-image.png', width: 1200, height: 630, alt: 'UrbanClay — Terracotta Tiles Supplier in Delhi NCR' }]
        },
        twitter: {
            card: 'summary_large_image',
            title: 'Terracotta Tiles Delhi | UrbanClay India',
            description: "Delhi's #1 terracotta supplier. Clay tiles, exposed bricks, facade panels from ₹45/sqft.",
            images: ['https://claytile.in/og-image.png']
        },
        alternates: { canonical: 'https://claytile.in/delhi' }
    };
}

// ─── Classic schemas (claytile.in) ───────────────────────────────────────────

const classicLocalBusinessSchema = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': 'https://claytile.in/delhi#business',
    name: 'UrbanClay — Terracotta Tiles Delhi NCR',
    description: 'Premium terracotta tiles, exposed brick, flexible clay tiles and architectural facade panels supplier serving Delhi, Gurgaon, Noida, Faridabad and all NCR districts.',
    url: 'https://claytile.in/delhi',
    telephone: '+91-8080081951',
    email: 'info@urbanclay.in',
    areaServed: [
        { '@type': 'City', name: 'Delhi', containedInPlace: { '@type': 'State', name: 'Delhi', containedInPlace: { '@type': 'Country', name: 'India' } } },
        { '@type': 'City', name: 'Gurgaon' },
        { '@type': 'City', name: 'Noida' },
        { '@type': 'City', name: 'Faridabad' },
        { '@type': 'City', name: 'Ghaziabad' },
    ],
    hasMap: 'https://maps.google.com/?q=Delhi+NCR+India',
    openingHoursSpecification: { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], opens: '09:00', closes: '18:00' },
    sameAs: ['https://claytile.in/stone-series', 'https://claytile.in'],
    priceRange: '₹₹',
};

const classicFaqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
        { '@type': 'Question', name: 'What is the price of terracotta tiles in Delhi?', acceptedAnswer: { '@type': 'Answer', text: 'Terracotta tiles in Delhi start from ₹45/sqft for standard wirecut bricks. Handmade series range from ₹60–₹120/sqft and premium facade panels go up to ₹180/sqft. All prices include GST. Delivery across Delhi NCR in 3–5 business days from our Mumbai warehouse.' } },
        { '@type': 'Question', name: 'Do you supply terracotta tiles to architects and builders in Delhi NCR?', acceptedAnswer: { '@type': 'Answer', text: 'Yes! We work with architects, interior designers and builders across Delhi, Gurgaon, Noida, Faridabad and Greater Noida. We offer architect trade pricing, free samples, and project consultation. Areas covered: Lutyens Delhi, Vasant Vihar, GK, Gurgaon, Cyber City, DLF, Noida sectors, and all NCR districts.' } },
        { '@type': 'Question', name: 'Are your products suitable for Delhi\'s extreme climate?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. Delhi\'s extreme climate (45°C summers, −2°C winters) is well handled by our kiln-fired terracotta. Tiles naturally regulate indoor temperatures — keeping interiors 4–6°C cooler in summer. All products are frost-resistant and low-efflorescence certified for North Indian winters.' } },
        { '@type': 'Question', name: 'Do your products qualify for LEED / IGBC green building ratings in Delhi?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. Our natural clay products contribute to LEED credits for Regional Materials (MR4), Low-Emitting Materials (EQ4). We provide all required documentation for IGBC and LEED certification for Delhi projects.' } },
        { '@type': 'Question', name: 'How long does delivery take to Delhi NCR?', acceptedAnswer: { '@type': 'Answer', text: 'Delivery to Delhi NCR takes 3–5 business days via our logistics partners from our Mumbai warehouse. Express 2-day delivery is available for stocked products including EarthCast Brick Tile, Flexible Brick Tiles and Wirecut Exposed Brick. We provide sample boxes to any Delhi address. Free for registered architects.' } },
    ]
};

const classicServiceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Terracotta Tile Supply — Delhi NCR',
    provider: { '@id': 'https://claytile.in/delhi#business' },
    areaServed: { '@type': 'City', name: 'Delhi' },
    serviceType: 'Architectural Clay & Terracotta Products Supply',
    description: 'Supply of terracotta tiles, exposed wirecut bricks, flexible brick tiles, terracotta jali and facade panels for residential and commercial projects across Delhi NCR.',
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
        { '@type': 'ListItem', position: 2, name: 'Delhi NCR', item: 'https://claytile.in/delhi' },
    ]
};

// ─── Modern schemas (urbanclay.in) ───────────────────────────────────────────

const modernLocalBusinessSchema = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': 'https://claytile.in/stone-series/delhi#business',
    name: 'UrbanClay Stone Series — Engineered Stone Cladding Delhi NCR',
    description: 'Cultured stone cladding, EarthCast brick tiles, flexible stone panels and engineered stone facade systems for Delhi NCR architects, builders and developers.',
    url: 'https://claytile.in/stone-series/delhi',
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
        { '@type': 'City', name: 'Delhi', containedInPlace: { '@type': 'State', name: 'Delhi', containedInPlace: { '@type': 'Country', name: 'India' } } },
        { '@type': 'City', name: 'Gurgaon' },
        { '@type': 'City', name: 'Noida' },
        { '@type': 'City', name: 'Faridabad' },
        { '@type': 'City', name: 'Ghaziabad' },
    ],
    hasMap: 'https://maps.google.com/?q=Delhi+NCR+India',
    openingHoursSpecification: { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], opens: '09:00', closes: '18:00' },
    sameAs: ['https://claytile.in/stone-series', 'https://claytile.in'],
    priceRange: '₹₹₹',
};

const modernFaqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
        { '@type': 'Question', name: 'What is the price of cultured stone cladding in Delhi NCR?', acceptedAnswer: { '@type': 'Answer', text: 'UrbanClay cultured stone cladding in Delhi NCR starts from ₹85/sqft for EarthCast brick tiles to ₹180/sqft for premium Rope Weave panels. Installation typically adds ₹40–70/sqft. We offer free samples and site-visit consultations in Delhi, Gurgaon, and Noida.' } },
        { '@type': 'Question', name: 'Do you supply stone cladding for Gurgaon villas and DLF projects?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. UrbanClay Stone Series is widely specified for DLF, Emaar, and independent luxury villa projects in Gurgaon, Sohna Road, and Golf Course Road. Our cultured stone panels are ideal for boundary walls, feature facades, and entrance gates of premium residences.' } },
        { '@type': 'Question', name: 'Can engineered stone panels be used on high-rise buildings in Noida and Delhi?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. UrbanClay lightweight flexible stone sheets (12–18 kg/m²) and EarthCast panels are WIND load rated and suitable for high-rise facades up to 30+ floors in Noida IT campuses, Greater Noida commercial zones, and Delhi commercial towers.' } },
        { '@type': 'Question', name: 'How long does delivery take to Delhi NCR from your Mumbai warehouse?', acceptedAnswer: { '@type': 'Answer', text: 'Standard delivery to Delhi NCR takes 3–5 business days via our logistics partners. Express dispatch (2 days) is available for stocked products including EarthCast Brick Tile and Cultured Stone panels. Minimum order: 50 sqft.' } },
        { '@type': 'Question', name: 'Do UrbanClay stone panels withstand Delhi winters and extreme heat?', acceptedAnswer: { '@type': 'Answer', text: 'UrbanClay engineered stone panels are tested for Delhi\'s temperature swings (−2°C winters to 45°C summers). They are UV-stable with mineral oxide pigments, frost-resistant, and do not crack under thermal cycling. No painting or sealing required for 25+ years.' } },
    ],
};

const modernServiceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Engineered Stone Cladding Supply — Delhi NCR',
    provider: { '@id': 'https://claytile.in/stone-series/delhi#business' },
    areaServed: { '@type': 'City', name: 'Delhi NCR', containedInPlace: { '@type': 'Country', name: 'India' } },
    serviceType: 'Engineered Stone & Cultured Stone Cladding Supply',
    description: 'Supply of cultured stone cladding, EarthCast brick tiles, flexible stone sheets and rope weave panels for architects, builders and developers across Delhi NCR.',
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
        { '@type': 'ListItem', position: 2, name: 'Delhi NCR', item: 'https://claytile.in/stone-series/delhi' },
    ],
};

// ─── Static data ─────────────────────────────────────────────────────────────

const CLASSIC_PRODUCTS = [
    { name: 'Flexible Brick Tiles', href: '/products/brick-wall-tiles/handmade-series-single-tone', desc: 'Thin, cuttable clay tiles. Perfect for Delhi NCR residential facades and feature walls.', from: '₹65' },
    { name: 'Wirecut Exposed Brick', href: '/products/exposed-bricks/elevation-bricks', desc: 'Industrial-modern exposed brick aesthetic. Popular with Gurgaon and Noida builders.', from: '₹45' },
    { name: 'Terracotta Jali', href: '/products/cement-jaali/concrete-breeze-block', desc: 'Breathable screens for Delhi balconies, boundary walls and compound screens.', from: '₹120' },
    { name: 'Facade Panels', href: '/products?category=terracotta-panels', desc: 'Lightweight terracotta cladding for high-rise and villas across NCR.', from: '₹95' },
    { name: 'Handmade Brick Tiles', href: '/products/brick-wall-tiles/handmade-series-single-tone', desc: 'Artisanal warmth for Delhi luxury interiors and heritage restorations.', from: '₹75' },
    { name: 'Mangalore Roof Tiles', href: '/products/mangalore-roof-tiles/pressed-series', desc: 'Pressed and handmade roof tiles for Delhi NCR heritage bungalows.', from: '₹55' },
];

const CLASSIC_DELHI_AREAS = [
    'Lutyens Delhi', 'Vasant Kunj', 'Vasant Vihar', 'Hauz Khas', 'Greater Kailash',
    'Punjabi Bagh', 'Rohini', 'Dwarka', 'Saket', 'Nehru Place',
    'Gurgaon (Gurugram)', 'DLF City', 'Golf Course Road', 'Sohna Road', 'Cyber City',
    'Noida Sector 18', 'Greater Noida', 'Faridabad', 'Ghaziabad', 'Noida Expressway',
    'Palam', 'Pitampura', 'Janakpuri', 'Mayur Vihar', 'Lajpat Nagar',
];

const MODERN_PRODUCTS = [
    { name: 'Cultured Stone', href: '/stone-series/products', desc: 'Irregular fieldstone panels for Lutyens bungalows, boundary walls, and Gurgaon villa gates.', from: '₹110' },
    { name: 'EarthCast Brick Tile', href: '/stone-series/products', desc: 'Engineered brick-look cladding for Cyber City campuses, Noida IT towers and commercial facades.', from: '₹85' },
    { name: 'Flexible Stone Sheet', href: '/stone-series/products', desc: 'Ultra-thin mesh-backed panels for curved facades, columns and Delhi high-rise lift lobbies.', from: '₹95' },
    { name: 'Rope Weave Cladding', href: '/stone-series/products', desc: 'Textured 3D cladding for Vasant Vihar luxury villas and boutique hospitality feature walls.', from: '₹140' },
    { name: 'Stack Stone', href: '/stone-series/products', desc: 'Horizontal ledgestone for ultra-modern GK and Greater Kailash premium residences.', from: '₹100' },
    { name: 'Ledge Stone', href: '/stone-series/products', desc: 'Garden walls, terrace features and Noida Expressway corporate lobby accents.', from: '₹95' },
];

const DELHI_AREAS = [
    'Lutyens Delhi', 'Vasant Kunj', 'Vasant Vihar', 'Hauz Khas', 'Greater Kailash',
    'Punjabi Bagh', 'Rohini', 'Dwarka', 'Saket', 'Nehru Place',
    'Gurgaon (Gurugram)', 'DLF City', 'Golf Course Road', 'Sohna Road', 'Cyber City',
    'Noida Sector 18', 'Greater Noida', 'Faridabad', 'Ghaziabad', 'Noida Expressway',
];

const USE_CASES = [
    { icon: '🏛️', title: 'Heritage Bungalows', desc: 'Lutyens Delhi homes and GK villas restore character with cultured stone — matches colonial-era stone without quarrying.' },
    { icon: '🏢', title: 'Gurgaon Corporate Campuses', desc: 'DLF, Emaar, Ireo — EarthCast brick tiles define the industrial-modern identity for Cyber City commercial facades.' },
    { icon: '🌐', title: 'Noida IT Corridors', desc: 'Flexible stone sheets clad Noida Expressway IT campuses — lightweight panels cut installation time by 40%.' },
    { icon: '🏡', title: 'Luxury Villa Boundary Walls', desc: 'Rope Weave and cultured stone give Vasant Vihar, Vasant Kunj, and Greater Kailash villas a premium street presence.' },
];

// ─── Page ─────────────────────────────────────────────────────────────────────

export default async function DelhiPage(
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

                <main>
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
                                    <span style={{ color: '#94A3B8' }}>Delhi NCR</span>
                                </nav>

                                {/* Eyebrow */}
                                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border mb-8" style={{ borderColor: 'rgba(59,130,246,0.3)', backgroundColor: 'rgba(59,130,246,0.08)' }}>
                                    <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: '#6B8FA3' }} />
                                    <span className="text-[10px] font-bold tracking-[0.25em] uppercase" style={{ color: '#6B8FA3' }}>Delhi NCR · Delhi</span>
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
                                        Delhi
                                    </span>
                                </h1>

                                {/* Sub */}
                                <p className="text-lg md:text-xl leading-relaxed max-w-2xl mb-12 font-light" style={{ color: '#94A3B8' }}>
                                    Cultured Stone, EarthCast Brick Tile &amp; Flexible Stone Panels for Delhi NCR&apos;s premium architects, builders &amp; developers. Supply to Delhi · Gurgaon · Noida · Faridabad in 3–5 days.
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
                                        { n: '200+', l: 'Delhi NCR projects' },
                                        { n: '3–5 days', l: 'Delivery from Mumbai' },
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

                    {/* STATS STRIP */}
                    <section className="py-10 px-6 border-b border-slate-100" style={{ backgroundColor: '#F8FAFC' }}>
                        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                            {[
                                { stat: '45°C', label: 'Peak Delhi summer — panels rated to 65°C' },
                                { stat: '−2°C', label: 'Frost-resistant for Delhi winters' },
                                { stat: '3–5 days', label: 'Standard delivery to Delhi NCR' },
                                { stat: '25+ years', label: 'Guaranteed fade-free colour life' },
                            ].map((item) => (
                                <div key={item.stat}>
                                    <div className="text-3xl md:text-4xl font-bold font-serif" style={{ color: '#4A6B82' }}>{item.stat}</div>
                                    <div className="text-xs text-slate-500 mt-1 leading-snug">{item.label}</div>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* WHY DELHI */}
                    <section className="py-20 px-6 bg-white">
                        <div className="max-w-5xl mx-auto">
                            <p className="text-[10px] font-bold tracking-[0.2em] uppercase mb-3" style={{ color: '#4A6B82' }}>Why Delhi NCR</p>
                            <h2 className="font-serif text-3xl md:text-5xl text-slate-900 mb-4 leading-tight">
                                From Lutyens Bungalows<br />to Cyber City Towers
                            </h2>
                            <p className="text-slate-500 max-w-2xl mb-16 text-lg leading-relaxed">
                                Delhi NCR has India&apos;s most demanding architecture clients. UrbanClay engineered stone is specified from Heritage Zone bungalows to DLF premium commercial — because it performs where natural stone cannot.
                            </p>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                {USE_CASES.map((uc) => (
                                    <div key={uc.title} className="flex gap-5 p-6 rounded-2xl border border-slate-100 hover:border-blue-100 transition-colors">
                                        <div className="text-3xl flex-shrink-0">{uc.icon}</div>
                                        <div>
                                            <h3 className="font-bold text-slate-900 mb-1">{uc.title}</h3>
                                            <p className="text-sm text-slate-500 leading-relaxed">{uc.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </section>

                    {/* PRODUCTS */}
                    <section className="py-20 px-6" style={{ backgroundColor: '#F8FAFC' }}>
                        <div className="max-w-5xl mx-auto">
                            <p className="text-[10px] font-bold tracking-[0.2em] uppercase mb-3" style={{ color: '#4A6B82' }}>Products</p>
                            <h2 className="font-serif text-3xl md:text-4xl text-slate-900 mb-12">
                                Stone Cladding Range — Delhi NCR Pricing
                            </h2>
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                                {MODERN_PRODUCTS.map((p) => (
                                    <Link key={p.name} href={p.href} className="block p-6 rounded-2xl bg-white border border-slate-100 hover:border-blue-200 hover:shadow-md transition-all group">
                                        <div className="text-xs font-bold tracking-widest uppercase mb-3" style={{ color: '#4A6B82' }}>{p.name}</div>
                                        <div className="font-serif text-2xl text-slate-900 mb-2 group-hover:text-blue-600 transition-colors">From {p.from}/sqft</div>
                                        <div className="text-sm text-slate-500">{p.desc}</div>
                                        <div className="mt-4 text-xs font-bold text-blue-500 group-hover:text-blue-700 transition-colors">View specs →</div>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    </section>

                    {/* AREAS */}
                    <section className="py-20 px-6 bg-white">
                        <div className="max-w-5xl mx-auto">
                            <p className="text-[10px] font-bold tracking-[0.2em] uppercase mb-3" style={{ color: '#4A6B82' }}>Service Coverage</p>
                            <h2 className="font-serif text-3xl md:text-4xl text-slate-900 mb-10">
                                Areas We Serve in Delhi NCR
                            </h2>
                            <div className="flex flex-wrap gap-3">
                                {DELHI_AREAS.map((area) => (
                                    <span key={area} className="px-4 py-2 rounded-full text-sm font-medium border border-slate-200 text-slate-600 bg-slate-50">
                                        {area}
                                    </span>
                                ))}
                            </div>
                            <p className="mt-6 text-sm text-slate-400">
                                + All Delhi NCR districts. We deliver pan-India — contact us for remote locations.
                            </p>
                        </div>
                    </section>

                    {/* FAQ */}
                    <section className="py-20 px-6" style={{ backgroundColor: '#F8FAFC' }}>
                        <div className="max-w-3xl mx-auto">
                            <p className="text-[10px] font-bold tracking-[0.2em] uppercase mb-3" style={{ color: '#4A6B82' }}>FAQ</p>
                            <h2 className="font-serif text-3xl md:text-4xl text-slate-900 mb-12">
                                Stone Cladding Delhi — Common Questions
                            </h2>
                            <div className="space-y-6">
                                {modernFaqSchema.mainEntity.map((item) => (
                                    <div key={item.name} className="border-b border-slate-100 pb-6">
                                        <h3 className="font-bold text-slate-900 mb-3 text-lg leading-snug">{item.name}</h3>
                                        <p className="text-slate-500 leading-relaxed text-base">{item.acceptedAnswer.text}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </section>

                    {/* CTA */}
                    <section className="py-24 px-6 text-center" style={{ backgroundColor: '#1C1F24' }}>
                        <div className="max-w-2xl mx-auto">
                            <h2 className="font-serif text-4xl md:text-5xl text-[#F5F0EB] mb-6">
                                Get Free Samples<br />
                                <span style={{ color: '#6B8FA3' }}>Delivered to Delhi NCR</span>
                            </h2>
                            <p className="text-[#C8C3BC] mb-10 text-lg">
                                Request samples of Cultured Stone, EarthCast Brick Tile, or Flexible Sheet. No cost. 3–5 day delivery across Delhi, Gurgaon, Noida and Faridabad.
                            </p>
                            <div className="flex flex-wrap gap-4 justify-center">
                                <Link
                                    href="/stone-series/contact"
                                    className="inline-block px-10 py-4 rounded-xl text-white font-bold text-sm shadow-lg transition-all hover:opacity-90"
                                    style={{ backgroundColor: '#4A6B82' }}
                                >
                                    Request Free Samples →
                                </Link>
                                <Link
                                    href="/stone-series/guide"
                                    className="inline-block px-10 py-4 rounded-xl border border-white/20 text-[#F5F0EB] font-bold text-sm hover:bg-white/10 transition-all"
                                >
                                    Read Buyer&apos;s Guide
                                </Link>
                            </div>
                        </div>
                    </section>

                    <section className="py-16 px-4">
                        <div className="max-w-2xl mx-auto">
                            <LeadCapture
                                city="Delhi NCR"
                                category="cultured-stone"
                                title="Get Delhi NCR Price List + Free Sample"
                                subtitle="3–5 day delivery to your Delhi/Gurgaon/Noida project site. Free for architects, interior designers & developers."
                            />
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

            <Header />

            <main className="min-h-screen bg-white">
                {/* Hero */}
                <section className="bg-gradient-to-br from-[#3d1f0f] via-[#5c2c12] to-[#8B4513] dark-hero py-20 px-4">
                    <div className="max-w-6xl mx-auto">
                        <nav className="text-sm text-orange-200 mb-6 flex gap-2 items-center flex-wrap">
                            <Link href="/" className="hover:text-white transition-colors">Home</Link>
                            <span>›</span>
                            <span className="text-white font-medium">Delhi NCR</span>
                        </nav>
                        <div className="flex items-start gap-4 mb-6">
                            <span className="text-5xl" aria-hidden="true">🏛️</span>
                            <div>
                                <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                                    Terracotta Tiles<br />
                                    <span className="text-orange-300">Delhi NCR</span>
                                </h1>
                                <p className="text-orange-200 text-lg mt-2 font-medium">#1 Clay Tile Supplier — Delhi, Gurgaon &amp; Noida</p>
                            </div>
                        </div>
                        <p className="text-xl text-orange-100 max-w-3xl leading-relaxed mb-8">
                            India&apos;s finest terracotta tiles delivered to Delhi NCR. From exposed wirecut bricks for Cyber City campuses to handmade clay tiles for Lutyens bungalows — UrbanClay powers Delhi&apos;s most ambitious architectural projects.
                        </p>
                        <div className="flex flex-wrap gap-4 text-sm">
                            {['From ₹45/sqft', '3–5 Day NCR Delivery', 'Delhi Architects', 'LEED-Ready Products', 'Free Samples'].map(tag => (
                                <span key={tag} className="bg-white/15 backdrop-blur-sm border border-white/20 px-4 py-2 rounded-full font-medium">{tag}</span>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Products Grid */}
                <section className="py-20 px-4 bg-[#faf8f5]">
                    <div className="max-w-6xl mx-auto">
                        <h2 className="text-3xl md:text-4xl font-bold text-[#2A1E16] mb-4 text-center">
                            Products — Delivered to Delhi NCR
                        </h2>
                        <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
                            All products dispatched same day from our warehouse. 3–5 day delivery across Delhi, Gurgaon, Noida, Faridabad &amp; Ghaziabad.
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

                {/* Why Delhi Loves UrbanClay */}
                <section className="py-20 px-4 bg-white">
                    <div className="max-w-6xl mx-auto">
                        <h2 className="text-3xl md:text-4xl font-bold text-[#2A1E16] mb-12 text-center">
                            Why Delhi NCR Architects Choose UrbanClay
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {[
                                { icon: '🌡️', title: 'Built for Delhi\'s Climate', desc: 'Extreme Delhi summers (45°C) and cold winters (−2°C) are handled by kiln-fired terracotta. Natural thermal mass keeps homes cooler by 4–6°C without AC.' },
                                { icon: '🏗️', title: 'LEED / IGBC Documentation', desc: 'Full documentation for Regional Materials credits. Delhi\'s green building projects trust our material certifications for IGBC and LEED rating.' },
                                { icon: '🚚', title: '3–5 Day NCR Delivery', desc: 'Mumbai warehouse stocks all SKUs. Order today, dispatched same day, delivered to any Delhi NCR address in 3–5 business days.' },
                                { icon: '🏛️', title: 'Heritage & Modern Both', desc: 'From Lutyens Delhi bungalow restorations to Cyber City tech park exteriors — our range covers every Delhi architectural style.' },
                                { icon: '📐', title: 'Free Project Sampling', desc: '6–8 curated samples delivered to your Delhi studio. Includes installation guide and specification sheets for IGBC projects.' },
                                { icon: '💬', title: 'Delhi Architect Network', desc: 'Architects, designers and builders across NCR are active customers. Join for trade pricing and priority project support.' },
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
                            Serving All Delhi NCR Areas
                        </h2>
                        <div className="flex flex-wrap gap-3 justify-center">
                            {CLASSIC_DELHI_AREAS.map((area) => (
                                <span key={area} className="bg-white border border-orange-200 text-[#5c2c12] px-4 py-2 rounded-full text-sm font-medium shadow-sm hover:bg-orange-50 transition-colors">
                                    {area}
                                </span>
                            ))}
                        </div>
                        <p className="text-center text-gray-500 text-sm mt-6">
                            + All Delhi Municipal Corporation, NDMC and NCR districts. Same delivery rates across the region.
                        </p>
                    </div>
                </section>

                {/* Lead Capture */}
                <section className="py-16 px-4 bg-white">
                    <div className="max-w-2xl mx-auto">
                        <LeadCapture
                            city="Delhi NCR"
                            category="terracotta"
                            title="Get Delhi NCR Price List + Free Sample Box"
                            subtitle="Delivered to your Delhi / Gurgaon / Noida studio within 3–5 business days. Free for architects & interior designers."
                        />
                    </div>
                </section>

                {/* FAQ */}
                <section className="py-20 px-4 bg-[#faf8f5]">
                    <div className="max-w-4xl mx-auto">
                        <h2 className="text-3xl font-bold text-[#2A1E16] mb-10 text-center">
                            Delhi NCR FAQ — Terracotta Tiles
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
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Order for Your Delhi Project?</h2>
                        <p className="text-orange-100 text-lg mb-8">Call us or WhatsApp. Response within 2 hours. 3–5 day delivery across all NCR areas.</p>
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
