'use client';

import React, {
    createContext,
    useContext,
    useState,
    useEffect,
    useCallback,
    useRef
} from 'react';
import { useSearchParams } from 'next/navigation';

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

export function MaterialRangeProvider({
    children,
    initialRange = 'clay',
}: {
    children: React.ReactNode;
    initialRange?: MaterialRange;
}) {
    return (
        <React.Suspense fallback={null}>
            <MaterialRangeInner initialRange={initialRange}>{children}</MaterialRangeInner>
        </React.Suspense>
    );
}

function getEffectiveClientRange(searchParamValue: string | null, fallback: MaterialRange): MaterialRange {
    if (searchParamValue === 'hybrid') return 'hybrid';
    if (searchParamValue === 'clay') return 'clay';
    if (typeof window !== 'undefined' && window.location.hostname.toLowerCase().includes('urbanclay.in')) {
        return 'hybrid';
    }
    return fallback;
}

function MaterialRangeInner({
    children,
    initialRange = 'clay',
}: {
    children: React.ReactNode;
    initialRange?: MaterialRange;
}) {
    const searchParams = useSearchParams();
    const urlRange = getEffectiveClientRange(searchParams?.get('range') ?? null, initialRange);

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

    // Keep documentElement data-range and state in sync with URL/domain
    useEffect(() => {
        document.documentElement.setAttribute('data-range', urlRange);
        setRangeState(urlRange);
    }, [urlRange]);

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

            const isUrbanClayHost = window.location.hostname.toLowerCase().includes('urbanclay.in');
            if (newRange === 'hybrid') {
                if (isUrbanClayHost) {
                    params.delete('range');
                } else {
                    params.set('range', 'hybrid');
                }
            } else {
                if (isUrbanClayHost) {
                    params.set('range', 'clay');
                } else {
                    params.delete('range');
                }
            }
            const qs = params.toString();
            const targetUrl = qs ? `${window.location.pathname}?${qs}` : window.location.pathname;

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
            {children}
        </MaterialRangeContext.Provider>
    );
}

export function useMaterialRange() {
    const ctx = useContext(MaterialRangeContext);
    if (!ctx) throw new Error('useMaterialRange must be used within MaterialRangeProvider');
    return ctx;
}
