'use server';

import { writeClient } from '@/sanity/lib/write-client';
import { client } from '@/sanity/lib/client';
import nodemailer from 'nodemailer';

// ============================================================================
// SMTP Transport
// ============================================================================
const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'smtp.gmail.com',
    port: parseInt(process.env.SMTP_PORT || '587'),
    secure: process.env.SMTP_SECURE === 'true',
    auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
    },
});

// ============================================================================
// TYPES
// ============================================================================
export interface ArchitectLead {
    _id: string;
    name: string;
    firmName: string;
    email: string;
    phone?: string;
    city: string;
    status: string;
    opens: number;
    lastOpenedAt?: string;
    hasRequestedSample?: boolean;
    convertedAt?: string;
    scrapedAt: string;
    sourceUrl?: string;
    tags?: string[];
    campaignId?: string;
}

export interface Campaign {
    _id: string;
    name: string;
    subject: string;
    templateType: string;
    status: string;
    recipientIds: string[];
    recipientCount: number;
    sentCount: number;
    openCount: number;
    clickCount: number;
    replyCount: number;
    conversionCount: number;
    targetCities: string[];
    sentAt?: string;
    scheduledFor?: string;
    createdAt: string;
    emailBodyHtml?: string;
    notes?: string;
}

export interface CampaignStats {
    totalCampaigns: number;
    totalSent: number;
    totalOpens: number;
    totalConversions: number;
    avgOpenRate: number;
    avgConversionRate: number;
    recentCampaigns: Campaign[];
}

// ============================================================================
// LEAD MANAGEMENT
// ============================================================================
export async function FetchLeads(filters?: {
    city?: string;
    status?: string;
    search?: string;
    limit?: number;
    offset?: number;
}) {
    try {
        let query = `*[_type == "architectLead"`;
        const params: Record<string, string | number> = {};

        if (filters?.city && filters.city !== 'all') {
            query += ` && city == $city`;
            params.city = filters.city;
        }
        if (filters?.status && filters.status !== 'all') {
            query += ` && status == $status`;
            params.status = filters.status;
        }
        if (filters?.search) {
            query += ` && (firmName match $search || name match $search || email match $search)`;
            params.search = `*${filters.search}*`;
        }

        query += `] | order(scrapedAt desc)`;

        // Count total before pagination
        const countQuery = query.replace('] | order(scrapedAt desc)', ']');
        const total = await client.fetch(`count(${countQuery})`, params);

        if (filters?.offset !== undefined && filters?.limit !== undefined) {
            query += `[${filters.offset}...${filters.offset + filters.limit}]`;
        }

        const leads = await client.fetch(query, params);
        const cities = await client.fetch(`array::unique(*[_type == "architectLead"].city)`);

        return { success: true, leads, total, cities: cities || [] };
    } catch (err: any) {
        console.error('FetchLeads error:', err);
        return { success: false, leads: [], total: 0, cities: [], error: err.message };
    }
}

export async function UpdateLeadStatus(leadId: string, status: string) {
    try {
        await writeClient.patch(leadId).set({ status }).commit();
        return { success: true };
    } catch (err: any) {
        return { success: false, error: err.message };
    }
}

export async function DeleteLeads(leadIds: string[]) {
    try {
        for (const id of leadIds) {
            await writeClient.delete(id);
        }
        return { success: true, count: leadIds.length };
    } catch (err: any) {
        return { success: false, error: err.message };
    }
}

export async function TagLeads(leadIds: string[], tags: string[]) {
    try {
        for (const id of leadIds) {
            await writeClient.patch(id).set({ tags }).commit();
        }
        return { success: true };
    } catch (err: any) {
        return { success: false, error: err.message };
    }
}

export async function ImportLeadsCSV(csvData: string) {
    try {
        const lines = csvData.trim().split('\n');
        const headers = lines[0].split(',').map(h => h.trim().toLowerCase());
        const leads: any[] = [];

        for (let i = 1; i < lines.length; i++) {
            const values = lines[i].split(',').map(v => v.trim());
            const row: Record<string, string> = {};
            headers.forEach((h, idx) => {
                row[h] = values[idx] || '';
            });

            if (!row.email) continue;

            leads.push({
                _type: 'architectLead',
                name: row.name || row.contact || 'Unknown',
                firmName: row.firm || row.firmname || row.company || row.name || 'Unknown Firm',
                email: row.email,
                phone: row.phone || row.mobile || '',
                city: row.city || row.location || '',
                status: 'new',
                scrapedAt: new Date().toISOString(),
                sourceUrl: row.website || row.url || '',
            });
        }

        // De-duplicate by email
        const existing = await client.fetch(
            `*[_type == "architectLead" && email in $emails].email`,
            { emails: leads.map(l => l.email) }
        );
        const existingSet = new Set(existing as string[]);
        const newLeads = leads.filter(l => !existingSet.has(l.email));

        for (const lead of newLeads) {
            await writeClient.create(lead);
        }

        return {
            success: true,
            imported: newLeads.length,
            skipped: leads.length - newLeads.length,
            total: leads.length
        };
    } catch (err: any) {
        return { success: false, error: err.message };
    }
}

// ============================================================================
// CAMPAIGN MANAGEMENT
// ============================================================================
export async function CreateCampaign(data: {
    name: string;
    subject: string;
    templateType: string;
    recipientIds: string[];
    targetCities: string[];
    emailBodyHtml: string;
    notes?: string;
}) {
    try {
        const campaign = await writeClient.create({
            _type: 'campaign',
            name: data.name,
            subject: data.subject,
            templateType: data.templateType,
            status: 'draft',
            recipientIds: data.recipientIds,
            recipientCount: data.recipientIds.length,
            sentCount: 0,
            openCount: 0,
            clickCount: 0,
            replyCount: 0,
            conversionCount: 0,
            targetCities: data.targetCities,
            createdAt: new Date().toISOString(),
            emailBodyHtml: data.emailBodyHtml,
            notes: data.notes || '',
        });
        return { success: true, campaignId: campaign._id };
    } catch (err: any) {
        return { success: false, error: err.message };
    }
}

export async function FetchCampaigns() {
    try {
        const campaigns = await client.fetch(`
            *[_type == "campaign"] | order(createdAt desc) {
                _id, name, subject, templateType, status,
                recipientCount, sentCount, openCount, clickCount, replyCount, conversionCount,
                targetCities, sentAt, scheduledFor, createdAt, notes
            }
        `);
        return { success: true, campaigns: campaigns || [] };
    } catch (err: any) {
        return { success: false, campaigns: [], error: err.message };
    }
}

export async function FetchCampaignStats(): Promise<CampaignStats> {
    try {
        const campaigns: Campaign[] = await client.fetch(`
            *[_type == "campaign"] | order(createdAt desc) {
                _id, name, subject, templateType, status,
                recipientCount, sentCount, openCount, clickCount, replyCount, conversionCount,
                targetCities, sentAt, createdAt
            }
        `);

        const sentCampaigns = campaigns.filter(c => c.status === 'sent');
        const totalSent = sentCampaigns.reduce((a, c) => a + (c.sentCount || 0), 0);
        const totalOpens = sentCampaigns.reduce((a, c) => a + (c.openCount || 0), 0);
        const totalConversions = sentCampaigns.reduce((a, c) => a + (c.conversionCount || 0), 0);

        return {
            totalCampaigns: campaigns.length,
            totalSent,
            totalOpens,
            totalConversions,
            avgOpenRate: totalSent > 0 ? Math.round((totalOpens / totalSent) * 100) : 0,
            avgConversionRate: totalSent > 0 ? parseFloat(((totalConversions / totalSent) * 100).toFixed(1)) : 0,
            recentCampaigns: campaigns.slice(0, 5),
        };
    } catch (err) {
        return {
            totalCampaigns: 0,
            totalSent: 0,
            totalOpens: 0,
            totalConversions: 0,
            avgOpenRate: 0,
            avgConversionRate: 0,
            recentCampaigns: [],
        };
    }
}

// ============================================================================
// EMAIL SENDING
// ============================================================================
function createTextVersion(html: string): string {
    return html
        .replace(/<style[^>]*>[\s\S]*?<\/style>/gi, '')
        .replace(/<br\s*\/?>/gi, '\n')
        .replace(/<\/p>/gi, '\n\n')
        .replace(/<[^>]*>/g, '')
        .replace(/&nbsp;/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();
}

export async function SendCampaignEmail(
    recipientIds: string[],
    subject: string,
    bodyHtml: string,
    campaignName?: string
) {
    if (!process.env.SMTP_USER) {
        return { success: false, error: 'SMTP Config Missing' };
    }

    // Create campaign record
    let campaignId: string | undefined;
    if (campaignName) {
        const campaign = await writeClient.create({
            _type: 'campaign',
            name: campaignName,
            subject,
            templateType: 'custom',
            status: 'sending',
            recipientIds,
            recipientCount: recipientIds.length,
            sentCount: 0,
            openCount: 0,
            clickCount: 0,
            replyCount: 0,
            conversionCount: 0,
            createdAt: new Date().toISOString(),
            emailBodyHtml: bodyHtml,
        });
        campaignId = campaign._id;
    }

    const recipients = await client.fetch(
        `*[_id in $ids]{_id, email, firmName, name}`,
        { ids: recipientIds }
    );

    const textVersion = createTextVersion(bodyHtml);
    const BATCH_SIZE = 3;
    let sentCount = 0;

    for (let i = 0; i < recipients.length; i += BATCH_SIZE) {
        const batch = recipients.slice(i, i + BATCH_SIZE);

        await Promise.all(
            batch.map(async (recipient: any) => {
                if (!recipient.email) return;
                try {
                    let absoluteBodyHtml = bodyHtml.replace(
                        /src="\/images\//g,
                        'src="https://claytile.in/images/'
                    );

                    // Replace placeholders
                    absoluteBodyHtml = absoluteBodyHtml
                        .replace(/\{firmName\}/g, recipient.firmName || 'Architect')
                        .replace(/\{name\}/g, recipient.name || 'Architect')
                        .replace(/TRACKING_ID/g, recipient._id);

                    const trackingUrl = `https://claytile.in/api/static/icon?uid=${recipient._id}${campaignId ? `&cid=${campaignId}` : ''}`;
                    const htmlWithPixel = `${absoluteBodyHtml}<img src="${trackingUrl}" width="1" height="1" style="display:none;" alt="" />`;

                    await transporter.sendMail({
                        from: `"UrbanClay Studio" <${process.env.SMTP_USER}>`,
                        to: recipient.email,
                        subject,
                        html: htmlWithPixel,
                        text: textVersion,
                        headers: { 'X-Entity-Ref-ID': recipient._id },
                    });

                    await writeClient.patch(recipient._id).set({
                        status: 'contacted',
                        campaignId: campaignId || undefined,
                    }).commit();

                    sentCount++;
                } catch (err) {
                    console.error(`Failed to send to ${recipient.email}`, err);
                }
            })
        );

        if (i + BATCH_SIZE < recipients.length) {
            const delay = Math.floor(Math.random() * 5000 + 5000);
            await new Promise(resolve => setTimeout(resolve, delay));
        }
    }

    // Update campaign record
    if (campaignId) {
        await writeClient.patch(campaignId).set({
            status: 'sent',
            sentCount,
            sentAt: new Date().toISOString(),
        }).commit();
    }

    return { success: true, count: sentCount, campaignId };
}

export async function SendTestEmail(toEmail: string, subject: string, bodyHtml: string) {
    if (!process.env.SMTP_USER) return { success: false, error: 'SMTP Config Missing' };

    try {
        const textVersion = createTextVersion(bodyHtml);
        let absoluteBodyHtml = bodyHtml.replace(
            /src="\/images\//g,
            'src="https://claytile.in/images/'
        );
        absoluteBodyHtml = absoluteBodyHtml
            .replace(/\{firmName\}/g, 'Test Studio')
            .replace(/\{name\}/g, 'Test Architect')
            .replace(/TRACKING_ID/g, 'test-preview');

        await transporter.sendMail({
            from: `"UrbanClay Test" <${process.env.SMTP_USER}>`,
            to: toEmail,
            subject: `[TEST] ${subject}`,
            html: absoluteBodyHtml,
            text: textVersion,
        });

        return { success: true };
    } catch (error: any) {
        return { success: false, error: error.message };
    }
}

// ============================================================================
// AI EMAIL GENERATION (using OpenAI)
// ============================================================================
export async function GenerateAIEmail(prompt: string, context?: {
    templateType?: string;
    targetAudience?: string;
    productFocus?: string;
}) {
    try {
        const OpenAI = (await import('openai')).default;
        const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

        const systemPrompt = `You are an expert B2B email copywriter for UrbanClay, a premium terracotta and clay tile manufacturer in India. 
Your emails target architects, interior designers, and developers.
Rules:
- Keep it professional but warm
- Max 200 words for the body
- Include a clear CTA (sample kit request or catalog link)
- Never use banned words: "timeless", "legacy", "visionary", "transform", "curated"
- Focus on specifics: ₹40/sqft starting, zero efflorescence, 90% lighter than stone
- Always position UrbanClay as the manufacturer (we ARE the manufacturer)
- Sign off as "UrbanClay Team"

Output format: Return ONLY a JSON object with "subject" and "body" keys. The body should be plain text with line breaks.`;

        const userPrompt = `${prompt}
${context?.templateType ? `Template type: ${context.templateType}` : ''}
${context?.targetAudience ? `Target audience: ${context.targetAudience}` : ''}
${context?.productFocus ? `Product focus: ${context.productFocus}` : ''}`;

        const completion = await openai.chat.completions.create({
            model: 'gpt-4',
            messages: [
                { role: 'system', content: systemPrompt },
                { role: 'user', content: userPrompt },
            ],
            temperature: 0.7,
            response_format: { type: 'json_object' },
        });

        const content = completion.choices[0].message.content || '{}';
        const parsed = JSON.parse(content);

        return {
            success: true,
            subject: parsed.subject || 'Collaboration with UrbanClay',
            body: parsed.body || '',
        };
    } catch (err: any) {
        return {
            success: false,
            error: err.message,
            subject: '',
            body: '',
        };
    }
}

// ============================================================================
// SCRAPER (Real + Fallback)
// ============================================================================
export async function ScrapeArchitects(city: string) {
    if (!city) return { success: false, error: 'City is required', leads: [], count: 0 };

    try {
        const { RealArchitectScraper } = await import('@/app/actions/scrape-architects');
        const result = await RealArchitectScraper(city);
        return result;
    } catch (err: any) {
        return { success: false, error: err.message, leads: [], count: 0 };
    }
}

// Legacy export for backward compatibility
export async function ImportLeads(city: string) {
    return ScrapeArchitects(city);
}
