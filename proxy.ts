import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { isValidAdminToken } from '@/lib/auth-constants';

// List of aggressive bots to block from SERVER access entirely
// We permit Google, Bing, DuckDuckGo, Twitter, etc.
const BAD_BOTS = [
    'bytespider',       // Aggressive TikTok scraper
    'gptbot',           // OpenAI scraper (optional, saves bandwidth)
    'dotbot',           // Mozilla crawler that can be spammy
    'semrushbot',       // SEO tools (heavy load)
    'ahrefsbot',        // SEO tools (heavy load)
    'mj12bot',          // Majestic SEO
    'petalbot',         // Huawei search
    'seznambot',        // Czech search engine (often irrelevant for India)
    'python',           // Generic scripts
    'curl',             // CLI tools
    'wget'              // CLI tools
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
];

function matchesRoute(pathname: string, routes: string[]): boolean {
    return routes.some(
        route => pathname === route || pathname.startsWith(`${route}/`)
    );
}

/**
 * Proxy function (formerly Middleware)
 * Next.js 16+ convention for request interception.
 */
export function proxy(request: NextRequest) {
    const userAgent = request.headers.get('user-agent')?.toLowerCase() || '';

    // Check if the user agent matches any bad bot
    const isBadBot = BAD_BOTS.some(bot => userAgent.includes(bot));

    if (isBadBot) {
        // Return 403 Forbidden without processing the page (Saves CPU/Memory)
        return new NextResponse('Access Denied: Automated access is restricted.', { status: 403 });
    }

    const { pathname } = request.nextUrl;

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
    // Public APIs (/api/feedback/submit, /api/feeds/google, /api/track, /api/leads/indiamart, /api/static/*),
    // /dashboard/* (handled by client layout), and public pages are skipped.
    const isAdminApiRoute =
        matchesRoute(pathname, ADMIN_API_PREFIXES) ||
        matchesRoute(pathname, ADMIN_API_ROUTES);

    if (isAdminApiRoute) {
        const token = request.cookies.get('uc_admin_token')?.value;
        if (!isValidAdminToken(token)) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }
    }

    return NextResponse.next();
}

// Run on all routes
export const config = {
    matcher: '/:path*',
};
