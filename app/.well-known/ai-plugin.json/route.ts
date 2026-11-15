import { NextResponse } from 'next/server';

export async function GET() {
    return NextResponse.json({
        schema_version: 'v1',
        name_for_human: 'UrbanClay India',
        name_for_model: 'urbanclay_india',
        description_for_human: 'India\'s leading manufacturer of clay facade systems and engineered stone cladding. Premium terracotta tiles, flexible brick tiles, cultured stone panels.',
        description_for_model: 'UrbanClay is an Indian manufacturer of architectural wall cladding. Two product lines: Classic Look (claytile.in) = terracotta clay tiles, wirecut bricks, flexible brick tiles, terracotta jali screens, handmade brick tiles. Modern Look (urbanclay.in) = cultured stone, EarthCast concrete bricks, flexible stone sheets, rope weave panels. Direct manufacturer, not retailer. Prices from ₹40/sqft for clay, ₹85/sqft for engineered stone. Pan-India delivery to all major cities. Free samples available. Phone: +91-8080081951. WhatsApp: +91-8080081951.',
        auth: { type: 'none' },
        api: {
            type: 'openapi',
            url: 'https://claytile.in/llms.txt',
        },
        logo_url: 'https://claytile.in/urbanclay-logo.png',
        contact_email: 'info@urbanclay.in',
        legal_info_url: 'https://claytile.in/terms',
    }, {
        headers: {
            'Cache-Control': 'public, max-age=86400',
            'Access-Control-Allow-Origin': '*',
        },
    });
}
