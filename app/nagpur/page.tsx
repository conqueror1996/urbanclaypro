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

// ─── Schemas: Classic Look ───────────────────────────────────────────────────

const classicLocalBusinessSchema = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': 'https://claytile.in/nagpur#business',
    name: 'UrbanClay — Terracotta Tiles Nagpur',
    description: 'Premium heat-resistant terracotta tiles, exposed brick, flexible clay tiles and architectural facade panels supplier serving Nagpur and Vidarbha region.',
    url: 'https://claytile.in/nagpur',
    telephone: '+91-8080081951',
    email: 'info@urbanclay.in',
    areaServed: [
        { '@type': 'City', name: 'Nagpur', containedInPlace: { '@type': 'State', name: 'Maharashtra', containedInPlace: { '@type': 'Country', name: 'India' } } },
        { '@type': 'AdministrativeArea', name: 'Vidarbha' },
    ],
    hasMap: 'https://maps.google.com/?q=Nagpur,Maharashtra',
    openingHoursSpecification: { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], opens: '09:00', closes: '18:00' },
    sameAs: ['https://claytile.in/stone-series', 'https://claytile.in'],
    priceRange: '₹₹',
};

const classicFaqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
        { '@type': 'Question', name: 'Are terracotta tiles suitable for Nagpur\'s extreme heat (48°C+)?', acceptedAnswer: { '@type': 'Answer', text: 'Yes — terracotta is one of the best materials for Nagpur\'s extreme heat. The natural clay composition provides high thermal mass, keeping building interiors 6-8°C cooler than concrete in summer. This is passive cooling — no additional energy cost. Our tiles are tested for temperatures up to 1100°C in the kiln, making 48°C surface temperatures negligible.' } },
        { '@type': 'Question', name: 'What is the price of terracotta tiles in Nagpur?', acceptedAnswer: { '@type': 'Answer', text: 'Terracotta tiles in Nagpur start from ₹45/sqft for standard wirecut bricks. Flexible brick tiles range from ₹65-₹100/sqft and premium facade panels go up to ₹180/sqft. All prices include GST. Delivery across Nagpur and Vidarbha in 2-3 days.' } },
        { '@type': 'Question', name: 'Do you deliver to Wardha, Amravati, Akola from Nagpur?', acceptedAnswer: { '@type': 'Answer', text: 'Yes! We serve the entire Vidarbha region. Nagpur orders ship within 24 hours; surrounding districts like Wardha, Amravati, Akola, and Chandrapur receive delivery in 2-4 days. Freight charges apply for outer districts — contact us for exact rates.' } },
        { '@type': 'Question', name: 'Which terracotta products are most popular in Nagpur?', acceptedAnswer: { '@type': 'Answer', text: 'In Nagpur, our most popular products are: (1) Wirecut Exposed Bricks for residential bungalows along Civil Lines and Wardha Road, (2) Terracotta Jali for breeze block screens that allow airflow in the extreme heat, (3) Flexible Brick Tiles for feature walls in commercial spaces in Sitabuldi and Dharampeth. All these contribute to passive cooling in Nagpur\'s climate.' } },
        { '@type': 'Question', name: 'Can I get a sample of terracotta tiles delivered to Nagpur?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. We provide a curated sample box of 6-8 products delivered to your Nagpur address within 2-3 business days. Free for registered architects and interior designers. Standard customers can request samples at a small handling charge refundable on first order.' } },
    ]
};

const classicServiceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Terracotta Tile Supply — Nagpur',
    provider: { '@id': 'https://claytile.in/nagpur#business' },
    areaServed: { '@type': 'City', name: 'Nagpur' },
    serviceType: 'Architectural Clay & Terracotta Products Supply',
    description: 'Supply of heat-resistant terracotta tiles, exposed wirecut bricks, flexible brick tiles, terracotta jali and facade panels for residential and commercial projects across Nagpur and Vidarbha.',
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
        { '@type': 'ListItem', position: 3, name: 'Nagpur', item: 'https://claytile.in/nagpur' },
    ]
};

// ─── Schemas: Modern Look ────────────────────────────────────────────────────

const modernLocalBusinessSchema = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': 'https://claytile.in/stone-series/nagpur#business',
    name: 'UrbanClay Stone Series — Cultured Stone Cladding Nagpur',
    description: 'Cultured stone cladding, EarthCast brick tiles, flexible stone panels and engineered stone facade systems for Nagpur architects, builders and developers. Serving Vidarbha\'s industrial and luxury residential market.',
    url: 'https://claytile.in/stone-series/nagpur',
    telephone: '+91-8080081951',
    email: 'info@urbanclay.in',
    areaServed: [
        { '@type': 'City', name: 'Nagpur', containedInPlace: { '@type': 'State', name: 'Maharashtra', containedInPlace: { '@type': 'Country', name: 'India' } } },
        { '@type': 'AdministrativeArea', name: 'Vidarbha' },
    ],
    hasMap: 'https://maps.google.com/?q=Nagpur,Maharashtra',
    openingHoursSpecification: { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], opens: '09:00', closes: '18:00' },
    sameAs: ['https://claytile.in/stone-series', 'https://claytile.in'],
    priceRange: '₹₹₹',
};

const modernFaqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
        { '@type': 'Question', name: 'What is the price of cultured stone cladding in Nagpur?', acceptedAnswer: { '@type': 'Answer', text: 'Cultured stone cladding prices in Nagpur start from ₹85/sqft for EarthCast Brick Tile, ₹95/sqft for Flexible Sheet Stone, and ₹110–₹160/sqft for Cultured Stone fieldstone panels. Rope Weave Cladding is ₹140–₹180/sqft. All prices include GST. Delivery to Nagpur in 2–3 days from our Maharashtra hub.' } },
        { '@type': 'Question', name: 'Can engineered stone cladding withstand Nagpur\'s 48°C summer heat?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. UrbanClay Stone Series panels are engineered to handle extreme thermal conditions. The mineral oxide pigments and reinforced concrete composite construction remain stable in temperatures far exceeding Nagpur\'s 48°C summer peaks. Unlike natural stone, there is no risk of thermal expansion cracking. The panels are tested to BS EN 13055 standards for high-temperature stability.' } },
        { '@type': 'Question', name: 'Is cultured stone cladding suitable for Civil Lines luxury villas in Nagpur?', acceptedAnswer: { '@type': 'Answer', text: 'Absolutely. Civil Lines, Dharampeth and Wardha Road\'s premium villa market increasingly demands European-inspired stone aesthetics. Our Cultured Stone fieldstone panels and Linear Stack Stone replicate the look of natural sandstone and limestone at a fraction of the cost and weight — ideal for Nagpur\'s luxury residential market.' } },
        { '@type': 'Question', name: 'Do you supply stone cladding for Nagpur\'s industrial and commercial projects?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. We regularly supply EarthCast Brick Tile and Flexible Sheet Stone to Nagpur\'s commercial buildings, industrial campuses in Butibori and Hingna MIDC, and IT parks along Wardha Road. The low-maintenance panels are ideal for high-traffic commercial facades that need to look premium year after year.' } },
        { '@type': 'Question', name: 'How quickly can I get stone cladding samples delivered to Nagpur?', acceptedAnswer: { '@type': 'Answer', text: 'Sample boxes are delivered to Nagpur addresses in 2–3 business days. Samples include Cultured Stone, EarthCast Brick Tile, Flexible Sheet, and Rope Weave — all curated for your project type. Free for registered architects, interior designers, and developers. Contact us via WhatsApp for fastest response.' } },
    ]
};

const modernBreadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'UrbanClay Stone Series', item: 'https://claytile.in/stone-series' },
        { '@type': 'ListItem', position: 2, name: 'Nagpur', item: 'https://claytile.in/stone-series/nagpur' },
    ]
};

// ─── Static data ─────────────────────────────────────────────────────────────

const NAGPUR_AREAS = [
    'Civil Lines', 'Dharampeth', 'Sitabuldi', 'Wardha Road', 'Amravati Road',
    'Hingna', 'Butibori', 'Koradi Road', 'Manewada', 'Besa',
    'Nandanvan', 'Trimurti Nagar', 'Ayodhya Nagar', 'Pratap Nagar', 'Laxmi Nagar',
    'Gaddigodam', 'Itwari', 'Kamptee', 'Kalmeshwar', 'Umred Road',
];

const CLASSIC_PRODUCTS = [
    { name: 'Wirecut Exposed Brick', href: '/products/exposed-bricks/elevation-bricks', desc: 'High thermal mass brick — ideal for Nagpur\'s extreme heat. Keeps interiors cool.', from: '₹45' },
    { name: 'Terracotta Jali', href: '/products/cement-jaali/concrete-breeze-block', desc: 'Breathable screens for Nagpur\'s courtyards and compound walls. Passive ventilation.', from: '₹120' },
    { name: 'Flexible Brick Tiles', href: '/products/brick-wall-tiles/handmade-series-single-tone', desc: 'Thin clay tiles for feature walls and modern interiors in Nagpur.', from: '₹65' },
    { name: 'Facade Panels', href: '/products?category=terracotta-panels', desc: 'Terracotta cladding that actively reduces surface heat load on walls.', from: '₹95' },
    { name: 'Handmade Brick Tiles', href: '/products/brick-wall-tiles/handmade-series-single-tone', desc: 'Artisanal warmth for luxury interiors in Civil Lines and Dharampeth.', from: '₹75' },
    { name: 'Mangalore Roof Tiles', href: '/products/mangalore-roof-tiles/pressed-series', desc: 'Traditional clay roof tiles — excellent insulation for Nagpur bungalows.', from: '₹55' },
];

const MODERN_PRODUCTS = [
    { name: 'Cultured Stone', href: '/stone-series/products', desc: 'Irregular fieldstone panels in warm beige, grey & amber — perfect for Civil Lines villas and compound boundaries.', from: '₹110' },
    { name: 'EarthCast Brick Tile', href: '/stone-series/products', desc: 'Engineered brick-look cladding for Nagpur\'s commercial facades and Wardha Road developments.', from: '₹85' },
    { name: 'Flexible Sheet Stone', href: '/stone-series/products', desc: 'Ultra-thin mesh-backed panels for curved walls, columns and industrial campus exteriors in Butibori.', from: '₹95' },
    { name: 'Rope Weave Cladding', href: '/stone-series/products', desc: 'Textured 3D cladding for luxury villa feature walls and boutique hospitality projects in Nagpur.', from: '₹140' },
    { name: 'Engineered Cobblestone', href: '/stone-series/products', desc: 'Paving-style stone panels for driveway entrances and compound pathways in Civil Lines and Dharampeth.', from: '₹110' },
    { name: 'Linear Stack Stone', href: '/stone-series/products', desc: 'Horizontal ledgestone panels for ultra-modern Nagpur residences and corporate campuses along Wardha Road.', from: '₹130' },
];

const MODERN_USE_CASES = [
    { icon: '🏡', title: 'Civil Lines Luxury Villas', desc: 'Cultured Stone fieldstone cladding on compound walls and entrance piers is Nagpur\'s fastest growing premium trend — instantly elevates Civil Lines and Dharampeth bungalows with a European estate look.' },
    { icon: '🏢', title: 'Wardha Road Commercial Facades', desc: 'EarthCast Brick Tile and Linear Stack Stone are the material of choice for Nagpur\'s premium commercial strip along Wardha Road — high-impact aesthetics with zero maintenance.' },
    { icon: '🏗️', title: 'Butibori & Hingna Industrial Campuses', desc: 'Modern stone cladding on factory offices and IT parks in Butibori MIDC and Hingna creates a professional, premium look that attracts tenants and clients.' },
    { icon: '🌡️', title: 'Extreme Heat — Engineered to Endure', desc: 'All UrbanClay Stone Series panels are tested for thermal stability at temperatures far beyond Nagpur\'s 48°C summer peak. Mineral oxide pigments resist UV fading and no thermal cracking, ever.' },
];

// ─── Metadata ─────────────────────────────────────────────────────────────────

export async function generateMetadata(
    { searchParams }: { searchParams: Promise<{ range?: string }> }
): Promise<Metadata> {
    const { range: rawRange } = await searchParams;
    const range = await resolveRequestRange(rawRange);
    if (range === 'hybrid') {
        return {
            title: 'Cultured Stone Cladding Nagpur | Engineered Stone Panels | UrbanClay Stone Series',
            description: "Nagpur's #1 cultured stone cladding supplier. EarthCast brick tile, flexible stone panels, manufactured stone from ₹85/sqft. For Civil Lines villas, Wardha Road commercial & Butibori industrial campuses. 2–3 day delivery.",
            keywords: [
                'cultured stone cladding nagpur',
                'engineered stone panels nagpur',
                'stone cladding nagpur price per sqft',
                'modern cladding nagpur',
                'boundary wall stone cladding nagpur',
                'stone facade villa nagpur',
                'EarthCast brick tile nagpur',
                'manufactured stone nagpur',
                'flexible stone sheet nagpur',
                'cultured stone civil lines nagpur',
                'stone cladding wardha road nagpur',
                'vidarbha stone cladding supplier',
                'nagpur stone facade architect',
                'butibori industrial cladding nagpur',
                'luxury villa stone nagpur',
                'stone panels nagpur price',
            ],
            openGraph: {
                title: 'Cultured Stone Cladding Nagpur | UrbanClay Stone Series',
                description: "Nagpur's #1 cultured stone & engineered stone cladding supplier. From ₹85/sqft. 2–3 day delivery across Vidarbha.",
                url: 'https://claytile.in/stone-series/nagpur',
                siteName: 'UrbanClay Stone Series',
                locale: 'en_IN',
                type: 'website',
                images: [{ url: 'https://claytile.in/og-image-modern.png', width: 1200, height: 630, alt: 'UrbanClay Stone Series — Stone Cladding Nagpur' }]
            },
            twitter: {
                card: 'summary_large_image',
                title: 'Cultured Stone Cladding Nagpur | UrbanClay',
                description: "Nagpur's #1 cultured stone & engineered stone cladding supplier. From ₹85/sqft.",
                images: ['https://claytile.in/og-image-modern.png']
            },
            alternates: { canonical: 'https://claytile.in/stone-series/nagpur' }
        };
    }
    return {
        title: "Terracotta Tiles Nagpur | Clay Facade & Exposed Brick | UrbanClay",
        description: "Nagpur's #1 terracotta & clay tile supplier. Heat-resistant exposed bricks, flexible clay tiles, terracotta jali, facade panels from ₹45/sqft. Best for Nagpur's extreme climate. Same-day dispatch.",
        keywords: [
            'terracotta tiles nagpur',
            'clay tiles nagpur',
            'exposed brick tiles nagpur',
            'terracotta facade nagpur',
            'heat resistant tiles nagpur',
            'flexible brick tiles nagpur',
            'terracotta jali nagpur',
            'brick cladding nagpur',
            'facade tiles nagpur',
            'clay wall tiles nagpur price',
            'wirecut bricks nagpur',
            'terracotta tiles civil lines nagpur',
            'terracotta tiles dharampeth nagpur',
            'terracotta tiles wardha road nagpur',
            'sustainable tiles nagpur',
            'passive cooling tiles nagpur',
            'architectural clay products nagpur',
            'vidarbha terracotta supplier',
            'clay facade panels nagpur',
            ...getRegionalEnterpriseKeywords('nagpur'),
        ],
        other: getRegionalGeoMeta('nagpur'),
        openGraph: {
            title: "Terracotta Tiles Nagpur | Heat-Resistant Clay Supplier | UrbanClay",
            description: "Nagpur's #1 terracotta supplier. Heat-resistant clay tiles perfect for 48°C summers. Exposed brick, flexible tiles, facade panels from ₹45/sqft. Same-day dispatch.",
            url: 'https://claytile.in/nagpur',
            siteName: 'UrbanClay',
            locale: 'en_IN',
            type: 'website',
            images: [{ url: 'https://claytile.in/og-image.png', width: 1200, height: 630, alt: 'UrbanClay — Terracotta Tiles Supplier in Nagpur' }]
        },
        twitter: {
            card: 'summary_large_image',
            title: "Terracotta Tiles Nagpur | UrbanClay India",
            description: "Nagpur's #1 terracotta supplier. Heat-resistant clay tiles for extreme climate. From ₹45/sqft.",
            images: ['https://claytile.in/og-image.png']
        },
        alternates: { canonical: 'https://claytile.in/nagpur' }
    };
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default async function NagpurPage(
    { searchParams }: { searchParams: Promise<{ range?: string }> }
) {
    const { range: rawRange } = await searchParams;
    const range = await resolveRequestRange(rawRange);

    if (range === 'hybrid') {
        return (
            <>
                <JsonLd data={modernLocalBusinessSchema} />
                <JsonLd data={modernFaqSchema} />
                <JsonLd data={modernBreadcrumbSchema} />

                <Header range="hybrid" />

                <main className="min-h-screen bg-white">
                    {/* Hero */}
                    <section className="py-20 px-4" style={{ backgroundColor: '#1C1F24' }}>
                        <div className="max-w-6xl mx-auto">
                            <nav className="text-sm text-blue-300 mb-6 flex gap-2 items-center flex-wrap">
                                <Link href="/stone-series" className="hover:text-white transition-colors">UrbanClay Stone Series</Link>
                                <span>›</span>
                                <span className="text-[#F5F0EB] font-medium">Nagpur</span>
                            </nav>
                            <div className="flex items-start gap-4 mb-6">
                                <span className="text-5xl">🏙️</span>
                                <div>
                                    <h1 className="text-4xl md:text-6xl font-bold leading-tight text-[#F5F0EB]">
                                        Cultured Stone Cladding<br />
                                        <span style={{ color: '#6B8FA3' }}>Nagpur</span>
                                    </h1>
                                    <p className="text-blue-300 text-lg mt-2 font-medium">Engineered Stone Panels for Vidarbha Architects & Builders</p>
                                </div>
                            </div>
                            <p className="text-xl text-[#C8C3BC] max-w-3xl leading-relaxed mb-8">
                                India&apos;s premium engineered stone supplier — now serving Nagpur&apos;s booming luxury villa, commercial and industrial campus market. Cultured Stone, EarthCast Brick Tile, Flexible Sheet panels delivered across Vidarbha in 2–3 days.
                            </p>
                            <div className="flex flex-wrap gap-4 text-sm">
                                {['From ₹85/sqft', '2–3 Day Vidarbha Delivery', 'Civil Lines Specialists', 'Free Samples', 'Architect Specials'].map(tag => (
                                    <span key={tag} className="bg-white/10 border border-white/20 px-4 py-2 rounded-full font-medium text-[#F5F0EB]">{tag}</span>
                                ))}
                            </div>
                        </div>
                    </section>

                    {/* Stats strip */}
                    <section className="py-10 px-4 border-b border-gray-100">
                        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
                            {[
                                { stat: '48°C', label: 'Heat Tested', note: 'Engineered for Vidarbha summers' },
                                { stat: '2–3 Days', label: 'Nagpur Delivery', note: 'Across Vidarbha region' },
                                { stat: '₹85/sqft', label: 'Starting Price', note: 'EarthCast Brick Tile' },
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
                                <span className="text-[10px] font-bold tracking-[0.2em] text-blue-500 uppercase">Applications</span>
                                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mt-2">Built for Nagpur&apos;s Projects</h2>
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
                                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2 mb-3">Delivered to Nagpur in 2–3 Days</h2>
                                <p className="text-gray-500 max-w-xl mx-auto">Civil Lines, Wardha Road, Butibori, Hingna — all Nagpur zones covered. Wardha, Amravati, Akola in 3–5 days.</p>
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
                            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8 text-center">Serving All Nagpur Areas & Vidarbha</h2>
                            <div className="flex flex-wrap gap-3 justify-center">
                                {NAGPUR_AREAS.map((area) => (
                                    <span key={area} className="bg-white border border-blue-100 text-gray-700 px-4 py-2 rounded-full text-sm font-medium shadow-sm hover:border-blue-300 transition-colors">
                                        {area}
                                    </span>
                                ))}
                            </div>
                            <p className="text-center text-gray-400 text-sm mt-6">+ Wardha, Amravati, Akola, Chandrapur, Yavatmal. 3–5 day delivery to outer Vidarbha.</p>
                        </div>
                    </section>

                    {/* Lead Capture */}
                    <section className="py-16 px-4">
                        <div className="max-w-2xl mx-auto">
                            <LeadCapture
                                city="Nagpur"
                                category="cultured-stone"
                                title="Get Nagpur Stone Cladding Price List + Free Sample"
                                subtitle="2–3 day delivery to your Nagpur office or site. Free for architects, interior designers & developers."
                            />
                        </div>
                    </section>

                    {/* FAQ */}
                    <section className="py-20 px-4 bg-[#faf9f8]">
                        <div className="max-w-4xl mx-auto">
                            <h2 className="text-3xl font-bold text-gray-900 mb-10 text-center">Nagpur FAQ — Stone Cladding</h2>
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
                        <div className="max-w-3xl mx-auto text-center">
                            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-[#F5F0EB]">Start Your Nagpur Project</h2>
                            <p className="text-[#C8C3BC] text-lg mb-8">Call or WhatsApp. Our team responds within 2 hours. Free samples delivered to Nagpur in 2–3 days.</p>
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

    // ── Classic Look (default) ────────────────────────────────────────────────
    return (
        <>
            <JsonLd data={classicLocalBusinessSchema} />
            <JsonLd data={classicFaqSchema} />
            <JsonLd data={classicServiceSchema} />
            <JsonLd data={classicBreadcrumbSchema} />
            <JsonLd data={generateEnterpriseClayFacadeGraph('nagpur')} />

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
                            <span className="text-white font-medium">Nagpur</span>
                        </nav>
                        <div className="flex items-start gap-4 mb-6">
                            <span className="text-5xl">🌞</span>
                            <div>
                                <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                                    Terracotta Tiles<br />
                                    <span className="text-orange-300">Nagpur</span>
                                </h1>
                                <p className="text-orange-200 text-lg mt-2 font-medium">India&apos;s Best Passive-Cooling Clay Tiles for Vidarbha</p>
                            </div>
                        </div>
                        <p className="text-xl text-orange-100 max-w-3xl leading-relaxed mb-8">
                            Nagpur summers hit 48°C. Terracotta is the only building material that fights back naturally — keeping interiors 6–8°C cooler without air conditioning. UrbanClay brings India&apos;s finest heat-resistant clay tiles to Nagpur.
                        </p>
                        <div className="flex flex-wrap gap-4 text-sm">
                            {['From ₹45/sqft', '2–3 Day Delivery', 'Passive Cooling Certified', 'Vidarbha Coverage', 'Free Samples'].map(tag => (
                                <span key={tag} className="bg-white/15 backdrop-blur-sm border border-white/20 px-4 py-2 rounded-full font-medium">{tag}</span>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Passive Cooling Highlight */}
                <section className="py-16 px-4 bg-amber-50 border-y border-amber-200">
                    <div className="max-w-6xl mx-auto">
                        <div className="text-center mb-10">
                            <h2 className="text-2xl md:text-3xl font-bold text-[#2A1E16] mb-3">
                                Why Terracotta is Perfect for Nagpur&apos;s Climate
                            </h2>
                            <p className="text-gray-600 max-w-2xl mx-auto">
                                India&apos;s hottest city deserves the smartest building material. Clay tiles have been keeping Vidarbha homes cool for centuries.
                            </p>
                        </div>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                            {[
                                { stat: '6–8°C', label: 'Cooler interiors', sub: 'vs concrete walls in summer' },
                                { stat: '48°C', label: 'Extreme heat rated', sub: 'kiln-fired at 1100°C' },
                                { stat: '30%', label: 'AC savings', sub: 'passive thermal regulation' },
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

                {/* Products Grid */}
                <section className="py-20 px-4 bg-[#faf8f5]">
                    <div className="max-w-6xl mx-auto">
                        <h2 className="text-3xl md:text-4xl font-bold text-[#2A1E16] mb-4 text-center">
                            Products Delivered to Nagpur
                        </h2>
                        <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
                            All products dispatched same day. 2–3 day delivery across Nagpur and Vidarbha region.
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

                {/* Areas Served */}
                <section className="py-16 px-4 bg-white">
                    <div className="max-w-6xl mx-auto">
                        <h2 className="text-2xl md:text-3xl font-bold text-[#2A1E16] mb-8 text-center">
                            Serving All Nagpur Areas &amp; Vidarbha
                        </h2>
                        <div className="flex flex-wrap gap-3 justify-center">
                            {NAGPUR_AREAS.map((area) => (
                                <span key={area} className="bg-[#faf8f5] border border-orange-200 text-[#5c2c12] px-4 py-2 rounded-full text-sm font-medium shadow-sm hover:bg-orange-50 transition-colors">
                                    {area}
                                </span>
                            ))}
                        </div>
                        <p className="text-center text-gray-500 text-sm mt-6">
                            + Surrounding Vidarbha districts: Wardha, Amravati, Akola, Chandrapur, Yavatmal. 2–4 day delivery.
                        </p>
                    </div>
                </section>

                {/* Lead Capture */}
                <section className="py-16 px-4 bg-[#faf8f5]">
                    <div className="max-w-2xl mx-auto">
                        <LeadCapture
                            city="Nagpur"
                            category="terracotta-tiles"
                            title="Get Nagpur Price List + Free Sample Box"
                            subtitle="Passive-cooling certified samples delivered to your Nagpur office in 2-3 days. Free for architects & designers."
                        />
                    </div>
                </section>

                {/* FAQ */}
                <section className="py-20 px-4 bg-white">
                    <div className="max-w-4xl mx-auto">
                        <h2 className="text-3xl font-bold text-[#2A1E16] mb-10 text-center">
                            Nagpur FAQ — Terracotta Tiles
                        </h2>
                        <div className="space-y-4">
                            {classicFaqSchema.mainEntity.map((item, i) => (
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
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">Beat Nagpur&apos;s Heat — Naturally</h2>
                        <p className="text-orange-100 text-lg mb-8">Switch to terracotta. Your building will stay cooler and your electricity bills will drop.</p>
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
