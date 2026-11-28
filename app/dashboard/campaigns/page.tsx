'use client';

import React, { useState } from 'react';
import LeadScraper from '@/components/dashboard/campaigns/LeadScraper';
import LeadManager from '@/components/dashboard/campaigns/LeadManager';
import EmailComposer from '@/components/dashboard/campaigns/EmailComposer';
import CampaignReports from '@/components/dashboard/campaigns/CampaignReports';

type Tab = 'scrape' | 'leads' | 'email' | 'reports';

const TABS: { key: Tab; label: string; icon: string; desc: string }[] = [
    { key: 'scrape', label: 'Find Leads', icon: '🔍', desc: 'Auto-discover architects' },
    { key: 'leads', label: 'Database', icon: '📋', desc: 'Manage lead list' },
    { key: 'email', label: 'Compose', icon: '✉️', desc: 'Create & send campaigns' },
    { key: 'reports', label: 'Analytics', icon: '📊', desc: 'Track performance' },
];

export default function CampaignsPage() {
    const [activeTab, setActiveTab] = useState<Tab>('leads');
    const [selectedLeads, setSelectedLeads] = useState<string[]>([]);
    const [refreshKey, setRefreshKey] = useState(0);

    return (
        <div className="space-y-6 animate-in fade-in duration-500">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:justify-between md:items-end gap-4">
                <div>
                    <h2 className="text-3xl font-serif text-[var(--ink)]">Email Campaigns</h2>
                    <p className="text-gray-400 mt-1 text-sm">Discover architects, build your database, and launch targeted outreach.</p>
                </div>

                {/* Tab Navigation */}
                <div className="bg-white p-1 rounded-xl shadow-sm border border-gray-100 flex items-center gap-1">
                    {TABS.map((tab) => (
                        <button
                            key={tab.key}
                            onClick={() => setActiveTab(tab.key)}
                            className={`px-4 py-2 rounded-lg text-sm font-bold transition-all flex items-center gap-2 ${
                                activeTab === tab.key
                                    ? 'bg-[var(--ink)] text-white shadow-md'
                                    : 'text-gray-500 hover:bg-gray-50'
                            }`}
                            title={tab.desc}
                        >
                            <span className="text-sm">{tab.icon}</span>
                            <span className="hidden sm:inline">{tab.label}</span>
                        </button>
                    ))}
                </div>
            </div>

            {/* Workflow Hint */}
            {activeTab === 'leads' && selectedLeads.length === 0 && (
                <div className="bg-blue-50 border border-blue-100 rounded-xl px-5 py-3 flex items-center gap-3 text-sm">
                    <span className="text-blue-500 text-lg">💡</span>
                    <span className="text-blue-700">
                        <strong>Workflow:</strong> Find Leads → Select from Database → Compose & Send → Track in Analytics
                    </span>
                </div>
            )}

            {/* Content */}
            <div className="min-h-[500px]">
                {activeTab === 'scrape' && (
                    <LeadScraper
                        onLeadsAdded={() => {
                            setRefreshKey(k => k + 1);
                            setActiveTab('leads');
                        }}
                    />
                )}

                {activeTab === 'leads' && (
                    <LeadManager
                        key={`leads-${refreshKey}`}
                        onCompose={(leads) => {
                            setSelectedLeads(leads);
                            setActiveTab('email');
                        }}
                    />
                )}

                {activeTab === 'email' && (
                    <EmailComposer
                        initialRecipients={selectedLeads}
                        onSent={() => {
                            setSelectedLeads([]);
                            setRefreshKey(k => k + 1);
                        }}
                    />
                )}

                {activeTab === 'reports' && (
                    <CampaignReports key={`reports-${refreshKey}`} />
                )}
            </div>
        </div>
    );
}
