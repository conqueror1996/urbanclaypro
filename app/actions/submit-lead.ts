'use server'

import { writeClient } from '@/sanity/lib/write-client'
import { sendLeadAlertEmail, sendLeadConfirmationEmail } from '@/lib/email'
import { createZohoLead } from '@/lib/zoho'
import { headers } from 'next/headers'
import { LeadSchema, LeadInput } from '@/lib/validations/lead'
import { rankManufacturers, type GeoPoint } from '@/lib/geo-utils'
import { sendBulkProcurementInquiries } from '@/lib/procurement-agent'
import { discoverSuppliers } from '@/lib/indiamart-discovery'
import { sendToSalesApp } from '@/lib/sales-app'

export async function submitLead(rawFormData: any) {
    try {
        // 1. Validate Input
        const validatedFields = LeadSchema.safeParse(rawFormData);
        
        if (!validatedFields.success) {
            console.error('Validation Error:', validatedFields.error.flatten().fieldErrors);
            return { success: false, error: 'Invalid form data. Please check all fields.' };
        }

        const formData = validatedFields.data;

        // 2. Calculate Seriousness Algorithm
        let seriousness = 'low'
        let isSerious = false

        // Extract numbers from quantity (e.g., "500 sqft" -> 500)
        const quantityNum = parseInt(formData.quantity?.replace(/[^0-9]/g, '') || '0')

        // Capture IP for Footprint Linking
        const headersList = await headers()
        const ip = headersList.get('x-forwarded-for') || 'unknown'

        const highValueRoles = ['Architect', 'Builder', 'Contractor']

        // Logic: High Value Role OR High Quantity (>1000) OR Detailed Notes
        if (highValueRoles.includes(formData.role) || quantityNum > 1000) {
            seriousness = 'high'
            isSerious = true
        } else if (quantityNum > 200) {
            seriousness = 'medium'
        }

        if (formData.notes && formData.notes.length > 50) {
            // Detailed notes often imply seriousness
            seriousness = 'high'
            isSerious = true
        }

        // 2b. Resolve geo-location (from form data or IP fallback)
        let geoLocation: { _type: 'geopoint'; lat: number; lng: number } | undefined;
        let locationSource: string = 'manual';

        if (rawFormData.lat && rawFormData.lng) {
            geoLocation = { _type: 'geopoint', lat: rawFormData.lat, lng: rawFormData.lng };
            locationSource = rawFormData.locationSource || 'gps';
        } else if (formData.city) {
            // Try to look up city from our location database
            try {
                const { CITIES } = await import('@/lib/locations');
                const citySlug = formData.city.toLowerCase().replace(/\s+/g, '-');
                const knownCity = CITIES[citySlug];
                if (knownCity?.coordinates) {
                    geoLocation = { _type: 'geopoint', lat: knownCity.coordinates.lat, lng: knownCity.coordinates.lng };
                    locationSource = 'database';
                }
            } catch {
                // Location lookup failed — not critical
            }
        }

        // Which range the visitor was on (Stone pages live under /stone-series)
        const isStoneEnquiry =
            headersList.get('x-uc-range') === 'hybrid' ||
            (headersList.get('referer') || '').includes('/stone-series');
        const series = isStoneEnquiry ? 'Stone Series' : 'Clay Series';

        // 3. Save to Sanity
        const doc = {
            _type: 'lead' as const,
            name: formData.name,
            role: formData.role,
            product: formData.product,
            series,
            firmName: formData.firmName,
            city: formData.city,
            country: formData.country,
            quantity: formData.quantity,
            timeline: formData.timeline,
            contact: formData.contact || formData.phone || formData.email,
            email: formData.email,
            notes: formData.notes,
            requirement: formData.notes,
            seriousness: seriousness,
            isSerious: isSerious,
            status: 'new',
            submittedAt: new Date().toISOString(),
            address: formData.address,
            isSampleRequest: formData.isSampleRequest,
            sampleItems: formData.sampleItems,
            fulfillmentStatus: formData.isSampleRequest ? 'pending' : undefined,
            shippingInfo: formData.shippingInfo,
            ip,
            ...(geoLocation ? { geoLocation, locationSource } : {}),
        }

        // 3b. UrbanClay Sales app FIRST: "call now" alert + AI call plan on the salesperson's phone.
        // Sent before the CMS save so a CMS problem can never lose the enquiry. Max 5 s; never throws.
        await sendToSalesApp(
            formData,
            `${isStoneEnquiry ? 'Stone Series · ' : ''}${rawFormData.source || (formData.isSampleRequest ? 'Sample request' : 'Quote form')}`,
            headersList.get('referer') || undefined,
        )

        let result: { _id: string }
        try {
            result = await writeClient.create(doc)
            console.log('🚀 New Lead Saved:', result._id);
        } catch (saveError) {
            // CMS save failed: the lead already reached the Sales app; still email the admin and
            // tell the visitor it worked, so nobody is shown an error for our own problem.
            console.error('Lead CMS save failed (lead kept via Sales app + email):', saveError)
            await sendLeadAlertEmail({ ...doc, _id: 'not-saved', notes: `[CMS SAVE FAILED]\n${doc.notes || ''}` })
                .catch(err => console.error('Admin Alert Failed', err));
            return { success: true, id: undefined, isSerious, savedToCms: false }
        }

        // 4. Email Automation — Admin Alert & User Confirmation (non-blocking)
        sendLeadAlertEmail({ ...doc, _id: result._id }).catch(err => console.error('Admin Alert Failed', err));
        
        if (formData.email && formData.email.includes('@')) {
            sendLeadConfirmationEmail({ ...doc, _id: result._id }).catch(err => console.error('Auto-Reply Failed', err));
        }

        // 5. Zoho CRM sync (non-blocking)
        createZohoLead({
            ...formData,
            name: formData.name || formData.firmName?.split(' ')[0] || 'Unknown',
        }).catch(err => console.error('Zoho Sync Failed:', err));

        // 6. Smart Manufacturer Matching & Auto-Procurement: OFF by default.
        // It scraped IndiaMART and emailed other suppliers with the client's project details.
        // Turn back on only deliberately, by setting AUTO_PROCUREMENT=on in Vercel.
        const autoProcurement = process.env.AUTO_PROCUREMENT === 'on'
        if (autoProcurement && (isSerious || quantityNum > 200) && formData.product && formData.city) {
            matchAndContactManufacturers(
                result._id,
                formData.product,
                formData.quantity || 'To be confirmed',
                formData.city,
                geoLocation ? { lat: geoLocation.lat, lng: geoLocation.lng } : undefined,
                formData.timeline,
                formData.notes
            ).catch(err => console.error('Manufacturer Matching Failed (non-critical):', err));
        }

        return {
            success: true,
            id: result._id,
            isSerious
        }
    } catch (error) {
        console.error('Error submitting lead:', error)
        return { success: false, error: 'Failed to save lead' }
    }
}

/**
 * Background: Auto-discover suppliers from IndiaMART, match, and contact top 3-4.
 * Runs async after lead is saved — doesn't block the UI response.
 */
async function matchAndContactManufacturers(
    leadId: string,
    productName: string,
    quantity: string,
    city: string,
    clientGeo?: GeoPoint,
    timeline?: string,
    notes?: string
) {
    try {
        // ── Step 1: Auto-discover suppliers from IndiaMART ──
        console.log(`🔍 Auto-discovering suppliers for "${productName}" near ${city}...`);
        const discovery = await discoverSuppliers(productName, city, 4, leadId);
        console.log(`✅ IndiaMART discovery: ${discovery.suppliers.length} found, ${discovery.savedManufacturerIds.length} saved`);

        // ── Step 2: Resolve client location ──
        let clientLocation: GeoPoint;
        if (clientGeo) {
            clientLocation = clientGeo;
        } else {
            const { CITIES } = await import('@/lib/locations');
            const citySlug = city.toLowerCase().replace(/\s+/g, '-');
            const knownCity = CITIES[citySlug];
            clientLocation = knownCity?.coordinates || { lat: 19.076, lng: 72.8777 };
        }

        // ── Step 3: Fetch ALL manufacturers (existing + newly discovered) ──
        const manufacturers = await writeClient.fetch(`
            *[_type == "manufacturer" && isActive != false] {
                _id,
                name,
                city,
                geoLocation,
                rating,
                qualityScore,
                onTimeDeliveryRate,
                leadTimeDays,
                capacity,
                deliveryRadiusKm,
                isActive,
                phone,
                email,
                products[] {
                    "product": product-> { _id, title },
                    manualProductName,
                    purchaseCost,
                    sizesAvailable,
                    colorsAvailable
                }
            }
        `);

        if (!manufacturers || manufacturers.length === 0) {
            console.log('ℹ️ No manufacturers in database — skipping matching');
            return;
        }

        // ── Step 4: Run matching engine ──
        const matches = rankManufacturers(manufacturers, clientLocation, productName);
        
        if (matches.length === 0) {
            console.log(`ℹ️ No manufacturer matches for "${productName}" near ${city}`);
            return;
        }

        const topMatches = matches.slice(0, 4);
        console.log(`🎯 Matched ${topMatches.length} manufacturers for "${productName}" near ${city}`);

        // ── Step 5: Update lead with matched manufacturers ──
        await writeClient.patch(leadId).set({
            matchedManufacturers: topMatches.map(m => ({
                _key: m.manufacturerId.replace(/[^a-zA-Z0-9]/g, '').slice(0, 12),
                manufacturerId: m.manufacturerId,
                name: m.manufacturerName,
                city: m.city,
                distanceKm: m.distanceKm,
                costPerSqft: m.purchaseCostPerSqft,
                landedCost: m.landedCostPerSqft,
                matchScore: m.matchScore,
                marginPercent: m.estimatedMarginPercent,
            })),
        }).commit();

        // ── Step 6: Auto-contact top manufacturers via email ──
        const hasEmailableMatches = topMatches.some(m => m.email);
        if (hasEmailableMatches) {
            const procResult = await sendBulkProcurementInquiries(
                topMatches,
                {
                    leadId,
                    productName,
                    quantity,
                    deliveryCity: city,
                    timeline,
                    specificRequirements: notes,
                },
                4
            );
            console.log(`📧 Procurement: ${procResult.sent} emails sent, ${procResult.failed} failed`);
        }

        // ── Step 7: Send enhanced admin alert ──
        const adminEmail = process.env.ADMIN_EMAIL || process.env.SMTP_USER;
        if (adminEmail) {
            const { sendManufacturerMatchAlert } = await import('@/lib/email');
            sendManufacturerMatchAlert(leadId, productName, quantity, city, topMatches)
                .catch(err => console.error('Match alert email failed:', err));
        }
    } catch (error) {
        console.error('❌ matchAndContactManufacturers error:', error);
    }
}
