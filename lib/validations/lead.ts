import { z } from 'zod';

export const LeadSchema = z.object({
    // Name is optional on quick forms (exit popup); never lose a lead over a missing name
    name: z.string().optional().transform(v => (v && v.trim().length > 0 ? v.trim() : 'Website visitor')),
    // A mistyped email must not throw away a lead that has a phone number
    email: z.string().trim().optional().or(z.literal("")),
    phone: z.string().optional().or(z.literal("")),
    contact: z.string().optional(), // Fallback for various forms
    firmName: z.string().optional().or(z.literal("")),
    // City OR country (export form asks for country only)
    city: z.string().optional().or(z.literal("")),
    country: z.string().optional().default("India"),
    // Any role the forms offer (Homeowner, Interior Designer, ...) is accepted
    role: z.string().min(1).default('Architect'),
    product: z.string().default("General Inquiry"),
    quantity: z.string().optional().or(z.literal("")),
    timeline: z.string().optional().or(z.literal("")),
    notes: z.string().optional().or(z.literal("")),
    address: z.string().optional().or(z.literal("")),
    isSampleRequest: z.boolean().optional().default(false),
    sampleItems: z.array(z.any()).optional(),
    shippingInfo: z.any().optional(),
}).refine(d => (d.city || '').trim().length >= 2 || (d.country || '').trim().length >= 2, {
    message: "City is required",
    path: ["city"],
});

export type LeadInput = z.infer<typeof LeadSchema>;
