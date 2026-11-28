'use client';

import React, { useState, useEffect } from 'react';
import { FetchCampaigns, FetchCampaignStats } from '@/app/actions/campaigns';
import type { CampaignStats, Campaign } from '@/app/actions/campaigns';
import { client } from '@/sanity/lib/client';

export default function CampaignReports() {
    const [stats, setStats] = useState<CampaignStats | null>(null);
    const [campaigns, setCampaigns] = useState<Campaign[]>([]);
    const [hotLeads, setHotLeads] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [view, setView] = useState<'campaigns' | 'leads'>('campaigns');

    useEffect(() => {
        const fetchAll = async () => {
            const [statsResult, campaignsResult, leadsData] = await Promise.all([
                FetchCampaignStats(),
                FetchCampaigns(),
                client.fetch(`
                    *[_type == "architectLead" && (opens > 0 || hasRequestedSample == true)] | order(opens desc, lastOpenedAt desc) [0...50] {
                        _id, firmName, name, email, city, status, opens, lastOpenedAt, hasRequestedSample, convertedAt, scrapedAt
                    }
                `),
            ]);
            setStats(statsResult);
            setCampaigns(campaignsResult.campaigns || []);
            setHotLeads(leadsData || []);
            setLoading(false);
        };
        fetchAll();
    }, []);

    if (loading) {
        return (
            <div className="p-20 text-center">
                <svg className="animate-spin w-8 h-8 mx-auto mb-3 text-[var(--terracotta)]" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" /></svg>
                <p className="text-gray-400 text-sm">Loading analytics...</p>
            </div>
        );
    }

    const totalLeadsSent = hotLeads.length;
    const totalOpens = hotLeads.reduce((acc, r) => acc + (r.opens || 0), 0);
    const uniqueOpens = hotLeads.filter(r => r.opens > 0).length;
    const conversions = hotLeads.filter(r => r.hasRequestedSample).length;

    return (
        <div className="space-y-6">
            {/* KPI Cards */}
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                <KPICard label="Campaigns" value={stats?.totalCampaigns || campaigns.length} color="text-[var(--ink)]" />
                <KPICard label="Total Sent" value={stats?.totalSent || totalLeadsSent} color="text-blue-600" />
                <KPICard label="Unique Opens" value={uniqueOpens} color="text-green-600" subtitle={totalLeadsSent > 0 ? `${Math.round((uniqueOpens / totalLeadsSent) * 100)}% rate` : '0%'} />
                <KPICard label="Total Opens" value={totalOpens} color="text-purple-600" subtitle="All interactions" />
                <KPICard label="Conversions" value={conversions} color="text-[var(--terracotta)]" highlight subtitle={totalLeadsSent > 0 ? `${((conversions / totalLeadsSent) * 100).toFixed(1)}% rate` : '0%'} />
            </div>

            {/* View Toggle */}
            <div className="flex gap-2">
                <button
                    onClick={() => setView('campaigns')}
                    className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${view === 'campaigns' ? 'bg-[var(--ink)] text-white' : 'bg-white text-gray-500 border border-gray-200'}`}
                >
                    📊 Campaign History
                </button>
                <button
                    onClick={() => setView('leads')}
                    className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${view === 'leads' ? 'bg-[var(--ink)] text-white' : 'bg-white text-gray-500 border border-gray-200'}`}
                >
                    🔥 Hot Leads ({hotLeads.filter(l => l.opens > 0).length})
                </button>
            </div>

            {view === 'campaigns' ? (
                /* Campaign History */
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                    <div className="p-5 border-b border-gray-100">
                        <h3 className="text-lg font-bold text-[var(--ink)]">Campaign History</h3>
                        <p className="text-xs text-gray-400 mt-1">All campaigns with delivery and engagement metrics</p>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm text-left">
                            <thead className="bg-gray-50/80 text-gray-500 font-medium uppercase text-[10px] tracking-widest">
                                <tr>
                                    <th className="px-5 py-3">Campaign</th>
                                    <th className="px-5 py-3">Status</th>
                                    <th className="px-5 py-3 text-center">Sent</th>
                                    <th className="px-5 py-3 text-center">Opens</th>
                                    <th className="px-5 py-3 text-center">Clicks</th>
                                    <th className="px-5 py-3 text-center">Converts</th>
                                    <th className="px-5 py-3">Date</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-50">
                                {campaigns.length === 0 ? (
                                    <tr>
                                        <td colSpan={7} className="text-center py-16 text-gray-400">
                                            <div className="text-3xl mb-2">📭</div>
                                            No campaigns yet. Send your first blast from the Email Composer!
                                        </td>
                                    </tr>
                                ) : campaigns.map((c) => {
                                    const openRate = c.sentCount > 0 ? Math.round((c.openCount / c.sentCount) * 100) : 0;
                                    return (
                                        <tr key={c._id} className="hover:bg-gray-50/60 transition-colors">
                                            <td className="px-5 py-3">
                                                <div className="font-bold text-[var(--ink)]">{c.name}</div>
                                                <div className="text-xs text-gray-400 mt-0.5 truncate max-w-[200px]">{c.subject}</div>
                                            </td>
                                            <td className="px-5 py-3">
                                                <span className={`text-[10px] uppercase font-bold tracking-wider px-2 py-1 rounded-full ${
                                                    c.status === 'sent' ? 'bg-green-50 text-green-600' :
                                                    c.status === 'sending' ? 'bg-yellow-50 text-yellow-600' :
                                                    c.status === 'draft' ? 'bg-gray-100 text-gray-500' :
                                                    'bg-blue-50 text-blue-600'
                                                }`}>
                                                    {c.status}
                                                </span>
                                            </td>
                                            <td className="px-5 py-3 text-center font-mono font-bold">{c.sentCount}</td>
                                            <td className="px-5 py-3 text-center">
                                                <span className="font-mono font-bold">{c.openCount}</span>
                                                {c.sentCount > 0 && (
                                                    <span className={`ml-1 text-[10px] font-bold ${openRate > 30 ? 'text-green-500' : openRate > 15 ? 'text-yellow-500' : 'text-gray-400'}`}>
                                                        ({openRate}%)
                                                    </span>
                                                )}
                                            </td>
                                            <td className="px-5 py-3 text-center font-mono">{c.clickCount}</td>
                                            <td className="px-5 py-3 text-center">
                                                {c.conversionCount > 0 ? (
                                                    <span className="bg-orange-100 text-[var(--terracotta)] font-bold px-2 py-0.5 rounded text-xs">🔥 {c.conversionCount}</span>
                                                ) : (
                                                    <span className="text-gray-300">0</span>
                                                )}
                                            </td>
                                            <td className="px-5 py-3 text-xs text-gray-400 whitespace-nowrap">
                                                {c.sentAt ? new Date(c.sentAt).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: '2-digit' }) : '—'}
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                </div>
            ) : (
                /* Hot Leads — Detailed engagement view */
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                    <div className="p-5 border-b border-gray-100">
                        <h3 className="text-lg font-bold text-[var(--ink)]">Hot Leads — Engaged Contacts</h3>
                        <p className="text-xs text-gray-400 mt-1">Leads who opened emails or requested samples. Prioritize follow-up here.</p>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm text-left">
                            <thead className="bg-gray-50/80 text-gray-500 font-medium uppercase text-[10px] tracking-widest">
                                <tr>
                                    <th className="px-5 py-3">Firm</th>
                                    <th className="px-5 py-3">Contact</th>
                                    <th className="px-5 py-3">City</th>
                                    <th className="px-5 py-3 text-center">Opens</th>
                                    <th className="px-5 py-3">Last Active</th>
                                    <th className="px-5 py-3">Status</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-50">
                                {hotLeads.length === 0 ? (
                                    <tr>
                                        <td colSpan={6} className="text-center py-16 text-gray-400">
                                            No engaged leads yet. Send a campaign first!
                                        </td>
                                    </tr>
                                ) : hotLeads.map((lead) => (
                                    <tr key={lead._id} className={`hover:bg-gray-50/60 transition-colors ${lead.hasRequestedSample ? 'bg-orange-50/20' : ''}`}>
                                        <td className="px-5 py-3">
                                            <div className="font-bold text-[var(--ink)]">{lead.firmName}</div>
                                            <div className="font-mono text-xs text-gray-400 mt-0.5">{lead.email}</div>
                                        </td>
                                        <td className="px-5 py-3 text-sm text-gray-600">{lead.name}</td>
                                        <td className="px-5 py-3">
                                            <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded text-xs font-bold">{lead.city}</span>
                                        </td>
                                        <td className="px-5 py-3 text-center">
                                            {lead.opens > 0 ? (
                                                <div className="flex items-center justify-center gap-1.5">
                                                    <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                                                    <span className="font-bold text-green-600">{lead.opens}</span>
                                                </div>
                                            ) : (
                                                <span className="text-gray-300">—</span>
                                            )}
                                        </td>
                                        <td className="px-5 py-3 text-xs text-gray-400 whitespace-nowrap">
                                            {lead.lastOpenedAt ? new Date(lead.lastOpenedAt).toLocaleString('en-IN', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' }) : '—'}
                                        </td>
                                        <td className="px-5 py-3">
                                            {lead.hasRequestedSample ? (
                                                <span className="text-[10px] bg-orange-100 text-[var(--terracotta)] font-bold px-2 py-1 rounded-full uppercase tracking-wider">
                                                    🔥 Sample
                                                </span>
                                            ) : (
                                                <span className={`text-[10px] uppercase font-bold tracking-wider px-2 py-1 rounded-full ${
                                                    lead.status === 'contacted' ? 'bg-orange-50 text-orange-600' :
                                                    lead.status === 'replied' ? 'bg-purple-50 text-purple-600' :
                                                    'bg-blue-50 text-blue-600'
                                                }`}>
                                                    {lead.status}
                                                </span>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}
        </div>
    );
}

// KPI Card component
function KPICard({ label, value, color, subtitle, highlight }: {
    label: string;
    value: number;
    color: string;
    subtitle?: string;
    highlight?: boolean;
}) {
    return (
        <div className={`bg-white p-5 rounded-xl border shadow-sm transition-transform hover:scale-[1.02] ${highlight ? 'border-[var(--terracotta)] border-b-4' : 'border-gray-100'}`}>
            <h4 className="text-xs font-bold uppercase text-gray-400 tracking-wider">{label}</h4>
            <p className={`text-3xl font-serif mt-1 ${color}`}>{value}</p>
            {subtitle && <p className="text-xs text-gray-400 mt-1 font-bold">{subtitle}</p>}
        </div>
    );
}
