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

// ─── MODERN LOOK (urbanclay.in) SCHEMAS ──────────────────────────────────────

export function generateHybridGlobalSchema() {
    const modernCityNames = ['Mumbai', 'Delhi NCR', 'Bengaluru', 'Hyderabad', 'Chennai', 'Pune', 'Ahmedabad', 'Kolkata', 'Goa'];

    return [
        {
            '@context': 'https://schema.org',
            '@type': 'WebSite',
            '@id': 'https://urbanclay.in/#website',
            name: 'UrbanClay Stone Series',
            alternateName: ['UrbanClay Engineered Stone', 'urbanclay.in'],
            url: 'https://urbanclay.in',
            publisher: { '@id': 'https://urbanclay.in/#organization' },
            potentialAction: {
                '@type': 'SearchAction',
                target: 'https://urbanclay.in/products?search={search_term_string}',
                'query-input': 'required name=search_term_string'
            }
        },
        {
            '@context': 'https://schema.org',
            '@type': 'Organization',
            '@id': 'https://urbanclay.in/#organization',
            name: 'UrbanClay Stone Series',
            legalName: 'UrbanClay India Private Limited',
            url: 'https://urbanclay.in',
            email: 'info@urbanclay.in',
            logo: {
                '@type': 'ImageObject',
                url: 'https://urbanclay.in/urbanclay-hybrid-logo.png',
                width: 501,
                height: 353
            },
            sameAs: [
                'https://www.instagram.com/urbanclay.in',
                'https://www.linkedin.com/company/urbanclay',
                'https://www.facebook.com/urbanclay.in',
                'https://in.pinterest.com/urbanclay_in',
                'https://www.youtube.com/@urbanclay',
                'https://twitter.com/urbanclay_in',
                'https://claytile.in'
            ],
            contactPoint: {
                '@type': 'ContactPoint',
                telephone: '+91-8080081951',
                contactType: 'sales',
                email: 'info@urbanclay.in',
                areaServed: 'IN',
                availableLanguage: ['en', 'hi', 'mr', 'kn', 'ta', 'gu']
            },
            address: {
                '@type': 'PostalAddress',
                streetAddress: 'Laxmi Industrial Estate, Andheri West',
                addressLocality: 'Mumbai',
                addressRegion: 'Maharashtra',
                postalCode: '400053',
                addressCountry: 'IN'
            },
            areaServed: [
                ...modernCityNames.map(city => ({ '@type': 'City', name: city, addressCountry: 'IN' })),
                { '@type': 'Country', name: 'India' }
            ],
            serviceArea: { '@type': 'Country', name: 'India' },
            foundingDate: '2018-05-15',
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
            '@id': 'https://urbanclay.in/#localbusiness',
            name: 'UrbanClay Stone Series — Engineered Stone India',
            image: 'https://urbanclay.in/og-image-modern.png',
            telephone: '+91-8080081951',
            email: 'info@urbanclay.in',
            url: 'https://urbanclay.in',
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
            areaServed: modernCityNames.map(name => ({ '@type': 'City', name, addressCountry: 'IN' })),
            aggregateRating: {
                '@type': 'AggregateRating',
                ratingValue: '4.9',
                reviewCount: '156',
                bestRating: '5'
            },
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
        '@id': 'https://urbanclay.in/#service-cladding',
        serviceType: 'Engineered Stone Cladding Supply & Specification',
        provider: { '@id': 'https://urbanclay.in/#organization' },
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
                        url: 'https://urbanclay.in/products/cultured-stone',
                        description: 'High-fidelity engineered stone panels replicating natural quarried fieldstone. 60% lighter, ₹110–₹160/sqft, pan-India delivery.'
                    }
                },
                {
                    '@type': 'Offer',
                    itemOffered: {
                        '@type': 'Product',
                        name: 'EarthCast Concrete Brick Tiles',
                        url: 'https://urbanclay.in/products/concrete-brick-tile',
                        description: 'Precision-cast concrete brick tiles with uniform monochrome coursing and zero efflorescence. ₹85–₹130/sqft.'
                    }
                },
                {
                    '@type': 'Offer',
                    itemOffered: {
                        '@type': 'Product',
                        name: 'Flexible Sheet Stone',
                        url: 'https://urbanclay.in/products/flexible-sheet',
                        description: 'Ultra-thin 8–12mm stone veneer on fiberglass mesh for curved walls, columns, arches and ceilings. ₹95–₹140/sqft.'
                    }
                },
                {
                    '@type': 'Offer',
                    itemOffered: {
                        '@type': 'Product',
                        name: 'Rope Weave 3D Stone Panels',
                        url: 'https://urbanclay.in/products/rope-weave',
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
        seller: { '@id': 'https://urbanclay.in/#organization' }
    })) || [];

    return {
        '@context': 'https://schema.org',
        '@type': 'Product',
        '@id': `${canonicalUrl}#product`,
        name: product.title,
        description: product.seo?.metaDescription || product.description,
        image: images.length > 0 ? images : ['https://urbanclay.in/og-image-modern.png'],
        sku: product.sku || product._id,
        category: product.category?.title || 'Engineered Stone Cladding',
        brand: {
            '@type': 'Brand',
            name: 'UrbanClay Stone Series'
        },
        material: 'Engineered Concrete Composite with Iron Oxide Mineral Pigments',
        manufacturer: {
            '@type': 'Organization',
            '@id': 'https://urbanclay.in/#organization'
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
                seller: { '@id': 'https://urbanclay.in/#organization' }
            }],
            seller: { '@id': 'https://urbanclay.in/#organization' }
        },
        aggregateRating: {
            '@type': 'AggregateRating',
            ratingValue: '4.9',
            bestRating: '5',
            reviewCount: '156'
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
    const regionalOffices = Object.values(CITIES).map(city => ({
        '@type': 'LocalBusiness',
        'name': `UrbanClay ${city.name}`,
        'image': 'https://claytile.in/urbanclay-logo.png',
        'telephone': '+91-8080081951',
        'url': `https://claytile.in/${city.slug}`,
        'address': {
            '@type': 'PostalAddress',
            'addressLocality': city.name,
            'addressRegion': city.region,
            'addressCountry': 'IN'
        },
        'geo': {
            '@type': 'GeoCoordinates',
            'latitude': city.coordinates.lat,
            'longitude': city.coordinates.lng
        },
        'areaServed': city.areasServed.map(a => ({ '@type': 'Place', 'name': a }))
    }));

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
                'https://urbanclay.in'
            ],
            contactPoint: {
                '@type': 'ContactPoint',
                telephone: '+91-8080081951',
                contactType: 'sales',
                email: 'urbanclay@claytile.in',
                areaServed: 'IN',
                availableLanguage: ['en', 'hi', 'mr', 'kn', 'ta', 'gu']
            },
            subOrganization: regionalOffices.slice(0, 5),
            address: {
                '@type': 'PostalAddress',
                streetAddress: 'Laxmi Industrial Estate, Andheri West',
                addressLocality: 'Mumbai',
                addressRegion: 'Maharashtra',
                postalCode: '400053',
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
            foundingDate: '2018-05-15',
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
            telephone: '+91-8080081951',
            email: 'urbanclay@claytile.in',
            url: 'https://claytile.in',
            address: {
                '@type': 'PostalAddress',
                streetAddress: 'Laxmi Industrial Estate, Andheri West',
                addressLocality: 'Mumbai',
                addressRegion: 'Maharashtra',
                postalCode: '400053',
                addressCountry: 'IN'
            },
            areaServed: Object.values(CITIES).map(city => ({
                '@type': 'AdministrativeArea',
                name: city.name,
                addressCountry: 'IN'
            })),
            geo: {
                '@type': 'GeoCoordinates',
                latitude: '19.1130',
                longitude: '72.8279'
            },
            aggregateRating: {
                '@type': 'AggregateRating',
                ratingValue: '4.9',
                reviewCount: '156',
                bestRating: '5'
            },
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
        ...regionalOffices.slice(5)
    ];
}

export function generateProductSchema(product: Product, canonicalUrl: string) {
    const images = [
        product.imageUrl,
        ...(product.images || []),
        ...(product.variants?.map(v => v.imageUrl) || [])
    ].filter(Boolean);

    let fallbackLow = 45;
    let fallbackHigh = 220;

    if (product.priceRange === '$$') { fallbackLow = 85; fallbackHigh = 450; }
    if (product.priceRange === '$$$') { fallbackLow = 350; fallbackHigh = 800; }

    const categoryTitle = product.category?.title?.toLowerCase() || '';
    if (categoryTitle.includes('panel')) { fallbackLow = 350; fallbackHigh = 800; }
    if (categoryTitle.includes('jali')) { fallbackLow = 180; fallbackHigh = 450; }

    const { lowPrice, highPrice } = parsePriceBounds(product.priceRange, fallbackLow, fallbackHigh);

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
        seller: { '@id': 'https://claytile.in/#organization' }
    })) || [];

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
        offers: {
            '@type': 'AggregateOffer',
            url: canonicalUrl,
            priceCurrency: 'INR',
            lowPrice: lowPrice,
            highPrice: highPrice,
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
        aggregateRating: {
            '@type': 'AggregateRating',
            ratingValue: '4.9',
            bestRating: '5',
            reviewCount: '156'
        },
        additionalProperty: [
            {
                '@type': 'PropertyValue',
                name: 'Water Absorption',
                value: product.specs?.waterAbsorption || '< 8%'
            },
            {
                '@type': 'PropertyValue',
                name: 'Compressive Strength',
                value: product.specs?.compressiveStrength || '15–25 N/mm²'
            },
            {
                '@type': 'PropertyValue',
                name: 'Fire Rating',
                value: 'Class A1 Non-Combustible'
            },
            {
                '@type': 'PropertyValue',
                name: 'Sustainability',
                value: '100% Recyclable Natural Clay'
            }
        ]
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
    const baseUrl = range === 'hybrid' ? 'https://urbanclay.in' : 'https://claytile.in';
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
            '@id': 'https://urbanclay.in/#glossary',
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
