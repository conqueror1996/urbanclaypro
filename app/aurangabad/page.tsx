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
    '@id': 'https://claytile.in/aurangabad#business',
    name: 'UrbanClay — Terracotta Tiles Aurangabad',
    description: 'Premium terracotta tiles, exposed brick, flexible clay tiles and architectural facade panels supplier serving Aurangabad (Chhatrapati Sambhajinagar) and all of Marathwada.',
    url: 'https://claytile.in/aurangabad',
    telephone: '+91-8080081951',
    email: 'info@urbanclay.in',
    areaServed: [
        { '@type': 'City', name: 'Aurangabad', containedInPlace: { '@type': 'State', name: 'Maharashtra', containedInPlace: { '@type': 'Country', name: 'India' } } },
        { '@type': 'AdministrativeArea', name: 'Marathwada' },
    ],
    hasMap: 'https://maps.google.com/?q=Aurangabad,Maharashtra',
    openingHoursSpecification: { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], opens: '09:00', closes: '18:00' },
    sameAs: ['https://claytile.in/stone-series', 'https://claytile.in'],
    priceRange: '₹₹',
};

const classicFaqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
        { '@type': 'Question', name: 'What is the price of terracotta tiles in Aurangabad?', acceptedAnswer: { '@type': 'Answer', text: 'Terracotta tiles in Aurangabad start from ₹45/sqft for standard wirecut bricks. Flexible brick tiles range from ₹65–₹100/sqft and premium facade panels go up to ₹180/sqft. All prices include GST. 2-day delivery to Aurangabad from our Maharashtra warehouse.' } },
        { '@type': 'Question', name: 'Do you supply terracotta tiles for Aurangabad\'s heritage and hotel projects?', acceptedAnswer: { '@type': 'Answer', text: 'Yes! Aurangabad\'s booming heritage tourism industry around Ajanta-Ellora caves drives demand for materials with an earthy, timeless character. We regularly supply exposed wirecut bricks, terracotta jali and handmade clay tiles to Aurangabad\'s boutique hotels, resorts and heritage-inspired commercial buildings near CIDCO, Harsul and Garkheda.' } },
        { '@type': 'Question', name: 'Can you supply to Waluj, Chikalthana and Aurangabad industrial areas?', acceptedAnswer: { '@type': 'Answer', text: 'Yes! We serve all of Aurangabad\'s industrial and residential zones — Waluj MIDC, Chikalthana, Garkheda, CIDCO, Harsul, N-9, N-6 and surrounding areas. We also serve Jalna, Beed, Latur and broader Marathwada districts. Contact us for freight rates to your specific site.' } },
        { '@type': 'Question', name: 'Is terracotta suitable for Aurangabad\'s hot semi-arid climate?', acceptedAnswer: { '@type': 'Answer', text: 'Absolutely. Aurangabad\'s hot semi-arid climate (BSh) with temperatures up to 42°C makes terracotta ideal. Clay tiles have natural thermal mass that reduces interior temperature by 3–5°C, cutting AC load significantly. Zero efflorescence and high fire resistance make them perfect for Marathwada\'s demanding summer conditions.' } },
        { '@type': 'Question', name: 'How quickly can I get samples in Aurangabad?', acceptedAnswer: { '@type': 'Answer', text: 'Sample boxes are delivered to Aurangabad in 2 business days from our Maharashtra warehouse. Free for registered architects and interior designers. Includes 6–8 curated products with installation guide. Contact us via WhatsApp for fastest response.' } },
    ]
};

const classicServiceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Terracotta Tile Supply — Aurangabad',
    provider: { '@id': 'https://claytile.in/aurangabad#business' },
    areaServed: { '@type': 'City', name: 'Aurangabad' },
    serviceType: 'Architectural Clay & Terracotta Products Supply',
    description: 'Supply of terracotta tiles, exposed wirecut bricks, flexible brick tiles, terracotta jali and facade panels for residential, hospitality and commercial projects across Aurangabad and Marathwada.',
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
        { '@type': 'ListItem', position: 3, name: 'Aurangabad', item: 'https://claytile.in/aurangabad' },
    ]
};

// ─── Schemas: Modern Look ────────────────────────────────────────────────────

const modernLocalBusinessSchema = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': 'https://claytile.in/stone-series/aurangabad#business',
    name: 'UrbanClay Stone Series — Cultured Stone Cladding Aurangabad',
    description: 'Cultured stone cladding, EarthCast brick tiles, flexible stone panels and engineered stone facade systems for Aurangabad architects, hotel developers and builders. Serving the Ajanta-Ellora heritage tourism zone, DMIC premium corridor and Waluj MIDC commercial market.',
    url: 'https://claytile.in/stone-series/aurangabad',
    telephone: '+91-8080081951',
    email: 'info@urbanclay.in',
    areaServed: [
        { '@type': 'City', name: 'Aurangabad', containedInPlace: { '@type': 'State', name: 'Maharashtra', containedInPlace: { '@type': 'Country', name: 'India' } } },
        { '@type': 'AdministrativeArea', name: 'Marathwada' },
    ],
    hasMap: 'https://maps.google.com/?q=Aurangabad,Maharashtra',
    openingHoursSpecification: { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], opens: '09:00', closes: '18:00' },
    sameAs: ['https://claytile.in/stone-series', 'https://claytile.in'],
    priceRange: '₹₹₹',
};

const modernFaqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
        { '@type': 'Question', name: 'What is the price of cultured stone cladding in Aurangabad?', acceptedAnswer: { '@type': 'Answer', text: 'Cultured stone cladding prices in Aurangabad start from ₹85/sqft for EarthCast Brick Tile, ₹95/sqft for Flexible Sheet Stone, and ₹110–₹160/sqft for Cultured Stone fieldstone panels. Rope Weave Cladding is ₹140–₹180/sqft. All prices include GST. Delivery to Aurangabad in 2 days from our Maharashtra hub.' } },
        { '@type': 'Question', name: 'Is cultured stone cladding suitable for Aurangabad\'s Ajanta-Ellora heritage hotel projects?', acceptedAnswer: { '@type': 'Answer', text: 'Absolutely. Aurangabad\'s thriving heritage tourism market around Ajanta and Ellora caves drives demand for luxury hotel finishes. Our Cultured Stone fieldstone panels in warm limestone and sandstone tones complement the ancient stone aesthetic of the heritage zone — ideal for boutique hotels, heritage resorts and high-end hospitality projects near CIDCO and Aurangabad Airport Road.' } },
        { '@type': 'Question', name: 'Can engineered stone cladding withstand Aurangabad\'s 42°C summer heat?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. UrbanClay Stone Series panels are engineered for extreme heat stability. The mineral oxide pigments and reinforced concrete composite construction remain dimensionally stable in temperatures far exceeding Aurangabad\'s 42°C summer peaks. Unlike natural stone, there is no risk of thermal expansion cracking or colour shift. Panels are tested to BS EN 13055 standards.' } },
        { '@type': 'Question', name: 'Do you supply stone cladding for Aurangabad\'s DMIC corridor and Waluj MIDC projects?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. We regularly supply EarthCast Brick Tile, Linear Stack Stone and Flexible Sheet Stone to Aurangabad\'s DMIC (Delhi-Mumbai Industrial Corridor) premium zone, Waluj MIDC commercial buildings and Chikalthana industrial campus offices. These panels create a premium, low-maintenance appearance that attracts anchor tenants and corporate clients.' } },
        { '@type': 'Question', name: 'How quickly can I get stone cladding samples delivered to Aurangabad?', acceptedAnswer: { '@type': 'Answer', text: 'Sample boxes are delivered to Aurangabad in 2 business days. Samples include Cultured Stone, EarthCast Brick Tile, Flexible Sheet, and Rope Weave — curated for your project type. Free for registered architects, interior designers, hotel developers and builders. Contact us via WhatsApp for fastest response.' } },
    ]
};

const modernBreadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'UrbanClay Stone Series', item: 'https://claytile.in/stone-series' },
        { '@type': 'ListItem', position: 2, name: 'Aurangabad', item: 'https://claytile.in/stone-series/aurangabad' },
    ]
};

// ─── Static data ─────────────────────────────────────────────────────────────

const AURANGABAD_AREAS = [
    'CIDCO', 'Waluj MIDC', 'Garkheda', 'Chikalthana', 'Harsul',
    'N-9 Area', 'N-6 Area', 'Osmanpura', 'Padegaon', 'Satara Parisar',
    'Aurangabad Railway Station', 'Aurangabad Airport Road', 'Jalna Road',
    'Beed Bypass', 'Mondha', 'Mukundwadi', 'Gulmandi', 'Kranti Chowk',
];

const CLASSIC_PRODUCTS = [
    { name: 'Wirecut Exposed Brick', href: '/products/exposed-bricks/elevation-bricks', desc: 'Earthy exposed brick that echoes the warmth of Ajanta-Ellora\'s ancient stone. Perfect for Aurangabad\'s commercial and residential facades.', from: '₹45' },
    { name: 'Flexible Brick Tiles', href: '/products/brick-wall-tiles/handmade-series-single-tone', desc: 'Ultra-thin clay tiles for Aurangabad\'s boutique hotels and heritage-inspired interiors. Lightweight, easy to retrofit.', from: '₹65' },
    { name: 'Terracotta Jali', href: '/products/cement-jaali/concrete-breeze-block', desc: 'Breathable screens for Aurangabad\'s hot climate — reduce heat load by 30% while adding architectural character.', from: '₹120' },
    { name: 'Facade Panels', href: '/products?category=terracotta-panels', desc: 'Large-format terracotta cladding for Aurangabad\'s commercial buildings, IT parks and hospitality projects.', from: '₹95' },
    { name: 'Handmade Brick Tiles', href: '/products/brick-wall-tiles/handmade-series-single-tone', desc: 'Artisanal clay tiles for Aurangabad\'s luxury villas and resort projects near Ellora.', from: '₹75' },
    { name: 'Mangalore Roof Tiles', href: '/products/mangalore-roof-tiles/pressed-series', desc: 'Classic clay roof tiles for Aurangabad\'s bungalows and heritage-influenced structures.', from: '₹55' },
];

const MODERN_PRODUCTS = [
    { name: 'Cultured Stone', href: '/stone-series/products', desc: 'Irregular fieldstone panels in warm limestone and sandstone tones — ideal for Ajanta-Ellora heritage hotels and CIDCO luxury villas.', from: '₹110' },
    { name: 'EarthCast Brick Tile', href: '/stone-series/products', desc: 'Engineered brick-look cladding for Aurangabad\'s DMIC corridor commercial buildings and Waluj MIDC campus offices.', from: '₹85' },
    { name: 'Flexible Sheet Stone', href: '/stone-series/products', desc: 'Ultra-thin mesh-backed panels for curved walls, columns, hotel lobbies and boutique resort feature walls near Ellora.', from: '₹95' },
    { name: 'Rope Weave Cladding', href: '/stone-series/products', desc: 'Textured 3D cladding for luxury villa feature walls and high-end hospitality projects along Aurangabad Airport Road.', from: '₹140' },
    { name: 'Engineered Cobblestone', href: '/stone-series/products', desc: 'Paving-style stone panels for hotel driveway entrances, resort pathways and heritage-inspired outdoor spaces.', from: '₹110' },
    { name: 'Linear Stack Stone', href: '/stone-series/products', desc: 'Horizontal ledgestone panels for ultra-modern Aurangabad commercial campuses and DMIC premium zone office buildings.', from: '₹130' },
];

const MODERN_USE_CASES = [
    { icon: '🏛️', title: 'Ajanta-Ellora Heritage Tourism Hotels', desc: 'Cultured Stone fieldstone panels in warm limestone tones perfectly complement the ancient stone aesthetic of Aurangabad\'s heritage zone — ideal for boutique hotels and heritage resorts that cater to the Ajanta-Ellora tourism market.' },
    { icon: '🏗️', title: 'DMIC Premium Corridor', desc: 'The Delhi-Mumbai Industrial Corridor\'s premium zone in Aurangabad demands high-specification commercial cladding. EarthCast Brick Tile and Linear Stack Stone deliver the premium look that DMIC-grade tenants expect.' },
    { icon: '🏭', title: 'Waluj MIDC Commercial Facades', desc: 'Modern stone cladding on factory offices and commercial buildings in Waluj MIDC creates a professional, premium look that elevates the entire industrial estate and attracts anchor corporate tenants.' },
    { icon: '🏡', title: 'CIDCO & Garkheda Luxury Villas', desc: 'Premium villa market in CIDCO, Garkheda and Airport Road increasingly demands European-inspired stone boundary walls, entrance piers and feature facades. Our Cultured Stone and Rope Weave deliver this look at fraction of natural stone cost.' },
];

// ─── Metadata ─────────────────────────────────────────────────────────────────

export async function generateMetadata(
    { searchParams }: { searchParams: Promise<{ range?: string }> }
): Promise<Metadata> {
    const { range: rawRange } = await searchParams;
    const range = await resolveRequestRange(rawRange);
    if (range === 'hybrid') {
        return {
            title: 'Cultured Stone Cladding Aurangabad | Engineered Stone Panels | UrbanClay Stone Series',
            description: "Aurangabad's #1 cultured stone cladding supplier. EarthCast brick tile, flexible stone panels, manufactured stone from ₹85/sqft. For Ajanta-Ellora heritage hotels, DMIC premium zone & Waluj MIDC. 2-day delivery across Marathwada.",
            keywords: [
                'cultured stone cladding aurangabad',
                'engineered stone panels aurangabad',
                'stone cladding aurangabad price per sqft',
                'modern cladding aurangabad',
                'boundary wall stone cladding aurangabad',
                'stone facade villa aurangabad',
                'EarthCast brick tile aurangabad',
                'manufactured stone aurangabad',
                'flexible stone sheet aurangabad',
                'cultured stone DMIC aurangabad',
                'waluj midc stone cladding',
                'ajanta ellora heritage hotel cladding',
                'aurangabad stone facade architect',
                'chhatrapati sambhajinagar stone cladding',
                'luxury villa stone aurangabad',
                'marathwada stone panels supplier',
            ],
            openGraph: {
                title: 'Cultured Stone Cladding Aurangabad | UrbanClay Stone Series',
                description: "Aurangabad's #1 cultured stone & engineered stone cladding supplier. From ₹85/sqft. 2-day delivery across Marathwada.",
                url: 'https://claytile.in/stone-series/aurangabad',
                siteName: 'UrbanClay Stone Series',
                locale: 'en_IN',
                type: 'website',
                images: [{ url: 'https://claytile.in/og-image-modern.png', width: 1200, height: 630, alt: 'UrbanClay Stone Series — Stone Cladding Aurangabad' }]
            },
            twitter: {
                card: 'summary_large_image',
                title: 'Cultured Stone Cladding Aurangabad | UrbanClay',
                description: "Aurangabad's #1 cultured stone & engineered stone cladding supplier. From ₹85/sqft.",
                images: ['https://claytile.in/og-image-modern.png']
            },
            alternates: { canonical: 'https://claytile.in/stone-series/aurangabad' }
        };
    }
    return {
        title: "Terracotta Facade & Brick Tiles in Aurangabad | UrbanClay",
        description: "Aurangabad's #1 terracotta & clay tile supplier. Exposed wirecut bricks, flexible brick tiles, terracotta jali, facade panels from ₹45/sqft. Trusted by 150+ Aurangabad architects. 2-day delivery across Marathwada.",
        keywords: [
            'terracotta tiles aurangabad',
            'clay tiles aurangabad',
            'exposed brick tiles aurangabad',
            'terracotta facade aurangabad',
            'flexible brick tiles aurangabad',
            'terracotta jali aurangabad',
            'brick cladding aurangabad',
            'facade tiles aurangabad',
            'clay tiles supplier aurangabad',
            'wirecut bricks aurangabad',
            'terracotta tiles waluj aurangabad',
            'terracotta tiles cidco aurangabad',
            'terracotta tiles chhatrapati sambhajinagar',
            'architectural clay products marathwada',
            'heritage architecture aurangabad',
            'sustainable building materials aurangabad',
            'clay facade panels marathwada',
            'ajanta ellora architecture aurangabad',
            ...getRegionalEnterpriseKeywords('aurangabad'),
        ],
        other: getRegionalGeoMeta('aurangabad'),
        openGraph: {
            title: "Terracotta Tiles Aurangabad | Clay Supplier Marathwada | UrbanClay",
            description: "Aurangabad's #1 terracotta supplier. Clay tiles, exposed bricks, facade panels from ₹45/sqft. 150+ architects trust us. 2-day delivery across Marathwada.",
            url: 'https://claytile.in/aurangabad',
            siteName: 'UrbanClay',
            locale: 'en_IN',
            type: 'website',
            images: [{ url: 'https://claytile.in/og-image.png', width: 1200, height: 630, alt: 'UrbanClay — Terracotta Tiles Supplier in Aurangabad' }]
        },
        twitter: {
            card: 'summary_large_image',
            title: "Terracotta Tiles Aurangabad | UrbanClay India",
            description: "Aurangabad's #1 terracotta supplier. Clay tiles, exposed bricks, facade panels from ₹45/sqft.",
            images: ['https://claytile.in/og-image.png']
        },
        alternates: { canonical: 'https://claytile.in/aurangabad' }
    };
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default async function AurangabadPage(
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
                                <span className="text-[#F5F0EB] font-medium">Aurangabad</span>
                            </nav>
                            <div className="flex items-start gap-4 mb-6">
                                <span className="text-5xl">🏛️</span>
                                <div>
                                    <h1 className="text-4xl md:text-6xl font-bold leading-tight text-[#F5F0EB]">
                                        Cultured Stone Cladding<br />
                                        <span style={{ color: '#6B8FA3' }}>Aurangabad</span>
                                    </h1>
                                    <p className="text-blue-300 text-lg mt-2 font-medium">Engineered Stone Panels for Heritage Hotels, DMIC & Waluj MIDC</p>
                                </div>
                            </div>
                            <p className="text-xl text-[#C8C3BC] max-w-3xl leading-relaxed mb-8">
                                Where Ajanta-Ellora&apos;s grandeur meets modern construction. UrbanClay Stone Series brings premium engineered stone cladding to Aurangabad&apos;s heritage tourism hotels, DMIC corridor offices and Waluj MIDC commercial campuses — delivered in 2 days across Marathwada.
                            </p>
                            <div className="flex flex-wrap gap-4 text-sm">
                                {['From ₹85/sqft', '2-Day Marathwada Delivery', 'Heritage Hotel Specialists', 'Free Samples', 'Architect Specials'].map(tag => (
                                    <span key={tag} className="bg-white/10 border border-white/20 px-4 py-2 rounded-full font-medium text-[#F5F0EB]">{tag}</span>
                                ))}
                            </div>
                        </div>
                    </section>

                    {/* Stats strip */}
                    <section className="py-10 px-4 border-b border-gray-100">
                        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
                            {[
                                { stat: '42°C', label: 'Heat Tested', note: 'Engineered for Marathwada summers' },
                                { stat: '2 Days', label: 'Aurangabad Delivery', note: 'Across Marathwada region' },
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
                                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mt-2">Built for Aurangabad&apos;s Projects</h2>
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
                                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2 mb-3">Delivered to Aurangabad in 2 Days</h2>
                                <p className="text-gray-500 max-w-xl mx-auto">CIDCO, Waluj MIDC, Garkheda, Airport Road — all Aurangabad zones covered. Jalna, Beed, Latur in 3–4 days.</p>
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
                            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8 text-center">Serving All Aurangabad Areas & Marathwada</h2>
                            <div className="flex flex-wrap gap-3 justify-center">
                                {AURANGABAD_AREAS.map((area) => (
                                    <span key={area} className="bg-white border border-blue-100 text-gray-700 px-4 py-2 rounded-full text-sm font-medium shadow-sm hover:border-blue-300 transition-colors">
                                        {area}
                                    </span>
                                ))}
                            </div>
                            <p className="text-center text-gray-400 text-sm mt-6">+ Jalna, Beed, Latur, Nanded, Osmanabad. 3–4 day delivery to outer Marathwada districts.</p>
                        </div>
                    </section>

                    {/* Lead Capture */}
                    <section className="py-16 px-4">
                        <div className="max-w-2xl mx-auto">
                            <LeadCapture
                                city="Aurangabad"
                                category="cultured-stone"
                                title="Get Aurangabad Stone Cladding Price List + Free Sample"
                                subtitle="2-day delivery to your Aurangabad office or site. Free for architects, hotel developers & interior designers."
                            />
                        </div>
                    </section>

                    {/* FAQ */}
                    <section className="py-20 px-4 bg-[#faf9f8]">
                        <div className="max-w-4xl mx-auto">
                            <h2 className="text-3xl font-bold text-gray-900 mb-10 text-center">Aurangabad FAQ — Stone Cladding</h2>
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
                            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-[#F5F0EB]">Start Your Aurangabad Project</h2>
                            <p className="text-[#C8C3BC] text-lg mb-8">Call or WhatsApp. Response within 2 hours. Free samples delivered to Aurangabad in 2 days.</p>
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
            <JsonLd data={generateEnterpriseClayFacadeGraph('aurangabad')} />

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
                            <span className="text-white font-medium">Aurangabad</span>
                        </nav>
                        <div className="flex items-start gap-4 mb-6">
                            <span className="text-5xl">🏛️</span>
                            <div>
                                <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                                    Terracotta Tiles<br />
                                    <span className="text-orange-300">Aurangabad</span>
                                </h1>
                                <p className="text-orange-200 text-lg mt-2 font-medium">Clay Tiles for Marathwada&apos;s Heritage City</p>
                            </div>
                        </div>
                        <p className="text-xl text-orange-100 max-w-3xl leading-relaxed mb-8">
                            Where Ajanta-Ellora&apos;s ancient stone meets modern architecture. UrbanClay terracotta tiles bring the same earthy grandeur to Aurangabad&apos;s villas, hotels and commercial spaces — built for Marathwada&apos;s climate, crafted for the ages.
                        </p>
                        <div className="flex flex-wrap gap-4 text-sm">
                            {['From ₹45/sqft', '2-Day Delivery', '150+ Aurangabad Architects', 'Heritage Specialists', 'Free Samples'].map(tag => (
                                <span key={tag} className="bg-white/15 backdrop-blur-sm border border-white/20 px-4 py-2 rounded-full font-medium">{tag}</span>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Aurangabad USP — Heritage + Climate */}
                <section className="py-16 px-4 bg-amber-50 border-y border-amber-200">
                    <div className="max-w-6xl mx-auto">
                        <div className="text-center mb-10">
                            <h2 className="text-2xl md:text-3xl font-bold text-[#2A1E16] mb-3">
                                Built for Aurangabad&apos;s Unique Character
                            </h2>
                            <p className="text-gray-600 max-w-2xl mx-auto">
                                Marathwada&apos;s capital city blends industrial growth with heritage tourism. Terracotta tiles serve both worlds — durable enough for MIDC factories, beautiful enough for Ajanta-inspired hotels.
                            </p>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {[
                                { icon: '🏨', title: 'Heritage Hotels & Resorts', desc: 'Aurangabad\'s booming tourism around Ajanta and Ellora caves drives demand for materials with warmth and authenticity. Terracotta is the natural choice.' },
                                { icon: '🌡️', title: 'Beat the 42°C Summer Heat', desc: 'Clay tiles naturally reduce interior temperature by 3–5°C. In Aurangabad\'s harsh summers, terracotta jali and wall cladding dramatically cut AC costs.' },
                                { icon: '🏗️', title: 'Industrial & Commercial', desc: 'Waluj MIDC and Chikalthana\'s growing commercial sector increasingly chooses terracotta for its zero-maintenance facades and professional aesthetics.' },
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

                {/* Climate Stats */}
                <section className="py-12 px-4 bg-white border-b border-gray-100">
                    <div className="max-w-6xl mx-auto">
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
                            {[
                                { stat: '42°C', label: 'Peak Summer Temp', note: 'Aurangabad\'s hottest days' },
                                { stat: '3–5°C', label: 'Cooler Interiors', note: 'With terracotta cladding' },
                                { stat: '0%', label: 'Efflorescence', note: 'Zero salt staining guaranteed' },
                                { stat: '50+', label: 'Years Lifespan', note: 'No repainting ever needed' },
                            ].map((item) => (
                                <div key={item.stat} className="bg-[#faf8f5] rounded-2xl p-6 border border-orange-100">
                                    <div className="text-3xl font-bold text-[var(--terracotta)] mb-1">{item.stat}</div>
                                    <div className="font-semibold text-[#2A1E16] text-sm mb-1">{item.label}</div>
                                    <div className="text-gray-500 text-xs">{item.note}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Products Grid */}
                <section className="py-20 px-4 bg-[#faf8f5]">
                    <div className="max-w-6xl mx-auto">
                        <h2 className="text-3xl md:text-4xl font-bold text-[#2A1E16] mb-4 text-center">
                            Products Delivered to Aurangabad
                        </h2>
                        <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
                            All products dispatched same day. 2-day delivery across Aurangabad. 2–3 days to Jalna, Beed, Latur and broader Marathwada.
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
                            Serving All Aurangabad Areas &amp; Marathwada
                        </h2>
                        <div className="flex flex-wrap gap-3 justify-center">
                            {AURANGABAD_AREAS.map((area) => (
                                <span key={area} className="bg-[#faf8f5] border border-orange-200 text-[#5c2c12] px-4 py-2 rounded-full text-sm font-medium shadow-sm hover:bg-orange-50 transition-colors">
                                    {area}
                                </span>
                            ))}
                        </div>
                        <p className="text-center text-gray-500 text-sm mt-6">
                            + Jalna, Beed, Latur, Nanded, Osmanabad. 2–4 day delivery to outer Marathwada districts.
                        </p>
                    </div>
                </section>

                {/* Lead Capture */}
                <section className="py-16 px-4 bg-[#faf8f5]">
                    <div className="max-w-2xl mx-auto">
                        <LeadCapture
                            city="Aurangabad"
                            category="terracotta-tiles"
                            title="Get Aurangabad Price List + Free Sample Box"
                            subtitle="Curated samples for your Aurangabad project delivered in 2 days. Free for architects, hotel developers & interior designers."
                        />
                    </div>
                </section>

                {/* FAQ */}
                <section className="py-20 px-4 bg-white">
                    <div className="max-w-4xl mx-auto">
                        <h2 className="text-3xl font-bold text-[#2A1E16] mb-10 text-center">
                            Aurangabad FAQ — Terracotta Tiles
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
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">Start Your Aurangabad Project</h2>
                        <p className="text-orange-100 text-lg mb-8">Call us or WhatsApp. Our team responds within 2 hours. Free samples in 2 days across Marathwada.</p>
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
