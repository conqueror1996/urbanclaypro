import { MetadataRoute } from 'next';
import { getProducts, getProjects } from '@/lib/products';
import { getJournalPosts } from '@/lib/journal';
import { client } from '@/sanity/lib/client';
import { hybridClient } from '@/sanity/lib/hybridClient';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const classicUrl = 'https://claytile.in';
    const modernUrl = 'https://urbanclay.in';

    // ── CLASSIC LOOK (claytile.in) ─────────────────────────────────────────────

    const classicRoutes = [
        '',
        '/products',
        '/projects',
        '/our-story',
        '/flexible-brick-tiles',
        '/terracotta-panels',
        '/exposed-brick',
        '/handmade-brick-tiles',
        '/terracotta-jali',
        '/terracotta-tiles-india',
        '/guide',
        '/resources',
        '/journal',
        '/contact',
        '/architects',
        '/comparison',
        '/commercial',
        '/export',
        '/sustainability',
        '/wiki',
        // Priority City Pages (static, always indexed)
        '/mumbai',
        '/delhi',
        '/hyderabad',
        '/bengaluru',
        '/chennai',
        '/maharashtra',
        // Maharashtra hubs
        '/pune',
        '/nagpur',
        '/nashik',
        '/aurangabad',
        // Phase A — New cities (Classic Look)
        '/ahmedabad',
        '/kolkata',
        '/jaipur',
        '/goa',
        '/kochi',
        '/chandigarh',
        '/vizag',
        '/coimbatore',
    ].map((route) => ({
        url: `${classicUrl}${route}`,
        lastModified: new Date().toISOString(),
        changeFrequency: 'weekly' as const,
        priority: route === '' ? 1.0
            : route === '/products' ? 0.9
            : ['/hyderabad', '/bengaluru', '/chennai', '/maharashtra', '/mumbai'].includes(route) ? 0.95
            : ['/pune', '/nagpur', '/nashik', '/aurangabad', '/delhi', '/ahmedabad', '/kolkata'].includes(route) ? 0.90
            : ['/jaipur', '/goa', '/kochi', '/chandigarh', '/vizag', '/coimbatore'].includes(route) ? 0.85
            : 0.8,
    }));

    // Classic Dynamic Products
    const classicProducts = await getProducts();
    const classicProductRoutes = classicProducts.map((product) => ({
        url: `${classicUrl}/products/${product.category?.slug || 'collection'}/${product.slug}`,
        lastModified: new Date().toISOString(),
        changeFrequency: 'monthly' as const,
        priority: 0.7,
    }));

    // Classic Dynamic Projects
    const classicProjects = await getProjects();
    const classicProjectRoutes = classicProjects.map((project) => ({
        url: `${classicUrl}/projects/${project.slug}`,
        lastModified: new Date().toISOString(),
        changeFrequency: 'monthly' as const,
        priority: 0.6,
    }));

    // Dynamic Journals
    const journals = await getJournalPosts();
    const journalRoutes = journals.map((post) => ({
        url: `${classicUrl}/journal/${post.slug}`,
        lastModified: post.publishedAt || new Date().toISOString(),
        changeFrequency: 'monthly' as const,
        priority: 0.7,
    }));

    // Dynamic City Pages (Local SEO Hubs)
    let cityRoutes: MetadataRoute.Sitemap = [];
    try {
        const cities = await client.fetch(`*[_type == "cityPage"]{ "slug": slug.current, "_updatedAt": _updatedAt }`);
        cityRoutes = cities.map((city: any) => ({
            url: `${classicUrl}/${city.slug}`,
            lastModified: city._updatedAt || new Date().toISOString(),
            changeFrequency: 'monthly' as const,
            priority: 0.9,
        }));
    } catch {}

    // ── MODERN LOOK (urbanclay.in) ─────────────────────────────────────────────

    const modernRoutes = [
        '',
        '/products',
        '/projects',
        '/guide',
        '/architects',
        '/systems',
        '/contact',
        '/our-story',
        '/about',
        '/sustainability',
    ].map((route) => ({
        url: `${modernUrl}${route}${route === '' ? '' : ''}`,
        lastModified: new Date().toISOString(),
        changeFrequency: 'weekly' as const,
        priority: route === '' ? 1.0 : route === '/products' ? 0.9 : 0.8,
    }));

    // Modern Dynamic Products
    let modernProductRoutes: MetadataRoute.Sitemap = [];
    try {
        const hybridProducts = await hybridClient.fetch(
            `*[_type == "product" && defined(slug.current)]{ "slug": slug.current, "catSlug": category->slug.current, "_updatedAt": _updatedAt }[0...200]`
        );
        modernProductRoutes = hybridProducts.map((p: any) => ({
            url: `${modernUrl}/products/${p.catSlug || 'collection'}/${p.slug}?range=hybrid`,
            lastModified: p._updatedAt || new Date().toISOString(),
            changeFrequency: 'monthly' as const,
            priority: 0.7,
        }));
    } catch {}

    // Modern Dynamic Projects
    let modernProjectRoutes: MetadataRoute.Sitemap = [];
    try {
        const hybridProjects = await hybridClient.fetch(
            `*[_type == "project" && defined(slug.current)]{ "slug": slug.current, "_updatedAt": _updatedAt }[0...100]`
        );
        modernProjectRoutes = hybridProjects.map((p: any) => ({
            url: `${modernUrl}/projects/${p.slug}?range=hybrid`,
            lastModified: p._updatedAt || new Date().toISOString(),
            changeFrequency: 'monthly' as const,
            priority: 0.6,
        }));
    } catch {}

    // Modern Look — City Pages (urbanclay.in)
    const modernCityRoutes: MetadataRoute.Sitemap = [
        // Phase 1 (complete)
        'mumbai', 'delhi', 'bengaluru', 'hyderabad', 'chennai', 'pune',
        // Phase A (new)
        'ahmedabad', 'kolkata', 'goa',
        // Tier-2 Maharashtra (now hybrid-aware)
        'nagpur', 'nashik', 'aurangabad',
    ].map((city) => ({
        url: `${modernUrl}/${city}`,
        lastModified: new Date().toISOString(),
        changeFrequency: 'weekly' as const,
        priority: 0.9,
    }));

    return [
        // Classic Look — claytile.in
        ...classicRoutes,
        ...classicProductRoutes,
        ...classicProjectRoutes,
        ...journalRoutes,
        ...cityRoutes,
        // Modern Look — urbanclay.in
        ...modernRoutes,
        ...modernCityRoutes,
        ...modernProductRoutes,
        ...modernProjectRoutes,
    ];
}
