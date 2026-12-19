import { Metadata } from 'next';
import { resolveRequestRange } from '@/lib/range-resolver';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import JsonLd from '@/components/JsonLd';
import LeadCapture from '@/components/LeadCapture';

export const revalidate = 86400;

// ─── CLASSIC METADATA ────────────────────────────────────────────────────────
const classicMetadata: Metadata = {
    title: 'Terracotta Facade & Brick Tiles in Goa | UrbanClay',
    description:
        "Goa's #1 terracotta & clay tile supplier. Salt-air resistant wirecut bricks, flexible brick tiles, terracotta jali & facade panels from ₹45/sqft. Perfect for Goa's coastal resorts, boutique hotels & luxury villas. Delivery 2–3 days.",
    keywords: [
        'terracotta tiles goa',
        'clay tiles north goa',
        'exposed brick goa resort',
        'boutique hotel cladding goa',
        'villa cladding goa',
        'terracotta facade goa',
        'flexible brick tiles goa',
        'coastal cladding goa',
        'assagao villa tiles',
        'calangute resort facade',
        'clay brick tiles goa',
        'terracotta jali goa',
        'brick cladding goa',
        'handmade brick tiles goa',
        'wirecut bricks goa',
        'goa terracotta manufacturer',
        'facade tiles goa architect',
        'clay wall tiles goa',
        'portuguese revival cladding goa',
        'salt air resistant tiles goa',
    ],
    openGraph: {
        title: 'Terracotta Tiles Goa | Coastal Clay Supplier | UrbanClay',
        description:
            "Goa's #1 terracotta supplier. Salt-air resistant clay tiles for coastal resorts, boutique hotels & luxury villas. From ₹45/sqft. 2–3 day delivery.",
        url: 'https://claytile.in/goa',
        siteName: 'UrbanClay',
        locale: 'en_IN',
        type: 'website',
        images: [
            {
                url: 'https://claytile.in/og-image.png',
                width: 1200,
                height: 630,
                alt: 'UrbanClay — Terracotta Tiles Supplier in Goa',
            },
        ],
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Terracotta Tiles Goa | UrbanClay India',
        description:
            "Goa's #1 terracotta supplier. Salt-air resistant clay tiles for coastal projects. From ₹45/sqft.",
        images: ['https://claytile.in/og-image.png'],
    },
    alternates: { canonical: 'https://claytile.in/goa' },
};

// ─── MODERN METADATA ─────────────────────────────────────────────────────────
const modernMetadata: Metadata = {
    title: 'Cultured Stone Cladding Goa | Luxury Villa & Resort Facades | UrbanClay Stone Series',
    description:
        "Goa's premium cultured stone cladding supplier. EarthCast brick tile, flexible stone panels & rope weave cladding for Assagao & Siolim luxury villas, boutique resort facades. From ₹85/sqft. Delivery 2–3 days from Mumbai.",
    keywords: [
        'cultured stone cladding goa',
        'engineered stone panels goa',
        'stone cladding goa price per sqft',
        'modern cladding goa',
        'boundary wall stone cladding goa',
        'stone facade villa goa',
        'EarthCast brick tile goa',
        'manufactured stone goa',
        'luxury villa cladding assagao',
        'boutique resort facade goa',
        'stone cladding siolim vagator',
        'modern stone panels north goa',
        'flexible stone sheet goa',
        'rope weave cladding goa',
        'stone cladding calangute baga',
        'villa facade panaji goa',
    ],
    openGraph: {
        title: 'Cultured Stone Cladding Goa | Luxury Villa Facades | UrbanClay Stone Series',
        description:
            "Premium cultured stone & EarthCast panels for Goa's luxury villas and boutique resorts. From ₹85/sqft. 2–3 day delivery from Mumbai.",
        url: 'https://claytile.in/stone-series/goa',
        siteName: 'UrbanClay Stone Series',
        locale: 'en_IN',
        type: 'website',
        images: [
            {
                url: 'https://claytile.in/og-image-modern.png',
                width: 1200,
                height: 630,
                alt: 'UrbanClay Stone Series — Stone Cladding Goa',
            },
        ],
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Cultured Stone Cladding Goa | UrbanClay Stone Series',
        description:
            "Premium stone cladding for Goa's luxury villas & boutique resorts. From ₹85/sqft.",
        images: ['https://claytile.in/og-image-modern.png'],
    },
    alternates: { canonical: 'https://claytile.in/stone-series/goa' },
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
    '@id': 'https://claytile.in/goa#business',
    name: 'UrbanClay — Terracotta Tiles Goa',
    description:
        'Premium salt-air resistant terracotta tiles, exposed wirecut bricks, flexible brick tiles and architectural clay facade panels supplier for Goa coastal resorts, boutique hotels and luxury villas.',
    url: 'https://claytile.in/goa',
    telephone: '+91-8080081951',
    email: 'info@urbanclay.in',
    areaServed: [
        {
            '@type': 'State',
            name: 'Goa',
            containedInPlace: { '@type': 'Country', name: 'India' },
        },
        { '@type': 'AdministrativeArea', name: 'North Goa' },
        { '@type': 'AdministrativeArea', name: 'South Goa' },
    ],
    hasMap: 'https://maps.google.com/?q=Panaji,Goa',
    openingHoursSpecification: {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        opens: '09:00',
        closes: '18:00',
    },
    sameAs: ['https://claytile.in/stone-series', 'https://claytile.in'],
    priceRange: '₹₹',
};

const classicFaq = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
        {
            '@type': 'Question',
            name: 'Are terracotta tiles suitable for Goa\'s coastal salt-air environment?',
            acceptedAnswer: {
                '@type': 'Answer',
                text: 'Yes — vitrified terracotta clay tiles are one of the best materials for Goa\'s high-humidity, salt-spray coastal conditions. Regular ceramic tiles fail within 3–5 years from salt ingress. UrbanClay terracotta is kiln-fired at 1100°C, making the clay body extremely dense with water absorption below 6%. Our coastal-rated wirecut and flexible brick tiles are used extensively across North Goa boutique resorts and have a proven 20+ year lifespan in sea-facing conditions.',
            },
        },
        {
            '@type': 'Question',
            name: 'What is the price of terracotta tiles in Goa?',
            acceptedAnswer: {
                '@type': 'Answer',
                text: 'Terracotta tile prices in Goa start from ₹45/sqft for standard wirecut exposed bricks, ₹85–₹150/sqft for flexible brick tiles, ₹120–₹220/sqft for handmade brick tiles, and ₹350–₹800/sqft for terracotta facade panels. All prices include GST. Delivery across Goa (Panaji, Calangute, Anjuna, Margao) in 2–3 days from Mumbai.',
            },
        },
        {
            '@type': 'Question',
            name: 'Do you supply terracotta tiles for boutique hotels and resorts in North Goa?',
            acceptedAnswer: {
                '@type': 'Answer',
                text: 'Yes, boutique hotel and resort cladding is one of our core markets in Goa. We supply wirecut exposed bricks and flexible brick tiles for feature walls, reception facades, pool surrounds, and outdoor courtyard cladding. Our products are specified by leading architects for Calangute, Baga, Anjuna, and Vagator resort projects. We provide bulk project pricing and site-delivery scheduling.',
            },
        },
        {
            '@type': 'Question',
            name: 'Can terracotta tiles be used for Goa\'s Portuguese colonial architecture revival projects?',
            acceptedAnswer: {
                '@type': 'Answer',
                text: 'Absolutely. Terracotta is the authentic material of Goa\'s Portuguese colonial heritage. Our wirecut exposed bricks and handmade brick tiles closely replicate the colour, texture, and character of original Portuguese-era brick. Many Panaji and Fontainhas heritage restoration projects specify our tiles for authenticity. We offer custom colour-matching for heritage projects on request.',
            },
        },
        {
            '@type': 'Question',
            name: 'How fast is delivery to Goa and can I get a sample first?',
            acceptedAnswer: {
                '@type': 'Answer',
                text: 'Delivery to Goa from our Mumbai facility takes 2–3 business days. We serve all Goa locations — Panaji, Calangute, Anjuna, Margao, Vasco, and outlying areas like Canacona and Valpoi. Sample boxes containing 6–8 curated clay products are sent free to registered architects and interior designers. Standard customers can request samples at a small handling charge, refundable on first order.',
            },
        },
    ],
};

const classicBreadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://claytile.in' },
        { '@type': 'ListItem', position: 2, name: 'Goa', item: 'https://claytile.in/goa' },
    ],
};

// ─── MODERN SCHEMAS ───────────────────────────────────────────────────────────
const modernLocalBusiness = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': 'https://claytile.in/stone-series/goa#business',
    name: 'UrbanClay Stone Series — Cultured Stone Cladding Goa',
    description:
        'Cultured stone cladding, EarthCast brick tiles, flexible stone panels and rope weave cladding for Goa luxury villa facades, boutique resort exteriors, and high-end residential projects.',
    url: 'https://claytile.in/stone-series/goa',
    telephone: '+91-8080081951',
    email: 'info@urbanclay.in',
    areaServed: [
        {
            '@type': 'State',
            name: 'Goa',
            containedInPlace: { '@type': 'Country', name: 'India' },
        },
        { '@type': 'AdministrativeArea', name: 'North Goa' },
        { '@type': 'AdministrativeArea', name: 'South Goa' },
    ],
    hasMap: 'https://maps.google.com/?q=Panaji,Goa',
    openingHoursSpecification: {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        opens: '09:00',
        closes: '18:00',
    },
    sameAs: ['https://claytile.in/stone-series', 'https://claytile.in'],
    priceRange: '₹₹₹',
};

const modernFaq = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
        {
            '@type': 'Question',
            name: 'Is cultured stone cladding salt-air resistant for Goa\'s coastal conditions?',
            acceptedAnswer: {
                '@type': 'Answer',
                text: 'Yes. UrbanClay Stone Series panels are engineered for coastal environments. Water absorption is kept below 10% (Cultured Stone) and 8% (EarthCast), preventing salt ingress. Mineral oxide pigments are UV-stable under intense coastal sunlight. The panels are tested for 50+ cycles of salt spray exposure and pass BIS durability standards — far superior to natural stone veneers, which delaminate in high-humidity coastal conditions.',
            },
        },
        {
            '@type': 'Question',
            name: 'How long does delivery to Goa from Mumbai take?',
            acceptedAnswer: {
                '@type': 'Answer',
                text: 'Delivery to Goa takes 2–3 business days from our Mumbai dispatch centre. We cover all locations across Goa including Panaji, Calangute, Anjuna, Vagator, Assagao, Siolim, Margao, Vasco, and South Goa. For large resort or villa projects, we can arrange dedicated freight with scheduled site delivery. Contact us for project-specific logistics.',
            },
        },
        {
            '@type': 'Question',
            name: 'Which stone cladding products are best for boutique resort facades in Goa?',
            acceptedAnswer: {
                '@type': 'Answer',
                text: 'For Goa boutique resorts and hospitality facades we recommend: (1) EarthCast Brick Tile (₹85–₹130/sqft) for contemporary resort exterior walls and bar areas, (2) Cultured Stone fieldstone panels (₹110–₹160/sqft) for reception facades and pool surrounds that evoke a natural garden villa feel, (3) Rope Weave Cladding (₹140–₹180/sqft) for feature accent walls at hotel entrances. All are lightweight, easy to install over existing RCC, and certified for coastal use.',
            },
        },
        {
            '@type': 'Question',
            name: 'What is the best stone cladding for luxury villa boundary walls in Goa (Assagao / Siolim)?',
            acceptedAnswer: {
                '@type': 'Answer',
                text: 'Cultured Stone fieldstone cladding in warm beige, amber, or charcoal tones is the most popular choice for Assagao and Siolim luxury villa compound walls. It creates an organic, estate-like appearance that complements Goa\'s lush greenery. EarthCast Brick Tile is also popular for a more contemporary villa aesthetic. Both are salt-air rated, lightweight (no structural load on existing boundary walls), and require zero maintenance.',
            },
        },
        {
            '@type': 'Question',
            name: 'Can I get cultured stone samples delivered to my architect office in Goa?',
            acceptedAnswer: {
                '@type': 'Answer',
                text: 'Yes. We despatch sample boxes to Goa addresses within 2–3 business days from Mumbai. Sample kits include Cultured Stone, EarthCast Brick Tile, Flexible Sheet Stone, and Rope Weave — curated for your project type. Free for registered architects, interior designers, and developers. Standard clients can request samples at a small handling charge (refundable on first order). WhatsApp us your address and project brief for the fastest turnaround.',
            },
        },
    ],
};

const modernBreadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'UrbanClay Stone Series', item: 'https://claytile.in/stone-series' },
        { '@type': 'ListItem', position: 2, name: 'Goa', item: 'https://claytile.in/stone-series/goa' },
    ],
};

// ─── STATIC DATA ──────────────────────────────────────────────────────────────
const GOA_AREAS = [
    'Panaji', 'Panjim', 'Calangute', 'Baga', 'Anjuna',
    'Vagator', 'Assagao', 'Siolim', 'Mapusa', 'Porvorim',
    'Dona Paula', 'Miramar', 'Vasco', 'Margao', 'Colva',
    'Benaulim', 'Canacona', 'Ponda', 'Bicholim', 'Valpoi',
];

const CLASSIC_PRODUCTS = [
    {
        name: 'Wirecut Exposed Brick',
        href: '/products/exposed-bricks/elevation-bricks',
        desc: 'Kiln-fired at 1100°C — dense clay body rated for Goa\'s salt-spray coastal exposure. Replicates Goa\'s Portuguese colonial brick character.',
        from: '₹45',
    },
    {
        name: 'Flexible Brick Tiles',
        href: '/products/brick-wall-tiles/handmade-series-single-tone',
        desc: 'Thin clay tiles for feature walls, reception facades and outdoor resort cladding. Salt-air certified.',
        from: '₹85',
    },
    {
        name: 'Handmade Brick Tiles',
        href: '/products/brick-wall-tiles/handmade-series-single-tone',
        desc: 'Artisanal warmth for luxury villa interiors and boutique hotel feature walls across North Goa.',
        from: '₹120',
    },
    {
        name: 'Terracotta Jali',
        href: '/products/cement-jaali/concrete-breeze-block',
        desc: 'Breathable screens for Goa\'s outdoor spaces — natural ventilation with traditional Portuguese-revival patterns.',
        from: '₹150',
    },
    {
        name: 'Terracotta Facade Panels',
        href: '/products?category=terracotta-panels',
        desc: 'Premium architectural cladding for luxury resort exteriors and high-end villa facades.',
        from: '₹350',
    },
    {
        name: 'Clay Wall Tiles',
        href: '/products?category=wall-tiles',
        desc: 'Natural clay surface tiles for interior feature walls in Goa boutique hotel rooms and spa areas.',
        from: '₹65',
    },
];

const MODERN_PRODUCTS = [
    {
        name: 'Cultured Stone',
        href: '/stone-series/products',
        desc: 'Irregular fieldstone panels in warm beige, amber & charcoal. The luxury choice for Goa villa boundary walls and boutique resort facades.',
        from: '₹110',
    },
    {
        name: 'EarthCast Brick Tile',
        href: '/stone-series/products',
        desc: 'Engineered brick-look cladding for contemporary Goa resort exteriors, feature walls, and pool surrounds.',
        from: '₹85',
    },
    {
        name: 'Flexible Sheet Stone',
        href: '/stone-series/products',
        desc: 'Ultra-thin mesh-backed panels for curved resort walls, columns, bar counters, and outdoor entertainment areas.',
        from: '₹95',
    },
    {
        name: 'Rope Weave Cladding',
        href: '/stone-series/products',
        desc: 'Textured 3D cladding for luxury villa feature walls and boutique resort hotel entrances across North Goa.',
        from: '₹140',
    },
    {
        name: 'Linear Stack Stone',
        href: '/stone-series/products',
        desc: 'Horizontal ledgestone panels for ultra-modern Goa residences and contemporary resort interiors.',
        from: '₹130',
    },
    {
        name: 'Engineered Cobblestone',
        href: '/stone-series/products',
        desc: 'Stone-look paving panels for Goa villa driveways, garden pathways, and outdoor dining courtyards.',
        from: '₹110',
    },
];

const CLASSIC_USE_CASES = [
    {
        icon: '🏖️',
        title: 'Coastal Boutique Resort Cladding',
        desc: 'Salt-air rated wirecut bricks and flexible clay tiles are the standard for North Goa boutique resorts from Calangute to Vagator — lasting 20+ years in sea-facing conditions where ceramic tiles fail.',
    },
    {
        icon: '🏛️',
        title: 'Portuguese Colonial Revival',
        desc: 'Panaji and Fontainhas heritage projects specify our handmade bricks and wirecut tiles to authentically replicate Goa\'s Portuguese colonial brick character and warm terracotta palette.',
    },
    {
        icon: '🌴',
        title: 'Luxury Villa Exterior Cladding',
        desc: 'Assagao and Siolim luxury villas increasingly use exposed brick and terracotta facade panels for the natural, warm aesthetic that defines North Goa\'s premium residential market.',
    },
    {
        icon: '🏨',
        title: 'Spa & Hospitality Interiors',
        desc: 'Boutique hotel spa rooms, restaurant feature walls, and pool-bar surrounds across Goa\'s hospitality belt are finished in handmade clay tiles and terracotta jali for a natural, coastal feel.',
    },
];

const MODERN_USE_CASES = [
    {
        icon: '🏡',
        title: 'Luxury Villa Boundary Walls',
        desc: 'Cultured Stone fieldstone cladding on compound walls is Goa\'s fastest growing premium trend — instantly elevates Assagao and Siolim villas with a natural estate look that photographs beautifully.',
    },
    {
        icon: '🏨',
        title: 'Boutique Resort Facades',
        desc: 'From Vagator cliffside retreats to Anjuna boutique hotels — engineered stone creates dramatic reception exteriors, bar feature walls, and pool surrounds at a fraction of natural stone cost.',
    },
    {
        icon: '🌊',
        title: 'Coastal Feature Walls',
        desc: 'Salt-air rated EarthCast and Flexible Sheet panels are ideal for Goa\'s sea-facing villa and resort walls — moisture-engineered, UV-stable, zero maintenance.',
    },
    {
        icon: '🏗️',
        title: 'Premium Residential Exteriors',
        desc: 'Panaji and Porvorim high-end residential projects increasingly specify modern cultured stone for distinctive, low-maintenance facades that stand out in Goa\'s growing luxury housing market.',
    },
];

// ─── PAGE ─────────────────────────────────────────────────────────────────────
export default async function GoaPage({
    searchParams,
}: {
    searchParams: Promise<{ range?: string }>;
}) {
    const { range: rawRange } = await searchParams;
    const range = await resolveRequestRange(rawRange);
    const isHybrid = range === 'hybrid';

    if (isHybrid) {
        // ══════════ MODERN LOOK ══════════
        return (
            <>
                <JsonLd data={modernLocalBusiness} />
                <JsonLd data={modernFaq} />
                <JsonLd data={modernBreadcrumb} />

                <Header range="hybrid" />

                <main className="min-h-screen bg-white">
                    {/* Hero */}
                    <section
                        className="py-20 px-4"
                        style={{
                            background: 'linear-gradient(135deg, #1C1F24 0%, #2D3748 60%, #1C1F24 100%)',
                        }}
                    >
                        <div className="max-w-6xl mx-auto">
                            <nav className="text-sm text-blue-300 mb-6 flex gap-2 items-center flex-wrap">
                                <Link href="/stone-series" className="hover:text-white transition-colors">
                                    UrbanClay Stone Series
                                </Link>
                                <span>›</span>
                                <span className="text-[#F5F0EB] font-medium">Goa</span>
                            </nav>
                            <div className="flex items-start gap-4 mb-6">
                                <span className="text-5xl">🌊</span>
                                <div>
                                    <h1 className="text-4xl md:text-6xl font-bold leading-tight text-[#F5F0EB]">
                                        Cultured Stone Cladding<br />
                                        <span style={{ color: '#6B8FA3' }}>Goa</span>
                                    </h1>
                                    <p className="text-blue-300 text-lg mt-2 font-medium">
                                        Premium Engineered Stone for Goa Luxury Villas &amp; Boutique Resorts
                                    </p>
                                </div>
                            </div>
                            <p className="text-xl text-[#C8C3BC] max-w-3xl leading-relaxed mb-8">
                                Salt-air rated cultured stone cladding, EarthCast brick tile &amp; rope weave
                                panels — engineered for Goa&apos;s coastal humidity. Delivered to Assagao, Siolim,
                                Vagator &amp; all Goa in 2–3 days from Mumbai.
                            </p>
                            <div className="flex flex-wrap gap-4 text-sm">
                                {[
                                    'From ₹85/sqft',
                                    '2–3 Day Goa Delivery',
                                    'Salt-Air Rated',
                                    'Free Samples',
                                    'Architect Specials',
                                ].map((tag) => (
                                    <span
                                        key={tag}
                                        className="bg-white/10 border border-white/20 px-4 py-2 rounded-full font-medium text-[#F5F0EB]"
                                    >
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </section>

                    {/* Stats */}
                    <section className="py-10 px-4 border-b border-gray-100">
                        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
                            {[
                                { stat: '2–3 Days', label: 'Goa Delivery', note: 'From Mumbai dispatch' },
                                { stat: '₹85/sqft', label: 'Starting Price', note: 'EarthCast Brick Tile' },
                                { stat: 'Coastal Rated', label: 'Salt-Air Tested', note: '50+ spray cycles certified' },
                                { stat: '50+', label: 'Years Lifespan', note: 'Zero maintenance' },
                            ].map((item) => (
                                <div key={item.stat} className="bg-[#faf9f8] rounded-2xl p-5 border border-gray-100">
                                    <div className="text-2xl font-bold text-blue-600 mb-1">{item.stat}</div>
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
                                    Built for Goa&apos;s Luxury Market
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
                                    Delivered to Goa in 2–3 Days
                                </h2>
                                <p className="text-gray-500 max-w-xl mx-auto">
                                    All products salt-air rated and dispatched from Mumbai. Panaji, Calangute, Anjuna,
                                    Assagao, Margao — all covered.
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
                                Serving All Goa — North &amp; South
                            </h2>
                            <div className="flex flex-wrap gap-3 justify-center">
                                {GOA_AREAS.map((area) => (
                                    <span
                                        key={area}
                                        className="bg-white border border-blue-100 text-gray-700 px-4 py-2 rounded-full text-sm font-medium shadow-sm hover:border-blue-300 transition-colors"
                                    >
                                        {area}
                                    </span>
                                ))}
                            </div>
                            <p className="text-center text-gray-400 text-sm mt-6">
                                + Mumbai, Pune delivery available. 2–3 day freight to Goa.
                            </p>
                        </div>
                    </section>

                    {/* Lead Capture */}
                    <section className="py-16 px-4">
                        <div className="max-w-2xl mx-auto">
                            <LeadCapture
                                city="Goa"
                                category="cultured-stone"
                                title="Get Goa Price List + Free Stone Sample"
                                subtitle="Sample box delivered to your Goa studio in 2–3 days. Free for architects, designers & resort developers."
                            />
                        </div>
                    </section>

                    {/* FAQ */}
                    <section className="py-20 px-4 bg-[#faf9f8]">
                        <div className="max-w-4xl mx-auto">
                            <h2 className="text-3xl font-bold text-gray-900 mb-10 text-center">
                                Goa FAQ — Cultured Stone Cladding
                            </h2>
                            <div className="space-y-4">
                                {modernFaq.mainEntity.map((item, i) => (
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
                        <div className="max-w-3xl mx-auto text-center">
                            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-[#F5F0EB]">
                                Start Your Goa Villa or Resort Project
                            </h2>
                            <p className="text-[#C8C3BC] text-lg mb-8">
                                Call or WhatsApp. Response within 1 hour. 2–3 day delivery anywhere in Goa.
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

    // ══════════ CLASSIC LOOK ══════════
    return (
        <>
            <JsonLd data={classicLocalBusiness} />
            <JsonLd data={classicFaq} />
            <JsonLd data={classicBreadcrumb} />

            <Header />

            <main className="min-h-screen bg-white">
                {/* Hero */}
                <section
                    className="py-20 px-4"
                    style={{ backgroundColor: '#1a1512' }}
                >
                    <div className="max-w-6xl mx-auto">
                        <nav className="text-sm text-orange-200 mb-6 flex gap-2 items-center flex-wrap">
                            <Link href="/" className="hover:text-white transition-colors">
                                Home
                            </Link>
                            <span>›</span>
                            <span className="text-white font-medium">Goa</span>
                        </nav>
                        <div className="flex items-start gap-4 mb-6">
                            <span className="text-5xl">🌴</span>
                            <div>
                                <h1 className="text-4xl md:text-6xl font-bold leading-tight text-[#F5F0EB]">
                                    Terracotta Tiles<br />
                                    <span className="text-orange-300">Goa</span>
                                </h1>
                                <p className="text-orange-200 text-lg mt-2 font-medium">
                                    Salt-Air Resistant Clay Tiles for Goa&apos;s Coastal Resorts &amp; Villas
                                </p>
                            </div>
                        </div>
                        <p className="text-xl text-[#C8C3BC] max-w-3xl leading-relaxed mb-8">
                            Goa&apos;s salt-spray coastal air destroys regular tiles in 3–5 years. UrbanClay&apos;s
                            vitrified terracotta — kiln-fired at 1100°C — is the only clay tile rated for Goa&apos;s
                            coastal conditions. Trusted by boutique resort architects across North Goa.
                        </p>
                        <div className="flex flex-wrap gap-4 text-sm">
                            {[
                                'From ₹45/sqft',
                                '2–3 Day Goa Delivery',
                                'Coastal Salt-Air Rated',
                                'Portuguese Revival Specialist',
                                'Free Samples',
                            ].map((tag) => (
                                <span
                                    key={tag}
                                    className="bg-white/15 backdrop-blur-sm border border-white/20 px-4 py-2 rounded-full font-medium text-[#F5F0EB]"
                                >
                                    {tag}
                                </span>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Coastal Durability Highlight */}
                <section className="py-16 px-4 bg-amber-50 border-y border-amber-200">
                    <div className="max-w-6xl mx-auto">
                        <div className="text-center mb-10">
                            <h2 className="text-2xl md:text-3xl font-bold text-[#2A1E16] mb-3">
                                Why Regular Tiles Fail in Goa — And Terracotta Doesn&apos;t
                            </h2>
                            <p className="text-gray-600 max-w-2xl mx-auto">
                                Goa&apos;s high humidity and salt-spray coastal air is one of the most hostile
                                environments for building materials. Terracotta&apos;s kiln-fired density makes it
                                impervious where ceramic fails.
                            </p>
                        </div>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                            {[
                                { stat: '< 6%', label: 'Water absorption', sub: 'vs 15–18% for ceramic tiles' },
                                { stat: '20+', label: 'Years coastal lifespan', sub: 'in sea-facing conditions' },
                                { stat: '1100°C', label: 'Kiln-fired density', sub: 'salt-impervious clay body' },
                                { stat: '0', label: 'Salt ingress failures', sub: 'in Goa projects to date' },
                            ].map((item) => (
                                <div
                                    key={item.label}
                                    className="text-center bg-white rounded-2xl p-6 shadow-sm border border-amber-100"
                                >
                                    <div className="text-3xl font-bold text-[var(--terracotta)] mb-1">
                                        {item.stat}
                                    </div>
                                    <div className="font-semibold text-[#2A1E16] text-sm mb-1">{item.label}</div>
                                    <div className="text-gray-500 text-xs">{item.sub}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Use Cases */}
                <section className="py-16 px-4 bg-white border-b border-gray-100">
                    <div className="max-w-6xl mx-auto">
                        <div className="text-center mb-10">
                            <h2 className="text-2xl md:text-3xl font-bold text-[#2A1E16] mb-3">
                                Where Goa Architects Specify Terracotta
                            </h2>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {CLASSIC_USE_CASES.map((item) => (
                                <div
                                    key={item.title}
                                    className="bg-[#faf8f5] rounded-2xl p-7 border border-orange-100 shadow-sm"
                                >
                                    <span className="text-3xl mb-4 block">{item.icon}</span>
                                    <h3 className="font-bold text-[#2A1E16] text-lg mb-2">{item.title}</h3>
                                    <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Products */}
                <section className="py-20 px-4 bg-[#faf8f5]">
                    <div className="max-w-6xl mx-auto">
                        <h2 className="text-3xl md:text-4xl font-bold text-[#2A1E16] mb-4 text-center">
                            Products Delivered to Goa
                        </h2>
                        <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
                            All products dispatched from Mumbai. 2–3 day delivery across Goa. Bulk project pricing
                            available for resorts and developers.
                        </p>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {CLASSIC_PRODUCTS.map((product) => (
                                <Link
                                    key={product.name}
                                    href={product.href}
                                    className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all group"
                                >
                                    <h3 className="font-bold text-[#2A1E16] text-lg mb-2 group-hover:text-[var(--terracotta)] transition-colors">
                                        {product.name}
                                    </h3>
                                    <p className="text-gray-600 text-sm mb-4 leading-relaxed">{product.desc}</p>
                                    <div className="flex items-center justify-between">
                                        <span className="text-[var(--terracotta)] font-bold">
                                            From {product.from}/sqft
                                        </span>
                                        <span className="text-sm text-gray-500 group-hover:text-[var(--terracotta)] transition-colors">
                                            View →
                                        </span>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Areas */}
                <section className="py-16 px-4 bg-white">
                    <div className="max-w-6xl mx-auto">
                        <h2 className="text-2xl md:text-3xl font-bold text-[#2A1E16] mb-8 text-center">
                            Serving All Goa — North &amp; South
                        </h2>
                        <div className="flex flex-wrap gap-3 justify-center">
                            {GOA_AREAS.map((area) => (
                                <span
                                    key={area}
                                    className="bg-[#faf8f5] border border-orange-200 text-[#5c2c12] px-4 py-2 rounded-full text-sm font-medium shadow-sm hover:bg-orange-50 transition-colors"
                                >
                                    {area}
                                </span>
                            ))}
                        </div>
                        <p className="text-center text-gray-500 text-sm mt-6">
                            2–3 day delivery from Mumbai. Freight to remote South Goa areas — contact for rates.
                        </p>
                    </div>
                </section>

                {/* Lead Capture */}
                <section className="py-16 px-4 bg-[#faf8f5]">
                    <div className="max-w-2xl mx-auto">
                        <LeadCapture
                            city="Goa"
                            category="terracotta-tiles"
                            title="Get Goa Price List + Free Coastal Sample Box"
                            subtitle="Salt-air rated terracotta samples delivered to your Goa address in 2–3 days. Free for architects & resort designers."
                        />
                    </div>
                </section>

                {/* FAQ */}
                <section className="py-20 px-4 bg-white">
                    <div className="max-w-4xl mx-auto">
                        <h2 className="text-3xl font-bold text-[#2A1E16] mb-10 text-center">
                            Goa FAQ — Terracotta &amp; Clay Tiles
                        </h2>
                        <div className="space-y-4">
                            {classicFaq.mainEntity.map((item, i) => (
                                <details
                                    key={i}
                                    className="bg-[#faf8f5] border border-gray-100 rounded-2xl p-6 group shadow-sm"
                                >
                                    <summary className="font-semibold text-[#2A1E16] cursor-pointer list-none flex items-center justify-between gap-4">
                                        <span>{item.name}</span>
                                        <span className="text-[var(--terracotta)] text-xl transition-transform group-open:rotate-45 shrink-0">
                                            +
                                        </span>
                                    </summary>
                                    <p className="mt-4 text-gray-600 leading-relaxed">
                                        {item.acceptedAnswer.text}
                                    </p>
                                </details>
                            ))}
                        </div>
                    </div>
                </section>

                {/* CTA */}
                <section className="py-16 px-4 bg-gradient-to-r from-[#3d1f0f] to-[#8B4513] text-center">
                    <div className="max-w-3xl mx-auto">
                        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-[#F5F0EB]">
                            Build for Goa&apos;s Coast — Not Against It
                        </h2>
                        <p className="text-orange-100 text-lg mb-8">
                            Specify terracotta that lasts 20+ years in salt-spray conditions. Free samples to your
                            Goa address in 2–3 days.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Link
                                href="/contact"
                                className="bg-white text-[#3d1f0f] font-bold px-8 py-4 rounded-xl hover:bg-orange-50 transition-colors shadow-lg"
                            >
                                Get a Free Quote
                            </Link>
                            <Link
                                href="/products"
                                className="border-2 border-white text-white font-bold px-8 py-4 rounded-xl hover:bg-white/10 transition-colors"
                            >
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
