export default {
    name: 'campaign',
    title: 'Email Campaign',
    type: 'document',
    fields: [
        {
            name: 'name',
            title: 'Campaign Name',
            type: 'string',
            validation: (Rule: any) => Rule.required(),
        },
        {
            name: 'subject',
            title: 'Email Subject',
            type: 'string',
            validation: (Rule: any) => Rule.required(),
        },
        {
            name: 'templateType',
            title: 'Template Type',
            type: 'string',
            options: {
                list: [
                    { title: 'Sample Kit Outreach', value: 'sample_outreach' },
                    { title: 'Product Launch', value: 'product_launch' },
                    { title: 'Follow-up', value: 'follow_up' },
                    { title: 'Portfolio Showcase', value: 'portfolio' },
                    { title: 'Custom', value: 'custom' },
                ],
            },
            initialValue: 'sample_outreach',
        },
        {
            name: 'status',
            title: 'Status',
            type: 'string',
            options: {
                list: [
                    { title: 'Draft', value: 'draft' },
                    { title: 'Scheduled', value: 'scheduled' },
                    { title: 'Sending', value: 'sending' },
                    { title: 'Sent', value: 'sent' },
                    { title: 'Paused', value: 'paused' },
                ],
            },
            initialValue: 'draft',
        },
        {
            name: 'recipientIds',
            title: 'Recipient IDs',
            type: 'array',
            of: [{ type: 'string' }],
        },
        {
            name: 'recipientCount',
            title: 'Total Recipients',
            type: 'number',
            initialValue: 0,
        },
        {
            name: 'sentCount',
            title: 'Emails Sent',
            type: 'number',
            initialValue: 0,
        },
        {
            name: 'openCount',
            title: 'Emails Opened',
            type: 'number',
            initialValue: 0,
        },
        {
            name: 'clickCount',
            title: 'Link Clicks',
            type: 'number',
            initialValue: 0,
        },
        {
            name: 'replyCount',
            title: 'Replies',
            type: 'number',
            initialValue: 0,
        },
        {
            name: 'conversionCount',
            title: 'Conversions (Sample Requests)',
            type: 'number',
            initialValue: 0,
        },
        {
            name: 'targetCities',
            title: 'Target Cities',
            type: 'array',
            of: [{ type: 'string' }],
        },
        {
            name: 'sentAt',
            title: 'Sent At',
            type: 'datetime',
        },
        {
            name: 'scheduledFor',
            title: 'Scheduled For',
            type: 'datetime',
        },
        {
            name: 'createdAt',
            title: 'Created At',
            type: 'datetime',
            initialValue: () => new Date().toISOString(),
        },
        {
            name: 'emailBodyHtml',
            title: 'Email Body HTML',
            type: 'text',
        },
        {
            name: 'notes',
            title: 'Internal Notes',
            type: 'text',
        },
    ],
    orderings: [
        {
            title: 'Newest First',
            name: 'createdAtDesc',
            by: [{ field: 'createdAt', direction: 'desc' }],
        },
    ],
    preview: {
        select: {
            title: 'name',
            subtitle: 'status',
        },
    },
}
