
import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { CITIES, type CityData } from '../../../../lib/locations';
import { writeClient } from '../../../../sanity/lib/write-client';
import { isValidAdminToken } from '@/lib/auth-constants';

export async function GET() {
    const cookieStore = await cookies();
    const token = cookieStore.get('uc_admin_token')?.value;
    if (!isValidAdminToken(token)) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    console.log('Starting City Migration via API...');

    const results = [];

    for (const [slug, cityData] of Object.entries(CITIES)) {
        const data = cityData as CityData;

        const doc = {
            _type: 'cityPage',
            _id: `city-${slug}`, // Deterministic ID
            name: data.name,
            slug: { _type: 'slug', current: slug },
            region: data.region,
            metaTitle: data.metaTitle,
            metaDescription: data.metaDescription,
            heroTitle: data.heroTitle,
            heroSubtitle: data.heroSubtitle,
            climateAdvice: data.climateAdvice,
            areasServed: data.areasServed,
            popularProducts: data.popularProducts
        };

        try {
            await writeClient.createOrReplace(doc);
            results.push({ city: data.name, status: 'migrated' });
        } catch (e: any) {
            console.error(`❌ Failed to migrate ${data.name}:`, e.message);
            results.push({ city: data.name, status: 'failed', error: 'Internal server error' });
        }
    }

    return NextResponse.json({ success: true, results });
}
