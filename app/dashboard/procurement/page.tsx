'use client';

import React, { useEffect, useState } from 'react';
import { serverFetch } from '@/app/actions/dashboard-data';

interface ProcurementInquiry {
    _id: string;
    status: string;
    productRequested: string;
    quantityRequested: string;
    deliveryCity: string;
    sentAt: string;
    respondedAt?: string;
    distanceKm?: number;
    matchScore?: number;
    estimatedMarginPercent?: number;
    landedCostPerUnit?: number;
    followUpCount: number;
    isApproved: boolean;
    manufacturer?: { _id: string; name: string; city?: string; phone?: string; email?: string };
    lead?: { _id: string; name?: string; contact?: string; city?: string; product?: string };
    parsedResponse?: {
        available?: boolean;
        pricePerUnit?: number;
        leadTimeDays?: number;
        sizesAvailable?: string[];
        colorsAvailable?: string[];
        moq?: number;
        freightIncluded?: boolean;
        freightEstimate?: number;
        discountNotes?: string;
    };
    manufacturerResponse?: string;
}

const STATUS_CONFIG: Record<string, { label: string; color: string; icon: string }> = {
    draft: { label: 'Draft', color: 'bg-gray-100 text-gray-600', icon: '📝' },
    sent: { label: 'Sent', color: 'bg-blue-50 text-blue-600', icon: '📧' },
    replied: { label: 'Replied', color: 'bg-green-50 text-green-600', icon: '✅' },
    confirmed: { label: 'Confirmed', color: 'bg-emerald-50 text-emerald-600', icon: '🤝' },
    ordered: { label: 'Ordered', color: 'bg-purple-50 text-purple-600', icon: '📦' },
    dispatched: { label: 'Dispatched', color: 'bg-indigo-50 text-indigo-600', icon: '🚚' },
    delivered: { label: 'Delivered', color: 'bg-teal-50 text-teal-600', icon: '✔️' },
    no_response: { label: 'No Response', color: 'bg-red-50 text-red-600', icon: '❌' },
    rejected: { label: 'Rejected', color: 'bg-red-50 text-red-700', icon: '🚫' },
};

export default function ProcurementDashboard() {
    const [inquiries, setInquiries] = useState<ProcurementInquiry[]>([]);
    const [loading, setLoading] = useState(true);
    const [selectedInquiry, setSelectedInquiry] = useState<ProcurementInquiry | null>(null);
    const [statusFilter, setStatusFilter] = useState('all');
    const [responseInput, setResponseInput] = useState('');
    const [isSaving, setIsSaving] = useState(false);

    const fetchInquiries = async () => {
        try {
            const query = `*[_type == "procurementInquiry"] | order(sentAt desc) {
                _id, status, productRequested, quantityRequested, deliveryCity,
                sentAt, respondedAt, distanceKm, matchScore, estimatedMarginPercent,
                landedCostPerUnit, followUpCount, isApproved,
                manufacturerResponse, parsedResponse,
                "manufacturer": manufacturer-> { _id, name, city, phone, email },
                "lead": lead-> { _id, name, contact, city, product }
            }`;
            const res = await serverFetch(query);
            setInquiries(res.data || []);
        } catch (error) {
            console.error('Error fetching procurement data:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => { fetchInquiries(); }, []);

    const filtered = inquiries.filter(inq => statusFilter === 'all' || inq.status === statusFilter);

    // Group inquiries by lead
    const groupedByLead = filtered.reduce<Record<string, ProcurementInquiry[]>>((acc, inq) => {
        const key = inq.lead?._id || 'unlinked';
        if (!acc[key]) acc[key] = [];
        acc[key].push(inq);
        return acc;
    }, {});

    // Stats
    const totalSent = inquiries.filter(i => i.status !== 'draft').length;
    const totalReplied = inquiries.filter(i => ['replied', 'confirmed', 'ordered', 'dispatched', 'delivered'].includes(i.status)).length;
    const totalNoResponse = inquiries.filter(i => i.status === 'no_response').length;
    const avgMargin = inquiries.filter(i => i.estimatedMarginPercent).length > 0
        ? Math.round(inquiries.filter(i => i.estimatedMarginPercent).reduce((s, i) => s + (i.estimatedMarginPercent || 0), 0) / inquiries.filter(i => i.estimatedMarginPercent).length)
        : 0;

    const handleParseResponse = async (inquiryId: string) => {
        if (!responseInput.trim()) return;
        setIsSaving(true);
        try {
            const res = await fetch('/api/leads/parse-response', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ inquiryId, rawResponse: responseInput }),
            });
            if (res.ok) {
                setResponseInput('');
                await fetchInquiries();
                setSelectedInquiry(null);
            }
        } catch (err) {
            console.error('Parse response error:', err);
        } finally {
            setIsSaving(false);
        }
    };

    return (
        <div className="space-y-8">
            {/* Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-serif text-[var(--ink)]">🧠 Procurement Intelligence</h1>
                    <p className="text-gray-500 mt-1">Track manufacturer outreach, responses, and order assignments.</p>
                </div>
                <select
                    value={statusFilter}
                    onChange={e => setStatusFilter(e.target.value)}
                    className="px-3 py-2 rounded-lg border border-gray-200 text-sm"
                >
                    <option value="all">All Status</option>
                    {Object.entries(STATUS_CONFIG).map(([val, cfg]) => (
                        <option key={val} value={val}>{cfg.icon} {cfg.label}</option>
                    ))}
                </select>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                    { label: 'Inquiries Sent', value: totalSent, icon: '📧', color: 'text-blue-600' },
                    { label: 'Replies Received', value: totalReplied, icon: '✅', color: 'text-green-600' },
                    { label: 'No Response', value: totalNoResponse, icon: '❌', color: 'text-red-500' },
                    { label: 'Avg Margin', value: `${avgMargin}%`, icon: '💰', color: 'text-emerald-600' },
                ].map((stat, i) => (
                    <div key={i} className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
                        <div className="text-2xl mb-1">{stat.icon}</div>
                        <div className={`text-2xl font-bold ${stat.color}`}>{stat.value}</div>
                        <div className="text-xs text-gray-500 uppercase tracking-wider font-bold">{stat.label}</div>
                    </div>
                ))}
            </div>

            {loading ? (
                <div className="flex items-center justify-center p-20">
                    <div className="w-10 h-10 border-4 border-gray-100 border-t-[var(--terracotta)] rounded-full animate-spin"></div>
                </div>
            ) : inquiries.length === 0 ? (
                <div className="text-center py-20 bg-white rounded-2xl border border-dashed border-gray-200">
                    <div className="text-5xl mb-4">🧠</div>
                    <h3 className="text-lg font-bold text-[var(--ink)] mb-2">No Procurement Inquiries Yet</h3>
                    <p className="text-gray-500 text-sm max-w-md mx-auto">
                        When a serious lead comes in, the system auto-matches and contacts the best manufacturers.
                        Add manufacturers with geo-coordinates and product costs to enable matching.
                    </p>
                </div>
            ) : (
                /* Grouped by Lead */
                <div className="space-y-6">
                    {Object.entries(groupedByLead).map(([leadId, leadInquiries]) => {
                        const lead = leadInquiries[0]?.lead;
                        return (
                            <div key={leadId} className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                                {/* Lead Header */}
                                <div className="p-5 border-b border-gray-100 bg-gray-50/50">
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <h3 className="font-bold text-[var(--ink)]">
                                                {lead?.name || lead?.contact || 'Unknown Client'}
                                                <span className="ml-2 text-xs text-gray-400 font-normal">— {lead?.city || 'City unknown'}</span>
                                            </h3>
                                            <p className="text-xs text-gray-500 mt-0.5">Product: {lead?.product || leadInquiries[0]?.productRequested || '—'} · Qty: {leadInquiries[0]?.quantityRequested || '—'}</p>
                                        </div>
                                        <span className="text-xs text-gray-400">{leadInquiries.length} manufacturers contacted</span>
                                    </div>
                                </div>

                                {/* Manufacturer Comparison Table */}
                                <div className="overflow-x-auto">
                                    <table className="w-full text-sm">
                                        <thead>
                                            <tr className="border-b border-gray-100">
                                                <th className="text-left p-3 pl-5 text-[10px] uppercase tracking-wider text-gray-400 font-bold">Manufacturer</th>
                                                <th className="text-center p-3 text-[10px] uppercase tracking-wider text-gray-400 font-bold">Status</th>
                                                <th className="text-center p-3 text-[10px] uppercase tracking-wider text-gray-400 font-bold">Distance</th>
                                                <th className="text-center p-3 text-[10px] uppercase tracking-wider text-gray-400 font-bold">Cost</th>
                                                <th className="text-center p-3 text-[10px] uppercase tracking-wider text-gray-400 font-bold">Landed</th>
                                                <th className="text-center p-3 text-[10px] uppercase tracking-wider text-gray-400 font-bold">Margin</th>
                                                <th className="text-center p-3 text-[10px] uppercase tracking-wider text-gray-400 font-bold">Score</th>
                                                <th className="text-center p-3 text-[10px] uppercase tracking-wider text-gray-400 font-bold">Follow-ups</th>
                                                <th className="text-center p-3 pr-5 text-[10px] uppercase tracking-wider text-gray-400 font-bold">Actions</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {leadInquiries.map((inq, idx) => {
                                                const statusCfg = STATUS_CONFIG[inq.status] || STATUS_CONFIG.draft;
                                                const replied = inq.parsedResponse;
                                                return (
                                                    <tr key={inq._id} className={`border-b border-gray-50 hover:bg-gray-50/50 ${inq.isApproved ? 'bg-green-50/30' : ''}`}>
                                                        <td className="p-3 pl-5">
                                                            <div className="font-bold text-[var(--ink)]">
                                                                {idx === 0 ? '🥇' : idx === 1 ? '🥈' : idx === 2 ? '🥉' : '🏭'} {inq.manufacturer?.name || 'Unknown'}
                                                            </div>
                                                            <div className="text-xs text-gray-400">{inq.manufacturer?.city || '—'}</div>
                                                        </td>
                                                        <td className="p-3 text-center">
                                                            <span className={`text-[10px] px-2 py-1 rounded-full font-bold ${statusCfg.color}`}>
                                                                {statusCfg.icon} {statusCfg.label}
                                                            </span>
                                                        </td>
                                                        <td className="p-3 text-center text-gray-600">{inq.distanceKm ? `${inq.distanceKm}km` : '—'}</td>
                                                        <td className="p-3 text-center font-bold">
                                                            {replied?.pricePerUnit ? `₹${replied.pricePerUnit}` : (inq.landedCostPerUnit ? `~₹${Math.round(inq.landedCostPerUnit - 10)}` : '—')}
                                                        </td>
                                                        <td className="p-3 text-center font-bold text-[var(--terracotta)]">
                                                            {inq.landedCostPerUnit ? `₹${inq.landedCostPerUnit}` : '—'}
                                                        </td>
                                                        <td className="p-3 text-center">
                                                            {inq.estimatedMarginPercent != null ? (
                                                                <span className={`font-bold ${inq.estimatedMarginPercent > 20 ? 'text-green-600' : inq.estimatedMarginPercent > 10 ? 'text-yellow-600' : 'text-red-600'}`}>
                                                                    {inq.estimatedMarginPercent}%
                                                                </span>
                                                            ) : '—'}
                                                        </td>
                                                        <td className="p-3 text-center font-bold text-[var(--ink)]">{inq.matchScore || '—'}</td>
                                                        <td className="p-3 text-center text-gray-500">{inq.followUpCount || 0}/2</td>
                                                        <td className="p-3 pr-5 text-center">
                                                            <div className="flex items-center justify-center gap-1">
                                                                <button
                                                                    onClick={() => { setSelectedInquiry(inq); setResponseInput(inq.manufacturerResponse || ''); }}
                                                                    className="text-[10px] px-2 py-1 rounded bg-gray-100 text-gray-700 hover:bg-gray-200 font-bold"
                                                                >
                                                                    View
                                                                </button>
                                                                {inq.manufacturer?.phone && (
                                                                    <a href={`tel:${inq.manufacturer.phone}`} className="text-[10px] px-2 py-1 rounded bg-green-50 text-green-700 hover:bg-green-100 font-bold">📞</a>
                                                                )}
                                                            </div>
                                                        </td>
                                                    </tr>
                                                );
                                            })}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}

            {/* Detail Side Panel */}
            {selectedInquiry && (
                <div className="fixed inset-0 z-50 flex justify-end" onClick={() => setSelectedInquiry(null)}>
                    <div className="absolute inset-0 bg-black/30" />
                    <div className="relative w-full max-w-lg bg-white shadow-2xl overflow-y-auto" onClick={e => e.stopPropagation()}>
                        <div className="p-6 border-b border-gray-100 flex justify-between items-center sticky top-0 bg-white z-10">
                            <h2 className="font-bold text-lg text-[var(--ink)]">Inquiry Detail</h2>
                            <button onClick={() => setSelectedInquiry(null)} className="text-gray-400 hover:text-gray-600 text-2xl">&times;</button>
                        </div>
                        <div className="p-6 space-y-6">
                            {/* Manufacturer */}
                            <div>
                                <h3 className="text-xs uppercase tracking-wider text-gray-400 font-bold mb-2">Manufacturer</h3>
                                <p className="font-bold text-lg text-[var(--ink)]">{selectedInquiry.manufacturer?.name}</p>
                                <p className="text-sm text-gray-500">{selectedInquiry.manufacturer?.city}</p>
                                <div className="flex gap-2 mt-2">
                                    {selectedInquiry.manufacturer?.phone && <a href={`tel:${selectedInquiry.manufacturer.phone}`} className="text-xs px-3 py-1.5 rounded-lg bg-green-50 text-green-700 font-bold">📞 Call</a>}
                                    {selectedInquiry.manufacturer?.email && <a href={`mailto:${selectedInquiry.manufacturer.email}`} className="text-xs px-3 py-1.5 rounded-lg bg-blue-50 text-blue-700 font-bold">✉️ Email</a>}
                                </div>
                            </div>

                            {/* Order Details */}
                            <div>
                                <h3 className="text-xs uppercase tracking-wider text-gray-400 font-bold mb-2">Order Details</h3>
                                <div className="space-y-2 text-sm">
                                    <div className="flex justify-between"><span className="text-gray-500">Product</span><span className="font-bold">{selectedInquiry.productRequested}</span></div>
                                    <div className="flex justify-between"><span className="text-gray-500">Quantity</span><span className="font-bold">{selectedInquiry.quantityRequested}</span></div>
                                    <div className="flex justify-between"><span className="text-gray-500">Delivery To</span><span className="font-bold">{selectedInquiry.deliveryCity}</span></div>
                                    <div className="flex justify-between"><span className="text-gray-500">Distance</span><span className="font-bold">{selectedInquiry.distanceKm}km</span></div>
                                </div>
                            </div>

                            {/* Margin Calculator */}
                            <div className="bg-gray-50 rounded-xl p-4">
                                <h3 className="text-xs uppercase tracking-wider text-gray-400 font-bold mb-3">💰 Margin Calculator</h3>
                                <div className="space-y-2 text-sm">
                                    <div className="flex justify-between"><span className="text-gray-500">Manufacturer Cost</span><span className="font-bold">{selectedInquiry.parsedResponse?.pricePerUnit ? `₹${selectedInquiry.parsedResponse.pricePerUnit}/sqft` : `~₹${Math.round((selectedInquiry.landedCostPerUnit || 100) - 15)}/sqft`}</span></div>
                                    <div className="flex justify-between"><span className="text-gray-500">Freight Estimate</span><span>₹{selectedInquiry.parsedResponse?.freightEstimate || Math.round((selectedInquiry.landedCostPerUnit || 100) * 0.08)}/sqft</span></div>
                                    <div className="flex justify-between"><span className="text-gray-500">Packaging</span><span>₹3/sqft</span></div>
                                    <div className="border-t border-gray-200 my-2" />
                                    <div className="flex justify-between font-bold"><span className="text-[var(--terracotta)]">Landed Cost</span><span className="text-[var(--terracotta)]">₹{selectedInquiry.landedCostPerUnit || '—'}/sqft</span></div>
                                    <div className="flex justify-between"><span className="text-gray-500">Selling Price</span><span className="font-bold">₹120/sqft</span></div>
                                    <div className="border-t border-gray-200 my-2" />
                                    <div className="flex justify-between text-lg font-bold"><span className="text-green-600">Margin</span><span className="text-green-600">{selectedInquiry.estimatedMarginPercent || '—'}%</span></div>
                                </div>
                            </div>

                            {/* Response from manufacturer */}
                            {selectedInquiry.parsedResponse && (
                                <div>
                                    <h3 className="text-xs uppercase tracking-wider text-gray-400 font-bold mb-2">📋 Manufacturer Response</h3>
                                    <div className="space-y-2 text-sm bg-green-50 rounded-xl p-4">
                                        <div className="flex justify-between"><span className="text-gray-600">Available</span><span className="font-bold">{selectedInquiry.parsedResponse.available ? '✅ Yes' : '❌ No'}</span></div>
                                        {selectedInquiry.parsedResponse.pricePerUnit && <div className="flex justify-between"><span className="text-gray-600">Quoted Price</span><span className="font-bold">₹{selectedInquiry.parsedResponse.pricePerUnit}/sqft</span></div>}
                                        {selectedInquiry.parsedResponse.leadTimeDays && <div className="flex justify-between"><span className="text-gray-600">Lead Time</span><span className="font-bold">{selectedInquiry.parsedResponse.leadTimeDays} days</span></div>}
                                        {selectedInquiry.parsedResponse.sizesAvailable && <div className="flex justify-between"><span className="text-gray-600">Sizes</span><span className="font-bold">{selectedInquiry.parsedResponse.sizesAvailable.join(', ')}</span></div>}
                                        {selectedInquiry.parsedResponse.colorsAvailable && <div className="flex justify-between"><span className="text-gray-600">Colors</span><span className="font-bold">{selectedInquiry.parsedResponse.colorsAvailable.join(', ')}</span></div>}
                                        {selectedInquiry.parsedResponse.discountNotes && <p className="text-xs text-green-700 mt-2 italic">{selectedInquiry.parsedResponse.discountNotes}</p>}
                                    </div>
                                </div>
                            )}

                            {/* Enter/Update Response */}
                            <div>
                                <h3 className="text-xs uppercase tracking-wider text-gray-400 font-bold mb-2">📝 Enter Manufacturer Response</h3>
                                <textarea
                                    value={responseInput}
                                    onChange={e => setResponseInput(e.target.value)}
                                    placeholder="Paste the manufacturer's reply here (email, WhatsApp message, etc.)... The system will auto-extract pricing, availability, lead time, sizes."
                                    className="w-full p-3 rounded-xl border border-gray-200 text-sm min-h-[120px] focus:outline-none focus:border-[var(--terracotta)]"
                                />
                                <button
                                    onClick={() => handleParseResponse(selectedInquiry._id)}
                                    disabled={isSaving || !responseInput.trim()}
                                    className="mt-2 w-full py-2.5 bg-[var(--ink)] text-white rounded-xl font-bold text-sm disabled:opacity-50"
                                >
                                    {isSaving ? 'Processing...' : '🧠 Parse & Save Response'}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
