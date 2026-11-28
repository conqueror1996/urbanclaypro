import { defineField, defineType } from 'sanity'

export default defineType({
    name: 'manufacturer',
    title: 'Manufacturers',
    type: 'document',
    groups: [
        { name: 'basic', title: 'Basic Info', default: true },
        { name: 'geo', title: 'Location & Geo' },
        { name: 'products', title: 'Products & Costs' },
        { name: 'performance', title: 'Performance' },
        { name: 'meta', title: 'Meta & Links' },
    ],
    fields: [
        // ── Basic Info ──
        defineField({
            name: 'name',
            title: 'Manufacturer Name',
            type: 'string',
            validation: (rule) => rule.required(),
            group: 'basic',
        }),
        defineField({
            name: 'contactPerson',
            title: 'Contact Person',
            type: 'string',
            group: 'basic',
        }),
        defineField({
            name: 'phone',
            title: 'Phone Number',
            type: 'string',
            group: 'basic',
        }),
        defineField({
            name: 'email',
            title: 'Email',
            type: 'string',
            group: 'basic',
        }),
        defineField({
            name: 'range',
            title: 'Product Range',
            type: 'string',
            options: {
                list: [
                    { title: 'Classic Look (Terracotta)', value: 'classic' },
                    { title: 'Modern Look (Hybrid/Stone)', value: 'modern' },
                    { title: 'Both', value: 'both' },
                ],
            },
            initialValue: 'classic',
            group: 'basic',
        }),
        defineField({
            name: 'isActive',
            title: 'Currently Active',
            type: 'boolean',
            initialValue: true,
            description: 'Uncheck to exclude from auto-matching',
            group: 'basic',
        }),

        // ── Location & Geo ──
        defineField({
            name: 'location',
            title: 'Factory Address',
            type: 'string',
            group: 'geo',
        }),
        defineField({
            name: 'city',
            title: 'City',
            type: 'string',
            group: 'geo',
        }),
        defineField({
            name: 'state',
            title: 'State',
            type: 'string',
            group: 'geo',
        }),
        defineField({
            name: 'geoLocation',
            title: 'GPS Coordinates',
            type: 'geopoint',
            description: 'Pin the factory location on the map for distance matching',
            group: 'geo',
        }),
        defineField({
            name: 'deliveryRadiusKm',
            title: 'Delivery Radius (km)',
            type: 'number',
            description: 'Max distance they can deliver',
            group: 'geo',
        }),

        // ── Products & Costs ──
        defineField({
            name: 'capacity',
            title: 'Monthly Capacity (sqft)',
            type: 'number',
            description: 'Approx monthly production capacity in sqft',
            group: 'products',
        }),
        defineField({
            name: 'minOrderQty',
            title: 'Minimum Order Qty (sqft)',
            type: 'number',
            group: 'products',
        }),
        defineField({
            name: 'leadTimeDays',
            title: 'Standard Lead Time (days)',
            type: 'number',
            group: 'products',
        }),
        defineField({
            name: 'specialization',
            title: 'Specialization Tags',
            type: 'array',
            of: [{ type: 'string' }],
            options: { layout: 'tags' },
            group: 'products',
        }),
        defineField({
            name: 'products',
            title: 'Products & Purchase Costs',
            type: 'array',
            of: [
                {
                    type: 'object',
                    name: 'productWithCost',
                    title: 'Product with Cost',
                    fields: [
                        { name: 'product', type: 'reference', to: [{ type: 'product' }], title: 'Product', description: 'Select from existing catalog' },
                        { name: 'manualProductName', type: 'string', title: 'Manual Product Name', description: 'Or enter name manually if not in catalog' },
                        { name: 'purchaseCost', type: 'number', title: 'Purchase Cost (₹/sqft)', description: 'Cost price from this manufacturer' },
                        { name: 'sizesAvailable', type: 'array', of: [{ type: 'string' }], title: 'Sizes Available', options: { layout: 'tags' } },
                        { name: 'colorsAvailable', type: 'array', of: [{ type: 'string' }], title: 'Colors/Variations Available', options: { layout: 'tags' } },
                    ],
                    preview: {
                        select: {
                            title: 'product.title',
                            manual: 'manualProductName',
                            subtitle: 'purchaseCost',
                        },
                        prepare({ title, manual, subtitle }: { title?: string; manual?: string; subtitle?: number }) {
                            return {
                                title: title || manual || 'Unnamed Product',
                                subtitle: subtitle ? `₹${subtitle}/sqft` : 'No cost set',
                            }
                        },
                    },
                },
            ],
            group: 'products',
        }),

        // ── Performance Tracking ──
        defineField({
            name: 'rating',
            title: 'Overall Rating',
            type: 'number',
            validation: (rule) => rule.min(1).max(5),
            group: 'performance',
        }),
        defineField({
            name: 'qualityScore',
            title: 'Quality Score (1-10)',
            type: 'number',
            validation: (rule) => rule.min(1).max(10),
            group: 'performance',
        }),
        defineField({
            name: 'onTimeDeliveryRate',
            title: 'On-Time Delivery Rate (%)',
            type: 'number',
            validation: (rule) => rule.min(0).max(100),
            group: 'performance',
        }),
        defineField({
            name: 'totalOrdersCompleted',
            title: 'Total Orders Completed',
            type: 'number',
            initialValue: 0,
            group: 'performance',
        }),
        defineField({
            name: 'lastOrderDate',
            title: 'Last Order Date',
            type: 'datetime',
            group: 'performance',
        }),
        defineField({
            name: 'performanceNotes',
            title: 'Performance Notes',
            type: 'text',
            description: 'Internal notes about quality, reliability, communication',
            group: 'performance',
        }),

        // ── Meta & External Links ──
        defineField({
            name: 'indiamartId',
            title: 'IndiaMART Listing ID',
            type: 'string',
            description: 'Link to their IndiaMART profile',
            group: 'meta',
        }),
        defineField({
            name: 'indiamartUrl',
            title: 'IndiaMART Profile URL',
            type: 'url',
            group: 'meta',
        }),
        defineField({
            name: 'gstNumber',
            title: 'GST Number',
            type: 'string',
            group: 'meta',
        }),
        defineField({
            name: 'paymentTerms',
            title: 'Payment Terms',
            type: 'string',
            description: 'e.g. 50% advance, 50% on dispatch',
            group: 'meta',
        }),
        defineField({
            name: 'bankDetails',
            title: 'Bank Details',
            type: 'text',
            description: 'For payment transfers (admin only)',
            group: 'meta',
        }),
    ],
    preview: {
        select: {
            title: 'name',
            subtitle: 'city',
            rating: 'rating',
            isActive: 'isActive',
        },
        prepare({ title, subtitle, rating, isActive }: { title?: string; subtitle?: string; rating?: number; isActive?: boolean }) {
            const stars = rating ? '★'.repeat(Math.round(rating)) : '';
            const status = isActive === false ? '🔴' : '🟢';
            return {
                title: `${status} ${title || 'Unnamed'}`,
                subtitle: `${subtitle || 'Unknown'} ${stars}`,
            }
        },
    },
})
