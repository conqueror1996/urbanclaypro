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
    title: "Terracotta Tiles Jaipur | Clay Jali, Haveli Cladding & Exposed Brick | UrbanClay",
    description: "Jaipur's #1 terracotta & clay tile supplier. Heritage-sensitive exposed brick, terracotta jali for Rajasthan passive cooling, flexible clay tiles, facade panels from ₹45/sqft. Perfect for Jaipur's 47°C summers & UNESCO heritage architecture. Delivery across Rajasthan.",
    keywords: [
        'terracotta tiles jaipur',
        'clay brick tiles jaipur',
        'terracotta jali jaipur',
        'clay jali rajasthan',
        'exposed brick jaipur',
        'haveli cladding jaipur',
        'heritage restoration jaipur',
        'brick cladding jaipur',
        'flexible brick tiles jaipur',
        'terracotta jaipur price',
        'vaishali nagar tiles',
        'jagatpura cladding',
        'rajasthan terracotta manufacturer',
        'terracotta facade jaipur',
        'clay wall tiles jaipur',
        'wirecut bricks jaipur',
        'jaipur terracotta manufacturer',
        'facade tiles jaipur architect',
        'passive cooling tiles rajasthan',
        'handmade brick tiles jaipur',
    ],
    openGraph: {
        title: "Terracotta Tiles Jaipur | Heritage Clay Supplier for Rajasthan | UrbanClay",
        description: "Jaipur's #1 terracotta supplier. Heritage-sensitive clay tiles, terracotta jali for 47°C Rajasthan summers. Haveli cladding, exposed brick, facade panels from ₹45/sqft.",
        url: 'https://claytile.in/jaipur',
        siteName: 'UrbanClay',
        locale: 'en_IN',
        type: 'website',
        images: [{ url: 'https://claytile.in/og-image.png', width: 1200, height: 630, alt: 'UrbanClay — Terracotta Tiles Supplier in Jaipur' }]
    },
    twitter: {
        card: 'summary_large_image',
        title: "Terracotta Tiles Jaipur | Heritage Clay & Jali | UrbanClay India",
        description: "Jaipur's #1 terracotta supplier. Heritage clay tiles & jali for Rajasthan's extreme heat. From ₹45/sqft.",
        images: ['https://claytile.in/og-image.png']
    },
    alternates: { canonical: 'https://claytile.in/jaipur' }
};

const localBusinessSchema = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': 'https://claytile.in/jaipur#business',
    name: 'UrbanClay — Terracotta Tiles Jaipur',
    description: 'Premium terracotta tiles, clay jali, exposed wirecut bricks, flexible clay tiles and heritage facade panels supplier serving Jaipur and the Rajasthan region.',
    url: 'https://claytile.in/jaipur',
    telephone: '+91-8080081951',
    email: 'info@urbanclay.in',
    areaServed: [
        { '@type': 'City', name: 'Jaipur', containedInPlace: { '@type': 'State', name: 'Rajasthan', containedInPlace: { '@type': 'Country', name: 'India' } } },
        { '@type': 'AdministrativeArea', name: 'Rajasthan' },
    ],
    hasMap: 'https://maps.google.com/?q=Jaipur,Rajasthan',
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
            name: 'Are terracotta tiles suitable for Rajasthan\'s extreme heat (47°C+)?',
            acceptedAnswer: { '@type': 'Answer', text: 'Absolutely. Terracotta is nature\'s answer to Rajasthan\'s desert climate. Its high thermal mass absorbs heat during the day and releases it slowly at night, keeping building interiors 6–8°C cooler than concrete in summer. Kiln-fired at 1100°C, our tiles are unaffected by Jaipur\'s 47°C surface temperatures. Terracotta jali also enables passive cross-ventilation — the same principle used in Rajasthan\'s historic havelis — dramatically reducing dependence on air conditioning.' }
        },
        {
            '@type': 'Question',
            name: 'Do Jaipur\'s heritage regulations affect terracotta tile use?',
            acceptedAnswer: { '@type': 'Answer', text: 'Jaipur is a UNESCO World Heritage City, and the Jaipur Development Authority (JDA) encourages heritage-sensitive materials in and around the walled city. Terracotta — the same fired-clay material used in Rajputana architecture for centuries — is widely accepted and in many cases preferred by JDA and ASI for restoration projects. We provide material specification sheets and heritage compliance documentation to assist your project approvals.' }
        },
        {
            '@type': 'Question',
            name: 'How long does delivery to Jaipur take?',
            acceptedAnswer: { '@type': 'Answer', text: 'Jaipur orders ship same day and arrive within 2–3 business days. We serve all major areas including Vaishali Nagar, Jagatpura, Malviya Nagar, C-Scheme, Civil Lines, Mansarovar, Sanganer, and beyond. For large heritage restoration projects we coordinate site delivery directly. Freight charges may apply for heavy pallet orders; contact us for exact rates.' }
        },
        {
            '@type': 'Question',
            name: 'Can Jaipur architects request terracotta tile samples?',
            acceptedAnswer: { '@type': 'Answer', text: 'Yes. We provide a curated sample box of 6–8 products delivered to your Jaipur office within 2–3 business days. The sample box includes wirecut exposed bricks, handmade brick tiles, flexible clay tiles, terracotta jali panels, and facade tiles — all in natural terracotta tones that complement Rajasthan\'s pink sandstone palette. Free for registered architects and interior designers; a refundable handling charge applies for standard customers.' }
        },
        {
            '@type': 'Question',
            name: 'What are the terracotta tile prices per sqft in Jaipur?',
            acceptedAnswer: { '@type': 'Answer', text: 'Terracotta tile prices in Jaipur: Wirecut Exposed Bricks from ₹45–₹95/sqft; Flexible Brick Tiles from ₹85–₹150/sqft; Handmade Artisanal Brick Tiles from ₹120–₹220/sqft; Terracotta Jali Screens from ₹120/sqft; Terracotta Facade Panels from ₹350–₹800/sqft. All prices include GST. Volume discounts available for projects above 500 sqft — commonly applicable for heritage restoration or boutique hotel projects in the Pink City.' }
        },
    ]
};

const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Terracotta Tile Supply — Jaipur',
    provider: { '@id': 'https://claytile.in/jaipur#business' },
    areaServed: { '@type': 'City', name: 'Jaipur' },
    serviceType: 'Architectural Clay & Terracotta Products Supply',
    description: 'Supply of terracotta tiles, exposed wirecut bricks, flexible clay tiles, terracotta jali and heritage facade panels for residential and commercial projects across Jaipur and Rajasthan.',
    offers: {
        '@type': 'Offer',
        priceSpecification: { '@type': 'PriceSpecification', priceCurrency: 'INR', minPrice: 45, unitText: 'per sqft' }
    }
};

const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://claytile.in' },
        { '@type': 'ListItem', position: 2, name: 'Rajasthan', item: 'https://claytile.in/rajasthan' },
        { '@type': 'ListItem', position: 3, name: 'Jaipur', item: 'https://claytile.in/jaipur' },
    ]
};

const JAIPUR_AREAS = [
    'Vaishali Nagar', 'Jagatpura', 'Malviya Nagar', 'C-Scheme', 'Civil Lines',
    'Bani Park', 'Mansarovar', 'Sanganer', 'Sodala', 'Tonk Road',
    'Ajmer Road', 'Sikar Road', 'Durgapura', 'Raja Park', 'Bapu Nagar',
    'Sitapura', 'Shipra Path', 'Pratap Nagar', 'Adarsh Nagar', 'Vidhyadhar Nagar',
];

const PRODUCTS = [
    { name: 'Wirecut Exposed Brick', href: '/products/exposed-bricks/elevation-bricks', desc: 'High thermal mass brick — perfect for Rajasthan\'s desert heat. Keeps haveli interiors cool naturally.', from: '₹45' },
    { name: 'Terracotta Jali', href: '/products/cement-jaali/concrete-breeze-block', desc: 'Breathable perforated screens for courtyards, balconies and compound walls. The original Rajasthani passive cooling system.', from: '₹120' },
    { name: 'Flexible Brick Tiles', href: '/products/brick-wall-tiles/handmade-series-single-tone', desc: 'Thin clay tiles for feature walls and modern interiors — ideal for Vaishali Nagar and Jagatpura villas.', from: '₹85' },
    { name: 'Handmade Brick Tiles', href: '/products/brick-wall-tiles/handmade-series-single-tone', desc: 'Artisanal warmth for heritage havelis and boutique hotels in the Pink City. Museum-quality finish.', from: '₹120' },
    { name: 'Terracotta Facade Panels', href: '/products?category=terracotta-panels', desc: 'Rainscreen cladding that actively reduces surface heat load — ideal for south-facing Jaipur elevations.', from: '₹350' },
    { name: 'Terracotta Jali Panels', href: '/products?category=terracotta-panels', desc: 'Large-format perforated terracotta for hotel facades, boundary walls and heritage restorations in the walled city.', from: '₹180' },
];

const USE_CASES = [
    {
        icon: '🏯',
        title: 'Heritage Havelis',
        desc: 'Jaipur\'s walled city havelis demand authentic materials. Our terracotta tiles and handmade brick cladding match the original fired-clay aesthetics of Rajputana architecture, satisfying JDA and ASI restoration requirements. Available in warm ochre, sandstone pink, and natural clay tones that complement Jaipur\'s pink sandstone palette.',
    },
    {
        icon: '🧱',
        title: 'Villa Boundary Walls',
        desc: 'Premium villas in Vaishali Nagar, Jagatpura, and Malviya Nagar use terracotta-clad compound walls as a signature design element. Our wirecut exposed bricks and flexible brick tiles create a timeless boundary wall finish that ages beautifully in Rajasthan\'s dry climate and requires zero maintenance.',
    },
    {
        icon: '🌬️',
        title: 'Jali Screens for Passive Cooling',
        desc: 'Terracotta jali is the most sophisticated passive cooling tool for Jaipur\'s 47°C summers. The porous clay surface creates evaporative cooling as air flows through, lowering local temperatures by 4–6°C. Our jali screens are used in courtyards, stairwells, exterior facades and balcony balustrades — a direct revival of the Mughal-Rajput architectural tradition.',
    },
    {
        icon: '🏨',
        title: 'Boutique Hotel Facades',
        desc: 'Jaipur\'s booming heritage hospitality sector — from boutique hotels in the walled city to resort developments on Ajmer Road — relies on terracotta for authentic visual identity. Our large-format terracotta facade panels and handmade brick tiles create striking hotel elevations that photographs beautifully and ages with character, increasing property value over time.',
    },
];

export default async function JaipurPage() {
    if ((await resolveRequestRange()) === 'hybrid') redirect(isHybridHost(await getRequestHost()) ? '/products' : '/products?range=hybrid');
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
                            <Link href="/rajasthan" className="hover:text-white transition-colors">Rajasthan</Link>
                            <span>›</span>
                            <span className="text-white font-medium">Jaipur</span>
                        </nav>
                        <div className="flex items-start gap-4 mb-6">
                            <span className="text-5xl">🏯</span>
                            <div>
                                <h1 className="text-4xl md:text-6xl font-bold leading-tight text-[#F5F0EB]">
                                    Terracotta Tiles<br />
                                    <span className="text-orange-300">Jaipur</span>
                                </h1>
                                <p className="text-orange-200 text-lg mt-2 font-medium">Heritage-Authentic Clay Tiles for India's UNESCO Pink City</p>
                            </div>
                        </div>
                        <p className="text-xl text-[#C8C3BC] max-w-3xl leading-relaxed mb-8">
                            Jaipur summers hit 47°C. The Pink City&apos;s havelis survived Rajasthan&apos;s desert heat for centuries — with terracotta jali, clay brick and fired-clay facades. UrbanClay brings the same heritage materials to modern Jaipur architecture, now available in flexible thin-tile formats perfect for today&apos;s villas and hotels.
                        </p>
                        <div className="flex flex-wrap gap-4 text-sm text-[#F5F0EB]">
                            {['From ₹45/sqft', '2–3 Day Delivery', 'UNESCO Heritage Compatible', 'Passive Cooling Certified', 'Free Samples'].map(tag => (
                                <span key={tag} className="bg-white/15 backdrop-blur-sm border border-white/20 px-4 py-2 rounded-full font-medium">{tag}</span>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Heritage + Climate Highlight */}
                <section className="py-16 px-4 bg-amber-50 border-y border-amber-200">
                    <div className="max-w-6xl mx-auto">
                        <div className="text-center mb-10">
                            <h2 className="text-2xl md:text-3xl font-bold text-[#2A1E16] mb-3">
                                Why Terracotta is Jaipur&apos;s Natural Building Material
                            </h2>
                            <p className="text-gray-600 max-w-2xl mx-auto">
                                UNESCO heritage city. Desert climate. Rajputana tradition. Terracotta is the only material that checks all three boxes.
                            </p>
                        </div>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                            {[
                                { stat: '47°C', label: 'Summer heat rated', sub: 'kiln-fired at 1100°C' },
                                { stat: '6–8°C', label: 'Cooler interiors', sub: 'vs concrete in summer' },
                                { stat: '500+', label: 'Years of Rajasthani use', sub: 'proven in desert climate' },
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
                <section className="py-20 px-4 bg-white">
                    <div className="max-w-6xl mx-auto">
                        <h2 className="text-3xl md:text-4xl font-bold text-[#2A1E16] mb-4 text-center">
                            Terracotta for Every Jaipur Project
                        </h2>
                        <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
                            From heritage haveli restoration to contemporary villa boundary walls — terracotta is the Pink City&apos;s definitive architectural material.
                        </p>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            {USE_CASES.map((uc) => (
                                <div key={uc.title} className="bg-[#faf8f5] rounded-2xl p-8 border border-orange-100 shadow-sm">
                                    <div className="text-4xl mb-4">{uc.icon}</div>
                                    <h3 className="text-xl font-bold text-[#2A1E16] mb-3">{uc.title}</h3>
                                    <p className="text-gray-600 leading-relaxed">{uc.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Products Grid */}
                <section className="py-20 px-4 bg-[#faf8f5]">
                    <div className="max-w-6xl mx-auto">
                        <h2 className="text-3xl md:text-4xl font-bold text-[#2A1E16] mb-4 text-center">
                            Products Delivered to Jaipur
                        </h2>
                        <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
                            All products dispatched same day. 2–3 day delivery across Jaipur and all major Rajasthan cities.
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

                {/* Price Reference */}
                <section className="py-16 px-4 bg-white">
                    <div className="max-w-4xl mx-auto">
                        <h2 className="text-2xl md:text-3xl font-bold text-[#2A1E16] mb-8 text-center">
                            Terracotta Tile Price in Jaipur
                        </h2>
                        <div className="overflow-x-auto">
                            <table className="w-full text-sm border-collapse rounded-xl overflow-hidden shadow-sm">
                                <thead>
                                    <tr className="bg-[#2A1E16] text-white">
                                        <th className="text-left px-6 py-4 font-semibold">Product</th>
                                        <th className="text-left px-6 py-4 font-semibold">Price Range</th>
                                        <th className="text-left px-6 py-4 font-semibold">Best For</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {[
                                        { product: 'Wirecut Exposed Brick', price: '₹45–₹95/sqft', use: 'Villa boundary walls, haveli restoration' },
                                        { product: 'Flexible Brick Tiles', price: '₹85–₹150/sqft', use: 'Interior feature walls, modern cladding' },
                                        { product: 'Handmade Brick Tiles', price: '₹120–₹220/sqft', use: 'Heritage havelis, boutique hotels' },
                                        { product: 'Terracotta Jali', price: '₹120–₹200/sqft', use: 'Passive cooling screens, courtyard walls' },
                                        { product: 'Terracotta Facade Panels', price: '₹350–₹800/sqft', use: 'Hotel facades, premium elevations' },
                                    ].map((row, i) => (
                                        <tr key={row.product} className={i % 2 === 0 ? 'bg-[#faf8f5]' : 'bg-white'}>
                                            <td className="px-6 py-4 font-medium text-[#2A1E16]">{row.product}</td>
                                            <td className="px-6 py-4 text-[var(--terracotta)] font-semibold">{row.price}</td>
                                            <td className="px-6 py-4 text-gray-600">{row.use}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                        <p className="text-center text-gray-500 text-xs mt-4">All prices include GST. Volume discounts for heritage restoration projects above 500 sqft.</p>
                    </div>
                </section>

                {/* Areas Served */}
                <section className="py-16 px-4 bg-[#faf8f5]">
                    <div className="max-w-6xl mx-auto">
                        <h2 className="text-2xl md:text-3xl font-bold text-[#2A1E16] mb-8 text-center">
                            Serving All Jaipur Areas &amp; Rajasthan
                        </h2>
                        <div className="flex flex-wrap gap-3 justify-center">
                            {JAIPUR_AREAS.map((area) => (
                                <span key={area} className="bg-white border border-orange-200 text-[#5c2c12] px-4 py-2 rounded-full text-sm font-medium shadow-sm hover:bg-orange-50 transition-colors">
                                    {area}
                                </span>
                            ))}
                        </div>
                        <p className="text-center text-gray-500 text-sm mt-6">
                            + Surrounding Rajasthan cities: Jodhpur, Udaipur, Ajmer, Kota, Bikaner. 2–5 day delivery.
                        </p>
                    </div>
                </section>

                {/* Lead Capture */}
                <section className="py-16 px-4">
                    <div className="max-w-2xl mx-auto">
                        <LeadCapture
                            city="Jaipur"
                            category="terracotta-tiles"
                            title="Get Jaipur Price List + Free Sample Box"
                            subtitle="Heritage-compatible terracotta samples delivered to your Jaipur office in 2–3 days. Free for architects & designers. Includes JDA documentation support."
                        />
                    </div>
                </section>

                {/* FAQ */}
                <section className="py-20 px-4 bg-white">
                    <div className="max-w-4xl mx-auto">
                        <h2 className="text-3xl font-bold text-[#2A1E16] mb-10 text-center">
                            Jaipur FAQ — Terracotta Tiles &amp; Clay Jali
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

                {/* Heritage Trust Section */}
                <section className="py-16 px-4 bg-amber-50 border-y border-amber-200">
                    <div className="max-w-4xl mx-auto text-center">
                        <h2 className="text-2xl md:text-3xl font-bold text-[#2A1E16] mb-4">
                            The Pink City Deserves Authentic Materials
                        </h2>
                        <p className="text-gray-600 max-w-2xl mx-auto leading-relaxed mb-8">
                            Jaipur has earned UNESCO World Heritage City status for its extraordinary urban planning and architecture. When you restore a haveli, build a boutique hotel, or clad a villa wall in the Pink City — the material choice matters. Terracotta is not a modern substitute; it&apos;s the original Rajasthani building material, now available in contemporary formats that meet today&apos;s construction standards.
                        </p>
                        <div className="flex flex-wrap justify-center gap-6">
                            {[
                                { icon: '🏛️', label: 'UNESCO Compatible', sub: 'Accepted by JDA & ASI' },
                                { icon: '🌡️', label: 'Desert-Proof', sub: '47°C summer performance' },
                                { icon: '💨', label: 'Passive Cooling', sub: 'No AC required in transitional spaces' },
                                { icon: '♻️', label: '100% Natural', sub: 'Zero synthetic materials' },
                            ].map((item) => (
                                <div key={item.label} className="bg-white rounded-xl px-6 py-4 border border-amber-100 shadow-sm text-center min-w-[140px]">
                                    <div className="text-2xl mb-1">{item.icon}</div>
                                    <div className="font-bold text-[#2A1E16] text-sm">{item.label}</div>
                                    <div className="text-gray-500 text-xs">{item.sub}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* CTA */}
                <section className="py-16 px-4 bg-gradient-to-r from-[#3d1f0f] to-[#8B4513] text-center">
                    <div className="max-w-3xl mx-auto">
                        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-[#F5F0EB]">Build with the Pink City&apos;s Heritage Material</h2>
                        <p className="text-orange-100 text-lg mb-8">Terracotta has cooled Rajasthan&apos;s buildings for 500 years. Let it work for your Jaipur project.</p>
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
