'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
    ChevronLeft, ChevronRight, ChevronDown, LayoutDashboard, Target, Users,
    Receipt, Package, ShoppingBag, RotateCcw, Activity,
    Truck, Cpu, PenTool, Globe, BookOpen, MessageSquare,
    LayoutTemplate, LogOut, Search, Briefcase, Layers, Factory, Zap,
    Image as ImageIcon, Settings, FileText
} from 'lucide-react';
import CommandPalette from '@/components/dashboard/CommandPalette';
import { verifyAdminPassword } from '@/lib/auth-actions';

interface NavItem {
    label: string;
    hint: string;
    href: string;
    icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
}

const PRIMARY_NAV_GROUPS: { title: string; items: NavItem[] }[] = [
    {
        title: 'Website Catalog',
        items: [
            { label: 'Home', hint: 'Quick start & summary', href: '/dashboard', icon: LayoutDashboard },
            { label: 'Clay Series', hint: 'Bricks, tiles & variants', href: '/dashboard/products', icon: ShoppingBag },
            { label: 'Stone Series', hint: 'Stone & concrete range', href: '/dashboard/modern-products', icon: Layers },
            { label: 'Clay Projects', hint: 'Clay site showcase', href: '/dashboard/projects', icon: Briefcase },
            { label: 'Stone Projects', hint: 'Stone site showcase', href: '/dashboard/modern-projects', icon: Briefcase },
            { label: 'Design Ideas', hint: 'Wall inspiration photos', href: '/dashboard/design-ideas', icon: ImageIcon },
        ],
    },
    {
        title: 'Customers & Billing',
        items: [
            { label: 'Enquiries', hint: 'Customer quotes & leads', href: '/dashboard/leads', icon: Users },
            { label: 'Payment Links', hint: 'Invoices & payment bills', href: '/dashboard/orders', icon: Receipt },
        ],
    },
];

const MORE_TOOLS_ITEMS: NavItem[] = [
    { label: 'Sample Parcels', hint: 'Pack & ship sample requests', href: '/dashboard/samples', icon: Truck },
    { label: 'Journal / Blog', hint: 'Write & publish articles', href: '/dashboard/journal', icon: BookOpen },
    { label: 'Homepage Banners', hint: 'Hero images & architect logos', href: '/dashboard/content', icon: LayoutTemplate },
    { label: 'SEO Titles', hint: 'Google meta tags & keywords', href: '/dashboard/seo', icon: Globe },
    { label: 'CRM Deals', hint: 'Track B2B deal stages', href: '/dashboard/crm', icon: Target },
    { label: 'Procurement AI', hint: 'Auto-send supplier quote emails', href: '/dashboard/procurement', icon: Zap },
    { label: 'Factories List', hint: 'Manage factory contacts', href: '/dashboard/manufacturers', icon: Factory },
    { label: 'Operations Hub', hint: 'Active sites, vendors & labour', href: '/dashboard/operations', icon: Activity },
    { label: 'Stock Levels', hint: 'Warehouse inventory counts', href: '/dashboard/stocks', icon: Package },
    { label: 'Returns / Disputes', hint: 'Client issues & replacements', href: '/dashboard/returns', icon: RotateCcw },
    { label: 'Email Campaigns', hint: 'Bulk architect outreach', href: '/dashboard/campaigns', icon: PenTool },
    { label: 'Customer Reviews', hint: 'Site ratings & testimonials', href: '/dashboard/feedback', icon: MessageSquare },
    { label: 'Downloads / PDFs', hint: 'Catalogues & technical guides', href: '/dashboard/resources', icon: FileText },
    { label: 'Project Lab AI', hint: 'AI photo facade visualizer', href: '/dashboard/project-lab', icon: Cpu },
    { label: 'Sanity Studio', hint: 'Direct raw CMS editor', href: '/studio', icon: LayoutTemplate },
    { label: 'Settings', hint: 'Change browser password', href: '/dashboard/settings', icon: Settings },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [password, setPassword] = useState('');
    const [loginError, setLoginError] = useState<string | null>(null);
    const [isLoggingIn, setIsLoggingIn] = useState(false);
    const [isCollapsed, setIsCollapsed] = useState(false);
    const [isMoreOpen, setIsMoreOpen] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isCommandOpen, setIsCommandOpen] = useState(false);
    const pathname = usePathname();

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
                e.preventDefault();
                setIsCommandOpen(prev => !prev);
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, []);

    useEffect(() => {
        if (typeof window !== 'undefined' && localStorage.getItem('uc_admin_auth') === 'true') {
            setIsAuthenticated(true);
            // Restore cookie if missing (e.g., after browser restart or cookie cleared)
            const storedPassword = localStorage.getItem('uc_admin_password');
            if (storedPassword && !document.cookie.includes('uc_admin_token=')) {
                // Secure cookie attributes should be used in production
                document.cookie = `uc_admin_token=${storedPassword}; path=/; max-age=31536000; SameSite=Lax`;
            }
        }
    }, []);

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoginError(null);
        setIsLoggingIn(true);
        try {
            const cleanPassword = password.trim();
            const isValid = await verifyAdminPassword(cleanPassword);

            if (isValid) {
                setIsAuthenticated(true);
                localStorage.setItem('uc_admin_auth', 'true');
                localStorage.setItem('uc_admin_password', cleanPassword);
                document.cookie = `uc_admin_token=${cleanPassword}; path=/; max-age=31536000; SameSite=Lax`;
            } else {
                setLoginError('Wrong password. Please check and try again.');
            }
        } catch {
            setLoginError('Could not verify password right now. Please refresh and retry.');
        } finally {
            setIsLoggingIn(false);
        }
    };

    const handleLogout = () => {
        setIsAuthenticated(false);
        localStorage.removeItem('uc_admin_auth');
        localStorage.removeItem('uc_admin_password');
        document.cookie = 'uc_admin_token=; path=/; max-age=0;';
    };

    if (!isAuthenticated) {
        return (
            <div className="min-h-screen bg-[var(--ink)] flex items-center justify-center p-4 font-sans">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="max-w-md w-full bg-white/5 border border-white/10 backdrop-blur-xl p-10 rounded-3xl shadow-2xl"
                >
                    <div className="text-center mb-10">
                        <div className="w-16 h-16 bg-gradient-to-br from-[var(--terracotta)] to-[#8a4229] rounded-2xl mx-auto mb-6 shadow-lg shadow-orange-900/40 flex items-center justify-center">
                            <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
                        </div>
                        <h1 className="text-3xl font-serif !text-white mb-2">UrbanClay <span className="text-white/50 block text-sm font-sans font-medium uppercase tracking-[0.2em] mt-2">Admin Dashboard</span></h1>
                    </div>
                    <form onSubmit={handleLogin} className="space-y-4">
                        <div className="relative group">
                            <input
                                type="password"
                                placeholder="Enter Access Key"
                                value={password}
                                onChange={(e) => {
                                    setPassword(e.target.value);
                                    if (loginError) setLoginError(null);
                                }}
                                className="w-full bg-black/40 border border-white/10 rounded-xl px-5 py-4 text-white placeholder:text-white/30 focus:outline-none focus:border-[var(--terracotta)] focus:ring-1 focus:ring-[var(--terracotta)] transition-all text-center font-mono tracking-[0.2em]"
                            />
                        </div>
                        {loginError && (
                            <p className="text-xs text-rose-300 bg-rose-500/10 border border-rose-400/20 rounded-xl px-4 py-2.5 text-center">
                                {loginError}
                            </p>
                        )}
                        <button
                            type="submit"
                            disabled={isLoggingIn}
                            className="w-full bg-[var(--terracotta)] text-white py-4 rounded-xl font-bold uppercase tracking-wider hover:bg-[#a85638] transition-all hover:shadow-lg hover:shadow-orange-900/20 active:scale-[0.98] disabled:opacity-60"
                        >
                            {isLoggingIn ? 'Checking...' : 'Open Dashboard'}
                        </button>
                    </form>
                </motion.div>
            </div>
        );
    }

    const isRouteActive = (href: string) =>
        href === '/dashboard'
            ? pathname === '/dashboard'
            : pathname === href || pathname?.startsWith(href + '/');

    const isViewingMoreTool = MORE_TOOLS_ITEMS.some((item) => isRouteActive(item.href));
    const showMoreTools = isMoreOpen || isViewingMoreTool;

    const renderNavLink = (item: NavItem, compact = false) => {
        const isActive = isRouteActive(item.href);
        return (
            <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`
                    group flex items-center relative transition-all duration-200
                    ${isCollapsed ? 'justify-center p-3' : compact ? 'px-3 py-2 gap-3' : 'px-3 py-2.5 gap-3'}
                    rounded-xl
                    ${isActive
                        ? 'bg-gradient-to-r from-[#b45a3c]/25 to-transparent text-white'
                        : 'text-white/75 hover:bg-white/5 hover:text-white'
                    }
                `}
                title={isCollapsed ? `${item.label} — ${item.hint}` : item.hint}
            >
                <div className={`${isActive ? 'text-[#e28564]' : 'text-white/60 group-hover:text-white'} transition-colors shrink-0`}>
                    <item.icon className={`w-5 h-5 ${isCollapsed ? 'w-6 h-6' : ''}`} strokeWidth={isActive ? 2.5 : 1.9} />
                </div>

                {(!isCollapsed || isMobileMenuOpen) && (
                    <div className="min-w-0 flex-1">
                        <div className={`text-[13px] leading-tight truncate ${isActive ? 'font-bold text-white' : 'font-medium text-white/90'}`}>
                            {item.label}
                        </div>
                        {!compact && (
                            <div className="text-[10.5px] text-white/45 leading-tight truncate mt-0.5">
                                {item.hint}
                            </div>
                        )}
                    </div>
                )}

                {isActive && (
                    <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-7 bg-[#b45a3c] rounded-r-full shadow-[0_0_10px_#b45a3c]" />
                )}
            </Link>
        );
    };



    return (
        <div className="min-h-screen bg-[var(--sand)] flex flex-col md:flex-row font-sans md:h-screen md:overflow-hidden">

            {/* Mobile Header */}
            <div className="md:hidden bg-[var(--ink)] text-white p-4 flex items-center justify-between sticky top-0 z-40 shadow-md">
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-gradient-to-br from-[var(--terracotta)] to-[#8a4229] rounded-lg flex items-center justify-center shrink-0">
                        <span className="font-serif font-bold text-sm text-white">U</span>
                    </div>
                    <span className="font-serif text-lg tracking-wide">UrbanClay</span>
                </div>
                <div className="flex items-center gap-4">
                    <button
                        onClick={() => setIsCommandOpen(true)}
                        className="text-white/80 hover:text-white"
                    >
                        <Search className="w-5 h-5" />
                    </button>
                    <button
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        className="text-white/80 hover:text-white"
                    >
                        {isMobileMenuOpen ? (
                            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                        ) : (
                            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
                        )}
                    </button>
                </div>
            </div>

            {/* Sidebar Overlay for Mobile */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="fixed inset-0 bg-black/50 z-40 md:hidden backdrop-blur-sm"
                    />
                )}
            </AnimatePresence>

            {/* Sidebar */}
            <aside
                className={`
                    fixed inset-y-0 left-0 z-50 h-full bg-[#1a110d] text-[#e9e2da] flex flex-col border-r border-white/5 shadow-2xl transition-all duration-300 ease-in-out
                    ${isCollapsed ? 'md:w-20' : 'md:w-72'}
                    w-64 
                    ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
                `}
            >
                <div className={`relative flex flex-col h-full ${isCollapsed ? 'md:p-3' : 'p-6 md:p-6'}`}>
                    {/* Desktop Collapse Toggle */}
                    <button
                        onClick={() => setIsCollapsed(!isCollapsed)}
                        className="hidden md:flex absolute -right-3 top-8 bg-[#b45a3c] text-white w-6 h-6 rounded-full items-center justify-center shadow-lg shadow-black/20 hover:scale-110 transition-transform z-10 border border-[#1a110d]"
                    >
                        {isCollapsed ? <ChevronRight className="w-3 h-3" /> : <ChevronLeft className="w-3 h-3" />}
                    </button>

                    <div className={`flex items-center gap-3 mb-8 shrink-0 ${isCollapsed ? 'md:justify-center' : ''}`}>
                        <div className="w-10 h-10 bg-gradient-to-br from-[#b45a3c] to-[#8a4229] rounded-xl flex items-center justify-center shadow-lg shadow-orange-900/20 shrink-0">
                            <span className="font-serif font-black text-xl text-white">U</span>
                        </div>
                        {(!isCollapsed || isMobileMenuOpen) && (
                            <div className="md:block block overflow-hidden">
                                <div className="font-serif text-lg tracking-wide leading-none text-white whitespace-nowrap">UrbanClay</div>
                                <span className="text-white/45 text-[9px] uppercase tracking-[0.22em] font-bold font-sans">Simple Admin</span>
                            </div>
                        )}
                    </div>

                    <div className="flex-1 overflow-y-auto space-y-6 pr-1 scrollbar-hide">
                        {/* SEARCH TRIGGER */}
                        <div className="px-1">
                            <button
                                onClick={() => setIsCommandOpen(true)}
                                className={`
                                    w-full bg-[#2a221f] hover:bg-[#3d322d] border border-white/10 rounded-xl flex items-center gap-3 transition-all group
                                    ${isCollapsed ? 'justify-center p-3' : 'px-3.5 py-2.5'}
                                `}
                            >
                                <Search className="w-4 h-4 text-white/50 group-hover:text-white shrink-0" />
                                {(!isCollapsed || isMobileMenuOpen) && (
                                    <div className="flex flex-1 justify-between items-center text-sm">
                                        <span className="text-white/60 group-hover:text-white text-xs">Quick Find...</span>
                                        <div className="flex gap-1">
                                            <span className="bg-white/10 text-white/60 rounded px-1.5 text-[10px] font-mono">⌘</span>
                                            <span className="bg-white/10 text-white/60 rounded px-1.5 text-[10px] font-mono">K</span>
                                        </div>
                                    </div>
                                )}
                            </button>
                        </div>

                        {PRIMARY_NAV_GROUPS.map((group) => (
                            <div key={group.title}>
                                {(!isCollapsed || isMobileMenuOpen) && (
                                    <p className="text-[10px] font-black uppercase tracking-[0.18em] text-white/40 mb-2 px-3">
                                        {group.title}
                                    </p>
                                )}
                                <div className="space-y-1">
                                    {group.items.map((item) => renderNavLink(item))}
                                </div>
                            </div>
                        ))}

                        {/* COLLAPSIBLE SECONDARY SYSTEMS */}
                        <div className="pt-2 border-t border-white/10">
                            <button
                                type="button"
                                onClick={() => setIsMoreOpen((prev) => !prev)}
                                className={`w-full flex items-center ${isCollapsed ? 'justify-center p-3' : 'justify-between px-3 py-2.5'} rounded-xl text-white/65 hover:text-white hover:bg-white/5 transition-all`}
                                title={isCollapsed ? 'More Tools' : undefined}
                            >
                                <span className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-wider whitespace-nowrap">
                                    <Zap className="w-4 h-4 text-white/45 shrink-0" />
                                    {(!isCollapsed || isMobileMenuOpen) && `More Tools (${MORE_TOOLS_ITEMS.length})`}
                                </span>
                                {(!isCollapsed || isMobileMenuOpen) && (
                                    <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${showMoreTools ? 'rotate-180' : ''}`} />
                                )}
                            </button>

                            {showMoreTools && (!isCollapsed || isMobileMenuOpen) && (
                                <div className="mt-1.5 space-y-0.5 pl-1">
                                    {MORE_TOOLS_ITEMS.map((item) => renderNavLink(item, true))}
                                </div>
                            )}
                        </div>
                    </div>

                    <div className={`mt-auto pt-4 border-t border-white/10 shrink-0 ${isCollapsed ? 'items-center' : ''}`}>
                        <button
                            onClick={handleLogout}
                            className={`flex items-center ${isCollapsed ? 'justify-center' : 'gap-3'} w-full text-white/55 hover:text-rose-400 hover:bg-rose-500/10 p-3 rounded-xl transition-all group`}
                            title="Sign Out"
                        >
                            <LogOut className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                            {(!isCollapsed || isMobileMenuOpen) && <span className="text-xs font-bold uppercase tracking-wider">Log Out</span>}
                        </button>
                    </div>
                </div>
            </aside>

            {/* Main Content */}
            <main className={`flex-1 transition-all duration-300 ease-in-out p-4 md:p-10 md:overflow-y-auto min-h-0
                ${isCollapsed ? 'md:ml-20' : 'md:ml-72'} 
                ml-0
            `}>
                <div className="max-w-7xl mx-auto">
                    {children}
                </div>
            </main>

            <CommandPalette isOpen={isCommandOpen} onClose={() => setIsCommandOpen(false)} />
        </div>
    );
}
