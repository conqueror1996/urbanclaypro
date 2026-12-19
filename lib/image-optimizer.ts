/**
 * Client-side raster image optimizer.
 * Resizes oversized photos and encodes to WebP before upload or Server Action calls,
 * keeping uploads under Next.js's 1 MB Server Action limit and cutting Sanity asset storage.
 */

export interface OptimizeImageOptions {
    maxDimension?: number;
    quality?: number;
    maxSizeBytes?: number;
}

const DEFAULT_MAX_DIMENSION = 1600;
const DEFAULT_QUALITY = 0.82;
const DEFAULT_MAX_SIZE_BYTES = 750 * 1024;

// Tracks files already produced by optimizeImageFile to skip redundant re-encoding in nested callers.
const optimizedFilesCache = new WeakSet<File>();

interface DecodedImage {
    source: CanvasImageSource;
    width: number;
    height: number;
    cleanup: () => void;
}

function shouldSkipOptimization(file: File): boolean {
    if (typeof window === 'undefined' || typeof document === 'undefined') return true;
    if (optimizedFilesCache.has(file)) return true;
    if (!file.type || !file.type.startsWith('image/')) return true;
    // Preserve vector graphics and animated GIF frames intact.
    if (file.type === 'image/svg+xml' || file.type === 'image/gif') return true;
    return false;
}

async function decodeImage(file: File): Promise<DecodedImage> {
    if (typeof createImageBitmap === 'function') {
        try {
            const bitmap = await createImageBitmap(file);
            return {
                source: bitmap,
                width: bitmap.width,
                height: bitmap.height,
                cleanup: () => bitmap.close(),
            };
        } catch {
            // Fall through to HTMLImageElement decoder for edge formats.
        }
    }

    return new Promise<DecodedImage>((resolve, reject) => {
        const objectUrl = URL.createObjectURL(file);
        const img = new window.Image();
        img.onload = () => {
            resolve({
                source: img,
                width: img.naturalWidth || img.width,
                height: img.naturalHeight || img.height,
                cleanup: () => URL.revokeObjectURL(objectUrl),
            });
        };
        img.onerror = (err) => {
            URL.revokeObjectURL(objectUrl);
            reject(err);
        };
        img.src = objectUrl;
    });
}

function canvasToBlob(
    source: CanvasImageSource,
    width: number,
    height: number,
    mimeType: string,
    quality: number
): Promise<Blob | null> {
    return new Promise((resolve) => {
        const canvas = document.createElement('canvas');
        canvas.width = Math.max(1, Math.round(width));
        canvas.height = Math.max(1, Math.round(height));

        const ctx = canvas.getContext('2d');
        if (!ctx) {
            canvas.width = 0;
            canvas.height = 0;
            resolve(null);
            return;
        }

        ctx.drawImage(source, 0, 0, canvas.width, canvas.height);
        canvas.toBlob(
            (blob) => {
                canvas.width = 0;
                canvas.height = 0;
                resolve(blob);
            },
            mimeType,
            quality
        );
    });
}

async function encodePreferredBlob(
    source: CanvasImageSource,
    width: number,
    height: number,
    quality: number
): Promise<{ blob: Blob; mimeType: 'image/webp' | 'image/jpeg' } | null> {
    const webpBlob = await canvasToBlob(source, width, height, 'image/webp', quality);
    if (webpBlob && webpBlob.type === 'image/webp') {
        return { blob: webpBlob, mimeType: 'image/webp' };
    }

    const jpegBlob = await canvasToBlob(source, width, height, 'image/jpeg', quality);
    if (jpegBlob) {
        return { blob: jpegBlob, mimeType: 'image/jpeg' };
    }

    return null;
}

function replaceExtension(filename: string, ext: string): string {
    const base = filename.replace(/\.[^/.]+$/, '') || 'image';
    return `${base}.${ext}`;
}

/**
 * Compresses and resizes a browser File to WebP (max 1600px, <= 750 KB by default).
 * Safe on non-images, SVGs, GIFs, and SSR (returns the original file unchanged).
 */
export async function optimizeImageFile(
    file: File,
    options: OptimizeImageOptions = {}
): Promise<File> {
    if (shouldSkipOptimization(file)) return file;

    const maxDimension = options.maxDimension ?? DEFAULT_MAX_DIMENSION;
    const baseQuality = options.quality ?? DEFAULT_QUALITY;
    const maxSizeBytes = options.maxSizeBytes ?? DEFAULT_MAX_SIZE_BYTES;

    let decoded: DecodedImage | null = null;
    try {
        decoded = await decodeImage(file);
        const { source, width, height } = decoded;
        if (!width || !height) return file;

        const initialScale = Math.min(1, maxDimension / Math.max(width, height));
        const targetWidth = width * initialScale;
        const targetHeight = height * initialScale;

        let best = await encodePreferredBlob(source, targetWidth, targetHeight, baseQuality);
        if (!best) return file;

        // Avoid re-encoding already compact WebP assets when dimensions didn't shrink.
        if (
            file.type === 'image/webp' &&
            initialScale === 1 &&
            file.size <= maxSizeBytes &&
            best.blob.size >= file.size
        ) {
            optimizedFilesCache.add(file);
            return file;
        }

        // Step down quality / dimensions if a highly detailed image still exceeds maxSizeBytes.
        const fallbackSteps: Array<{ scale: number; quality: number }> = [
            { scale: 1, quality: Math.min(baseQuality, 0.7) },
            { scale: 1, quality: Math.min(baseQuality, 0.56) },
            { scale: 0.75, quality: Math.min(baseQuality, 0.68) },
            { scale: 0.55, quality: Math.min(baseQuality, 0.6) },
        ];

        for (const step of fallbackSteps) {
            if (best.blob.size <= maxSizeBytes) break;
            const candidate = await encodePreferredBlob(
                source,
                targetWidth * step.scale,
                targetHeight * step.scale,
                step.quality
            );
            if (candidate && candidate.blob.size < best.blob.size) {
                best = candidate;
            }
        }

        // Keep original only if it is already smaller than our smallest encode and under the cap.
        if (file.size <= maxSizeBytes && initialScale === 1 && best.blob.size >= file.size) {
            optimizedFilesCache.add(file);
            return file;
        }

        const ext = best.mimeType === 'image/webp' ? 'webp' : 'jpg';
        const optimizedFile = new File([best.blob], replaceExtension(file.name, ext), {
            type: best.mimeType,
            lastModified: file.lastModified,
        });
        optimizedFilesCache.add(optimizedFile);
        return optimizedFile;
    } catch (err) {
        console.warn('Image optimization skipped due to decode error:', err);
        return file;
    } finally {
        decoded?.cleanup();
    }
}

/**
 * Clones a FormData payload while optimizing any raster image File entries inside it.
 */
export async function optimizeFormDataImages(
    formData: FormData,
    options?: OptimizeImageOptions
): Promise<FormData> {
    const entries = Array.from(formData.entries());
    const hasOptimizableImage = entries.some(
        ([, value]) => value instanceof File && !shouldSkipOptimization(value)
    );

    if (!hasOptimizableImage) return formData;

    const optimized = new FormData();
    for (const [key, value] of entries) {
        if (value instanceof File && !shouldSkipOptimization(value)) {
            const nextFile = await optimizeImageFile(value, options);
            optimized.append(key, nextFile, nextFile.name);
        } else {
            optimized.append(key, value);
        }
    }
    return optimized;
}

/**
 * Formats byte count into human-readable KB/MB string for upload feedback.
 */
export function formatByteSize(bytes: number): string {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}
