'use client';

import React from 'react';
import { useMaterialRange } from '@/context/MaterialRangeContext';

const SWEEP_IN_MS = 280;

export default function RangeTransition() {
    const { sweepPhase, sweepColor } = useMaterialRange();

    // Only render during sweep-in (departure). Sweep-out (arrival) is handled
    // by the inline script in layout.tsx which doesn't depend on React hydration.
    if (sweepPhase !== 'in') return null;

    return (
        <>
            <style>{`
                @keyframes ucSweepIn {
                    0%   { transform: translateX(-101%); }
                    100% { transform: translateX(0%); }
                }
                .uc-sweep-panel {
                    position: fixed;
                    inset: 0;
                    z-index: 99999;
                    pointer-events: all;
                    will-change: transform;
                }
            `}</style>

            <div
                className="uc-sweep-panel"
                style={{
                    backgroundColor: sweepColor,
                    animation: `ucSweepIn ${SWEEP_IN_MS}ms cubic-bezier(0.76, 0, 0.24, 1) forwards`,
                }}
            />
        </>
    );
}
