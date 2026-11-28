'use client';

import React, { useState } from 'react';
import { SendCampaignEmail, SendTestEmail, GenerateAIEmail } from '@/app/actions/campaigns';
import { toast, Toaster } from 'sonner';

interface EmailComposerProps {
    initialRecipients?: string[];
    onSent?: () => void;
}

const EMAIL_TEMPLATES: Record<string, { subject: string; preview: string; html: string }> = {
    sample_outreach: {
        subject: 'Collaboration Proposal: Premium Terracotta Systems for your next project',
        preview: 'Sample Kit Outreach — B2B intro with free sample offer',
        html: getSampleOutreachTemplate(),
    },
    product_launch: {
        subject: 'New Launch: Zero-Efflorescence Terracotta Facade Panels',
        preview: 'Product Launch — Announce new product line',
        html: getProductLaunchTemplate(),
    },
    portfolio: {
        subject: 'UrbanClay Project Portfolio — 50+ Completed Projects Across India',
        preview: 'Portfolio Showcase — Project photos + case studies',
        html: getPortfolioTemplate(),
    },
    follow_up: {
        subject: 'Following up: Your complimentary material sample kit',
        preview: 'Follow-up — Gentle reminder for previously contacted leads',
        html: getFollowUpTemplate(),
    },
};

export default function EmailComposer({ initialRecipients = [], onSent }: EmailComposerProps) {
    const [campaignName, setCampaignName] = useState('');
    const [subject, setSubject] = useState(EMAIL_TEMPLATES.sample_outreach.subject);
    const [templateType, setTemplateType] = useState('sample_outreach');
    const [isSending, setIsSending] = useState(false);
    const [sentCount, setSentCount] = useState<number | null>(null);
    const [isGeneratingAI, setIsGeneratingAI] = useState(false);
    const [aiPrompt, setAiPrompt] = useState('');
    const [customBody, setCustomBody] = useState('');
    const [showAIPanel, setShowAIPanel] = useState(false);

    const handleTemplateChange = (type: string) => {
        setTemplateType(type);
        const tmpl = EMAIL_TEMPLATES[type];
        if (tmpl) {
            setSubject(tmpl.subject);
            setCustomBody('');
        }
    };

    const handleAIGenerate = async () => {
        if (!aiPrompt.trim()) return;
        setIsGeneratingAI(true);
        try {
            const result = await GenerateAIEmail(aiPrompt, {
                templateType,
                targetAudience: 'architects and interior designers',
            });
            if (result.success) {
                setSubject(result.subject || subject);
                setCustomBody(result.body || '');
                setTemplateType('custom');
                toast.success('AI generated email content');
            } else {
                toast.error(`AI generation failed: ${result.error}`);
            }
        } catch (e: any) {
            toast.error('AI generation error');
        }
        setIsGeneratingAI(false);
    };

    const handleSend = async () => {
        if (initialRecipients.length === 0) {
            toast.error('No recipients selected. Go to Manage Database and select leads first.');
            return;
        }
        if (!campaignName.trim()) {
            toast.error('Please name your campaign');
            return;
        }

        setIsSending(true);
        const toastId = toast.loading(`Sending to ${initialRecipients.length} architects...`);

        try {
            const bodyHtml = customBody
                ? wrapCustomBody(customBody)
                : EMAIL_TEMPLATES[templateType]?.html || EMAIL_TEMPLATES.sample_outreach.html;

            const result = await SendCampaignEmail(
                initialRecipients,
                subject,
                bodyHtml,
                campaignName
            );

            if (result.success) {
                toast.success(`Campaign "${campaignName}" sent to ${result.count} architects!`, {
                    id: toastId,
                    description: 'Tracking pixels embedded. Check Analytics for opens.',
                });
                setSentCount(result.count || 0);
                onSent?.();
            } else {
                toast.error(`Send failed: ${result.error}`, { id: toastId });
            }
        } catch (error) {
            toast.error('Unexpected error', { id: toastId });
        } finally {
            setIsSending(false);
        }
    };

    const handleTestSend = async () => {
        const email = prompt('Enter email for test preview:');
        if (!email) return;

        const toastId = toast.loading('Sending test...');
        try {
            const bodyHtml = customBody
                ? wrapCustomBody(customBody)
                : EMAIL_TEMPLATES[templateType]?.html || EMAIL_TEMPLATES.sample_outreach.html;

            const result = await SendTestEmail(email, subject, bodyHtml);
            if (result.success) {
                toast.success(`Test sent to ${email}`, { id: toastId });
            } else {
                toast.error(`Test failed: ${result.error}`, { id: toastId });
            }
        } catch {
            toast.error('Test send error', { id: toastId });
        }
    };

    // Success screen
    if (sentCount !== null) {
        return (
            <div className="bg-white p-16 text-center rounded-2xl shadow-sm border border-gray-100 animate-in zoom-in duration-300">
                <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                    <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                </div>
                <h3 className="text-3xl font-serif text-[var(--ink)] mb-2">Campaign Sent!</h3>
                <p className="text-gray-500 mb-1">Successfully delivered to <strong>{sentCount}</strong> architects.</p>
                <p className="text-sm text-gray-400">Tracking pixels are active. Opens will appear in Analytics.</p>
                <button onClick={() => setSentCount(null)} className="mt-8 text-[var(--terracotta)] font-bold hover:underline">
                    Start New Campaign
                </button>
            </div>
        );
    }

    return (
        <div className="max-w-5xl mx-auto space-y-6">
            <Toaster richColors position="top-right" />

            {/* Campaign Header */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                <div className="grid md:grid-cols-2 gap-4">
                    <div>
                        <label className="text-xs font-bold uppercase text-gray-500 tracking-wider mb-2 block">Campaign Name</label>
                        <input
                            type="text"
                            value={campaignName}
                            onChange={(e) => setCampaignName(e.target.value)}
                            placeholder="e.g. Mumbai Architects Q4 2026"
                            className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-2.5 text-sm text-[var(--ink)] focus:outline-none focus:border-[var(--terracotta)]"
                        />
                    </div>
                    <div>
                        <label className="text-xs font-bold uppercase text-gray-500 tracking-wider mb-2 block">Template</label>
                        <select
                            value={templateType}
                            onChange={(e) => handleTemplateChange(e.target.value)}
                            className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-2.5 text-sm text-[var(--ink)] focus:outline-none focus:border-[var(--terracotta)]"
                        >
                            <option value="sample_outreach">📦 Sample Kit Outreach</option>
                            <option value="product_launch">🚀 Product Launch</option>
                            <option value="portfolio">🏛 Portfolio Showcase</option>
                            <option value="follow_up">📩 Follow-up</option>
                            <option value="custom">✍ Custom (AI or Manual)</option>
                        </select>
                    </div>
                </div>

                <div className="mt-4 flex items-center gap-4">
                    <div className="flex-1">
                        <label className="text-xs font-bold uppercase text-gray-500 tracking-wider mb-2 block">Subject Line</label>
                        <input
                            type="text"
                            value={subject}
                            onChange={(e) => setSubject(e.target.value)}
                            className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-2.5 text-sm font-medium text-[var(--ink)] focus:outline-none focus:border-[var(--terracotta)]"
                        />
                    </div>
                    <div className="pt-5">
                        <div className={`px-3 py-2 rounded-lg text-xs font-bold ${initialRecipients.length > 0 ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-500'}`}>
                            {initialRecipients.length > 0 ? `${initialRecipients.length} recipients` : 'No recipients'}
                        </div>
                    </div>
                </div>
            </div>

            {/* AI Generator */}
            <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-2xl border border-purple-100 overflow-hidden">
                <button
                    onClick={() => setShowAIPanel(!showAIPanel)}
                    className="w-full p-4 flex items-center justify-between hover:bg-white/30 transition-colors"
                >
                    <div className="flex items-center gap-3">
                        <span className="text-xl">🤖</span>
                        <div className="text-left">
                            <div className="text-sm font-bold text-purple-800">AI Email Writer</div>
                            <div className="text-xs text-purple-500">Generate email content with OpenAI GPT-4</div>
                        </div>
                    </div>
                    <svg className={`w-5 h-5 text-purple-400 transition-transform ${showAIPanel ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                </button>
                {showAIPanel && (
                    <div className="p-4 pt-0 space-y-3">
                        <textarea
                            value={aiPrompt}
                            onChange={(e) => setAiPrompt(e.target.value)}
                            placeholder="Describe what you want the email to say... e.g. 'Write a warm intro email offering free terracotta sample kits to architects in Mumbai, mentioning zero efflorescence and ₹40/sqft pricing'"
                            rows={3}
                            className="w-full bg-white border border-purple-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-purple-400 resize-none"
                        />
                        <button
                            onClick={handleAIGenerate}
                            disabled={isGeneratingAI || !aiPrompt.trim()}
                            className="bg-purple-600 text-white px-5 py-2.5 rounded-lg text-sm font-bold hover:bg-purple-700 disabled:opacity-50 transition-colors flex items-center gap-2"
                        >
                            {isGeneratingAI ? (
                                <>
                                    <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" /></svg>
                                    Generating...
                                </>
                            ) : '✨ Generate Email'}
                        </button>
                    </div>
                )}
            </div>

            {/* Email Preview */}
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-200">
                <div className="bg-gray-50 px-6 py-3 border-b border-gray-200 flex items-center justify-between">
                    <span className="text-xs font-bold uppercase text-gray-500 tracking-wider">Email Preview</span>
                    <span className="text-xs text-gray-400">{templateType === 'custom' && customBody ? 'Custom Content' : EMAIL_TEMPLATES[templateType]?.preview || 'Template'}</span>
                </div>

                <div className="p-8 md:p-10 min-h-[400px] bg-white overflow-y-auto max-h-[500px]">
                    {templateType === 'custom' && customBody ? (
                        <div className="max-w-xl mx-auto prose prose-stone text-sm">
                            {customBody.split('\n').map((line, i) => (
                                <p key={i} className="mb-3">{line}</p>
                            ))}
                        </div>
                    ) : (
                        <div
                            className="max-w-xl mx-auto"
                            dangerouslySetInnerHTML={{ __html: EMAIL_TEMPLATES[templateType]?.html || '' }}
                        />
                    )}
                </div>

                {/* Actions */}
                <div className="p-5 bg-gray-50 border-t border-gray-200 flex flex-wrap justify-end gap-3">
                    <button
                        onClick={handleTestSend}
                        className="px-5 py-2.5 rounded-xl font-bold text-sm text-gray-600 bg-white border border-gray-200 hover:bg-gray-50 transition-colors"
                    >
                        📧 Send Test
                    </button>
                    <button
                        onClick={handleSend}
                        disabled={isSending || initialRecipients.length === 0 || !campaignName.trim()}
                        className="bg-[var(--terracotta)] text-white px-7 py-2.5 rounded-xl font-bold text-sm uppercase tracking-wider hover:bg-[#a85638] shadow-lg shadow-orange-900/20 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 transition-all"
                    >
                        {isSending ? (
                            <>
                                <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" /></svg>
                                Sending...
                            </>
                        ) : `Send Campaign (${initialRecipients.length})`}
                    </button>
                </div>
            </div>
        </div>
    );
}

// ============================================================================
// EMAIL TEMPLATES
// ============================================================================

function wrapCustomBody(body: string): string {
    const paragraphs = body.split('\n').filter(Boolean).map(line =>
        `<p style="margin-bottom: 16px; color: #333; line-height: 1.6;">${line}</p>`
    ).join('');

    return `<!DOCTYPE html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"></head>
<body style="margin:0;padding:0;font-family:sans-serif;background-color:#f3f4f6;">
<div style="max-width:600px;margin:0 auto;background:#fff;padding:40px 24px;">
<div style="text-align:center;margin-bottom:48px;">
<span style="color:#b45a3c;font-weight:bold;font-size:12px;text-transform:uppercase;letter-spacing:2px;">UrbanClay Studio</span>
</div>
<div style="font-size:16px;">${paragraphs}</div>
<div style="margin-top:32px;text-align:center;">
<a href="https://claytile.in/products" style="display:inline-block;background-color:#b45a3c;color:white;padding:16px 28px;text-decoration:none;border-radius:12px;font-weight:bold;font-size:14px;text-transform:uppercase;letter-spacing:1px;">View Our Products</a>
</div>
<div style="margin-top:48px;border-top:1px solid #f3f4f6;padding-top:24px;text-align:center;">
<p style="font-weight:bold;color:#000;margin:0 0 4px;">UrbanClay Team</p>
<p style="font-size:11px;color:#9ca3af;margin:0;">claytile.in • +91 80800 81951</p>
</div>
<div style="margin-top:24px;text-align:center;">
<p style="font-size:10px;color:#9ca3af;">You received this because your firm is listed in a public architecture directory.</p>
<a href="#" style="font-size:10px;color:#9ca3af;text-decoration:underline;">Unsubscribe</a>
</div>
</div></body></html>`;
}

function getSampleOutreachTemplate(): string {
    return `<!DOCTYPE html><html><head><meta name="viewport" content="width=device-width, initial-scale=1.0"></head>
<body style="margin:0;padding:0;font-family:sans-serif;background-color:#f3f4f6;">
<div style="max-width:600px;margin:0 auto;background:#fff;padding:40px 24px;">
<div style="text-align:center;margin-bottom:48px;">
<span style="color:#b45a3c;font-weight:bold;font-size:12px;text-transform:uppercase;letter-spacing:2px;display:block;margin-bottom:16px;">UrbanClay Studio</span>
<h1 style="font-family:serif;font-size:32px;margin:0;color:#000;line-height:1.2;">Premium Facade Systems.</h1>
<p style="color:#6b7280;font-style:italic;margin:12px 0 0;font-size:15px;">"Buildings deserve a skin, not just decoration."</p>
</div>
<div style="color:#333;line-height:1.6;font-size:15px;">
<p style="margin-bottom:16px;">Dear Architect,</p>
<p style="margin-bottom:16px;">We have been following your firm's work and appreciate your approach to material-driven design.</p>
<p style="margin-bottom:16px;">At <strong>UrbanClay</strong>, we engineer zero-efflorescence terracotta facade systems — starting at <strong>₹40/sqft</strong>, 90% lighter than stone, with 50+ texture options.</p>
<p style="margin-bottom:24px;">We deliver across 100+ Indian cities. We would love to send a <strong>complimentary sample kit</strong> to your studio for your material library.</p>
<div style="margin:32px 0;text-align:center;">
<a href="https://claytile.in/claims/sample?uid=TRACKING_ID" style="display:inline-block;background-color:#b45a3c;color:white;padding:16px 28px;text-decoration:none;border-radius:12px;font-weight:bold;font-size:13px;text-transform:uppercase;letter-spacing:1px;">Request Sample Kit</a>
<p style="margin-top:12px;font-size:11px;color:#999;">Kit: 6 textures, joint detail manual, 2026 price list.</p>
</div>
<p style="margin-bottom:8px;">Or browse our full catalog:</p>
<a href="https://claytile.in/products" style="color:#b45a3c;font-weight:bold;text-decoration:underline;font-size:14px;">View Full Catalog →</a>
</div>
<div style="margin-top:48px;border-top:1px solid #f0f0f0;padding-top:24px;">
<p style="font-weight:bold;color:#000;margin:0 0 4px;">UrbanClay Team</p>
<p style="font-size:11px;color:#9ca3af;margin:0 0 8px;">Mumbai Studio</p>
<div style="font-size:10px;color:#9ca3af;text-transform:uppercase;letter-spacing:1px;">claytile.in • +91 80800 81951</div>
</div>
<div style="margin-top:24px;border-top:1px solid #f0f0f0;padding-top:16px;text-align:center;">
<p style="font-size:10px;color:#9ca3af;margin:0;">You received this because your firm is listed in a public architecture directory.</p>
<a href="#" style="font-size:10px;color:#9ca3af;text-decoration:underline;">Unsubscribe</a>
</div>
</div></body></html>`;
}

function getProductLaunchTemplate(): string {
    return `<!DOCTYPE html><html><head><meta name="viewport" content="width=device-width, initial-scale=1.0"></head>
<body style="margin:0;padding:0;font-family:sans-serif;background-color:#f3f4f6;">
<div style="max-width:600px;margin:0 auto;background:#fff;padding:40px 24px;">
<div style="text-align:center;margin-bottom:48px;">
<span style="color:#b45a3c;font-weight:bold;font-size:12px;text-transform:uppercase;letter-spacing:2px;display:block;margin-bottom:16px;">UrbanClay Studio</span>
<h1 style="font-family:serif;font-size:28px;margin:0;color:#000;line-height:1.2;">New Launch: Zero-Efflorescence Facade Panels</h1>
<p style="color:#6b7280;margin:12px 0 0;font-size:14px;">Engineered for India's toughest climates.</p>
</div>
<div style="color:#333;line-height:1.6;font-size:15px;">
<p>Dear Architect,</p>
<p>We are excited to introduce our latest terracotta facade panel line — engineered for <strong>zero salt deposits</strong> even in coastal cities.</p>
<ul style="padding-left:20px;margin:20px 0;">
<li style="margin-bottom:8px;"><strong>Zero Efflorescence</strong> — Guaranteed for 10 years</li>
<li style="margin-bottom:8px;"><strong>₹40/sqft</strong> — Starting price, factory direct</li>
<li style="margin-bottom:8px;"><strong>3mm precision cut</strong> — CNC-grade uniformity</li>
<li style="margin-bottom:8px;"><strong>50+ textures</strong> — Wirecut, smooth, rustic, fluted</li>
</ul>
<p>Available for pan-India delivery in 15–20 working days.</p>
<div style="margin:32px 0;text-align:center;">
<a href="https://claytile.in/products" style="display:inline-block;background-color:#b45a3c;color:white;padding:16px 28px;text-decoration:none;border-radius:12px;font-weight:bold;font-size:13px;text-transform:uppercase;letter-spacing:1px;">Explore New Range</a>
</div>
</div>
<div style="margin-top:48px;border-top:1px solid #f0f0f0;padding-top:24px;">
<p style="font-weight:bold;color:#000;margin:0 0 4px;">UrbanClay Team</p>
<div style="font-size:10px;color:#9ca3af;">claytile.in • +91 80800 81951</div>
</div>
<div style="margin-top:24px;text-align:center;">
<p style="font-size:10px;color:#9ca3af;">You received this because your firm is listed in a public architecture directory.</p>
<a href="#" style="font-size:10px;color:#9ca3af;text-decoration:underline;">Unsubscribe</a>
</div>
</div></body></html>`;
}

function getPortfolioTemplate(): string {
    return `<!DOCTYPE html><html><head><meta name="viewport" content="width=device-width, initial-scale=1.0"></head>
<body style="margin:0;padding:0;font-family:sans-serif;background-color:#f3f4f6;">
<div style="max-width:600px;margin:0 auto;background:#fff;padding:40px 24px;">
<div style="text-align:center;margin-bottom:48px;">
<span style="color:#b45a3c;font-weight:bold;font-size:12px;text-transform:uppercase;letter-spacing:2px;display:block;margin-bottom:16px;">UrbanClay Studio</span>
<h1 style="font-family:serif;font-size:28px;margin:0;color:#000;line-height:1.2;">50+ Projects. One Material Philosophy.</h1>
</div>
<div style="color:#333;line-height:1.6;font-size:15px;">
<p>Dear Architect,</p>
<p>Over the past 3 years, UrbanClay terracotta systems have been specified on <strong>50+ projects</strong> across India — residences, commercial facades, institutional campuses, and heritage restorations.</p>
<p>We have worked with architects who value material integrity over decoration. If that sounds like your practice, we would love to share our detailed project portfolio.</p>
<div style="margin:32px 0;text-align:center;">
<a href="https://claytile.in/projects" style="display:inline-block;background-color:#b45a3c;color:white;padding:16px 28px;text-decoration:none;border-radius:12px;font-weight:bold;font-size:13px;text-transform:uppercase;letter-spacing:1px;">View Project Portfolio</a>
</div>
<p>Or request a free sample kit to evaluate our material firsthand:</p>
<a href="https://claytile.in/claims/sample?uid=TRACKING_ID" style="color:#b45a3c;font-weight:bold;text-decoration:underline;">Request Sample Kit →</a>
</div>
<div style="margin-top:48px;border-top:1px solid #f0f0f0;padding-top:24px;">
<p style="font-weight:bold;color:#000;margin:0 0 4px;">UrbanClay Team</p>
<div style="font-size:10px;color:#9ca3af;">claytile.in • +91 80800 81951</div>
</div>
<div style="margin-top:24px;text-align:center;">
<a href="#" style="font-size:10px;color:#9ca3af;text-decoration:underline;">Unsubscribe</a>
</div>
</div></body></html>`;
}

function getFollowUpTemplate(): string {
    return `<!DOCTYPE html><html><head><meta name="viewport" content="width=device-width, initial-scale=1.0"></head>
<body style="margin:0;padding:0;font-family:sans-serif;background-color:#f3f4f6;">
<div style="max-width:600px;margin:0 auto;background:#fff;padding:40px 24px;">
<div style="text-align:center;margin-bottom:36px;">
<span style="color:#b45a3c;font-weight:bold;font-size:12px;text-transform:uppercase;letter-spacing:2px;">UrbanClay Studio</span>
</div>
<div style="color:#333;line-height:1.6;font-size:15px;">
<p>Hi there,</p>
<p>We reached out recently about UrbanClay's terracotta facade systems. Just wanted to circle back in case our email got buried.</p>
<p>Quick recap — we offer:</p>
<ul style="padding-left:20px;margin:16px 0;">
<li style="margin-bottom:6px;">Zero-efflorescence terracotta from <strong>₹40/sqft</strong></li>
<li style="margin-bottom:6px;">Complimentary studio sample kit (6 textures)</li>
<li style="margin-bottom:6px;">Pan-India delivery to 100+ cities</li>
</ul>
<p>Would you like us to send a sample kit to your studio?</p>
<div style="margin:32px 0;text-align:center;">
<a href="https://claytile.in/claims/sample?uid=TRACKING_ID" style="display:inline-block;background-color:#b45a3c;color:white;padding:14px 24px;text-decoration:none;border-radius:12px;font-weight:bold;font-size:13px;text-transform:uppercase;letter-spacing:1px;">Yes, Send Sample Kit</a>
</div>
<p style="font-size:14px;color:#666;">No worries if not — just hit reply and we will remove you from future emails.</p>
</div>
<div style="margin-top:36px;border-top:1px solid #f0f0f0;padding-top:20px;">
<p style="font-weight:bold;color:#000;margin:0 0 4px;font-size:14px;">UrbanClay Team</p>
<div style="font-size:10px;color:#9ca3af;">claytile.in • +91 80800 81951</div>
</div>
<div style="margin-top:16px;text-align:center;">
<a href="#" style="font-size:10px;color:#9ca3af;text-decoration:underline;">Unsubscribe</a>
</div>
</div></body></html>`;
}
