import { redirect } from 'next/navigation';
import { resolveRequestRange, getRequestHost, isHybridHost } from '@/lib/range-resolver';
import { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import JsonLd from '@/components/JsonLd';
import LeadCapture from '@/components/LeadCapture';

export const revalidate = 86400;

export const metadata: Metadata = {
    title: 'Terracotta Tiles Chandigarh | Exposed Brick Cladding | UrbanClay',
    description: 'Premium terracotta & clay tile supplier for Chandigarh, Mohali & Panchkula. Freeze-thaw rated exposed brick, flexible clay tiles, wirecut bricks — from ₹45/sqft. 3–4 day delivery across Punjab & Haryana.',
    keywords: [
        'terracotta tiles chandigarh',
        'exposed brick cladding chandigarh',
        'clay tiles mohali',
        'flexible brick tiles panchkula',
        'terracotta facade chandigarh',
        'brick cladding zirakpur',
        'Le Corbusier architecture restoration chandigarh',
        'heritage brick tiles chandigarh',
        'wirecut bricks chandigarh',
        'punjab terracotta supplier',
        'clay wall tiles chandigarh',
        'terracotta jali chandigarh',
        'handmade brick tiles chandigarh',
        'facade tiles chandigarh architect',
        'freeze thaw rated tiles chandigarh',
        'terracotta tiles panchkula',
        'brick cladding mohali it park',
        'chandigarh terracotta manufacturer',
    ],
    openGraph: {
        title: 'Terracotta Tiles Chandigarh | Exposed Brick & Clay Facade | UrbanClay',
        description: 'Premium freeze-thaw rated terracotta tiles for Chandigarh, Mohali & Panchkula. Heritage brick, flexible clay tiles, facade panels from ₹45/sqft. 3–4 day delivery.',
        url: 'https://claytile.in/chandigarh',
        siteName: 'UrbanClay',
        locale: 'en_IN',
        type: 'website',
        images: [{ url: 'https://claytile.in/og-image.png', width: 1200, height: 630, alt: 'UrbanClay — Terracotta Tiles Supplier in Chandigarh' }],
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Terracotta Tiles Chandigarh | UrbanClay India',
        description: 'Freeze-thaw rated clay tiles for Punjab winters. Exposed brick, flexible tiles & terracotta facade panels from ₹45/sqft.',
        images: ['https://claytile.in/og-image.png'],
    },
    alternates: { canonical: 'https://claytile.in/chandigarh' },
};

const localBusinessSchema = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': 'https://claytile.in/chandigarh#business',
    name: 'UrbanClay — Terracotta Tiles Chandigarh',
    description: 'Premium freeze-thaw rated terracotta tiles, exposed wirecut bricks, flexible clay tiles and heritage brick cladding supplier serving Chandigarh, Mohali, Panchkula and the tri-city region.',
    url: 'https://claytile.in/chandigarh',
    telephone: '+91-8080081951',
    email: 'info@urbanclay.in',
    areaServed: [
        { '@type': 'City', name: 'Chandigarh', containedInPlace: { '@type': 'Country', name: 'India' } },
        { '@type': 'City', name: 'Mohali', containedInPlace: { '@type': 'State', name: 'Punjab', containedInPlace: { '@type': 'Country', name: 'India' } } },
        { '@type': 'City', name: 'Panchkula', containedInPlace: { '@type': 'State', name: 'Haryana', containedInPlace: { '@type': 'Country', name: 'India' } } },
        { '@type': 'AdministrativeArea', name: 'Punjab' },
        { '@type': 'AdministrativeArea', name: 'Haryana' },
    ],
    hasMap: 'https://maps.google.com/?q=Chandigarh,India',
    openingHoursSpecification: { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], opens: '09:00', closes: '18:00' },
    sameAs: ['https://claytile.in/stone-series', 'https://claytile.in'],
    priceRange: '₹₹',
};

const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
        {
            '@type': 'Question',
            name: 'Are terracotta tiles suitable for Chandigarh\'s extreme Punjab winters (−2°C) and hot summers (42°C)?',
            acceptedAnswer: {
                '@type': 'Answer',
                text: 'Absolutely. Chandigarh\'s climate swings from −2°C in winter to 42°C in summer — a 44°C range that destroys ceramic and vitrified tiles through freeze-thaw cycling. UrbanClay\'s kiln-fired terracotta tiles are rated for repeated freeze-thaw cycles with less than 0.5% water absorption, preventing the micro-cracking that plagues cheaper tiles. The same thermal mass that keeps interiors cool in summer also buffers against cold in winter. Terracotta has been used in Punjab\'s architecture for centuries precisely because it handles this climate.',
            },
        },
        {
            '@type': 'Question',
            name: 'How long does delivery take to Chandigarh and Mohali from your factory?',
            acceptedAnswer: {
                '@type': 'Answer',
                text: 'Orders dispatched from our Mumbai factory typically reach Chandigarh, Mohali, and Panchkula in 3–4 business days via dedicated freight. For large IT campus or commercial projects in Mohali, we offer palletised bulk dispatch with freight rates negotiated on project volume. Zirakpur and Derabassi receive delivery within the same 3–4 day window. SAS Nagar (Mohali), Kharar, and Ropar are within 1 day of Chandigarh. Contact us for exact freight quotes.',
            },
        },
        {
            '@type': 'Question',
            name: 'Can terracotta brick tiles be used for Mohali IT campus and office facade cladding?',
            acceptedAnswer: {
                '@type': 'Answer',
                text: 'Yes — in fact, exposed brick and terracotta cladding are the dominant aesthetic for IT campuses in Mohali Phase 7, Phase 8, and IT Park Mohali. Our wirecut exposed bricks (₹45–₹95/sqft) and flexible brick tiles (₹85–₹150/sqft) are GRIHA-compatible and can support green building ratings for commercial projects. We\'ve supplied to multiple tech campuses in North India. Samples and project specification sheets are available for architects and PMCs.',
            },
        },
        {
            '@type': 'Question',
            name: 'What products are recommended for Panchkula luxury villas and exterior cladding?',
            acceptedAnswer: {
                '@type': 'Answer',
                text: 'For Panchkula Sector 5, 10, and 20 villas, our most-specified products are: (1) Handmade Brick Tiles (₹120–₹220/sqft) for feature façades and feature walls — the texture variation matches the premium villa aesthetic. (2) Wirecut Exposed Bricks (₹45–₹95/sqft) for boundary walls and compound cladding. (3) Terracotta Jali panels for screened balconies. (4) Flexible Brick Tiles for interior accent walls in living areas. All are freeze-thaw rated for Punjab winters.',
            },
        },
        {
            '@type': 'Question',
            name: 'Can Chandigarh and Mohali architects get terracotta tile samples before specifying?',
            acceptedAnswer: {
                '@type': 'Answer',
                text: 'Yes. We provide a curated sample box of 6–8 terracotta products — covering wirecut bricks, flexible tiles, handmade tiles, terracotta jali, and facade panels — delivered to your Chandigarh or Mohali office in 3–4 business days. Sample boxes are free for registered architects, interior designers, and PMCs. Standard clients may request samples with a small refundable handling charge. Contact us via the form on this page to register as a trade professional.',
            },
        },
    ],
};

const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Terracotta Tile Supply — Chandigarh',
    provider: { '@id': 'https://claytile.in/chandigarh#business' },
    areaServed: { '@type': 'City', name: 'Chandigarh' },
    serviceType: 'Architectural Clay & Terracotta Products Supply',
    description: 'Supply of freeze-thaw rated terracotta tiles, exposed wirecut bricks, flexible brick tiles, terracotta jali and facade panels for residential and commercial projects across Chandigarh, Mohali, Panchkula and the tri-city region.',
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
        { '@type': 'ListItem', position: 2, name: 'Punjab', item: 'https://claytile.in/punjab' },
        { '@type': 'ListItem', position: 3, name: 'Chandigarh', item: 'https://claytile.in/chandigarh' },
    ],
};

const CHANDIGARH_AREAS = [
    'Sector 17', 'Sector 35', 'Sector 43', 'Sector 8',
    'Manimajra', 'Mohali Phase 7', 'Mohali Phase 8', 'IT Park Mohali',
    'Aerocity Mohali', 'Panchkula Sector 5', 'Panchkula Sector 10', 'Panchkula Sector 20',
    'Zirakpur', 'Derabassi', 'Kharar', 'Morinda',
    'Ropar', 'SAS Nagar', 'Mullanpur', 'New Chandigarh',
];

const PRODUCTS = [
    { name: 'Wirecut Exposed Brick', href: '/products/exposed-bricks/elevation-bricks', desc: 'Freeze-thaw rated exposed bricks — the backbone of Chandigarh\'s Modernist heritage and Mohali\'s IT campus facades.', from: '₹45' },
    { name: 'Flexible Brick Tiles', href: '/products/brick-wall-tiles/handmade-series-single-tone', desc: 'Thin-cut clay tiles for Panchkula villas and Zirakpur premium apartments. Easy application, authentic brick look.', from: '₹85' },
    { name: 'Handmade Brick Tiles', href: '/products/brick-wall-tiles/handmade-series-single-tone', desc: 'Artisanal texture for luxury interiors and feature facades in Panchkula Sectors 5, 10 & 20.', from: '₹120' },
    { name: 'Terracotta Jali', href: '/products/cement-jaali/concrete-breeze-block', desc: 'Breathable screens and balcony infill — perfect for Chandigarh\'s courtyard architecture and Le Corbusier-inspired design.', from: '₹120' },
    { name: 'Facade Panels', href: '/products?category=terracotta-panels', desc: 'Large-format terracotta cladding for Mohali IT Park office buildings and institutional facades.', from: '₹350' },
    { name: 'Heritage Restoration Brick', href: '/products/exposed-bricks/elevation-bricks', desc: 'Period-matched clay bricks for Chandigarh\'s Modernist heritage buildings and institutional restorations.', from: '₹55' },
];

const USE_CASES = [
    {
        title: 'Chandigarh Modernist Heritage Restoration',
        icon: '🏛️',
        desc: 'Le Corbusier\'s Chandigarh is a UNESCO-recognised Modernist masterpiece. The Secretariat, High Court, and Capitol Complex all feature exposed concrete and brick detailing. For sympathetic restoration and new construction in the spirit of the city\'s character, our wirecut exposed bricks and heritage-match clay tiles are specified by Chandigarh\'s conservation architects.',
        price: '₹45–₹150/sqft',
    },
    {
        title: 'Mohali IT Campus Facades',
        icon: '🖥️',
        desc: 'Mohali\'s IT Park, Phase 7, Phase 8, and Aerocity host major tech campuses that demand low-maintenance, high-durability facade cladding. Exposed brick tiles and terracotta facade panels are GRIHA-compatible, supporting green building ratings. Our flexible brick tiles cut installation time by 60% vs traditional masonry.',
        price: '₹65–₹350/sqft',
    },
    {
        title: 'Panchkula Luxury Villas',
        icon: '🏡',
        desc: 'Panchkula Sectors 5, 10, and 20 feature some of the most premium residential construction in North India. Handmade brick tiles and wirecut exposed bricks are the finish of choice for architects specifying premium villa exteriors and boundary walls — materials that perform across the −2°C to 42°C Punjab climate range without chipping or cracking.',
        price: '₹85–₹220/sqft',
    },
    {
        title: 'Zirakpur Premium Residential',
        icon: '🏢',
        desc: 'Zirakpur and Derabassi have emerged as high-density premium residential corridors for Chandigarh\'s professional class. Modern apartment projects use flexible brick tiles for lobbies, feature walls, and exterior accent cladding to differentiate from standard ceramic-tiled buildings. Freeze-thaw rated for Punjab winters.',
        price: '₹65–₹150/sqft',
    },
];

export default async function ChandigarhPage() {
    if ((await resolveRequestRange()) === 'hybrid') redirect(isHybridHost(await getRequestHost()) ? '/products' : '/stone-series/products');
    return (
        <>
            <JsonLd data={localBusinessSchema} />
            <JsonLd data={faqSchema} />
            <JsonLd data={serviceSchema} />
            <JsonLd data={breadcrumbSchema} />

            <Header />

            <main className="min-h-screen bg-white">
                {/* Hero */}
                <section style={{ backgroundColor: '#1a1512' }} className="py-20 px-4">
                    <div className="max-w-6xl mx-auto">
                        <nav className="text-sm text-orange-200 mb-6 flex gap-2 items-center flex-wrap">
                            <Link href="/" className="hover:text-white transition-colors">Home</Link>
                            <span>›</span>
                            <Link href="/punjab" className="hover:text-white transition-colors">Punjab</Link>
                            <span>›</span>
                            <span className="text-white font-medium">Chandigarh</span>
                        </nav>
                        <div className="flex items-start gap-4 mb-6">
                            <span className="text-5xl">🏛️</span>
                            <div>
                                <h1 className="text-4xl md:text-6xl font-bold leading-tight text-[#F5F0EB]">
                                    Terracotta Tiles<br />
                                    <span className="text-orange-300">Chandigarh</span>
                                </h1>
                                <p className="text-[#C8C3BC] text-lg mt-2 font-medium">Heritage Clay Tiles for India&apos;s Most Planned City</p>
                            </div>
                        </div>
                        <p className="text-xl text-orange-100 max-w-3xl leading-relaxed mb-8">
                            Le Corbusier built Chandigarh with exposed brick and raw materials as its soul. Punjab&apos;s −2°C winters and 42°C summers demand freeze-thaw rated clay tiles — not ceramic that cracks. UrbanClay brings India&apos;s finest terracotta to Chandigarh, Mohali, and Panchkula.
                        </p>
                        <div className="flex flex-wrap gap-4 text-sm text-[#F5F0EB]">
                            {['From ₹45/sqft', '3–4 Day Delivery', 'Freeze-Thaw Rated', 'Punjab + Haryana Coverage', 'Free Architect Samples'].map(tag => (
                                <span key={tag} className="bg-white/15 backdrop-blur-sm border border-white/20 px-4 py-2 rounded-full font-medium">{tag}</span>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Climate Credentials */}
                <section className="py-16 px-4 bg-amber-50 border-y border-amber-200">
                    <div className="max-w-6xl mx-auto">
                        <div className="text-center mb-10">
                            <h2 className="text-2xl md:text-3xl font-bold text-[#2A1E16] mb-3">
                                Why Terracotta Outlasts All Other Tiles in Punjab&apos;s Climate
                            </h2>
                            <p className="text-gray-600 max-w-2xl mx-auto">
                                Chandigarh&apos;s 44°C annual temperature swing is one of the most punishing for building materials. Terracotta alone is engineered for it.
                            </p>
                        </div>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                            {[
                                { stat: '−2°C', label: 'Winter rated', sub: 'freeze-thaw cycle certified' },
                                { stat: '42°C', label: 'Summer rated', sub: 'thermal mass keeps interiors cool' },
                                { stat: '<0.5%', label: 'Water absorption', sub: 'no cracking in Punjab frost' },
                                { stat: '50+ yrs', label: 'Service life', sub: 'vs 10–15 yrs for ceramic' },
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
                            Products Delivered to Chandigarh & Tri-City
                        </h2>
                        <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
                            All products dispatched same day from our factory. 3–4 day delivery across Chandigarh, Mohali, Panchkula, Zirakpur and surrounding areas.
                        </p>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {PRODUCTS.map((product) => (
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

                {/* Use Cases */}
                <section className="py-20 px-4 bg-white">
                    <div className="max-w-6xl mx-auto">
                        <h2 className="text-3xl md:text-4xl font-bold text-[#2A1E16] mb-4 text-center">
                            Where Terracotta is Transforming Chandigarh
                        </h2>
                        <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
                            From Le Corbusier-era restoration to Mohali&apos;s IT corridors and Panchkula&apos;s luxury villas — clay tiles are the material of choice for North India&apos;s most demanding projects.
                        </p>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            {USE_CASES.map((uc) => (
                                <div key={uc.title} className="bg-[#faf8f5] rounded-2xl p-8 border border-orange-100 shadow-sm">
                                    <div className="text-4xl mb-4">{uc.icon}</div>
                                    <h3 className="text-xl font-bold text-[#2A1E16] mb-3">{uc.title}</h3>
                                    <p className="text-gray-600 leading-relaxed mb-4">{uc.desc}</p>
                                    <span className="inline-block bg-orange-100 text-[#5c2c12] font-semibold text-sm px-4 py-1.5 rounded-full">{uc.price}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Price Table */}
                <section className="py-16 px-4 bg-[#faf8f5]">
                    <div className="max-w-4xl mx-auto">
                        <h2 className="text-2xl md:text-3xl font-bold text-[#2A1E16] mb-8 text-center">
                            Terracotta Tile Price Guide — Chandigarh 2025
                        </h2>
                        <div className="overflow-x-auto rounded-2xl shadow-sm border border-gray-100">
                            <table className="w-full bg-white text-sm">
                                <thead>
                                    <tr className="bg-[#3d1f0f] text-white">
                                        <th className="text-left px-6 py-4 font-semibold">Product</th>
                                        <th className="text-left px-6 py-4 font-semibold">Price Range</th>
                                        <th className="text-left px-6 py-4 font-semibold">Best For</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-100">
                                    {[
                                        { product: 'Wirecut Exposed Bricks', price: '₹45–₹95/sqft', best: 'IT campus facades, heritage restoration' },
                                        { product: 'Flexible Brick Tiles', price: '₹85–₹150/sqft', best: 'Villas, apartments, feature walls' },
                                        { product: 'Handmade Brick Tiles', price: '₹120–₹220/sqft', best: 'Panchkula luxury villas, premium interiors' },
                                        { product: 'Terracotta Jali', price: '₹120–₹200/sqft', best: 'Balcony screens, boundary infill' },
                                        { product: 'Terracotta Facade Panels', price: '₹350–₹800/sqft', best: 'Mohali IT Park, institutional buildings' },
                                    ].map((row) => (
                                        <tr key={row.product} className="hover:bg-orange-50 transition-colors">
                                            <td className="px-6 py-4 font-medium text-[#2A1E16]">{row.product}</td>
                                            <td className="px-6 py-4 text-[var(--terracotta)] font-semibold">{row.price}</td>
                                            <td className="px-6 py-4 text-gray-600">{row.best}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                        <p className="text-center text-gray-500 text-xs mt-4">All prices ex-factory. Freight to Chandigarh/Mohali: 3–4 days. Contact us for bulk project pricing.</p>
                    </div>
                </section>

                {/* Areas Served */}
                <section className="py-16 px-4 bg-white">
                    <div className="max-w-6xl mx-auto">
                        <h2 className="text-2xl md:text-3xl font-bold text-[#2A1E16] mb-8 text-center">
                            Serving All Chandigarh Tri-City Areas
                        </h2>
                        <div className="flex flex-wrap gap-3 justify-center">
                            {CHANDIGARH_AREAS.map((area) => (
                                <span key={area} className="bg-[#faf8f5] border border-orange-200 text-[#5c2c12] px-4 py-2 rounded-full text-sm font-medium shadow-sm hover:bg-orange-50 transition-colors">
                                    {area}
                                </span>
                            ))}
                        </div>
                        <p className="text-center text-gray-500 text-sm mt-6">
                            + Surrounding areas: Ambala, Ludhiana, Jalandhar, Shimla foothills. 3–5 day delivery across Punjab & Haryana.
                        </p>
                    </div>
                </section>

                {/* Lead Capture */}
                <section className="py-16 px-4 bg-[#faf8f5]">
                    <div className="max-w-2xl mx-auto">
                        <LeadCapture
                            city="Chandigarh"
                            category="terracotta-tiles"
                            title="Get Chandigarh Price List + Free Sample Box"
                            subtitle="Freeze-thaw certified samples delivered to your Chandigarh or Mohali office in 3–4 days. Free for architects & designers."
                        />
                    </div>
                </section>

                {/* FAQ */}
                <section className="py-20 px-4 bg-white">
                    <div className="max-w-4xl mx-auto">
                        <h2 className="text-3xl font-bold text-[#2A1E16] mb-10 text-center">
                            Chandigarh FAQ — Terracotta Tiles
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
                <section className="py-16 px-4 text-center" style={{ background: 'linear-gradient(to right, #3d1f0f, #5c2c12)' }}>
                    <div className="max-w-3xl mx-auto">
                        <h2 className="text-3xl md:text-4xl font-bold text-[#F5F0EB] mb-4">Clay Tiles Built for Punjab&apos;s Extremes</h2>
                        <p className="text-orange-100 text-lg mb-8">Freeze-thaw rated. Architect-specified. Delivered to Chandigarh in 3–4 days.</p>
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
