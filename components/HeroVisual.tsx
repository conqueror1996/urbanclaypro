'use client';

import React from 'react';
import Image from 'next/image';
import { useMaterialRange } from '@/context/MaterialRangeContext';

interface HeroVisualProps {
    imageUrl?: string;
    alt?: string;
    range?: 'clay' | 'hybrid';
}

export default function HeroVisual({ imageUrl, alt, range: propRange }: HeroVisualProps) {
    const { range: contextRange } = useMaterialRange();
    const effectiveRange = propRange || contextRange || 'clay';
    const isHybrid = effectiveRange === 'hybrid';

    const src = isHybrid
        ? "/images/modern-concrete-hero.webp"
        : (imageUrl || "/images/engineered-facade-masterpiece.webp");

    const altText = isHybrid
        ? "UrbanClay Modern Engineered Concrete Stone Panels"
        : (alt || "UrbanClay Engineered Terracotta Facade Systems");

    return (
        <div className="relative w-full h-full min-h-[320px] md:min-h-[550px]">
            <Image
                src={src}
                alt={altText}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 640px"
                className={isHybrid ? "object-contain" : "object-contain mix-blend-multiply"}
                priority
            />
        </div>
    );
}
