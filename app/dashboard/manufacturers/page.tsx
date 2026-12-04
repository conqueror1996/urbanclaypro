'use client';

import React, { useEffect, useState } from 'react';
import { serverFetch } from '@/app/actions/dashboard-data';

interface Manufacturer {
    _id: string;
    name: string;
    location?: string;
    city?: string;
    state?: string;
    capacity?: number;
    phone?: string;
    email?: string;
    rating?: number;
    qualityScore?: number;
    onTimeDeliveryRate?: number;
    leadTimeDays?: number;
    range?: string;
    isActive?: boolean;
    totalOrdersCompleted?: number;
    geoLocation?: { lat: number; lng: number };
    products?: Array<{
        manualProductName?: string;
        purchaseCost?: number;
        product?: { title?: string };
    }>;
}

export default function ManufacturersDashboard() {
    const [manufacturers, setManufacturers] = useState<Manufacturer[]>([]);
    const [loading, setLoading] = useState(true);
    const [view, setView] = useState<'grid' | 'table'>('grid');
    const [filterRange, setFilterRange] = useState<'all' | 'classic' | 'modern' | 'both'>('all');

    const fetchManufacturers = async () => {
        try {
            const query = `*[_type == "manufacturer"] | order(name asc) {
                _id, name, location, city, state, capacity, phone, email, rating,
                qualityScore, onTimeDeliveryRate, leadTimeDays, range, isActive,
                totalOrdersCompleted, geoLocation,
                products[] {
                    manualProductName,
                    purchaseCost,
                    "product": product-> { title }
                }
            }`;
            const res = await serverFetch(query);
            setManufacturers(res.data || []);
        } catch (error) {
            console.error('Error fetching manufacturers:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => { fetchManufacturers(); }, []);

    const filtered = manufacturers.filter(m => {
        if (filterRange === 'all') return true;
        return m.range === filterRange || m.range === 'both';
    });

    const activeCount = manufacturers.filter(m => m.isActive !== false).length;
    const avgRating = manufacturers.length > 0
        ? (manufacturers.reduce((s, m) => s + (m.rating || 0), 0) / manufacturers.filter(m => m.rating).length).toFixed(1)
        : '—';

    return (
        <div className="space-y-8">
            {/* Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-serif text-[var(--ink)]">Manufacturers</h1>
                    <p className="text-gray-500 mt-1">Manage production partners, costs, and performance.</p>
                </div>
                <div className="flex items-center gap-3">
                    <select
                        value={filterRange}
                        onChange={e => setFilterRange(e.target.value as typeof filterRange)}
                        className="px-3 py-2 rounded-lg border border-gray-200 text-sm"
                    >
                        <option value="all">All Ranges</option>
                        <option value="classic">Clay Series</option>
                        <option value="modern">Stone Series</option>
                        <option value="both">Both Ranges</option>
                    </select>
                    <div className="flex border border-gray-200 rounded-lg overflow-hidden">
                        <button onClick={() => setView('grid')} className={`px-3 py-2 text-sm ${view === 'grid' ? 'bg-[var(--ink)] text-white' : 'bg-white text-gray-600'}`}>Grid</button>
                        <button onClick={() => setView('table')} className={`px-3 py-2 text-sm ${view === 'table' ? 'bg-[var(--ink)] text-white' : 'bg-white text-gray-600'}`}>Table</button>
                    </div>
                </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                    { label: 'Total Partners', value: manufacturers.length, icon: '🏭' },
                    { label: 'Active', value: activeCount, icon: '🟢' },
                    { label: 'Avg Rating', value: `${avgRating}★`, icon: '⭐' },
                    { label: 'With Geo', value: manufacturers.filter(m => m.geoLocation).length, icon: '📍' },
                ].map((stat, i) => (
                    <div key={i} className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
                        <div className="text-2xl mb-1">{stat.icon}</div>
                        <div className="text-2xl font-bold text-[var(--ink)]">{stat.value}</div>
                        <div className="text-xs text-gray-500 uppercase tracking-wider font-bold">{stat.label}</div>
                    </div>
                ))}
            </div>

            {loading ? (
                <div className="flex items-center justify-center p-20">
                    <div className="w-10 h-10 border-4 border-gray-100 border-t-[var(--terracotta)] rounded-full animate-spin"></div>
                </div>
            ) : view === 'grid' ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filtered.map((m) => (
                        <div key={m._id} className={`bg-white p-6 rounded-2xl border shadow-sm hover:shadow-md transition-all ${m.isActive === false ? 'opacity-50 border-gray-200' : 'border-gray-100'}`}>
                            <div className="flex justify-between items-start mb-4">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 bg-indigo-50 text-indigo-600 rounded-lg flex items-center justify-center font-bold text-lg">🏭</div>
                                    <div>
                                        <h3 className="font-bold text-[var(--ink)] leading-tight">{m.name}</h3>
                                        <p className="text-xs text-gray-500">{m.city || m.location || 'Location not set'}{m.state ? `, ${m.state}` : ''}</p>
                                    </div>
                                </div>
                                <span className={`text-xs px-2 py-1 rounded-full font-bold ${m.isActive === false ? 'bg-red-50 text-red-600' : 'bg-green-50 text-green-600'}`}>
                                    {m.isActive === false ? 'Inactive' : 'Active'}
                                </span>
                            </div>

                            {/* Range badge */}
                            <div className="flex items-center gap-2 mb-4">
                                <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider ${
                                    m.range === 'modern' ? 'bg-blue-50 text-blue-600' : m.range === 'both' ? 'bg-purple-50 text-purple-600' : 'bg-orange-50 text-orange-600'
                                }`}>
                                    {m.range === 'modern' ? 'Modern' : m.range === 'both' ? 'Both' : 'Classic'}
                                </span>
                                {m.geoLocation && <span className="text-[10px] px-2 py-0.5 rounded-full bg-green-50 text-green-600 font-bold">📍 Geo Set</span>}
                            </div>

                            {/* Products */}
                            {m.products && m.products.length > 0 && (
                                <div className="mb-4">
                                    <p className="text-[10px] uppercase tracking-wider text-gray-400 font-bold mb-2">Products & Costs</p>
                                    <div className="space-y-1">
                                        {m.products.slice(0, 3).map((p, i) => (
                                            <div key={i} className="flex justify-between text-xs">
                                                <span className="text-gray-600 truncate mr-2">{p.product?.title || p.manualProductName || 'Unnamed'}</span>
                                                <span className="font-bold text-[var(--ink)] shrink-0">{p.purchaseCost ? `₹${p.purchaseCost}/sqft` : '—'}</span>
                                            </div>
                                        ))}
                                        {m.products.length > 3 && <p className="text-[10px] text-gray-400">+{m.products.length - 3} more</p>}
                                    </div>
                                </div>
                            )}

                            {/* Metrics */}
                            <div className="grid grid-cols-3 gap-2 pt-4 border-t border-gray-100">
                                <div className="text-center">
                                    <div className="text-sm font-bold text-[var(--ink)]">{m.rating ? `${m.rating}★` : '—'}</div>
                                    <div className="text-[9px] text-gray-400 uppercase">Rating</div>
                                </div>
                                <div className="text-center">
                                    <div className="text-sm font-bold text-[var(--ink)]">{m.onTimeDeliveryRate ? `${m.onTimeDeliveryRate}%` : '—'}</div>
                                    <div className="text-[9px] text-gray-400 uppercase">On-Time</div>
                                </div>
                                <div className="text-center">
                                    <div className="text-sm font-bold text-[var(--ink)]">{m.leadTimeDays ? `${m.leadTimeDays}d` : '—'}</div>
                                    <div className="text-[9px] text-gray-400 uppercase">Lead Time</div>
                                </div>
                            </div>

                            {/* Contact */}
                            <div className="flex items-center gap-2 mt-4 pt-3 border-t border-gray-100">
                                {m.phone && (
                                    <a href={`tel:${m.phone}`} className="flex-1 text-center text-xs py-2 rounded-lg bg-green-50 text-green-700 font-bold hover:bg-green-100 transition-colors">
                                        📞 {m.phone}
                                    </a>
                                )}
                                {m.email && (
                                    <a href={`mailto:${m.email}`} className="flex-1 text-center text-xs py-2 rounded-lg bg-blue-50 text-blue-700 font-bold hover:bg-blue-100 transition-colors truncate px-2">
                                        ✉️ Email
                                    </a>
                                )}
                            </div>
                        </div>
                    ))}
                    {filtered.length === 0 && (
                        <div className="col-span-full text-center py-20 bg-white rounded-2xl border border-dashed border-gray-200 text-gray-500">
                            No manufacturers found. Add manufacturers via Sanity Studio.
                        </div>
                    )}
                </div>
            ) : (
                /* Table View */
                <div className="bg-white rounded-2xl border border-gray-100 overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead>
                            <tr className="border-b border-gray-100 bg-gray-50/50">
                                <th className="text-left p-4 font-bold text-xs uppercase tracking-wider text-gray-500">Name</th>
                                <th className="text-left p-4 font-bold text-xs uppercase tracking-wider text-gray-500">City</th>
                                <th className="text-center p-4 font-bold text-xs uppercase tracking-wider text-gray-500">Range</th>
                                <th className="text-center p-4 font-bold text-xs uppercase tracking-wider text-gray-500">Rating</th>
                                <th className="text-center p-4 font-bold text-xs uppercase tracking-wider text-gray-500">On-Time</th>
                                <th className="text-center p-4 font-bold text-xs uppercase tracking-wider text-gray-500">Lead Time</th>
                                <th className="text-center p-4 font-bold text-xs uppercase tracking-wider text-gray-500">Capacity</th>
                                <th className="text-center p-4 font-bold text-xs uppercase tracking-wider text-gray-500">Geo</th>
                                <th className="text-center p-4 font-bold text-xs uppercase tracking-wider text-gray-500">Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filtered.map(m => (
                                <tr key={m._id} className="border-b border-gray-50 hover:bg-gray-50/50">
                                    <td className="p-4 font-bold text-[var(--ink)]">{m.name}</td>
                                    <td className="p-4 text-gray-600">{m.city || m.location || '—'}</td>
                                    <td className="p-4 text-center">
                                        <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${m.range === 'modern' ? 'bg-blue-50 text-blue-600' : 'bg-orange-50 text-orange-600'}`}>
                                            {m.range || 'classic'}
                                        </span>
                                    </td>
                                    <td className="p-4 text-center font-bold">{m.rating ? `${m.rating}★` : '—'}</td>
                                    <td className="p-4 text-center">{m.onTimeDeliveryRate ? `${m.onTimeDeliveryRate}%` : '—'}</td>
                                    <td className="p-4 text-center">{m.leadTimeDays ? `${m.leadTimeDays}d` : '—'}</td>
                                    <td className="p-4 text-center">{m.capacity ? `${m.capacity} sqft` : '—'}</td>
                                    <td className="p-4 text-center">{m.geoLocation ? '📍' : '❌'}</td>
                                    <td className="p-4 text-center">
                                        <span className={`text-xs px-2 py-1 rounded-full font-bold ${m.isActive === false ? 'bg-red-50 text-red-600' : 'bg-green-50 text-green-600'}`}>
                                            {m.isActive === false ? '🔴' : '🟢'}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}
