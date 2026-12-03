import { Metadata } from 'next';
import { resolveRequestRange, getRequestHost, isHybridHost } from '@/lib/range-resolver';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import JsonLd from '@/components/JsonLd';
import LeadCapture from '@/components/LeadCapture';
import { redirect } from 'next/navigation';
import {
    generateEnterpriseClayFacadeGraph,
    getRegionalEnterpriseKeywords,
    getRegionalGeoMeta,
} from '@/lib/enterprise-clay-seo';

export const revalidate = 86400;

export const metadata: Metadata = {
    title: "Terracotta Tiles Maharashtra | #1 Clay Supplier Mumbai Pune Nagpur | UrbanClay",
    description: "Maharashtra's #1 terracotta supplier — Mumbai HQ. Clay tiles from ₹45/sqft. Flexible brick tiles, wirecut bricks, terracotta jali, facade panels. Delivery across all 36 districts in 1-3 days.",
    keywords: [
        'terracotta tiles maharashtra',
        'clay facade panels maharashtra',
        'exposed brick tiles maharashtra price',
        'flexible brick tiles maharashtra',
        'brick cladding tiles maharashtra',
        'terracotta jali maharashtra',
        'terracotta manufacturer maharashtra',
        'terracotta tiles mumbai pune nagpur nashik',
        'buy terracotta tiles maharashtra',
        'architectural terracotta western india',
        'wirecut bricks maharashtra',
        'facade tiles maharashtra supplier',
        'terracotta wall tiles maharashtra',
        'clay tiles manufacturer mumbai',
        'premium terracotta supplier konkan',
        'terracotta tiles nagpur',
        'terracotta tiles nashik',
        'clay tiles aurangabad',
        ...getRegionalEnterpriseKeywords('maharashtra'),
    ],
    other: getRegionalGeoMeta('maharashtra'),
    openGraph: {
        title: "Terracotta Tiles Maharashtra | Mumbai-Based #1 Clay Supplier | UrbanClay",
        description: "Maharashtra's #1 terracotta manufacturer. Mumbai HQ. Clay tiles, wirecut bricks, facade panels, terracotta jali from ₹45/sqft. All 36 districts in 1-3 days.",
        url: 'https://claytile.in/maharashtra',
        siteName: 'UrbanClay',
        locale: 'en_IN',
        type: 'website',
        images: [{ url: 'https://claytile.in/og-image.png', width: 1200, height: 630, alt: "UrbanClay — Maharashtra's #1 Terracotta Supplier" }]
    },
    twitter: {
        card: 'summary_large_image',
        title: "Terracotta Tiles Maharashtra | UrbanClay India",
        description: "Maharashtra's #1 terracotta supplier. Mumbai HQ. From ₹45/sqft. All 36 districts in 1-3 days.",
        images: ['https://claytile.in/og-image.png']
    },
    alternates: { canonical: 'https://claytile.in/maharashtra' }
};

const CITIES = [
    { name: 'Mumbai', slug: '/mumbai', areas: ['Andheri', 'Bandra', 'Powai', 'South Mumbai', 'Navi Mumbai', 'Thane'], delivery: 'Same Day', desc: "Headquartered in Andheri West, Mumbai — fastest delivery, same-day dispatch for Mumbai and Navi Mumbai projects." },
    { name: 'Pune', slug: '/pune', areas: ['Baner', 'Wakad', 'Koregaon Park', 'Hinjewadi', 'Kothrud', 'Hadapsar'], delivery: '1-2 Days', desc: "Pune's IT hubs and luxury residential are our biggest market. Handmade brick tiles for Koregaon Park villas, ventilated facades for Hinjewadi campuses." },
    { name: 'Nagpur', slug: '/nagpur', areas: ['MIHAN', 'Dharampeth', 'Sitabuldi', 'Wardha Road', 'Ambazari'], delivery: '2-3 Days', desc: "Nagpur's extreme heat (48°C+) demands ventilated terracotta facades. MIHAN commercial zone is our fastest growing market in Vidarbha." },
    { name: 'Nashik', slug: '/nashik', areas: ['Gangapur Road', 'College Road', 'Satpur', 'Deolali', 'Ozar'], delivery: '1-2 Days', desc: "Nashik's premium residential and winery estates demand high-quality clay materials. Handmade bricks and terracotta jali are top sellers." },
    { name: 'Aurangabad', slug: '/aurangabad', areas: ['Waluj', 'Cidco', 'Garkheda', 'Chikhalthana'], delivery: '2 Days', desc: "Aurangabad's growing industrial and heritage zones need durable terracotta. We supply wirecut bricks and facade panels to this key Marathwada hub." }
];

const ALL_AREAS = [
    'Mumbai', 'Navi Mumbai', 'Thane', 'Pune', 'Nagpur', 'Nashik',
    'Aurangabad', 'Solapur', 'Kolhapur', 'Satara', 'Sangli', 'Amravati',
    'Akola', 'Jalgaon', 'Dhule', 'Nandurbar', 'Latur', 'Osmanabad',
    'Nanded', 'Hingoli', 'Washim', 'Yavatmal', 'Wardha', 'Chandrapur',
    'Gadchiroli', 'Bhandara', 'Gondia', 'Raigad', 'Palghar', 'Sindhudurg',
    'Ratnagiri', 'Alibag', 'Lonavala', 'Khandala', 'Mahabaleshwar'
];

const FAQS = [
    {
        q: 'What is the price of terracotta tiles in Maharashtra?',
        a: "UrbanClay's terracotta tile prices in Maharashtra: wirecut exposed bricks from ₹45/sqft, flexible brick tiles from ₹85/sqft, handmade brick tiles from ₹120/sqft, facade panels from ₹350/sqft. As a Mumbai-based manufacturer, we offer the fastest delivery across Maharashtra — Mumbai 1 day, Pune 1-2 days, Nagpur/Nashik 2-3 days. Free samples available."
    },
    {
        q: 'Do you serve all cities in Maharashtra — Nagpur, Nashik, Aurangabad?',
        a: "Yes, UrbanClay is Maharashtra's leading terracotta supplier. We deliver to all 36 districts — Mumbai, Pune, Nagpur, Nashik, Aurangabad, Solapur, Kolhapur, Latur, and every corner of Maharashtra. Same-day dispatch from our Mumbai facility."
    },
    {
        q: "What terracotta products are suitable for Mumbai's monsoon climate?",
        a: "For Mumbai and Konkan's heavy monsoon climate, we recommend our pressed terracotta floor tiles (low water absorption <3%) and wirecut facade bricks (fully vitrified, anti-moss). For ventilation and sun shading on South-facing facades, terracotta jali blocks are ideal. All products are tested for Maharashtra's humid coastal environment."
    },
    {
        q: "Are your terracotta products good for Nagpur and Vidarbha's extreme heat?",
        a: "Nagpur's summer temperatures exceed 48°C. UrbanClay's thick terracotta wall cladding and hollow clay blocks provide natural thermal insulation, maintaining interiors 5-8°C cooler than conventional RCC construction. Our ventilated facade systems are ideal for large commercial buildings in Nagpur's expanding MIHAN zone."
    },
    {
        q: "Do you offer terracotta for Pune's residential villa and IT campus projects?",
        a: "Yes, Pune is one of our strongest markets. For Baner, Wakad, Hinjewadi IT campuses, we supply ventilated terracotta facade systems and jaali screens. For Koregaon Park and Boat Club Road luxury villas, our handmade brick tiles and linear exposed brick cladding are top sellers. Delivery across Pune in 1-2 days."
    }
];

export default async function MaharashtraPage({
    searchParams
}: {
    searchParams: Promise<{ range?: string }>
}) {
    const { range } = await searchParams;
    if ((await resolveRequestRange(range)) === 'hybrid') redirect(isHybridHost(await getRequestHost()) ? '/products' : '/products?range=hybrid');

    const localBusinessSchema = {
        '@context': 'https://schema.org',
        '@type': 'LocalBusiness',
        '@id': 'https://claytile.in/maharashtra',
        name: "UrbanClay — Maharashtra's #1 Terracotta Tiles Supplier",
        image: 'https://claytile.in/og-image.png',
        url: 'https://claytile.in/maharashtra',
        telephone: '+91-8080081951',
        priceRange: '₹₹',
        address: {
            '@type': 'PostalAddress',
            streetAddress: 'Laxmi Industrial Estate, Andheri West',
            addressLocality: 'Mumbai',
            addressRegion: 'Maharashtra',
            postalCode: '400053',
            addressCountry: 'IN'
        },
        geo: {
            '@type': 'GeoCoordinates',
            latitude: '19.1130',
            longitude: '72.8279'
        },
        openingHoursSpecification: [{
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
            opens: '09:00',
            closes: '19:00'
        }],
        areaServed: ALL_AREAS.map(a => ({ '@type': 'AdministrativeArea', name: a, addressCountry: 'IN' })),
        parentOrganization: { '@id': 'https://claytile.in/#organization' }
    };

    const breadcrumbSchema = {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://claytile.in' },
            { '@type': 'ListItem', position: 2, name: 'Maharashtra', item: 'https://claytile.in/maharashtra' }
        ]
    };

    const faqSchema = {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: FAQS.map(f => ({
            '@type': 'Question',
            name: f.q,
            acceptedAnswer: { '@type': 'Answer', text: f.a }
        }))
    };

    const serviceSchema = {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: 'Terracotta Tiles & Clay Facade Supply — Maharashtra (All Districts)',
        provider: { '@id': 'https://claytile.in/#organization' },
        areaServed: { '@type': 'State', name: 'Maharashtra', containedIn: { '@type': 'Country', name: 'India' } },
        serviceType: 'Architectural Clay Products Manufacturing & Supply',
        description: "Maharashtra's #1 terracotta manufacturer and supplier. Full range of clay tiles, wirecut bricks, flexible brick tiles, jali blocks, and facade panels — delivered to all 36 districts.",
        offers: {
            '@type': 'AggregateOffer',
            priceCurrency: 'INR',
            lowPrice: 45,
            highPrice: 1200,
            offerCount: 50
        }
    };

    return (
        <div className="min-h-screen bg-[#FAF9F6]">
            <JsonLd data={[localBusinessSchema, breadcrumbSchema, faqSchema, serviceSchema, generateEnterpriseClayFacadeGraph('maharashtra')]} />
            <Header />

            {/* Announcement Bar */}
            <div className="bg-[var(--terracotta)] text-white text-center py-2.5 px-4 text-xs font-bold tracking-widest uppercase">
                🏭 Maharashtra&apos;s #1 Terracotta Manufacturer · Mumbai HQ · Same-Day Dispatch · +91 80800 81951
            </div>

            <main className="pt-28 pb-20">

                {/* HERO */}
                <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-20 text-center">
                    <nav className="flex justify-center mb-8 text-xs text-gray-400 gap-2">
                        <Link href="/" className="hover:text-[var(--terracotta)] transition-colors">Home</Link>
                        <span>/</span>
                        <span className="text-[var(--terracotta)] font-semibold">Maharashtra</span>
                    </nav>

                    <span className="inline-block px-4 py-1 mb-6 border border-[var(--terracotta)] text-[var(--terracotta)] text-[10px] font-bold uppercase tracking-[0.25em] rounded-full bg-[var(--terracotta)]/5">
                        Maharashtra — All 36 Districts Served
                    </span>

                    <h1 className="text-5xl md:text-7xl font-serif text-[#2A1E16] mb-6 leading-tight tracking-tight">
                        Terracotta Tiles &amp; Clay Facade<br />
                        across <i className="text-[var(--terracotta)]">Maharashtra</i>
                    </h1>

                    <p className="text-xl text-gray-500 max-w-3xl mx-auto font-light leading-relaxed mb-10">
                        Headquartered in Mumbai, UrbanClay is Maharashtra&apos;s largest manufacturer and supplier of architectural terracotta. Wirecut exposed bricks, flexible brick tiles, terracotta jali blocks, handmade brick tiles, and large-format facade panels — delivered to all 36 districts. Mumbai: same day. Pune: 1-2 days. Nagpur, Nashik, Aurangabad: 2-3 days.
                    </p>

                    <div className="flex flex-wrap justify-center gap-4 mb-16">
                        <Link href="/products" className="px-8 py-4 bg-[var(--terracotta)] text-white rounded-2xl font-bold uppercase tracking-widest text-sm hover:bg-[#a85638] transition-all shadow-lg hover:scale-105">
                            Browse All Products
                        </Link>
                        <Link href="/contact" className="px-8 py-4 border-2 border-[var(--terracotta)] text-[var(--terracotta)] rounded-2xl font-bold uppercase tracking-widest text-sm hover:bg-[var(--terracotta)]/5 transition-all">
                            Free Sample Anywhere in Maharashtra
                        </Link>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
                        {[
                            { val: '36 Districts', label: 'Maharashtra Coverage' },
                            { val: 'Mumbai HQ', label: 'Manufacturer Direct' },
                            { val: 'Since 2018', label: 'Maharashtra Trusted' },
                            { val: '500+ Projects', label: 'Across Maharashtra' }
                        ].map((s, i) => (
                            <div key={i} className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm text-center">
                                <p className="text-xl font-serif text-[var(--terracotta)] mb-1">{s.val}</p>
                                <p className="text-xs text-gray-400 uppercase tracking-widest font-semibold">{s.label}</p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* LEAD CAPTURE */}
                <section className="max-w-4xl mx-auto px-6 mb-24">
                    <LeadCapture city="Maharashtra" title="Get Prices for Your Maharashtra Project" />
                </section>

                {/* CITY HUBS */}
                <section className="bg-white py-24 border-y border-gray-100">
                    <div className="max-w-7xl mx-auto px-6">
                        <div className="text-center mb-16">
                            <span className="text-[10px] uppercase tracking-[0.4em] text-[var(--terracotta)] font-bold mb-3 block">City Hubs</span>
                            <h2 className="text-4xl md:text-5xl font-serif text-[#2A1E16] mb-4">Serving Every Major City in Maharashtra</h2>
                            <p className="text-gray-400 max-w-2xl mx-auto font-light">From the Konkan coast to Vidarbha&apos;s heartland — UrbanClay delivers premium terracotta everywhere in Maharashtra.</p>
                        </div>

                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {CITIES.map((city, i) => (
                                <div key={i} className="bg-[#FAF9F6] rounded-3xl border border-gray-100 p-8 hover:shadow-xl hover:-translate-y-1 transition-all duration-500">
                                    <div className="flex justify-between items-start mb-4">
                                        <h3 className="font-serif text-2xl text-[#2A1E16]">{city.name}</h3>
                                        <span className="text-[9px] font-bold uppercase tracking-widest text-white bg-[var(--terracotta)] px-3 py-1.5 rounded-full">{city.delivery}</span>
                                    </div>
                                    <p className="text-sm text-gray-500 leading-relaxed font-light mb-6">{city.desc}</p>
                                    <div className="flex flex-wrap gap-2 mb-6">
                                        {city.areas.map(a => (
                                            <span key={a} className="text-[10px] text-gray-500 bg-white border border-gray-100 px-3 py-1.5 rounded-xl">{a}</span>
                                        ))}
                                    </div>
                                    {city.slug ? (
                                        <Link href={city.slug} className="text-[10px] font-bold uppercase tracking-widest text-[var(--terracotta)] hover:underline">
                                            View {city.name} Page →
                                        </Link>
                                    ) : (
                                        <Link href="/contact" className="text-[10px] font-bold uppercase tracking-widest text-[var(--terracotta)] hover:underline">
                                            Get {city.name} Prices →
                                        </Link>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* PRODUCTS SECTION */}
                <section className="py-24 bg-[#FAF9F6]">
                    <div className="max-w-7xl mx-auto px-6">
                        <div className="text-center mb-16">
                            <span className="text-[10px] uppercase tracking-[0.4em] text-[var(--terracotta)] font-bold mb-3 block">Products</span>
                            <h2 className="text-4xl md:text-5xl font-serif text-[#2A1E16] mb-4">Full Range of Terracotta Products for Maharashtra</h2>
                        </div>
                        <div className="grid md:grid-cols-3 gap-8">
                            {[
                                { title: 'Flexible Brick Tiles', slug: '/flexible-brick-tiles', desc: 'Maharashtra\'s most popular product. 3mm ultra-thin, curved surfaces, interior & exterior. Perfect for Mumbai apartments and Pune villas.', img: '/images/products/pressed-texture.jpg' },
                                { title: 'Wirecut Exposed Bricks', slug: '/exposed-brick', desc: 'High-fired wirecut bricks for exposed brick facades. Zero efflorescence — engineered for Maharashtra\'s varied climate from Mumbai coast to Nagpur heat.', img: '/images/products/wirecut-texture.jpg' },
                                { title: 'Terracotta Jali Blocks', slug: '/terracotta-jali', desc: 'Passive cooling jali screens. Essential for Pune and Nashik farmhouses. Reduce indoor temperature 4-7°C. Privacy + ventilation + aesthetic.', img: '/images/products/pressed-texture.jpg' },
                                { title: 'Handmade Brick Tiles', slug: '/handmade-brick-tiles', desc: 'Artisanal clay bricks for luxury projects. Koregaon Park, Juhu, and Alibaug villas love these for heritage character and unique textures.', img: '/images/products/wirecut-texture.jpg' },
                                { title: 'Large Format Facade Panels', slug: '/terracotta-panels', desc: 'High-performance rainscreen systems for Maharashtra commercial buildings. A1 fire rated. Ideal for Mumbai and Pune\'s high-rise towers.', img: '/images/premium-terracotta-facade.webp' },
                                { title: 'Terracotta Floor Tiles', slug: '/products', desc: 'Natural cooling floor tiles for Maharashtra homes. Classic Indian aesthetics. Cool underfoot in Maharashtra\'s summer. Perfect for verandas and open areas.', img: '/images/products/pressed-texture.jpg' }
                            ].map((p, i) => (
                                <Link key={i} href={p.slug} className="group bg-white rounded-3xl overflow-hidden border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-500">
                                    <div className="h-52 overflow-hidden relative">
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent z-10" />
                                        <img src={p.img} alt={`${p.title} Maharashtra`} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                                    </div>
                                    <div className="p-6">
                                        <h3 className="font-serif text-xl text-[#2A1E16] mb-2 group-hover:text-[var(--terracotta)] transition-colors">{p.title}</h3>
                                        <p className="text-sm text-gray-500 leading-relaxed font-light mb-4">{p.desc}</p>
                                        <span className="text-[10px] font-bold uppercase tracking-widest text-[var(--terracotta)]">View Specifications →</span>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>
                </section>

                {/* WHY URBANCLAY MAHARASHTRA */}
                <section className="bg-[#2A1E16] text-white py-24">
                    <div className="max-w-7xl mx-auto px-6">
                        <div className="text-center mb-16">
                            <span className="text-[10px] uppercase tracking-[0.4em] text-[var(--terracotta)] font-bold mb-4 block">Why UrbanClay</span>
                            <h2 className="text-4xl md:text-5xl font-serif mb-4 leading-tight">
                                Maharashtra&apos;s <i className="text-[var(--terracotta)]">Home-Grown</i> Terracotta Brand
                            </h2>
                            <p className="text-[#B8B3AD] max-w-2xl mx-auto font-light">Mumbai-based since 2018. Maharashtra is our home market.</p>
                        </div>
                        <div className="grid md:grid-cols-3 gap-8">
                            {[
                                { icon: '🏭', title: 'Mumbai Manufacturer', desc: "We manufacture in Mumbai — not a reseller. This means direct pricing, faster delivery, and complete quality control. Maharashtra gets the freshest product." },
                                { icon: '🚚', title: 'Fastest Maharashtra Delivery', desc: "Same-day dispatch from our Andheri facility. Mumbai: same day. Pune: 1-2 days. Nashik, Nagpur: 2-3 days. The fastest terracotta delivery in Maharashtra." },
                                { icon: '🏗️', title: 'Technical Support', desc: "Architect support, BIM files, specification sheets, and on-site technical consultation available across Maharashtra — especially for Pune and Mumbai projects." },
                                { icon: '📦', title: 'Free Samples Anywhere', desc: "We send free physical sample packs — 4-6 tiles of your chosen products — to any address in Maharashtra. Touch and feel before you buy." },
                                { icon: '💎', title: 'Kiln-Fired Quality', desc: "Fired at 1100°C+. Zero efflorescence. Engineered for Maharashtra's diverse climate — Mumbai's coast, Pune's dry heat, Nagpur's extreme summers, Konkan's monsoons." },
                                { icon: '✅', title: 'ISO 9001 Certified', desc: "ISO 9001:2015 certified manufacturing. Every batch tested for water absorption, compressive strength, and colour consistency before dispatch from Mumbai." }
                            ].map((f, i) => (
                                <div key={i} className="bg-white/5 rounded-3xl p-8 border border-white/10 hover:bg-white/10 transition-colors">
                                    <div className="text-4xl mb-4">{f.icon}</div>
                                    <h3 className="font-serif text-xl text-[var(--terracotta)] mb-3">{f.title}</h3>
                                    <p className="text-sm text-[#B8B3AD] leading-relaxed font-light">{f.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* FAQ */}
                <section className="py-24 max-w-5xl mx-auto px-6">
                    <div className="text-center mb-16">
                        <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-gray-400 mb-2 block">Direct Answers</span>
                        <h2 className="text-4xl font-serif text-[#2A1E16]">Frequently Asked Questions — Maharashtra</h2>
                    </div>
                    <div className="space-y-4">
                        {FAQS.map((faq, i) => (
                            <div key={i} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8 hover:shadow-md transition-shadow">
                                <h3 className="text-lg font-serif text-[#2A1E16] mb-3">{faq.q}</h3>
                                <p className="text-sm text-gray-500 leading-relaxed font-light">{faq.a}</p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* ALL AREAS */}
                <section className="bg-gray-50 py-16 border-y border-gray-100">
                    <div className="max-w-7xl mx-auto px-6 text-center">
                        <h3 className="text-sm font-bold uppercase tracking-widest text-[#2A1E16]/40 mb-10">We Deliver Terracotta Tiles Across Maharashtra — Every City, Every District</h3>
                        <div className="flex flex-wrap justify-center gap-3">
                            {ALL_AREAS.map(a => (
                                <span key={a} className="text-xs font-medium text-gray-600 bg-white px-5 py-3 rounded-2xl border border-gray-100 shadow-sm hover:text-[var(--terracotta)] hover:border-[var(--terracotta)]/30 transition-colors cursor-default">
                                    Terracotta Tiles {a}
                                </span>
                            ))}
                        </div>
                    </div>
                </section>

                {/* NEARBY LINKS */}
                <section className="py-16 max-w-7xl mx-auto px-6 text-center">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-8">Explore Specific Maharashtra City Pages</p>
                    <div className="flex justify-center gap-8 flex-wrap">
                        <Link href="/mumbai" className="text-sm font-serif text-[#2A1E16] hover:text-[var(--terracotta)] transition-colors underline decoration-[var(--terracotta)]/20 underline-offset-8">Mumbai</Link>
                        <Link href="/pune" className="text-sm font-serif text-[#2A1E16] hover:text-[var(--terracotta)] transition-colors underline decoration-[var(--terracotta)]/20 underline-offset-8">Pune</Link>
                        <Link href="/gujarat" className="text-sm font-serif text-[#2A1E16] hover:text-[var(--terracotta)] transition-colors underline decoration-[var(--terracotta)]/20 underline-offset-8">Gujarat</Link>
                        <Link href="/karnataka" className="text-sm font-serif text-[#2A1E16] hover:text-[var(--terracotta)] transition-colors underline decoration-[var(--terracotta)]/20 underline-offset-8">Karnataka</Link>
                        <Link href="/bengaluru" className="text-sm font-serif text-[#2A1E16] hover:text-[var(--terracotta)] transition-colors underline decoration-[var(--terracotta)]/20 underline-offset-8">Bangalore</Link>
                    </div>
                </section>

                {/* FINAL CTA */}
                <section className="bg-[#2A1E16] text-white py-32 relative overflow-hidden">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[var(--terracotta)]/5 rounded-full blur-[120px]" />
                    <div className="max-w-4xl mx-auto text-center px-4 relative z-10">
                        <h2 className="text-4xl md:text-6xl font-serif mb-8 leading-tight">
                            Elevate your <i className="text-[var(--terracotta)]">Maharashtra</i> project<br />with Mumbai&apos;s finest clay.
                        </h2>
                        <p className="text-xl mb-12 text-[#B8B3AD] font-light max-w-2xl mx-auto">
                            500+ completed projects across Maharashtra. Same-day dispatch from Mumbai. Free technical consultation and physical sample box to anywhere in Maharashtra.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-6 justify-center">
                            <Link href="/contact" className="px-12 py-6 bg-[var(--terracotta)] text-white rounded-2xl font-bold uppercase tracking-widest hover:bg-[#a85638] transition-all shadow-2xl hover:scale-105 active:scale-95">
                                Request Sample Box
                            </Link>
                            <Link href="/products" className="px-12 py-6 border border-white/20 text-white rounded-2xl font-bold uppercase tracking-widest hover:bg-white/5 transition-all">
                                Browse Full Catalog
                            </Link>
                        </div>
                    </div>
                </section>

            </main>
            <Footer />
        </div>
    );
}

