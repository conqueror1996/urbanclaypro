'use client';

import { useEffect } from 'react';
import { useMaterialRange } from '@/context/MaterialRangeContext';

export default function ThemeManager() {
    const { range } = useMaterialRange();

    useEffect(() => {
        if (typeof document !== 'undefined') {
            const root = document.documentElement;
            
            // Apply attribute for CSS variable switching
            root.setAttribute('data-range', range);
            
            // Add a temporary class to enable smooth switching transitions
            document.body.classList.add('switching-theme');
            const timer = setTimeout(() => {
                document.body.classList.remove('switching-theme');
            }, 600);
            
            return () => clearTimeout(timer);
        }
    }, [range]);

    return null;
}
