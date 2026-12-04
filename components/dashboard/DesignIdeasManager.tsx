'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { authenticatedFetch } from '@/lib/auth-utils';
import {
    InspirationItem,
    INSPIRATION_CATEGORIES,
    CLASSIC_PRODUCT_LINKS,
    MODERN_PRODUCT_LINKS,
    CLAY_INSPIRATIONS,
    HYBRID_INSPIRATIONS,
} from '@/lib/inspirations';
import {
    Plus,
    Trash2,
    Save,
    Upload,
    ArrowUp,
    ArrowDown,
    ExternalLink,
    Sparkles,
    Database,
    Image as ImageIcon,
} from 'lucide-react';

type RangeKey = 'clay' | 'hybrid';

export default function DesignIdeasManager() {
    const [activeRange, setActiveRange] = useState<RangeKey>('clay');
    const [items, setItems] = useState<InspirationItem[]>([]);
    const [dbMeta, setDbMeta] = useState<{ projectId?: string; dataset?: string }>({});
    const [isLoading, setIsLoading] = useState(true);
    const [isSaving, setIsSaving] = useState(false);
    const [uploadingIndex, setUploadingIndex] = useState<number | null>(null);
    const [isMultiUploading, setIsMultiUploading] = useState(false);
    const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
    const [statusMessage, setStatusMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

    const isModern = activeRange === 'hybrid';
    const productOptions = isModern ? MODERN_PRODUCT_LINKS : CLASSIC_PRODUCT_LINKS;

    const loadItems = useCallback(async (targetRange: RangeKey) => {
        setIsLoading(true);
        setDbMeta({});
        setStatusMessage(null);
        setHasUnsavedChanges(false);
        try {
            const res = await authenticatedFetch(`/api/products/manage?intent=design_ideas&range=${targetRange}`);
            const json = await res.json();
            if (json.success) {
                setItems(Array.isArray(json.items) ? json.items : []);
                setDbMeta({ projectId: json.projectId, dataset: json.dataset });
            } else {
                setItems([]);
                setStatusMessage({ type: 'error', text: json.error || 'Failed to load Design Ideas' });
            }
        } catch (err: unknown) {
            const msg = err instanceof Error ? err.message : 'Failed to load Design Ideas from Sanity';
            console.error('Failed to load Design Ideas:', err);
            setStatusMessage({ type: 'error', text: msg });
        } finally {
            setIsLoading(false);
        }
    }, []);

    useEffect(() => {
        loadItems(activeRange);
    }, [activeRange, loadItems]);

    const switchRange = (nextRange: RangeKey) => {
        if (nextRange === activeRange) return;
        if (hasUnsavedChanges && !confirm('You have unsaved changes. Switch range anyway?')) {
            return;
        }
        setActiveRange(nextRange);
    };

    const uploadPhotoToSanity = async (file: File, targetRange: RangeKey): Promise<{ assetId: string; url: string }> => {
        const formData = new FormData();
        formData.append('file', file);
        formData.append('range', targetRange);
        const uploadRes = await authenticatedFetch('/api/upload', { method: 'POST', body: formData });
        const uploadJson = await uploadRes.json();
        if (!uploadJson.success || !uploadJson.asset?._id) {
            throw new Error(uploadJson.message || uploadJson.error || 'Upload failed');
        }
        return { assetId: uploadJson.asset._id, url: uploadJson.asset.url };
    };

    const handleCardImageUpload = async (idx: number, file: File) => {
        setUploadingIndex(idx);
        setStatusMessage(null);
        try {
            const uploaded = await uploadPhotoToSanity(file, activeRange);
            setItems((prev) =>
                prev.map((item, i) =>
                    i === idx
                        ? { ...item, image: uploaded.url, imageAssetId: uploaded.assetId }
                        : item
                )
            );
            setHasUnsavedChanges(true);
            setStatusMessage({
                type: 'success',
                text: `Uploaded photo to ${isModern ? 'Stone Series' : 'Clay Series'} Sanity DB. Click "Save to Sanity" to publish.`,
            });
        } catch (err: unknown) {
            const msg = err instanceof Error ? err.message : 'Failed to upload image';
            setStatusMessage({ type: 'error', text: msg });
        } finally {
            setUploadingIndex(null);
        }
    };

    const handleMultiFileUpload = async (files: FileList | null) => {
        if (!files || files.length === 0) return;
        setIsMultiUploading(true);
        setStatusMessage(null);
        try {
            const defaultProduct = productOptions[0];
            const newCards: InspirationItem[] = [];
            for (const file of Array.from(files)) {
                const uploaded = await uploadPhotoToSanity(file, activeRange);
                const cleanName = file.name
                    .replace(/\.[^.]+$/, '')
                    .replace(/[-_]+/g, ' ')
                    .replace(/\b\w/g, (c) => c.toUpperCase());
                newCards.push({
                    id: `idea-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
                    title: cleanName || (isModern ? 'Modern Architectural Project' : 'Architectural Clay Project'),
                    category: 'Exterior',
                    image: uploaded.url,
                    imageAssetId: uploaded.assetId,
                    productName: defaultProduct.label,
                    productSlug: defaultProduct.slug,
                    priceTag: defaultProduct.priceTag,
                    size: newCards.length === 0 && items.length === 0 ? 'large' : 'medium',
                });
            }
            setItems((prev) => [...prev, ...newCards]);
            setHasUnsavedChanges(true);
            setStatusMessage({
                type: 'success',
                text: `Uploaded ${newCards.length} photo${newCards.length > 1 ? 's' : ''} to ${isModern ? 'Stone Series' : 'Clay Series'} Sanity DB. Edit labels below and click "Save to Sanity".`,
            });
        } catch (err: unknown) {
            const msg = err instanceof Error ? err.message : 'Multi-upload failed';
            setStatusMessage({ type: 'error', text: msg });
        } finally {
            setIsMultiUploading(false);
        }
    };

    const handleAddBlankCard = () => {
        const defaultProduct = productOptions[0];
        setItems((prev) => [
            ...prev,
            {
                id: `idea-${Date.now()}`,
                title: isModern ? 'Modern Architecture Project' : 'Architectural Clay Facade',
                category: 'Exterior',
                image: '',
                productName: defaultProduct.label,
                productSlug: defaultProduct.slug,
                priceTag: defaultProduct.priceTag,
                size: prev.length === 0 ? 'large' : 'medium',
            },
        ]);
        setHasUnsavedChanges(true);
    };

    const handleImportDefaults = () => {
        const defaults = isModern ? HYBRID_INSPIRATIONS : CLAY_INSPIRATIONS;
        setItems(
            defaults.map((item) => ({
                ...item,
                _key: item.id,
            }))
        );
        setHasUnsavedChanges(true);
        setStatusMessage({
            type: 'success',
            text: 'Imported built-in showcase cards. Upload replacement photos on any card, then click "Save to Sanity".',
        });
    };

    const updateField = <K extends keyof InspirationItem>(idx: number, field: K, value: InspirationItem[K]) => {
        setItems((prev) => prev.map((item, i) => (i === idx ? { ...item, [field]: value } : item)));
        setHasUnsavedChanges(true);
    };

    const handleProductPresetChange = (idx: number, slug: string) => {
        const preset = productOptions.find((p) => p.slug === slug);
        if (!preset) return;
        setItems((prev) =>
            prev.map((item, i) =>
                i === idx
                    ? {
                          ...item,
                          productSlug: preset.slug,
                          productName: preset.label,
                          priceTag: preset.priceTag,
                      }
                    : item
            )
        );
        setHasUnsavedChanges(true);
    };

    const moveItem = (idx: number, direction: -1 | 1) => {
        const target = idx + direction;
        if (target < 0 || target >= items.length) return;
        setItems((prev) => {
            const next = [...prev];
            const [moved] = next.splice(idx, 1);
            next.splice(target, 0, moved);
            return next;
        });
        setHasUnsavedChanges(true);
    };

    const removeItem = (idx: number) => {
        setItems((prev) => prev.filter((_, i) => i !== idx));
        setHasUnsavedChanges(true);
    };

    const handleSave = async () => {
        const missingImage = items.find((i) => !i.image && !i.imageAssetId);
        if (missingImage) {
            setStatusMessage({
                type: 'error',
                text: `Please upload a photo for "${missingImage.title || 'Untitled card'}" before saving.`,
            });
            return;
        }

        setIsSaving(true);
        setStatusMessage(null);
        try {
            const res = await authenticatedFetch('/api/products/manage', {
                method: 'POST',
                body: JSON.stringify({
                    action: 'update_design_ideas',
                    range: activeRange,
                    data: { items },
                }),
            });
            const json = await res.json();
            if (json.success) {
                setItems(Array.isArray(json.items) ? json.items : items);
                setHasUnsavedChanges(false);
                setStatusMessage({
                    type: 'success',
                    text: `Saved ${items.length} Design Idea cards to ${isModern ? 'Stone Series' : 'Clay Series'} Sanity DB (${json.projectId}). Live homepage refreshed!`,
                });
            } else {
                setStatusMessage({ type: 'error', text: json.message || json.error || 'Save failed' });
            }
        } catch (err: unknown) {
            const msg = err instanceof Error ? err.message : 'Save failed';
            setStatusMessage({ type: 'error', text: msg });
        } finally {
            setIsSaving(false);
        }
    };

    return (
        <div className="space-y-6">
            {/* Header + Range Switcher */}
            <div className="bg-white rounded-2xl p-6 md:p-8 border border-[#e5e0d8] shadow-sm">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-gray-100">
                    <div>
                        <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[var(--terracotta)] block mb-1.5">
                            Homepage Gallery · Design Ideas
                        </span>
                        <h2 className="text-2xl md:text-3xl font-serif text-[#2A1E16]">
                            See It In Your Space
                        </h2>
                        <p className="text-sm text-gray-500 mt-1">
                            Upload & manage photos separately for Clay Series and Stone Series in each range&apos;s own Sanity database.
                        </p>
                    </div>

                    {/* Range Switcher */}
                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                        <div className="inline-flex bg-[#F3EFEA] p-1 rounded-xl border border-[#e5e0d8]">
                            <button
                                onClick={() => switchRange('clay')}
                                className={`px-4 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${
                                    !isModern
                                        ? 'bg-[#b45a3c] text-white shadow-sm'
                                        : 'text-gray-600 hover:text-gray-900'
                                }`}
                            >
                                Clay Series
                            </button>
                            <button
                                onClick={() => switchRange('hybrid')}
                                className={`px-4 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${
                                    isModern
                                        ? 'bg-[#4A6B82] text-white shadow-sm'
                                        : 'text-gray-600 hover:text-gray-900'
                                }`}
                            >
                                Stone Series
                            </button>
                        </div>

                        <a
                            href={isModern ? '/?range=hybrid#design-ideas' : '/#design-ideas'}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-gray-200 text-xs font-bold uppercase tracking-wider text-gray-700 hover:bg-gray-50 transition-colors"
                        >
                            <span>Preview Live</span>
                            <ExternalLink size={14} />
                        </a>
                    </div>
                </div>

                {/* Connected Sanity DB Indicator + Actions */}
                <div className="pt-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex flex-wrap items-center gap-3 text-xs">
                        <span
                            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full font-semibold ${
                                isModern ? 'bg-[#EFF6FF] text-[#4A6B82]' : 'bg-orange-50 text-[#b45a3c]'
                            }`}
                        >
                            <Database size={13} />
                            <span>
                                {isModern ? 'Stone Series Sanity DB' : 'Clay Series Sanity DB'}
                                {dbMeta.projectId ? ` · ${dbMeta.projectId} (${dbMeta.dataset || 'production'})` : ''}
                            </span>
                        </span>
                        <span className="text-gray-500">
                            {items.length} {items.length === 1 ? 'photo card' : 'photo cards'} saved
                        </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                        <label
                            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider cursor-pointer transition-all border ${
                                isModern
                                    ? 'border-[#4A6B82]/30 text-[#4A6B82] hover:bg-[#EFF6FF]'
                                    : 'border-[#b45a3c]/30 text-[#b45a3c] hover:bg-orange-50'
                            } ${isMultiUploading ? 'opacity-60 pointer-events-none' : ''}`}
                        >
                            <Upload size={14} />
                            <span>{isMultiUploading ? 'Uploading Photos...' : 'Upload Photos'}</span>
                            <input
                                type="file"
                                accept="image/*"
                                multiple
                                className="hidden"
                                onChange={(e) => {
                                    handleMultiFileUpload(e.target.files);
                                    e.target.value = '';
                                }}
                            />
                        </label>

                        <button
                            onClick={handleAddBlankCard}
                            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-gray-200 text-xs font-bold uppercase tracking-wider text-gray-700 hover:bg-gray-50 transition-colors"
                        >
                            <Plus size={14} />
                            <span>Add Card</span>
                        </button>

                        <button
                            onClick={handleSave}
                            disabled={isSaving}
                            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider text-white transition-all shadow-md disabled:opacity-50"
                            style={{ backgroundColor: isModern ? '#4A6B82' : '#2A1E16' }}
                        >
                            <Save size={14} />
                            <span>{isSaving ? 'Saving...' : hasUnsavedChanges ? 'Save to Sanity *' : 'Save to Sanity'}</span>
                        </button>
                    </div>
                </div>

                {statusMessage && (
                    <div
                        className={`mt-4 p-3.5 rounded-xl text-xs font-medium border ${
                            statusMessage.type === 'success'
                                ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                                : 'bg-red-50 text-red-700 border-red-200'
                        }`}
                    >
                        {statusMessage.text}
                    </div>
                )}
            </div>

            {/* Cards List */}
            {isLoading ? (
                <div className="grid md:grid-cols-2 gap-4">
                    {[1, 2, 3, 4].map((i) => (
                        <div key={i} className="h-64 bg-white rounded-2xl border border-gray-100 animate-pulse" />
                    ))}
                </div>
            ) : items.length === 0 ? (
                <div className="bg-white rounded-2xl p-10 border border-dashed border-gray-300 text-center space-y-4">
                    <div
                        className="w-14 h-14 mx-auto rounded-2xl flex items-center justify-center"
                        style={{ backgroundColor: isModern ? '#EFF6FF' : '#FFF7ED', color: isModern ? '#4A6B82' : '#b45a3c' }}
                    >
                        <ImageIcon size={26} />
                    </div>
                    <h3 className="text-xl font-serif text-[#2A1E16]">
                        No Uploaded Photos in {isModern ? 'Stone Series' : 'Clay Series'} Sanity DB Yet
                    </h3>
                    <p className="text-sm text-gray-500 max-w-lg mx-auto">
                        The live homepage currently displays built-in fallback photos for{' '}
                        <strong>{isModern ? 'Stone Series' : 'Clay Series'}</strong>. Upload your own project photos now or import the built-in starter cards to edit them.
                    </p>
                    <div className="flex flex-wrap justify-center gap-3 pt-2">
                        <label
                            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-xs font-bold uppercase tracking-wider text-white cursor-pointer shadow-md"
                            style={{ backgroundColor: isModern ? '#4A6B82' : '#b45a3c' }}
                        >
                            <Upload size={14} />
                            <span>Upload Project Photos</span>
                            <input
                                type="file"
                                accept="image/*"
                                multiple
                                className="hidden"
                                onChange={(e) => {
                                    handleMultiFileUpload(e.target.files);
                                    e.target.value = '';
                                }}
                            />
                        </label>
                        <button
                            onClick={handleImportDefaults}
                            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-gray-200 text-xs font-bold uppercase tracking-wider text-gray-700 hover:bg-gray-50"
                        >
                            <Sparkles size={14} />
                            <span>Import Built-in Showcase Cards</span>
                        </button>
                    </div>
                </div>
            ) : (
                <div className="grid lg:grid-cols-2 gap-5">
                    {items.map((item, idx) => (
                        <div
                            key={item._key || item.id || idx}
                            className="bg-white rounded-2xl border border-[#e5e0d8] p-5 shadow-sm flex flex-col sm:flex-row gap-5"
                        >
                            {/* Photo Upload Frame */}
                            <div className="w-full sm:w-44 shrink-0 flex flex-col gap-2">
                                <div className="relative aspect-[4/5] rounded-xl bg-gray-100 border-2 border-dashed border-gray-200 overflow-hidden flex items-center justify-center group">
                                    {item.image ? (
                                        <img
                                            src={item.image}
                                            alt={item.title || 'Design Idea'}
                                            className="w-full h-full object-cover"
                                        />
                                    ) : (
                                        <div className="text-center p-3 text-gray-500">
                                            <Upload size={20} className="mx-auto mb-1 opacity-60" />
                                            <span className="text-[11px] font-bold uppercase block">Upload Photo</span>
                                        </div>
                                    )}
                                    <label className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center text-white cursor-pointer text-xs font-bold uppercase tracking-wider gap-1">
                                        <Upload size={18} />
                                        <span>{uploadingIndex === idx ? 'Uploading...' : item.image ? 'Replace' : 'Upload'}</span>
                                        <input
                                            type="file"
                                            accept="image/*"
                                            className="hidden"
                                            onChange={(e) => {
                                                const f = e.target.files?.[0];
                                                if (f) handleCardImageUpload(idx, f);
                                                e.target.value = '';
                                            }}
                                        />
                                    </label>
                                    {uploadingIndex === idx && (
                                        <div className="absolute inset-0 bg-black/60 flex items-center justify-center text-white text-xs font-bold">
                                            Uploading...
                                        </div>
                                    )}
                                </div>
                                <div className="flex items-center justify-between gap-1 text-[10px] text-gray-400 font-semibold uppercase">
                                    <span>#{idx + 1}</span>
                                    <span>{item.imageAssetId ? 'Sanity Asset' : 'Static URL'}</span>
                                </div>
                            </div>

                            {/* Metadata Inputs */}
                            <div className="flex-1 space-y-3 min-w-0">
                                <div className="flex items-start justify-between gap-2">
                                    <div className="flex-1">
                                        <label className="block text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-1">
                                            Space / Project Title
                                        </label>
                                        <input
                                            type="text"
                                            value={item.title}
                                            onChange={(e) => updateField(idx, 'title', e.target.value)}
                                            placeholder="e.g. Boutique Hotel Lobby"
                                            className="w-full px-3 py-2 text-sm font-medium bg-[#faf9f8] border border-gray-200 rounded-lg focus:outline-none focus:border-[var(--terracotta)]"
                                        />
                                    </div>

                                    <div className="flex items-center gap-1 pt-5 shrink-0">
                                        <button
                                            type="button"
                                            onClick={() => moveItem(idx, -1)}
                                            disabled={idx === 0}
                                            title="Move up"
                                            className="p-1.5 rounded-lg border border-gray-200 text-gray-500 hover:bg-gray-50 disabled:opacity-30"
                                        >
                                            <ArrowUp size={14} />
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => moveItem(idx, 1)}
                                            disabled={idx === items.length - 1}
                                            title="Move down"
                                            className="p-1.5 rounded-lg border border-gray-200 text-gray-500 hover:bg-gray-50 disabled:opacity-30"
                                        >
                                            <ArrowDown size={14} />
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => removeItem(idx)}
                                            title="Remove card"
                                            className="p-1.5 rounded-lg border border-red-100 text-red-500 hover:bg-red-50"
                                        >
                                            <Trash2 size={14} />
                                        </button>
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-3">
                                    <div>
                                        <label className="block text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-1">
                                            Category
                                        </label>
                                        <select
                                            value={item.category}
                                            onChange={(e) => updateField(idx, 'category', e.target.value)}
                                            className="w-full px-3 py-2 text-xs font-medium bg-[#faf9f8] border border-gray-200 rounded-lg focus:outline-none"
                                        >
                                            {INSPIRATION_CATEGORIES.map((cat) => (
                                                <option key={cat} value={cat}>
                                                    {cat}
                                                </option>
                                            ))}
                                        </select>
                                    </div>

                                    <div>
                                        <label className="block text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-1">
                                            Desktop Grid Size
                                        </label>
                                        <select
                                            value={item.size || 'medium'}
                                            onChange={(e) => updateField(idx, 'size', e.target.value as 'large' | 'medium')}
                                            className="w-full px-3 py-2 text-xs font-medium bg-[#faf9f8] border border-gray-200 rounded-lg focus:outline-none"
                                        >
                                            <option value="medium">Standard (1x1)</option>
                                            <option value="large">Featured (2x2)</option>
                                        </select>
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-3">
                                    <div>
                                        <label className="block text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-1">
                                            Product Collection Preset
                                        </label>
                                        <select
                                            value={productOptions.some((p) => p.slug === item.productSlug) ? item.productSlug : ''}
                                            onChange={(e) => {
                                                if (e.target.value) handleProductPresetChange(idx, e.target.value);
                                            }}
                                            className="w-full px-3 py-2 text-xs font-medium bg-[#faf9f8] border border-gray-200 rounded-lg focus:outline-none"
                                        >
                                            <option value="">Custom Slug...</option>
                                            {productOptions.map((opt) => (
                                                <option key={opt.slug} value={opt.slug}>
                                                    {opt.label}
                                                </option>
                                            ))}
                                        </select>
                                    </div>

                                    <div>
                                        <label className="block text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-1">
                                            Price Tag
                                        </label>
                                        <input
                                            type="text"
                                            value={item.priceTag}
                                            onChange={(e) => updateField(idx, 'priceTag', e.target.value)}
                                            placeholder="From ₹110/sqft"
                                            className="w-full px-3 py-2 text-xs font-medium bg-[#faf9f8] border border-gray-200 rounded-lg focus:outline-none"
                                        />
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-3">
                                    <div>
                                        <label className="block text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-1">
                                            Product Label Shown
                                        </label>
                                        <input
                                            type="text"
                                            value={item.productName}
                                            onChange={(e) => updateField(idx, 'productName', e.target.value)}
                                            placeholder="Cultured Stone"
                                            className="w-full px-3 py-2 text-xs font-medium bg-[#faf9f8] border border-gray-200 rounded-lg focus:outline-none"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-1">
                                            Link Slug
                                        </label>
                                        <input
                                            type="text"
                                            value={item.productSlug}
                                            onChange={(e) => updateField(idx, 'productSlug', e.target.value)}
                                            placeholder="cultured-stone"
                                            className="w-full px-3 py-2 text-xs font-mono bg-[#faf9f8] border border-gray-200 rounded-lg focus:outline-none"
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
