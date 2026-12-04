import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Manrope, Inter } from "next/font/google";
import "./globals.css";
import React from "react";
import { SampleProvider } from '@/context/SampleContext';
import { MaterialRangeProvider } from '@/context/MaterialRangeContext';
import RangeTransition from "@/components/RangeTransition";
import ResourceHints from "@/components/ResourceHints";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { SEO_KEYWORDS } from "@/lib/constants";
import { resolveRequestRange, MODERN_DOMAIN, CLASSIC_DOMAIN } from "@/lib/range-resolver";
import { GoogleAnalytics } from '@next/third-parties/google';
import { Toaster } from 'sonner';
import JsonLd from "@/components/JsonLd";
import {
  generateGlobalSchema,
  generateServiceSchema,
  generateHybridGlobalSchema,
  generateHybridServiceSchema,
} from "@/lib/schema";
import {
  getRegionalEnterpriseKeywords,
  getRegionalGeoMeta,
} from "@/lib/enterprise-clay-seo";
import GlobalClientFeatures from "@/components/GlobalClientFeatures";
import ThemeManager from "@/components/ThemeManager";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
  preload: true,
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-manrope",
  display: "swap",
  preload: true,
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
  preload: false,
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  minimumScale: 1,
  userScalable: true,
  viewportFit: 'cover',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#FAF9F6' },
    { media: '(prefers-color-scheme: dark)', color: '#1a1512' },
  ],
};

export async function generateMetadata(): Promise<Metadata> {
  const range = await resolveRequestRange();
  const isModern = range === 'hybrid';
  const baseUrl = isModern ? MODERN_DOMAIN : CLASSIC_DOMAIN;

  if (isModern) {
    return {
      metadataBase: new URL(MODERN_DOMAIN),
      title: {
        default: "UrbanClay® Stone Series | Engineered Stone Cladding, Cultured Stone & Concrete Panels India",
        template: "%s | UrbanClay Stone Series"
      },
      description:
        "India's premier supplier of engineered concrete stone cladding — Cultured Stone Panels, EarthCast Concrete Brick Tiles, Flexible Stone Sheets & Rope Weave 3D Panels. 60% lighter than natural stone, UV-stable pigments, pan-India architect supply from ₹85/sqft.",
      keywords: [
        'cultured stone panels india',
        'engineered concrete stone cladding',
        'earthcast brick tile',
        'flexible stone veneer india',
        'rope weave 3d panels',
        'manufactured stone cladding india',
        'artificial stone facade panels',
        'architectural concrete cladding india',
        'urbanclay modern look',
      ],
      authors: [{ name: "UrbanClay Stone Series", url: MODERN_DOMAIN }],
      creator: "UrbanClay Stone Series",
      publisher: "UrbanClay India",
      manifest: '/manifest.json',
      alternates: {
        languages: {
          'en-IN': '/',
        },
      },
      formatDetection: {
        email: false,
        address: false,
        telephone: false,
      },
      openGraph: {
        title: "UrbanClay® Stone Series | Engineered Stone & Concrete Cladding Systems India",
        description:
          "60% lighter than natural stone. Cultured Stone, EarthCast Concrete Brick, Flexible Sheet Stone & Rope Weave Panels engineered for contemporary Indian architecture.",
        url: MODERN_DOMAIN,
        siteName: 'UrbanClay Stone Series',
        locale: 'en_IN',
        type: 'website',
        images: [
          {
            url: '/og-image-modern.png',
            width: 1200,
            height: 630,
            alt: 'UrbanClay Stone Series — Engineered Stone Cladding India',
          },
        ],
      },
      twitter: {
        card: 'summary_large_image',
        title: 'UrbanClay® Stone Series | Engineered Stone Cladding India',
        description:
          'Cultured Stone, EarthCast Concrete Brick & Flexible Stone Sheets from ₹85/sqft. Pan-India delivery.',
        images: ['/og-image-modern.png'],
      },
      icons: {
        icon: '/icon.png',
        apple: '/apple-icon.png',
      },
      robots: {
        index: true,
        follow: true,
        googleBot: {
          index: true,
          follow: true,
          'max-video-preview': -1,
          'max-image-preview': 'large',
          'max-snippet': -1,
        },
      },
      verification: {
        google: 'M3QQNfOSKQ4nnCku83gLqX_Q35z6Lf8eGnjSa1q77fc',
        other: {
          'p:domain_verify': '8b9f75c2a32f30d64cb6e272756b6886',
        },
      },
      appleWebApp: {
        capable: true,
        statusBarStyle: 'black-translucent',
        title: 'UrbanClay Modern',
      },
    };
  }

  return {
    metadataBase: new URL(baseUrl),
    title: {
      default: "UrbanClay® | Flexible Brick Tiles, Terracotta Panels, Exposed Bricks & Handmade Brick Tiles",
      template: "%s | UrbanClay India"
    },
    description:
      "India's premier supplier of high-precision clay facades. Delivering flexible brick tiles, large format terracotta panels, exposed wirecut bricks, terracotta jali, and bespoke handmade bricks across Maharashtra, Karnataka, Tamil Nadu, Kerala, Gujarat, Delhi NCR & pan-India.",
    keywords: [...SEO_KEYWORDS, ...getRegionalEnterpriseKeywords('national')],
    other: getRegionalGeoMeta('national'),
    authors: [{ name: "UrbanClay", url: CLASSIC_DOMAIN }],
    creator: "UrbanClay",
    publisher: "UrbanClay",
    manifest: '/manifest.json',
    alternates: {
      languages: {
        'en-IN': '/',
        'hi-IN': '/',
      },
    },
    formatDetection: {
      email: false,
      address: false,
      telephone: false,
    },
    openGraph: {
      title: "UrbanClay® | High-Precision Clay Facade Systems & Brick Tiles",
      description:
        "Discover architectural mastery with ultra-lightweight flexible brick tiles, terracotta facade panels, and wirecut facing bricks engineered for Indian climates.",
      url: CLASSIC_DOMAIN,
      siteName: 'UrbanClay',
      locale: 'en_IN',
      type: "website",
      images: [
        {
          url: '/og-image.png',
          width: 1200,
          height: 630,
          alt: 'UrbanClay - Architectural Clay Facade Systems India',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: 'UrbanClay® | Engineered Clay Facade Systems & Brick Tiles',
      description:
        'High-precision flexible brick tiles, terracotta rainscreen panels & exposed clay bricks. Pan-India delivery.',
      images: ['/og-image.png'],
    },
    icons: {
      icon: '/icon.png',
      apple: '/apple-icon.png',
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
    verification: {
      google: 'M3QQNfOSKQ4nnCku83gLqX_Q35z6Lf8eGnjSa1q77fc',
      other: {
        'p:domain_verify': '8b9f75c2a32f30d64cb6e272756b6886',
      },
    },
    appleWebApp: {
      capable: true,
      statusBarStyle: 'black-translucent',
      title: 'UrbanClay',
    },
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const range = await resolveRequestRange();
  const globalSchemas =
    range === 'hybrid'
      ? [...generateHybridGlobalSchema(), generateHybridServiceSchema()]
      : [...generateGlobalSchema(), generateServiceSchema()];

  return (
    <html lang="en-IN" data-range={range} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <ResourceHints />
        {/* Cabinet Grotesk — for Modern Look headings (display=swap prevents render blocking) */}
        <link
          rel="stylesheet"
          href="https://api.fontshare.com/v2/css?f[]=cabinet-grotesk@800,700,600,500,400&display=swap"
        />
        <noscript>
          <link
            rel="stylesheet"
            href="https://api.fontshare.com/v2/css?f[]=cabinet-grotesk@800,700,600,500,400&display=swap"
          />
        </noscript>
        {/* AI Discovery — LLM-readable site summaries */}
        <link rel="alternate" type="text/plain" href="/llms.txt" title="LLM-readable site summary" />
        <link rel="alternate" type="text/plain" href="/llms-full.txt" title="LLM-readable full site content" />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  const urlParams = new URLSearchParams(window.location.search);
                  const paramRange = urlParams.get('range');
                  const isUrbanHost = window.location.hostname.toLowerCase().indexOf('urbanclay.in') !== -1;
                  const resolved = paramRange === 'hybrid' ? 'hybrid' : (paramRange === 'clay' ? 'clay' : (isUrbanHost ? 'hybrid' : 'clay'));
                  document.documentElement.setAttribute('data-range', resolved);
                  const path = window.location.pathname;
                  if (path.startsWith('/dashboard') || path.startsWith('/studio')) {
                    document.documentElement.setAttribute('data-dashboard', 'true');
                  }
                  var sweepColor = sessionStorage.getItem('uc_sweep_out');
                  if (sweepColor) {
                    sessionStorage.removeItem('uc_sweep_out');
                    var cover = document.createElement('div');
                    cover.id = 'uc-ssr-sweep';
                    cover.style.cssText = 'position:fixed;inset:0;z-index:99999;background-color:' + sweepColor + ';pointer-events:all;will-change:transform;';
                    document.documentElement.appendChild(cover);
                    window.addEventListener('DOMContentLoaded', function() {
                      requestAnimationFrame(function() {
                        requestAnimationFrame(function() {
                          var el = document.getElementById('uc-ssr-sweep');
                          if (el) {
                            el.style.transition = 'transform 380ms cubic-bezier(0.76, 0, 0.24, 1)';
                            el.style.transform = 'translateX(101%)';
                            el.addEventListener('transitionend', function() { el.remove(); });
                            setTimeout(function() { if (el.parentNode) el.remove(); }, 500);
                          }
                        });
                      });
                    });
                  }
                } catch (e) {}
              })();
            `,
          }}
        />
      </head>
      <body className={`${manrope.variable} ${spaceGrotesk.variable} ${inter.variable} font-sans antialiased`} suppressHydrationWarning>
        <JsonLd data={globalSchemas} />
        <MaterialRangeProvider initialRange={range}>
          <ThemeManager />
          <SampleProvider>
            <GlobalClientFeatures />
            <RangeTransition />
            <main className="min-h-screen bg-[var(--sand)] relative overflow-x-clip animate-fade-in">
              {children}
            </main>
            <Toaster position="top-right" richColors />
          </SampleProvider>
        </MaterialRangeProvider>
        <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_ID || ''} />
        <SpeedInsights />
      </body>
    </html>
  );
}
