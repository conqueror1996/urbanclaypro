/**
 * Clay Series and Stone Series share one domain (claytile.in).
 * Clay pages live at their normal paths; every Stone page lives under /stone-series.
 * This file is client-safe (no next/headers) so it can be used by links and the proxy.
 */
export const STONE_PREFIX = '/stone-series';

function isInternal(href: string): boolean {
    return href.startsWith('/') && !href.startsWith('//');
}

function splitHref(href: string): { path: string; params: URLSearchParams; hash: string } {
    const hashIdx = href.indexOf('#');
    const hash = hashIdx >= 0 ? href.slice(hashIdx) : '';
    const noHash = hashIdx >= 0 ? href.slice(0, hashIdx) : href;
    const qIdx = noHash.indexOf('?');
    const path = qIdx >= 0 ? noHash.slice(0, qIdx) : noHash;
    const params = new URLSearchParams(qIdx >= 0 ? noHash.slice(qIdx + 1) : '');
    return { path: path || '/', params, hash };
}

function join(path: string, params: URLSearchParams, hash: string): string {
    const qs = params.toString();
    return `${path}${qs ? `?${qs}` : ''}${hash}`;
}

export function isStonePath(pathname: string): boolean {
    return pathname === STONE_PREFIX || pathname.startsWith(`${STONE_PREFIX}/`);
}

/** Strip the /stone-series prefix: '/stone-series/products' -> '/products', '/stone-series' -> '/'. */
export function stripStonePrefix(pathname: string): string {
    if (!isStonePath(pathname)) return pathname;
    const rest = pathname.slice(STONE_PREFIX.length);
    return rest || '/';
}

/** Add the prefix to a clean path: '/' -> '/stone-series', '/products' -> '/stone-series/products'. */
export function addStonePrefix(pathname: string): string {
    if (isStonePath(pathname)) return pathname;
    return pathname === '/' || pathname === '' ? STONE_PREFIX : `${STONE_PREFIX}${pathname}`;
}

/** Turn any internal link into its Stone Series URL (drops the old ?range param). */
export function stoneHref(href: string): string {
    if (!isInternal(href)) return href;
    const { path, params, hash } = splitHref(href);
    params.delete('range');
    return join(addStonePrefix(path), params, hash);
}

/** Turn any internal link into its Clay Series URL (drops prefix and ?range param). */
export function clayHref(href: string): string {
    if (!isInternal(href)) return href;
    const { path, params, hash } = splitHref(href);
    params.delete('range');
    return join(stripStonePrefix(path), params, hash);
}

export function rangeHref(href: string, range: 'clay' | 'hybrid'): string {
    return range === 'hybrid' ? stoneHref(href) : clayHref(href);
}
