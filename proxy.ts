import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { isValidAdminToken } from '@/lib/auth-constants';
import { isStonePath, stripStonePrefix, addStonePrefix } from '@/lib/stone-url';
import { HYBRID_COLLECTIONS, HYBRID_PRODUCTS, HYBRID_PROJECTS } from '@/lib/hybrid-catalog';

// Built-in Stone addresses: opened without /stone-series they get a real 301 at the edge.
const STONE_CATEGORY_SLUGS = new Set(HYBRID_COLLECTIONS.map(c => c.slug));
const STONE_PRODUCT_SLUGS = new Set(HYBRID_PRODUCTS.map(p => p.slug));
const STONE_PROJECT_SLUGS = new Set(HYBRID_PROJECTS.map(p => p.slug));

function isBuiltInStonePath(pathname: string): boolean {
    const parts = pathname.split('/').filter(Boolean);
    if (parts[0] === 'products' && parts[1]) {
        return STONE_CATEGORY_SLUGS.has(parts[1]) || (parts.length === 2 && STONE_PRODUCT_SLUGS.has(parts[1])) || (parts.length === 3 && STONE_PRODUCT_SLUGS.has(parts[2]) && STONE_CATEGORY_SLUGS.has(parts[1]));
    }
    if (parts[0] === 'projects' && parts[1]) return STONE_PROJECT_SLUGS.has(parts[1]);
    return false;
}

// Old Stone Series domain (owned, not used). Any traffic that reaches us is sent to claytile.in/stone-series.
const OLD_STONE_HOSTS = ['urbanclay.in', 'www.urbanclay.in'];

// Paths that never take part in Clay/Stone routing.
function isRangeNeutral(pathname: string): boolean {
    return (
        pathname.startsWith('/api/') ||
        pathname.startsWith('/_next/') ||
        pathname.startsWith('/dashboard') ||
        pathname.startsWith('/studio') ||
        /\.[a-z0-9]+$/i.test(pathname)
    );
}

// Aggressive SEO/scraper bots to block from consuming server bandwidth.
// Verified search engines and AI citation crawlers (Googlebot, Bingbot, GPTBot,
// OAI-SearchBot, ChatGPT-User, ClaudeBot, PerplexityBot, Google-Extended, Applebot)
// are explicitly PERMITTED for full SEO and GEO visibility.
const BAD_BOTS = [
    'bytespider',       // Aggressive TikTok scraper
    'dotbot',           // Moz crawler
    'semrushbot',       // Heavy scraper
    'ahrefsbot',        // Heavy scraper
    'mj12bot',          // Majestic SEO
    'petalbot',         // Huawei search
    'seznambot',        // Czech search engine
];

const ADMIN_API_PREFIXES = [
    '/api/operations',
    '/api/invoice',
    '/api/challan',
    '/api/warranty',
];

const ADMIN_API_ROUTES = [
    '/api/seo/fix',
    '/api/seo/snapshot',
    '/api/migrate/cities',
    '/api/products/manage',
    '/api/upload',
    '/api/ai/generate-seo',
    '/api/zoho/test',
    '/api/crm/google/callback',
    // Supplier scraping / procurement tools: dashboard only
    '/api/leads/discover-suppliers',
    '/api/leads/indiamart',
    '/api/leads/parse-response',
];

function matchesRoute(pathname: string, routes: string[]): boolean {
    return routes.some(
        route => pathname === route || pathname.startsWith(`${route}/`)
    );
}

/**
 * Proxy function (Next.js 16+ convention for request interception).
 * Handles:
 *  - Bad scraper bot filtering (while allowing Google/Bing/AI GEO crawlers)
 *  - Cron & Admin API route auth
 *  - Domain/query range detection forwarded via `x-uc-range` header
 */
export function proxy(request: NextRequest) {
    const userAgent = request.headers.get('user-agent')?.toLowerCase() || '';

    const isBadBot = BAD_BOTS.some(bot => userAgent.includes(bot));
    if (isBadBot) {
        return new NextResponse('Access Denied: Automated access is restricted.', { status: 403 });
    }

    const { pathname, searchParams } = request.nextUrl;

    // Cron routes require Bearer token matching CRON_SECRET
    if (pathname === '/api/cron' || pathname.startsWith('/api/cron/')) {
        const cronSecret = process.env.CRON_SECRET;
        if (!cronSecret) {
            return NextResponse.json({ error: 'CRON_SECRET not configured' }, { status: 500 });
        }

        const authHeader = request.headers.get('authorization');
        if (authHeader !== `Bearer ${cronSecret}`) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        return NextResponse.next();
    }

    // Admin API routes require valid uc_admin_token cookie
    const isAdminApiRoute =
        matchesRoute(pathname, ADMIN_API_PREFIXES) ||
        matchesRoute(pathname, ADMIN_API_ROUTES);

    if (isAdminApiRoute) {
        const token = request.cookies.get('uc_admin_token')?.value;
        if (!isValidAdminToken(token)) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }
    }

    const host = (request.headers.get('x-forwarded-host') || request.headers.get('host') || '').toLowerCase().split(':')[0];

    // 1. Old Stone domain -> same page on claytile.in/stone-series (301)
    if (OLD_STONE_HOSTS.includes(host) && (request.method === 'GET' || request.method === 'HEAD')) {
        const target = new URL(`https://claytile.in${isRangeNeutral(pathname) ? pathname : addStonePrefix(stripStonePrefix(pathname))}`);
        searchParams.forEach((v, k) => { if (k !== 'range') target.searchParams.set(k, v); });
        return NextResponse.redirect(target, 301);
    }

    const requestHeaders = new Headers(request.headers);

    if (!isRangeNeutral(pathname) || isStonePath(pathname)) {
        const rangeParam = searchParams.get('range');

        // 2. Legacy ?range= links -> clean URLs (301). Stone always lives under /stone-series.
        const isPageLoad = request.method === 'GET' || request.method === 'HEAD';
        if (isPageLoad && (rangeParam === 'hybrid' || rangeParam === 'clay')) {
            const url = request.nextUrl.clone();
            url.searchParams.delete('range');
            url.pathname = rangeParam === 'hybrid'
                ? addStonePrefix(pathname)
                : stripStonePrefix(pathname);
            return NextResponse.redirect(url, 301);
        }

        // 2b. Built-in Stone products/categories/projects opened at a Clay address
        if (isPageLoad && !isStonePath(pathname) && isBuiltInStonePath(pathname)) {
            const url = request.nextUrl.clone();
            url.pathname = addStonePrefix(pathname);
            return NextResponse.redirect(url, 301);
        }

        // 3. /stone-series/* is served by the same pages in Stone mode
        if (isStonePath(pathname)) {
            requestHeaders.set('x-uc-range', 'hybrid');
            requestHeaders.set('x-uc-path', pathname);
            const url = request.nextUrl.clone();
            url.pathname = stripStonePrefix(pathname);
            return NextResponse.rewrite(url, { request: { headers: requestHeaders } });
        }
    }

    // 4. Everything else is Clay Series
    requestHeaders.set('x-uc-range', 'clay');
    requestHeaders.set('x-uc-path', pathname);

    return NextResponse.next({
        request: {
            headers: requestHeaders,
        },
    });
}

export const config = {
    matcher: '/:path*',
};
