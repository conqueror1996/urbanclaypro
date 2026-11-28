'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { FetchLeads, UpdateLeadStatus, DeleteLeads } from '@/app/actions/campaigns';

interface Lead {
    _id: string;
    name: string;
    firmName: string;
    email: string;
    phone?: string;
    city: string;
    status: string;
    opens: number;
    lastOpenedAt?: string;
    hasRequestedSample?: boolean;
    scrapedAt: string;
    sourceUrl?: string;
    tags?: string[];
}

interface LeadManagerProps {
    onCompose: (ids: string[]) => void;
}

export default function LeadManager({ onCompose }: LeadManagerProps) {
    const [leads, setLeads] = useState<Lead[]>([]);
    const [loading, setLoading] = useState(true);
    const [selected, setSelected] = useState<Set<string>>(new Set());
    const [total, setTotal] = useState(0);
    const [cities, setCities] = useState<string[]>([]);
    const [page, setPage] = useState(0);
    const PAGE_SIZE = 25;

    // Filters
    const [filterCity, setFilterCity] = useState('all');
    const [filterStatus, setFilterStatus] = useState('all');
    const [search, setSearch] = useState('');
    const [debouncedSearch, setDebouncedSearch] = useState('');

    // Debounce search
    useEffect(() => {
        const timer = setTimeout(() => setDebouncedSearch(search), 400);
        return () => clearTimeout(timer);
    }, [search]);

    const fetchData = useCallback(async () => {
        setLoading(true);
        const result = await FetchLeads({
            city: filterCity,
            status: filterStatus,
            search: debouncedSearch || undefined,
            limit: PAGE_SIZE,
            offset: page * PAGE_SIZE,
        });
        if (result.success) {
            setLeads(result.leads || []);
            setTotal(result.total || 0);
            if (result.cities && result.cities.length > 0) setCities(result.cities);
        }
        setLoading(false);
    }, [filterCity, filterStatus, debouncedSearch, page]);

    useEffect(() => { fetchData(); }, [fetchData]);
    useEffect(() => { setPage(0); }, [filterCity, filterStatus, debouncedSearch]);

    const toggleSelect = (id: string) => {
        const newSet = new Set(selected);
        if (newSet.has(id)) newSet.delete(id);
        else newSet.add(id);
        setSelected(newSet);
    };

    const toggleAll = () => {
        if (selected.size === leads.length) setSelected(new Set());
        else setSelected(new Set(leads.map(l => l._id)));
    };

    const handleDelete = async () => {
        if (selected.size === 0) return;
        if (!confirm(`Delete ${selected.size} leads permanently?`)) return;
        await DeleteLeads(Array.from(selected));
        setSelected(new Set());
        fetchData();
    };

    const handleStatusChange = async (status: string) => {
        for (const id of Array.from(selected)) {
            await UpdateLeadStatus(id, status);
        }
        setSelected(new Set());
        fetchData();
    };

    const totalPages = Math.ceil(total / PAGE_SIZE);
    const statusCounts = {
        all: total,
        new: leads.filter(l => l.status === 'new').length,
        contacted: leads.filter(l => l.status === 'contacted').length,
        replied: leads.filter(l => l.status === 'replied').length,
    };

    return (
        <div className="space-y-4">
            {/* Stats Bar */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
                    <div className="text-xs font-bold uppercase text-gray-400 tracking-wider">Total Leads</div>
                    <div className="text-2xl font-serif text-[var(--ink)] mt-1">{total}</div>
                </div>
                <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
                    <div className="text-xs font-bold uppercase text-gray-400 tracking-wider">Cities</div>
                    <div className="text-2xl font-serif text-blue-600 mt-1">{cities.length}</div>
                </div>
                <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
                    <div className="text-xs font-bold uppercase text-gray-400 tracking-wider">With Opens</div>
                    <div className="text-2xl font-serif text-green-600 mt-1">{leads.filter(l => l.opens > 0).length}</div>
                </div>
                <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
                    <div className="text-xs font-bold uppercase text-gray-400 tracking-wider">Selected</div>
                    <div className="text-2xl font-serif text-[var(--terracotta)] mt-1">{selected.size}</div>
                </div>
            </div>

            {/* Filters + Actions */}
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm">
                <div className="p-4 border-b border-gray-100 flex flex-wrap gap-3 items-center">
                    {/* Search */}
                    <div className="relative flex-1 min-w-[200px]">
                        <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                        <input
                            type="text"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Search firms, names, emails..."
                            className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-[var(--terracotta)] focus:ring-1 focus:ring-[var(--terracotta)]"
                        />
                    </div>

                    {/* City Filter */}
                    <select
                        value={filterCity}
                        onChange={(e) => setFilterCity(e.target.value)}
                        className="bg-gray-50 border border-gray-200 rounded-lg px-3 py-2.5 text-sm text-[var(--ink)] focus:outline-none focus:border-[var(--terracotta)]"
                    >
                        <option value="all">All Cities</option>
                        {cities.filter(Boolean).map(c => (
                            <option key={c} value={c}>{c}</option>
                        ))}
                    </select>

                    {/* Status Filter */}
                    <select
                        value={filterStatus}
                        onChange={(e) => setFilterStatus(e.target.value)}
                        className="bg-gray-50 border border-gray-200 rounded-lg px-3 py-2.5 text-sm text-[var(--ink)] focus:outline-none focus:border-[var(--terracotta)]"
                    >
                        <option value="all">All Status</option>
                        <option value="new">New</option>
                        <option value="contacted">Contacted</option>
                        <option value="replied">Replied</option>
                        <option value="converted">Converted</option>
                    </select>

                    <div className="w-px h-8 bg-gray-200 hidden md:block" />

                    {/* Bulk Actions */}
                    {selected.size > 0 && (
                        <div className="flex gap-2">
                            <button
                                onClick={() => onCompose(Array.from(selected))}
                                className="bg-[var(--terracotta)] text-white px-4 py-2 rounded-lg text-sm font-bold shadow-sm hover:bg-[#a85638] transition-colors"
                            >
                                ✉ Email ({selected.size})
                            </button>
                            <button
                                onClick={() => handleStatusChange('contacted')}
                                className="bg-orange-50 text-orange-600 px-3 py-2 rounded-lg text-sm font-bold hover:bg-orange-100 transition-colors"
                            >
                                Mark Contacted
                            </button>
                            <button
                                onClick={handleDelete}
                                className="bg-red-50 text-red-500 px-3 py-2 rounded-lg text-sm font-bold hover:bg-red-100 transition-colors"
                            >
                                Delete
                            </button>
                        </div>
                    )}
                </div>

                {/* Table */}
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                        <thead className="bg-gray-50/80 text-gray-500 font-medium uppercase text-[10px] tracking-widest">
                            <tr>
                                <th className="px-5 py-3 w-10">
                                    <input
                                        type="checkbox"
                                        checked={selected.size === leads.length && leads.length > 0}
                                        onChange={toggleAll}
                                        className="rounded border-gray-300 text-[var(--terracotta)] focus:ring-[var(--terracotta)]"
                                    />
                                </th>
                                <th className="px-5 py-3">Architect / Firm</th>
                                <th className="px-5 py-3">Contact</th>
                                <th className="px-5 py-3">City</th>
                                <th className="px-5 py-3">Engagement</th>
                                <th className="px-5 py-3">Status</th>
                                <th className="px-5 py-3">Added</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                            {loading ? (
                                <tr>
                                    <td colSpan={7} className="text-center py-16 text-gray-400">
                                        <svg className="animate-spin w-6 h-6 mx-auto mb-2 text-[var(--terracotta)]" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" /></svg>
                                        Loading...
                                    </td>
                                </tr>
                            ) : leads.length === 0 ? (
                                <tr>
                                    <td colSpan={7} className="text-center py-16 text-gray-400">
                                        <div className="text-4xl mb-3">📭</div>
                                        No leads found. Use the &quot;Find Leads&quot; tab to start discovering.
                                    </td>
                                </tr>
                            ) : leads.map((lead) => (
                                <tr key={lead._id} className={`hover:bg-gray-50/60 transition-colors ${selected.has(lead._id) ? 'bg-orange-50/30' : ''}`}>
                                    <td className="px-5 py-3">
                                        <input
                                            type="checkbox"
                                            checked={selected.has(lead._id)}
                                            onChange={() => toggleSelect(lead._id)}
                                            className="rounded border-gray-300 text-[var(--terracotta)] focus:ring-[var(--terracotta)]"
                                        />
                                    </td>
                                    <td className="px-5 py-3">
                                        <div className="font-bold text-[var(--ink)] text-sm">{lead.firmName}</div>
                                        <div className="text-xs text-gray-400">{lead.name}</div>
                                    </td>
                                    <td className="px-5 py-3">
                                        <div className="font-mono text-xs text-gray-600">{lead.email}</div>
                                        {lead.phone && <div className="text-xs text-gray-400 mt-0.5">{lead.phone}</div>}
                                    </td>
                                    <td className="px-5 py-3">
                                        <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded text-xs font-bold">{lead.city}</span>
                                    </td>
                                    <td className="px-5 py-3">
                                        {lead.opens > 0 ? (
                                            <div className="flex items-center gap-1.5 text-green-600 text-xs font-bold bg-green-50 px-2.5 py-1 rounded-full w-fit">
                                                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                                                {lead.opens} opens
                                            </div>
                                        ) : lead.status === 'contacted' ? (
                                            <span className="text-xs text-gray-400">Delivered</span>
                                        ) : (
                                            <span className="text-xs text-gray-300">—</span>
                                        )}
                                        {lead.hasRequestedSample && (
                                            <div className="mt-1 text-[10px] bg-orange-100 text-[var(--terracotta)] font-bold px-2 py-0.5 rounded inline-block">
                                                🔥 Sample
                                            </div>
                                        )}
                                    </td>
                                    <td className="px-5 py-3">
                                        <span className={`text-[10px] uppercase font-bold tracking-wider px-2 py-1 rounded-full ${
                                            lead.status === 'new' ? 'bg-blue-50 text-blue-600' :
                                            lead.status === 'contacted' ? 'bg-orange-50 text-orange-600' :
                                            lead.status === 'replied' ? 'bg-purple-50 text-purple-600' :
                                            lead.status === 'converted' ? 'bg-green-50 text-green-600' :
                                            'bg-gray-50 text-gray-500'
                                        }`}>
                                            {lead.status}
                                        </span>
                                    </td>
                                    <td className="px-5 py-3 text-xs text-gray-400 whitespace-nowrap">
                                        {lead.scrapedAt ? new Date(lead.scrapedAt).toLocaleDateString('en-IN', { day: '2-digit', month: 'short' }) : '—'}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                    <div className="p-4 border-t border-gray-100 flex items-center justify-between">
                        <span className="text-xs text-gray-400">
                            Showing {page * PAGE_SIZE + 1}–{Math.min((page + 1) * PAGE_SIZE, total)} of {total}
                        </span>
                        <div className="flex gap-2">
                            <button
                                onClick={() => setPage(Math.max(0, page - 1))}
                                disabled={page === 0}
                                className="px-3 py-1.5 rounded-lg text-sm bg-gray-100 text-gray-600 disabled:opacity-30 hover:bg-gray-200 transition-colors"
                            >
                                ← Prev
                            </button>
                            <span className="px-3 py-1.5 text-sm text-gray-500">{page + 1} / {totalPages}</span>
                            <button
                                onClick={() => setPage(Math.min(totalPages - 1, page + 1))}
                                disabled={page >= totalPages - 1}
                                className="px-3 py-1.5 rounded-lg text-sm bg-gray-100 text-gray-600 disabled:opacity-30 hover:bg-gray-200 transition-colors"
                            >
                                Next →
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
