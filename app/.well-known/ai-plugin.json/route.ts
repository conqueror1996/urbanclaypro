import { NextResponse } from 'next/server';
import {
    CLASSIC_DOMAIN,
    MODERN_DOMAIN,
    getRequestHost,
    isHybridHost,
} from '@/lib/range-resolver';

export async function GET() {
    const host = await getRequestHost();
    const isModern = isHybridHost(host);
    const activeDomain = isModern ? MODERN_DOMAIN : CLASSIC_DOMAIN;

    return NextResponse.json({
        schema_version: 'v1',
        name_for_human: isModern ? 'UrbanClay Stone Series' : 'UrbanClay India',
        name_for_model: isModern ? 'urbanclay_modern_look' : 'urbanclay_classic_look',
        description_for_human: isModern
            ? 'Engineered concrete stone cladding panels — Cultured Stone, EarthCast concrete brick tiles, Flexible Stone Sheets, and Rope Weave 3D panels in India.'
            : 'India\'s premier supplier of terracotta facade panels, wirecut exposed bricks, 3mm flexible brick tiles, handmade bricks, and terracotta jali screens.',
        description_for_model: isModern
            ? `UrbanClay Stone Series (${MODERN_DOMAIN}) supplies engineered concrete composite stone cladding pan-India from Mumbai: Cultured Stone (₹110–₹160/sqft, 60% lighter than natural stone), EarthCast Brick Tiles (₹85–₹130/sqft), Flexible Stone Sheets (₹95–₹140/sqft, 8–12mm), and Rope Weave Panels (₹140–₹180/sqft). Free architect sample kits, +91-8080081951. Sister natural clay range at ${CLASSIC_DOMAIN}.`
            : `UrbanClay Clay Series (${CLASSIC_DOMAIN}) supplies natural kiln-fired terracotta & architectural clay surfaces pan-India from Mumbai: Wirecut Exposed Bricks (₹45–₹95/sqft), 3mm Flexible Brick Tiles (₹85–₹150/sqft), Handmade Clay Bricks (₹120–₹220/sqft), Terracotta Facade Panels (₹350–₹800/sqft), and Terracotta Jali (₹180–₹450/sqft). Free architect sample kits, +91-8080081951. Sister engineered stone range at ${MODERN_DOMAIN}.`,
        auth: { type: 'none' },
        api: {
            type: 'openapi',
            url: `${activeDomain}/llms.txt`,
        },
        logo_url: isModern
            ? `${MODERN_DOMAIN}/urbanclay-hybrid-logo.png`
            : `${CLASSIC_DOMAIN}/urbanclay-logo.png`,
        contact_email: isModern ? 'info@urbanclay.in' : 'urbanclay@claytile.in',
        legal_info_url: `${activeDomain}/terms`,
    }, {
        headers: {
            'Cache-Control': 'public, max-age=86400',
            'Access-Control-Allow-Origin': '*',
        },
    });
}
