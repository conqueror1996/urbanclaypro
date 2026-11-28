import { NextResponse } from 'next/server';
import { discoverSuppliers } from '@/lib/indiamart-discovery';

export const dynamic = 'force-dynamic';

/**
 * POST /api/leads/discover-suppliers
 * 
 * Manually trigger IndiaMART supplier discovery from dashboard.
 * Also called automatically when a serious lead comes in.
 * 
 * Body: {
 *   productName: string,  // e.g. "Cultured Stone Cladding"
 *   city: string,         // e.g. "Pune"
 *   maxResults?: number,  // default 4
 *   leadId?: string,      // optional: link discoveries to a lead
 * }
 */
export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { productName, city, maxResults = 4, leadId } = body;

        if (!productName || !city) {
            return NextResponse.json({ error: 'productName and city are required' }, { status: 400 });
        }

        const result = await discoverSuppliers(productName, city, maxResults, leadId);

        return NextResponse.json({
            success: true,
            suppliersFound: result.suppliers.length,
            savedManufacturerIds: result.savedManufacturerIds,
            source: result.source,
            suppliers: result.suppliers.map(s => ({
                name: s.name,
                location: s.location,
                priceHint: s.priceHint,
                pricePerSqft: s.pricePerSqft,
                indiaMArtUrl: s.indiaMArtUrl,
                source: s.source,
            })),
        });
    } catch (error) {
        console.error('❌ Supplier discovery error:', error);
        return NextResponse.json(
            { error: 'Failed to discover suppliers', details: String(error) },
            { status: 500 }
        );
    }
}
