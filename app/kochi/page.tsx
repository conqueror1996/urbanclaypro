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
    title: 'Terracotta Tiles Kochi | Clay Brick Tiles Kerala | Coastal Heritage Cladding | UrbanClay',
    description: "Kochi's #1 terracotta & clay tile supplier. ASTM B117 salt-spray rated — built for Kerala's 3,000mm monsoon and coastal air. Flexible brick tiles, terracotta jali, exposed brick from ₹45/sqft. Fort Kochi heritage & InfoPark commercial projects.",
    keywords: [
        'terracotta tiles kochi',
        'clay brick tiles kerala',
        'flexible brick tiles kerala',
        'exposed brick kochi',
        'terracotta jali kerala',
        'coastal tiles kochi',
        'monsoon resistant terracotta kochi',
        'heritage restoration fort kochi',
        'InfoPark office cladding kochi',
        'kakkanad commercial tiles',
        'brick cladding ernakulam',
        'terracotta facade kochi price',
        'handmade brick tiles kochi',
        'clay wall tiles kerala',
        'wirecut bricks kochi',
        'kochi terracotta manufacturer',
        'facade tiles kochi architect',
        'salt spray resistant tiles kerala',
        'boutique hotel cladding kochi',
        'fort kochi heritage tiles',
        ...getRegionalEnterpriseKeywords('kochi'),
    ],
    other: getRegionalGeoMeta('kochi'),
    openGraph: {
        title: 'Terracotta Tiles Kochi | Coastal & Monsoon Rated Clay Supplier | UrbanClay',
        description: "Kochi's #1 terracotta supplier — ASTM B117 salt-spray rated for 85%+ coastal humidity. Fort Kochi heritage restoration, InfoPark campuses, luxury villas. From ₹45/sqft.",
        url: 'https://claytile.in/kochi',
        siteName: 'UrbanClay',
        locale: 'en_IN',
        type: 'website',
        images: [{ url: 'https://claytile.in/og-image.png', width: 1200, height: 630, alt: 'UrbanClay — Terracotta Tiles Supplier in Kochi, Kerala' }],
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Terracotta Tiles Kochi | UrbanClay India',
        description: 'ASTM B117 salt-spray rated terracotta for Kerala\'s coast & monsoon. Heritage, IT campus & villa cladding from ₹45/sqft.',
        images: ['https://claytile.in/og-image.png'],
    },
    alternates: { canonical: 'https://claytile.in/kochi' },
};

const localBusinessSchema = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': 'https://claytile.in/kochi#business',
    name: 'UrbanClay — Terracotta Tiles Kochi',
    description: 'Premium monsoon- and salt-spray-resistant terracotta tiles, exposed brick, flexible clay tiles, terracotta jali and architectural facade panels supplier serving Kochi and all of Kerala.',
    url: 'https://claytile.in/kochi',
    telephone: '+91-8080081951',
    email: 'info@urbanclay.in',
    areaServed: [
        { '@type': 'City', name: 'Kochi', containedInPlace: { '@type': 'State', name: 'Kerala', containedInPlace: { '@type': 'Country', name: 'India' } } },
        { '@type': 'AdministrativeArea', name: 'Ernakulam District' },
        { '@type': 'State', name: 'Kerala' },
    ],
    hasMap: 'https://maps.google.com/?q=Kochi,Kerala',
    openingHoursSpecification: {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        opens: '09:00',
        closes: '18:00',
    },
    sameAs: ['https://urbanclay.in', 'https://claytile.in'],
    priceRange: '₹₹',
};

const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
        {
            '@type': 'Question',
            name: 'Can terracotta tiles handle Kochi\'s monsoon and 3,000mm annual rainfall?',
            acceptedAnswer: {
                '@type': 'Answer',
                text: 'Yes — UrbanClay terracotta tiles are vitrified through high-temperature kiln firing (1050–1100°C), giving them a water absorption rate below 6% and an impervious clay body. Regular ceramic or adhesive tiles delaminate when repeatedly soaked and dried through Kerala\'s intense monsoon cycles. Our terracotta is unaffected by saturation, freeze-thaw, or tropical downpours. We recommend a penetrating silicone sealer for exteriors in Kochi — adding zero maintenance overhead for the next 25+ years.',
            },
        },
        {
            '@type': 'Question',
            name: 'Are these tiles rated for coastal salt-air conditions near Fort Kochi and Marine Drive?',
            acceptedAnswer: {
                '@type': 'Answer',
                text: 'Absolutely. UrbanClay\'s exposed brick and flexible tile range is tested to ASTM B117 — a 500-hour salt-spray standard used for marine-grade materials. The fired clay body contains no metallic binders or soluble salts that corrode in coastal air (unlike most adhesive-backed composite tiles). Buildings along Marine Drive, Fort Kochi waterfront, and Vypeen Island are ideal use cases. We specifically recommend our wirecut exposed bricks and vitrified flexible brick tiles for direct coastal facades.',
            },
        },
        {
            '@type': 'Question',
            name: 'How long does delivery to Kochi take from your factory?',
            acceptedAnswer: {
                '@type': 'Answer',
                text: 'Standard delivery from our dispatch hub to Kochi is 2–3 business days. Orders placed before 12 PM are dispatched the same day. We cover all Kochi neighbourhoods — Ernakulam, Fort Kochi, Kakkanad, InfoPark, Edapally, Aluva, and beyond. For large commercial orders (500+ sqft), we arrange dedicated freight with live tracking. Samples are couriered within 24 hours.',
            },
        },
        {
            '@type': 'Question',
            name: 'What specifications are recommended for Fort Kochi heritage restoration projects?',
            acceptedAnswer: {
                '@type': 'Answer',
                text: 'Fort Kochi\'s Portuguese- and Dutch-era buildings call for handmade wirecut clay bricks (60mm × 230mm × 110mm) in terracotta red and heritage buff tones. These match the original burnt-clay masonry profiles. For facades, our Wirecut Exposed Brick (₹45–₹95/sqft) or Handmade Brick Tile (₹120–₹220/sqft) with a tumbled finish is closest to the original material. We supply lime-compatible tiles without modern glazes, which is essential for breathable heritage walls. Architects can request heritage specification sheets and physical samples at no charge.',
            },
        },
        {
            '@type': 'Question',
            name: 'Do you offer free samples for Kerala architects and interior designers?',
            acceptedAnswer: {
                '@type': 'Answer',
                text: 'Yes. Registered architects, interior designers, and project consultants in Kerala receive a complimentary sample box of 6–8 products (wirecut brick, flexible tile, terracotta jali, facade panel) delivered to their Kochi office within 2–3 business days. Standard customers can request samples at a small handling charge, fully refundable on first order above ₹10,000. Contact us via the form below or call our Kerala project desk.',
            },
        },
    ],
};

const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Terracotta Tile Supply — Kochi',
    provider: { '@id': 'https://claytile.in/kochi#business' },
    areaServed: { '@type': 'City', name: 'Kochi' },
    serviceType: 'Architectural Clay & Terracotta Products Supply',
    description: 'Supply of monsoon- and salt-spray-resistant terracotta tiles, exposed wirecut bricks, flexible brick tiles, terracotta jali and facade panels for heritage restoration, IT campuses, luxury villas and boutique hotels across Kochi and Kerala.',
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
        { '@type': 'ListItem', position: 2, name: 'Kerala', item: 'https://claytile.in/kerala' },
        { '@type': 'ListItem', position: 3, name: 'Kochi', item: 'https://claytile.in/kochi' },
    ],
};

const KOCHI_AREAS = [
    'Fort Kochi', 'Mattancherry', 'Ernakulam', 'Kakkanad', 'InfoPark',
    'Marine Drive', 'Panampilly Nagar', 'Palarivattom', 'Vyttila', 'Edapally',
    'Aluva', 'Angamaly', 'Thrippunithura', 'Tripunithura', 'Maradu',
    'Cheranalloor', 'Kalamassery', 'Perumbavoor', 'Muvattupuzha', 'North Paravur',
];

const PRODUCTS = [
    {
        name: 'Wirecut Exposed Brick',
        href: '/products/exposed-bricks/elevation-bricks',
        desc: 'ASTM B117 salt-spray rated — the gold standard for Kochi\'s coastal facades and Fort Kochi heritage restoration.',
        from: '₹45',
    },
    {
        name: 'Flexible Brick Tiles',
        href: '/products/brick-wall-tiles/handmade-series-single-tone',
        desc: 'Thin vitrified clay tiles for InfoPark offices, boutique hotel feature walls and contemporary Kerala interiors.',
        from: '₹85',
    },
    {
        name: 'Terracotta Jali',
        href: '/products/cement-jaali/concrete-breeze-block',
        desc: 'Breathable screens for Kerala courtyards and compound walls — natural ventilation without compromising privacy.',
        from: '₹120',
    },
    {
        name: 'Handmade Brick Tiles',
        href: '/products/brick-wall-tiles/handmade-series-single-tone',
        desc: 'Heritage-tone artisanal tiles — identical profile to Portuguese-era Fort Kochi brickwork. Lime-compatible.',
        from: '₹120',
    },
    {
        name: 'Terracotta Facade Panels',
        href: '/products?category=terracotta-panels',
        desc: 'Large-format rain-screen panels for Kakkanad IT campuses and luxury villa exteriors. High UV resistance.',
        from: '₹350',
    },
    {
        name: 'Mangalore Roof Tiles',
        href: '/products/mangalore-roof-tiles/pressed-series',
        desc: 'Traditional Kerala clay roof tiles — exceptional insulation for monsoon climate, heritage and modern builds alike.',
        from: '₹55',
    },
];

const USE_CASES = [
    {
        icon: '🏛️',
        title: 'Fort Kochi Heritage Restoration',
        body: 'Portuguese- and Dutch-era buildings along Ridsdale Road, Calvathy Road, and Parade Ground demand authentic fired-clay masonry. Our wirecut exposed bricks and handmade tile series match the original 60mm heritage brick profile in terracotta red and buff. Supplied with heritage specification sheets for heritage zone approvals.',
        priceRange: '₹45–₹220/sqft',
    },
    {
        icon: '💼',
        title: 'InfoPark & Kakkanad IT Campuses',
        body: 'Commercial campuses at InfoPark Phase I & II, SmartCity Kochi, and Technopark satellite offices are increasingly specifying terracotta cladding for LEED credits and modern aesthetic. Flexible brick tiles and large-format facade panels deliver the natural, contemporary look with 2–3 day lead times and project pricing.',
        priceRange: '₹85–₹350/sqft',
    },
    {
        icon: '🏡',
        title: 'Luxury Villa Facades',
        body: 'Villas in Panampilly Nagar, Vyttila, Maradu, and Thrippunithura are choosing exposed terracotta over painted plaster for its zero-maintenance longevity in Kerala humidity. Salt-air resistance makes it equally suitable for backwater-facing properties near Maradu and Cheranalloor. Personalised finish consultations available.',
        priceRange: '₹85–₹220/sqft',
    },
    {
        icon: '🏨',
        title: 'Boutique Hotel & Resort Cladding',
        body: 'Kochi\'s booming hospitality sector — from Fort Kochi heritage homestays to Vypeen Island eco-resorts — is specifying terracotta for its aesthetic authenticity and durability. Our terracotta jali creates dramatic light-and-shadow feature walls in reception areas while improving natural ventilation, cutting HVAC loads in Kerala\'s tropical climate.',
        priceRange: '₹120–₹800/sqft',
    },
];

export default async function KochiPage() {
    if ((await resolveRequestRange()) === 'hybrid') redirect(isHybridHost(await getRequestHost()) ? '/products' : '/products?range=hybrid');
    return (
        <>
            <JsonLd data={localBusinessSchema} />
            <JsonLd data={faqSchema} />
            <JsonLd data={serviceSchema} />
            <JsonLd data={breadcrumbSchema} />
            <JsonLd data={generateEnterpriseClayFacadeGraph('kochi')} />

            <Header />

            <main className="min-h-screen bg-white">
                {/* Hero */}
                <section style={{ backgroundColor: '#1a1512' }} className="py-20 px-4">
                    <div className="max-w-6xl mx-auto">
                        <nav className="text-sm text-orange-200 mb-6 flex gap-2 items-center flex-wrap">
                            <Link href="/" className="hover:text-white transition-colors">Home</Link>
                            <span>›</span>
                            <Link href="/kerala" className="hover:text-white transition-colors">Kerala</Link>
                            <span>›</span>
                            <span className="text-white font-medium">Kochi</span>
                        </nav>
                        <div className="flex items-start gap-4 mb-6">
                            <span className="text-5xl">⛵</span>
                            <div>
                                <h1 className="text-4xl md:text-6xl font-bold leading-tight text-[#F5F0EB]">
                                    Terracotta Tiles<br />
                                    <span className="text-orange-300">Kochi</span>
                                </h1>
                                <p className="text-[#C8C3BC] text-lg mt-2 font-medium">
                                    Kerala&apos;s Coastal Heritage Deserves the Only Tile That Beats Salt Air & Monsoon
                                </p>
                            </div>
                        </div>
                        <p className="text-xl text-orange-100 max-w-3xl leading-relaxed mb-8">
                            Kochi receives 3,000mm of rain a year. The air carries coastal salt at 85%+ humidity year-round.
                            Regular tiles delaminate within years — UrbanClay vitrified terracotta, rated to ASTM B117 500hr salt spray,
                            outlasts every other cladding option on the market. From Fort Kochi heritage restoration to InfoPark IT
                            campuses, we are Kerala&apos;s preferred clay tile supplier.
                        </p>
                        <div className="flex flex-wrap gap-4 text-sm text-[#F5F0EB]">
                            {[
                                'From ₹45/sqft',
                                '2–3 Day Delivery to Kochi',
                                'ASTM B117 Salt-Spray Rated',
                                'Heritage Spec Sheets Available',
                                'Free Samples for Architects',
                            ].map(tag => (
                                <span key={tag} className="bg-white/15 backdrop-blur-sm border border-white/20 px-4 py-2 rounded-full font-medium">
                                    {tag}
                                </span>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Coastal Climate Credentials */}
                <section className="py-16 px-4 bg-amber-50 border-y border-amber-200">
                    <div className="max-w-6xl mx-auto">
                        <div className="text-center mb-10">
                            <h2 className="text-2xl md:text-3xl font-bold text-[#2A1E16] mb-3">
                                Why Terracotta is the Only Choice for Kerala&apos;s Coast
                            </h2>
                            <p className="text-gray-600 max-w-2xl mx-auto">
                                Built for 3,000mm monsoon, 85%+ humidity, and marine-grade salt-air — where every other tile eventually fails.
                            </p>
                        </div>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                            {[
                                { stat: '500hr', label: 'ASTM B117 Salt Spray', sub: 'Marine-grade coastal rating' },
                                { stat: '3,000mm', label: 'Monsoon Rated', sub: 'Annual Kerala rainfall tolerance' },
                                { stat: '<6%', label: 'Water Absorption', sub: 'No delamination, ever' },
                                { stat: '25+ yrs', label: 'Service Life', sub: 'Zero maintenance exterior' },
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
                            Products Delivered to Kochi
                        </h2>
                        <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
                            All products dispatched same day. 2–3 day delivery across Kochi and Ernakulam district.
                            Project pricing available for 200+ sqft orders.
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
                <section className="py-14 px-4 bg-white border-y border-gray-100">
                    <div className="max-w-4xl mx-auto">
                        <h2 className="text-2xl md:text-3xl font-bold text-[#2A1E16] mb-8 text-center">
                            Terracotta Price Guide — Kochi 2024
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {[
                                { product: 'Wirecut Exposed Brick', range: '₹45–₹95 / sqft', note: 'Standard coastal facade' },
                                { product: 'Flexible Brick Tiles', range: '₹85–₹150 / sqft', note: 'IT campus & interiors' },
                                { product: 'Handmade Brick Tiles', range: '₹120–₹220 / sqft', note: 'Heritage restoration grade' },
                                { product: 'Terracotta Jali', range: '₹120–₹200 / sqft', note: 'Courtyard & resort screens' },
                                { product: 'Terracotta Facade Panels', range: '₹350–₹800 / sqft', note: 'Large format rain-screen' },
                                { product: 'Mangalore Roof Tiles', range: '₹55–₹90 / sqft', note: 'Traditional Kerala roofing' },
                            ].map((row) => (
                                <div key={row.product} className="flex items-center justify-between bg-[#faf8f5] rounded-xl px-5 py-4 border border-gray-100">
                                    <div>
                                        <div className="font-semibold text-[#2A1E16] text-sm">{row.product}</div>
                                        <div className="text-gray-500 text-xs">{row.note}</div>
                                    </div>
                                    <div className="text-[var(--terracotta)] font-bold text-sm">{row.range}</div>
                                </div>
                            ))}
                        </div>
                        <p className="text-center text-gray-400 text-xs mt-6">Prices inclusive of GST. Freight calculated at checkout. Bulk project pricing available on request.</p>
                    </div>
                </section>

                {/* Use Cases */}
                <section className="py-20 px-4 bg-[#faf8f5]">
                    <div className="max-w-6xl mx-auto">
                        <h2 className="text-3xl md:text-4xl font-bold text-[#2A1E16] mb-4 text-center">
                            Kochi Project Applications
                        </h2>
                        <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
                            From colonial heritage walks to Smart City IT parks — terracotta adapts to every corner of Kochi.
                        </p>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            {USE_CASES.map((uc) => (
                                <div key={uc.title} className="bg-white rounded-2xl p-7 border border-gray-100 shadow-sm">
                                    <div className="flex items-center gap-3 mb-4">
                                        <span className="text-3xl">{uc.icon}</span>
                                        <h3 className="font-bold text-[#2A1E16] text-xl">{uc.title}</h3>
                                    </div>
                                    <p className="text-gray-600 text-sm leading-relaxed mb-4">{uc.body}</p>
                                    <div className="inline-block bg-amber-50 border border-amber-200 text-[var(--terracotta)] font-semibold text-sm px-4 py-1 rounded-full">
                                        {uc.priceRange}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Kerala Architecture Context */}
                <section className="py-16 px-4 bg-white">
                    <div className="max-w-4xl mx-auto text-center">
                        <h2 className="text-2xl md:text-3xl font-bold text-[#2A1E16] mb-6">
                            Kochi&apos;s Architectural Renaissance
                        </h2>
                        <p className="text-gray-600 leading-relaxed mb-6 text-lg">
                            Kochi is a living museum — Dutch warehouses at Mattancherry, Portuguese churches in Fort Kochi,
                            British colonial bungalows in Panampilly Nagar, and contemporary glass-and-terracotta campuses
                            in Kakkanad all share one material thread: fired clay. Kerala&apos;s architects are rediscovering
                            terracotta not out of nostalgia but necessity — it is the only facade material that handles
                            3,000mm of annual rain, 85% humidity, and marine salt without primer, paint, or periodic replacement.
                        </p>
                        <p className="text-gray-600 leading-relaxed">
                            UrbanClay&apos;s products span the full spectrum: heritage wirecut bricks in buff and terracotta red
                            for Fort Kochi restoration, contemporary flexible thin tiles for InfoPark interiors, and large-format
                            terracotta rain-screen panels for SmartCity Kochi commercial towers. One supplier — every Kochi project.
                        </p>
                    </div>
                </section>

                {/* Areas Served */}
                <section className="py-16 px-4 bg-[#faf8f5]">
                    <div className="max-w-6xl mx-auto">
                        <h2 className="text-2xl md:text-3xl font-bold text-[#2A1E16] mb-8 text-center">
                            Serving All Kochi Areas &amp; Ernakulam District
                        </h2>
                        <div className="flex flex-wrap gap-3 justify-center">
                            {KOCHI_AREAS.map((area) => (
                                <span key={area} className="bg-white border border-orange-200 text-[#5c2c12] px-4 py-2 rounded-full text-sm font-medium shadow-sm hover:bg-orange-50 transition-colors">
                                    {area}
                                </span>
                            ))}
                        </div>
                        <p className="text-center text-gray-500 text-sm mt-6">
                            + Wider Kerala coverage: Thrissur, Calicut, Trivandrum, Kollam, Palakkad — 3–4 day delivery statewide.
                        </p>
                    </div>
                </section>

                {/* Lead Capture */}
                <section className="py-16 px-4">
                    <div className="max-w-2xl mx-auto">
                        <LeadCapture
                            city="Kochi"
                            category="terracotta-tiles"
                            title="Get Kochi Price List + Free Heritage Sample Box"
                            subtitle="Coastal & monsoon-rated samples delivered to your Kochi office in 2–3 days. Free for Kerala architects & designers."
                        />
                    </div>
                </section>

                {/* FAQ */}
                <section className="py-20 px-4 bg-[#faf8f5]">
                    <div className="max-w-4xl mx-auto">
                        <h2 className="text-3xl font-bold text-[#2A1E16] mb-10 text-center">
                            Kochi FAQ — Terracotta Tiles &amp; Clay Cladding
                        </h2>
                        <div className="space-y-4">
                            {faqSchema.mainEntity.map((item, i) => (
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
                <section className="py-16 px-4 bg-gradient-to-r from-[#3d1f0f] to-[#8B4513] text-center">
                    <div className="max-w-3xl mx-auto">
                        <h2 className="text-3xl md:text-4xl font-bold text-[#F5F0EB] mb-4">
                            Built for Kerala. Proven on the Coast.
                        </h2>
                        <p className="text-orange-100 text-lg mb-8">
                            Salt air. Monsoon. 85% humidity. Terracotta handles all three — and looks better every decade.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Link href="/contact"
                                className="bg-white text-[#3d1f0f] font-bold px-8 py-4 rounded-xl hover:bg-orange-50 transition-colors shadow-lg">
                                Get a Free Kochi Quote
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
