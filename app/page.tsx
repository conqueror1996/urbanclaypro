import nextDynamic from 'next/dynamic';
import { Suspense } from 'react';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import ScrollReveal from '@/components/ScrollReveal';
import JsonLd from '@/components/JsonLd';
import SpeakableSchema from '@/components/SpeakableSchema';
import { getProducts, getProjects, getHomePageData } from '@/lib/products';
import { extractSearchTerm, generateDynamicTitle } from '@/lib/search-injection';
import { resolveRequestRange, getCanonicalUrl, MODERN_DOMAIN, CLASSIC_DOMAIN } from '@/lib/range-resolver';
import { generateDefinedTermSetSchema } from '@/lib/schema';
import { generateEnterpriseClayFacadeGraph, getRegionalEnterpriseKeywords, getRegionalGeoMeta } from '@/lib/enterprise-clay-seo';
import { Metadata } from 'next';

const SectionSkeleton = () => <div className="w-full py-20 animate-pulse bg-[var(--sand)]"><div className="max-w-6xl mx-auto px-4"><div className="h-8 bg-[var(--line)] rounded w-1/3 mb-6" /><div className="h-4 bg-[var(--line)] rounded w-2/3 mb-3" /><div className="h-4 bg-[var(--line)] rounded w-1/2" /></div></div>;

const SignatureCollection = nextDynamic(() => import('@/components/SignatureCollection'), { loading: SectionSkeleton });
const Architects = nextDynamic(() => import('@/components/Architects'), { loading: SectionSkeleton });
const Projects = nextDynamic(() => import('@/components/Projects'), { loading: SectionSkeleton });

const Footer = nextDynamic(() => import('@/components/Footer'));
const OurStoryTeaser = nextDynamic(() => import('@/components/OurStoryTeaser'), { loading: SectionSkeleton });
const FAQSchema = nextDynamic(() => import('@/components/FAQSchema'));
const HomeSEOContent = nextDynamic(() => import('@/components/HomeSEOContent'));

// New UX Strategy Components
const TrustBar = nextDynamic(() => import('@/components/TrustBar'));
const TechnicalEdge = nextDynamic(() => import('@/components/TechnicalEdge'), { loading: SectionSkeleton });

const TechnicalFAQ = nextDynamic(() => import('@/components/TechnicalFAQ'));
const HybridLab = nextDynamic(() => import('@/components/HybridLab'), { loading: SectionSkeleton });
const InspirationWall = nextDynamic(() => import('@/components/InspirationWall'), { loading: SectionSkeleton });



export const revalidate = 60;

import { SEO_KEYWORDS } from "@/lib/constants";

type Props = {
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
    const resolvedParams = await searchParams;
    const term = extractSearchTerm(resolvedParams);
    const range = await resolveRequestRange(resolvedParams?.range);
    const canonicalHome = getCanonicalUrl('/', range);

    if (term) {
        return {
            title: generateDynamicTitle(range === 'hybrid' ? 'Concrete Stone Panels' : 'Terracotta Tiles', term),
            description: range === 'hybrid'
                ? "High-performance engineered concrete stone panels for modern architectural cladding. Factory-cast for precision, UV colour permanence, and 60% weight savings."
                : "High-performance large format terracotta panels and clay brick tiles for architectural rainscreen cladding. Engineered for thermal insulation and Indian monsoon resilience.",
            openGraph: {
                title: `Premium ${term} - UrbanClay India`,
                description: `India's trusted source for ${term}. Serving architects and builders pan-India with free sample delivery.`,
                url: canonicalHome,
                images: [{ url: range === 'hybrid' ? `${MODERN_DOMAIN}/og-image-modern.png` : `${CLASSIC_DOMAIN}/og-image.png`, width: 1200, height: 630 }],
            },
            alternates: {
                canonical: canonicalHome,
            }
        };
    }

    if (range === 'hybrid') {
        return {
            title: "UrbanClay® Stone Series | Engineered Stone Cladding for Architects & Developers — India",
            description: "Architect-specified engineered stone cladding from ₹85/sqft. Cultured Stone, EarthCast Brick, Flexible Sheet Stone — factory-direct for IT parks, hotels, villas & commercial facades. Free architect sample kit. Pan-India delivery.",
            keywords: [
                'engineered concrete stone india',
                'cultured stone panels india',
                'modern cladding systems',
                'concrete stone facade',
                'architectural stone veneer',
                'urbanclay modern look',
                'earthcast brick tiles',
                'flexible stone veneer',
                'modern facade materials india',
                'concrete wall cladding india',
                'stone look wall panels',
                'artificial stone tiles india',
                'manufactured stone veneer india',
                'artificial stone cladding price india',
                'veneer stone panels india',
                'stone cladding manufacturer mumbai',
                'cultured stone manufacturer india',
                'flexible cladding india',
                'best stone cladding brand india',
                'architect specification stone cladding',
                'developer facade materials india',
                'commercial building cladding india',
                'high rise facade cladding india',
                'IT park exterior cladding',
                'hotel lobby stone wall',
                'corporate office feature wall',
                'township facade materials',
                'residential villa cladding india',
            ],
            openGraph: {
                title: "UrbanClay® Stone Series | Engineered Stone for Architects & Developers",
                description: "Architect-specified stone cladding from ₹85/sqft. Cultured Stone, EarthCast, Flexible Sheet — for IT parks, hotels, villas & commercial projects. Pan-India delivery.",
                url: MODERN_DOMAIN,
                siteName: 'UrbanClay Stone Series',
                locale: 'en_IN',
                type: 'website',
                images: [{ url: `${MODERN_DOMAIN}/og-image-modern.png`, width: 1200, height: 630, alt: 'UrbanClay Stone Series — Engineered Stone Cladding India' }]
            },
            twitter: {
                card: 'summary_large_image',
                title: 'UrbanClay® Stone Series | Engineered Stone India',
                description: 'Cultured Stone, EarthCast, Flexible Sheet — modern architectural cladding systems. Pan-India delivery.',
                images: [`${MODERN_DOMAIN}/og-image-modern.png`]
            },
            alternates: {
                canonical: MODERN_DOMAIN,
            }
        };
    }

    return {
        title: "UrbanClay® | India's #1 Terracotta Facade & Flexible Brick Cladding Systems",
        description: "India's premier supplier of high-precision clay facade panels. Specializing in flexible brick tiles, brick claddings, terracotta wall tile, and wirecut perforated bricks for architectural mastery. Engineered for zero-failure performance pan-India.",
        keywords: [...SEO_KEYWORDS, ...getRegionalEnterpriseKeywords('national')],
        other: getRegionalGeoMeta('national'),
        openGraph: {
            title: "UrbanClay® | India's #1 Terracotta Facade & Flexible Brick Cladding Systems",
            description: "Built for the elements. Our engineered terracotta systems ensure thermal comfort and structural longevity across India.",
            url: CLASSIC_DOMAIN,
            siteName: 'UrbanClay',
            locale: 'en_IN',
            type: 'website',
            images: [{ url: `${CLASSIC_DOMAIN}/og-image.png`, width: 1200, height: 630, alt: 'UrbanClay — Architectural Clay Facade Systems India' }],
        },
        alternates: {
            canonical: CLASSIC_DOMAIN,
        }
    };
}

export default async function Home({ searchParams }: Props) {
    const resolvedParams = await searchParams;
    const injectedKeyword = extractSearchTerm(resolvedParams);
    const range = await resolveRequestRange(resolvedParams?.range);

    // Run all 3 Sanity fetches in PARALLEL — 3x faster than sequential awaits
    const [products, allProjects, homePageData] = await Promise.all([
        getProducts(range),
        getProjects(range),
        getHomePageData(range),
    ]);

    // Deduplicate projects to prevent showing the same project multiple times on the homepage
    const uniqueProjectsMap = new Map();
    for (const p of allProjects) {
        if (uniqueProjectsMap.has(p.slug)) {
            const existing = uniqueProjectsMap.get(p.slug);
            if (!existing.imageUrl && p.imageUrl) {
                uniqueProjectsMap.set(p.slug, p);
            }
        } else {
            uniqueProjectsMap.set(p.slug, p);
        }
    }
    const deduplicatedProjects = Array.from(uniqueProjectsMap.values());
    const recentProjects = deduplicatedProjects.slice(0, 3);

    const jsonLd = {
        '@context': 'https://schema.org',
        '@graph': [
            {
                '@type': 'WebSite',
                '@id': 'https://claytile.in/#website',
                name: 'UrbanClay',
                url: 'https://claytile.in',
                potentialAction: {
                    '@type': 'SearchAction',
                    target: 'https://claytile.in/products?search={search_term_string}',
                    'query-input': 'required name=search_term_string'
                }
            },
            {
                '@type': 'LocalBusiness',
                '@id': 'https://claytile.in/#place',
                name: 'UrbanClay',
                legalName: 'UrbanClay',
                url: 'https://claytile.in',
                logo: 'https://claytile.in/urbanclay-logo.png',
                image: 'https://claytile.in/urbanclay-logo.png',
                description: 'Leading manufacturer of premium clay brick tile, flexible brick tile, terracotta jali, and architectural brick claddings across India. Specializing in wirecut bricks, perforated bricks, and clay facade panels for high-performance building elevations. Nationwide delivery for terracotta wall tile, clay flooring tile, and dry brick tile systems.',

                // Contact Information
                telephone: '+91-8080081951',
                email: 'urbanclay@claytile.in',

                // Address
                address: {
                    '@type': 'PostalAddress',
                    addressLocality: 'Mumbai',
                    addressRegion: 'Maharashtra',
                    addressCountry: 'IN',
                },

                // Service Areas - Major Indian Cities
                areaServed: [
                    { '@type': 'City', name: 'Mumbai', addressCountry: 'IN' },
                    { '@type': 'City', name: 'Delhi', addressCountry: 'IN' },
                    { '@type': 'City', name: 'Bangalore', addressCountry: 'IN' },
                    { '@type': 'City', name: 'Pune', addressCountry: 'IN' },
                    { '@type': 'City', name: 'Hyderabad', addressCountry: 'IN' },
                    { '@type': 'City', name: 'Chennai', addressCountry: 'IN' },
                    { '@type': 'City', name: 'Kolkata', addressCountry: 'IN' },
                    { '@type': 'City', name: 'Ahmedabad', addressCountry: 'IN' },
                    { '@type': 'City', name: 'Gurgaon', addressCountry: 'IN' },
                    { '@type': 'City', name: 'Noida', addressCountry: 'IN' },
                    { '@type': 'Country', name: 'India' },
                ],

                // Products/Services Offered
                hasOfferCatalog: {
                    '@type': 'OfferCatalog',
                    name: 'Terracotta & Clay Products',
                    itemListElement: [
                        {
                            '@type': 'Offer',
                            itemOffered: {
                                '@type': 'Product',
                                name: 'Flexible Brick Tiles',
                                description: 'Ultra-lightweight, bendable flexible brick wall tiles for interior and exterior facades',
                                image: 'https://claytile.in/images/premium-terracotta-facade.webp',
                                brand: {
                                    '@type': 'Brand',
                                    name: 'UrbanClay'
                                },
                                offers: {
                                    '@type': 'Offer',
                                    priceCurrency: 'INR',
                                    price: '45',
                                    availability: 'https://schema.org/InStock',
                                    url: 'https://claytile.in/products'
                                }
                            },
                        },
                        {
                            '@type': 'Offer',
                            itemOffered: {
                                '@type': 'Product',
                                name: 'Terracotta Panels',
                                description: 'Large format, highly durable terracotta facade panels for rainscreen cladding',
                                image: 'https://claytile.in/images/breeze-block-interior.webp',
                                brand: {
                                    '@type': 'Brand',
                                    name: 'UrbanClay'
                                },
                                offers: {
                                    '@type': 'Offer',
                                    priceCurrency: 'INR',
                                    price: '120',
                                    availability: 'https://schema.org/InStock',
                                    url: 'https://claytile.in/products'
                                }
                            },
                        },
                        {
                            '@type': 'Offer',
                            itemOffered: {
                                '@type': 'Product',
                                name: 'Handmade Brick Tiles',
                                description: "Architectural grade handmade brick tiles for heritage restoration and bespoke luxury projects. Precision-fired natural Indian clay for industrial durability with artisanal aesthetics.",
                                image: 'https://claytile.in/images/breeze-block-interior.webp',
                                brand: {
                                    '@type': 'Brand',
                                    name: 'UrbanClay'
                                },
                                offers: {
                                    '@type': 'Offer',
                                    priceCurrency: 'INR',
                                    price: '120',
                                    availability: 'https://schema.org/InStock',
                                    url: 'https://claytile.in/products'
                                }
                            },
                        },
                        {
                            '@type': 'Offer',
                            itemOffered: {
                                '@type': 'Product',
                                name: 'Exposed Bricks',
                                description: 'Wirecut, pressed, and classic exposed clay bricks',
                                image: 'https://claytile.in/images/commercial-facade-cladding.webp',
                                brand: {
                                    '@type': 'Brand',
                                    name: 'UrbanClay'
                                },
                                offers: {
                                    '@type': 'Offer',
                                    priceCurrency: 'INR',
                                    price: '85',
                                    availability: 'https://schema.org/InStock',
                                    url: 'https://claytile.in/products'
                                }
                            },
                        },
                    ],
                },

                // Social Media & Knowledge Graph
                sameAs: [
                    'https://www.linkedin.com/company/urbanclay',
                    'https://www.instagram.com/urbanclay.in', // Corrected handle
                    'https://www.facebook.com/urbanclay.in', // Corrected handle
                    'https://www.youtube.com/@urbanclay', // Added YouTube for Video SEO
                    'https://in.pinterest.com/urbanclay_in', // Added Pinterest for Visual Search
                ],

                // Price Range
                priceRange: '₹₹',

                // Opening Hours
                openingHoursSpecification: [
                    {
                        '@type': 'OpeningHoursSpecification',
                        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
                        opens: '09:00',
                        closes: '19:00',
                    }
                ],

                // Aggregate Rating (SEO Rich Snippet)
                aggregateRating: {
                    '@type': 'AggregateRating',
                    ratingValue: '4.9',
                    reviewCount: '156',
                    bestRating: '5',
                    worstRating: '1'
                },

                // Geo Coordinates (Mumbai HQ)
                geo: {
                    '@type': 'GeoCoordinates',
                    latitude: '19.1130',
                    longitude: '72.8279'
                },

                // Detailed Contact Point
                contactPoint: {
                    '@type': 'ContactPoint',
                    telephone: '+91-8080081951',
                    contactType: 'sales',
                    areaServed: 'IN',
                    availableLanguage: ['en', 'hi']
                },
            }
        ]
    };

    // ── GEO: Organization schema for urbanclay.in (Modern Look entity) ──
    const hybridOrgSchema = range === 'hybrid' ? {
        '@context': 'https://schema.org',
        '@type': 'Organization',
        '@id': 'https://urbanclay.in/#organization',
        name: 'UrbanClay Stone Series',
        alternateName: ['UrbanClay', 'Urban Clay Modern', 'UrbanClay Engineered Stone'],
        url: 'https://urbanclay.in',
        logo: 'https://urbanclay.in/urbanclay-hybrid-logo.png',
        description: 'UrbanClay Stone Series manufactures engineered concrete stone cladding panels — cultured stone, EarthCast brick tiles, flexible stone sheets and Rope Weave panels — for contemporary architecture across India. Products are factory-cast in Mumbai and shipped pan-India.',
        telephone: '+91-8080081951',
        email: 'info@urbanclay.in',
        address: {
            '@type': 'PostalAddress',
            streetAddress: 'Laxmi Industrial Estate, Andheri West',
            addressLocality: 'Mumbai',
            addressRegion: 'Maharashtra',
            postalCode: '400053',
            addressCountry: 'IN',
        },
        areaServed: { '@type': 'Country', name: 'India' },
        foundingLocation: { '@type': 'City', name: 'Mumbai' },
        knowsAbout: [
            'Cultured Stone Cladding', 'Engineered Stone Panels', 'Manufactured Stone India',
            'Concrete Stone Cladding', 'EarthCast Brick Tile', 'Flexible Stone Sheet',
            'Modern Facade Cladding', 'Architectural Stone Panels', 'Stone Veneer India',
        ],
        sameAs: [
            'https://claytile.in',
            'https://www.instagram.com/urbanclay.in',
            'https://www.linkedin.com/company/urbanclay',
        ],
        hasOfferCatalog: {
            '@type': 'OfferCatalog',
            name: 'Engineered Stone Cladding Products',
            itemListElement: [
                { '@type': 'Offer', itemOffered: { '@type': 'Product', name: 'Cultured Stone Cladding', description: 'Factory-cast concrete fieldstone replica, 25–35mm, mortar bed system. From ₹110/sqft.' } },
                { '@type': 'Offer', itemOffered: { '@type': 'Product', name: 'EarthCast Brick Tile', description: 'Precision concrete brick tile, industrial-modern aesthetic, zero efflorescence. From ₹85/sqft.' } },
                { '@type': 'Offer', itemOffered: { '@type': 'Product', name: 'Flexible Stone Sheet', description: 'Ultra-thin 8–12mm mesh-backed stone sheet for curves and columns. From ₹95/sqft.' } },
                { '@type': 'Offer', itemOffered: { '@type': 'Product', name: 'Rope Weave Panel', description: 'Textural woven-pattern luxury concrete panel. From ₹140/sqft.' } },
            ],
        },
    } : null;

    const tableSchema = range === 'hybrid'
        ? {
            '@context': 'https://schema.org',
            '@type': 'Table',
            about: 'Engineered stone vs Natural Stone vs ACP wall cladding cost comparison in India',
            name: 'Engineered Stone Cladding Price Comparison India (10-Year Cost)',
            description: 'Comparing UrbanClay Cultured Stone (₹110–₹160/sqft, ₹13,000 over 10 years, zero sealing), EarthCast Concrete Brick (₹85–₹130/sqft), Flexible Stone Sheet (₹95–₹140/sqft), ACP Panels (₹25,000), and Natural Quarried Stone (₹45,000+ over 10 years) for 100 sqft walls in India.',
        }
        : {
            '@context': 'https://schema.org',
            '@type': 'Table',
            about: 'Wall cladding cost comparison in India — 10-year total cost including maintenance',
            name: 'Wall Cladding Price Comparison India (10-Year Cost)',
            description: 'Comparing exterior paint, clay brick cladding, cement texture, and natural stone by initial price per sqft, maintenance cost, and 10-year total cost for 100 sqft wall in India. Clay brick cladding (₹45–95/sqft) costs ₹7,000 over 10 years with zero maintenance — cheaper than paint (₹7,500 with repainting) and far cheaper than natural stone (₹45,000).',
        };

    const glossarySchema = generateDefinedTermSetSchema(range);

    return (
        <div className="min-h-screen bg-[var(--sand)] text-[var(--ink)]">
            {range === 'clay' && <JsonLd data={[jsonLd, generateEnterpriseClayFacadeGraph('national')]} />}
            {hybridOrgSchema && <JsonLd data={hybridOrgSchema} />}
            <JsonLd data={[glossarySchema, tableSchema]} />
            <FAQSchema range={range} />
            <SpeakableSchema
                url={range === 'hybrid' ? MODERN_DOMAIN : CLASSIC_DOMAIN}
                cssSelectors={['h1', '.hero-description', '.speakable-answer', '.faq-answer']}
            />
            <Header range={range} />

            <main>
                {/* 1. HERO */}
                <Hero data={homePageData} injectedKeyword={injectedKeyword} range={range} />

                {/* 2. TRUST + COMPARISON */}
                <TrustBar firms={homePageData?.trustedFirms} range={range} />

                {/* 3. PRODUCTS */}
                <ScrollReveal>
                    <SignatureCollection products={products} range={range} />
                </ScrollReveal>

                {/* 3.5 HYBRID INNOVATION LAB — Modern Look only */}
                {range === 'hybrid' && (
                    <ScrollReveal>
                        <HybridLab />
                    </ScrollReveal>
                )}

                {/* 3.75 INSPIRATION WALL — Design Ideas Gallery */}
                <ScrollReveal>
                    <InspirationWall range={range} items={homePageData?.designIdeas} />
                </ScrollReveal>

                {/* 4. PROJECTS — visual proof */}
                <ScrollReveal>
                    <Projects projects={recentProjects} range={range} />
                </ScrollReveal>

                {/* 5. GEO ANSWER BLOCK, SPEC COMPARISON & VISIBLE FAQs */}
                <ScrollReveal>
                    <HomeSEOContent range={range} />
                </ScrollReveal>
            </main>

            {/* FOOTER & LOGISTICS BADGE */}
            <ScrollReveal>
                <Footer range={range} />
            </ScrollReveal>
        </div>
    );
}
