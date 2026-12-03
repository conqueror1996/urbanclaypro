'use client';

import dynamic from 'next/dynamic';
import { usePathname } from 'next/navigation';
import React, { Suspense, useSyncExternalStore } from 'react';

const FootprintTracker = dynamic(() => import("@/components/FootprintTracker"), { loading: () => null });
const MobileActionBar = dynamic(() => import("@/components/MobileActionBar"), { loading: () => null });
const SmartExitPopup = dynamic(() => import("@/components/SmartExitPopup"), { loading: () => null });
const GlobalSampleModal = dynamic(() => import("@/components/GlobalSampleModal"), { loading: () => null });
const WebVitalsReporter = dynamic(() => import("../components/WebVitalsReporter"), { loading: () => null });
const SmoothScroll = dynamic(() => import("@/components/SmoothScroll"), { loading: () => null });

const emptySubscribe = () => () => {};

function useIsClient(): boolean {
    return useSyncExternalStore(emptySubscribe, () => true, () => false);
}

export default function GlobalClientFeatures() {
    const isClient = useIsClient();
    const pathname = usePathname();
    const isStudio = pathname?.startsWith('/studio');
    const isDashboard = pathname?.startsWith('/dashboard');

    // Render identical null during SSR and initial hydration pass, then mount client-only portals/trackers.
    if (!isClient || isStudio) return null;

    return (
        <Suspense fallback={null}>
            {/* SmoothScroll (Lenis) — only on public pages, NOT dashboard */}
            {!isDashboard && <SmoothScroll />}
            <FootprintTracker />
            <WebVitalsReporter />
            <GlobalSampleModal />
            <SmartExitPopup />
            <MobileActionBar />
        </Suspense>
    );
}
