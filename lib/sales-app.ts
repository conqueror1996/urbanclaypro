// Sends a website enquiry to the UrbanClay Sales app (Supabase), so the salesperson's phone gets a
// "call now" alert and an AI call plan within a minute. Uses the public (publishable) key only:
// the database function submit_web_lead() validates the data and decides who gets the lead.

const SALES_APP_URL = process.env.SALES_APP_URL || 'https://ttdqcqzdfpqlonbiftwg.supabase.co';
const SALES_APP_KEY = process.env.SALES_APP_PUBLISHABLE_KEY || 'sb_publishable_aLBHJHcOABKL2G7IG5Uepg_L-pf8ABF';

type WebLead = {
    name?: string;
    phone?: string;
    contact?: string;
    email?: string;
    role?: string;
    firmName?: string;
    city?: string;
    product?: string;
    quantity?: string;
    timeline?: string;
    notes?: string;
    address?: string;
    isSampleRequest?: boolean;
    sampleItems?: unknown[];
};

function sampleText(items?: unknown[]): string | undefined {
    if (!items?.length) return undefined;
    return items
        .map((i: any) => (typeof i === 'string' ? i : i?.name || i?.title || i?.product || ''))
        .filter(Boolean)
        .join(', ')
        .slice(0, 300) || undefined;
}

/** Never throws, never takes longer than 5 seconds: the website form must not depend on it. */
export async function sendToSalesApp(lead: WebLead, form?: string, page?: string): Promise<void> {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 5000);
    try {
        const res = await fetch(`${SALES_APP_URL}/rest/v1/rpc/submit_web_lead`, {
            method: 'POST',
            headers: { apikey: SALES_APP_KEY, 'Content-Type': 'application/json' },
            body: JSON.stringify({
                lead: {
                    ...lead,
                    phone: lead.phone || lead.contact,
                    sampleItems: sampleText(lead.sampleItems),
                    form,
                    page,
                },
            }),
            signal: controller.signal,
        });
        if (!res.ok) console.error('Sales app sync failed:', res.status, (await res.text()).slice(0, 200));
    } catch (err) {
        console.error('Sales app sync failed:', err);
    } finally {
        clearTimeout(timer);
    }
}
