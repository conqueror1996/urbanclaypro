'use client';

import dynamic from 'next/dynamic';
import { usePathname } from 'next/navigation';
import React, { useState, useEffect } from 'react';

const FootprintTracker = dynamic(() => import("@/components/FootprintTracker"), { ssr: false });
const MobileActionBar = dynamic(() => import("@/components/MobileActionBar"), { ssr: false });
const SmartExitPopup = dynamic(() => import("@/components/SmartExitPopup"), { ssr: false });
const GlobalSampleModal = dynamic(() => import("@/components/GlobalSampleModal"), { ssr: false });
const WebVitalsReporter = dynamic(() => import("../components/WebVitalsReporter"), { ssr: false });
const SmoothScroll = dynamic(() => import("@/components/SmoothScroll"), { ssr: false });

export default function GlobalClientFeatures() {
    const [isMounted, setIsMounted] = useState(false);
    const pathname = usePathname();
    const isStudio = pathname?.startsWith('/studio');
    const isDashboard = pathname?.startsWith('/dashboard');

    useEffect(() => {
        setIsMounted(true);
    }, []);

    // Wait until after hydration before mounting dynamic client-only portals/trackers
    // so next/dynamic Suspense markers never collide with sibling SSR nodes.
    if (!isMounted || isStudio) return null;

    return (
        <>
            {/* SmoothScroll (Lenis) — only on public pages, NOT dashboard */}
            {!isDashboard && <SmoothScroll />}
            <FootprintTracker />
            <WebVitalsReporter />
            <GlobalSampleModal />
            <SmartExitPopup />
            <MobileActionBar />
        </>
    );
}
