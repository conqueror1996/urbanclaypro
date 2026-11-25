import { NextResponse } from 'next/server';
import { createClient } from 'next-sanity';
import { cookies } from 'next/headers';

import { projectId, dataset, apiVersion } from '@/sanity/env';
import { isValidAdminToken } from '@/lib/auth-constants';

const client = createClient({
    projectId,
    dataset,
    apiVersion,
    useCdn: false,
    token: process.env.SANITY_API_TOKEN,
});

export async function POST(request: Request) {
    const cookieStore = await cookies();
    const token = cookieStore.get('uc_admin_token')?.value;
    if (!isValidAdminToken(token)) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    try {
        const body = await request.json();
        const { id, data } = body;

        if (!id || !data) {
            return NextResponse.json({ error: 'Missing ID or Data' }, { status: 400 });
        }

        const result = await client.patch(id).set(data).commit();

        return NextResponse.json({ success: true, result });
    } catch (error: any) {
        console.error('Sanity Update Error:', error);
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}
