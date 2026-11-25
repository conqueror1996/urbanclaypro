import { NextRequest, NextResponse } from 'next/server';

const MAX_IMAGE_SIZE = 10 * 1024 * 1024; // 10MB
const FETCH_TIMEOUT_MS = 10_000;
const MAX_REDIRECTS = 3;

const ALLOWED_EXACT_DOMAINS = new Set([
    'cdn.sanity.io',
    'images.unsplash.com',
    'lh3.googleusercontent.com',
]);

const ALLOWED_WILDCARD_SUFFIXES = [
    '.cloudinary.com',
    '.wp.com',
];

function isAllowedHostname(hostname: string): boolean {
    const normalized = hostname.toLowerCase();
    if (!normalized) {
        return false;
    }

    if (ALLOWED_EXACT_DOMAINS.has(normalized)) {
        return true;
    }

    return ALLOWED_WILDCARD_SUFFIXES.some(
        (suffix) => normalized.endsWith(suffix) && normalized.length > suffix.length
    );
}

function validateImageUrl(rawUrl: string): { url?: URL; error?: string } {
    let parsed: URL;
    try {
        parsed = new URL(rawUrl);
    } catch {
        return { error: 'Invalid URL' };
    }

    if (parsed.protocol !== 'https:') {
        return { error: 'Only HTTPS URLs are allowed' };
    }

    if (parsed.username || parsed.password) {
        return { error: 'URL credentials are not allowed' };
    }

    if (parsed.port) {
        return { error: 'Custom ports are not allowed' };
    }

    if (!isAllowedHostname(parsed.hostname)) {
        return { error: 'Domain is not in the allowlist' };
    }

    return { url: parsed };
}

function isAllowedImageContentType(contentTypeHeader: string | null): string | null {
    if (!contentTypeHeader) {
        return null;
    }

    const mimeType = contentTypeHeader.split(';')[0].trim().toLowerCase();
    if (!mimeType.startsWith('image/')) {
        return null;
    }

    // Block SVG to prevent XSS/script execution via proxied image responses
    if (mimeType === 'image/svg+xml' || mimeType.includes('svg')) {
        return null;
    }

    return mimeType;
}

async function fetchWithValidatedRedirects(initialUrl: URL): Promise<Response | NextResponse> {
    let currentUrl = initialUrl;

    for (let redirectCount = 0; redirectCount <= MAX_REDIRECTS; redirectCount++) {
        const response = await fetch(currentUrl.toString(), {
            redirect: 'manual',
            signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
        });

        if (response.status >= 300 && response.status < 400) {
            await response.body?.cancel();
            const location = response.headers.get('location');
            if (!location) {
                return new NextResponse('Invalid redirect response', { status: 502 });
            }

            let resolvedRedirect: string;
            try {
                resolvedRedirect = new URL(location, currentUrl).toString();
            } catch {
                return new NextResponse('Invalid redirect URL', { status: 502 });
            }

            const validation = validateImageUrl(resolvedRedirect);
            if (!validation.url) {
                return new NextResponse(validation.error || 'Redirect target not allowed', { status: 403 });
            }

            currentUrl = validation.url;
            continue;
        }

        return response;
    }

    return new NextResponse('Too many redirects', { status: 502 });
}

async function readResponseWithLimit(response: Response, maxBytes: number): Promise<Uint8Array | null> {
    if (!response.body) {
        return new Uint8Array(0);
    }

    const reader = response.body.getReader();
    const chunks: Uint8Array[] = [];
    let totalBytes = 0;

    try {
        while (true) {
            const { done, value } = await reader.read();
            if (done) {
                break;
            }
            if (!value) {
                continue;
            }

            totalBytes += value.byteLength;
            if (totalBytes > maxBytes) {
                await reader.cancel();
                return null;
            }

            chunks.push(value);
        }
    } finally {
        reader.releaseLock();
    }

    const result = new Uint8Array(totalBytes);
    let offset = 0;
    for (const chunk of chunks) {
        result.set(chunk, offset);
        offset += chunk.byteLength;
    }
    return result;
}

export async function GET(request: NextRequest) {
    const rawUrl = request.nextUrl.searchParams.get('url');

    if (!rawUrl) {
        return new NextResponse('Missing URL parameter', { status: 400 });
    }

    const validation = validateImageUrl(rawUrl);
    if (!validation.url) {
        return new NextResponse(validation.error || 'Forbidden URL', { status: 403 });
    }

    try {
        const fetchResult = await fetchWithValidatedRedirects(validation.url);
        if (fetchResult instanceof NextResponse) {
            return fetchResult;
        }

        const response = fetchResult;
        if (!response.ok) {
            await response.body?.cancel();
            return new NextResponse(`Failed to fetch image: ${response.statusText}`, { status: response.status });
        }

        const mimeType = isAllowedImageContentType(response.headers.get('content-type'));
        if (!mimeType) {
            await response.body?.cancel();
            return new NextResponse('Unsupported content type', { status: 415 });
        }

        const contentLengthHeader = response.headers.get('content-length');
        if (contentLengthHeader !== null) {
            const contentLength = Number(contentLengthHeader);
            if (!Number.isFinite(contentLength) || contentLength < 0) {
                await response.body?.cancel();
                return new NextResponse('Invalid Content-Length header', { status: 502 });
            }
            if (contentLength > MAX_IMAGE_SIZE) {
                await response.body?.cancel();
                return new NextResponse('Image exceeds 10MB size limit', { status: 413 });
            }
        }

        const imageBytes = await readResponseWithLimit(response, MAX_IMAGE_SIZE);
        if (!imageBytes) {
            return new NextResponse('Image exceeds 10MB size limit', { status: 413 });
        }

        return new NextResponse(Buffer.from(imageBytes), {
            headers: {
                'Content-Type': mimeType,
                'X-Content-Type-Options': 'nosniff',
                'Cache-Control': 'public, max-age=31536000, immutable',
            },
        });
    } catch (error) {
        if (error instanceof Error && (error.name === 'TimeoutError' || error.name === 'AbortError')) {
            return new NextResponse('Upstream request timed out', { status: 504 });
        }
        console.error('Proxy error:', error);
        return new NextResponse('Internal Server Error', { status: 500 });
    }
}
