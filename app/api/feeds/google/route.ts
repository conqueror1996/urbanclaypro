import { NextResponse } from 'next/server';
import { getProducts } from '@/lib/products';
import { productSeo } from '@/lib/seo-overrides';

/**
 * Google Merchant Center product feed (free Shopping / Google Images product listings).
 * Every item needs a real image, title, description, price that matches the page, and a link.
 * Products without a price on the website are left out (Google rejects "price on request").
 */
const esc = (s: string) => String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function category(slug: string | undefined): string {
    // Google product taxonomy (Hardware > Building Materials ...)
    if (slug?.includes('roof')) return 'Hardware > Building Materials > Roofing > Roofing Shingles & Tiles';
    if (slug?.includes('floor')) return 'Hardware > Building Materials > Flooring & Carpet';
    if (slug?.includes('ceiling')) return 'Hardware > Building Materials > Ceiling Tiles';
    if (slug?.includes('jaali') || slug?.includes('brick') || slug?.includes('exposed')) return 'Hardware > Building Materials > Masonry Supplies > Bricks & Concrete Blocks';
    return 'Hardware > Building Materials > Siding';
}

export async function GET() {
    const products = await getProducts('clay');
    const items = products.map((p: any) => {
        const nums = (p.priceRange || '').match(/\d+/g)?.map(Number).filter((n: number) => n > 0 && n < 100000) || [];
        const image = p.imageUrl || p.images?.[0] || p.variants?.find((v: any) => v.imageUrl)?.imageUrl;
        if (!nums.length || !image) return '';
        const seo = productSeo(p.category?.slug, p.slug);
        const title = (seo?.title || `${p.title} | UrbanClay`).replace(/\s*\|\s*UrbanClay.*$/, '');
        const extra = [p.images?.[1], p.images?.[2], ...(p.variants || []).map((v: any) => v.imageUrl)]
            .filter((u: string | undefined) => u && u !== image).slice(0, 5);
        return `
        <item>
            <g:id>${esc(p.slug)}</g:id>
            <g:title>${esc(`UrbanClay ${title}`)}</g:title>
            <g:description>${esc(seo?.description || p.description || p.title)}</g:description>
            <g:link>https://claytile.in/products/${esc(p.category?.slug || 'collection')}/${esc(p.slug)}</g:link>
            <g:image_link>${esc(image)}</g:image_link>${extra.map((u: string) => `
            <g:additional_image_link>${esc(u)}</g:additional_image_link>`).join('')}
            <g:condition>new</g:condition>
            <g:availability>in_stock</g:availability>
            <g:price>${Math.min(...nums)} INR</g:price>
            <g:brand>UrbanClay</g:brand>
            <g:identifier_exists>no</g:identifier_exists>
            <g:product_type>${esc(p.category?.title || 'Terracotta')}</g:product_type>
            <g:google_product_category>${esc(category(p.category?.slug))}</g:google_product_category>
            <g:material>Terracotta clay</g:material>
        </item>`;
    }).join('');

    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss xmlns:g="http://base.google.com/ns/1.0" version="2.0">
    <channel>
        <title>UrbanClay terracotta and clay cladding products</title>
        <link>https://claytile.in</link>
        <description>Terracotta facade panels, brick cladding tiles, exposed bricks, jaali, roof, ceiling and floor tiles.</description>${items}
    </channel>
</rss>`;

    return new NextResponse(xml, {
        headers: { 'Content-Type': 'application/xml; charset=utf-8', 'Cache-Control': 's-maxage=3600, stale-while-revalidate' },
    });
}
