import { defineField, defineType } from 'sanity'

export default defineType({
    name: 'homePage',
    title: 'Home Page',
    type: 'document',
    fields: [
        defineField({
            name: 'title',
            title: 'Document Title',
            type: 'string',
            description: 'Internal title for this document (e.g. "Main Home Page")',
            initialValue: 'Home Page'
        }),
        defineField({
            name: 'heroImage',
            title: 'Hero Background Image',
            type: 'image',
            options: {
                hotspot: true,
            },
            fields: [
                {
                    name: 'alt',
                    type: 'string',
                    title: 'Alternative Text',
                }
            ]
        }),
        defineField({
            name: 'heroHeading',
            title: 'Hero Heading',
            type: 'string',
            description: 'Optional: Override the default hero heading'
        }),
        defineField({
            name: 'heroSubheading',
            title: 'Hero Subheading',
            type: 'string',
            description: 'Optional: Override the default hero subheading'
        }),
        defineField({
            name: 'ourStoryImage',
            title: 'Our Story Section Image',
            type: 'image',
            description: 'Image displayed in the "Our Story" section on the homepage',
            options: { hotspot: true },
            fields: [{ name: 'alt', type: 'string', title: 'Alternative Text' }]
        }),
        defineField({
            name: 'technicalEdgeImage',
            title: 'Technical Edge Section Image',
            type: 'image',
            description: 'Image displayed in the "Failure-Free Facade" section',
            options: { hotspot: true },
            fields: [{ name: 'alt', type: 'string', title: 'Alternative Text' }]
        }),
        defineField({
            name: 'trustedFirms',
            title: 'Trusted Architectural Firms',
            type: 'array',
            of: [
                {
                    type: 'object',
                    fields: [
                        { name: 'name', type: 'string', title: 'Firm Name' }
                    ]
                }
            ],
            description: 'List of firms to display in the Trust Bar'
        }),
        defineField({
            name: 'specifierToolkitImage',
            title: 'Specifier Toolkit Image',
            type: 'image',
            description: 'Image displayed in the "Fast-Track Your Technical Specification" section on pillar pages',
            options: { hotspot: true },
            fields: [{ name: 'alt', type: 'string', title: 'Alternative Text' }]
        }),
        defineField({
            name: 'designIdeas',
            title: 'Design Ideas (See it in your space)',
            type: 'array',
            description: 'Architectural project photos displayed in the Design Ideas / See it in your space gallery on the homepage.',
            of: [
                {
                    type: 'object',
                    name: 'designIdeaItem',
                    fields: [
                        defineField({
                            name: 'title',
                            title: 'Space / Project Title',
                            type: 'string',
                            validation: (Rule) => Rule.required(),
                        }),
                        defineField({
                            name: 'category',
                            title: 'Category',
                            type: 'string',
                            options: {
                                list: [
                                    { title: 'Exterior', value: 'Exterior' },
                                    { title: 'Interior', value: 'Interior' },
                                    { title: 'Commercial', value: 'Commercial' },
                                    { title: 'Landscape', value: 'Landscape' },
                                ],
                            },
                            initialValue: 'Exterior',
                        }),
                        defineField({
                            name: 'image',
                            title: 'Photo (Sanity Upload)',
                            type: 'image',
                            options: { hotspot: true },
                            fields: [{ name: 'alt', type: 'string', title: 'Alternative Text' }],
                        }),
                        defineField({
                            name: 'imageUrl',
                            title: 'Fallback Photo URL (Optional)',
                            type: 'string',
                            hidden: true,
                        }),
                        defineField({
                            name: 'productName',
                            title: 'Product Used Label',
                            type: 'string',
                        }),
                        defineField({
                            name: 'productSlug',
                            title: 'Product Link Slug',
                            type: 'string',
                            description: 'e.g. terracotta-panels, exposed-brick, cultured-stone, concrete-brick-tile, flexible-sheet, rope-weave',
                        }),
                        defineField({
                            name: 'priceTag',
                            title: 'Price Badge',
                            type: 'string',
                            description: 'e.g. From ₹110/sqft',
                        }),
                        defineField({
                            name: 'size',
                            title: 'Grid Tile Size (Desktop)',
                            type: 'string',
                            options: {
                                list: [
                                    { title: 'Medium (Standard Card)', value: 'medium' },
                                    { title: 'Large (Featured 2x2)', value: 'large' },
                                ],
                            },
                            initialValue: 'medium',
                        }),
                    ],
                    preview: {
                        select: {
                            title: 'title',
                            subtitle: 'category',
                            media: 'image',
                        },
                    },
                },
            ],
        }),
    ],
})
