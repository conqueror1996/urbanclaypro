'use client';

import dynamic from 'next/dynamic';
import { usePathname } from 'next/navigation';
import React from 'react';

const FootprintTracker = dynamic(() => import("@/components/FootprintTracker"), { ssr: false });
const WhatsAppFloat = dynamic(() => import("@/components/WhatsAppFloat"), { ssr: false });
const MobileActionBar = dynamic(() => import("@/components/MobileActionBar"), { ssr: false });
const SmartExitPopup = dynamic(() => import("@/components/SmartExitPopup"), { ssr: false });
const GlobalSampleModal = dynamic(() => import("@/components/GlobalSampleModal"), { ssr: false });
const WebVitalsReporter = dynamic(() => import("../components/WebVitalsReporter"), { ssr: false });
const SmoothScroll = dynamic(() => import("@/components/SmoothScroll"), { ssr: false });
// SplashLoader removed — 100ms flash adds JS weight for no UX value

export default function GlobalClientFeatures() {
    const pathname = usePathname();
    const isStudio = pathname?.startsWith('/studio');
    const isDashboard = pathname?.startsWith('/dashboard');

    // Bypass ALL global UI features if in Sanity Studio to maximize performance
    // and prevent collisions with Studio's internal scrolling and UI logic.
    if (isStudio) return null;

    return (
        <>
            {/* SmoothScroll (Lenis) — only on public pages, NOT dashboard */}
            {!isDashboard && <SmoothScroll />}
            {/* SplashLoader removed for performance */}
            <FootprintTracker />
            <WebVitalsReporter />
            <GlobalSampleModal />
            <SmartExitPopup />
            <WhatsAppFloat />
            <MobileActionBar />
        </>
    );
}
