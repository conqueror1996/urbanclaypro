import { cache } from 'react';

/**
 * Writes structured data (JSON-LD) for Google, cleaned so a page never sends conflicting data:
 *  - one FAQPage per page (Google reports duplicates as errors), one Organization / WebSite
 *  - HowTo dropped (Google stopped showing it in 2023)
 *  - a LocalBusiness is only our real office (Chembur, 400071). City pages described "branches" that
 *    don't exist; those become a Service with the city as the area served.
 * Dedupe is per request on the server (React cache); in client components it simply cleans each item.
 */
const pageState = cache(() => ({ seen: new Set<string>() }));
const ORG_ID = 'https://claytile.in/#organization';

function typesOf(o: any): string[] { return ([] as string[]).concat(o?.['@type'] || []); }

function isRealOffice(o: any): boolean {
    return /400071|chembur/i.test(JSON.stringify(o?.address || ''));
}

function clean(item: any, seen: Set<string>): any | null {
    if (!item || typeof item !== 'object') return item;
    if (Array.isArray(item['@graph'])) {
        const graph = item['@graph'].map((g: any) => clean(g, seen)).filter(Boolean);
        return graph.length ? { ...item, '@graph': graph } : null;
    }
    const t = typesOf(item);
    if (t.includes('HowTo')) return null;
    if (t.includes('FAQPage')) {
        if (seen.has('FAQPage')) return null;
        seen.add('FAQPage');
        return item;
    }
    if (t.some((x) => /LocalBusiness|Store/.test(x))) {
        if (isRealOffice(item)) {
            if (seen.has('HQ')) return null;
            seen.add('HQ');
            return item;
        }
        const areas = item.areaServed || item.address?.addressLocality || undefined;
        return {
            '@context': item['@context'] || 'https://schema.org',
            '@type': 'Service',
            name: item.name,
            description: item.description,
            url: item.url,
            image: item.image,
            serviceType: 'Terracotta and clay cladding supply',
            areaServed: areas,
            provider: { '@id': ORG_ID },
        };
    }
    for (const k of ['Organization', 'WebSite']) {
        if (t.includes(k)) {
            const key = `${k}:${item['@id'] || ''}`;
            if (seen.has(key) || seen.has(`${k}:`)) return null;
            seen.add(key);
            return item;
        }
    }
    return item;
}

export default function JsonLd({ data }: { data: Record<string, any> | Record<string, any>[] }) {
    let seen: Set<string>;
    try { seen = pageState().seen; } catch { seen = new Set(); }
    const items = (Array.isArray(data) ? data : [data]).map((d) => clean(d, seen)).filter(Boolean);
    return (
        <>
            {items.map((item, i) => (
                <script key={`jsonld-${i}`} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(item) }} />
            ))}
        </>
    );
}
