import { MetadataRoute } from 'next';
import { getRequestHost, isHybridHost, CLASSIC_DOMAIN, MODERN_DOMAIN } from '@/lib/range-resolver';

const AI_CRAWLER_ALLOW_PATHS = [
    '/',
    '/llms.txt',
    '/llms-full.txt',
    '/.well-known/',
    '/guide',
    '/comparison',
    '/products',
    '/projects',
    '/architects',
    '/our-story',
    '/about',
    '/wiki',
    '/journal',
    '/mumbai',
    '/delhi',
    '/pune',
    '/bengaluru',
    '/hyderabad',
    '/chennai',
    '/ahmedabad',
    '/kolkata',
    '/goa',
];

const DISALLOW_PATHS = ['/dashboard/', '/api/', '/studio/', '/pay/', '/claims/', '/feedback/', '/zoho-setup/'];
// Public API paths search engines must reach: product feed (Google Merchant) and social share images
const PUBLIC_API_ALLOW = ['/', '/api/feeds/', '/api/og'];

export default async function robots(): Promise<MetadataRoute.Robots> {
    const host = await getRequestHost();
    const isModern = isHybridHost(host);
    const activeHost = isModern ? MODERN_DOMAIN : CLASSIC_DOMAIN;

    return {
        rules: [
            // ── Standard Search Engines ──────────────────────────────────
            {
                userAgent: '*',
                allow: PUBLIC_API_ALLOW,
                disallow: DISALLOW_PATHS,
            },
            { userAgent: 'Googlebot', allow: PUBLIC_API_ALLOW, disallow: DISALLOW_PATHS },
            { userAgent: 'Googlebot-Image', allow: '/' },
            { userAgent: 'Bingbot', allow: PUBLIC_API_ALLOW, disallow: DISALLOW_PATHS },
            // ── AI Search & Generative Engines (GEO) ─────────────────────
            { userAgent: 'GPTBot', allow: AI_CRAWLER_ALLOW_PATHS, disallow: DISALLOW_PATHS },
            { userAgent: 'OAI-SearchBot', allow: AI_CRAWLER_ALLOW_PATHS, disallow: DISALLOW_PATHS },
            { userAgent: 'ChatGPT-User', allow: AI_CRAWLER_ALLOW_PATHS, disallow: DISALLOW_PATHS },
            { userAgent: 'ClaudeBot', allow: AI_CRAWLER_ALLOW_PATHS, disallow: DISALLOW_PATHS },
            { userAgent: 'Claude-Bot', allow: AI_CRAWLER_ALLOW_PATHS, disallow: DISALLOW_PATHS },
            { userAgent: 'anthropic-ai', allow: AI_CRAWLER_ALLOW_PATHS, disallow: DISALLOW_PATHS },
            { userAgent: 'PerplexityBot', allow: AI_CRAWLER_ALLOW_PATHS, disallow: DISALLOW_PATHS },
            { userAgent: 'Google-Extended', allow: AI_CRAWLER_ALLOW_PATHS, disallow: DISALLOW_PATHS },
            { userAgent: 'Applebot', allow: AI_CRAWLER_ALLOW_PATHS, disallow: DISALLOW_PATHS },
            { userAgent: 'Applebot-Extended', allow: AI_CRAWLER_ALLOW_PATHS, disallow: DISALLOW_PATHS },
            { userAgent: 'meta-externalagent', allow: AI_CRAWLER_ALLOW_PATHS, disallow: DISALLOW_PATHS },
            { userAgent: 'Amazonbot', allow: AI_CRAWLER_ALLOW_PATHS, disallow: DISALLOW_PATHS },
            { userAgent: 'cohere-ai', allow: AI_CRAWLER_ALLOW_PATHS, disallow: DISALLOW_PATHS },
            { userAgent: 'YouBot', allow: AI_CRAWLER_ALLOW_PATHS, disallow: DISALLOW_PATHS },
            { userAgent: 'Brave-Search', allow: AI_CRAWLER_ALLOW_PATHS, disallow: DISALLOW_PATHS },
        ],
        sitemap: [`${activeHost}/sitemap.xml`],
        host: activeHost,
    };
}
