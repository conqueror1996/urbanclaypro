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
const DESKTOP_POINTER_QUERY = '(min-width: 1024px) and (pointer: fine)';

function useIsClient(): boolean {
    return useSyncExternalStore(emptySubscribe, () => true, () => false);
}

function subscribeDesktopPointer(cb: () => void): () => void {
    if (typeof window === 'undefined') return () => {};
    const mq = window.matchMedia(DESKTOP_POINTER_QUERY);
    mq.addEventListener('change', cb);
    return () => mq.removeEventListener('change', cb);
}

function useIsDesktopFinePointer(): boolean {
    return useSyncExternalStore(
        subscribeDesktopPointer,
        () => typeof window !== 'undefined' && window.matchMedia(DESKTOP_POINTER_QUERY).matches,
        () => false,
    );
}

export default function GlobalClientFeatures() {
    const isClient = useIsClient();
    const isDesktopPointer = useIsDesktopFinePointer();
    const pathname = usePathname();
    const isStudio = pathname?.startsWith('/studio');
    const isDashboard = pathname?.startsWith('/dashboard');

    // Render identical null during SSR and initial hydration pass, then mount client-only portals/trackers.
    if (!isClient || isStudio) return null;

    return (
        <Suspense fallback={null}>
            {/* SmoothScroll (Lenis) — load chunk only on desktop fine-pointer devices, never on mobile or dashboard */}
            {!isDashboard && isDesktopPointer && <SmoothScroll />}
            <FootprintTracker />
            <WebVitalsReporter />
            <GlobalSampleModal />
            <SmartExitPopup />
            <MobileActionBar />
        </Suspense>
    );
}
