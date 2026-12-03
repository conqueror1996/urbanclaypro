'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import Lenis from 'lenis';

// Expose lenis instance globally so RangeTransition can scroll/stop/start
declare global {
    interface Window { __lenis?: Lenis; }
}

export default function SmoothScroll() {
    const pathname = usePathname();

    useEffect(() => {
        // Skip on studio/dashboard pages
        if (pathname?.startsWith('/studio') || pathname?.startsWith('/dashboard')) {
            document.documentElement.classList.remove('lenis', 'lenis-smooth', 'lenis-stopped', 'lenis-scrolling');
            if (window.__lenis) {
                window.__lenis.destroy();
                window.__lenis = undefined;
            }
            return;
        }

        // Only enable on fine-pointer desktop screens (never hijack touch devices)
        const mediaQuery = window.matchMedia('(min-width: 1024px) and (pointer: fine)');
        let lenis: Lenis | null = null;
        let rafId: number | null = null;

        const stopRaf = () => {
            if (rafId !== null) { cancelAnimationFrame(rafId); rafId = null; }
        };

        const destroyLenis = () => {
            stopRaf();
            if (lenis) { lenis.destroy(); lenis = null; window.__lenis = undefined; }
        };

        const initLenis = () => {
            if (mediaQuery.matches && !lenis) {
                lenis = new Lenis({
                    duration: 0.8,
                    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
                    orientation: 'vertical',
                    gestureOrientation: 'vertical',
                    smoothWheel: true,
                    wheelMultiplier: 1.1,
                    touchMultiplier: 1.8,
                    infinite: false,
                });

                window.__lenis = lenis;

                const raf = (time: number) => {
                    lenis?.raf(time);
                    rafId = requestAnimationFrame(raf);
                };
                rafId = requestAnimationFrame(raf);
            } else if (!mediaQuery.matches && lenis) {
                destroyLenis();
            }
        };

        initLenis();
        mediaQuery.addEventListener('change', initLenis);

        return () => {
            mediaQuery.removeEventListener('change', initLenis);
            destroyLenis();
        };
    }, [pathname]);

    return null;
}
