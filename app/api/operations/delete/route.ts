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
        const { id } = body;

        if (!id) {
            return NextResponse.json({ error: 'Missing ID' }, { status: 400 });
        }

        await client.delete(id);

        return NextResponse.json({ success: true });
    } catch (error: any) {
        console.error('Sanity Delete Error:', error);
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}
