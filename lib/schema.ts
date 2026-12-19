import { Product, Project } from "./types";
import { CITIES } from './locations';

function parsePriceBounds(
    priceRange: string | undefined,
    fallbackLow: number,
    fallbackHigh: number
): { lowPrice: number; highPrice: number } {
    if (!priceRange) return { lowPrice: fallbackLow, highPrice: fallbackHigh };
    const nums = priceRange.match(/\d+/g)?.map(Number).filter(n => n > 0 && n < 100000);
    if (!nums || nums.length === 0) return { lowPrice: fallbackLow, highPrice: fallbackHigh };
    if (nums.length === 1) return { lowPrice: nums[0], highPrice: Math.round(nums[0] * 1.5) };
    return {
        lowPrice: Math.min(...nums),
        highPrice: Math.max(...nums),
    };
}

// ─── STONE SERIES (claytile.in/stone-series) SCHEMAS ─────────────────────────

export function generateHybridGlobalSchema() {
    const modernCityNames = ['Mumbai', 'Delhi NCR', 'Bengaluru', 'Hyderabad', 'Chennai', 'Pune', 'Ahmedabad', 'Kolkata', 'Goa'];

    return [
        {
            '@context': 'https://schema.org',
            '@type': 'WebSite',
            '@id': 'https://claytile.in/stone-series/#website',
            name: 'UrbanClay Stone Series',
            alternateName: ['UrbanClay Engineered Stone', 'UrbanClay Stone Series'],
            url: 'https://claytile.in/stone-series',
            publisher: { '@id': 'https://claytile.in/stone-series/#organization' },
            potentialAction: {
                '@type': 'SearchAction',
                target: 'https://claytile.in/stone-series/products?search={search_term_string}',
                'query-input': 'required name=search_term_string'
            }
        },
        {
            '@context': 'https://schema.org',
            '@type': 'Organization',
            '@id': 'https://claytile.in/stone-series/#organization',
            name: 'UrbanClay Stone Series',
            legalName: 'UrbanClay India Private Limited',
            url: 'https://claytile.in/stone-series',
            // Stone Series is a product division of UrbanClay (same company, same domain).
            parentOrganization: { '@id': 'https://claytile.in/#organization' },
            email: 'info@urbanclay.in',
            logo: {
                '@type': 'ImageObject',
                url: 'https://claytile.in/urbanclay-hybrid-logo.png',
                width: 501,
                height: 353
            },
            sameAs: [
                'https://www.instagram.com/urbanclay.in',
                'https://www.linkedin.com/company/urbanclay',
                'https://www.facebook.com/urbanclay.in',
                'https://in.pinterest.com/urbanclay_in',
                'https://www.youtube.com/@urbanclay',
                'https://twitter.com/urbanclay_in'
            ],
            contactPoint: [{
                '@type': 'ContactPoint',
                telephone: '+91-8080081951',
                contactType: 'sales',
                email: 'info@urbanclay.in',
                areaServed: 'IN',
                availableLanguage: ['en', 'hi', 'mr', 'kn', 'ta', 'gu']
            }, {
                '@type': 'ContactPoint',
                telephone: '+91-8881199978',
                contactType: 'customer service',
                areaServed: 'IN',
                availableLanguage: ['en', 'hi']
            }],
            address: {
                '@type': 'PostalAddress',
                streetAddress: '203 Anurag Business Center, Chembur',
                addressLocality: 'Mumbai',
                addressRegion: 'Maharashtra',
                postalCode: '400071',
                addressCountry: 'IN'
            },
            areaServed: [
                ...modernCityNames.map(city => ({ '@type': 'City', name: city, addressCountry: 'IN' })),
                { '@type': 'Country', name: 'India' }
            ],
            serviceArea: { '@type': 'Country', name: 'India' },
            foundingDate: '2022',
            knowsAbout: [
                'Engineered Stone Cladding',
                'Cultured Stone Panels',
                'Concrete Facade Systems',
                'EarthCast Brick Tile',
                'Flexible Sheet Stone Veneer',
                'Rope Weave 3D Stone Panels',
                'Manufactured Stone Veneer India',
                'Artificial Stone Cladding India',
                'High-Rise Architectural Stone Cladding',
                'Villa & Boundary Wall Stone Cladding',
                'Coastal Salt-Spray Resistant Cladding'
            ]
        },
        {
            '@context': 'https://schema.org',
            '@type': 'LocalBusiness',
            '@id': 'https://claytile.in/stone-series/#localbusiness',
            name: 'UrbanClay Stone Series — Engineered Stone India',
            image: 'https://claytile.in/og-image-modern.png',
            telephone: '+91-8080081951',
            email: 'info@urbanclay.in',
            url: 'https://claytile.in/stone-series',
            address: {
                '@type': 'PostalAddress',
                streetAddress: '203 Anurag Business Center, Chembur',
                addressLocality: 'Mumbai',
                addressRegion: 'Maharashtra',
                postalCode: '400071',
                addressCountry: 'IN'
            },
            areaServed: modernCityNames.map(name => ({ '@type': 'City', name, addressCountry: 'IN' })),
            priceRange: '₹₹₹',
            openingHoursSpecification: [
                {
                    '@type': 'OpeningHoursSpecification',
                    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
                    opens: '09:00',
                    closes: '19:00'
                }
            ]
        }
    ];
}

export function generateHybridServiceSchema() {
    return {
        '@context': 'https://schema.org',
        '@type': 'Service',
        '@id': 'https://claytile.in/stone-series/#service-cladding',
        serviceType: 'Engineered Stone Cladding Supply & Specification',
        provider: { '@id': 'https://claytile.in/stone-series/#organization' },
        areaServed: { '@id': 'https://en.wikipedia.org/wiki/India' },
        description: 'Premium engineered concrete stone panels, cultured stone cladding, and modern facade systems for architects and developers across India.',
        hasOfferCatalog: {
            '@type': 'OfferCatalog',
            name: 'Stone Series Products',
            itemListElement: [
                {
                    '@type': 'Offer',
                    itemOffered: {
                        '@type': 'Product',
                        name: 'Cultured Stone Panels',
                        url: 'https://claytile.in/stone-series/products/cultured-stone',
                        description: 'High-fidelity engineered stone panels replicating natural quarried fieldstone. 60% lighter, ₹110–₹160/sqft, pan-India delivery.'
                    }
                },
                {
                    '@type': 'Offer',
                    itemOffered: {
                        '@type': 'Product',
                        name: 'EarthCast Concrete Brick Tiles',
                        url: 'https://claytile.in/stone-series/products/concrete-brick-tile',
                        description: 'Precision-cast concrete brick tiles with uniform monochrome coursing and zero efflorescence. ₹85–₹130/sqft.'
                    }
                },
                {
                    '@type': 'Offer',
                    itemOffered: {
                        '@type': 'Product',
                        name: 'Flexible Sheet Stone',
                        url: 'https://claytile.in/stone-series/products/flexible-sheet',
                        description: 'Ultra-thin 8–12mm stone veneer on fiberglass mesh for curved walls, columns, arches and ceilings. ₹95–₹140/sqft.'
                    }
                },
                {
                    '@type': 'Offer',
                    itemOffered: {
                        '@type': 'Product',
                        name: 'Rope Weave 3D Stone Panels',
                        url: 'https://claytile.in/stone-series/products/rope-weave',
                        description: 'Textured 3D woven-rope pattern engineered stone panels for luxury lobbies and feature walls. ₹140–₹180/sqft.'
                    }
                }
            ]
        }
    };
}

export function generateHybridProductSchema(product: Product, canonicalUrl: string) {
    const images = [
        product.imageUrl,
        ...(product.images || []),
        ...(product.variants?.map(v => v.imageUrl) || [])
    ].filter(Boolean);

    const { lowPrice, highPrice } = parsePriceBounds(product.priceRange, 85, 180);

    const variantOffers = product.variants?.map((v: any) => ({
        '@type': 'Offer',
        name: `${v.name} - ${product.title}`,
        priceCurrency: 'INR',
        price: lowPrice,
        priceValidUntil: '2027-12-31',
        availability: 'https://schema.org/InStock',
        image: v.imageUrl || product.imageUrl,
        color: v.color,
        itemCondition: 'https://schema.org/NewCondition',
        url: `${canonicalUrl}?variant=${encodeURIComponent(v.name)}`,
        seller: { '@id': 'https://claytile.in/stone-series/#organization' }
    })) || [];

    return {
        '@context': 'https://schema.org',
        '@type': 'Product',
        '@id': `${canonicalUrl}#product`,
        name: product.title,
        description: product.seo?.metaDescription || product.description,
        image: images.length > 0 ? images : ['https://claytile.in/og-image-modern.png'],
        sku: product.sku || product._id,
        category: product.category?.title || 'Engineered Stone Cladding',
        brand: {
            '@type': 'Brand',
            name: 'UrbanClay Stone Series'
        },
        material: 'Engineered Concrete Composite with Iron Oxide Mineral Pigments',
        manufacturer: {
            '@type': 'Organization',
            '@id': 'https://claytile.in/stone-series/#organization'
        },
        offers: {
            '@type': 'AggregateOffer',
            url: canonicalUrl,
            priceCurrency: 'INR',
            lowPrice,
            highPrice,
            priceValidUntil: '2027-12-31',
            offerCount: Math.max(product.variants?.length || 1, 1),
            availability: 'https://schema.org/InStock',
            offers: variantOffers.length > 0 ? variantOffers : [{
                '@type': 'Offer',
                priceCurrency: 'INR',
                price: lowPrice,
                priceValidUntil: '2027-12-31',
                availability: 'https://schema.org/InStock',
                itemCondition: 'https://schema.org/NewCondition',
                url: canonicalUrl,
                seller: { '@id': 'https://claytile.in/stone-series/#organization' }
            }],
            seller: { '@id': 'https://claytile.in/stone-series/#organization' }
        },
        additionalProperty: [
            { '@type': 'PropertyValue', name: 'Weight', value: product.specs?.weight || '45–55 kg/m² (60% lighter than natural stone)' },
            { '@type': 'PropertyValue', name: 'Thickness', value: product.specs?.thickness || '20–35mm calibrated' },
            { '@type': 'PropertyValue', name: 'Compressive Strength', value: product.specs?.compressiveStrength || '≥ 17 MPa' },
            { '@type': 'PropertyValue', name: 'Water Absorption', value: product.specs?.waterAbsorption || '< 10%' },
            { '@type': 'PropertyValue', name: 'Fire Rating', value: 'Class A1 Non-Combustible' }
        ]
    };
}

// ─── CLASSIC LOOK (claytile.in) SCHEMAS ──────────────────────────────────────

export function generateGlobalSchema() {
    return [
        {
            '@context': 'https://schema.org',
            '@type': 'WebSite',
            '@id': 'https://claytile.in/#website',
            name: 'UrbanClay',
            alternateName: ['UrbanClay Clay Series', 'claytile.in'],
            url: 'https://claytile.in',
            publisher: { '@id': 'https://claytile.in/#organization' },
            potentialAction: {
                '@type': 'SearchAction',
                target: 'https://claytile.in/products?search={search_term_string}',
                'query-input': 'required name=search_term_string'
            }
        },
        ...generateOrganizationSchema()
    ];
}

export function generateOrganizationSchema() {

    return [
        {
            '@context': 'https://schema.org',
            '@type': 'Organization',
            '@id': 'https://claytile.in/#organization',
            name: 'UrbanClay',
            legalName: 'UrbanClay India Private Limited',
            url: 'https://claytile.in',
            email: 'urbanclay@claytile.in',
            logo: {
                '@type': 'ImageObject',
                url: 'https://claytile.in/urbanclay-logo.png',
                width: 200,
                height: 100
            },
            sameAs: [
                'https://www.instagram.com/urbanclay.in',
                'https://www.linkedin.com/company/urbanclay',
                'https://www.facebook.com/urbanclay.in',
                'https://in.pinterest.com/urbanclay_in',
                'https://www.youtube.com/@urbanclay',
                'https://twitter.com/urbanclay_in',
                'https://claytile.in/stone-series'
            ],
            contactPoint: {
                '@type': 'ContactPoint',
                telephone: '+91-8080081951',
                contactType: 'sales',
                email: 'urbanclay@claytile.in',
                areaServed: 'IN',
                availableLanguage: ['en', 'hi', 'mr', 'kn', 'ta', 'gu']
            },
            address: {
                '@type': 'PostalAddress',
                streetAddress: '203 Anurag Business Center, Chembur',
                addressLocality: 'Mumbai',
                addressRegion: 'Maharashtra',
                postalCode: '400071',
                addressCountry: 'IN'
            },
            serviceArea: {
                '@type': 'Country',
                name: 'India'
            },
            areaServed: {
                '@type': 'Country',
                name: 'India',
                '@id': 'https://en.wikipedia.org/wiki/India'
            },
            foundingDate: '2022',
            knowsAbout: [
                'Terracotta Facades',
                'Flexible Brick Tiles',
                'Wirecut Exposed Bricks',
                'Handmade Clay Brick Tiles',
                'Terracotta Jali Breeze Blocks',
                'Sustainable Architecture',
                'Clay Building Materials',
                'Ventilated Rainscreen Cladding',
                'Low-Efflorescence Brick Cladding'
            ]
        },
        {
            '@context': 'https://schema.org',
            '@type': 'LocalBusiness',
            '@id': 'https://claytile.in/#localbusiness',
            name: 'UrbanClay Terracotta & Clay Systems India',
            image: 'https://claytile.in/urbanclay-logo.png',
            telephone: ['+91-8080081951', '+91-8881199978'],
            email: 'urbanclay@claytile.in',
            url: 'https://claytile.in',
            address: {
                '@type': 'PostalAddress',
                streetAddress: '203 Anurag Business Center, Chembur',
                addressLocality: 'Mumbai',
                addressRegion: 'Maharashtra',
                postalCode: '400071',
                addressCountry: 'IN'
            },
            areaServed: Object.values(CITIES).map(city => ({
                '@type': 'AdministrativeArea',
                name: city.name,
                addressCountry: 'IN'
            })),
            priceRange: '₹₹',
            openingHoursSpecification: [
                {
                    '@type': 'OpeningHoursSpecification',
                    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
                    opens: '09:00',
                    closes: '19:00'
                }
            ]
        },
    ];
}

export function generateProductSchema(product: Product, canonicalUrl: string) {
    const images = [
        product.imageUrl,
        ...(product.images || []),
        ...(product.variants?.map(v => v.imageUrl) || [])
    ].filter(Boolean);

    // Only real prices from the product's price range. No invented fallback prices: Google treats
    // structured-data prices that don't match the page as misleading.
    const nums = (product.priceRange || '').match(/\d+/g)?.map(Number).filter(n => n > 0 && n < 100000) || [];
    const hasPrice = nums.length > 0;
    const lowPrice = hasPrice ? Math.min(...nums) : 0;
    const highPrice = hasPrice ? Math.max(...nums) : 0;

    const variantOffers = hasPrice ? (product.variants?.map((v: any) => ({
        '@type': 'Offer',
        name: `${v.name} - ${product.title}`,
        priceCurrency: 'INR',
        price: lowPrice,
        priceValidUntil: '2027-12-31',
        availability: 'https://schema.org/InStock',
        image: v.imageUrl || product.imageUrl,
        color: v.color,
        itemCondition: 'https://schema.org/NewCondition',
        url: `${canonicalUrl}?variant=${encodeURIComponent(v.name)}`,
        seller: { '@id': 'https://claytile.in/#organization' }
    })) || []) : [];

    const specs: any = product.specs || {};
    const additionalProperty = [
        specs.waterAbsorption && { '@type': 'PropertyValue', name: 'Water Absorption', value: specs.waterAbsorption },
        specs.compressiveStrength && { '@type': 'PropertyValue', name: 'Compressive Strength', value: specs.compressiveStrength },
        specs.size && { '@type': 'PropertyValue', name: 'Size', value: specs.size },
        specs.coverage && { '@type': 'PropertyValue', name: 'Coverage', value: specs.coverage },
        { '@type': 'PropertyValue', name: 'Material', value: 'Kiln-fired natural clay' },
    ].filter(Boolean);

    return {
        '@context': 'https://schema.org',
        '@type': 'Product',
        '@id': `${canonicalUrl}#product`,
        name: product.title,
        description: product.seo?.metaDescription || product.description,
        image: images.length > 0 ? images : ['https://claytile.in/og-image.png'],
        sku: product.sku || product._id,
        category: product.category?.title || 'Architectural Terracotta',
        brand: {
            '@type': 'Brand',
            name: 'UrbanClay'
        },
        material: 'Kiln-fired Natural Terracotta Clay',
        manufacturer: {
            '@type': 'Organization',
            '@id': 'https://claytile.in/#organization'
        },
        ...(hasPrice ? {
            offers: {
                '@type': 'AggregateOffer',
                url: canonicalUrl,
                priceCurrency: 'INR',
                lowPrice,
                highPrice,
                priceValidUntil: '2027-12-31',
                offerCount: Math.max(product.variants?.length || 1, 1),
                availability: 'https://schema.org/InStock',
                offers: variantOffers.length > 0 ? variantOffers : [{
                    '@type': 'Offer',
                    priceCurrency: 'INR',
                    price: lowPrice,
                    priceValidUntil: '2027-12-31',
                    availability: 'https://schema.org/InStock',
                    itemCondition: 'https://schema.org/NewCondition',
                    url: canonicalUrl,
                    seller: { '@id': 'https://claytile.in/#organization' }
                }],
                seller: { '@id': 'https://claytile.in/#organization' }
            },
        } : {}),
        additionalProperty,
    };
}

export function generateBreadcrumbSchema(items: { name: string; item: string }[], baseUrl: string = 'https://claytile.in') {
    return {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: items.map((crumb, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name: crumb.name,
            item: crumb.item ? `${baseUrl}${crumb.item.startsWith('/') ? crumb.item : `/${crumb.item}`}` : baseUrl
        }))
    };
}

export function generateProjectSchema(project: Project, range: string = 'clay') {
    const baseUrl = range === 'hybrid' ? 'https://claytile.in/stone-series' : 'https://claytile.in';
    return {
        '@context': 'https://schema.org',
        '@type': 'CreativeWork',
        '@id': `${baseUrl}/projects/${project.slug}#project`,
        headline: project.title,
        name: project.title,
        description: project.description,
        image: project.imageUrl,
        contentLocation: {
            '@type': 'Place',
            name: project.location
        },
        mentions: project.productsUsed?.map((p: any) => ({
            '@type': 'Product',
            name: p.title,
            url: `${baseUrl}/products/${p.category || 'collection'}/${p.slug}`
        })),
        author: { '@id': `${baseUrl}/#organization` },
        publisher: { '@id': `${baseUrl}/#organization` },
        mainEntityOfPage: {
            '@type': 'WebPage',
            '@id': `${baseUrl}/projects/${project.slug}`
        }
    };
}

export function generateFAQSchema(faqs: { question: string; answer: string }[]) {
    return {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqs.map(faq => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: {
                '@type': 'Answer',
                text: faq.answer
            }
        }))
    };
}

export function generateDefinedTermSetSchema(range: 'clay' | 'hybrid') {
    if (range === 'hybrid') {
        return {
            '@context': 'https://schema.org',
            '@type': 'DefinedTermSet',
            '@id': 'https://claytile.in/stone-series/#glossary',
            name: 'Engineered Stone Cladding Specifications & Terms — UrbanClay Stone Series',
            hasDefinedTerm: [
                {
                    '@type': 'DefinedTerm',
                    name: 'Cultured Stone Cladding',
                    description: 'Factory-cast concrete stone panels (25–35mm thick, 45–55 kg/m²) replicating fieldstone at 60% less weight than quarried stone with UV-stable iron oxide pigments.'
                },
                {
                    '@type': 'DefinedTerm',
                    name: 'EarthCast Concrete Brick Tile',
                    description: 'Precision-cast architectural concrete brick tile (230×75mm, ≥20 MPa compressive strength, <8% water absorption, zero efflorescence) from ₹85/sqft.'
                },
                {
                    '@type': 'DefinedTerm',
                    name: 'Flexible Sheet Stone Veneer',
                    description: 'Ultra-thin 8–12mm fiberglass-mesh engineered stone sheet weighing 12–18 kg/m² designed to wrap curved columns and arches down to 50cm radius.'
                },
                {
                    '@type': 'DefinedTerm',
                    name: 'Rope Weave 3D Panels',
                    description: 'Modular 300×300mm woven-relief concrete composite panels for statement interior lobbies and luxury residential feature walls.'
                }
            ]
        };
    }

    return {
        '@context': 'https://schema.org',
        '@type': 'DefinedTermSet',
        '@id': 'https://claytile.in/#glossary',
        name: 'Terracotta & Clay Cladding Specifications — UrbanClay Clay Series',
        hasDefinedTerm: [
            {
                '@type': 'DefinedTerm',
                name: 'Flexible Brick Tile',
                description: 'Ultra-thin 3mm bendable modified clay brick veneer weighing 6–8 kg/m² (90% lighter than full brick), wrapping curved columns down to 30cm radius.'
            },
            {
                '@type': 'DefinedTerm',
                name: 'Wirecut Exposed Brick',
                description: 'High-fired (1000–1200°C) precision extruded clay bricks with crisp edges, <6–8% absorption, 15–25 N/mm² strength, and near-zero efflorescence.'
            },
            {
                '@type': 'DefinedTerm',
                name: 'Terracotta Rainscreen Panel',
                description: 'Large-format ventilated terracotta facade panels mounted on 6063-T5 aluminium subframes for passive cooling and LEED/IGBC compliance.'
            },
            {
                '@type': 'DefinedTerm',
                name: 'Terracotta Jali',
                description: 'Perforated natural clay breeze blocks engineered for cross-ventilation, solar shading, and 4–7°C indoor temperature reduction.'
            }
        ]
    };
}

export function generateServiceSchema() {
    return {
        '@context': 'https://schema.org',
        '@type': 'Service',
        '@id': 'https://claytile.in/#service-facade',
        serviceType: 'Terracotta & Clay Facade Engineering & Supply',
        provider: { '@id': 'https://claytile.in/#organization' },
        areaServed: { '@id': 'https://en.wikipedia.org/wiki/India' },
        description: 'Architectural supply and technical consultancy for terracotta rainscreen facades, flexible brick tiles, wirecut bricks, and terracotta jali systems across India.',
        hasOfferCatalog: {
            '@type': 'OfferCatalog',
            name: 'Architectural Clay Systems',
            itemListElement: [
                {
                    '@type': 'Offer',
                    itemOffered: {
                        '@type': 'Product',
                        name: 'Flexible Brick Tiles (3mm)',
                        url: 'https://claytile.in/flexible-brick-tiles',
                        description: '3mm lightweight bendable clay brick cladding (6–8 kg/m²), ₹85–₹150/sqft.'
                    }
                },
                {
                    '@type': 'Offer',
                    itemOffered: {
                        '@type': 'Product',
                        name: 'Wirecut Exposed Facing Bricks',
                        url: 'https://claytile.in/exposed-brick',
                        description: 'Precision wirecut clay bricks with zero efflorescence, ₹45–₹95/sqft.'
                    }
                },
                {
                    '@type': 'Offer',
                    itemOffered: {
                        '@type': 'Product',
                        name: 'Terracotta Rainscreen Panels',
                        url: 'https://claytile.in/terracotta-panels',
                        description: 'Dry-hung large format ventilated clay facade panels, ₹350–₹800/sqft.'
                    }
                },
                {
                    '@type': 'Offer',
                    itemOffered: {
                        '@type': 'Product',
                        name: 'Terracotta Jali Screens',
                        url: 'https://claytile.in/terracotta-jali',
                        description: 'Perforated terracotta ventilation blocks for passive cooling, ₹180–₹450/sqft.'
                    }
                }
            ]
        }
    };
}
