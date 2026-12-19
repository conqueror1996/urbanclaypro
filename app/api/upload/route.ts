import { NextRequest, NextResponse } from 'next/server';
import { getSanityWriteClient } from '@/sanity/lib/write-client';
import { isValidAdminToken } from '@/lib/auth-constants';

export async function POST(req: NextRequest) {
    // 1. Auth Check
    const token = req.cookies.get('uc_admin_token')?.value;
    if (!isValidAdminToken(token)) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    try {
        const formData = await req.formData();
        const file = formData.get('file') as File;
        const range = (formData.get('range') as 'clay' | 'hybrid') || 'clay';

        // Initialize Sanity client at runtime
        const client = getSanityWriteClient(range);

        if (!file) {
            console.error("Upload Route: No file in formData");
            return NextResponse.json({ error: 'No file provided' }, { status: 400 });
        }

        console.log(`Upload Route: Received file ${file.name}, size ${file.size}, type ${file.type} | Range: ${range}`);

        const buffer = await file.arrayBuffer();
        const assetType = file.type.startsWith('image/') ? 'image' : 'file';

        console.log(`Upload Route: Uploading to Sanity...`);
        const asset = await client.assets.upload(assetType, Buffer.from(buffer), {
            filename: file.name
        });

        console.log(`Upload Route: Upload success, asset ID: ${asset._id}`);

        return NextResponse.json({
            success: true,
            asset: {
                _id: asset._id,
                url: asset.url
            }
        });

    } catch (error: unknown) {
        const errObj = error as {
            message?: string;
            statusCode?: number;
            response?: { body?: { error?: { reason?: string; description?: string }; message?: string } };
        };
        const sanityReason =
            errObj?.response?.body?.error?.reason ||
            errObj?.response?.body?.error?.description ||
            errObj?.response?.body?.message;
        const message = sanityReason || errObj?.message || 'Upload Failed';
        const status = errObj?.statusCode && errObj.statusCode >= 400 && errObj.statusCode < 600
            ? errObj.statusCode
            : 500;

        console.error('Upload API Route Exception:', message, error);
        return NextResponse.json({
            error: 'Upload Failed',
            message,
        }, { status });
    }
}
