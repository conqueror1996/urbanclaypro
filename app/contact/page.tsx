import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import QuoteForm from '@/components/QuoteForm';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { Metadata } from 'next';
import JsonLd from '@/components/JsonLd';
import SpeakableSchema from '@/components/SpeakableSchema';
import { resolveRequestRange, MODERN_DOMAIN, CLASSIC_DOMAIN, getCanonicalUrl } from '@/lib/range-resolver';

interface ContactPageProps {
    searchParams: Promise<{ range?: string }>;
}

export async function generateMetadata({ searchParams }: ContactPageProps): Promise<Metadata> {
    const { range: rawRange } = await searchParams;
    const range = await resolveRequestRange(rawRange);
    if (range === 'hybrid') {
        const canonical = getCanonicalUrl('/contact', 'hybrid');
        return {
            title: 'Contact Us | UrbanClay Stone Series',
            description: 'Get in touch for engineered concrete stone panel inquiries, Cultured Stone pricing & free architect sample kits. UrbanClay Stone Series — pan-India delivery. Phone: +91 80800 81951.',
            keywords: ['contact urbanclay modern look', 'cultured stone panels inquiry', 'engineered facade india', 'modern cladding sample kit'],
            openGraph: {
                title: 'Contact UrbanClay Stone Series',
                description: 'Engineered concrete stone panel inquiries, free sample kits & architect consultations.',
                url: canonical,
                siteName: 'UrbanClay Stone Series',
                locale: 'en_IN',
                type: 'website',
                images: [{ url: `${MODERN_DOMAIN}/og-image-modern.png`, width: 1200, height: 630, alt: 'Contact UrbanClay Stone Series' }]
            },
            alternates: { canonical },
        };
    }
    const canonical = getCanonicalUrl('/contact', 'clay');
    return {
        title: 'Contact Us | UrbanClay Experience Center',
        description: 'Visit our Mumbai studio or contact us for pan-India delivery of terracotta tiles, flexible brick tiles, and facade panels. Phone: +91 80800 81951.',
        keywords: [
            'contact urbanclay',
            'terracotta tiles mumbai',
            'clay tile showroom',
            'buy terracotta tiles',
            'urbanclay address',
            'facade suppliers india'
        ],
        openGraph: {
            title: 'Contact UrbanClay | Experience Center & Studio',
            description: 'Visit our studio in Mumbai or get in touch for terracotta & exposed brick projects nationwide.',
            url: canonical,
            siteName: 'UrbanClay',
            locale: 'en_IN',
            type: 'website',
            images: [{ url: `${CLASSIC_DOMAIN}/og-image.png`, width: 1200, height: 630, alt: 'UrbanClay Studio Mumbai' }]
        },
        alternates: { canonical },
    };
}

export default async function ContactPage({ searchParams }: ContactPageProps) {
    const { range: rawRange } = await searchParams;
    const range = await resolveRequestRange(rawRange);
    const isHybrid = range === 'hybrid';

    const baseUrl = isHybrid ? MODERN_DOMAIN : CLASSIC_DOMAIN;
    const canonicalUrl = getCanonicalUrl('/contact', range);
    const contactEmail = isHybrid ? 'info@urbanclay.in' : 'urbanclay@claytile.in';

    const contactPageSchema = {
        '@context': 'https://schema.org',
        '@type': 'ContactPage',
        '@id': `${canonicalUrl}#contact`,
        name: isHybrid ? 'Contact UrbanClay Stone Series' : 'Contact UrbanClay',
        url: canonicalUrl,
        description: isHybrid
            ? 'Get in touch for engineered concrete stone panel inquiries. UrbanClay Stone Series — pan-India delivery.'
            : 'Visit our Mumbai studio or contact us for pan-India delivery of terracotta tiles and facades.',
        mainEntity: {
            '@type': 'LocalBusiness',
            '@id': `${baseUrl}/#localbusiness`,
            name: isHybrid ? 'UrbanClay Stone Series' : 'UrbanClay Experience Center',
            image: isHybrid ? `${MODERN_DOMAIN}/og-image-modern.png` : `${CLASSIC_DOMAIN}/og-image.png`,
            telephone: ['+91-8080081951', '+91-8881199978'],
            email: contactEmail,
            url: baseUrl,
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
            openingHoursSpecification: [
                {
                    '@type': 'OpeningHoursSpecification',
                    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
                    opens: '10:00',
                    closes: '19:00'
                }
            ],
            priceRange: isHybrid ? '₹₹₹' : '₹₹',
            areaServed: { '@type': 'Country', name: 'India' },
            sameAs: [
                'https://www.instagram.com/urbanclay.in',
                'https://www.linkedin.com/company/urbanclay',
            ]
        }
    };

    return (
        <div className="min-h-screen bg-[#FAF9F6] selection:bg-[var(--terracotta)] selection:text-white">
            <JsonLd data={contactPageSchema} />
            <SpeakableSchema url={canonicalUrl} cssSelectors={['h1', 'p']} />
            <Header hideAnnouncement={true} range={range} />

            <main>
                <section className="relative pt-32 pb-40 md:pt-48 md:pb-48 px-6 overflow-hidden" style={{ backgroundColor: isHybrid ? '#1C1F24' : '#1a1512' }}>
                    <div className="absolute inset-0 opacity-30 mix-blend-overlay bg-[url('/images/clay-texture.webp')] bg-cover bg-center"></div>
                    <div className="absolute inset-0 opacity-80" style={{ background: isHybrid ? 'linear-gradient(to bottom, #1C1F24, transparent, #1C1F24)' : 'linear-gradient(to bottom, #1a1512, transparent, #1a1512)' }}></div>
                    <div className="absolute right-0 top-0 w-[800px] h-[800px] rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2" style={{ backgroundColor: isHybrid ? 'rgba(74,107,130,0.20)' : 'rgba(var(--terracotta-rgb),0.20)' }}></div>

                    <div className="max-w-7xl mx-auto relative z-10 text-center">
                        <span className="inline-block py-1.5 px-4 rounded-full border border-white/10 bg-white/5 backdrop-blur-md text-[10px] md:text-xs font-bold tracking-[0.2em] uppercase mb-8" style={{ color: isHybrid ? '#6B8FA3' : 'var(--terracotta)' }}>
                            {isHybrid ? 'Stone Series Inquiry' : 'Get in Touch'}
                        </span>
                        <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl text-[#F5F0EB] mb-8 tracking-tight drop-shadow-lg">
                            {isHybrid ? (
                                <>Contact Our <i style={{ color: '#6B8FA3' }}>Team</i></>
                            ) : (
                                <>Contact Our <i className="text-[var(--terracotta)]">Studio</i></>
                            )}
                        </h1>
                        <p className="text-[#C8C3BC] max-w-2xl mx-auto text-lg md:text-xl leading-relaxed font-light drop-shadow-sm">
                            {isHybrid
                                ? 'We deliver engineered concrete stone panels pan-India. Whether you are an architect specifying a modern facade or a developer pricing bulk stone cladding, we are ready.'
                                : 'We ship nationwide. Whether you are an architect working on a large terracotta facade or a homeowner looking for statement brick tiles, we are here to help.'
                            }
                        </p>
                    </div>
                </section>

                <section className="max-w-7xl mx-auto px-6 relative z-20 -mt-24 md:-mt-32 mb-24">
                    <div className="grid lg:grid-cols-5 bg-white rounded-[2rem] shadow-2xl overflow-hidden border border-black/5">
                        <div className="lg:col-span-2 p-10 md:p-16 bg-[#FAF9F6] flex flex-col justify-between relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-64 h-64 bg-[var(--terracotta)]/5 rounded-full blur-[60px] -translate-y-1/2 translate-x-1/3"></div>

                            <div className="relative z-10">
                                <h2 className="font-serif text-3xl text-[var(--ink)] mb-10">Mumbai HQ</h2>

                                <div className="space-y-10">
                                    <div className="flex gap-5 group">
                                        <div className="w-12 h-12 rounded-full bg-white border border-black/5 shadow-sm flex items-center justify-center flex-shrink-0 group-hover:bg-[var(--terracotta)] transition-colors duration-500">
                                            <MapPin className="w-5 h-5 text-[var(--ink)] group-hover:text-white transition-colors duration-500" />
                                        </div>
                                        <div>
                                            <p className="text-[#9C8C74] text-[10px] font-bold uppercase tracking-[0.2em] mb-2">Experience Center</p>
                                            <p className="text-[var(--ink)]/80 text-sm md:text-base leading-relaxed">
                                                UrbanClay Studio<br />
                                                Laxmi Industrial Estate, Andheri West<br />
                                                Mumbai, Maharashtra 400053<br />
                                                India
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex gap-5 group">
                                        <div className="w-12 h-12 rounded-full bg-white border border-black/5 shadow-sm flex items-center justify-center flex-shrink-0 group-hover:bg-[var(--terracotta)] transition-colors duration-500">
                                            <Phone className="w-5 h-5 text-[var(--ink)] group-hover:text-white transition-colors duration-500" />
                                        </div>
                                        <div>
                                            <p className="text-[#9C8C74] text-[10px] font-bold uppercase tracking-[0.2em] mb-2">Phone / WhatsApp</p>
                                            <a href="tel:+918080081951" className="text-lg md:text-xl text-[var(--ink)] font-serif hover:text-[var(--terracotta)] transition-colors block">
                                                +91 80800 81951
                                            </a>
                                            <a href="tel:+918881199978" className="text-lg md:text-xl text-[var(--ink)] font-serif hover:text-[var(--terracotta)] transition-colors block mt-1">
                                                +91 88811 99978
                                            </a>
                                        </div>
                                    </div>

                                    <div className="flex gap-5 group">
                                        <div className="w-12 h-12 rounded-full bg-white border border-black/5 shadow-sm flex items-center justify-center flex-shrink-0 group-hover:bg-[var(--terracotta)] transition-colors duration-500">
                                            <Mail className="w-5 h-5 text-[var(--ink)] group-hover:text-white transition-colors duration-500" />
                                        </div>
                                        <div>
                                            <p className="text-[#9C8C74] text-[10px] font-bold uppercase tracking-[0.2em] mb-2">Email</p>
                                            <a href={`mailto:${contactEmail}`} className="text-base text-[var(--ink)]/80 hover:text-[var(--terracotta)] transition-colors block">
                                                {contactEmail}
                                            </a>
                                        </div>
                                    </div>

                                    <div className="flex gap-5 group">
                                        <div className="w-12 h-12 rounded-full bg-white border border-black/5 shadow-sm flex items-center justify-center flex-shrink-0 group-hover:bg-[var(--terracotta)] transition-colors duration-500">
                                            <Clock className="w-5 h-5 text-[var(--ink)] group-hover:text-white transition-colors duration-500" />
                                        </div>
                                        <div className="w-full">
                                            <p className="text-[#9C8C74] text-[10px] font-bold uppercase tracking-[0.2em] mb-2">Opening Hours</p>
                                            <div className="space-y-2 text-sm text-[var(--ink)]/80 w-full">
                                                <div className="flex justify-between border-b border-black/5 pb-2">
                                                    <span>Mon - Sat</span>
                                                    <span>10:00 AM - 7:00 PM</span>
                                                </div>
                                                <div className="flex justify-between pt-1 text-[var(--ink)]/50">
                                                    <span>Sunday</span>
                                                    <span>Closed</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="lg:col-span-3 relative min-h-[400px] lg:min-h-full w-full bg-[#EBE5E0]">
                            <iframe
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3769.877026779347!2d72.8279453752066!3d19.11299998209935!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c9e5ce3a6773%3A0x4e61626b1424269e!2sLaxmi%20Industrial%20Estate!5e0!3m2!1sen!2sin!4v1703062363784!5m2!1sen!2sin"
                                width="100%"
                                height="100%"
                                style={{ border: 0, filter: 'grayscale(100%) contrast(1.1) opacity(0.9)' }}
                                allowFullScreen
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                                className="absolute inset-0 w-full h-full"
                                title="UrbanClay Experience Center Mumbai Map"
                            />
                            <div className="absolute inset-0 pointer-events-none border-l border-black/5 shadow-[inset_10px_0_20px_-10px_rgba(0,0,0,0.1)]"></div>
                        </div>
                    </div>
                </section>

                <section id="partner" className="py-24 max-w-6xl mx-auto px-6">
                    <div className="text-center mb-12">
                        <h2 className="text-4xl font-serif text-[#2A1E16] mb-4">
                            {isHybrid ? 'Stone Series Inquiry' : 'Project Inquiry'}
                        </h2>
                        <p className="text-gray-500">
                            {isHybrid
                                ? 'Share your project requirements for engineered concrete stone panels.'
                                : 'Submit your BOQ or requirements for clay cladding.'
                            }
                        </p>
                    </div>
                    <QuoteForm isEmbedded={true} />
                </section>
            </main>
            <Footer range={range} />
        </div>
    );
}
