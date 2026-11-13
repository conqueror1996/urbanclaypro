import { createImageUrlBuilder } from '@sanity/image-url'
import type { Image } from 'sanity'

const imageBuilder = createImageUrlBuilder({
    projectId: '22qqjddz',
    dataset: 'production',
})

/**
 * Returns a Sanity image URL builder.
 * Always auto-formats to WebP (with AVIF fallback via browser) at quality 82.
 * No matter what format the original upload was (JPG, PNG, TIFF) —
 * Sanity CDN serves it as WebP automatically.
 *
 * Usage: urlForImage(source).width(800).url()
 */
export const urlForImage = (source: Image) => {
    return imageBuilder
        .image(source)
        .auto('format')   // Sanity CDN: serves WebP to WebP browsers, JPG to others
        .quality(82)      // Optimal quality/size balance
}

/**
 * Quick helper: get a fully-resolved optimized URL in one call.
 * Usage: getOptimizedImageUrl(source, 1200)
 */
export const getOptimizedImageUrl = (source: Image | string | null, width = 1200): string => {
    if (!source) return ''
    if (typeof source === 'string') {
        // Raw CDN URL — append Sanity transform params
        if (source.includes('cdn.sanity.io')) {
            const sep = source.includes('?') ? '&' : '?'
            return `${source}${sep}auto=format&q=82&w=${width}`
        }
        return source
    }
    return imageBuilder.image(source).auto('format').quality(82).width(width).url() || ''
}

