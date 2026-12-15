'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

import { useMaterialRange } from '@/context/MaterialRangeContext';

export default function Footer({ range: propRange }: { range?: 'clay' | 'hybrid' } = {}) {
    const { range: contextRange } = useMaterialRange();
    const range = propRange || contextRange || 'clay';

    const handleQuoteClick = (e: React.MouseEvent) => {
        const element = document.getElementById('specify');
        if (element) {
            e.preventDefault();
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <footer id="contact" className="bg-[var(--background)] text-[var(--foreground)] border-t border-[var(--line)]">
            <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 md:py-24">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
                    {/* Column 1: Brand & Contact */}
                    <div className="space-y-8">
                        <Link href="/" className="block" aria-label="UrbanClay Home">
                            <Image
                                src={range === 'hybrid' ? "/urbanclay-hybrid-logo.png" : "/urbanclay-logo.png"}
                                alt="UrbanClay"
                                width={140}
                                height={44}
                                loading="eager"
                                style={{ width: 'auto' }}
                                className={`h-8 md:h-10 w-auto opacity-90 ${range === 'hybrid' ? 'mix-blend-multiply contrast-[1.1] brightness-[1.1]' : ''}`}
                            />
                        </Link>

                        <p className="text-[var(--foreground)]/80 text-sm leading-relaxed max-w-xs font-light">
                            {range === 'hybrid' 
                                ? "India's premier manufacturer of engineered concrete stone cladding and modern architectural panels."
                                : "India's premier manufacturer of high-precision clay facades and handcrafted architectural ceramics."}
                        </p>

                        <div className="space-y-4">
                            <p className="text-[10px] uppercase tracking-widest text-[var(--foreground)]/50 font-bold">Connect with us</p>
                            <div className="flex items-center gap-3">
                                <SocialLink href="https://www.instagram.com/urbanclay.in/" label="Instagram" icon="instagram" />
                                <SocialLink href="https://linkedin.com/company/urbanclay" label="LinkedIn" icon="linkedin" />
                                <SocialLink href="https://x.com/urbanclayindia" label="X (Twitter)" icon="twitter" />
                                <SocialLink href="https://in.pinterest.com/urbanclayindia/" label="Pinterest" icon="pinterest" />
                            </div>
                        </div>
                    </div>

                    {/* Column 2: Collections — Range Aware */}
                    <FooterSection title="Collections">
                        {range === 'hybrid' ? (
                            <ul className="space-y-3 text-[13px] md:text-sm text-[var(--foreground)]/70">
                                <li>
                                    <FooterLink href="/products/cultured-stone?range=hybrid">Cultured Stone</FooterLink>
                                </li>
                                <li>
                                    <FooterLink href="/products/concrete-brick-tile?range=hybrid">EarthCast Brick Tile</FooterLink>
                                </li>
                                <li>
                                    <FooterLink href="/products/flexible-sheet?range=hybrid">Flexible Sheet Stone</FooterLink>
                                </li>
                                <li>
                                    <FooterLink href="/products/rope-weave?range=hybrid">Rope Weave Cladding</FooterLink>
                                </li>
                                <li><FooterLink href="/products?range=hybrid">View All Catalog</FooterLink></li>
                            </ul>
                        ) : (
                            <ul className="space-y-3 text-[13px] md:text-sm text-[var(--foreground)]/70">
                                <li className="flex items-center gap-2">
                                    <FooterLink href="/flexible-brick-tiles">Flexible Brick Tiles</FooterLink>
                                    <Link href="/wiki/wirecut-vs-handmade" className="text-[9px] text-[var(--terracotta)]/50 border border-[var(--terracotta)]/30 px-1 rounded hover:bg-[var(--terracotta)]/10 transition-colors">WIKI</Link>
                                </li>
                                <li className="flex items-center gap-2">
                                    <FooterLink href="/terracotta-panels">Facade Systems</FooterLink>
                                    <Link href="/terracotta-panels" className="text-[9px] text-[var(--terracotta)]/50 border border-[var(--terracotta)]/30 px-1 rounded hover:bg-[var(--terracotta)]/10 transition-colors">WIKI</Link>
                                </li>
                                <li className="flex items-center gap-2">
                                    <FooterLink href="/exposed-brick">Wirecut Bricks</FooterLink>
                                    <Link href="/wiki/wirecut-vs-handmade" className="text-[9px] text-[var(--terracotta)]/50 border border-[var(--terracotta)]/30 px-1 rounded hover:bg-[var(--terracotta)]/10 transition-colors">WIKI</Link>
                                </li>
                                <li><FooterLink href="/terracotta-jali">Terracotta Jaali</FooterLink></li>
                                <li><FooterLink href="/products">View All Catalog</FooterLink></li>
                            </ul>
                        )}
                    </FooterSection>

                    {/* Column 3: Expertise — Range Aware */}
                    <FooterSection title="Expertise">
                        <ul className="space-y-3 text-[13px] md:text-sm text-[var(--foreground)]/70">
                            <li><FooterLink href={range === 'hybrid' ? '/architects?range=hybrid' : '/architects'}>For Architects</FooterLink></li>
                            <li><FooterLink href={range === 'hybrid' ? '/projects?range=hybrid' : '/projects'}>Project Showcase</FooterLink></li>
                            {range === 'hybrid' ? (
                                <>
                                    <li><FooterLink href="/guide?range=hybrid">Stone Selection Guide</FooterLink></li>
                                    <li><FooterLink href="/comparison?range=hybrid">10-Year Cost Comparison</FooterLink></li>
                                    <li><FooterLink href="/contact?range=hybrid">Technical Support</FooterLink></li>
                                    <li><FooterLink href="/about?range=hybrid">About Stone Series</FooterLink></li>
                                </>
                            ) : (
                                <>
                                    <li><FooterLink href="/guide">Selection Guide</FooterLink></li>
                                    <li><FooterLink href="/comparison">Technical Comparison</FooterLink></li>
                                    <li><FooterLink href="/wiki/thermal-conductivity-clay-vs-concrete">Thermal Mass Guide</FooterLink></li>
                                    <li><FooterLink href="/wiki/efflorescence-guide">Maintenance Guide</FooterLink></li>
                                    <li><FooterLink href="/wiki">Technical Wiki</FooterLink></li>
                                </>
                            )}
                        </ul>
                    </FooterSection>

                    {/* Column 4: Company & Support */}
                    <FooterSection title="Company">
                        <ul className="space-y-3 text-[13px] md:text-sm text-[var(--foreground)]/70">
                            <li><FooterLink href="/our-story">Our Story</FooterLink></li>
                            <li><FooterLink href="/commercial">Commercial Sales</FooterLink></li>
                            <li><FooterLink href="/export">Export Division</FooterLink></li>
                            <li><FooterLink href="/#specify" onClick={handleQuoteClick}><span className="text-[var(--terracotta)] font-bold">Request a Quote</span></FooterLink></li>
                            <li className="pt-6 border-t border-[var(--line)] mt-6 space-y-3">
                                <p className="text-[9px] uppercase tracking-widest text-[var(--foreground)]/50 font-black">Sales & Logistics</p>
                                <a href="tel:+918080081951" className="block text-[var(--foreground)] text-sm hover:text-[var(--terracotta)] transition-colors font-medium">+91 80800 81951</a>
                                <a href="tel:+918881199978" className="block text-[var(--foreground)] text-sm hover:text-[var(--terracotta)] transition-colors font-medium">+91 88811 99978</a>
                                <a
                                    href={range === 'hybrid' ? 'mailto:info@urbanclay.in' : 'mailto:urbanclay@claytile.in'}
                                    className="block text-[var(--foreground)] text-xs hover:text-[var(--terracotta)] transition-colors font-light"
                                >
                                    {range === 'hybrid' ? 'info@urbanclay.in' : 'urbanclay@claytile.in'}
                                </a>
                            </li>
                        </ul>
                    </FooterSection>
                </div>

                {/* Presence: Horizontal SEO Cloud (Improved Mobile Flow) */}
                <div className="pt-8 md:pt-12 border-[var(--line)] md:border-t">
                    <FooterSection title="Regional Presence">
                        <div className="flex flex-col lg:flex-row lg:items-start gap-8 lg:gap-16">
                            <div className="shrink-0 hidden lg:block">
                                <p className="text-[10px] text-[var(--foreground)]/40 md:max-w-[120px] leading-relaxed uppercase tracking-widest">Architectural delivery hubs across India</p>
                            </div>
                            <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 mt-4 md:mt-0">
                                <div>
                                    <p className="font-bold text-[9px] uppercase tracking-widest text-[var(--foreground)]/40 mb-3 border-b border-[var(--line)] pb-2">South India</p>
                                    <ul className="flex flex-wrap gap-x-4 gap-y-2 text-[11px] text-[var(--foreground)]/60">
                                        <li><FooterLink href="/bengaluru">Bengaluru</FooterLink></li>
                                        <li><FooterLink href="/hyderabad">Hyderabad</FooterLink></li>
                                        <li><FooterLink href="/chennai">Chennai</FooterLink></li>
                                        {range !== 'hybrid' && (
                                            <>
                                                <li><FooterLink href="/kochi">Kochi</FooterLink></li>
                                                <li><FooterLink href="/coimbatore">Coimbatore</FooterLink></li>
                                                <li><FooterLink href="/vizag">Vizag</FooterLink></li>
                                            </>
                                        )}
                                    </ul>
                                </div>
                                <div>
                                    <p className="font-bold text-[9px] uppercase tracking-widest text-[var(--foreground)]/40 mb-3 border-b border-[var(--line)] pb-2">West India</p>
                                    <ul className="flex flex-wrap gap-x-4 gap-y-2 text-[11px] text-[var(--foreground)]/60">
                                        <li><FooterLink href="/mumbai">Mumbai</FooterLink></li>
                                        <li><FooterLink href="/pune">Pune</FooterLink></li>
                                        <li><FooterLink href="/goa">Goa</FooterLink></li>
                                        <li><FooterLink href="/ahmedabad">Ahmedabad</FooterLink></li>
                                        <li><FooterLink href="/nashik">Nashik</FooterLink></li>
                                        <li><FooterLink href="/nagpur">Nagpur</FooterLink></li>
                                        <li><FooterLink href="/aurangabad">Aurangabad</FooterLink></li>
                                    </ul>
                                </div>
                                <div>
                                    <p className="font-bold text-[9px] uppercase tracking-widest text-[var(--foreground)]/40 mb-3 border-b border-[var(--line)] pb-2">North India</p>
                                    <ul className="flex flex-wrap gap-x-4 gap-y-2 text-[11px] text-[var(--foreground)]/60">
                                        <li><FooterLink href="/delhi">Delhi NCR</FooterLink></li>
                                        {range !== 'hybrid' && (
                                            <>
                                                <li><FooterLink href="/jaipur">Jaipur</FooterLink></li>
                                                <li><FooterLink href="/chandigarh">Chandigarh</FooterLink></li>
                                            </>
                                        )}
                                    </ul>
                                </div>
                                <div>
                                    <p className="font-bold text-[9px] uppercase tracking-widest text-[var(--foreground)]/40 mb-3 border-b border-[var(--line)] pb-2">East &amp; Central</p>
                                    <ul className="flex flex-wrap gap-x-4 gap-y-2 text-[11px] text-[var(--foreground)]/60">
                                        <li><FooterLink href="/kolkata">Kolkata</FooterLink></li>
                                        {range !== 'hybrid' && (
                                            <li><FooterLink href="/maharashtra">Maharashtra</FooterLink></li>
                                        )}
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </FooterSection>
                </div>

                <div className="mt-12 md:mt-24 pt-8 border-t border-[var(--line)] flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-[var(--foreground)]/80 text-center md:text-left">
                    <p>© {new Date().getFullYear()} UrbanClay. All rights reserved.</p>
                    <div className="flex gap-6">
                        <Link href={range === 'hybrid' ? '/privacy-policy?range=hybrid' : '/privacy-policy'} className="hover:text-[var(--terracotta)] transition-colors">Privacy Policy</Link>
                        <Link href={range === 'hybrid' ? '/terms?range=hybrid' : '/terms'} className="hover:text-[var(--terracotta)] transition-colors">Terms of Use</Link>
                        <Link href={range === 'hybrid' ? '/return-policy?range=hybrid' : '/return-policy'} className="hover:text-[var(--terracotta)] transition-colors">Return Policy</Link>
                    </div>
                </div>
            </div>

            {/* Sub-footer Strip */}
            <a
                href="https://superbuildindia.com"
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full bg-[var(--background)] border-t border-[var(--line)] py-4 text-center group transition-colors duration-300 hover:bg-[var(--line)]"
            >
                <div className="flex items-center justify-center gap-3">
                    <svg
                        className="w-5 h-5 text-[#6B6B6B] opacity-80 group-hover:text-[#B14A2A] group-hover:opacity-100 transition-all duration-300"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    >
                        <path d="M12 3L2 12h3v8h6v-6h2v6h6v-8h3L12 3z" />
                        <path d="M9 14l2 2 4-4" />
                    </svg>
                    <p className="text-[#2A1E16] text-[14px] md:text-[15px] font-medium flex items-center gap-2 group-hover:text-[#B14A2A] transition-colors duration-300">
                        Meet SuperBuild – Your Trusted Personal Contractor
                        <span className="transform group-hover:translate-x-1 transition-transform duration-300">→</span>
                    </p>
                </div>
            </a>
        </footer>
    );
}

// Mobile Accordion Component
function FooterSection({ title, children }: { title: string, children: React.ReactNode }) {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="border-b border-[var(--foreground)]/10 md:border-none pb-4 md:pb-0">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="flex items-center justify-between w-full md:cursor-default md:mb-6 group"
            >
                <h3 className="font-serif text-base uppercase tracking-widest text-[#d8b09a] font-semibold">{title}</h3>
                {/* Plus/Minus Icon - Only visible on mobile */}
                <span className={`md:hidden text-[#d8b09a] transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}>
                    {isOpen ? (
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" /></svg>
                    ) : (
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" /></svg>
                    )}
                </span>
            </button>

            {/* Content: Always visible on Desktop, Collapsible on Mobile */}
            <div className={`overflow-hidden transition-all duration-300 ${isOpen ? 'max-h-96 opacity-100 mt-4' : 'max-h-0 opacity-0 md:max-h-none md:opacity-100 md:mt-0'}`}>
                {children}
            </div>
        </div>
    );
}

function FooterLink({ href, children, onClick }: { href: string; children: React.ReactNode; onClick?: (e: React.MouseEvent) => void }) {
    const { range } = useMaterialRange();
    const rangeAwareHref = range === 'hybrid' && !href.startsWith('http') && !href.includes('range=')
        ? `${href}${href.includes('?') ? '&' : '?'}range=hybrid`
        : href;
        
    return (
        <Link href={rangeAwareHref} onClick={onClick} className="text-[var(--foreground)]/80 hover:text-[var(--terracotta)] hover:translate-x-1 transition-all duration-300 inline-block font-normal">
            {children}
        </Link>
    );
}

function SocialLink({ href, label, icon }: { href: string; label: string; icon: string }) {
    return (
        <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-600 hover:bg-[#d8b09a] hover:text-[#1c1917] transition-all duration-300"
            aria-label={label}
        >
            {icon === 'instagram' && (
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" /></svg>
            )}
            {icon === 'linkedin' && (
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" /></svg>
            )}
            {icon === 'twitter' && (
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg>
            )}
            {icon === 'pinterest' && (
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.162-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.399.165-1.487-.69-2.435-2.828-2.435-4.581 0-3.728 2.705-7.144 7.825-7.144 4.105 0 7.296 2.938 7.296 6.812 0 4.067-2.545 7.339-6.063 7.339-1.183 0-2.293-.616-2.673-1.336l-.728 2.768c-.266 1.026-.985 2.308-1.465 3.089C9.284 23.86 10.632 24 12.016 24c6.627 0 12-5.373 12-12 0-6.633-5.373-12-12-12z" /></svg>
            )}
        </a>
    );
}
