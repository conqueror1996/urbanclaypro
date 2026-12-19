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
    '@id': 'https://claytile.in/nashik#business',
    name: 'UrbanClay — Terracotta Tiles Nashik',
    description: 'Premium terracotta tiles, exposed brick, flexible clay tiles and architectural facade panels supplier serving Nashik and North Maharashtra.',
    url: 'https://claytile.in/nashik',
    telephone: '+91-8080081951',
    email: 'info@urbanclay.in',
    areaServed: [
        { '@type': 'City', name: 'Nashik', containedInPlace: { '@type': 'State', name: 'Maharashtra', containedInPlace: { '@type': 'Country', name: 'India' } } },
        { '@type': 'AdministrativeArea', name: 'North Maharashtra' },
    ],
    hasMap: 'https://maps.google.com/?q=Nashik,Maharashtra',
    openingHoursSpecification: { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], opens: '09:00', closes: '18:00' },
    sameAs: ['https://claytile.in/stone-series', 'https://claytile.in'],
    priceRange: '₹₹',
};

const classicFaqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
        { '@type': 'Question', name: 'What is the price of terracotta tiles in Nashik?', acceptedAnswer: { '@type': 'Answer', text: 'Terracotta tiles in Nashik start from ₹45/sqft for standard wirecut bricks. Flexible brick tiles range from ₹65-₹100/sqft and premium facade panels go up to ₹180/sqft. All prices include GST. Delivery across Nashik in 1-2 days from our Maharashtra warehouse.' } },
        { '@type': 'Question', name: 'Do you supply terracotta tiles for Nashik\'s winery and resort projects?', acceptedAnswer: { '@type': 'Answer', text: 'Yes! We regularly supply terracotta facade panels, exposed bricks and terracotta jali for Nashik\'s wine country resorts, boutique hotels and farmhouses along Gangapur Road and Igatpuri. These projects benefit from terracotta\'s natural, earthy aesthetic that complements the vineyard landscape. We provide project consultation for large hospitality projects.' } },
        { '@type': 'Question', name: 'Can you supply to Igatpuri, Trimbakeshwar and surrounding areas?', acceptedAnswer: { '@type': 'Answer', text: 'Yes! We serve all of North Maharashtra including Igatpuri, Trimbakeshwar, Sinnar, Niphad, Yeola, Malegaon, and Dhule. Delivery times range from 1-3 days depending on the specific location. Contact us for freight rates to your specific site.' } },
        { '@type': 'Question', name: 'Are terracotta tiles suitable for Nashik\'s climate?', acceptedAnswer: { '@type': 'Answer', text: 'Nashik has a moderate climate (semi-arid BSh) with cold winters and warm summers — ideal for terracotta. The tiles provide natural thermal regulation, withstand Nashik\'s monsoon rains, and don\'t crack in winter cold. Low-efflorescence clay ensures no white salt staining even during heavy rainfall.' } },
        { '@type': 'Question', name: 'How quickly can I get samples in Nashik?', acceptedAnswer: { '@type': 'Answer', text: 'Sample boxes (6-8 curated products with installation guide) are delivered to Nashik addresses within 1-2 business days from our Maharashtra warehouse. Free for registered architects and interior designers. Contact us via WhatsApp for fastest response.' } },
    ]
};

const classicServiceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Terracotta Tile Supply — Nashik',
    provider: { '@id': 'https://claytile.in/nashik#business' },
    areaServed: { '@type': 'City', name: 'Nashik' },
    serviceType: 'Architectural Clay & Terracotta Products Supply',
    description: 'Supply of terracotta tiles, exposed wirecut bricks, flexible brick tiles, terracotta jali and facade panels for residential, hospitality and commercial projects across Nashik and North Maharashtra.',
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
        { '@type': 'ListItem', position: 3, name: 'Nashik', item: 'https://claytile.in/nashik' },
    ]
};

// ─── Schemas: Modern Look ────────────────────────────────────────────────────

const modernLocalBusinessSchema = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': 'https://claytile.in/stone-series/nashik#business',
    name: 'UrbanClay Stone Series — Cultured Stone Cladding Nashik',
    description: 'Cultured stone cladding, EarthCast brick tiles, flexible stone panels and engineered stone facade systems for Nashik architects, resort developers and builders. Serving the wine capital\'s luxury villa, boutique hotel and industrial estate market.',
    url: 'https://claytile.in/stone-series/nashik',
    telephone: '+91-8080081951',
    email: 'info@urbanclay.in',
    areaServed: [
        { '@type': 'City', name: 'Nashik', containedInPlace: { '@type': 'State', name: 'Maharashtra', containedInPlace: { '@type': 'Country', name: 'India' } } },
        { '@type': 'AdministrativeArea', name: 'North Maharashtra' },
    ],
    hasMap: 'https://maps.google.com/?q=Nashik,Maharashtra',
    openingHoursSpecification: { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], opens: '09:00', closes: '18:00' },
    sameAs: ['https://claytile.in/stone-series', 'https://claytile.in'],
    priceRange: '₹₹₹',
};

const modernFaqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
        { '@type': 'Question', name: 'What is the price of cultured stone cladding in Nashik?', acceptedAnswer: { '@type': 'Answer', text: 'Cultured stone cladding prices in Nashik start from ₹85/sqft for EarthCast Brick Tile, ₹95/sqft for Flexible Sheet Stone, and ₹110–₹160/sqft for Cultured Stone fieldstone panels. Rope Weave Cladding is ₹140–₹180/sqft. All prices include GST. Delivery to Nashik in 1–2 days from our Maharashtra hub.' } },
        { '@type': 'Question', name: 'Is cultured stone cladding suitable for Nashik\'s wine resort and boutique hotel projects?', acceptedAnswer: { '@type': 'Answer', text: 'Absolutely. Nashik\'s booming wine tourism market demands luxury materials that complement the vineyard landscape. Our Cultured Stone fieldstone panels in warm sandstone and limestone tones perfectly evoke a Provence or Tuscany estate feel, ideal for Gangapur Road resorts, Trimbak Road villa compounds and boutique hotel facades.' } },
        { '@type': 'Question', name: 'Can engineered stone withstand Nashik\'s climate including cold winters and monsoon?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. UrbanClay Stone Series panels are tested for 50+ freeze-thaw cycles, making them ideal for Nashik\'s temperature swings from cold winters to warm summers. Water absorption is kept below 10%, preventing salt ingress and spalling during the monsoon. Mineral oxide pigments resist UV fading year-round.' } },
        { '@type': 'Question', name: 'Do you supply stone cladding for Nashik\'s industrial estates and IT parks?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. We supply EarthCast Brick Tile and Flexible Sheet Stone to Nashik\'s commercial buildings and industrial estates in Satpur and Ambad. These panels are ideal for high-traffic commercial facades that need a premium, low-maintenance appearance for offices, warehouses and IT campuses.' } },
        { '@type': 'Question', name: 'How quickly can I get stone cladding samples delivered to Nashik?', acceptedAnswer: { '@type': 'Answer', text: 'Sample boxes are delivered to Nashik addresses within 1–2 business days. Samples include Cultured Stone, EarthCast Brick Tile, Flexible Sheet, and Rope Weave — curated for your project type. Free for registered architects, interior designers, resort developers and hospitality builders. Contact us via WhatsApp for fastest response.' } },
    ]
};

const modernBreadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'UrbanClay Stone Series', item: 'https://claytile.in/stone-series' },
        { '@type': 'ListItem', position: 2, name: 'Nashik', item: 'https://claytile.in/stone-series/nashik' },
    ]
};

// ─── Static data ─────────────────────────────────────────────────────────────

const NASHIK_AREAS = [
    'College Road', 'Gangapur Road', 'Dwarka Circle', 'Nashik Road',
    'Cidco', 'Satpur', 'Ambad', 'Panchavati', 'Govardhan',
    'Indira Nagar', 'Trimbakeshwar Road', 'Igatpuri Road', 'Sinnar',
    'Deolali Camp', 'Ojhar', 'Dindori', 'Niphad', 'Malegaon',
];

const CLASSIC_PRODUCTS = [
    { name: 'Flexible Brick Tiles', href: '/products/brick-wall-tiles/handmade-series-single-tone', desc: 'Thin clay tiles popular in Nashik\'s wine resort and boutique hotel interiors.', from: '₹65' },
    { name: 'Wirecut Exposed Brick', href: '/products/exposed-bricks/elevation-bricks', desc: 'Industrial-modern exposed brick for Nashik\'s commercial and residential facades.', from: '₹45' },
    { name: 'Terracotta Jali', href: '/products/cement-jaali/concrete-breeze-block', desc: 'Breathable screens for Nashik farmhouses and vineyard resort compounds.', from: '₹120' },
    { name: 'Facade Panels', href: '/products?category=terracotta-panels', desc: 'Lightweight terracotta cladding for Nashik\'s hospitality and residential projects.', from: '₹95' },
    { name: 'Handmade Brick Tiles', href: '/products/brick-wall-tiles/handmade-series-single-tone', desc: 'Artisanal warmth for Nashik\'s luxury villa and resort projects.', from: '₹75' },
    { name: 'Mangalore Roof Tiles', href: '/products/mangalore-roof-tiles/pressed-series', desc: 'Classic clay roof tiles for Nashik\'s bungalows and heritage structures.', from: '₹55' },
];

const MODERN_PRODUCTS = [
    { name: 'Cultured Stone', href: '/stone-series/products', desc: 'Irregular fieldstone panels in warm sandstone and limestone tones — ideal for Gangapur Road villas and wine resort facades.', from: '₹110' },
    { name: 'EarthCast Brick Tile', href: '/stone-series/products', desc: 'Engineered brick-look cladding for Nashik\'s industrial estates in Satpur and Ambad and contemporary residences.', from: '₹85' },
    { name: 'Flexible Sheet Stone', href: '/stone-series/products', desc: 'Ultra-thin mesh-backed panels for curved walls, columns and boutique hotel feature walls in Nashik.', from: '₹95' },
    { name: 'Rope Weave Cladding', href: '/stone-series/products', desc: 'Textured 3D cladding for Trimbak Road luxury villa feature walls and wine country boutique hospitality projects.', from: '₹140' },
    { name: 'Engineered Cobblestone', href: '/stone-series/products', desc: 'Paving-style stone panels for vineyard estate driveways, resort pathways and farmhouse outdoor areas.', from: '₹110' },
    { name: 'Linear Stack Stone', href: '/stone-series/products', desc: 'Horizontal ledgestone for ultra-modern Nashik residences and corporate campuses along College Road.', from: '₹130' },
];

const MODERN_USE_CASES = [
    { icon: '🍇', title: 'Wine Resort & Boutique Hotel Facades', desc: 'Cultured Stone fieldstone cladding on Gangapur Road resorts and Nashik\'s wine country boutique hotels — a European vineyard estate look that dramatically elevates hospitality properties and commands higher room rates.' },
    { icon: '🏡', title: 'Trimbak Road Luxury Villa Market', desc: 'Premium villa compounds along Trimbak Road increasingly demand European-inspired stone boundary walls and entrance piers. Our Cultured Stone and Rope Weave panels deliver this look at a fraction of natural stone cost.' },
    { icon: '🏗️', title: 'Satpur & Ambad Industrial Estates', desc: 'Modern stone cladding on factory offices and IT campuses in Nashik\'s Satpur MIDC and Ambad creates a professional, premium look that attracts tenants and elevates the entire industrial zone.' },
    { icon: '🌄', title: 'Igatpuri Mountain Resort Exteriors', desc: 'EarthCast Brick Tile and Flexible Sheet Stone panels are ideal for Igatpuri hill station resorts — weatherproof, UV-resistant, and naturally complementary to the surrounding mountain landscape.' },
];

// ─── Metadata ─────────────────────────────────────────────────────────────────

export async function generateMetadata(
    { searchParams }: { searchParams: Promise<{ range?: string }> }
): Promise<Metadata> {
    const { range: rawRange } = await searchParams;
    const range = await resolveRequestRange(rawRange);
    if (range === 'hybrid') {
        return {
            title: 'Cultured Stone Cladding Nashik | Engineered Stone Panels | UrbanClay Stone Series',
            description: "Nashik's #1 cultured stone cladding supplier. EarthCast brick tile, flexible stone panels, manufactured stone from ₹85/sqft. For wine resort facades, Gangapur Road villas, Satpur industrial estates. 1–2 day delivery.",
            keywords: [
                'cultured stone cladding nashik',
                'engineered stone panels nashik',
                'stone cladding nashik price per sqft',
                'modern cladding nashik',
                'boundary wall stone cladding nashik',
                'stone facade villa nashik',
                'EarthCast brick tile nashik',
                'manufactured stone nashik',
                'flexible stone sheet nashik',
                'cultured stone gangapur road nashik',
                'wine resort cladding nashik',
                'trimbak road villa stone nashik',
                'nashik stone facade architect',
                'satpur ambad industrial cladding nashik',
                'luxury villa stone nashik',
                'stone panels nashik price',
            ],
            openGraph: {
                title: 'Cultured Stone Cladding Nashik | UrbanClay Stone Series',
                description: "Nashik's #1 cultured stone & engineered stone cladding supplier. From ₹85/sqft. 1–2 day delivery across North Maharashtra.",
                url: 'https://claytile.in/stone-series/nashik',
                siteName: 'UrbanClay Stone Series',
                locale: 'en_IN',
                type: 'website',
                images: [{ url: 'https://claytile.in/og-image-modern.png', width: 1200, height: 630, alt: 'UrbanClay Stone Series — Stone Cladding Nashik' }]
            },
            twitter: {
                card: 'summary_large_image',
                title: 'Cultured Stone Cladding Nashik | UrbanClay',
                description: "Nashik's #1 cultured stone & engineered stone cladding supplier. From ₹85/sqft.",
                images: ['https://claytile.in/og-image-modern.png']
            },
            alternates: { canonical: 'https://claytile.in/stone-series/nashik' }
        };
    }
    return {
        title: "Terracotta Tiles Nashik | Clay Facade & Exposed Brick | UrbanClay",
        description: "Nashik's #1 terracotta & clay tile supplier. Exposed wirecut bricks, flexible brick tiles, terracotta jali, facade panels from ₹45/sqft. Trusted by 200+ Nashik architects. Same-day dispatch from Maharashtra.",
        keywords: [
            'terracotta tiles nashik',
            'clay tiles nashik',
            'exposed brick tiles nashik',
            'terracotta facade nashik',
            'flexible brick tiles nashik',
            'terracotta jali nashik',
            'brick cladding nashik',
            'facade tiles nashik',
            'clay tiles supplier nashik',
            'wirecut bricks nashik',
            'terracotta tiles gangapur nashik',
            'terracotta tiles college road nashik',
            'terracotta tiles igatpuri',
            'terracotta tiles trimbakeshwar',
            'architectural clay products nashik',
            'wine country architecture nashik',
            'sustainable building materials nashik',
            'clay facade panels north maharashtra',
            ...getRegionalEnterpriseKeywords('nashik'),
        ],
        other: getRegionalGeoMeta('nashik'),
        openGraph: {
            title: "Terracotta Tiles Nashik | #1 Clay Supplier North Maharashtra | UrbanClay",
            description: "Nashik's #1 terracotta supplier. Clay tiles, exposed bricks, facade panels from ₹45/sqft. 200+ architects trust us. Same-day dispatch.",
            url: 'https://claytile.in/nashik',
            siteName: 'UrbanClay',
            locale: 'en_IN',
            type: 'website',
            images: [{ url: 'https://claytile.in/og-image.png', width: 1200, height: 630, alt: 'UrbanClay — Terracotta Tiles Supplier in Nashik' }]
        },
        twitter: {
            card: 'summary_large_image',
            title: "Terracotta Tiles Nashik | UrbanClay India",
            description: "Nashik's #1 terracotta supplier. Clay tiles, exposed bricks, facade panels from ₹45/sqft.",
            images: ['https://claytile.in/og-image.png']
        },
        alternates: { canonical: 'https://claytile.in/nashik' }
    };
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default async function NashikPage(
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
                                <span className="text-[#F5F0EB] font-medium">Nashik</span>
                            </nav>
                            <div className="flex items-start gap-4 mb-6">
                                <span className="text-5xl">🍇</span>
                                <div>
                                    <h1 className="text-4xl md:text-6xl font-bold leading-tight text-[#F5F0EB]">
                                        Cultured Stone Cladding<br />
                                        <span style={{ color: '#6B8FA3' }}>Nashik</span>
                                    </h1>
                                    <p className="text-blue-300 text-lg mt-2 font-medium">Engineered Stone Panels for Wine Country Resorts & Luxury Villas</p>
                                </div>
                            </div>
                            <p className="text-xl text-[#C8C3BC] max-w-3xl leading-relaxed mb-8">
                                India&apos;s wine capital deserves a premium stone aesthetic. UrbanClay Stone Series brings European vineyard-inspired cultured stone cladding to Nashik&apos;s resorts, boutique hotels and luxury villa market — delivered in 1–2 days across North Maharashtra.
                            </p>
                            <div className="flex flex-wrap gap-4 text-sm">
                                {['From ₹85/sqft', '1–2 Day Nashik Delivery', 'Resort Specialists', 'Free Samples', 'Architect Specials'].map(tag => (
                                    <span key={tag} className="bg-white/10 border border-white/20 px-4 py-2 rounded-full font-medium text-[#F5F0EB]">{tag}</span>
                                ))}
                            </div>
                        </div>
                    </section>

                    {/* Stats strip */}
                    <section className="py-10 px-4 border-b border-gray-100">
                        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
                            {[
                                { stat: '50+', label: 'Nashik Resort Projects', note: 'Wine country & hospitality' },
                                { stat: '1–2 Days', label: 'Nashik Delivery', note: 'Across North Maharashtra' },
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
                                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mt-2">Built for Nashik&apos;s Projects</h2>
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
                                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2 mb-3">Delivered to Nashik in 1–2 Days</h2>
                                <p className="text-gray-500 max-w-xl mx-auto">Gangapur Road, College Road, Satpur, Ambad — all Nashik zones covered. Igatpuri, Trimbakeshwar, Sinnar in 2–3 days.</p>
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
                            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8 text-center">Serving All Nashik Areas & North Maharashtra</h2>
                            <div className="flex flex-wrap gap-3 justify-center">
                                {NASHIK_AREAS.map((area) => (
                                    <span key={area} className="bg-white border border-blue-100 text-gray-700 px-4 py-2 rounded-full text-sm font-medium shadow-sm hover:border-blue-300 transition-colors">
                                        {area}
                                    </span>
                                ))}
                            </div>
                            <p className="text-center text-gray-400 text-sm mt-6">+ Dhule, Jalgaon, Ahmednagar. 2–4 day delivery to outer districts.</p>
                        </div>
                    </section>

                    {/* Lead Capture */}
                    <section className="py-16 px-4">
                        <div className="max-w-2xl mx-auto">
                            <LeadCapture
                                city="Nashik"
                                category="cultured-stone"
                                title="Get Nashik Stone Cladding Price List + Free Sample"
                                subtitle="1–2 day delivery to your Nashik office or site. Free for architects, resort developers & interior designers."
                            />
                        </div>
                    </section>

                    {/* FAQ */}
                    <section className="py-20 px-4 bg-[#faf9f8]">
                        <div className="max-w-4xl mx-auto">
                            <h2 className="text-3xl font-bold text-gray-900 mb-10 text-center">Nashik FAQ — Stone Cladding</h2>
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
                            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-[#F5F0EB]">Start Your Nashik Project</h2>
                            <p className="text-[#C8C3BC] text-lg mb-8">Call or WhatsApp. Response within 2 hours. Free samples delivered to Nashik in 1–2 days.</p>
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
            <JsonLd data={generateEnterpriseClayFacadeGraph('nashik')} />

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
                            <span className="text-white font-medium">Nashik</span>
                        </nav>
                        <div className="flex items-start gap-4 mb-6">
                            <span className="text-5xl">🍇</span>
                            <div>
                                <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                                    Terracotta Tiles<br />
                                    <span className="text-orange-300">Nashik</span>
                                </h1>
                                <p className="text-orange-200 text-lg mt-2 font-medium">Clay Tiles for Nashik&apos;s Resorts, Villas &amp; Modern Homes</p>
                            </div>
                        </div>
                        <p className="text-xl text-orange-100 max-w-3xl leading-relaxed mb-8">
                            India&apos;s wine capital deserves tiles that match its earthy character. From Gangapur Road villas to Igatpuri mountain resorts — UrbanClay terracotta tiles bring natural warmth and architectural authenticity to Nashik.
                        </p>
                        <div className="flex flex-wrap gap-4 text-sm">
                            {['From ₹45/sqft', '1–2 Day Delivery', '200+ Nashik Architects', 'Resort Specialists', 'Free Samples'].map(tag => (
                                <span key={tag} className="bg-white/15 backdrop-blur-sm border border-white/20 px-4 py-2 rounded-full font-medium">{tag}</span>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Nashik USP — Wine Country */}
                <section className="py-16 px-4 bg-amber-50 border-y border-amber-200">
                    <div className="max-w-6xl mx-auto">
                        <div className="text-center mb-10">
                            <h2 className="text-2xl md:text-3xl font-bold text-[#2A1E16] mb-3">
                                Built for Nashik&apos;s Unique Architecture
                            </h2>
                            <p className="text-gray-600 max-w-2xl mx-auto">
                                Nashik&apos;s boom in wine tourism, weekend resorts and luxury farmhouses makes natural terracotta the perfect material — earthy, durable and beautiful.
                            </p>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {[
                                { icon: '🏨', title: 'Winery & Resort Projects', desc: 'Terracotta facade panels and exposed brick are the material of choice for Nashik\'s luxury wine resorts along Gangapur Road and surrounding vineyards.' },
                                { icon: '🏡', title: 'Farmhouse & Weekend Homes', desc: 'Nashik\'s premium weekend home market loves the earthy, rustic yet sophisticated look of handmade clay tiles and jali screens.' },
                                { icon: '🏗️', title: 'Modern Commercial', desc: 'Nashik\'s growing commercial sector in Ambad and Satpur is increasingly choosing terracotta for sustainable, low-maintenance facades.' },
                            ].map((item) => (
                                <div key={item.title} className="bg-white rounded-2xl p-8 shadow-sm border border-amber-100">
                                    <span className="text-4xl mb-4 block">{item.icon}</span>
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
                            Products Delivered to Nashik
                        </h2>
                        <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
                            All products dispatched same day. 1–2 day delivery across Nashik. 2–3 days to Igatpuri, Trimbakeshwar, Sinnar.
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
                            Serving All Nashik Areas &amp; North Maharashtra
                        </h2>
                        <div className="flex flex-wrap gap-3 justify-center">
                            {NASHIK_AREAS.map((area) => (
                                <span key={area} className="bg-[#faf8f5] border border-orange-200 text-[#5c2c12] px-4 py-2 rounded-full text-sm font-medium shadow-sm hover:bg-orange-50 transition-colors">
                                    {area}
                                </span>
                            ))}
                        </div>
                        <p className="text-center text-gray-500 text-sm mt-6">
                            + Dhule, Jalgaon, Ahmednagar. 2–4 day delivery to outer districts.
                        </p>
                    </div>
                </section>

                {/* Lead Capture */}
                <section className="py-16 px-4 bg-[#faf8f5]">
                    <div className="max-w-2xl mx-auto">
                        <LeadCapture
                            city="Nashik"
                            category="terracotta-tiles"
                            title="Get Nashik Price List + Free Sample Box"
                            subtitle="Curated samples for your Nashik project delivered in 1-2 days. Free for architects, resort developers & interior designers."
                        />
                    </div>
                </section>

                {/* FAQ */}
                <section className="py-20 px-4 bg-white">
                    <div className="max-w-4xl mx-auto">
                        <h2 className="text-3xl font-bold text-[#2A1E16] mb-10 text-center">
                            Nashik FAQ — Terracotta Tiles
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
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">Start Your Nashik Project</h2>
                        <p className="text-orange-100 text-lg mb-8">Call us or WhatsApp. Our team responds within 2 hours. Free samples in 1–2 days.</p>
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
