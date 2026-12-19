'use client';

import React, { useEffect, useState, useCallback } from 'react';
import { getDashboardData } from '@/app/actions/dashboard-data';
import Link from 'next/link';
import {
    ShoppingBag,
    Layers,
    Image as ImageIcon,
    Briefcase,
    Users,
    Receipt,
    RefreshCw,
    ArrowRight,
    HelpCircle,
} from 'lucide-react';

interface RecentLead {
    _id: string;
    contact?: string;
    role?: string;
    product?: string;
    status?: string;
    submittedAt?: string;
    isSerious?: boolean;
}

const CATALOG_ACTIONS = [
    {
        title: 'Clay Series',
        subtitle: 'Terracotta bricks, wall tiles, jali, roof tiles & sub-variants',
        href: '/dashboard/products',
        cta: 'Open Catalog',
        icon: ShoppingBag,
        accent: 'bg-[#b45a3c]/10 text-[#b45a3c] group-hover:bg-[#b45a3c] group-hover:text-white',
        border: 'hover:border-[#b45a3c]/40',
    },
    {
        title: 'Stone Series',
        subtitle: 'Concrete brick tiles, cultured stone, flexible sheets & variants',
        href: '/dashboard/modern-products',
        cta: 'Open Catalog',
        icon: Layers,
        accent: 'bg-[#4A6B82]/10 text-[#4A6B82] group-hover:bg-[#4A6B82] group-hover:text-white',
        border: 'hover:border-[#4A6B82]/40',
    },
    {
        title: 'Design Ideas',
        subtitle: 'Upload & label room, wall & facade inspiration photos for both ranges',
        href: '/dashboard/design-ideas',
        cta: 'Open Gallery',
        icon: ImageIcon,
        accent: 'bg-amber-50 text-amber-700 group-hover:bg-amber-600 group-hover:text-white',
        border: 'hover:border-amber-300',
    },
];

const GUIDE_ITEMS = [
    { label: 'Clay / Stone Catalog', desc: 'Add or edit products, prices, specs & color variant photos.' },
    { label: 'Clay / Stone Projects', desc: 'Add real completed buildings, villas & architectural work.' },
    { label: 'Design Ideas', desc: 'Wall & elevation photos shown in the inspiration gallery.' },
    { label: 'Enquiries & Payment Links', desc: 'Check customer quote requests and create GST / payment links.' },
    { label: 'More Tools (Sidebar)', desc: 'Samples, Blog, Homepage Banners, SEO, CRM, Stock & Operations.' },
];

export default function DashboardPage() {
    const [stats, setStats] = useState({
        total: 0,
        new: 0,
        converted: 0,
        abandoned: 0,
    });
    const [recentLeads, setRecentLeads] = useState<RecentLead[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [isRefreshing, setIsRefreshing] = useState(false);
    const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

    const loadData = useCallback(async (showLoading = false) => {
        if (showLoading) setIsRefreshing(true);
        setError(null);
        try {
            const res = await getDashboardData();
            if (res.success && res.stats) {
                setStats({
                    total: res.stats.total,
                    new: res.stats.new,
                    converted: res.stats.converted,
                    abandoned: res.stats.abandoned,
                });
                setRecentLeads(res.recentLeads || []);
                setLastUpdated(new Date());
            } else {
                setError(res.error || 'Failed to load dashboard data.');
            }
        } catch (err) {
            console.error('Failed to load dashboard data:', err);
            setError(err instanceof Error ? err.message : 'Failed to load dashboard data.');
        } finally {
            setLoading(false);
            setIsRefreshing(false);
        }
    }, []);

    useEffect(() => {
        loadData();
        const interval = setInterval(() => {
            loadData(true);
        }, 30000);
        return () => clearInterval(interval);
    }, [loadData]);

    const getStatusColor = (status?: string) => {
        switch (status) {
            case 'new': return 'bg-[var(--terracotta)]/10 text-[var(--terracotta)]';
            case 'contacted': return 'bg-orange-100/60 text-orange-800';
            case 'converted': return 'bg-emerald-50 text-emerald-700';
            case 'payment_pending': return 'bg-amber-50 text-amber-800 font-bold';
            case 'lost': return 'bg-gray-100 text-gray-500';
            default: return 'bg-gray-100 text-gray-700';
        }
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center h-full p-20">
                <div className="w-10 h-10 border-4 border-gray-100 border-t-[var(--terracotta)] rounded-full animate-spin" />
            </div>
        );
    }

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {/* HEADER */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
                <div>
                    <h2 className="text-3xl font-serif text-[var(--ink)]">Website Control Home</h2>
                    <div className="flex items-center gap-3 mt-1">
                        <p className="text-gray-600 text-sm">
                            Manage products, project photos, inspiration gallery & customer enquiries.
                        </p>
                        {isRefreshing && (
                            <span className="text-[10px] bg-[var(--terracotta)]/10 text-[var(--terracotta)] px-2 py-0.5 rounded-full font-bold">
                                Syncing...
                            </span>
                        )}
                        {!isRefreshing && lastUpdated && (
                            <span className="text-[11px] text-gray-400" suppressHydrationWarning>
                                Updated {lastUpdated.toLocaleTimeString()}
                            </span>
                        )}
                    </div>
                </div>
                <button
                    onClick={() => loadData(true)}
                    className="bg-white border border-gray-200 text-gray-700 px-4 py-2 rounded-lg text-sm font-bold shadow-sm hover:bg-gray-50 transition-colors flex items-center gap-2 shrink-0"
                    disabled={isRefreshing}
                >
                    <RefreshCw size={14} className={isRefreshing ? 'animate-spin' : ''} />
                    Refresh
                </button>
            </div>

            {error && (
                <div className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-center justify-between">
                    <span className="text-sm font-medium text-red-800">{error}</span>
                    <button onClick={() => setError(null)} className="text-red-600 hover:text-red-800 font-bold">✕</button>
                </div>
            )}

            {/* 1. WEBSITE CATALOG & PHOTOS (PRIMARY WORKFLOWS) */}
            <section className="space-y-3">
                <div className="flex items-center justify-between">
                    <h3 className="text-xs font-bold text-gray-600 uppercase tracking-widest">Website Catalog & Photos</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {CATALOG_ACTIONS.map((card) => (
                        <Link
                            key={card.href}
                            href={card.href}
                            className={`group bg-white p-5 rounded-2xl shadow-sm border border-gray-200/70 ${card.border} hover:shadow-md transition-all flex flex-col justify-between gap-4`}
                        >
                            <div>
                                <div className={`w-11 h-11 rounded-xl flex items-center justify-center transition-colors mb-4 ${card.accent}`}>
                                    <card.icon className="w-5 h-5" />
                                </div>
                                <h4 className="font-serif text-lg text-[var(--ink)] font-semibold">{card.title}</h4>
                                <p className="text-xs text-gray-600 mt-1 leading-relaxed">{card.subtitle}</p>
                            </div>
                            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--ink)] group-hover:text-[var(--terracotta)] transition-colors whitespace-nowrap">
                                {card.cta} <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform shrink-0" />
                            </span>
                        </Link>
                    ))}

                    {/* Project Showcases Card (Clay + Stone shortcuts together) */}
                    <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-200/70 flex flex-col justify-between gap-4">
                        <div>
                            <div className="w-11 h-11 rounded-xl flex items-center justify-center bg-emerald-50 text-emerald-700 mb-4">
                                <Briefcase className="w-5 h-5" />
                            </div>
                            <h4 className="font-serif text-lg text-[var(--ink)] font-semibold">Project Photos</h4>
                            <p className="text-xs text-gray-600 mt-1 leading-relaxed">
                                Showcase real completed buildings & client sites on the website.
                            </p>
                        </div>
                        <div className="flex gap-2">
                            <Link
                                href="/dashboard/projects"
                                className="flex-1 flex items-center justify-center py-2 px-2.5 rounded-lg bg-[#b45a3c]/10 text-[#b45a3c] hover:bg-[#b45a3c] hover:text-white text-xs font-bold transition-colors whitespace-nowrap"
                            >
                                Clay Sites
                            </Link>
                            <Link
                                href="/dashboard/modern-projects"
                                className="flex-1 flex items-center justify-center py-2 px-2.5 rounded-lg bg-[#4A6B82]/10 text-[#4A6B82] hover:bg-[#4A6B82] hover:text-white text-xs font-bold transition-colors whitespace-nowrap"
                            >
                                Stone Sites
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* 2. CUSTOMERS & BILLING SNAPSHOT */}
            <section className="space-y-3">
                <h3 className="text-xs font-bold text-gray-600 uppercase tracking-widest">Customers & Billing</h3>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                    <Link href="/dashboard/leads" className="bg-white p-5 rounded-2xl shadow-sm border border-gray-200/70 hover:border-[var(--terracotta)]/40 transition-all">
                        <div className="flex items-center justify-between mb-2">
                            <span className="text-xs font-bold text-gray-600 uppercase tracking-wider">New Enquiries</span>
                            <Users className="w-4 h-4 text-[var(--terracotta)]" />
                        </div>
                        <div className="text-3xl font-serif text-[var(--ink)]">{stats.new}</div>
                        <span className="text-[11px] text-[var(--terracotta)] font-semibold mt-1 inline-block">Needs reply →</span>
                    </Link>

                    <Link href="/dashboard/leads" className="bg-white p-5 rounded-2xl shadow-sm border border-gray-200/70 hover:border-gray-300 transition-all">
                        <div className="flex items-center justify-between gap-2 mb-2">
                            <span className="text-xs font-bold text-gray-600 uppercase tracking-wider">Total Leads</span>
                            <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 font-bold whitespace-nowrap shrink-0">Won: {stats.converted}</span>
                        </div>
                        <div className="text-3xl font-serif text-[var(--ink)]">{stats.total}</div>
                        <span className="text-[11px] text-gray-500 mt-1 inline-block">Open full list →</span>
                    </Link>

                    <Link href="/dashboard/orders" className="bg-white p-5 rounded-2xl shadow-sm border border-gray-200/70 hover:border-amber-300 transition-all">
                        <div className="flex items-center justify-between mb-2">
                            <span className="text-xs font-bold text-gray-600 uppercase tracking-wider">Pending Payments</span>
                            <Receipt className="w-4 h-4 text-amber-600" />
                        </div>
                        <div className="text-3xl font-serif text-[var(--ink)]">{stats.abandoned}</div>
                        <span className="text-[11px] text-amber-700 font-semibold mt-1 inline-block">Check invoices →</span>
                    </Link>

                    <Link href="/dashboard/orders/create" className="bg-[#2A1E16] text-white p-5 rounded-2xl shadow-sm hover:bg-[#3d2d22] transition-all flex flex-col justify-between">
                        <div>
                            <span className="text-[10px] font-bold uppercase tracking-widest text-white/60">Quick Billing</span>
                            <div className="text-lg font-serif mt-1">Create Invoice / Link</div>
                        </div>
                        <span className="text-xs font-bold text-[#e28564] mt-3 inline-flex items-center gap-1">
                            Generate now <ArrowRight className="w-3.5 h-3.5" />
                        </span>
                    </Link>
                </div>
            </section>

            {/* 3. RECENT ENQUIRIES + SIMPLE SYSTEM GUIDE */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-gray-200/70 overflow-hidden">
                    <div className="px-6 py-5 border-b border-gray-100 flex justify-between items-center">
                        <div>
                            <h3 className="font-bold text-[var(--ink)] text-base">Recent Customer Enquiries</h3>
                            <p className="text-xs text-gray-500 mt-0.5">Latest quote & sample requests from the website</p>
                        </div>
                        <Link href="/dashboard/leads" className="text-xs text-[var(--terracotta)] font-bold uppercase tracking-wider hover:underline">
                            View All →
                        </Link>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm text-left">
                            <thead className="bg-gray-50/70 text-gray-600 font-medium uppercase text-[10px] tracking-widest">
                                <tr>
                                    <th className="px-6 py-3.5">Customer</th>
                                    <th className="px-4 py-3.5">Product</th>
                                    <th className="px-4 py-3.5">Date</th>
                                    <th className="px-4 py-3.5">Status</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {recentLeads.length > 0 ? (
                                    recentLeads.map((lead) => (
                                        <tr key={lead._id} className="hover:bg-gray-50/60 transition-colors">
                                            <td className="px-6 py-3.5 font-bold text-[var(--ink)]">
                                                {lead.contact || 'Customer'}
                                                {lead.isSerious && <span className="ml-1.5 text-xs">🔥</span>}
                                                {lead.role && <div className="text-[11px] text-gray-500 font-normal">{lead.role}</div>}
                                            </td>
                                            <td className="px-4 py-3.5 text-gray-600 max-w-[160px] truncate" title={lead.product}>
                                                {lead.product || '—'}
                                            </td>
                                            <td className="px-4 py-3.5 text-gray-500 text-xs font-mono whitespace-nowrap">
                                                {lead.submittedAt
                                                    ? new Date(lead.submittedAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })
                                                    : '—'}
                                            </td>
                                            <td className="px-4 py-3.5">
                                                <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${getStatusColor(lead.status)}`}>
                                                    {lead.status || 'new'}
                                                </span>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan={4} className="text-center py-8 text-gray-500">
                                            No enquiries found yet.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* SYSTEM GUIDE CARD */}
                <div className="bg-white rounded-2xl shadow-sm border border-gray-200/70 p-6 flex flex-col justify-between">
                    <div>
                        <div className="flex items-center gap-2 mb-4">
                            <HelpCircle className="w-4 h-4 text-[var(--terracotta)]" />
                            <h3 className="font-bold text-[var(--ink)] text-base">Which Tool Does What?</h3>
                        </div>
                        <ul className="space-y-3.5">
                            {GUIDE_ITEMS.map((item) => (
                                <li key={item.label} className="border-b border-gray-100 pb-3 last:border-0 last:pb-0">
                                    <div className="text-xs font-bold text-[var(--ink)]">{item.label}</div>
                                    <div className="text-xs text-gray-600 mt-0.5 leading-relaxed">{item.desc}</div>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
}
