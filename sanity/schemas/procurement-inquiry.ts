import { defineField, defineType } from 'sanity'

export default defineType({
    name: 'procurementInquiry',
    title: 'Procurement Inquiries',
    type: 'document',
    fields: [
        defineField({
            name: 'lead',
            title: 'Client Lead',
            type: 'reference',
            to: [{ type: 'lead' }, { type: 'crmLead' }],
            description: 'The client inquiry that triggered this procurement',
        }),
        defineField({
            name: 'manufacturer',
            title: 'Manufacturer',
            type: 'reference',
            to: [{ type: 'manufacturer' }],
            validation: (rule) => rule.required(),
        }),
        defineField({
            name: 'status',
            title: 'Status',
            type: 'string',
            initialValue: 'draft',
            options: {
                list: [
                    { title: '📝 Draft', value: 'draft' },
                    { title: '📧 Sent', value: 'sent' },
                    { title: '✅ Replied', value: 'replied' },
                    { title: '🤝 Confirmed', value: 'confirmed' },
                    { title: '📦 Ordered', value: 'ordered' },
                    { title: '🚚 Dispatched', value: 'dispatched' },
                    { title: '✔️ Delivered', value: 'delivered' },
                    { title: '❌ No Response', value: 'no_response' },
                    { title: '🚫 Rejected', value: 'rejected' },
                ],
            },
        }),

        // ── Outreach Details ──
        defineField({
            name: 'productRequested',
            title: 'Product Requested',
            type: 'string',
        }),
        defineField({
            name: 'quantityRequested',
            title: 'Quantity Requested',
            type: 'string',
        }),
        defineField({
            name: 'deliveryCity',
            title: 'Delivery City',
            type: 'string',
        }),
        defineField({
            name: 'emailSubject',
            title: 'Email Subject',
            type: 'string',
        }),
        defineField({
            name: 'emailBody',
            title: 'Email Body Sent',
            type: 'text',
        }),
        defineField({
            name: 'sentAt',
            title: 'Sent At',
            type: 'datetime',
        }),
        defineField({
            name: 'sentVia',
            title: 'Sent Via',
            type: 'string',
            options: {
                list: [
                    { title: 'Email', value: 'email' },
                    { title: 'WhatsApp', value: 'whatsapp' },
                    { title: 'Phone Call', value: 'call' },
                    { title: 'IndiaMART Chat', value: 'indiamart' },
                ],
            },
            initialValue: 'email',
        }),

        // ── Manufacturer Response ──
        defineField({
            name: 'manufacturerResponse',
            title: 'Raw Response from Manufacturer',
            type: 'text',
            description: 'Paste or auto-captured manufacturer reply',
        }),
        defineField({
            name: 'parsedResponse',
            title: 'Parsed Response Data',
            type: 'object',
            fields: [
                { name: 'available', type: 'boolean', title: 'Product Available?' },
                { name: 'pricePerUnit', type: 'number', title: 'Quoted Price (₹/sqft)' },
                { name: 'leadTimeDays', type: 'number', title: 'Lead Time (days)' },
                { name: 'sizesAvailable', type: 'array', of: [{ type: 'string' }], title: 'Sizes Available', options: { layout: 'tags' } },
                { name: 'colorsAvailable', type: 'array', of: [{ type: 'string' }], title: 'Colors Available', options: { layout: 'tags' } },
                { name: 'moq', type: 'number', title: 'MOQ (sqft)' },
                { name: 'freightIncluded', type: 'boolean', title: 'Freight Included?' },
                { name: 'freightEstimate', type: 'number', title: 'Freight Estimate (₹/sqft)' },
                { name: 'discountNotes', type: 'string', title: 'Discount/Special Notes' },
            ],
        }),
        defineField({
            name: 'respondedAt',
            title: 'Response Received At',
            type: 'datetime',
        }),

        // ── Follow-ups ──
        defineField({
            name: 'followUpCount',
            title: 'Follow-up Count',
            type: 'number',
            initialValue: 0,
        }),
        defineField({
            name: 'lastFollowUpAt',
            title: 'Last Follow-up Sent',
            type: 'datetime',
        }),
        defineField({
            name: 'maxFollowUps',
            title: 'Max Follow-ups Allowed',
            type: 'number',
            initialValue: 2,
        }),

        // ── Distance & Matching Data ──
        defineField({
            name: 'distanceKm',
            title: 'Distance to Client (km)',
            type: 'number',
        }),
        defineField({
            name: 'matchScore',
            title: 'Match Score',
            type: 'number',
            description: 'Computed score from matching engine (higher = better)',
        }),
        defineField({
            name: 'estimatedMarginPercent',
            title: 'Estimated Margin %',
            type: 'number',
        }),
        defineField({
            name: 'landedCostPerUnit',
            title: 'Estimated Landed Cost (₹/sqft)',
            type: 'number',
        }),

        // ── Assignment ──
        defineField({
            name: 'isApproved',
            title: 'Approved / Assigned',
            type: 'boolean',
            initialValue: false,
            description: 'Mark true when you decide to source from this manufacturer for this order',
        }),
        defineField({
            name: 'approvedAt',
            title: 'Approved At',
            type: 'datetime',
        }),
        defineField({
            name: 'purchaseOrderNumber',
            title: 'Purchase Order #',
            type: 'string',
        }),
        defineField({
            name: 'internalNotes',
            title: 'Internal Notes',
            type: 'text',
        }),
    ],
    orderings: [
        { title: 'Newest First', name: 'sentDesc', by: [{ field: 'sentAt', direction: 'desc' }] },
        { title: 'Best Match', name: 'scoreDesc', by: [{ field: 'matchScore', direction: 'desc' }] },
    ],
    preview: {
        select: {
            manufacturer: 'manufacturer.name',
            product: 'productRequested',
            status: 'status',
            score: 'matchScore',
        },
        prepare({ manufacturer, product, status, score }: { manufacturer?: string; product?: string; status?: string; score?: number }) {
            const statusEmoji: Record<string, string> = {
                draft: '📝', sent: '📧', replied: '✅', confirmed: '🤝',
                ordered: '📦', dispatched: '🚚', delivered: '✔️',
                no_response: '❌', rejected: '🚫',
            }
            return {
                title: `${statusEmoji[status || 'draft'] || '❓'} ${manufacturer || 'Unknown'}`,
                subtitle: `${product || 'N/A'} | Score: ${score ?? '—'}`,
            }
        },
    },
})
