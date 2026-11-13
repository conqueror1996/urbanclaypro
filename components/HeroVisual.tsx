'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';

interface HeroVisualProps {
    imageUrl?: string;
    alt?: string;
    range?: 'clay' | 'hybrid';
}

export default function HeroVisual({ imageUrl, alt, range }: HeroVisualProps) {
    // Always start with clay on server — switch after mount to prevent hydration mismatch
    const [mounted, setMounted] = useState(false);
    useEffect(() => { setMounted(true); }, []);

    // Before mount: always render clay defaults (matches SSR output exactly)
    // This prevents hydration mismatch when imageUrl differs between server (.png from CMS) and client
    const effectiveRange = mounted ? range : 'clay';
    const isHybrid = effectiveRange === 'hybrid';

    // SSR-safe: before mount use static clay fallback; after mount use full dynamic src
    const src = !mounted
        ? "/images/engineered-facade-masterpiece.webp"
        : isHybrid
            ? "/images/modern-concrete-hero.webp"
            : (imageUrl || "/images/engineered-facade-masterpiece.webp");
    const altText = isHybrid
        ? "UrbanClay Modern Engineered Concrete Stone Panels"
        : (alt || "UrbanClay Engineered Facade Masterpiece");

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
