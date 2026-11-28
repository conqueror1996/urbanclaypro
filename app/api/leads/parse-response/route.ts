import { NextResponse } from 'next/server';
import { parseManufacturerResponse } from '@/lib/procurement-agent';

export const dynamic = 'force-dynamic';

/**
 * POST /api/leads/parse-response
 * 
 * Parses a manufacturer's raw response and updates the procurement inquiry.
 * Called from the dashboard when admin pastes a manufacturer reply.
 * 
 * Body: { inquiryId: string, rawResponse: string }
 */
export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { inquiryId, rawResponse } = body;

        if (!inquiryId || !rawResponse) {
            return NextResponse.json({ error: 'inquiryId and rawResponse are required' }, { status: 400 });
        }

        const result = await parseManufacturerResponse(inquiryId, rawResponse);

        return NextResponse.json({
            success: result.success,
            parsed: result.parsed,
        });
    } catch (error) {
        console.error('❌ Parse response error:', error);
        return NextResponse.json(
            { error: 'Failed to parse response', details: String(error) },
            { status: 500 }
        );
    }
}
