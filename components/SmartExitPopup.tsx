'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSampleBox } from '@/context/SampleContext';
import { X, ArrowRight, Package, MessageCircle } from 'lucide-react';
import { submitLead } from '@/app/actions/submit-lead';
import { usePathname } from 'next/navigation';

export default function SmartExitPopup() {
    const { box, setBoxOpen } = useSampleBox();
    const [isVisible, setIsVisible] = useState(false);
    const [hasBeenDismissed, setHasBeenDismissed] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const pathname = usePathname();

    // WhatsApp-first form
    const [name, setName] = useState('');
    const [phone, setPhone] = useState('');

    useEffect(() => {
        if (pathname?.startsWith('/dashboard') || pathname?.startsWith('/studio') || pathname?.startsWith('/pay')) {
            return;
        }

        const dismissed = sessionStorage.getItem('urbanclay_exit_dismissed');
        if (dismissed) {
            setHasBeenDismissed(true);
            return;
        }

        const handleExitIntent = (e: MouseEvent) => {
            if (e.clientY <= 0) {
                if (!hasBeenDismissed && !isVisible) {
                    setIsVisible(true);
                }
            }
        };

        document.addEventListener('mouseleave', handleExitIntent);
        return () => document.removeEventListener('mouseleave', handleExitIntent);
    }, [hasBeenDismissed, isVisible, pathname]);

    const handleDismiss = () => {
        setIsVisible(false);
        setHasBeenDismissed(true);
        sessionStorage.setItem('urbanclay_exit_dismissed', 'true');
    };

    const handleOpenTray = () => {
        setBoxOpen(true);
        handleDismiss();
    };

    const handleWhatsAppSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!phone) return;

        setIsSubmitting(true);

        try {
            await submitLead({
                role: 'Visitor',
                name: name || undefined,
                phone: phone,
                product: 'Exit Intent — WhatsApp Price Request',
                notes: `Exit intent lead from ${pathname}`,
                isSampleRequest: false
            });

            // Redirect to WhatsApp with pre-filled message
            const message = encodeURIComponent(
                `Hi, I'm ${name || 'interested'} — I'd like to know pricing for wall cladding. Can you share the catalogue?`
            );
            window.open(`https://wa.me/918080081951?text=${message}`, '_blank');

            setIsSuccess(true);
            setTimeout(() => handleDismiss(), 2500);
        } catch (error) {
            console.error('Failed to submit exit lead', error);
            // Still open WhatsApp even if lead submission fails
            const message = encodeURIComponent('Hi, I want to know about wall cladding prices.');
            window.open(`https://wa.me/918080081951?text=${message}`, '_blank');
            handleDismiss();
        } finally {
            setIsSubmitting(false);
        }
    };

    if (!isVisible || pathname?.startsWith('/dashboard') || pathname?.startsWith('/studio') || pathname?.startsWith('/pay')) return null;

    const mode = box.length > 0 ? 'AbandonedCart' : 'LeadMagnet';

    return (
        <AnimatePresence>
            {isVisible && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={handleDismiss}
                        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
                    />

                    {/* Modal */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 20 }}
                        className="relative w-full max-w-lg bg-white rounded-2xl shadow-2xl overflow-hidden border border-[var(--line)]"
                    >
                        {/* Decorative Top Bar */}
                        <div className="h-2 w-full bg-[var(--terracotta)]" />

                        <button
                            onClick={handleDismiss}
                            className="absolute top-4 right-4 p-2 text-gray-600 hover:text-[var(--ink)] transition-colors rounded-full hover:bg-gray-100 z-10"
                        >
                            <X size={20} />
                        </button>

                        <div className="p-6 sm:p-8">
                            {mode === 'AbandonedCart' ? (
                                /* ── Abandoned Cart Mode ── */
                                <div>
                                    <div className="flex items-center gap-3 mb-4">
                                        <div className="p-2 bg-[var(--terracotta)]/10 rounded-xl">
                                            <Package size={24} className="text-[var(--terracotta)]" />
                                        </div>
                                        <div>
                                            <h3 className="text-xl font-serif font-bold text-[var(--ink)]">
                                                You have {box.length} sample{box.length !== 1 ? 's' : ''} waiting
                                            </h3>
                                            <p className="text-gray-600 text-sm">Free delivery, no commitment</p>
                                        </div>
                                    </div>

                                    <div className="space-y-2 mb-6 bg-gray-50 rounded-xl p-4">
                                        {box.slice(0, 3).map((item, i) => (
                                            <div key={i} className="flex items-center gap-2 text-sm text-[var(--ink)]">
                                                <div className="w-1.5 h-1.5 rounded-full bg-[var(--terracotta)]" />
                                                {item.name || 'Sample tile'}
                                            </div>
                                        ))}
                                        {box.length > 3 && (
                                            <p className="text-xs text-gray-500 ml-3.5">+ {box.length - 3} more</p>
                                        )}
                                    </div>

                                    <button
                                        onClick={handleOpenTray}
                                        className="w-full py-3.5 rounded-xl bg-[var(--terracotta)] text-white font-medium hover:opacity-90 transition-all shadow-lg flex items-center justify-center gap-2"
                                    >
                                        Complete Your Free Sample Order
                                        <ArrowRight size={16} />
                                    </button>
                                </div>
                            ) : (
                                /* ── WhatsApp Lead Magnet Mode ── */
                                !isSuccess ? (
                                    <div>
                                        <div className="flex items-center gap-3 mb-5">
                                            <div className="p-2.5 bg-green-100 rounded-xl">
                                                <MessageCircle size={24} className="text-green-600" />
                                            </div>
                                            <div>
                                                <h3 className="text-xl font-serif font-bold text-[var(--ink)]">
                                                    Get Instant Prices on WhatsApp
                                                </h3>
                                                <p className="text-gray-600 text-sm">
                                                    Catalogue + prices in 2 minutes
                                                </p>
                                            </div>
                                        </div>

                                        <form onSubmit={handleWhatsAppSubmit} className="space-y-3">
                                            <div>
                                                <input
                                                    type="text"
                                                    value={name}
                                                    onChange={(e) => setName(e.target.value)}
                                                    placeholder="Your name"
                                                    className="w-full px-4 py-3 rounded-xl bg-[#f9f9f9] border border-transparent focus:bg-white focus:border-[var(--terracotta)] focus:ring-0 transition-all outline-none text-[var(--ink)] placeholder:text-gray-400"
                                                />
                                            </div>
                                            <div>
                                                <input
                                                    type="tel"
                                                    value={phone}
                                                    onChange={(e) => setPhone(e.target.value)}
                                                    placeholder="WhatsApp number"
                                                    pattern="[0-9]{10}"
                                                    className="w-full px-4 py-3 rounded-xl bg-[#f9f9f9] border border-transparent focus:bg-white focus:border-[var(--terracotta)] focus:ring-0 transition-all outline-none text-[var(--ink)] placeholder:text-gray-400"
                                                    required
                                                />
                                            </div>

                                            <button
                                                type="submit"
                                                disabled={isSubmitting}
                                                className="w-full py-3.5 rounded-xl bg-green-600 text-white font-medium hover:bg-green-700 transition-all shadow-lg flex items-center justify-center gap-2 disabled:opacity-70"
                                            >
                                                <MessageCircle size={18} />
                                                {isSubmitting ? 'Opening WhatsApp...' : 'Get Prices on WhatsApp'}
                                            </button>
                                        </form>

                                        <div className="mt-5 pt-5 border-t border-gray-100 flex items-center gap-3 text-xs text-gray-500">
                                            <div className="flex -space-x-2">
                                                {[1, 2, 3].map(i => (
                                                    <div key={i} className="w-6 h-6 rounded-full border-2 border-white bg-gray-200" style={{ backgroundColor: `hsl(30, ${10 + i * 10}%, ${80 - i * 10}%)` }} />
                                                ))}
                                            </div>
                                            <p>1,000+ homeowners got prices this month</p>
                                        </div>
                                    </div>
                                ) : (
                                    <div className="text-center py-8 animate-in fade-in zoom-in duration-300">
                                        <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4 text-green-600">
                                            <MessageCircle size={28} />
                                        </div>
                                        <h3 className="text-xl font-bold text-[var(--ink)] mb-2">Opening WhatsApp!</h3>
                                        <p className="text-gray-600">Our team will reply in under 5 minutes.</p>
                                    </div>
                                )
                            )}
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
}
