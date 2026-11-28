/**
 * AI Procurement Agent — Auto-contacts manufacturers on behalf of UrbanClay.
 * 
 * Flow:
 * 1. Lead comes in → matching engine finds top manufacturers
 * 2. This agent composes a professional B2B inquiry email
 * 3. Sends via SMTP (Nodemailer) from procurement@urbanclay.in / admin email
 * 4. Tracks outreach in Sanity (procurementInquiry documents)
 * 5. Follow-ups handled by cron job
 * 
 * CRITICAL: Never reveals end client details to manufacturer.
 * UrbanClay is ALWAYS the buyer in manufacturer communication.
 */

import { writeClient } from '@/sanity/lib/write-client'
import { transporter } from '@/lib/email'
import { cleanEnvVar } from '@/lib/env-utils'
import { ManufacturerMatch } from '@/lib/geo-utils'

interface ProcurementRequest {
    leadId: string;
    productName: string;
    quantity: string;
    deliveryCity: string;
    timeline?: string;
    specificRequirements?: string;
}

/**
 * Compose a professional B2B procurement email.
 * UrbanClay is the buyer — zero mention of end client.
 */
function composeProcurementEmail(
    manufacturer: ManufacturerMatch,
    request: ProcurementRequest
): { subject: string; body: string; htmlBody: string } {
    const contactName = manufacturer.manufacturerName;
    const timeline = request.timeline || '15–20 days';

    const subject = `Bulk Inquiry — ${request.productName} | UrbanClay`;

    const body = `Dear ${contactName} Team,

This is from the procurement desk at UrbanClay.

We have a requirement for the following:

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Product:     ${request.productName}
Quantity:    ${request.quantity}
Delivery to: ${request.deliveryCity}
Timeline:    ${timeline}
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
${request.specificRequirements ? `\nSpecific Requirements: ${request.specificRequirements}\n` : ''}
Could you please confirm:
1. Availability — Is this product in stock or how soon can it be produced?
2. Sizes — What sizes/formats are available?
3. Variations — Color options & textures currently in stock?
4. Lead time — Production + dispatch timeline for this quantity?
5. Best price — Rate per sqft for this order volume?
6. Delivery — Can you deliver to ${request.deliveryCity}? Freight charges?

This is for an ongoing project. We expect repeat orders of similar volumes.

Please reply to this email or WhatsApp us at +91-99304-95393.

Regards,
Procurement Team
UrbanClay
urbanclay.in | claytile.in`;

    const htmlBody = `
        <div style="font-family: 'Inter', -apple-system, sans-serif; max-width: 600px; margin: 0 auto; color: #2A1E16;">
            <div style="padding: 32px 0 24px; border-bottom: 2px solid #b45a3c;">
                <h2 style="margin: 0; font-size: 20px; font-weight: 700; color: #2A1E16;">UrbanClay — Procurement Inquiry</h2>
            </div>
            
            <div style="padding: 24px 0;">
                <p style="margin: 0 0 16px; line-height: 1.6;">Dear <strong>${contactName}</strong> Team,</p>
                <p style="margin: 0 0 16px; line-height: 1.6;">This is from the procurement desk at <strong>UrbanClay</strong>.</p>
                <p style="margin: 0 0 24px; line-height: 1.6;">We have a requirement for the following:</p>
                
                <div style="background: #f8f7f5; border-radius: 12px; padding: 20px; margin-bottom: 24px; border-left: 4px solid #b45a3c;">
                    <table style="width: 100%; border-collapse: collapse;">
                        <tr><td style="padding: 6px 0; color: #888; font-size: 12px; text-transform: uppercase; font-weight: 600;">Product</td><td style="padding: 6px 0; font-weight: 600; text-align: right;">${request.productName}</td></tr>
                        <tr><td style="padding: 6px 0; color: #888; font-size: 12px; text-transform: uppercase; font-weight: 600;">Quantity</td><td style="padding: 6px 0; font-weight: 600; text-align: right;">${request.quantity}</td></tr>
                        <tr><td style="padding: 6px 0; color: #888; font-size: 12px; text-transform: uppercase; font-weight: 600;">Delivery To</td><td style="padding: 6px 0; font-weight: 600; text-align: right;">${request.deliveryCity}</td></tr>
                        <tr><td style="padding: 6px 0; color: #888; font-size: 12px; text-transform: uppercase; font-weight: 600;">Timeline</td><td style="padding: 6px 0; font-weight: 600; text-align: right;">${timeline}</td></tr>
                    </table>
                </div>
                
                ${request.specificRequirements ? `<p style="margin: 0 0 24px; line-height: 1.6;"><strong>Specific Requirements:</strong> ${request.specificRequirements}</p>` : ''}
                
                <p style="margin: 0 0 12px; line-height: 1.6; font-weight: 600;">Could you please confirm:</p>
                <ol style="margin: 0 0 24px; padding-left: 20px; line-height: 2;">
                    <li>✅ <strong>Availability</strong> — Is this product in stock?</li>
                    <li>📏 <strong>Sizes</strong> — What sizes/formats are available?</li>
                    <li>🎨 <strong>Variations</strong> — Color options & textures in stock?</li>
                    <li>⏱️ <strong>Lead time</strong> — Production + dispatch timeline?</li>
                    <li>💰 <strong>Best price</strong> — Rate per sqft for this quantity?</li>
                    <li>🚚 <strong>Delivery</strong> — Can you deliver to ${request.deliveryCity}? Freight?</li>
                </ol>
                
                <p style="margin: 0 0 16px; line-height: 1.6;">This is for an ongoing project. We expect <strong>repeat orders</strong> of similar volumes.</p>
                <p style="margin: 0 0 24px; line-height: 1.6;">Please reply to this email or WhatsApp: <strong>+91-99304-95393</strong></p>
            </div>
            
            <div style="padding: 20px 0; border-top: 1px solid #e9e2da;">
                <p style="margin: 0; font-weight: 700; color: #b45a3c;">Procurement Team</p>
                <p style="margin: 4px 0 0; font-size: 14px; color: #666;">UrbanClay | <a href="https://urbanclay.in" style="color: #2A1E16;">urbanclay.in</a> | <a href="https://claytile.in" style="color: #2A1E16;">claytile.in</a></p>
            </div>
        </div>
    `;

    return { subject, body, htmlBody };
}

/**
 * Compose a follow-up email for non-responsive manufacturers.
 */
function composeFollowUpEmail(
    manufacturerName: string,
    productName: string,
    quantity: string,
    followUpNumber: number
): { subject: string; htmlBody: string } {
    const subject = `Follow-up: ${productName} Inquiry | UrbanClay`;
    const htmlBody = `
        <div style="font-family: 'Inter', -apple-system, sans-serif; max-width: 600px; margin: 0 auto; color: #2A1E16;">
            <div style="padding: 24px 0;">
                <p style="margin: 0 0 16px; line-height: 1.6;">Dear <strong>${manufacturerName}</strong> Team,</p>
                <p style="margin: 0 0 16px; line-height: 1.6;">Following up on our inquiry for <strong>${productName}</strong> (${quantity}).</p>
                <p style="margin: 0 0 16px; line-height: 1.6;">Could you please share availability and your best rate? We're finalizing our supplier for this order.</p>
                <p style="margin: 0 0 24px; line-height: 1.6;">A quick reply would be appreciated. You can also WhatsApp us at <strong>+91-99304-95393</strong>.</p>
                <p style="margin: 0; font-weight: 700; color: #b45a3c;">UrbanClay Procurement</p>
            </div>
        </div>
    `;
    return { subject, htmlBody };
}

/**
 * Send procurement inquiry to a single manufacturer.
 * Creates a Sanity document to track the outreach.
 */
export async function sendProcurementInquiry(
    manufacturer: ManufacturerMatch,
    request: ProcurementRequest
): Promise<{ success: boolean; inquiryId?: string; error?: string }> {
    try {
        if (!manufacturer.email) {
            return { success: false, error: `No email for ${manufacturer.manufacturerName}` };
        }

        const { subject, body, htmlBody } = composeProcurementEmail(manufacturer, request);
        const smtpUser = cleanEnvVar(process.env.SMTP_USER);

        // Send the email
        await transporter.sendMail({
            from: `"UrbanClay Procurement" <${smtpUser}>`,
            to: manufacturer.email,
            subject,
            text: body,
            html: htmlBody,
            replyTo: smtpUser || 'procurement@urbanclay.in',
        });

        // Create tracking document in Sanity
        const doc = await writeClient.create({
            _type: 'procurementInquiry',
            lead: { _type: 'reference', _ref: request.leadId },
            manufacturer: { _type: 'reference', _ref: manufacturer.manufacturerId },
            status: 'sent',
            productRequested: request.productName,
            quantityRequested: request.quantity,
            deliveryCity: request.deliveryCity,
            emailSubject: subject,
            emailBody: body,
            sentAt: new Date().toISOString(),
            sentVia: 'email',
            distanceKm: manufacturer.distanceKm,
            matchScore: manufacturer.matchScore,
            estimatedMarginPercent: manufacturer.estimatedMarginPercent,
            landedCostPerUnit: manufacturer.landedCostPerSqft,
            followUpCount: 0,
            maxFollowUps: 2,
            isApproved: false,
        });

        console.log(`📧 Procurement inquiry sent to ${manufacturer.manufacturerName} (${manufacturer.email}) — ID: ${doc._id}`);
        return { success: true, inquiryId: doc._id };
    } catch (error) {
        console.error(`❌ Failed to send inquiry to ${manufacturer.manufacturerName}:`, error);
        return { success: false, error: String(error) };
    }
}

/**
 * Send procurement inquiries to top N manufacturers for a lead.
 */
export async function sendBulkProcurementInquiries(
    matches: ManufacturerMatch[],
    request: ProcurementRequest,
    maxToContact: number = 3
): Promise<{ sent: number; failed: number; inquiryIds: string[] }> {
    const topMatches = matches.slice(0, maxToContact);
    let sent = 0;
    let failed = 0;
    const inquiryIds: string[] = [];

    for (const match of topMatches) {
        const result = await sendProcurementInquiry(match, request);
        if (result.success && result.inquiryId) {
            sent++;
            inquiryIds.push(result.inquiryId);
        } else {
            failed++;
        }
    }

    console.log(`📊 Procurement batch: ${sent} sent, ${failed} failed out of ${topMatches.length}`);
    return { sent, failed, inquiryIds };
}

/**
 * Send follow-up emails for inquiries that haven't received a response.
 * Called by cron job (/api/cron/procurement-followup).
 */
export async function sendProcurementFollowUps(): Promise<{ followed: number; markedNoResponse: number }> {
    const now = new Date();
    const twentyFourHoursAgo = new Date(now.getTime() - 24 * 60 * 60 * 1000);

    // Find all sent inquiries that haven't been replied to
    const pendingInquiries = await writeClient.fetch(`
        *[_type == "procurementInquiry" && status == "sent" && sentAt < $cutoff] {
            _id,
            manufacturer-> { name, email },
            productRequested,
            quantityRequested,
            followUpCount,
            maxFollowUps,
            lastFollowUpAt,
            sentAt
        }
    `, { cutoff: twentyFourHoursAgo.toISOString() });

    let followed = 0;
    let markedNoResponse = 0;
    const smtpUser = cleanEnvVar(process.env.SMTP_USER);

    for (const inquiry of pendingInquiries) {
        const currentFollowUps = inquiry.followUpCount || 0;
        const maxFollowUps = inquiry.maxFollowUps || 2;

        if (currentFollowUps >= maxFollowUps) {
            // Max follow-ups reached — mark as no response
            await writeClient.patch(inquiry._id).set({
                status: 'no_response',
            }).commit();
            markedNoResponse++;
            continue;
        }

        // Check if last follow-up was at least 24hrs ago
        const lastContact = inquiry.lastFollowUpAt || inquiry.sentAt;
        if (new Date(lastContact).getTime() > twentyFourHoursAgo.getTime()) {
            continue; // Too soon for another follow-up
        }

        // Send follow-up
        if (!inquiry.manufacturer?.email) continue;

        try {
            const { subject, htmlBody } = composeFollowUpEmail(
                inquiry.manufacturer.name,
                inquiry.productRequested,
                inquiry.quantityRequested,
                currentFollowUps + 1
            );

            await transporter.sendMail({
                from: `"UrbanClay Procurement" <${smtpUser}>`,
                to: inquiry.manufacturer.email,
                subject,
                html: htmlBody,
                replyTo: smtpUser || 'procurement@urbanclay.in',
            });

            await writeClient.patch(inquiry._id).set({
                followUpCount: currentFollowUps + 1,
                lastFollowUpAt: now.toISOString(),
            }).commit();

            followed++;
            console.log(`🔄 Follow-up #${currentFollowUps + 1} sent to ${inquiry.manufacturer.name}`);
        } catch (error) {
            console.error(`❌ Follow-up failed for ${inquiry.manufacturer?.name}:`, error);
        }
    }

    return { followed, markedNoResponse };
}

/**
 * Parse a manufacturer's response using AI and update the inquiry.
 * Can be called manually from dashboard or via email webhook.
 */
export async function parseManufacturerResponse(
    inquiryId: string,
    rawResponse: string
): Promise<{ success: boolean; parsed?: Record<string, unknown> }> {
    try {
        // Use a simple regex/keyword extraction approach
        // (Avoids OpenAI dependency — can upgrade later if needed)
        const lower = rawResponse.toLowerCase();

        const extractNumber = (patterns: RegExp[]): number | null => {
            for (const p of patterns) {
                const match = lower.match(p);
                if (match) return parseFloat(match[1]);
            }
            return null;
        };

        const parsed = {
            available: !lower.includes('not available') && !lower.includes('out of stock') && !lower.includes('not in stock'),
            pricePerUnit: extractNumber([/₹\s*(\d+)\s*(?:per|\/)\s*sq/i, /rs\.?\s*(\d+)\s*(?:per|\/)\s*sq/i, /(\d+)\s*(?:per|\/)\s*sq\s*ft/i, /rate[:\s]+(?:₹|rs\.?)\s*(\d+)/i]),
            leadTimeDays: extractNumber([/(\d+)\s*(?:days?|working)/i, /lead\s*time[:\s]+(\d+)/i]),
            moq: extractNumber([/moq[:\s]+(\d+)/i, /minimum[:\s]+(\d+)/i]),
            freightIncluded: lower.includes('freight included') || lower.includes('delivery free') || lower.includes('free delivery'),
            freightEstimate: extractNumber([/freight[:\s]+(?:₹|rs\.?)\s*(\d+)/i, /transport[:\s]+(?:₹|rs\.?)\s*(\d+)/i]),
        };

        // Update the Sanity document
        await writeClient.patch(inquiryId).set({
            status: 'replied',
            manufacturerResponse: rawResponse,
            respondedAt: new Date().toISOString(),
            parsedResponse: parsed,
        }).commit();

        return { success: true, parsed };
    } catch (error) {
        console.error('❌ Failed to parse response:', error);
        return { success: false };
    }
}
