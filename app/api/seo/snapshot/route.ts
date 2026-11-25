
import { NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { writeClient } from '../../../../sanity/lib/write-client';
import { isValidAdminToken } from '@/lib/auth-constants';

export async function POST(req: NextRequest) {
    const cookieStore = await cookies();
    const token = cookieStore.get('uc_admin_token')?.value;
    if (!isValidAdminToken(token)) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    try {
        const body = await req.json();
        const { score, details } = body;

        await writeClient.create({
            _type: 'seoSnapshot',
            date: new Date().toISOString(),
            score,
            details
        });

        return NextResponse.json({ success: true });
    } catch (error: any) {
        console.error('SEO Snapshot Error:', error);
        return NextResponse.json({ success: false, error: 'Internal server error' }, { status: 500 });
    }
}
