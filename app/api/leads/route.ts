import { NextResponse } from 'next/server'
import { submitLead } from '@/app/actions/submit-lead'

// Used by components/LeadCapture.tsx (city pages). Before this route existed, those enquiries were lost.
export async function POST(req: Request) {
    let body: any
    try {
        body = await req.json()
    } catch {
        return NextResponse.json({ success: false, error: 'Invalid request' }, { status: 400 })
    }
    const result = await submitLead({
        name: body.name || '',
        phone: body.phone || '',
        email: body.email || '',
        city: body.city || '',
        role: 'Other',
        product: body.category || 'General Inquiry',
        quantity: body.estimatedSqft ? `${body.estimatedSqft} sq ft` : '',
        notes: [body.projectType && `Project type: ${body.projectType}`, 'Asked for the local price list / sample box']
            .filter(Boolean).join('. '),
        source: body.source || 'City page price list form',
    })
    return NextResponse.json(result, { status: result.success ? 200 : 400 })
}
