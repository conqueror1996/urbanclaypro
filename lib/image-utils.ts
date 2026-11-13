/**
 * UrbanClay Image Utilities
 * ─────────────────────────
 * Automatic WebP/AVIF optimization for ALL uploaded images.
 *
 * HOW IT WORKS:
 * - Sanity CDN supports on-the-fly image transformation via URL params
 * - ?auto=format → serves WebP to WebP-capable browsers, AVIF to AVIF-capable browsers
 * - ?q=82        → 82% quality (optimal quality/size ratio)
 * - ?w=N         → resize to width N (preserves aspect ratio)
 * - ?fit=max     → never upscale
 *
 * This means: regardless of what format the user uploads (JPG, PNG, TIFF, HEIC),
 * the browser will ALWAYS receive the most optimized format it supports.
 *
 * USAGE:
 *   import { optimizeImage } from '@/lib/image-utils'
 *   <Image src={optimizeImage(imageUrl, 1200)} ... />
 */

const SANITY_CDN = 'cdn.sanity.io'

/**
 * Appends Sanity CDN optimization params to any image URL.
 * Safe to call with null/undefined/non-Sanity URLs.
 *
 * @param url   Raw image URL (from Sanity asset->url, upload response, etc.)
 * @param width Target display width in px (default: 1200)
 * @param quality  Quality 1–100 (default: 82)
 */
export function optimizeImage(
    url: string | null | undefined,
    width = 1200,
    quality = 82
): string {
    if (!url) return '/images/placeholder.webp'

    // Only transform Sanity CDN images — leave external URLs untouched
    if (!url.includes(SANITY_CDN)) return url

    // Build params: auto format detection, quality, width, no upscaling
    const params = new URLSearchParams({
        auto: 'format',
        q: String(quality),
        w: String(width),
        fit: 'max',
    })

    const sep = url.includes('?') ? '&' : '?'
    return `${url}${sep}${params.toString()}`
}

/**
 * Preset helpers for common use cases
 */
export const img = {
    /** Hero / full-width banner images */
    hero: (url: string | null | undefined) => optimizeImage(url, 1920, 80),

    /** Product card thumbnails */
    card: (url: string | null | undefined) => optimizeImage(url, 600, 82),

    /** Product gallery (full-size viewer) */
    gallery: (url: string | null | undefined) => optimizeImage(url, 1200, 85),

    /** Small thumbnails / avatars */
    thumb: (url: string | null | undefined) => optimizeImage(url, 300, 80),

    /** Mega-menu / navigation thumbnails */
    menu: (url: string | null | undefined) => optimizeImage(url, 400, 80),

    /** Open Graph / social media preview */
    og: (url: string | null | undefined) => optimizeImage(url, 1200, 90),
}

