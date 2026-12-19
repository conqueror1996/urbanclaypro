'use client';

import React, {
    createContext,
    useContext,
    useState,
    useEffect,
    useCallback,
    useRef
} from 'react';
import { useSearchParams, usePathname } from 'next/navigation';
import { isStonePath, stoneHref, clayHref } from '@/lib/stone-url';

export type MaterialRange = 'clay' | 'hybrid';

interface MaterialRangeContextType {
    range: MaterialRange;
    setRange: (range: MaterialRange) => void;
    toggleRange: () => void;
    isTransitioning: boolean;
    sweepPhase: 'idle' | 'in' | 'out';
    sweepColor: string;
}

const MaterialRangeContext = createContext<MaterialRangeContextType | undefined>(undefined);

function getEffectiveClientRange(searchParamValue: string | null, fallback: MaterialRange): MaterialRange {
    if (searchParamValue === 'hybrid') return 'hybrid';
    if (searchParamValue === 'clay') return 'clay';
    if (typeof window !== 'undefined') {
        return isStonePath(window.location.pathname) ? 'hybrid' : 'clay';
    }
    return fallback;
}

function RangeSearchParamSync({
    initialRange,
    onRangeSync,
}: {
    initialRange: MaterialRange;
    onRangeSync: (nextRange: MaterialRange) => void;
}) {
    const searchParams = useSearchParams();
    const pathname = usePathname();

    // Re-evaluated on every navigation, from the real browser URL:
    // /stone-series/* is Stone, everything else Clay.
    useEffect(() => {
        const urlRange = getEffectiveClientRange(searchParams?.get('range') ?? null, initialRange);
        document.documentElement.setAttribute('data-range', urlRange);
        onRangeSync(urlRange);
    }, [pathname, searchParams, initialRange, onRangeSync]);

    return null;
}

export function MaterialRangeProvider({
    children,
    initialRange = 'clay',
}: {
    children: React.ReactNode;
    initialRange?: MaterialRange;
}) {
    // Initialize from server-resolved initialRange — 100% SSR & SEO accurate with zero hydration mismatch
    const [range, setRangeState] = useState<MaterialRange>(initialRange);
    const [sweepPhase, setSweepPhase] = useState<'idle' | 'in' | 'out'>('idle');
    const [sweepColor, setSweepColor] = useState<string>('#55504B');
    const isNavigatingRef = useRef(false);

    // On mount: clean up any stale SSR sweep cover and reset BFCache navigation locks
    useEffect(() => {
        const timer = setTimeout(() => {
            const ssrCover = document.getElementById('uc-ssr-sweep');
            if (ssrCover) ssrCover.remove();
        }, 800);

        const handlePageShow = () => {
            isNavigatingRef.current = false;
            setSweepPhase('idle');
            const ssrCover = document.getElementById('uc-ssr-sweep');
            if (ssrCover) ssrCover.remove();
        };

        window.addEventListener('pageshow', handlePageShow);
        return () => {
            clearTimeout(timer);
            window.removeEventListener('pageshow', handlePageShow);
        };
    }, []);

    const setRange = useCallback((newRange: MaterialRange) => {
        if (typeof window === 'undefined') return;

        const params = new URLSearchParams(window.location.search);
        const current = getEffectiveClientRange(params.get('range'), initialRange);
        if (newRange === current || isNavigatingRef.current) return;
        isNavigatingRef.current = true;

        const color = newRange === 'hybrid' ? '#55504B' : '#8B6B4A';
        setSweepColor(color);

        if (window.__lenis) {
            window.__lenis.scrollTo(0, { immediate: true });
            window.__lenis.stop();
        }

        setSweepPhase('in');

        setTimeout(() => {
            try {
                sessionStorage.setItem('uc_sweep_out', color);
            } catch { /* ignore storage restrictions */ }

            // Clay lives at /path, Stone at /stone-series/path (same domain).
            // A product/project/category page of one series has no twin in the other,
            // so switching from one lands on the other series' listing instead.
            const cleanPath = window.location.pathname.replace(/^\/stone-series(?=\/|$)/, '') || '/';
            let switchPath = cleanPath;
            if (cleanPath.startsWith('/products/')) switchPath = '/products';
            else if (cleanPath.startsWith('/projects/')) switchPath = '/projects';
            else if (/^\/(journal|wiki|resources)(\/|$)/.test(cleanPath)) switchPath = '/';
            const targetUrl = newRange === 'hybrid' ? stoneHref(switchPath) : clayHref(switchPath);

            window.location.assign(targetUrl);
        }, 300);
    }, [initialRange]);

    const toggleRange = useCallback(() => {
        const params = new URLSearchParams(window.location.search);
        const current = getEffectiveClientRange(params.get('range'), initialRange);
        setRange(current === 'clay' ? 'hybrid' : 'clay');
    }, [setRange, initialRange]);

    return (
        <MaterialRangeContext.Provider
            value={{
                range,
                setRange,
                toggleRange,
                isTransitioning: sweepPhase !== 'idle',
                sweepPhase,
                sweepColor,
            }}
        >
            <React.Suspense fallback={null}>
                <RangeSearchParamSync initialRange={initialRange} onRangeSync={setRangeState} />
            </React.Suspense>
            {children}
        </MaterialRangeContext.Provider>
    );
}

export function useMaterialRange() {
    const ctx = useContext(MaterialRangeContext);
    if (!ctx) throw new Error('useMaterialRange must be used within MaterialRangeProvider');
    return ctx;
}
