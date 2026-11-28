import { NextResponse } from 'next/server';
import { sendProcurementFollowUps } from '@/lib/procurement-agent';

export const dynamic = 'force-dynamic';

/**
 * POST /api/cron/procurement-followup
 * 
 * Cron job that runs every 12 hours.
 * Sends follow-up emails to manufacturers who haven't responded.
 * Max 2 follow-ups per inquiry, then marks as 'no_response'.
 * 
 * Requires: Authorization: Bearer {CRON_SECRET}
 */
export async function POST(request: Request) {
    try {
        const authHeader = request.headers.get('authorization');
        const cronSecret = process.env.CRON_SECRET;

        if (authHeader !== `Bearer ${cronSecret}`) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        console.log('🔄 Running procurement follow-up cron...');
        const result = await sendProcurementFollowUps();

        return NextResponse.json({
            success: true,
            ...result,
            message: `Follow-ups sent: ${result.followed}, Marked no-response: ${result.markedNoResponse}`,
        });
    } catch (error) {
        console.error('❌ Procurement follow-up cron error:', error);
        return NextResponse.json(
            { error: 'Follow-up cron failed', details: String(error) },
            { status: 500 }
        );
    }
}
