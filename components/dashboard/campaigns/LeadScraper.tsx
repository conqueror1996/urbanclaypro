'use client';

import React, { useState, useCallback } from 'react';
import { ScrapeArchitects } from '@/app/actions/campaigns';
import { ImportLeadsCSV } from '@/app/actions/campaigns';

interface LeadScraperProps {
    onLeadsAdded: () => void;
}

export default function LeadScraper({ onLeadsAdded }: LeadScraperProps) {
    const [city, setCity] = useState('');
    const [isScraping, setIsScraping] = useState(false);
    const [progress, setProgress] = useState(0);
    const [logs, setLogs] = useState<string[]>([]);
    const [mode, setMode] = useState<'scrape' | 'csv'>('scrape');
    const [csvData, setCsvData] = useState('');
    const [isImporting, setIsImporting] = useState(false);

    const addLog = useCallback((msg: string) => {
        setLogs(prev => [...prev, msg]);
    }, []);

    const startScrape = async () => {
        if (!city) return;
        setIsScraping(true);
        setLogs([]);
        setProgress(0);

        addLog(`🚀 Initializing Deep Search Engine...`);
        await new Promise(r => setTimeout(r, 300));
        addLog(`🔎 Targeting directories for "${city}"...`);
        setProgress(15);
        await new Promise(r => setTimeout(r, 200));
        addLog(`📡 Multi-vector DuckDuckGo scan: 3 queries...`);
        setProgress(30);

        try {
            const result = await ScrapeArchitects(city);
            setProgress(70);

            if (result.success) {
                addLog(`✅ Scan complete.`);
                addLog(`📊 Found ${result.count} firms with verified emails.`);
                setProgress(85);

                if (result.leads && Array.isArray(result.leads)) {
                    result.leads.slice(0, 8).forEach((l: any) => {
                        addLog(`  + ${l.firmName} <${l.email}>`);
                    });
                    if (result.leads.length > 8) {
                        addLog(`  ... and ${result.leads.length - 8} more`);
                    }
                }

                addLog(`💾 Saved to database. De-duplicated.`);
            } else {
                addLog(`❌ Error: ${result.error}`);
            }
        } catch (e: any) {
            addLog(`❌ System Error: ${e.message || e}`);
        }

        setProgress(100);
        await new Promise(r => setTimeout(r, 600));
        setIsScraping(false);
        onLeadsAdded();
    };

    const handleCSVImport = async () => {
        if (!csvData.trim()) return;
        setIsImporting(true);

        try {
            const result = await ImportLeadsCSV(csvData);
            if (result.success) {
                alert(`Imported ${result.imported} leads (${result.skipped} duplicates skipped)`);
                setCsvData('');
                onLeadsAdded();
            } else {
                alert(`Import failed: ${result.error}`);
            }
        } catch (e: any) {
            alert(`Import error: ${e.message}`);
        }
        setIsImporting(false);
    };

    return (
        <div className="space-y-6">
            {/* Mode Toggle */}
            <div className="flex gap-2">
                <button
                    onClick={() => setMode('scrape')}
                    className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${mode === 'scrape' ? 'bg-[var(--ink)] text-white' : 'bg-white text-gray-500 border border-gray-200'}`}
                >
                    🔍 Auto-Scrape
                </button>
                <button
                    onClick={() => setMode('csv')}
                    className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${mode === 'csv' ? 'bg-[var(--ink)] text-white' : 'bg-white text-gray-500 border border-gray-200'}`}
                >
                    📄 CSV Import
                </button>
            </div>

            {mode === 'scrape' ? (
                <div className="grid md:grid-cols-2 gap-6">
                    {/* Control Panel */}
                    <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-center">
                        <div className="w-14 h-14 bg-[var(--terracotta)]/10 rounded-2xl flex items-center justify-center mb-5">
                            <svg className="w-7 h-7 text-[var(--terracotta)]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                        </div>
                        <h3 className="text-xl font-serif text-[var(--ink)] mb-1">Lead Discovery Bot</h3>
                        <p className="text-gray-400 text-sm mb-6">Auto-discover architects and designers in any city. Crawls websites, extracts verified emails.</p>

                        <div className="space-y-4">
                            <div>
                                <label className="text-xs font-bold uppercase text-gray-500 tracking-wider mb-2 block">Target City</label>
                                <input
                                    type="text"
                                    value={city}
                                    onChange={(e) => setCity(e.target.value)}
                                    placeholder="e.g. Hyderabad, Mumbai, Bangalore"
                                    onKeyDown={(e) => e.key === 'Enter' && startScrape()}
                                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-[var(--ink)] focus:outline-none focus:border-[var(--terracotta)] focus:ring-1 focus:ring-[var(--terracotta)]"
                                />
                            </div>
                            <button
                                onClick={startScrape}
                                disabled={isScraping || !city}
                                className={`w-full py-3.5 rounded-xl font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-2 text-sm ${isScraping ? 'bg-gray-100 text-gray-500 cursor-not-allowed' : 'bg-[var(--terracotta)] text-white hover:bg-[#a85638] shadow-lg shadow-orange-900/20'}`}
                            >
                                {isScraping ? (
                                    <>
                                        <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" /></svg>
                                        Bot Running...
                                    </>
                                ) : 'Start Discovery'}
                            </button>
                        </div>

                        <div className="mt-6 grid grid-cols-3 gap-3 text-center">
                            <div className="bg-gray-50 rounded-lg p-3">
                                <div className="text-[10px] text-gray-400 uppercase font-bold">Engine</div>
                                <div className="text-xs font-bold text-[var(--ink)] mt-1">DuckDuckGo</div>
                            </div>
                            <div className="bg-gray-50 rounded-lg p-3">
                                <div className="text-[10px] text-gray-400 uppercase font-bold">Max Targets</div>
                                <div className="text-xs font-bold text-[var(--ink)] mt-1">20 sites</div>
                            </div>
                            <div className="bg-gray-50 rounded-lg p-3">
                                <div className="text-[10px] text-gray-400 uppercase font-bold">De-Dupe</div>
                                <div className="text-xs font-bold text-green-600 mt-1">Active</div>
                            </div>
                        </div>
                    </div>

                    {/* Terminal */}
                    <div className="bg-[#0d1117] rounded-2xl shadow-2xl overflow-hidden flex flex-col font-mono text-sm min-h-[400px]">
                        <div className="bg-[#161b22] px-4 py-2.5 flex items-center gap-2 border-b border-white/5">
                            <div className="flex gap-1.5">
                                <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
                                <div className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
                                <div className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
                            </div>
                            <span className="text-white/20 text-xs ml-2">lead_discovery — node</span>
                            {isScraping && <span className="ml-auto text-green-400 text-[10px] animate-pulse">● RUNNING</span>}
                        </div>
                        <div className="p-5 text-green-400 flex-1 overflow-y-auto space-y-1.5 max-h-[350px]">
                            {logs.length === 0 && (
                                <p className="text-white/20">$ awaiting command...</p>
                            )}
                            {logs.map((log, i) => (
                                <p key={i} className="animate-in fade-in slide-in-from-left-1 duration-200">
                                    <span className="text-cyan-400 mr-2">›</span>
                                    <span className={log.startsWith('  +') ? 'text-yellow-300' : log.startsWith('❌') ? 'text-red-400' : ''}>{log}</span>
                                </p>
                            ))}
                            {isScraping && (
                                <span className="inline-block w-2 h-4 bg-green-400 animate-pulse ml-1" />
                            )}
                        </div>
                        {isScraping && (
                            <div className="h-1 bg-white/5 w-full">
                                <div className="h-full bg-green-500 transition-all duration-500 ease-out" style={{ width: `${progress}%` }} />
                            </div>
                        )}
                    </div>
                </div>
            ) : (
                /* CSV Import */
                <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 max-w-2xl">
                    <h3 className="text-xl font-serif text-[var(--ink)] mb-1">Import from CSV</h3>
                    <p className="text-gray-400 text-sm mb-4">
                        Paste CSV data with headers: <code className="bg-gray-100 px-1.5 py-0.5 rounded text-xs">name, firm, email, phone, city</code>
                    </p>
                    <textarea
                        value={csvData}
                        onChange={(e) => setCsvData(e.target.value)}
                        placeholder={`name,firm,email,phone,city\nRahul Sharma,VSpace Architects,rahul@vspace.in,9876543210,Mumbai\nPriya Kapoor,Studio PKA,priya@studiopka.com,9988776655,Delhi`}
                        rows={8}
                        className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 font-mono text-sm text-[var(--ink)] focus:outline-none focus:border-[var(--terracotta)] focus:ring-1 focus:ring-[var(--terracotta)] resize-none"
                    />
                    <div className="flex gap-3 mt-4">
                        <button
                            onClick={handleCSVImport}
                            disabled={isImporting || !csvData.trim()}
                            className="bg-[var(--terracotta)] text-white px-6 py-3 rounded-xl font-bold text-sm uppercase tracking-wider hover:bg-[#a85638] disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                        >
                            {isImporting ? 'Importing...' : 'Import Leads'}
                        </button>
                        <label className="cursor-pointer bg-white border border-gray-200 text-gray-600 px-6 py-3 rounded-xl font-bold text-sm hover:bg-gray-50 transition-colors flex items-center gap-2">
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" /></svg>
                            Upload .csv
                            <input
                                type="file"
                                accept=".csv"
                                className="hidden"
                                onChange={(e) => {
                                    const file = e.target.files?.[0];
                                    if (file) {
                                        const reader = new FileReader();
                                        reader.onload = (ev) => setCsvData(ev.target?.result as string || '');
                                        reader.readAsText(file);
                                    }
                                }}
                            />
                        </label>
                    </div>
                </div>
            )}
        </div>
    );
}
