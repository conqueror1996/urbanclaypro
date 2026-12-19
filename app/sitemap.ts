import { MetadataRoute } from 'next';
import { getProducts, getProjects } from '@/lib/products';
import { getJournalPosts } from '@/lib/journal';
import { JOURNAL_DUPLICATE_OF } from '@/lib/seo-overrides';
import { client } from '@/sanity/lib/client';
import { HYBRID_COLLECTIONS } from '@/lib/hybrid-catalog';
import {
    CLASSIC_DOMAIN,
    MODERN_DOMAIN,
    getRequestHost,
    isHybridHost,
} from '@/lib/range-resolver';

function deduplicateEntries(entries: MetadataRoute.Sitemap): MetadataRoute.Sitemap {
    const seen = new Set<string>();
    const result: MetadataRoute.Sitemap = [];
    for (const entry of entries) {
        if (!seen.has(entry.url)) {
            seen.add(entry.url);
            result.push(entry);
        }
    }
    return result;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const host = await getRequestHost();
    const isModern = isHybridHost(host);
    const now = new Date().toISOString();

    // ── MODERN LOOK (urbanclay.in) ─────────────────────────────────────────────
    if (isModern) {
        const [modernProducts, modernProjects] = await Promise.all([
            getProducts('hybrid'),
            getProjects('hybrid'),
        ]);

        const modernCoreRoutes: MetadataRoute.Sitemap = [
            { route: '', priority: 1.0, freq: 'weekly' as const },
            { route: '/products', priority: 0.95, freq: 'weekly' as const },
            { route: '/guide', priority: 0.9, freq: 'weekly' as const },
            { route: '/architects', priority: 0.9, freq: 'weekly' as const },
            { route: '/comparison', priority: 0.9, freq: 'weekly' as const },
            { route: '/projects', priority: 0.85, freq: 'weekly' as const },
            { route: '/contact', priority: 0.85, freq: 'monthly' as const },
            { route: '/about', priority: 0.8, freq: 'monthly' as const },
            { route: '/our-story', priority: 0.75, freq: 'monthly' as const },
        ].map(({ route, priority, freq }) => ({
            url: `${MODERN_DOMAIN}${route}`,
            lastModified: now,
            changeFrequency: freq,
            priority,
        }));

        const modernCategoryRoutes: MetadataRoute.Sitemap = HYBRID_COLLECTIONS.map((col) => ({
            url: `${MODERN_DOMAIN}/products/${col.slug}`,
            lastModified: now,
            changeFrequency: 'weekly' as const,
            priority: 0.88,
        }));

        const modernProductRoutes: MetadataRoute.Sitemap = modernProducts.map((p) => ({
            url: `${MODERN_DOMAIN}/products/${p.category?.slug || 'cultured-stone'}/${p.slug}`,
            lastModified: now,
            changeFrequency: 'monthly' as const,
            priority: 0.85,
        }));

        const modernProjectRoutes: MetadataRoute.Sitemap = modernProjects.map((p) => ({
            url: `${MODERN_DOMAIN}/projects/${p.slug}`,
            lastModified: now,
            changeFrequency: 'monthly' as const,
            priority: 0.7,
        }));

        const modernCityRoutes: MetadataRoute.Sitemap = [
            'mumbai',
            'delhi',
            'bengaluru',
            'hyderabad',
            'chennai',
            'pune',
            'ahmedabad',
            'kolkata',
            'goa',
            'nagpur',
            'nashik',
            'aurangabad',
        ].map((city) => ({
            url: `${MODERN_DOMAIN}/${city}`,
            lastModified: now,
            changeFrequency: 'weekly' as const,
            priority: 0.9,
        }));

        return deduplicateEntries([
            ...modernCoreRoutes,
            ...modernCategoryRoutes,
            ...modernCityRoutes,
            ...modernProductRoutes,
            ...modernProjectRoutes,
        ]);
    }

    // ── CLASSIC LOOK (claytile.in) ─────────────────────────────────────────────
    const classicRoutes: MetadataRoute.Sitemap = [
        '',
        '/products',
        '/projects',
        '/our-story',
        '/about',
        '/flexible-brick-tiles',
        '/terracotta-panels',
        '/exposed-brick',
        '/handmade-brick-tiles',
        '/terracotta-jali',
        '/terracotta-tiles-india',
        '/guide',
        '/resources',
        '/journal',
        '/journal/architects-guide-terracotta-cladding-bricks',
        '/journal/extruded-vs-wirecut-bricks',
        '/journal/why-bricks-fail-indian-monsoon',
        '/contact',
        '/architects',
        '/comparison',
        '/commercial',
        '/export',
        '/wiki',
        '/mumbai',
        '/delhi',
        '/hyderabad',
        '/bengaluru',
        '/chennai',
        '/maharashtra',
        '/pune',
        '/nagpur',
        '/nashik',
        '/aurangabad',
        '/ahmedabad',
        '/kolkata',
        '/jaipur',
        '/goa',
        '/kochi',
        '/chandigarh',
        '/vizag',
        '/coimbatore',
    ].map((route) => ({
        url: `${CLASSIC_DOMAIN}${route}`,
        lastModified: now,
        changeFrequency: 'weekly' as const,
        priority: route === '' ? 1.0
            : ['/commercial', '/terracotta-panels', '/maharashtra', '/mumbai', '/pune', '/bengaluru', '/hyderabad', '/chennai', '/products'].includes(route) ? 0.96
            : ['/nagpur', '/nashik', '/aurangabad', '/kochi', '/coimbatore', '/vizag', '/flexible-brick-tiles', '/exposed-brick', '/handmade-brick-tiles', '/terracotta-jali', '/terracotta-tiles-india'].includes(route) ? 0.92
            : ['/delhi', '/ahmedabad', '/kolkata'].includes(route) ? 0.88
            : ['/guide', '/comparison', '/architects'].includes(route) ? 0.88
            : ['/jaipur', '/goa', '/chandigarh'].includes(route) ? 0.85
            : 0.78,
    }));

    const [classicProducts, classicProjects, journals] = await Promise.all([
        getProducts('clay'),
        getProjects('clay'),
        getJournalPosts(),
    ]);

    // Only categories that actually contain products. The old hard-coded list sent Google to empty
    // "No products listed" pages and left out the real collections (terracotta-panels, terracotta-jaalis...).
    const realCategorySlugs = Array.from(new Set(classicProducts.map((p) => p.category?.slug).filter((s): s is string => !!s)));
    const classicCategoryRoutes: MetadataRoute.Sitemap = realCategorySlugs.map((slug) => ({
        url: `${CLASSIC_DOMAIN}/products/${slug}`,
        lastModified: now,
        changeFrequency: 'weekly' as const,
        priority: ['terracotta-panels', 'brick-wall-tiles', 'exposed-bricks', 'terracotta-jaalis', 'flexible-brick-tile'].includes(slug) ? 0.9 : 0.85,
    }));

    // Product images in the sitemap so they show in Google Images searches ("terracotta facade panel" etc.)
    const productImages = (p: any): string[] => Array.from(new Set(
        [p.imageUrl, ...(p.images || []), ...((p.variants || []).map((v: any) => v.imageUrl))]
            .filter((u: any): u is string => typeof u === 'string' && u.startsWith('http'))
    )).slice(0, 10) as string[];
    const classicProductRoutes: MetadataRoute.Sitemap = classicProducts.map((product) => ({
        url: `${CLASSIC_DOMAIN}/products/${product.category?.slug || 'collection'}/${product.slug}`,
        lastModified: now,
        changeFrequency: 'monthly' as const,
        priority: ['terracotta-panels', 'brick-wall-tiles', 'flexible-brick-tile', 'terracotta-jaalis', 'exposed-bricks'].includes(product.category?.slug || '') ? 0.85 : 0.8,
        images: productImages(product),
    }));

    const classicProjectRoutes: MetadataRoute.Sitemap = classicProjects.map((project) => ({
        url: `${CLASSIC_DOMAIN}/projects/${project.slug}`,
        lastModified: now,
        changeFrequency: 'monthly' as const,
        priority: 0.65,
    }));

    // Duplicate articles are left out (their canonical points to the fuller article)
    const journalRoutes: MetadataRoute.Sitemap = journals.filter((post) => !JOURNAL_DUPLICATE_OF[post.slug]).map((post) => ({
        url: `${CLASSIC_DOMAIN}/journal/${post.slug}`,
        lastModified: post.publishedAt || now,
        changeFrequency: 'monthly' as const,
        priority: 0.72,
    }));

    // Wiki knowledge routes (KNOWLEDGE_BASE + Sanity wikiArticle)
    // Only real Sanity articles: glossary-only terms redirect elsewhere (see next.config.ts)
    const wikiSlugs = new Set<string>();
    let cityRoutes: MetadataRoute.Sitemap = [];
    try {
        const [cities, wikiDocs] = await Promise.all([
            client.fetch(`*[_type == "cityPage"]{ "slug": slug.current, "_updatedAt": _updatedAt }`),
            client.fetch(`*[_type == "wikiArticle" && defined(slug.current)]{ "slug": slug.current }`),
        ]);
        const REDIRECTED_CITY_SLUGS = new Set(['bangalore']);
        cityRoutes = (cities || []).filter((city: any) => city.slug && !REDIRECTED_CITY_SLUGS.has(city.slug)).map((city: any) => ({
            url: `${CLASSIC_DOMAIN}/${city.slug}`,
            lastModified: city._updatedAt || now,
            changeFrequency: 'monthly' as const,
            priority: 0.85,
        }));
        for (const doc of wikiDocs || []) {
            if (doc.slug) wikiSlugs.add(doc.slug);
        }
    } catch { /* ignore Sanity hiccup */ }

    const wikiRoutes: MetadataRoute.Sitemap = Array.from(wikiSlugs).map((slug) => ({
        url: `${CLASSIC_DOMAIN}/wiki/${slug}`,
        lastModified: now,
        changeFrequency: 'monthly' as const,
        priority: 0.72,
    }));

    return deduplicateEntries([
        ...classicRoutes,
        ...classicCategoryRoutes,
        ...classicProductRoutes,
        ...classicProjectRoutes,
        ...journalRoutes,
        ...wikiRoutes,
        ...cityRoutes,
    ]);
}
