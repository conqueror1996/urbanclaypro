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
    title: "Terracotta Tiles Vizag | Clay & Exposed Brick Visakhapatnam | UrbanClay",
    description: "Visakhapatnam's #1 terracotta & clay tile supplier. ASTM B117 500hr salt-spray rated tiles for coastal Bay of Bengal conditions. Exposed brick, flexible clay tiles, terracotta jali from ₹45/sqft. 2–3 day delivery to Vizag.",
    keywords: [
        'terracotta tiles visakhapatnam',
        'clay tiles vizag',
        'exposed brick cladding vizag',
        'terracotta facade visakhapatnam',
        'coastal cladding vizag',
        'flexible brick tiles visakhapatnam',
        'vizag architect terracotta',
        'rushikonda villa tiles',
        'mvp colony cladding',
        'andhra pradesh terracotta',
        'brick cladding vizag',
        'clay wall tiles visakhapatnam',
        'wirecut bricks visakhapatnam',
        'terracotta jali vizag',
        'salt resistant tiles vizag',
        'coastal terracotta visakhapatnam',
        'facade tiles vizag architect',
        'handmade brick tiles visakhapatnam',
        'steel city facade tiles vizag',
        'terracotta tiles vizag price',
        ...getRegionalEnterpriseKeywords('vizag'),
    ],
    other: getRegionalGeoMeta('vizag'),
    openGraph: {
        title: "Terracotta Tiles Vizag | Coastal Salt-Resistant Clay Supplier | UrbanClay",
        description: "ASTM B117 500hr salt-spray rated terracotta tiles for Visakhapatnam's coastal climate. Exposed brick, flexible tiles, terracotta jali from ₹45/sqft. 2–3 day delivery.",
        url: 'https://claytile.in/vizag',
        siteName: 'UrbanClay',
        locale: 'en_IN',
        type: 'website',
        images: [{ url: 'https://claytile.in/og-image.png', width: 1200, height: 630, alt: 'UrbanClay — Terracotta Tiles Supplier in Visakhapatnam (Vizag)' }]
    },
    twitter: {
        card: 'summary_large_image',
        title: "Terracotta Tiles Vizag | UrbanClay India",
        description: "Salt-spray rated terracotta for Vizag's coastal Bay of Bengal conditions. From ₹45/sqft. 2–3 day delivery.",
        images: ['https://claytile.in/og-image.png']
    },
    alternates: { canonical: 'https://claytile.in/vizag' }
};

const localBusinessSchema = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': 'https://claytile.in/vizag#business',
    name: 'UrbanClay — Terracotta Tiles Visakhapatnam (Vizag)',
    description: 'Premium salt-resistant terracotta tiles, exposed wirecut bricks, flexible clay tiles and architectural facade panels supplier serving Visakhapatnam (Vizag) and coastal Andhra Pradesh. ASTM B117 500hr salt-spray rated for Bay of Bengal conditions.',
    url: 'https://claytile.in/vizag',
    telephone: '+91-8080081951',
    email: 'info@urbanclay.in',
    areaServed: [
        { '@type': 'City', name: 'Visakhapatnam', containedInPlace: { '@type': 'State', name: 'Andhra Pradesh', containedInPlace: { '@type': 'Country', name: 'India' } } },
        { '@type': 'AdministrativeArea', name: 'Coastal Andhra Pradesh' },
    ],
    hasMap: 'https://maps.google.com/?q=Visakhapatnam,Andhra+Pradesh',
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
            name: 'Are terracotta tiles resistant to salt air and sea breeze in Vizag?',
            acceptedAnswer: {
                '@type': 'Answer',
                text: 'Yes — UrbanClay terracotta tiles are ASTM B117 500-hour salt-spray rated, specifically tested for coastal environments like Visakhapatnam\'s Bay of Bengal coastline. Standard ceramic or stone cladding corrodes and effloresces within 2–3 years in Vizag\'s salt-laden sea breeze. Our kiln-fired vitrified terracotta has near-zero porosity after firing, making it impervious to salt penetration, chloride attack, and marine humidity cycles. It\'s the ideal facade material for Rushikonda, Bheemunipatnam, and any coastal property within 5 km of the sea.'
            }
        },
        {
            '@type': 'Question',
            name: 'How long does delivery take from your factory to Vizag / Visakhapatnam?',
            acceptedAnswer: {
                '@type': 'Answer',
                text: 'We dispatch Vizag orders same-day for orders placed before 2 PM IST. Standard transit from our dispatch hub to Visakhapatnam is 2–3 business days via road freight. Express delivery in 1–2 days is available for premium orders. We serve all Vizag localities — MVP Colony, Rushikonda, Madhurawada, Gajuwaka, Dwaraka Nagar, Steel City, and surrounding areas including Anakapalle, Payakaraopeta, and Bheemunipatnam. Freight charges are calculated by order weight; contact us for a freight estimate.'
            }
        },
        {
            '@type': 'Question',
            name: 'What terracotta products are best for luxury villas in Rushikonda, Vizag?',
            acceptedAnswer: {
                '@type': 'Answer',
                text: 'For Rushikonda luxury villas, we recommend: (1) Handmade Brick Tiles (₹120–₹220/sqft) for feature walls and internal accent walls — artisanal texture creates premium warmth. (2) Wirecut Exposed Bricks (₹45–₹95/sqft) for exterior facades and compound walls — industrial-chic look that is becoming increasingly popular along Vizag\'s luxury residential belt. (3) Terracotta Jali panels for balcony screens and courtyard dividers — combines traditional Andhra aesthetic with passive ventilation. (4) Flexible Brick Tiles (₹85–₹150/sqft) for curved surfaces and arched interiors. All are salt-spray rated for Rushikonda\'s beachfront conditions.'
            }
        },
        {
            '@type': 'Question',
            name: 'Can Andhra Pradesh architects get terracotta samples delivered to Vizag?',
            acceptedAnswer: {
                '@type': 'Answer',
                text: 'Yes. We offer a curated AP Architect Sample Box — 8–10 product samples covering wirecut bricks, flexible tiles, handmade tiles, terracotta jali, and facade panels — delivered to your Visakhapatnam office within 2–3 business days. The sample box is complimentary for registered architects and interior designers. Standard customers can request samples at a small handling fee, fully refundable on first order above ₹10,000. Contact us via the form below or call our Vizag project desk.'
            }
        },
        {
            '@type': 'Question',
            name: 'How do terracotta tiles perform during Vizag\'s heavy monsoon season?',
            acceptedAnswer: {
                '@type': 'Answer',
                text: 'Vizag receives 1,100–1,300 mm of annual rainfall concentrated in June–September, with high relative humidity (85–95%) for most of the coastal year. UrbanClay terracotta is kiln-fired at 1,050–1,100°C, making it one of the most water-resistant natural materials available. Our tiles have a water absorption rate below 6% (IS:3495 tested), well within safe limits for coastal monsoon climates. They do not warp, swell, or peel in sustained rain, unlike cement-based or acrylic tiles. The natural clay composition also resists biological growth (algae, moss) better than smooth surfaces, keeping facades clean through Vizag\'s long humid season.'
            }
        },
    ]
};

const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Terracotta Tile Supply — Visakhapatnam (Vizag)',
    provider: { '@id': 'https://claytile.in/vizag#business' },
    areaServed: { '@type': 'City', name: 'Visakhapatnam' },
    serviceType: 'Architectural Clay & Terracotta Products Supply',
    description: 'Supply of ASTM B117 salt-spray rated terracotta tiles, exposed wirecut bricks, flexible brick tiles, terracotta jali and facade panels for residential and commercial projects across Visakhapatnam and coastal Andhra Pradesh.',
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
        { '@type': 'ListItem', position: 2, name: 'Andhra Pradesh', item: 'https://claytile.in/andhra-pradesh' },
        { '@type': 'ListItem', position: 3, name: 'Visakhapatnam (Vizag)', item: 'https://claytile.in/vizag' },
    ]
};

const VIZAG_AREAS = [
    'MVP Colony', 'Rushikonda', 'Steel City', 'Dwaraka Nagar', 'Gajuwaka',
    'Madhurawada', 'Kommadi', 'Bheemunipatnam', 'Marripalem', 'Seethammadhara',
    'Jagadamba Junction', 'PM Palem', 'Bhimili', 'Yendada', 'Pendurthi',
    'Sabbavaram', 'Anakapalle', 'Bheemunipatnam Beach', 'NAD Junction', 'Payakaraopeta',
];

const PRODUCTS = [
    { name: 'Wirecut Exposed Brick', href: '/products/exposed-bricks/elevation-bricks', desc: 'Salt-spray rated industrial-modern brick ideal for Vizag\'s coastal commercial facades and Steel City projects.', from: '₹45' },
    { name: 'Flexible Brick Tiles', href: '/products/brick-wall-tiles/handmade-series-single-tone', desc: 'Thin clay tiles for curved coastal villa surfaces and contemporary IT campus interiors in Madhurawada.', from: '₹85' },
    { name: 'Handmade Brick Tiles', href: '/products/brick-wall-tiles/handmade-series-single-tone', desc: 'Artisanal warmth for Rushikonda luxury villa feature walls — premium texture rated for Bay of Bengal humidity.', from: '₹120' },
    { name: 'Terracotta Jali', href: '/products/cement-jaali/concrete-breeze-block', desc: 'Breathable screens for Vizag\'s coastal bungalows and resort balconies — passive ventilation meets Andhra craft.', from: '₹120' },
    { name: 'Facade Panels', href: '/products?category=terracotta-panels', desc: 'Large-format terracotta cladding panels for hotel exteriors, resort facades, and commercial campus skins in Vizag.', from: '₹350' },
    { name: 'Terracotta Roof Tiles', href: '/products/mangalore-roof-tiles/pressed-series', desc: 'Traditional clay roof tiles — excellent for Vizag\'s coastal bungalows and resort-style constructions.', from: '₹55' },
];

const USE_CASES = [
    {
        icon: '🏖️',
        title: 'Rushikonda Luxury Villas',
        desc: 'Visakhapatnam\'s premium hillside-coastal belt demands materials that survive salt air and look exceptional for decades. Our handmade brick tiles and wirecut exposed bricks are ASTM B117 rated and are increasingly the first choice for Rushikonda villa architects.',
        products: 'Handmade Brick Tiles (₹120–₹220/sqft) · Flexible Brick Tiles (₹85–₹150/sqft)',
    },
    {
        icon: '🏭',
        title: 'Steel City Industrial Facades',
        desc: 'Gajuwaka, the RINL Vizag Steel Plant township, and surrounding industrial zones are witnessing industrial-modern architectural upgrades. Wirecut exposed bricks deliver the raw industrial aesthetic with proven salt and moisture resistance.',
        products: 'Wirecut Exposed Bricks (₹45–₹95/sqft) · Facade Panels (₹350–₹800/sqft)',
    },
    {
        icon: '💻',
        title: 'IT Hub Commercial Campuses',
        desc: 'Madhurawada and Kommadi\'s emerging IT corridor is seeing campus-style commercial development. Terracotta facade panels and flexible brick tiles create warm, contemporary exteriors that photograph beautifully and age gracefully in Vizag\'s coastal light.',
        products: 'Facade Panels (₹350–₹800/sqft) · Flexible Brick Tiles (₹85–₹150/sqft)',
    },
    {
        icon: '🌊',
        title: 'Coastal Resort & Hotel Cladding',
        desc: 'Bheemunipatnam, Bhimili Beach, and Rushikonda\'s resort corridor require cladding that can withstand direct sea spray, monsoon rain, and 95% humidity year-round. Our salt-spray certified terracotta is the definitive solution — zero maintenance, zero peeling.',
        products: 'Terracotta Jali (₹120–₹220/sqft) · Facade Panels (₹350–₹800/sqft)',
    },
];

export default async function VizagPage() {
    if ((await resolveRequestRange()) === 'hybrid') redirect(isHybridHost(await getRequestHost()) ? '/products' : '/products?range=hybrid');
    return (
        <>
            <JsonLd data={localBusinessSchema} />
            <JsonLd data={faqSchema} />
            <JsonLd data={serviceSchema} />
            <JsonLd data={breadcrumbSchema} />
            <JsonLd data={generateEnterpriseClayFacadeGraph('vizag')} />

            <Header />

            <main className="min-h-screen bg-white">
                {/* Hero */}
                <section style={{ backgroundColor: '#1a1512' }} className="py-20 px-4">
                    <div className="max-w-6xl mx-auto">
                        <nav className="text-sm text-orange-200 mb-6 flex gap-2 items-center flex-wrap">
                            <Link href="/" className="hover:text-white transition-colors">Home</Link>
                            <span>›</span>
                            <Link href="/andhra-pradesh" className="hover:text-white transition-colors">Andhra Pradesh</Link>
                            <span>›</span>
                            <span className="text-white font-medium">Visakhapatnam (Vizag)</span>
                        </nav>
                        <div className="flex items-start gap-4 mb-6">
                            <span className="text-5xl">🌊</span>
                            <div>
                                <h1 className="text-4xl md:text-6xl font-bold leading-tight text-[#F5F0EB]">
                                    Terracotta Tiles<br />
                                    <span className="text-orange-300">Vizag</span>
                                </h1>
                                <p className="text-[#C8C3BC] text-lg mt-2 font-medium">Coastal Salt-Resistant Clay Tiles for Visakhapatnam & Andhra Pradesh</p>
                            </div>
                        </div>
                        <p className="text-xl text-[#C8C3BC] max-w-3xl leading-relaxed mb-8">
                            Vizag&apos;s Bay of Bengal location brings relentless salt air, 95% humidity, and heavy monsoons — the harshest conditions for any facade material. UrbanClay terracotta is ASTM B117 500hr salt-spray rated. The only clay tile proven for India&apos;s most demanding coastal city.
                        </p>
                        <div className="flex flex-wrap gap-4 text-sm">
                            {['From ₹45/sqft', '2–3 Day Vizag Delivery', 'ASTM B117 Salt-Spray Rated', 'AP Coverage', 'Free Architect Samples'].map(tag => (
                                <span key={tag} className="bg-white/15 backdrop-blur-sm border border-white/20 px-4 py-2 rounded-full font-medium text-[#F5F0EB]">{tag}</span>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Coastal Climate USP */}
                <section className="py-16 px-4 bg-blue-50 border-y border-blue-200">
                    <div className="max-w-6xl mx-auto">
                        <div className="text-center mb-10">
                            <h2 className="text-2xl md:text-3xl font-bold text-[#2A1E16] mb-3">
                                Why Vizag Needs Salt-Spray Certified Terracotta
                            </h2>
                            <p className="text-gray-600 max-w-2xl mx-auto">
                                Standard tiles fail within 3–5 years in Vizag&apos;s coastal environment. ASTM B117 rated terracotta lasts 50+ years — no peeling, no efflorescence, no salt damage.
                            </p>
                        </div>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                            {[
                                { stat: '500hr', label: 'Salt-spray rating', sub: 'ASTM B117 certified' },
                                { stat: '<6%', label: 'Water absorption', sub: 'IS:3495 tested' },
                                { stat: '50+yr', label: 'Coastal lifespan', sub: 'vs 5yr for standard tiles' },
                                { stat: '0 VOC', label: 'Zero toxic off-gassing', sub: '100% natural clay' },
                            ].map((item) => (
                                <div key={item.label} className="text-center bg-white rounded-2xl p-6 shadow-sm border border-blue-100">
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
                            Products Delivered to Vizag
                        </h2>
                        <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
                            All products dispatched same day. 2–3 day delivery across Visakhapatnam and coastal Andhra Pradesh.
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
                            Vizag Project Applications
                        </h2>
                        <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
                            From Rushikonda luxury villas to Steel City industrial facades — terracotta for every Vizag project type.
                        </p>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            {USE_CASES.map((uc) => (
                                <div key={uc.title} className="bg-[#faf8f5] rounded-2xl p-8 border border-orange-100 shadow-sm">
                                    <div className="text-4xl mb-4">{uc.icon}</div>
                                    <h3 className="text-xl font-bold text-[#2A1E16] mb-3">{uc.title}</h3>
                                    <p className="text-gray-600 leading-relaxed mb-4">{uc.desc}</p>
                                    <p className="text-sm font-medium text-[var(--terracotta)]">{uc.products}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Areas Served */}
                <section className="py-16 px-4 bg-[#faf8f5]">
                    <div className="max-w-6xl mx-auto">
                        <h2 className="text-2xl md:text-3xl font-bold text-[#2A1E16] mb-8 text-center">
                            Serving All Vizag Areas &amp; Coastal AP
                        </h2>
                        <div className="flex flex-wrap gap-3 justify-center">
                            {VIZAG_AREAS.map((area) => (
                                <span key={area} className="bg-white border border-orange-200 text-[#5c2c12] px-4 py-2 rounded-full text-sm font-medium shadow-sm hover:bg-orange-50 transition-colors">
                                    {area}
                                </span>
                            ))}
                        </div>
                        <p className="text-center text-gray-500 text-sm mt-6">
                            + Coastal AP districts: Srikakulam, Vizianagaram, East Godavari (Kakinada). 3–5 day delivery.
                        </p>
                    </div>
                </section>

                {/* Lead Capture */}
                <section className="py-16 px-4">
                    <div className="max-w-2xl mx-auto">
                        <LeadCapture
                            city="Vizag"
                            category="terracotta-tiles"
                            title="Get Vizag Price List + Free Coastal Sample Box"
                            subtitle="ASTM B117 salt-spray rated samples delivered to your Visakhapatnam office in 2–3 days. Complimentary for AP architects & interior designers."
                        />
                    </div>
                </section>

                {/* FAQ */}
                <section className="py-20 px-4 bg-white">
                    <div className="max-w-4xl mx-auto">
                        <h2 className="text-3xl font-bold text-[#2A1E16] mb-10 text-center">
                            Vizag FAQ — Terracotta Tiles & Coastal Cladding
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
                        <h2 className="text-3xl md:text-4xl font-bold text-[#F5F0EB] mb-4">Build for Vizag&apos;s Coast — Naturally</h2>
                        <p className="text-orange-100 text-lg mb-8">Salt air, monsoons, humidity — terracotta handles them all. Your facade will look better in year 20 than year 1.</p>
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
