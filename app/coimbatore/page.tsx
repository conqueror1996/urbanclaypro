import { redirect } from 'next/navigation';
import { resolveRequestRange, getRequestHost, isHybridHost } from '@/lib/range-resolver';
import { Metadata } from 'next';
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

export const metadata: Metadata = {
    title: "Terracotta Tiles Coimbatore | Clay Brick & Exposed Brick Cladding | UrbanClay",
    description: "Coimbatore's #1 terracotta & clay tile supplier. Wirecut exposed bricks, flexible brick tiles, terracotta jali & facade panels from ₹45/sqft. Perfect for Coimbatore's moderate climate. 2–3 day delivery across Tamil Nadu.",
    keywords: [
        'terracotta tiles coimbatore',
        'clay brick tiles coimbatore',
        'flexible brick tiles coimbatore',
        'exposed brick cladding coimbatore',
        'terracotta facade coimbatore',
        'brick cladding coimbatore',
        'handmade brick tiles coimbatore',
        'terracotta jali coimbatore',
        'clay wall tiles coimbatore',
        'wirecut bricks coimbatore',
        'coimbatore terracotta manufacturer',
        'facade tiles coimbatore architect',
        'peelamedu tiles',
        'saravanampatti cladding',
        'avinashi road architect tiles',
        'tamil nadu terracotta supplier',
        'terracotta facade coimbatore price',
        'campus architecture exposed brick coimbatore',
        ...getRegionalEnterpriseKeywords('coimbatore'),
    ],
    other: getRegionalGeoMeta('coimbatore'),
    openGraph: {
        title: "Terracotta Tiles Coimbatore | Clay Brick & Exposed Brick | UrbanClay",
        description: "Coimbatore's #1 terracotta supplier. Wirecut exposed brick, flexible clay tiles & facade panels from ₹45/sqft. 2–3 day delivery across Tamil Nadu.",
        url: 'https://claytile.in/coimbatore',
        siteName: 'UrbanClay',
        locale: 'en_IN',
        type: 'website',
        images: [{ url: 'https://claytile.in/og-image.png', width: 1200, height: 630, alt: 'UrbanClay — Terracotta Tiles Supplier in Coimbatore' }],
    },
    twitter: {
        card: 'summary_large_image',
        title: "Terracotta Tiles Coimbatore | UrbanClay India",
        description: "Coimbatore's #1 terracotta supplier. Wirecut exposed brick & flexible clay tiles from ₹45/sqft.",
        images: ['https://claytile.in/og-image.png'],
    },
    alternates: { canonical: 'https://claytile.in/coimbatore' },
};

const localBusinessSchema = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': 'https://claytile.in/coimbatore#business',
    name: 'UrbanClay — Terracotta Tiles Coimbatore',
    description: 'Premium terracotta tiles, wirecut exposed bricks, flexible clay tiles, terracotta jali and architectural facade panels supplier serving Coimbatore and Tamil Nadu.',
    url: 'https://claytile.in/coimbatore',
    telephone: '+91-8080081951',
    email: 'info@urbanclay.in',
    areaServed: [
        { '@type': 'City', name: 'Coimbatore', containedInPlace: { '@type': 'State', name: 'Tamil Nadu', containedInPlace: { '@type': 'Country', name: 'India' } } },
        { '@type': 'AdministrativeArea', name: 'Tamil Nadu' },
    ],
    hasMap: 'https://maps.google.com/?q=Coimbatore,Tamil+Nadu',
    openingHoursSpecification: { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], opens: '09:00', closes: '18:00' },
    sameAs: ['https://urbanclay.in', 'https://claytile.in'],
    priceRange: '₹₹',
};

const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
        {
            '@type': 'Question',
            name: 'Are terracotta tiles suitable for Coimbatore\'s climate?',
            acceptedAnswer: {
                '@type': 'Answer',
                text: 'Absolutely. Coimbatore\'s moderate 20–36°C climate is ideal for terracotta. Unlike harsh desert heat zones, Coimbatore\'s mix of mild temperatures and monsoon rain means terracotta performs at its best — it breathes during the dry season and naturally repels water during the monsoon. The natural clay composition also keeps building interiors 4–6°C cooler than concrete, reducing air-conditioning dependence. Coimbatore\'s cooler climate (the coolest major South Indian city) means no thermal stress cracking, giving terracotta tiles a lifespan of 40+ years on exteriors.',
            },
        },
        {
            '@type': 'Question',
            name: 'How long does delivery take to Coimbatore from UrbanClay?',
            acceptedAnswer: {
                '@type': 'Answer',
                text: 'Orders placed before 2 PM ship same day; standard delivery to Coimbatore takes 2–3 business days. We also serve surrounding areas — Tiruppur (1 day), Erode, Salem, Ooty (2–3 days), and Palakkad in Kerala (2–3 days). Freight rates depend on order quantity — large project orders (500+ sqft) qualify for free freight.',
            },
        },
        {
            '@type': 'Question',
            name: 'What terracotta products are ideal for the industrial-modern aesthetic popular in Coimbatore?',
            acceptedAnswer: {
                '@type': 'Answer',
                text: 'Coimbatore\'s textile and engineering industry heritage has popularised the industrial-modern aesthetic. Our most popular products for this look are: (1) Wirecut Exposed Bricks — raw, honest surface texture with natural colour variation from ₹45/sqft, ideal for office facades and factory redevelopments along Avinashi Road and industrial corridors; (2) Flexible Brick Tiles — ultra-thin (8–12mm) for interior feature walls in co-working spaces and tech offices in Peelamedu and Saravanampatti from ₹85/sqft; (3) Terracotta Facade Panels — large-format for contemporary institutional buildings from ₹120/sqft.',
            },
        },
        {
            '@type': 'Question',
            name: 'Do you supply terracotta tiles for engineering campus and college architecture in Coimbatore?',
            acceptedAnswer: {
                '@type': 'Answer',
                text: 'Yes — campus architecture is one of our strongest segments in Coimbatore. With 100+ engineering colleges in the region, exposed brick and terracotta cladding are the material of choice for giving institutions a timeless, authoritative character. We supply in project quantities (1,000 sqft+) with consistent batch colour matching, structural load data sheets, and material certifications. Our wirecut exposed bricks (₹45–₹95/sqft) and campus facade panels (₹120–₹220/sqft) are widely used. Contact us for a project quote with architect-grade technical specs.',
            },
        },
        {
            '@type': 'Question',
            name: 'Can Tamil Nadu architects get free terracotta tile samples delivered to Coimbatore?',
            acceptedAnswer: {
                '@type': 'Answer',
                text: 'Yes. Registered architects, interior designers, and project consultants across Tamil Nadu can request a complimentary curated sample box — typically 6–8 products covering wirecut bricks, flexible tiles, terracotta jali, and facade panels. Samples are delivered to your Coimbatore office within 2–3 business days. Register your firm via our contact form or call us directly. Standard (non-trade) customers may request samples at a nominal handling charge, refunded on first order.',
            },
        },
    ],
};

const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Terracotta Tile Supply — Coimbatore',
    provider: { '@id': 'https://claytile.in/coimbatore#business' },
    areaServed: { '@type': 'City', name: 'Coimbatore' },
    serviceType: 'Architectural Clay & Terracotta Products Supply',
    description: 'Supply of terracotta tiles, wirecut exposed bricks, flexible brick tiles, terracotta jali and facade panels for residential, educational and commercial projects across Coimbatore and Tamil Nadu.',
    offers: {
        '@type': 'Offer',
        priceSpecification: { '@type': 'PriceSpecification', priceCurrency: 'INR', minPrice: 45, unitText: 'per sqft' },
    },
};

const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://claytile.in' },
        { '@type': 'ListItem', position: 2, name: 'Tamil Nadu', item: 'https://claytile.in/tamil-nadu' },
        { '@type': 'ListItem', position: 3, name: 'Coimbatore', item: 'https://claytile.in/coimbatore' },
    ],
};

const COIMBATORE_AREAS = [
    'RS Puram', 'Saibaba Colony', 'Peelamedu', 'Saravanampatti', 'Hopes College',
    'Avinashi Road', 'Sulur', 'Singanallur', 'Ganapathy', 'Ondipudur',
    'Kuniyamuthur', 'Kovaipudur', 'Thudiyalur', 'Vadavalli', 'Podanur',
    'Mettupalayam', 'Pollachi', 'Kinathukadavu', 'Annur', 'Palladam',
];

const PRODUCTS = [
    {
        name: 'Wirecut Exposed Brick',
        href: '/products/exposed-bricks/elevation-bricks',
        desc: 'Coimbatore\'s industrial-modern favourite — raw texture and natural colour variation. Perfect for campus facades and office exteriors.',
        from: '₹45',
        range: '₹45–₹95/sqft',
    },
    {
        name: 'Flexible Brick Tiles',
        href: '/products/brick-wall-tiles/handmade-series-single-tone',
        desc: 'Ultra-thin clay tiles for contemporary interiors in Peelamedu co-working hubs and Saravanampatti tech offices.',
        from: '₹85',
        range: '₹85–₹150/sqft',
    },
    {
        name: 'Terracotta Jali',
        href: '/products/cement-jaali/concrete-breeze-block',
        desc: 'Decorative breeze screens for Coimbatore villas and campus courtyards — passive ventilation meets artisan craft.',
        from: '₹120',
        range: '₹120–₹220/sqft',
    },
    {
        name: 'Facade Panels',
        href: '/products?category=terracotta-panels',
        desc: 'Large-format terracotta cladding for institutional buildings and luxury residential projects along Avinashi Road.',
        from: '₹120',
        range: '₹120–₹220/sqft',
    },
    {
        name: 'Handmade Brick Tiles',
        href: '/products/brick-wall-tiles/handmade-series-single-tone',
        desc: 'Artisanal warmth for luxury villas in RS Puram and Saibaba Colony — each tile carries a unique handmade character.',
        from: '₹120',
        range: '₹120–₹220/sqft',
    },
    {
        name: 'Terracotta Coping & Sill',
        href: '/products?category=terracotta-panels',
        desc: 'Finishing elements for compound walls and window sills — a popular addition in Coimbatore\'s independent house market.',
        from: '₹55',
        range: '₹55–₹110/sqft',
    },
];

const USE_CASES = [
    {
        icon: '🎓',
        title: 'Engineering Campus Exposed Brick',
        desc: 'Coimbatore\'s 100+ engineering colleges increasingly specify exposed brick for their new buildings — combining institutional gravitas with low-maintenance durability. Wirecut bricks provide the honest, robust aesthetic appropriate for technical education campuses. We supply in consistent project batches with batch colour-matching reports.',
        tags: ['Wirecut Exposed Brick', 'Facade Panels', 'From ₹45/sqft'],
    },
    {
        icon: '🏭',
        title: 'Industrial-Modern Office Facades',
        desc: 'Coimbatore\'s textile and engineering industry DNA is reflected in its architecture. Industrial-modern offices along Avinashi Road, Peelamedu, and Saravanampatti IT corridors use exposed brick and terracotta panels to signal both heritage and contemporary ambition. Flexible brick tiles work perfectly for interior reception and feature walls.',
        tags: ['Flexible Brick Tiles', 'Wirecut Exposed Brick', 'From ₹85/sqft'],
    },
    {
        icon: '🏡',
        title: 'Luxury Villa Cladding',
        desc: 'Coimbatore\'s booming residential sector — especially in RS Puram, Kovaipudur, and Hopes College — has strong demand for premium cladding that sets villas apart. Handmade brick tiles and terracotta facade panels add warmth and texture to contemporary villas. The moderate climate means no thermal cracking, ensuring immaculate facades for decades.',
        tags: ['Handmade Brick Tiles', 'Terracotta Panels', 'From ₹120/sqft'],
    },
    {
        icon: '🧵',
        title: 'Textile Industry Heritage Buildings',
        desc: 'Coimbatore\'s mill districts are being reimagined as mixed-use creative spaces, boutique hotels, and design studios. Terracotta cladding and wirecut exposed brick are the natural choice for adaptive reuse — honouring the industrial past while enabling a contemporary programme. We provide heritage-matched clay tones for seamless integration with existing brick structures.',
        tags: ['Wirecut Bricks', 'Terracotta Jali', 'Heritage Matching'],
    },
];

export default async function CoimbatorePage() {
    if ((await resolveRequestRange()) === 'hybrid') redirect(isHybridHost(await getRequestHost()) ? '/products' : '/products?range=hybrid');
    return (
        <>
            <JsonLd data={localBusinessSchema} />
            <JsonLd data={faqSchema} />
            <JsonLd data={serviceSchema} />
            <JsonLd data={breadcrumbSchema} />
            <JsonLd data={generateEnterpriseClayFacadeGraph('coimbatore')} />

            <Header />

            <main className="min-h-screen bg-white">
                {/* Hero */}
                <section style={{ backgroundColor: '#1a1512' }} className="py-20 px-4">
                    <div className="max-w-6xl mx-auto">
                        <nav className="text-sm text-orange-200 mb-6 flex gap-2 items-center flex-wrap">
                            <Link href="/" className="hover:text-white transition-colors">Home</Link>
                            <span>›</span>
                            <Link href="/tamil-nadu" className="hover:text-white transition-colors">Tamil Nadu</Link>
                            <span>›</span>
                            <span className="text-white font-medium">Coimbatore</span>
                        </nav>
                        <div className="flex items-start gap-4 mb-6">
                            <span className="text-5xl">🧱</span>
                            <div>
                                <h1 className="text-4xl md:text-6xl font-bold leading-tight text-[#F5F0EB]">
                                    Terracotta Tiles<br />
                                    <span className="text-orange-300">Coimbatore</span>
                                </h1>
                                <p className="text-[#C8C3BC] text-lg mt-2 font-medium">Tamil Nadu&apos;s Industrial Capital — Exposed Brick &amp; Clay Facade Specialists</p>
                            </div>
                        </div>
                        <p className="text-xl text-[#C8C3BC] max-w-3xl leading-relaxed mb-8">
                            Coimbatore&apos;s moderate 20–36°C climate makes it India&apos;s ideal city for terracotta. From engineering campus facades to Avinashi Road offices and luxury villas in RS Puram — UrbanClay delivers premium wirecut bricks, flexible clay tiles and terracotta panels across Coimbatore in 2–3 days.
                        </p>
                        <div className="flex flex-wrap gap-4 text-sm text-[#F5F0EB]">
                            {['From ₹45/sqft', '2–3 Day Delivery', '100+ Campus Projects', 'Tamil Nadu Coverage', 'Free Samples'].map(tag => (
                                <span key={tag} className="bg-white/15 backdrop-blur-sm border border-white/20 px-4 py-2 rounded-full font-medium">{tag}</span>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Climate Advantage */}
                <section className="py-16 px-4 bg-amber-50 border-y border-amber-200">
                    <div className="max-w-6xl mx-auto">
                        <div className="text-center mb-10">
                            <h2 className="text-2xl md:text-3xl font-bold text-[#2A1E16] mb-3">
                                Why Coimbatore&apos;s Climate is Perfect for Terracotta
                            </h2>
                            <p className="text-gray-600 max-w-2xl mx-auto">
                                India&apos;s coolest major South Indian city — moderate heat, good rainfall, and no extreme temperature swings means terracotta tiles last longer and perform better in Coimbatore than anywhere else.
                            </p>
                        </div>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                            {[
                                { stat: '20–36°C', label: 'Year-round range', sub: 'Coolest major South Indian city' },
                                { stat: '40+yr', label: 'Exterior lifespan', sub: 'No thermal stress cracking' },
                                { stat: '4–6°C', label: 'Cooler interiors', sub: 'vs concrete walls' },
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
                            Products Delivered to Coimbatore
                        </h2>
                        <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
                            All products dispatched same day before 2 PM. 2–3 day delivery across Coimbatore and Tamil Nadu.
                        </p>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {PRODUCTS.map((product) => (
                                <Link key={product.name} href={product.href}
                                    className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all group">
                                    <h3 className="font-bold text-[#2A1E16] text-lg mb-2 group-hover:text-[var(--terracotta)] transition-colors">{product.name}</h3>
                                    <p className="text-gray-600 text-sm mb-4 leading-relaxed">{product.desc}</p>
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <span className="text-[var(--terracotta)] font-bold">From {product.from}/sqft</span>
                                            <div className="text-xs text-gray-400 mt-0.5">{product.range}</div>
                                        </div>
                                        <span className="text-sm text-gray-500 group-hover:text-[var(--terracotta)] transition-colors">View →</span>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Use Cases */}
                <section className="py-20 px-4 bg-white">
                    <div className="max-w-6xl mx-auto">
                        <h2 className="text-3xl md:text-4xl font-bold text-[#2A1E16] mb-4 text-center">
                            Coimbatore Use Cases
                        </h2>
                        <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
                            From Peelamedu tech corridors to heritage mill buildings — terracotta tiles fit every Coimbatore architecture brief.
                        </p>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            {USE_CASES.map((uc) => (
                                <div key={uc.title} className="bg-[#faf8f5] rounded-2xl p-8 border border-orange-100 shadow-sm">
                                    <div className="text-4xl mb-4">{uc.icon}</div>
                                    <h3 className="text-xl font-bold text-[#2A1E16] mb-3">{uc.title}</h3>
                                    <p className="text-gray-600 leading-relaxed mb-5">{uc.desc}</p>
                                    <div className="flex flex-wrap gap-2">
                                        {uc.tags.map(tag => (
                                            <span key={tag} className="bg-orange-100 text-[#5c2c12] text-xs font-semibold px-3 py-1 rounded-full">{tag}</span>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Price Guide */}
                <section className="py-16 px-4 bg-[#faf8f5] border-y border-orange-100">
                    <div className="max-w-4xl mx-auto">
                        <h2 className="text-2xl md:text-3xl font-bold text-[#2A1E16] mb-8 text-center">
                            Terracotta Tile Price Guide — Coimbatore
                        </h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {[
                                { product: 'Wirecut Exposed Brick', price: '₹45–₹95/sqft', note: 'Most popular for campus & office facades' },
                                { product: 'Flexible Brick Tiles', price: '₹85–₹150/sqft', note: 'Interior feature walls, co-working spaces' },
                                { product: 'Handmade Brick Tiles', price: '₹120–₹220/sqft', note: 'Luxury villas, premium interiors' },
                                { product: 'Terracotta Facade Panels', price: '₹350–₹800/sqft', note: 'Institutional, large-format cladding' },
                            ].map((row) => (
                                <div key={row.product} className="bg-white rounded-xl p-5 border border-orange-100 shadow-sm flex flex-col gap-1">
                                    <div className="font-bold text-[#2A1E16]">{row.product}</div>
                                    <div className="text-[var(--terracotta)] font-semibold text-lg">{row.price}</div>
                                    <div className="text-gray-500 text-sm">{row.note}</div>
                                </div>
                            ))}
                        </div>
                        <p className="text-center text-gray-400 text-xs mt-6">All prices inclusive of GST. Delivery charges extra. Bulk project pricing available — contact us for a quote.</p>
                    </div>
                </section>

                {/* Areas Served */}
                <section className="py-16 px-4 bg-white">
                    <div className="max-w-6xl mx-auto">
                        <h2 className="text-2xl md:text-3xl font-bold text-[#2A1E16] mb-8 text-center">
                            Serving All Coimbatore Areas &amp; Tamil Nadu
                        </h2>
                        <div className="flex flex-wrap gap-3 justify-center">
                            {COIMBATORE_AREAS.map((area) => (
                                <span key={area} className="bg-[#faf8f5] border border-orange-200 text-[#5c2c12] px-4 py-2 rounded-full text-sm font-medium shadow-sm hover:bg-orange-50 transition-colors">
                                    {area}
                                </span>
                            ))}
                        </div>
                        <p className="text-center text-gray-500 text-sm mt-6">
                            + Surrounding districts: Tiruppur, Erode, Salem, Nilgiris (Ooty), Palakkad (Kerala). 2–4 day delivery.
                        </p>
                    </div>
                </section>

                {/* Lead Capture */}
                <section className="py-16 px-4 bg-[#faf8f5]">
                    <div className="max-w-2xl mx-auto">
                        <LeadCapture
                            city="Coimbatore"
                            category="terracotta-tiles"
                            title="Get Coimbatore Price List + Free Sample Box"
                            subtitle="Curated terracotta samples delivered to your Coimbatore office in 2–3 days. Free for architects & designers across Tamil Nadu."
                        />
                    </div>
                </section>

                {/* FAQ */}
                <section className="py-20 px-4 bg-white">
                    <div className="max-w-4xl mx-auto">
                        <h2 className="text-3xl font-bold text-[#2A1E16] mb-10 text-center">
                            Coimbatore FAQ — Terracotta Tiles
                        </h2>
                        <div className="space-y-4">
                            {faqSchema.mainEntity.map((item, i) => (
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
                <section className="py-16 px-4 bg-gradient-to-r from-[#3d1f0f] to-[#8B4513] text-center">
                    <div className="max-w-3xl mx-auto">
                        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-[#F5F0EB]">Build Coimbatore&apos;s Next Landmark with Terracotta</h2>
                        <p className="text-[#C8C3BC] text-lg mb-8">From Peelamedu campuses to Avinashi Road offices and Kovaipudur villas — UrbanClay has the right terracotta tile for every Coimbatore project.</p>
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
