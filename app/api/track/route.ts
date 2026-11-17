import { NextRequest, NextResponse } from 'next/server';

/**
 * Footprint tracking endpoint.
 * 
 * DISABLED: Sanity document quota exceeded — every call was returning 500.
 * Google Analytics (GA4) is now the primary tracking source.
 * 
 * To re-enable: upgrade Sanity plan at sanity.io/manage, then
 * uncomment the writeClient.create() call below.
 */
export async function POST(req: NextRequest) {
    // Silently accept the request without writing to Sanity
    // This prevents 500 errors flooding the console on every page load
    return NextResponse.json({ success: true });
}
