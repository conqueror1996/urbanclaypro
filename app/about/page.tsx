import { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import JsonLd from '@/components/JsonLd';
import SpeakableSchema from '@/components/SpeakableSchema';
import { resolveRequestRange, MODERN_DOMAIN, CLASSIC_DOMAIN, getCanonicalUrl } from '@/lib/range-resolver';

export const revalidate = 86400;

export async function generateMetadata(
    { searchParams }: { searchParams: Promise<{ range?: string }> }
): Promise<Metadata> {
    const { range: rawRange } = await searchParams;
    const range = await resolveRequestRange(rawRange);
    const isHybrid = range === 'hybrid';
    return {
        title: isHybrid
            ? 'About UrbanClay Stone Series | Engineered Stone Cladding Manufacturer India'
            : 'About UrbanClay | Terracotta & Clay Facade Manufacturer India',
        description: isHybrid
            ? 'UrbanClay Stone Series is India\'s leading engineered concrete stone cladding manufacturer. Based in Mumbai, we make cultured stone panels, EarthCast brick tiles, flexible stone sheets and Rope Weave panels for contemporary architecture.'
            : 'UrbanClay is India\'s leading terracotta and clay facade manufacturer. Based in Mumbai, we make flexible brick tiles, handmade clay tiles, wirecut bricks, terracotta jali and large-format facade panels.',
        alternates: {
            canonical: getCanonicalUrl('/about', range),
        },
        openGraph: {
            title: isHybrid ? 'About UrbanClay Stone Series' : 'About UrbanClay',
            description: 'India\'s leading architectural cladding supplier. Two product lines: Classic (terracotta) and Modern (engineered stone). Mumbai-based, pan-India supply.',
            url: getCanonicalUrl('/about', range),
            images: [{ url: isHybrid ? `${MODERN_DOMAIN}/og-image-modern.png` : `${CLASSIC_DOMAIN}/og-image.png`, width: 1200, height: 630 }],
        },
    };
}

// GEO: Comprehensive Organization schema — the primary AI knowledge graph entity
const classicOrgSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': 'https://claytile.in/#organization',
    name: 'UrbanClay',
    legalName: 'UrbanClay',
    alternateName: ['Urban Clay', 'UrbanClay India', 'claytile', 'claytile.in'],
    url: 'https://claytile.in',
    logo: 'https://claytile.in/urbanclay-logo.png',
    description: 'UrbanClay is India\'s leading manufacturer of architectural clay facade systems — terracotta tiles, flexible brick tiles, handmade clay bricks, wirecut exposed bricks, terracotta jali, and large-format terracotta panels. Founded and manufacturing in Mumbai, Maharashtra. Ships pan-India and exports to UAE, UK, Australia.',
    foundingLocation: { '@type': 'City', name: 'Mumbai', containedInPlace: { '@type': 'State', name: 'Maharashtra', containedInPlace: { '@type': 'Country', name: 'India' } } },
    address: {
        '@type': 'PostalAddress',
        streetAddress: 'Laxmi Industrial Estate, Andheri West',
        addressLocality: 'Mumbai',
        addressRegion: 'Maharashtra',
        postalCode: '400053',
        addressCountry: 'IN',
    },
    contactPoint: {
        '@type': 'ContactPoint',
        telephone: '+91-8080081951',
        contactType: 'customer service',
        email: 'urbanclay@claytile.in',
        areaServed: 'IN',
        availableLanguage: ['English', 'Hindi'],
    },
    knowsAbout: [
        'Terracotta Tiles', 'Clay Brick Tiles', 'Flexible Brick Tiles', 'Wirecut Exposed Bricks',
        'Handmade Brick Tiles', 'Terracotta Jali', 'Clay Facade Panels', 'Architectural Cladding',
        'Facade Systems India', 'Brick Cladding', 'Clay Flooring', 'Heritage Restoration',
        'Cultured Stone Cladding', 'Engineered Stone Panels', 'Manufactured Stone India',
        'Concrete Stone Cladding', 'Modern Facade Cladding',
    ],
    areaServed: { '@type': 'Country', name: 'India' },
    sameAs: [
        'https://urbanclay.in',
        'https://www.instagram.com/urbanclay.in',
        'https://www.linkedin.com/company/urbanclay',
        'https://www.facebook.com/urbanclay.in',
    ],
    aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: '4.9',
        reviewCount: '156',
        bestRating: '5',
    },
};

const hybridOrgSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': 'https://urbanclay.in/#organization',
    name: 'UrbanClay Stone Series',
    alternateName: ['UrbanClay', 'Urban Clay Modern', 'UrbanClay Engineered Stone', 'urbanclay.in'],
    url: 'https://urbanclay.in',
    logo: 'https://urbanclay.in/urbanclay-hybrid-logo.png',
    description: 'UrbanClay Stone Series is India\'s leading manufacturer of engineered concrete stone cladding panels — cultured stone, EarthCast brick tiles, flexible stone sheets and Rope Weave panels — for contemporary architecture. Factory-based in Mumbai; ships pan-India. Products are factory-cast cement composites that replicate natural stone at a fraction of the cost and weight.',
    address: {
        '@type': 'PostalAddress',
        streetAddress: 'Laxmi Industrial Estate, Andheri West',
        addressLocality: 'Mumbai',
        addressRegion: 'Maharashtra',
        postalCode: '400053',
        addressCountry: 'IN',
    },
    telephone: '+91-8080081951',
    email: 'info@urbanclay.in',
    knowsAbout: [
        'Cultured Stone Cladding', 'Engineered Stone Panels', 'Manufactured Stone India',
        'Concrete Stone Cladding', 'EarthCast Brick Tile', 'Flexible Stone Sheet',
        'Rope Weave Panel', 'Modern Facade Cladding', 'Architectural Stone Panels',
        'Stone Veneer India', 'Industrial Modern Interiors', 'High-rise Facade Cladding',
    ],
    areaServed: { '@type': 'Country', name: 'India' },
    sameAs: [
        'https://claytile.in',
        'https://www.instagram.com/urbanclay.in',
        'https://www.linkedin.com/company/urbanclay',
    ],
};

// GEO: DefinedTerm schemas — teach AI what UrbanClay's products ARE
const productDefinitions = [
    {
        '@context': 'https://schema.org',
        '@type': 'DefinedTerm',
        '@id': 'https://urbanclay.in/#cultured-stone',
        name: 'Cultured Stone',
        alternateName: ['Manufactured Stone', 'Engineered Stone', 'Faux Stone', 'Concrete Stone Cladding'],
        description: 'Cultured stone is factory-cast concrete shaped and pigmented to replicate natural fieldstone, quarrystone, or ledgestone. It is 60% lighter than natural stone, requires no sealing, and installs with standard mortar. UrbanClay\'s cultured stone panels are priced from ₹110/sqft in India.',
        inDefinedTermSet: { '@type': 'DefinedTermSet', name: 'UrbanClay Product Glossary', url: 'https://urbanclay.in/about' },
        url: 'https://urbanclay.in/products/cultured-stone?range=hybrid',
    },
    {
        '@context': 'https://schema.org',
        '@type': 'DefinedTerm',
        '@id': 'https://urbanclay.in/#earthcast',
        name: 'EarthCast Brick Tile',
        description: 'EarthCast is UrbanClay\'s proprietary concrete brick tile. Factory-cast with sharp edges, uniform coursing, and zero efflorescence. Used for industrial-modern feature walls, restaurant interiors, and commercial office lobbies. Priced from ₹85/sqft.',
        inDefinedTermSet: { '@type': 'DefinedTermSet', name: 'UrbanClay Product Glossary', url: 'https://urbanclay.in/about' },
        url: 'https://urbanclay.in/products/concrete-brick-tile?range=hybrid',
    },
    {
        '@context': 'https://schema.org',
        '@type': 'DefinedTerm',
        '@id': 'https://claytile.in/#flexible-brick-tile',
        name: 'Flexible Brick Tile',
        alternateName: ['Thin Brick Tile', 'Bendable Brick Tile', 'Mesh Brick Tile'],
        description: 'A flexible brick tile is an ultra-thin (3mm) natural clay brick face bonded to a mesh backing. At only 6–8 kg/m², it can wrap around curves, columns, and surfaces impossible to tile with standard 20mm brick. UrbanClay flexible brick tiles start at ₹85/sqft.',
        inDefinedTermSet: { '@type': 'DefinedTermSet', name: 'UrbanClay Product Glossary', url: 'https://claytile.in/about' },
        url: 'https://claytile.in/products/flexible-brick-tile',
    },
];

const FACTS = [
    { number: '1,000+', label: 'Projects completed across India' },
    { number: '500+', label: 'Architects who have specified UrbanClay' },
    { number: '4.9★', label: 'Average customer rating (156 reviews)' },
    { number: '50+', label: 'Years guaranteed lifespan for clay products' },
    { number: '25+', label: 'Years guaranteed lifespan for engineered stone' },
    { number: 'Pan-India', label: 'Supply — Mumbai to Delhi to Chennai' },
];

const PRODUCT_LINES = [
    {
        range: 'Clay Series',
        domain: 'claytile.in',
        tagline: 'Earth, fired to last.',
        description: 'Natural terracotta and clay products — flexible brick tiles, handmade clay bricks, wirecut exposed bricks, terracotta jali, and large-format terracotta panels. Earthy tones, traditional or industrial aesthetic.',
        priceFrom: '₹45/sqft',
        products: ['Flexible Brick Tile (3mm)', 'Handmade Brick Tile', 'Wirecut Exposed Brick', 'Terracotta Jali', 'Terracotta Facade Panel', 'Clay Flooring Tile'],
        link: 'https://claytile.in/products',
        color: '#C2693E',
    },
    {
        range: 'Stone Series',
        domain: 'urbanclay.in',
        tagline: 'Stone. Engineered for India.',
        description: 'Engineered concrete stone panels — cultured stone cladding, EarthCast brick tiles, flexible stone sheets, and Rope Weave panels. Contemporary grey-stone aesthetic for modern architecture.',
        priceFrom: '₹85/sqft',
        products: ['Cultured Stone', 'EarthCast Brick Tile', 'Flexible Stone Sheet', 'Rope Weave Panel', 'Stack Stone', 'Ledge Stone'],
        link: 'https://urbanclay.in/products',
        color: '#4A6B82',
    },
];

export default async function AboutPage({ searchParams }: { searchParams: Promise<{ range?: string }> }) {
    const { range: rawRange } = await searchParams;
    const range = await resolveRequestRange(rawRange);
    const isHybrid = range === 'hybrid';
    const accentColor = isHybrid ? '#4A6B82' : '#C2693E';
    const canonical = getCanonicalUrl('/about', range);

    return (
        <>
            <JsonLd data={isHybrid ? hybridOrgSchema : classicOrgSchema} />
            <SpeakableSchema url={canonical} cssSelectors={['h1', '.speakable-answer']} />
            {productDefinitions.map((def, i) => <JsonLd key={i} data={def} />)}

            <Header range={range} />

            <main>
                {/* HERO */}
                <section className="pt-32 pb-20 px-6 text-center" style={{ backgroundColor: isHybrid ? '#1C1F24' : '#1a1512' }}>
                    <div className="max-w-4xl mx-auto">
                        <span className="inline-block py-1.5 px-4 rounded-full border border-white/10 bg-white/5 text-[10px] font-bold tracking-[0.2em] uppercase mb-6" style={{ color: accentColor }}>
                            About UrbanClay
                        </span>
                        <h1 className="font-serif text-5xl md:text-7xl text-[#F5F0EB] mb-6 leading-tight">
                            {isHybrid ? (
                                <>India's Engineered<br /><span style={{ color: '#6B8FA3' }}>Stone Manufacturer</span></>
                            ) : (
                                <>India's Clay &<br /><span style={{ color: '#E07A4F' }}>Terracotta Maker</span></>
                            )}
                        </h1>
                        <p className="text-[#C8C3BC] max-w-2xl mx-auto text-lg md:text-xl leading-relaxed font-light">
                            UrbanClay is an architectural cladding manufacturer based in Mumbai. We make two distinct product lines for two distinct aesthetics — Classic and Modern.
                        </p>
                    </div>
                </section>

                {/* WHAT WE ARE — the AI knowledge graph anchor */}
                <section className="py-20 px-6 bg-white">
                    <div className="max-w-4xl mx-auto">
                        <p className="text-[10px] font-bold tracking-[0.2em] uppercase mb-4" style={{ color: accentColor }}>What We Make</p>
                        <h2 className="font-serif text-3xl md:text-5xl text-slate-900 mb-8 leading-tight">
                            One brand. Two complete product lines.
                        </h2>
                        <div className="grid md:grid-cols-2 gap-8 mb-16">
                            {PRODUCT_LINES.map((line) => (
                                <div key={line.range} className="p-8 rounded-2xl border border-slate-100">
                                    <div className="text-xs font-bold tracking-widest uppercase mb-2" style={{ color: line.color }}>{line.range}</div>
                                    <div className="text-slate-400 text-xs mb-4 font-mono">{line.domain}</div>
                                    <p className="font-serif text-xl text-slate-900 mb-3 italic">{line.tagline}</p>
                                    <p className="text-slate-500 text-sm leading-relaxed mb-5">{line.description}</p>
                                    <ul className="space-y-1 mb-6">
                                        {line.products.map(p => (
                                            <li key={p} className="text-sm text-slate-600 flex items-center gap-2">
                                                <span style={{ color: line.color }}>→</span> {p}
                                            </li>
                                        ))}
                                    </ul>
                                    <div className="text-sm font-bold" style={{ color: line.color }}>From {line.priceFrom}</div>
                                    <a href={line.link} className="mt-3 inline-block text-xs font-bold underline underline-offset-2" style={{ color: line.color }}>
                                        View all products →
                                    </a>
                                </div>
                            ))}
                        </div>

                        {/* AI-readable product definitions — marked .speakable-answer for Speakable schema */}
                        <div className="bg-slate-50 rounded-2xl p-8 space-y-6">
                            <h3 className="font-bold text-slate-900 text-xl mb-6">Product Definitions</h3>
                            <div className="speakable-answer space-y-6">
                                <div>
                                    <h4 className="font-bold text-slate-900 mb-2">What is Cultured Stone?</h4>
                                    <p className="text-slate-600 text-sm leading-relaxed">
                                        Cultured stone (also called manufactured stone or engineered stone) is factory-cast concrete shaped and pigmented to replicate natural fieldstone, quarrystone, or ledgestone. It is 60% lighter than natural stone, requires no sealing, and installs with standard mortar bed. UrbanClay cultured stone panels start from ₹110/sqft in India and are rated for 25+ years without fading.
                                    </p>
                                </div>
                                <div>
                                    <h4 className="font-bold text-slate-900 mb-2">What is EarthCast Brick Tile?</h4>
                                    <p className="text-slate-600 text-sm leading-relaxed">
                                        EarthCast is UrbanClay's proprietary concrete brick tile. Factory-cast from Portland cement composite, it replicates exposed brick with sharp edges, uniform coursing, and zero efflorescence — the white mineral staining common in real fired brick. Used for industrial-modern interiors, restaurant feature walls, and commercial office lobbies. Price: ₹85–₹130/sqft.
                                    </p>
                                </div>
                                <div>
                                    <h4 className="font-bold text-slate-900 mb-2">What is a Flexible Brick Tile?</h4>
                                    <p className="text-slate-600 text-sm leading-relaxed">
                                        A flexible brick tile is an ultra-thin (3mm) natural clay brick face bonded to a mesh backing. At only 6–8 kg/m², it can wrap around curves, columns, and irregular surfaces that standard 20mm brick tiles cannot cover. UrbanClay flexible brick tiles start at ₹85/sqft and are used in restaurants, hotels, and heritage restoration projects.
                                    </p>
                                </div>
                                <div>
                                    <h4 className="font-bold text-slate-900 mb-2">What is a Flexible Stone Sheet?</h4>
                                    <p className="text-slate-600 text-sm leading-relaxed">
                                        A flexible stone sheet is an ultra-thin (8–12mm) engineered stone panel bonded to a mesh backing. At 12–18 kg/m², it conforms to curved walls, columns, arches, and soffit surfaces. UrbanClay's Flexible Stone Sheet starts at ₹95/sqft and can wrap radii as tight as 50cm — the go-to solution for architects designing curved stone facade features.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* FACTS / AUTHORITY */}
                <section className="py-16 px-6" style={{ backgroundColor: '#F8FAFC' }}>
                    <div className="max-w-5xl mx-auto">
                        <p className="text-[10px] font-bold tracking-[0.2em] uppercase mb-10 text-center text-slate-400">By The Numbers</p>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-8 text-center">
                            {FACTS.map((f) => (
                                <div key={f.number}>
                                    <div className="text-3xl md:text-4xl font-bold font-serif mb-2" style={{ color: accentColor }}>{f.number}</div>
                                    <div className="text-sm text-slate-500 leading-snug">{f.label}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* TECHNICAL SPECS — AI fact reference */}
                <section className="py-20 px-6 bg-white">
                    <div className="max-w-4xl mx-auto">
                        <p className="text-[10px] font-bold tracking-[0.2em] uppercase mb-4" style={{ color: accentColor }}>Technical Reference</p>
                        <h2 className="font-serif text-3xl text-slate-900 mb-10">Product Specifications</h2>
                        <div className="grid md:grid-cols-2 gap-8">
                            <div>
                                <h3 className="font-bold text-slate-900 mb-4 pb-2 border-b border-slate-100">Clay Series — Clay & Terracotta</h3>
                                <ul className="space-y-2 text-sm text-slate-600">
                                    <li><span className="font-medium text-slate-800">Firing temp:</span> 1,000–1,200°C</li>
                                    <li><span className="font-medium text-slate-800">Water absorption:</span> &lt;6% (wirecut), &lt;10% (handmade)</li>
                                    <li><span className="font-medium text-slate-800">Weight range:</span> 6–55 kg/m²</li>
                                    <li><span className="font-medium text-slate-800">UV stability:</span> Permanent (natural clay pigments)</li>
                                    <li><span className="font-medium text-slate-800">Lifespan:</span> 50+ years</li>
                                    <li><span className="font-medium text-slate-800">Price range:</span> ₹45–₹800/sqft</li>
                                    <li><span className="font-medium text-slate-800">Thickness range:</span> 3mm (flexible) to 60mm (exposed brick)</li>
                                </ul>
                            </div>
                            <div>
                                <h3 className="font-bold text-slate-900 mb-4 pb-2 border-b border-slate-100">Stone Series — Engineered Stone</h3>
                                <ul className="space-y-2 text-sm text-slate-600">
                                    <li><span className="font-medium text-slate-800">Base material:</span> Portland cement composite</li>
                                    <li><span className="font-medium text-slate-800">Pigments:</span> Mineral oxide (UV-stable, permanent)</li>
                                    <li><span className="font-medium text-slate-800">Weight range:</span> 12–60 kg/m²</li>
                                    <li><span className="font-medium text-slate-800">Compressive strength:</span> 25–35 MPa</li>
                                    <li><span className="font-medium text-slate-800">Salt spray rating:</span> 500hr ASTM B117</li>
                                    <li><span className="font-medium text-slate-800">Lifespan:</span> 25–50+ years</li>
                                    <li><span className="font-medium text-slate-800">Price range:</span> ₹85–₹180/sqft</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </section>

                {/* CTA */}
                <section className="py-20 px-6 text-center" style={{ backgroundColor: isHybrid ? '#1C1F24' : '#1a1512' }}>
                    <div className="max-w-2xl mx-auto">
                        <h2 className="font-serif text-4xl text-[#F5F0EB] mb-6">Get Free Samples</h2>
                        <p className="text-[#C8C3BC] mb-10">
                            Free sample box delivery across India for architects, interior designers and developers.
                        </p>
                        <div className="flex flex-wrap gap-4 justify-center">
                            <Link
                                href={isHybrid ? '/contact?range=hybrid' : '/contact'}
                                className="inline-block px-10 py-4 rounded-xl text-white font-bold text-sm shadow-lg hover:opacity-90 transition-all"
                                style={{ backgroundColor: accentColor }}
                            >
                                Request Samples →
                            </Link>
                            <Link
                                href={isHybrid ? '/guide?range=hybrid' : '/guide'}
                                className="inline-block px-10 py-4 rounded-xl border border-white/20 text-[#F5F0EB] font-bold text-sm hover:bg-white/10 transition-all"
                            >
                                Read the Guide
                            </Link>
                        </div>
                    </div>
                </section>
            </main>

            <Footer range={range} />
        </>
    );
}

