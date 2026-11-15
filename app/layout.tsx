import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Manrope, Inter } from "next/font/google";
import "./globals.css";
import React from "react";
import dynamic from "next/dynamic";
import { SampleProvider } from '@/context/SampleContext';
import { MaterialRangeProvider } from '@/context/MaterialRangeContext';
import SecurityProvider from "@/components/SecurityProvider";
import PageTransition from "@/components/PageTransition";
import RangeTransition from "@/components/RangeTransition";
import ResourceHints from "@/components/ResourceHints";
import { SpeedInsights } from "@vercel/speed-insights/next";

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
  preload: false, // Only for Modern Look — lazy load
});

const plusJakartaSans = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-inter-alt",
  display: "swap",
  preload: false,
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  minimumScale: 1,
  userScalable: true,
  viewportFit: 'cover', // For notched devices (iPhone X+)
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#FAF9F6' },
    { media: '(prefers-color-scheme: dark)', color: '#1a1512' },
  ],
};

import { SEO_KEYWORDS } from "@/lib/constants";

export const metadata: Metadata = {
  metadataBase: new URL('https://claytile.in'),
  title: {
    default: "UrbanClay® | Flexible Brick Tiles, Terracotta Panels, Exposed Bricks & Handmade Brick Tiles",
    template: "%s | UrbanClay India"
  },
  description: "India's premier manufacturer of high-precision clay facades. Delivering flexible brick tiles, large format terracotta panels, and bespoke handmade bricks across all Indian states including Maharashtra, Karnataka, Tamil Nadu, Kerala, Gujarat, Delhi NCR, and more. Engineered for zero-failure performance in all Indian climates.",
  keywords: SEO_KEYWORDS,
  authors: [{ name: "UrbanClay", url: "https://claytile.in" }],
  creator: "UrbanClay",
  publisher: "UrbanClay",
  manifest: '/manifest.json',
  alternates: {
    canonical: 'https://claytile.in',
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
    description: "Discover architectural mastery with ultra-lightweight flexible brick tiles and high-performance terracotta panels. Engineered for zero-failure facade integrity. Trusted by global architects.",
    url: 'https://claytile.in',
    siteName: 'UrbanClay',
    locale: 'en_IN',
    type: "website",
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'UrbanClay - Industrial Clay Facade Manufacturer India',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'UrbanClay® | Engineered Clay Facade Systems & Brick Tiles',
    description: 'Transforming Indian architecture with high-precision flexible brick tiles and large-format terracotta panels. Pan-India delivery.',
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
      'yandex-verification': '7b3c2d1e2f3a4b5d', // Placeholder for broader reach
    },
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
    title: 'UrbanClay',
  },
};

import { GoogleAnalytics } from '@next/third-parties/google';

import { Toaster } from 'sonner';
import JsonLd from "@/components/JsonLd";
import { generateGlobalSchema, generateServiceSchema } from "@/lib/schema";
import GlobalClientFeatures from "@/components/GlobalClientFeatures";
import ThemeManager from "@/components/ThemeManager";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-IN" suppressHydrationWarning>
      <head>
        <ResourceHints />
        {/* Cabinet Grotesk — PP Neue Montreal alternative for Modern Look headings */}
        <link
          rel="preload"
          as="style"
          href="https://api.fontshare.com/v2/css?f[]=cabinet-grotesk@800,700,600,500,400&display=swap"
        />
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
                  const range = urlParams.get('range');
                  if (range === 'hybrid') {
                    document.documentElement.setAttribute('data-range', 'hybrid');
                  } else {
                    document.documentElement.setAttribute('data-range', 'clay');
                  }
                  const path = window.location.pathname;
                  if (path.startsWith('/dashboard') || path.startsWith('/studio')) {
                    document.documentElement.setAttribute('data-dashboard', 'true');
                  }
                  // Restore sweep cover immediately so there is zero flash
                  var sweepColor = sessionStorage.getItem('uc_sweep_out');
                  if (sweepColor) {
                    sessionStorage.removeItem('uc_sweep_out');
                    var cover = document.createElement('div');
                    cover.id = 'uc-ssr-sweep';
                    cover.style.cssText = 'position:fixed;inset:0;z-index:99999;background-color:' + sweepColor + ';pointer-events:all;will-change:transform;';
                    document.documentElement.appendChild(cover);
                    // After DOM is painted, animate sweep-out
                    window.addEventListener('DOMContentLoaded', function() {
                      requestAnimationFrame(function() {
                        requestAnimationFrame(function() {
                          var el = document.getElementById('uc-ssr-sweep');
                          if (el) {
                            el.style.transition = 'transform 380ms cubic-bezier(0.76, 0, 0.24, 1)';
                            el.style.transform = 'translateX(101%)';
                            el.addEventListener('transitionend', function() { el.remove(); });
                            // Safety fallback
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
        <SecurityProvider>
          <MaterialRangeProvider>
            <ThemeManager />
            <SampleProvider>
              <GlobalClientFeatures />
              <RangeTransition />
              <JsonLd data={[...generateGlobalSchema(), generateServiceSchema()]} />
              <PageTransition>{children}</PageTransition>
              <Toaster position="top-right" richColors />
            </SampleProvider>
          </MaterialRangeProvider>
        </SecurityProvider>
        <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_ID || ''} />
        <SpeedInsights />
      </body>
    </html>
  );
}
