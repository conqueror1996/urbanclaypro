import { headers } from 'next/headers';

export type MaterialRange = 'clay' | 'hybrid';

export const CLASSIC_DOMAIN = 'https://claytile.in';
export const MODERN_DOMAIN = 'https://urbanclay.in';

/**
 * Returns true if the incoming hostname maps to Modern Look (urbanclay.in).
 * Safe on localhost/preview domains (defaults to false unless urbanclay.in).
 */
export function isHybridHost(host?: string | null): boolean {
    if (!host) return false;
    const clean = host.toLowerCase().split(':')[0].trim();
    return (
        clean === 'urbanclay.in' ||
        clean === 'www.urbanclay.in' ||
        clean.endsWith('.urbanclay.in')
    );
}

/**
 * Synchronous range resolver when searchParams range and host are already known.
 * Precedence:
 *   1. Explicit ?range=hybrid -> 'hybrid'
 *   2. Explicit ?range=clay -> 'clay'
 *   3. Request hostname (urbanclay.in -> 'hybrid', claytile.in -> 'clay')
 */
export function resolveRangeFromParams(
    rawRange?: string | string[] | null,
    host?: string | null
): MaterialRange {
    const param = Array.isArray(rawRange) ? rawRange[0] : rawRange;
    if (param === 'hybrid') return 'hybrid';
    if (param === 'clay') return 'clay';
    if (isHybridHost(host)) return 'hybrid';
    return 'clay';
}

/**
 * Server-side helper to resolve incoming request hostname cleanly from Next.js headers().
 */
export async function getRequestHost(): Promise<string> {
    try {
        const hdrs = await headers();
        return (
            hdrs.get('x-forwarded-host') ||
            hdrs.get('host') ||
            ''
        );
    } catch {
        return '';
    }
}

/**
 * Resolves active MaterialRange ('clay' | 'hybrid') for App Router pages, layouts,
 * sitemaps, robots.txt, and API/AI routes using both query parameter and domain host.
 */
export async function resolveRequestRange(
    rawRange?: string | string[] | null
): Promise<MaterialRange> {
    const param = Array.isArray(rawRange) ? rawRange[0] : rawRange;
    if (param === 'hybrid') return 'hybrid';
    if (param === 'clay') return 'clay';

    try {
        const hdrs = await headers();
        const headerRange = hdrs.get('x-uc-range');
        if (headerRange === 'hybrid' || headerRange === 'clay') {
            return headerRange;
        }
        const host = hdrs.get('x-forwarded-host') || hdrs.get('host') || '';
        return isHybridHost(host) ? 'hybrid' : 'clay';
    } catch {
        return 'clay';
    }
}

/**
 * Returns the canonical base domain URL for a range.
 */
export function getRangeBaseUrl(range: MaterialRange): string {
    return range === 'hybrid' ? MODERN_DOMAIN : CLASSIC_DOMAIN;
}

/**
 * Builds a clean domain-canonical URL without redundant ?range=hybrid polling,
 * ensuring urbanclay.in consolidates link equity to clean domain URLs and
 * claytile.in consolidates Classic Look URLs independently.
 */
export function getCanonicalUrl(
    pathname: string,
    range: MaterialRange,
    queryParams?: Record<string, string | undefined>
): string {
    const base = getRangeBaseUrl(range);
    const normalizedPath = pathname === '/' ? '' : (pathname.startsWith('/') ? pathname : `/${pathname}`);

    if (!queryParams) {
        return `${base}${normalizedPath}`;
    }

    const search = new URLSearchParams();
    for (const [key, value] of Object.entries(queryParams)) {
        if (value) search.set(key, value);
    }
    const qs = search.toString();
    return qs ? `${base}${normalizedPath}?${qs}` : `${base}${normalizedPath}`;
}
