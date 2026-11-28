import nodemailer from 'nodemailer';
import { getTrackingLink } from '@/lib/utils';
import { EMAIL_STYLES, EMAIL_SIGNATURE, EMAIL_FOOTER } from './email-constants';

import { cleanEnvVar } from './env-utils';

export const transporter = nodemailer.createTransport({
    host: cleanEnvVar(process.env.SMTP_HOST, 'smtp.gmail.com'),
    port: parseInt(cleanEnvVar(process.env.SMTP_PORT, '587')),
    secure: cleanEnvVar(process.env.SMTP_SECURE) === 'true',
    auth: {
        user: cleanEnvVar(process.env.SMTP_USER),
        pass: cleanEnvVar(process.env.SMTP_PASS),
    },
});

// Verify connection configuration
transporter.verify(function (error, success) {
    if (error) {
        console.error('❌ SMTP Connection Error:', error);
    } else {
        console.log('✅ SMTP Server is ready to take messages');
    }
});

function wrapEmailTemplate(content: string, title: string = 'Update from UrbanClay') {
    return `
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset="utf-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=Inter:wght@400;600;700&display=swap" rel="stylesheet">
        </head>
        <body style="margin: 0; padding: 0; background-color: #fcfaf9; font-family: 'Inter', sans-serif; -webkit-font-smoothing: antialiased;">
            <div style="padding: 40px 0;">
                <div style="max-width: 600px; margin: 0 auto; background-color: #ffffff; border-radius: 24px; overflow: hidden; box-shadow: 0 20px 50px rgba(0,0,0,0.05); border: 1px solid #f0f0f0;">
                    <!-- Header with Logo -->
                    <div style="padding: 40px; text-align: center; background-color: #2A1E16;">
                        <img src="https://claytile.in/urbanclay-logo.png" alt="UrbanClay" width="140" style="display: block; margin: 0 auto;" />
                    </div>

                    <!-- Main Body -->
                    <div style="padding: 48px; color: #2A1E16;">
                        ${content}
                        
                        <!-- Signature -->
                        <div style="margin-top: 48px; padding-top: 32px; border-top: 1px solid #f0f0f0;">
                            ${EMAIL_SIGNATURE}
                        </div>
                    </div>

                    <!-- Footer -->
                    <div style="padding: 32px; background-color: #fcfaf9; text-align: center; color: #9ca3af; font-size: 11px; letter-spacing: 0.5px;">
                        ${EMAIL_FOOTER}
                    </div>
                </div>
            </div>
        </body>
        </html>
    `;
}

export async function sendLeadAlertEmail(lead: any) {
    const smtpUser = cleanEnvVar(process.env.SMTP_USER);
    const smtpPass = cleanEnvVar(process.env.SMTP_PASS);
    
    if (!smtpUser || !smtpPass) return { success: false, error: 'Missing credentials' };

    try {
        const isSerious = lead.isSerious || lead.seriousness === 'high';
        const title = isSerious ? '🔥 Serious Lead Detected' : '📩 New Lead Received';

        const content = `
            <h2 style="color: #2A1E16; margin-top: 0; font-family: 'Playfair Display', serif; font-size: 24px;">${title}</h2>
            <p style="color: #6b7280; font-size: 15px; line-height: 1.6;">A new inquiry has been captured from the website.</p>
            
            <div style="background-color: #fdfcfb; padding: 24px; border-radius: 16px; border: 1px solid #f5eeee; margin-top: 24px;">
                <table style="width: 100%; border-collapse: collapse;">
                    <tr><td style="padding: 8px 0; color: #9ca3af; font-size: 12px; font-weight: bold; text-transform: uppercase;">Customer</td><td style="padding: 8px 0; text-align: right; font-weight: 600;">${lead.name || 'Inquiry'}</td></tr>
                    <tr><td style="padding: 8px 0; color: #9ca3af; font-size: 12px; font-weight: bold; text-transform: uppercase;">Contact</td><td style="padding: 8px 0; text-align: right; font-weight: 600;">${lead.contact || lead.email || 'N/A'}</td></tr>
                    <tr><td style="padding: 8px 0; color: #9ca3af; font-size: 12px; font-weight: bold; text-transform: uppercase;">Product</td><td style="padding: 8px 0; text-align: right; font-weight: 600;">${lead.product || 'Facade System'}</td></tr>
                    <tr><td style="padding: 8px 0; color: #9ca3af; font-size: 12px; font-weight: bold; text-transform: uppercase;">Location</td><td style="padding: 8px 0; text-align: right; font-weight: 600;">${lead.city || lead.country || 'N/A'}</td></tr>
                </table>
                
                ${lead.sampleItems && lead.sampleItems.length > 0 ? `
                    <div style="margin-top: 16px; padding-top: 16px; border-top: 1px solid #eeeeee;">
                        <p style="margin: 0 0 8px 0; font-size: 11px; font-weight: bold; color: #b45a3c; text-transform: uppercase; letter-spacing: 1px;">Requested Samples</p>
                        <ul style="margin: 0; padding: 0; list-style: none;">
                            ${lead.sampleItems.map((item: string) => `
                                <li style="font-size: 14px; font-weight: 600; color: #2A1E16; margin-bottom: 4px; display: flex; align-items: center;">
                                    <span style="color: #b45a3c; margin-right: 8px;">•</span> ${item}
                                </li>
                            `).join('')}
                        </ul>
                    </div>
                ` : ''}
            </div>

            <div style="margin-top: 32px; text-align: center;">
                <a href="https://claytile.in/dashboard" style="display: inline-block; padding: 14px 32px; background-color: #2A1E16; color: white; text-decoration: none; border-radius: 12px; font-weight: bold; font-size: 14px; letter-spacing: 1px;">VIEW DASHBOARD</a>
            </div>
        `;

        const mailOptions = {
            from: `"UrbanClay CRM" <${smtpUser}>`,
            to: cleanEnvVar(process.env.ADMIN_EMAIL) || smtpUser || 'urbanclay@claytile.in',
            subject: `${isSerious ? '🔥 Serious' : '📩 New'} Lead: ${lead.role || 'Inquiry'} | ${lead.city || lead.country || 'N/A'}`,
            html: wrapEmailTemplate(content)
        };

        await transporter.sendMail(mailOptions);
        console.log(`✅ Admin Alert dispatched: ${lead.role} | ${mailOptions.to}`);
        return { success: true };
    } catch (error) {
        console.error('❌ Error sending admin mail:', error);
        return { success: false, error };
    }
}

/**
 * Send admin alert with manufacturer match results.
 * Shows top matched manufacturers with cost/margin/distance.
 * ADMIN ONLY — never sent to clients.
 */
export async function sendManufacturerMatchAlert(
    leadId: string,
    productName: string,
    quantity: string,
    city: string,
    matches: Array<{
        manufacturerName: string;
        city: string;
        distanceKm: number;
        purchaseCostPerSqft: number;
        freightPerSqft: number;
        landedCostPerSqft: number;
        estimatedMarginPercent: number;
        matchScore: number;
        rating: number;
        leadTimeDays: number;
    }>
) {
    const smtpUser = cleanEnvVar(process.env.SMTP_USER);
    if (!smtpUser) return { success: false, error: 'No SMTP credentials' };

    try {
        const medals = ['🥇', '🥈', '🥉'];
        const matchRows = matches.map((m, i) => `
            <tr style="border-bottom: 1px solid #f0ebe6;">
                <td style="padding: 16px 12px; font-size: 14px;">
                    <strong>${medals[i] || '🏭'} ${m.manufacturerName}</strong><br/>
                    <span style="color: #888; font-size: 12px;">${m.city} · ${m.distanceKm}km away</span>
                </td>
                <td style="padding: 16px 12px; text-align: center; font-weight: 700; color: #2A1E16;">₹${m.purchaseCostPerSqft}/sqft</td>
                <td style="padding: 16px 12px; text-align: center; font-size: 13px;">₹${m.freightPerSqft}/sqft</td>
                <td style="padding: 16px 12px; text-align: center; font-weight: 700; color: #b45a3c;">₹${m.landedCostPerSqft}/sqft</td>
                <td style="padding: 16px 12px; text-align: center;"><span style="background: ${m.estimatedMarginPercent > 20 ? '#dcfce7' : '#fef9c3'}; padding: 4px 10px; border-radius: 20px; font-weight: 700; font-size: 12px;">${m.estimatedMarginPercent}%</span></td>
                <td style="padding: 16px 12px; text-align: center; font-size: 13px;">${m.leadTimeDays}d</td>
                <td style="padding: 16px 12px; text-align: center;">${'★'.repeat(Math.round(m.rating))}</td>
            </tr>
        `).join('');

        const best = matches[0];
        const content = `
            <h2 style="color: #2A1E16; margin: 0 0 8px; font-family: 'Playfair Display', serif; font-size: 22px;">🧠 Manufacturer Matched</h2>
            <p style="color: #888; font-size: 13px; margin: 0 0 24px;">Smart Supply Chain auto-matched manufacturers for a new lead.</p>

            <div style="background: #f8f7f5; border-radius: 12px; padding: 20px; margin-bottom: 24px; border-left: 4px solid #b45a3c;">
                <table style="width: 100%; border-collapse: collapse;">
                    <tr><td style="padding: 6px 0; color: #888; font-size: 11px; text-transform: uppercase; font-weight: 600;">Product</td><td style="padding: 6px 0; font-weight: 600; text-align: right;">${productName}</td></tr>
                    <tr><td style="padding: 6px 0; color: #888; font-size: 11px; text-transform: uppercase; font-weight: 600;">Quantity</td><td style="padding: 6px 0; font-weight: 600; text-align: right;">${quantity}</td></tr>
                    <tr><td style="padding: 6px 0; color: #888; font-size: 11px; text-transform: uppercase; font-weight: 600;">Client City</td><td style="padding: 6px 0; font-weight: 600; text-align: right;">${city}</td></tr>
                </table>
            </div>

            <h3 style="font-size: 14px; text-transform: uppercase; letter-spacing: 2px; color: #888; margin: 32px 0 16px;">Top Manufacturer Matches</h3>
            <div style="overflow-x: auto;">
                <table style="width: 100%; border-collapse: collapse; font-size: 13px;">
                    <thead>
                        <tr style="background: #f8f7f5; border-bottom: 2px solid #e9e2da;">
                            <th style="padding: 10px 12px; text-align: left; font-size: 10px; text-transform: uppercase; color: #888;">Manufacturer</th>
                            <th style="padding: 10px 12px; text-align: center; font-size: 10px; text-transform: uppercase; color: #888;">Cost</th>
                            <th style="padding: 10px 12px; text-align: center; font-size: 10px; text-transform: uppercase; color: #888;">Freight</th>
                            <th style="padding: 10px 12px; text-align: center; font-size: 10px; text-transform: uppercase; color: #888;">Landed</th>
                            <th style="padding: 10px 12px; text-align: center; font-size: 10px; text-transform: uppercase; color: #888;">Margin</th>
                            <th style="padding: 10px 12px; text-align: center; font-size: 10px; text-transform: uppercase; color: #888;">Lead</th>
                            <th style="padding: 10px 12px; text-align: center; font-size: 10px; text-transform: uppercase; color: #888;">Rating</th>
                        </tr>
                    </thead>
                    <tbody>${matchRows}</tbody>
                </table>
            </div>

            ${best ? `
                <div style="background: #fef3c7; border-radius: 12px; padding: 16px; margin-top: 24px; border: 1px solid #fbbf24;">
                    <p style="margin: 0; font-weight: 700; font-size: 14px;">💡 Recommendation: Source from ${best.manufacturerName}</p>
                    <p style="margin: 8px 0 0; font-size: 13px; color: #666;">Landed cost ₹${best.landedCostPerSqft}/sqft → Sell at ₹120/sqft = <strong>${best.estimatedMarginPercent}% margin</strong></p>
                </div>
            ` : ''}

            <p style="margin: 24px 0 0; font-size: 12px; color: #aaa;">📧 Procurement emails have been auto-sent to these manufacturers. Check dashboard for responses.</p>

            <div style="margin-top: 24px; text-align: center;">
                <a href="https://claytile.in/dashboard/leads" style="display: inline-block; padding: 14px 32px; background-color: #2A1E16; color: white; text-decoration: none; border-radius: 12px; font-weight: bold; font-size: 14px; letter-spacing: 1px;">VIEW IN DASHBOARD</a>
            </div>
        `;

        await transporter.sendMail({
            from: `"UrbanClay Supply Chain" <${smtpUser}>`,
            to: cleanEnvVar(process.env.ADMIN_EMAIL) || smtpUser || 'urbanclay@claytile.in',
            subject: `🧠 Manufacturer Matched: ${productName} → ${best?.manufacturerName || 'Multiple'} | ${city}`,
            html: wrapEmailTemplate(content),
        });

        console.log(`✅ Manufacturer match alert sent for ${productName} in ${city}`);
        return { success: true };
    } catch (error) {
        console.error('❌ Manufacturer match alert failed:', error);
        return { success: false, error };
    }
}

export async function sendLeadConfirmationEmail(lead: any) {
    const smtpUser = cleanEnvVar(process.env.SMTP_USER);
    const smtpPass = cleanEnvVar(process.env.SMTP_PASS);
    
    if (!smtpUser || !smtpPass || !lead.email) return { success: false, error: 'Missing credentials or email' };

    try {
        const isFacadeDesk = lead.product?.includes('Facade') || lead.notes?.includes('Facade Desk');
        const subject = isFacadeDesk 
            ? `Your Facade Specification Technical Package | UrbanClay`
            : `Thank you for your inquiry | UrbanClay`;

        const content = `
            <div style="text-align: center; margin-bottom: 32px;">
                <h2 style="color: #2A1E16; margin: 0; font-family: 'Playfair Display', serif; font-size: 28px; letter-spacing: -0.5px;">Requirement Received</h2>
                <p style="color: #6b7280; font-size: 15px; margin-top: 8px;">Our technical team is reviewing your specification.</p>
            </div>

            <p style="font-size: 15px; line-height: 1.6; color: #4B5563;">Hello ${lead.name ? lead.name.split(' ')[0] : 'there'},</p>
            <p style="font-size: 15px; line-height: 1.6; color: #4B5563;">Thank you for reaching out to UrbanClay. We have received your inquiry for <strong>${lead.product || 'Architectural Clay Systems'}</strong>.</p>
            
            <div style="background-color: #fcfaf9; padding: 32px; border-radius: 24px; border: 1px solid #f0f0f0; margin: 32px 0;">
                <p style="margin: 0 0 16px; font-size: 11px; font-weight: 800; color: #b45a3c; text-transform: uppercase; letter-spacing: 2px;">Inquiry Metadata</p>
                <div style="font-size: 24px; font-weight: 700; color: #2A1E16; font-family: 'Playfair Display', serif; margin-bottom: 24px; border-bottom: 1px solid #f0f0f0; padding-bottom: 24px; line-height: 1.2;">
                    ${lead.product || 'Architectural Facade System'}
                </div>
                <table style="width: 100%; border-collapse: collapse;">
                    <tr>
                        <td style="width: 50%; vertical-align: top; padding-right: 16px;">
                            <p style="margin: 0 0 4px; font-size: 11px; color: #9ca3af; font-weight: bold; text-transform: uppercase;">Project Location</p>
                            <p style="margin: 0; font-size: 15px; font-weight: 700; color: #2A1E16;">${lead.city || lead.country || 'N/A'}</p>
                        </td>
                        ${lead.quantity ? `
                        <td style="width: 50%; vertical-align: top;">
                            <p style="margin: 0 0 4px; font-size: 11px; color: #9ca3af; font-weight: bold; text-transform: uppercase;">Estimated Area</p>
                            <p style="margin: 0; font-size: 15px; font-weight: 700; color: #2A1E16;">${lead.quantity}</p>
                        </td>
                        ` : ''}
                    </tr>
                </table>
            </div>

            <p style="font-size: 16px; font-weight: 700; color: #2A1E16; margin-top: 40px; margin-bottom: 24px;">What happens next?</p>
            
            <div style="border-left: 2px solid #b45a3c; padding-left: 24px; margin-left: 4px;">
                <div style="margin-bottom: 24px;">
                    <div style="font-size: 11px; font-weight: 800; color: #b45a3c; text-transform: uppercase; letter-spacing: 2px; margin-bottom: 4px;">Phase 01</div>
                    <div style="font-size: 15px; font-weight: 700; color: #2A1E16;">Technical Review</div>
                    <div style="font-size: 14px; color: #6b7280; margin-top: 4px; line-height: 1.5;">Our facade engineers will cross-examine your technical requirements and structural loads.</div>
                </div>
                
                <div style="margin-bottom: 24px;">
                    <div style="font-size: 11px; font-weight: 800; color: #b45a3c; text-transform: uppercase; letter-spacing: 2px; margin-bottom: 4px;">Phase 02</div>
                    <div style="font-size: 15px; font-weight: 700; color: #2A1E16;">Specification Package</div>
                    <div style="font-size: 14px; color: #6b7280; margin-top: 4px; line-height: 1.5;">We will prepare relevant CAD drawings, technical datasheets, and system details for your project.</div>
                </div>
                
                <div style="margin-bottom: 8px;">
                    <div style="font-size: 11px; font-weight: 800; color: #b45a3c; text-transform: uppercase; letter-spacing: 2px; margin-bottom: 4px;">Phase 03</div>
                    <div style="font-size: 15px; font-weight: 700; color: #2A1E16;">Logistics & Commercials</div>
                    <div style="font-size: 14px; color: #6b7280; margin-top: 4px; line-height: 1.5;">A detailed estimate including ${(!lead.country || lead.country === 'India') ? 'factory-to-site' : 'port-to-port'} logistics will be provided.</div>
                </div>
            </div>

            <p style="margin-top: 40px; font-size: 14px; color: #2A1E16; font-weight: 600;">
                A specialist from our ${(!lead.country || lead.country === 'India') ? 'Domestic' : 'International'} desk will reach out via WhatsApp/Email within 24 hours.
            </p>
        `;

        const mailOptions = {
            from: `"UrbanClay Support" <${smtpUser}>`,
            to: lead.email,
            subject: subject,
            html: wrapEmailTemplate(content)
        };

        await transporter.sendMail(mailOptions);
        console.log(`✅ Lead Confirmation dispatched to ${lead.email}`);
        return { success: true };
    } catch (error: any) {
        console.error('❌ Nodemailer Lead Error:', error.message);
        return { success: false, error: error.message };
    }
}


export async function sendUserConfirmationEmail(order: any) {
    const smtpUser = cleanEnvVar(process.env.SMTP_USER);
    const smtpPass = cleanEnvVar(process.env.SMTP_PASS);
    
    if (!smtpUser || !smtpPass || !order.email) return { success: false, error: 'Missing credentials or email' };

    try {
        // DETAILED PREMIUM RECEIPT
        const isDetailed = order.lineItems && order.lineItems.length > 0;
        const subject = isDetailed ? `Payment Confirmed: Invoice ${order.notes?.match(/Zoho Invoice: ([A-Z0-9-]+)/)?.[1] || order.orderId} | UrbanClay` : `Order Confirmed | UrbanClay`;

        let itemsHtml = '';
        if (isDetailed) {
            itemsHtml = `
                <table style="width: 100%; border-collapse: collapse; margin: 32px 0;">
                    <thead>
                        <tr style="border-bottom: 2px solid #f0f0f0;">
                            <th style="padding: 12px 0; text-align: left; color: #9ca3af; font-size: 11px; text-transform: uppercase; letter-spacing: 1px;">Description</th>
                            <th style="padding: 12px 12px; text-align: right; color: #9ca3af; font-size: 11px; text-transform: uppercase; letter-spacing: 1px;">Qty</th>
                            <th style="padding: 12px 0; text-align: right; color: #9ca3af; font-size: 11px; text-transform: uppercase; letter-spacing: 1px;">Amount</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${order.lineItems?.map((item: any) => `
                            <tr style="border-bottom: 1px solid #f9f9f9;">
                                <td style="padding: 16px 0;">
                                    <div style="font-weight: 700; color: #2A1E16; font-size: 14px;">${item.name}</div>
                                    <div style="font-size: 11px; color: #9ca3af; margin-top: 4px;">${item.description || ''}</div>
                                </td>
                                <td style="padding: 16px 12px; text-align: right; font-weight: 600; color: #6b7280; font-size: 13px;">${item.quantity}</td>
                                <td style="padding: 16px 0; text-align: right; font-weight: 700; color: #2A1E16; font-size: 14px;">₹${(item.rate * item.quantity).toLocaleString('en-IN')}</td>
                            </tr>
                        `).join('')}
                    </tbody>
                    <tfoot>
                        <tr><td colspan="2" style="padding: 24px 0 8px; text-align: right; color: #9ca3af; font-size: 12px;">Grand Total Paid</td><td style="padding: 24px 0 8px; text-align: right; font-size: 22px; font-weight: 700; color: #b45a3c; font-family: 'Playfair Display', serif;">${order.quantity}</td></tr>
                    </tfoot>
                </table>
            `;
        }

        const content = `
            <div style="text-align: center; margin-bottom: 32px;">
                <div style="width: 56px; h-56px; background-color: #ecfdf5; color: #059669; border-radius: 50%; display: inline-block; padding: 12px; margin-bottom: 16px;">
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                </div>
                <h2 style="color: #2A1E16; margin: 0; font-family: 'Playfair Display', serif; font-size: 28px; letter-spacing: -0.5px;">Payment Confirmed</h2>
                <p style="color: #6b7280; font-size: 15px; margin-top: 8px;">Order #${order.notes?.match(/Order ID: ([A-Z0-9-]+)/)?.[1] || 'UC-SUCCESS'}</p>
            </div>

            <p style="font-size: 15px; line-height: 1.6; color: #4B5563;">Hello ${order.name ? order.name.split(' ')[0] : 'there'},</p>
            <p style="font-size: 15px; line-height: 1.6; color: #4B5563;">Your transaction was successful. We are officially preparing your shipment for dispatch. Please find the receipt details below.</p>
            
            ${isDetailed ? itemsHtml : `
                <div style="background-color: #fdfcfb; padding: 24px; border-radius: 16px; border: 1px solid #f5eeee; margin: 32px 0;">
                    <p style="margin: 0; font-size: 13px; color: #9ca3af; text-transform: uppercase; font-weight: bold; letter-spacing: 1px;">Product Details</p>
                    <p style="margin: 8px 0 0; font-size: 18px; font-weight: 700; color: #2A1E16;">${order.product}</p>
                    <p style="margin: 16px 0 0; font-size: 24px; font-weight: 700; color: #b45a3c;">${order.quantity}</p>
                </div>
            `}

            <div style="background-color: #fdfcfb; padding: 32px; border-radius: 20px; border: 1px solid #f5eeee; margin-top: 32px;">
                <h4 style="margin: 0 0 16px; font-size: 11px; font-weight: bold; color: #9ca3af; text-transform: uppercase; letter-spacing: 1px;">Delivery Metadata</h4>
                <p style="margin: 8px 0; font-size: 14px; color: #2A1E16;"><strong>Shipping To:</strong><br>${order.address || 'Project Site Address on File'}</p>
                <div style="margin-top: 16px; font-size: 11px; color: #9ca3af; font-family: monospace;">
                    ${(order.notes || '').replace(/\n/g, '<br>')}
                </div>
            </div>

            <p style="margin-top: 40px; font-size: 13px; color: #6b7280; line-height: 1.6;">Our logistics concierge will reach out via WhatsApp with the Live Tracking coordinates once the dispatch cluster has been optimized.</p>
        `;

        const mailOptions: any = {
            from: `"UrbanClay Success" <${smtpUser}>`,
            to: order.email,
            subject: subject,
            html: wrapEmailTemplate(content),
            attachments: order.attachments || []
        };

        await transporter.sendMail(mailOptions);
        console.log(`✅ Email dispatched to ${order.email}`);
        return { success: true };
    } catch (error: any) {
        console.error('❌ Nodemailer Error:', error.message);
        if (error.code === 'EAUTH') {
            console.error('🔑 AUTHENTICATION FAILED: Check your SMTP_USER and SMTP_PASS.');
        }
        return { success: false, error: error.message };
    }
}

export async function sendSampleShippedEmail(lead: any) {
    const smtpUser = cleanEnvVar(process.env.SMTP_USER);
    const smtpPass = cleanEnvVar(process.env.SMTP_PASS);
    
    if (!smtpUser || !smtpPass || !lead.email) return { success: false, error: 'Missing credentials or email' };

    try {
        const trackingLink = getTrackingLink(lead.shippingInfo?.courier || '', lead.shippingInfo?.trackingNumber || '');
        const content = `
            <div style="text-align: center; margin-bottom: 32px;">
                <h2 style="color: #2A1E16; margin: 0; font-family: 'Playfair Display', serif; font-size: 28px;">Samples Dispatched</h2>
                <p style="color: #6b7280; font-size: 15px; margin-top: 8px;">Your design kit is on its way.</p>
            </div>

            <div style="background-color: #f0f9ff; border: 1px solid #e0f2fe; padding: 32px; border-radius: 20px; margin: 32px 0;">
                <h3 style="margin-top: 0; color: #0369a1; font-size: 14px; text-transform: uppercase; letter-spacing: 1px;">Track Shipment</h3>
                <p style="margin: 16px 0; font-size: 14px; color: #2A1E16;"><strong>Carrier:</strong> ${lead.shippingInfo?.courier || 'Standard Logistics'}</p>
                <p style="margin: 16px 0; font-size: 14px; color: #2A1E16;"><strong>Tracking:</strong> <span style="font-family: monospace; font-weight: bold;">${lead.shippingInfo?.trackingNumber || 'Awaiting Sync'}</span></p>
                
                ${lead.shippingInfo?.trackingNumber ? `
                <div style="margin-top: 32px; text-align: center;">
                    <a href="${trackingLink}" style="display: inline-block; padding: 14px 32px; background-color: #0369a1; color: white; text-decoration: none; border-radius: 12px; font-weight: bold; font-size: 14px;">TRACK PACKAGE</a>
                </div>
                ` : ''}
            </div>

            <p style="font-size: 14px; line-height: 1.6; color: #6b7280;">Average delivery time is 2-4 business days. Upon arrival, we recommend inspecting the textures under natural sunlight to appreciate the depth of the terracotta.</p>
        `;

        const mailOptions = {
            from: `"UrbanClay Logistics" <${smtpUser}>`,
            to: lead.email,
            subject: `📦 Shipping Update: Your UrbanClay Samples`,
            html: wrapEmailTemplate(content)
        };

        await transporter.sendMail(mailOptions);
        return { success: true };
    } catch (error) {
        console.error('❌ Error sending shipped email:', error);
        return { success: false, error };
    }
}

export async function sendSampleFollowUpEmail(lead: any) {
    const smtpUser = cleanEnvVar(process.env.SMTP_USER);
    const smtpPass = cleanEnvVar(process.env.SMTP_PASS);
    
    if (!smtpUser || !smtpPass || !lead.email) return { success: false, error: 'Missing credentials or email' };

    try {
        const content = `
            <div style="text-align: center; margin-bottom: 32px;">
                <h2 style="color: #2A1E16; margin: 0; font-family: 'Playfair Display', serif; font-size: 28px;">Checking In</h2>
                <p style="color: #6b7280; font-size: 15px; margin-top: 8px;">Regarding your recent sample request.</p>
            </div>

            <p style="font-size: 15px; line-height: 1.6; color: #4B5563;">Hi ${lead.name ? lead.name.split(' ')[0] : 'there'},</p>
            <p style="font-size: 15px; line-height: 1.6; color: #4B5563;">It's been a few days since your samples were dispatched. We wanted to ensure they have arrived safely and that the textures meet your design expectations.</p>

            <div style="background-color: #fdfcfb; padding: 32px; border-radius: 20px; border: 1px solid #f5eeee; margin: 32px 0;">
                <h4 style="margin: 0 0 16px; font-size: 11px; font-weight: bold; color: #9ca3af; text-transform: uppercase; letter-spacing: 1px;">Pro Inspection Tip</h4>
                <p style="margin: 0; font-size: 14px; color: #2A1E16; line-height: 1.6;">
                    Terracotta is a living material. We recommend placing the samples against different wall surfaces throughout the day to see how the natural kiln-fired highlights react to shifting light conditions.
                </p>
            </div>

            <p style="font-size: 15px; line-height: 1.6; color: #4B5563;">If you have any questions regarding installation details or technical specifications, simply reply to this email.</p>
        `;

        const mailOptions = {
            from: `"UrbanClay Support" <${smtpUser}>`,
            to: lead.email,
            subject: `Regarding your samples | UrbanClay`,
            html: wrapEmailTemplate(content)
        };

        await transporter.sendMail(mailOptions);
        return { success: true };
    } catch (error) {
        console.error('❌ Error sending follow-up email:', error);
        return { success: false, error };
    }
}

export async function sendSampleRequestAlert(data: {
    firmName?: string;
    contact?: string;
    phone: string;
    city?: string;
    address: string;
}) {
    const smtpUser = cleanEnvVar(process.env.SMTP_USER);
    const smtpPass = cleanEnvVar(process.env.SMTP_PASS);
    
    if (!smtpUser || !smtpPass) return { success: false, error: 'Missing credentials' };

    try {
        const content = `
            <div style="text-align: center; margin-bottom: 32px;">
                <h2 style="color: #2A1E16; margin: 0; font-family: 'Playfair Display', serif; font-size: 24px;">New Sample Kit Request</h2>
                <p style="color: #6b7280; font-size: 15px; margin-top: 8px;">Architect Campaign Conversion</p>
            </div>

            <div style="background-color: #fdfcfb; padding: 24px; border-radius: 16px; border: 1px solid #f5eeee; margin-top: 24px;">
                <table style="width: 100%; border-collapse: collapse;">
                    <tr><td style="padding: 8px 0; color: #9ca3af; font-size: 12px; font-weight: bold; text-transform: uppercase;">Firm/Contact</td><td style="padding: 8px 0; text-align: right; font-weight: 600;">${data.firmName || data.contact}</td></tr>
                    <tr><td style="padding: 8px 0; color: #9ca3af; font-size: 12px; font-weight: bold; text-transform: uppercase;">Phone</td><td style="padding: 8px 0; text-align: right; font-weight: 600;">${data.phone}</td></tr>
                    <tr><td style="padding: 8px 0; color: #9ca3af; font-size: 12px; font-weight: bold; text-transform: uppercase;">Location</td><td style="padding: 8px 0; text-align: right; font-weight: 600;">${data.city || 'N/A'}</td></tr>
                </table>
                <div style="margin-top: 16px; padding-top: 16px; border-top: 1px solid #eee;">
                    <p style="margin: 0 0 4px 0; font-size: 11px; font-weight: bold; color: #9ca3af; text-transform: uppercase;">Delivery Address</p>
                    <p style="margin: 0; font-size: 14px; line-height: 1.5;">${data.address}</p>
                </div>
            </div>

            <div style="margin-top: 32px; text-align: center;">
                <a href="https://claytile.in/dashboard" style="display: inline-block; padding: 14px 32px; background-color: #2A1E16; color: white; text-decoration: none; border-radius: 12px; font-weight: bold; font-size: 14px; letter-spacing: 1px;">OPEN DASHBOARD</a>
            </div>
        `;

        const mailOptions = {
            from: `"UrbanClay Auto-Bot" <${smtpUser}>`,
            to: cleanEnvVar(process.env.ADMIN_EMAIL) || smtpUser || 'urbanclay@claytile.in',
            subject: `📦 Sample Kit Request: ${data.firmName || data.contact}`,
            html: wrapEmailTemplate(content)
        };

        await transporter.sendMail(mailOptions);
        return { success: true };
    } catch (error) {
        console.error('❌ Error sending admin mail:', error);
        return { success: false, error };
    }
}

