import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
    return {
        rules: [
            // ── Standard crawlers ─────────────────────────────────────────
            {
                userAgent: '*',
                allow: '/',
                disallow: ['/dashboard/', '/api/', '/studio/', '/pay/'],
            },
            // ── Google ────────────────────────────────────────────────────
            { userAgent: 'Googlebot',       allow: '/', disallow: ['/dashboard/', '/api/', '/studio/', '/pay/'] },
            { userAgent: 'Googlebot-Image', allow: '/' },
            // ── Bing / Copilot ────────────────────────────────────────────
            { userAgent: 'Bingbot',         allow: '/', disallow: ['/dashboard/', '/api/', '/studio/', '/pay/'] },
            // ── OpenAI / ChatGPT ──────────────────────────────────────────
            { userAgent: 'GPTBot',          allow: ['/', '/llms.txt', '/guide', '/products', '/architects', '/our-story', '/mumbai', '/delhi', '/pune', '/bengaluru', '/hyderabad', '/chennai'] },
            { userAgent: 'ChatGPT-User',    allow: ['/', '/llms.txt'] },
            { userAgent: 'OAI-SearchBot',   allow: ['/', '/llms.txt'] },
            // ── Anthropic / Claude ────────────────────────────────────────
            { userAgent: 'Claude-Bot',      allow: ['/', '/llms.txt'] },
            { userAgent: 'anthropic-ai',    allow: ['/', '/llms.txt'] },
            { userAgent: 'ClaudeBot',       allow: ['/', '/llms.txt'] },
            // ── Perplexity ────────────────────────────────────────────────
            { userAgent: 'PerplexityBot',   allow: ['/', '/llms.txt'] },
            // ── Google Gemini ─────────────────────────────────────────────
            { userAgent: 'Google-Extended', allow: ['/', '/llms.txt'] },
            // ── Meta AI ───────────────────────────────────────────────────
            { userAgent: 'meta-externalagent', allow: ['/', '/llms.txt'] },
            // ── Cohere ────────────────────────────────────────────────────
            { userAgent: 'cohere-ai',       allow: ['/', '/llms.txt'] },
            // ── You.com ───────────────────────────────────────────────────
            { userAgent: 'YouBot',          allow: ['/', '/llms.txt'] },
            // ── Brave AI ─────────────────────────────────────────────────
            { userAgent: 'Brave-Search',    allow: ['/', '/llms.txt'] },
            // ── Apple Intelligence ────────────────────────────────────────
            { userAgent: 'Applebot',        allow: ['/', '/llms.txt'] },
            { userAgent: 'Applebot-Extended', allow: ['/', '/llms.txt'] },
        ],
        // Both domains point to same app — list both sitemaps
        sitemap: [
            'https://claytile.in/sitemap.xml',
            'https://urbanclay.in/sitemap.xml',
        ],
        host: 'https://claytile.in',
    };
}
