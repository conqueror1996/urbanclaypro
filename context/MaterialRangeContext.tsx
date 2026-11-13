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

export function MaterialRangeProvider({ children }: { children: React.ReactNode }) {
    return (
        <React.Suspense fallback={null}>
            <MaterialRangeInner>{children}</MaterialRangeInner>
        </React.Suspense>
    );
}

function MaterialRangeInner({ children }: { children: React.ReactNode }) {
    const searchParams = useSearchParams();
    const urlRange: MaterialRange = searchParams?.get('range') === 'hybrid' ? 'hybrid' : 'clay';

    // Always start with 'clay' on server — sync to urlRange after mount to avoid hydration mismatch
    const [range, setRangeState] = useState<MaterialRange>('clay');
    const [mounted, setMounted] = useState(false);
    const [sweepPhase, setSweepPhase] = useState<'idle' | 'in' | 'out'>('idle');
    const [sweepColor, setSweepColor] = useState<string>('#55504B');
    const isNavigatingRef = useRef(false);

    // Sync to URL range after first client render (avoids SSR mismatch)
    useEffect(() => {
        setMounted(true);
        setRangeState(urlRange);
    }, []); // eslint-disable-line react-hooks/exhaustive-deps

    // On mount: clean up any stale SSR sweep cover (the inline script handles the animation)
    useEffect(() => {
        // The inline script in layout.tsx handles the sweep-out animation entirely.
        // If it's still around somehow, clean it up after a delay.
        const timer = setTimeout(() => {
            const ssrCover = document.getElementById('uc-ssr-sweep');
            if (ssrCover) ssrCover.remove();
        }, 800);
        return () => clearTimeout(timer);
    }, []);

    // Ensure documentElement has data-range — only after mount
    useEffect(() => {
        if (!mounted) return;
        document.documentElement.setAttribute('data-range', urlRange);
        setRangeState(urlRange);
    }, [urlRange, mounted]);

    const setRange = useCallback((newRange: MaterialRange) => {
        if (typeof window === 'undefined') return;

        const current = new URLSearchParams(window.location.search).get('range') === 'hybrid' ? 'hybrid' : 'clay';
        if (newRange === current || isNavigatingRef.current) return;
        isNavigatingRef.current = true;

        const color = newRange === 'hybrid' ? '#55504B' : '#8B6B4A';
        setSweepColor(color);

        // Lock Lenis smooth scroll
        if (window.__lenis) {
            window.__lenis.scrollTo(0, { immediate: true });
            window.__lenis.stop();
        }

        // Phase 1: Sweep panel covers screen
        setSweepPhase('in');

        setTimeout(() => {
            try {
                sessionStorage.setItem('uc_sweep_out', color);
            } catch (e) { }

            const params = new URLSearchParams(window.location.search);
            if (newRange === 'hybrid') {
                params.set('range', 'hybrid');
            } else {
                params.delete('range');
            }
            const qs = params.toString();
            const targetUrl = qs ? `${window.location.pathname}?${qs}` : window.location.pathname;

            window.location.assign(targetUrl);
        }, 300); // Wait for sweep-in animation (280ms) + small buffer
    }, []);

    const toggleRange = useCallback(() => {
        const current = new URLSearchParams(window.location.search).get('range') === 'hybrid' ? 'hybrid' : 'clay';
        setRange(current === 'clay' ? 'hybrid' : 'clay');
    }, [setRange]);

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
