'use client';

import React, { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Plus, Search, RefreshCw, ExternalLink, Edit2, Trash2,
    Layers, Box, Sparkles, Image as ImageIcon, Info, Database
} from 'lucide-react';
import { getAdminProductsAndCategories } from '@/app/actions/dashboard-data';
import type { Product } from '@/lib/products';
import { authenticatedFetch } from '@/lib/auth-utils';
import VariantCreator from '@/components/admin/VariantCreator';
import VariantEditor from '@/components/admin/VariantEditor';
import DeleteConfirmationModal from '@/components/admin/DeleteConfirmationModal';

interface Category {
    _id: string;
    title: string;
    description?: string;
    displayOrder?: number;
}

export default function ModernProductsDashboardPage() {
    const [products, setProducts] = useState<Product[]>([]);
    const [categories, setCategories] = useState<Category[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isRefreshing, setIsRefreshing] = useState(false);
    const [search, setSearch] = useState('');
    const [selectedCategory, setSelectedCategory] = useState<string>('all');
    const [sortBy, setSortBy] = useState<'title' | 'variants' | 'newest'>('newest');

    // Modals
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [editingProduct, setEditingProduct] = useState<Product | null>(null);
    const [deletingProduct, setDeletingProduct] = useState<Product | null>(null);
    const [variantCreatorProduct, setVariantCreatorProduct] = useState<Product | null>(null);
    const [editingVariantInfo, setEditingVariantInfo] = useState<{ product: Product; variant: any } | null>(null);
    const [isSeeding, setIsSeeding] = useState(false);

    // Initial Load & Refresh
    const loadModernData = async (showRefreshIndicator = false) => {
        if (showRefreshIndicator) setIsRefreshing(true);
        else setIsLoading(true);

        try {
            const res = await getAdminProductsAndCategories('hybrid');
            if (res.success && res.products) {
                setProducts(res.products);
                setCategories(res.categories || []);

                // If currently editing, keep it synced
                if (editingProduct) {
                    const fresh = res.products.find(p => p._id === editingProduct._id);
                    if (fresh) setEditingProduct(fresh);
                }
            } else {
                console.error('Failed to load modern products:', res.error);
            }
        } catch (e) {
            console.error('Error fetching modern products:', e);
        } finally {
            setIsLoading(false);
            setIsRefreshing(false);
        }
    };

    useEffect(() => {
        loadModernData();

        // Check if opened with ?action=create
        if (typeof window !== 'undefined') {
            const params = new URLSearchParams(window.location.search);
            if (params.get('action') === 'create') {
                setIsCreateModalOpen(true);
            }
        }
    }, []);

    // Filter & Search Logic
    const filteredProducts = useMemo(() => {
        return products.filter(p => {
            const matchesSearch =
                p.title?.toLowerCase().includes(search.toLowerCase()) ||
                p.tag?.toLowerCase().includes(search.toLowerCase()) ||
                (p.category as any)?.title?.toLowerCase().includes(search.toLowerCase()) ||
                p.slug?.toLowerCase().includes(search.toLowerCase());

            const productCategory = p.tag || (p.category as any)?.title || 'Uncategorized';
            const matchesCategory =
                selectedCategory === 'all' ||
                productCategory.toLowerCase() === selectedCategory.toLowerCase();

            return matchesSearch && matchesCategory;
        }).sort((a, b) => {
            if (sortBy === 'title') return a.title.localeCompare(b.title);
            if (sortBy === 'variants') return ((b as any).variants?.length || 0) - ((a as any).variants?.length || 0);
            return 0; // default newest/order
        });
    }, [products, search, selectedCategory, sortBy]);

    // Unique Category List for filter buttons
    const availableCategories = useMemo(() => {
        const set = new Set<string>();
        products.forEach(p => {
            const cat = p.tag || (p.category as any)?.title;
            if (cat) set.add(cat);
        });
        return Array.from(set);
    }, [products]);

    // Stats
    const totalVariants = useMemo(() => {
        return products.reduce((acc, p) => acc + ((p as any).variants?.length || 0), 0);
    }, [products]);

    // Handler: Create Product
    const handleCreateModernProduct = async (formData: {
        title: string;
        category: string;
        priceRange?: string;
        description?: string;
        specs?: any;
        imageAssetId?: string;
    }) => {
        try {
            const res = await authenticatedFetch('/api/products/manage', {
                method: 'POST',
                body: JSON.stringify({
                    action: 'create_product',
                    range: 'hybrid',
                    data: {
                        title: formData.title,
                        category: formData.category
                    }
                })
            });
            const json = await res.json();
            if (json.success && json.product?._id) {
                // If extra fields were provided (price, description, specs, image), update immediately
                if (formData.priceRange || formData.description || formData.specs || formData.imageAssetId) {
                    await authenticatedFetch('/api/products/manage', {
                        method: 'POST',
                        body: JSON.stringify({
                            action: 'update_product',
                            range: 'hybrid',
                            data: {
                                _id: json.product._id,
                                priceRange: formData.priceRange || 'On Request',
                                description: formData.description || json.product.description,
                                specs: formData.specs || {},
                                ...(formData.imageAssetId && {
                                    images: [{
                                        _key: crypto.randomUUID(),
                                        _type: 'image',
                                        asset: { _type: 'reference', _ref: formData.imageAssetId }
                                    }]
                                })
                            }
                        })
                    });
                }

                await loadModernData();
                setIsCreateModalOpen(false);
            } else {
                throw new Error(json.error || 'Failed to create product');
            }
        } catch (e: any) {
            console.error(e);
            alert('Failed to create modern product: ' + (e.message || 'Unknown error'));
        }
    };

    // Handler: Delete Product
    const handleDeleteConfirm = async () => {
        if (!deletingProduct) return;
        try {
            const res = await authenticatedFetch('/api/products/manage', {
                method: 'POST',
                body: JSON.stringify({
                    action: 'delete_document',
                    range: 'hybrid',
                    data: { id: deletingProduct._id }
                })
            });
            if (res.ok) {
                setDeletingProduct(null);
                await loadModernData();
            } else {
                const json = await res.json();
                throw new Error(json.error || 'Failed to delete');
            }
        } catch (e: any) {
            console.error(e);
            alert('Error deleting: ' + e.message);
        }
    };

    // Handler: Save Variant
    const handleVariantSave = async ({ name, family, size, files }: { name: string; family?: string; size?: string; files: File[] }) => {
        if (!variantCreatorProduct || files.length === 0) return;

        try {
            // Upload images to hybrid dataset
            const uploadPromises = files.map(async file => {
                const formData = new FormData();
                formData.append('file', file);
                formData.append('range', 'hybrid');
                const res = await authenticatedFetch('/api/upload', { method: 'POST', body: formData });
                return res.json();
            });

            const results = await Promise.all(uploadPromises);
            const assetIds = results.map(r => (r.success ? r.asset._id : null)).filter(Boolean);

            if (assetIds.length === 0) throw new Error('Image upload failed');

            const mainAssetId = assetIds[0];
            const galleryAssetIds = assetIds.slice(1);

            await authenticatedFetch('/api/products/manage', {
                method: 'POST',
                body: JSON.stringify({
                    action: 'add_variant',
                    range: 'hybrid',
                    data: {
                        productId: variantCreatorProduct._id,
                        name,
                        family,
                        imageAssetId: mainAssetId,
                        galleryAssetIds,
                        ...(size ? { variantSpecs: { dimensions: size } } : {}),
                    }
                })
            });

            await loadModernData();
            setVariantCreatorProduct(null);
        } catch (e: any) {
            console.error(e);
            alert('Failed to save variant: ' + (e.message || 'Unknown error'));
        }
    };

    // Handler: Quick Seed Sample Modern Products
    const handleSeedSampleProducts = async () => {
        if (products.length > 0) {
            if (!confirm('You already have products in Stone Series. Do you want to add starter concrete stone items?')) return;
        }

        setIsSeeding(true);
        try {
            const sampleItems = [
                {
                    title: 'Linear Fluted Concrete Cladding',
                    category: 'Concrete Wall Panels',
                    priceRange: '₹165 - ₹210 / sq.ft',
                    description: 'Architectural-grade fluted engineered concrete facade panel. Precision manufactured with zero organic efflorescence, high flexural strength, and contemporary linear shadows.',
                    specs: {
                        size: '1200 x 600 x 22 mm',
                        coverage: '1.38 pcs / sq. mt.',
                        waterAbsorption: '< 2.5%',
                        compressiveStrength: '> 45 N/mm²',
                        application: 'Exterior Commercial & Luxury Interior Facades'
                    }
                },
                {
                    title: 'Monolithic Cast Stone Slat',
                    category: 'Engineered Stone',
                    priceRange: '₹140 - ₹185 / sq.ft',
                    description: 'Modern artificial cast stone slats engineered for contemporary minimalist architecture. Lightweight concrete composite with natural stone aggregate texture.',
                    specs: {
                        size: '600 x 150 x 18 mm',
                        coverage: '11.1 pcs / sq. mt.',
                        waterAbsorption: '< 1.8%',
                        compressiveStrength: '> 50 N/mm²',
                        application: 'Feature Walls, Column Cladding, Rainscreens'
                    }
                },
                {
                    title: 'Brushed Basalt Modern Panel',
                    category: 'Modern Cladding',
                    priceRange: '₹190 - ₹240 / sq.ft',
                    description: 'Large-format engineered concrete surface with a fine brushed basalt finish. Designed for weather-extreme high-rise elevations and modern villas.',
                    specs: {
                        size: '1200 x 800 x 25 mm',
                        coverage: '1.04 pcs / sq. mt.',
                        waterAbsorption: '< 1.5%',
                        compressiveStrength: '> 55 N/mm²',
                        application: 'Architectural Facade & Zero-Maintenance Exterior'
                    }
                }
            ];

            for (const item of sampleItems) {
                await handleCreateModernProduct(item);
            }

            await loadModernData();
            alert('✅ 3 Stone Series starter products added successfully to Sanity (rq5up8pm)!');
        } catch (e: any) {
            console.error(e);
            alert('Seed failed: ' + e.message);
        } finally {
            setIsSeeding(false);
        }
    };

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-16">
            {/* TOP HEADER */}
            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-6 bg-gradient-to-r from-[#201D1A] via-[#2A2623] to-[#1E1B18] p-8 rounded-3xl text-white shadow-xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-indigo-500/10 to-transparent rounded-full blur-3xl pointer-events-none" />

                <div className="relative z-10 max-w-2xl">
                    <div className="flex items-center gap-3 mb-3">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                            <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-pulse" />
                            Stone Series • Hybrid Range
                        </span>
                        <span className="text-[10px] text-gray-400 font-mono hidden sm:inline">
                            Dataset: rq5up8pm / production
                        </span>
                    </div>

                    <h1 className="text-3xl sm:text-4xl font-serif text-white tracking-tight">
                        Modern Products Catalog
                    </h1>
                    <p className="text-gray-300 text-xs sm:text-sm mt-2 font-light leading-relaxed">
                        Engineered artificial concrete stone cladding systems and architectural panels. 100% separate dataset from Clay range.
                    </p>
                </div>

                <div className="relative z-10 flex flex-wrap items-center gap-3 w-full lg:w-auto">
                    <button
                        onClick={() => loadModernData(true)}
                        disabled={isRefreshing}
                        className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-white text-xs font-bold uppercase tracking-wider flex items-center gap-2 transition-all border border-white/10 backdrop-blur-sm"
                        title="Reload latest from Sanity"
                    >
                        <RefreshCw size={14} className={isRefreshing ? 'animate-spin' : ''} />
                        <span className="hidden sm:inline">Refresh</span>
                    </button>

                    <Link
                        href="/?range=hybrid"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-white text-xs font-bold uppercase tracking-wider flex items-center gap-2 transition-all border border-white/10 backdrop-blur-sm"
                    >
                        <span>Live Site</span>
                        <ExternalLink size={14} />
                    </Link>

                    <button
                        onClick={() => setIsCreateModalOpen(true)}
                        className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold uppercase tracking-wider shadow-lg shadow-indigo-900/30 flex items-center gap-2 transition-all active:scale-[0.98]"
                    >
                        <Plus size={16} />
                        <span>Add Modern Product</span>
                    </button>
                </div>
            </div>

            {/* METRICS ROW */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                <div className="bg-white p-5 sm:p-6 rounded-2xl shadow-sm border border-gray-100/80">
                    <div className="flex justify-between items-start mb-2">
                        <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-gray-500">Total Products</span>
                        <div className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center">
                            <Layers size={16} />
                        </div>
                    </div>
                    <div className="text-3xl font-serif text-[#1a1512]">{products.length}</div>
                    <div className="text-[10px] text-gray-500 mt-1">Stone Series</div>
                </div>

                <div className="bg-white p-5 sm:p-6 rounded-2xl shadow-sm border border-gray-100/80">
                    <div className="flex justify-between items-start mb-2">
                        <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-gray-500">Categories</span>
                        <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
                            <Box size={16} />
                        </div>
                    </div>
                    <div className="text-3xl font-serif text-[#1a1512]">{availableCategories.length || categories.length}</div>
                    <div className="text-[10px] text-gray-500 mt-1">Concrete & Stone Systems</div>
                </div>

                <div className="bg-white p-5 sm:p-6 rounded-2xl shadow-sm border border-gray-100/80">
                    <div className="flex justify-between items-start mb-2">
                        <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-gray-500">Sub-Variants</span>
                        <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center">
                            <Sparkles size={16} />
                        </div>
                    </div>
                    <div className="text-3xl font-serif text-[#1a1512]">{totalVariants}</div>
                    <div className="text-[10px] text-gray-500 mt-1">Color & Finish Variants</div>
                </div>

                <div className="bg-white p-5 sm:p-6 rounded-2xl shadow-sm border border-gray-100/80">
                    <div className="flex justify-between items-start mb-2">
                        <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-gray-500">Database Status</span>
                        <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
                            <Database size={16} />
                        </div>
                    </div>
                    <div className="text-sm font-bold text-emerald-600 flex items-center gap-1.5 mt-2">
                        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                        Connected & Isolated
                    </div>
                    <div className="text-[10px] text-gray-400 mt-1 truncate">Sanity rq5up8pm (production)</div>
                </div>
            </div>

            {/* CONTROLS BAR: SEARCH & CATEGORY FILTERS */}
            <div className="bg-white p-4 sm:p-5 rounded-2xl shadow-sm border border-gray-100 flex flex-col md:flex-row justify-between items-stretch md:items-center gap-4">
                {/* Search */}
                <div className="relative flex-1 max-w-md">
                    <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                        type="text"
                        placeholder="Search modern products by name, tag, or slug..."
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                        className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs sm:text-sm text-gray-800 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all"
                    />
                    {search && (
                        <button
                            onClick={() => setSearch('')}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-gray-400 hover:text-gray-600"
                        >
                            Clear
                        </button>
                    )}
                </div>

                {/* Filters */}
                <div className="flex items-center gap-2 overflow-x-auto pb-1 md:pb-0 scrollbar-hide">
                    <button
                        onClick={() => setSelectedCategory('all')}
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors shrink-0 ${
                            selectedCategory === 'all'
                                ? 'bg-indigo-600 text-white'
                                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                        }`}
                    >
                        All ({products.length})
                    </button>
                    {availableCategories.map(cat => (
                        <button
                            key={cat}
                            onClick={() => setSelectedCategory(cat)}
                            className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors shrink-0 ${
                                selectedCategory.toLowerCase() === cat.toLowerCase()
                                    ? 'bg-indigo-600 text-white'
                                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                            }`}
                        >
                            {cat}
                        </button>
                    ))}

                    {/* Sort */}
                    <div className="border-l border-gray-200 pl-2 ml-1">
                        <select
                            value={sortBy}
                            onChange={e => setSortBy(e.target.value as any)}
                            className="bg-gray-50 border border-gray-200 text-xs font-bold text-gray-600 rounded-lg px-2.5 py-1.5 outline-none focus:border-indigo-500"
                        >
                            <option value="newest">Sort: Newest</option>
                            <option value="title">Sort: Title A-Z</option>
                            <option value="variants">Sort: Variants</option>
                        </select>
                    </div>
                </div>
            </div>

            {/* MAIN PRODUCTS TABLE */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100/90 overflow-hidden">
                {isLoading ? (
                    <div className="p-16 flex flex-col items-center justify-center gap-4 text-center">
                        <div className="w-10 h-10 border-4 border-gray-100 border-t-indigo-600 rounded-full animate-spin" />
                        <p className="text-xs text-gray-500 font-bold uppercase tracking-wider">
                            Loading Modern Products from Sanity...
                        </p>
                    </div>
                ) : filteredProducts.length === 0 ? (
                    /* EMPTY STATE */
                    <div className="p-12 sm:p-16 flex flex-col items-center justify-center text-center max-w-lg mx-auto">
                        <div className="w-20 h-20 rounded-3xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 mb-6 shadow-sm">
                            <Layers className="w-10 h-10" />
                        </div>

                        <h3 className="text-xl sm:text-2xl font-serif text-[#1a1512]">
                            {search || selectedCategory !== 'all' ? 'No Matching Products Found' : 'No Stone Series Products Added Yet'}
                        </h3>

                        <p className="text-xs sm:text-sm text-gray-500 mt-2 leading-relaxed">
                            {search || selectedCategory !== 'all'
                                ? 'Try adjusting your search query or clear the category filter to see all items.'
                                : 'Your Stone Series Sanity dataset (rq5up8pm) is connected and ready. Add engineered concrete stone cladding panels and tiles to populate the catalog.'}
                        </p>

                        <div className="flex flex-col sm:flex-row items-center gap-3 mt-8 w-full sm:w-auto">
                            <button
                                onClick={() => setIsCreateModalOpen(true)}
                                className="w-full sm:w-auto px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold uppercase tracking-wider shadow-lg shadow-indigo-900/20 transition-all flex items-center justify-center gap-2"
                            >
                                <Plus size={16} />
                                <span>Add First Modern Product</span>
                            </button>

                            {products.length === 0 && (
                                <button
                                    onClick={handleSeedSampleProducts}
                                    disabled={isSeeding}
                                    className="w-full sm:w-auto px-5 py-3 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-2"
                                >
                                    <Sparkles size={14} className={isSeeding ? 'animate-spin' : ''} />
                                    <span>{isSeeding ? 'Adding Templates...' : 'Add Starter Concrete Items'}</span>
                                </button>
                            )}
                        </div>
                    </div>
                ) : (
                    /* THE RESPONSIVE TABLE */
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-gray-50/80 border-b border-gray-100 text-[10px] font-bold text-gray-500 uppercase tracking-widest">
                                    <th className="py-4 px-6">Product / Series</th>
                                    <th className="py-4 px-6">Category</th>
                                    <th className="py-4 px-6">Variants</th>
                                    <th className="py-4 px-6">Price Range</th>
                                    <th className="py-4 px-6">Specifications</th>
                                    <th className="py-4 px-6 text-center">Live Preview</th>
                                    <th className="py-4 px-6 text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100 text-xs text-gray-700">
                                {filteredProducts.map(product => {
                                    const variants = (product as any).variants || [];
                                    const categoryName = product.tag || (product.category as any)?.title || 'Uncategorized';
                                    const mainImage = (product as any).imageUrl || variants[0]?.imageUrl;
                                    const productSlug = product.slug;
                                    const categorySlug = (product.category as any)?.slug?.current || categoryName.toLowerCase().replace(/[^a-z0-9]+/g, '-');
                                    const liveUrl = `/products/${categorySlug}/${productSlug}?range=hybrid`;

                                    return (
                                        <tr key={product._id} className="hover:bg-indigo-50/30 transition-colors group">
                                            {/* 1. Image + Title */}
                                            <td className="py-4 px-6">
                                                <div className="flex items-center gap-4">
                                                    <div className="w-12 h-12 rounded-xl bg-gray-100 border border-gray-200/80 overflow-hidden shrink-0 relative flex items-center justify-center">
                                                        {mainImage ? (
                                                            // eslint-disable-next-line @next/next/no-img-element
                                                            <img
                                                                src={mainImage}
                                                                alt={product.title}
                                                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                                            />
                                                        ) : (
                                                            <div className="flex flex-col items-center justify-center text-gray-300">
                                                                <ImageIcon size={20} />
                                                            </div>
                                                        )}
                                                    </div>

                                                    <div className="min-w-0">
                                                        <h4
                                                            onClick={() => setEditingProduct(product)}
                                                            className="font-bold text-sm text-gray-900 group-hover:text-indigo-600 cursor-pointer transition-colors truncate max-w-xs"
                                                            title={product.title}
                                                        >
                                                            {product.title}
                                                        </h4>
                                                        <div className="flex items-center gap-2 mt-0.5 text-[11px] text-gray-400 font-mono">
                                                            <span className="truncate max-w-[160px]">{product.slug}</span>
                                                        </div>
                                                    </div>
                                                </div>
                                            </td>

                                            {/* 2. Category */}
                                            <td className="py-4 px-6">
                                                <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase bg-gray-100 text-gray-700 border border-gray-200/60">
                                                    {categoryName}
                                                </span>
                                            </td>

                                            {/* 3. Variants */}
                                            <td className="py-4 px-6">
                                                <div className="flex items-center gap-2">
                                                    <span className={`inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-bold ${
                                                        variants.length > 0
                                                            ? 'bg-indigo-50 text-indigo-700'
                                                            : 'bg-gray-50 text-gray-400'
                                                    }`}>
                                                        {variants.length} {variants.length === 1 ? 'Variant' : 'Variants'}
                                                    </span>

                                                    <button
                                                        onClick={() => setVariantCreatorProduct(product)}
                                                        className="w-6 h-6 rounded-md bg-gray-100 hover:bg-indigo-100 hover:text-indigo-700 text-gray-500 flex items-center justify-center transition-colors"
                                                        title="Add Variant"
                                                    >
                                                        <Plus size={12} />
                                                    </button>
                                                </div>

                                                {/* Mini previews of first 3 variants */}
                                                {variants.length > 0 && (
                                                    <div className="flex items-center gap-1 mt-1.5">
                                                        {variants.slice(0, 3).map((v: any, idx: number) => (
                                                            <span
                                                                key={idx}
                                                                onClick={() => setEditingVariantInfo({ product, variant: v })}
                                                                className="text-[9px] px-1.5 py-0.5 bg-gray-100 hover:bg-indigo-100 text-gray-600 hover:text-indigo-700 rounded cursor-pointer transition-colors truncate max-w-[80px]"
                                                                title={`Edit variant: ${v.name}`}
                                                            >
                                                                {v.name}
                                                            </span>
                                                        ))}
                                                        {variants.length > 3 && (
                                                            <span className="text-[9px] text-gray-400">+{variants.length - 3}</span>
                                                        )}
                                                    </div>
                                                )}
                                            </td>

                                            {/* 4. Price */}
                                            <td className="py-4 px-6 font-medium text-gray-700">
                                                {product.priceRange || 'On Request'}
                                            </td>

                                            {/* 5. Specifications */}
                                            <td className="py-4 px-6 text-[11px] text-gray-500 max-w-xs">
                                                {product.specs?.size ? (
                                                    <div className="space-y-0.5">
                                                        <div className="font-mono text-gray-700">{product.specs.size}</div>
                                                        {product.specs.compressiveStrength && (
                                                            <div className="text-[10px] text-gray-400">{product.specs.compressiveStrength}</div>
                                                        )}
                                                    </div>
                                                ) : (
                                                    <span className="text-gray-400 italic">No specs set</span>
                                                )}
                                            </td>

                                            {/* 6. Live Preview */}
                                            <td className="py-4 px-6 text-center">
                                                <Link
                                                    href={liveUrl}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-gray-50 hover:bg-indigo-50 text-gray-600 hover:text-indigo-600 text-[11px] font-bold uppercase transition-colors"
                                                >
                                                    <span>View</span>
                                                    <ExternalLink size={12} />
                                                </Link>
                                            </td>

                                            {/* 7. Actions */}
                                            <td className="py-4 px-6 text-right">
                                                <div className="flex items-center justify-end gap-2">
                                                    <button
                                                        onClick={() => setEditingProduct(product)}
                                                        className="p-2 rounded-lg hover:bg-gray-100 text-gray-500 hover:text-indigo-600 transition-colors"
                                                        title="Edit Product Details"
                                                    >
                                                        <Edit2 size={15} />
                                                    </button>
                                                    <button
                                                        onClick={() => setDeletingProduct(product)}
                                                        className="p-2 rounded-lg hover:bg-red-50 text-gray-400 hover:text-red-500 transition-colors"
                                                        title="Delete Product"
                                                    >
                                                        <Trash2 size={15} />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>

            {/* CREATE MODERN PRODUCT MODAL */}
            <AnimatePresence>
                {isCreateModalOpen && (
                    <CreateModernProductModal
                        onClose={() => setIsCreateModalOpen(false)}
                        onCreate={handleCreateModernProduct}
                        existingCategories={availableCategories}
                    />
                )}
            </AnimatePresence>

            {/* EDIT PRODUCT MODAL */}
            <AnimatePresence>
                {editingProduct && (
                    <EditModernProductModal
                        product={editingProduct}
                        onClose={() => setEditingProduct(null)}
                        onRefresh={() => loadModernData()}
                        existingCategories={availableCategories}
                        onOpenVariantCreator={() => {
                            setVariantCreatorProduct(editingProduct);
                        }}
                    />
                )}
            </AnimatePresence>

            {/* VARIANT CREATOR MODAL */}
            <AnimatePresence>
                {variantCreatorProduct && (
                    <VariantCreator
                        onClose={() => setVariantCreatorProduct(null)}
                        onSave={handleVariantSave}
                    />
                )}
            </AnimatePresence>

            {/* VARIANT EDITOR MODAL */}
            <AnimatePresence>
                {editingVariantInfo && (
                    <VariantEditor
                        variant={editingVariantInfo.variant}
                        rangeSpecs={editingVariantInfo.product.specs}
                        range="hybrid"
                        onClose={() => setEditingVariantInfo(null)}
                        onSave={async data => {
                            try {
                                await authenticatedFetch('/api/products/manage', {
                                    method: 'POST',
                                    body: JSON.stringify({
                                        action: 'update_variant',
                                        range: 'hybrid',
                                        data: {
                                            productId: editingVariantInfo.product._id,
                                            variantKey: data.variantKey,
                                            data: {
                                                name: data.name,
                                                family: data.family,
                                                badge: data.badge,
                                                imageAssetId: data.imageAssetId,
                                                galleryAssetIds: data.galleryAssetIds,
                                                variantSpecs: data.variantSpecs,
                                            }
                                        }
                                    })
                                });
                                await loadModernData();
                                setEditingVariantInfo(null);
                            } catch (e: any) {
                                alert('Failed to update variant: ' + e.message);
                            }
                        }}
                        onDelete={async variantKey => {
                            try {
                                await authenticatedFetch('/api/products/manage', {
                                    method: 'POST',
                                    body: JSON.stringify({
                                        action: 'delete_variant',
                                        range: 'hybrid',
                                        data: {
                                            productId: editingVariantInfo.product._id,
                                            variantKey
                                        }
                                    })
                                });
                                await loadModernData();
                                setEditingVariantInfo(null);
                            } catch (e: any) {
                                alert('Failed to delete variant: ' + e.message);
                            }
                        }}
                    />
                )}
            </AnimatePresence>

            {/* DELETE CONFIRMATION MODAL */}
            <AnimatePresence>
                {deletingProduct && (
                    <DeleteConfirmationModal
                        isOpen={!!deletingProduct}
                        productTitle={deletingProduct.title}
                        onClose={() => setDeletingProduct(null)}
                        onConfirm={handleDeleteConfirm}
                    />
                )}
            </AnimatePresence>
        </div>
    );
}

// -------------------------------------------------------------
// CREATE PRODUCT MODAL
// -------------------------------------------------------------
function CreateModernProductModal({
    onClose,
    onCreate,
    existingCategories
}: {
    onClose: () => void;
    onCreate: (data: any) => Promise<void>;
    existingCategories: string[];
}) {
    const [title, setTitle] = useState('');
    const [category, setCategory] = useState('');
    const [customCategory, setCustomCategory] = useState('');
    const [isCustomCat, setIsCustomCat] = useState(false);
    const [priceRange, setPriceRange] = useState('On Request');
    const [description, setDescription] = useState('');
    const [size, setSize] = useState('');
    const [compressiveStrength, setCompressiveStrength] = useState('> 40 N/mm²');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const defaultModernCategories = [
        'Concrete Wall Panels',
        'Engineered Stone',
        'Modern Cladding',
        'Architectural Slats',
        'Cast Concrete Tiles'
    ];

    const allCatOptions = Array.from(new Set([...defaultModernCategories, ...existingCategories]));

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const selectedCat = isCustomCat ? customCategory.trim() : category;
        if (!title.trim() || !selectedCat) {
            alert('Please provide both product title and category.');
            return;
        }

        setIsSubmitting(true);
        try {
            await onCreate({
                title: title.trim(),
                category: selectedCat,
                priceRange,
                description,
                specs: {
                    size: size || undefined,
                    compressiveStrength: compressiveStrength || undefined,
                    application: 'Modern Facades & Interior Architectural Surfaces'
                }
            });
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
            <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-white rounded-3xl w-full max-w-xl overflow-hidden shadow-2xl border border-gray-100 flex flex-col max-h-[90vh]"
            >
                {/* Header */}
                <div className="p-6 border-b border-gray-100 bg-gradient-to-r from-gray-50 to-white flex justify-between items-center">
                    <div>
                        <div className="flex items-center gap-2 text-[10px] font-bold text-indigo-600 uppercase tracking-widest mb-1">
                            <span className="w-2 h-2 rounded-full bg-indigo-600" />
                            Stone Series • Hybrid Range
                        </div>
                        <h2 className="text-xl font-serif text-[#1a1512]">New Modern Product</h2>
                    </div>
                    <button
                        onClick={onClose}
                        className="text-gray-400 hover:text-gray-600 p-2 rounded-lg hover:bg-gray-100"
                    >
                        ✕
                    </button>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="p-6 space-y-4 overflow-y-auto flex-1">
                    <div>
                        <label className="block text-xs font-bold text-gray-600 uppercase tracking-wider mb-1.5">
                            Product / Series Title *
                        </label>
                        <input
                            type="text"
                            required
                            placeholder="e.g. Linear Fluted Concrete Panel"
                            value={title}
                            onChange={e => setTitle(e.target.value)}
                            className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:border-indigo-500 focus:bg-white outline-none transition-all"
                        />
                    </div>

                    <div>
                        <div className="flex justify-between items-center mb-1.5">
                            <label className="text-xs font-bold text-gray-600 uppercase tracking-wider">
                                Category *
                            </label>
                            <button
                                type="button"
                                onClick={() => setIsCustomCat(!isCustomCat)}
                                className="text-[10px] font-bold text-indigo-600 hover:underline uppercase"
                            >
                                {isCustomCat ? 'Choose Existing' : '+ New Category'}
                            </button>
                        </div>

                        {!isCustomCat ? (
                            <select
                                value={category}
                                onChange={e => setCategory(e.target.value)}
                                className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:border-indigo-500 focus:bg-white outline-none"
                            >
                                <option value="" disabled>Select Modern Category...</option>
                                {allCatOptions.map(cat => (
                                    <option key={cat} value={cat}>{cat}</option>
                                ))}
                            </select>
                        ) : (
                            <input
                                type="text"
                                placeholder="Enter custom modern category name..."
                                value={customCategory}
                                onChange={e => setCustomCategory(e.target.value)}
                                className="w-full p-3 bg-white border-2 border-indigo-200 rounded-xl text-sm focus:border-indigo-500 outline-none"
                            />
                        )}
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-xs font-bold text-gray-600 uppercase tracking-wider mb-1.5">
                                Price Display
                            </label>
                            <input
                                type="text"
                                placeholder="e.g. ₹160 - ₹210 / sq.ft"
                                value={priceRange}
                                onChange={e => setPriceRange(e.target.value)}
                                className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:border-indigo-500 focus:bg-white outline-none"
                            />
                        </div>

                        <div>
                            <label className="block text-xs font-bold text-gray-600 uppercase tracking-wider mb-1.5">
                                Dimensions (Size)
                            </label>
                            <input
                                type="text"
                                placeholder="e.g. 1200 x 600 x 20 mm"
                                value={size}
                                onChange={e => setSize(e.target.value)}
                                className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:border-indigo-500 focus:bg-white outline-none"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-xs font-bold text-gray-600 uppercase tracking-wider mb-1.5">
                            Description
                        </label>
                        <textarea
                            rows={3}
                            placeholder="Architectural summary of the engineered concrete stone product..."
                            value={description}
                            onChange={e => setDescription(e.target.value)}
                            className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:border-indigo-500 focus:bg-white outline-none"
                        />
                    </div>

                    <div className="p-3 bg-indigo-50/60 rounded-xl border border-indigo-100 flex items-start gap-2 text-indigo-700 text-xs">
                        <Info size={16} className="shrink-0 mt-0.5 text-indigo-500" />
                        <p>
                            This product will be saved directly into the <strong>Stone Series dataset</strong>. After creating, you can upload hero images, add sub-variants, and fine-tune technical specifications.
                        </p>
                    </div>

                    <div className="flex gap-3 pt-4 border-t border-gray-100">
                        <button
                            type="button"
                            onClick={onClose}
                            className="flex-1 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="flex-1 py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-bold uppercase tracking-wider shadow-lg shadow-indigo-900/20 transition-all disabled:opacity-50"
                        >
                            {isSubmitting ? 'Creating...' : 'Create Modern Product'}
                        </button>
                    </div>
                </form>
            </motion.div>
        </div>
    );
}

// -------------------------------------------------------------
// EDIT MODERN PRODUCT MODAL
// -------------------------------------------------------------
function EditModernProductModal({
    product,
    onClose,
    onRefresh,
    existingCategories,
    onOpenVariantCreator
}: {
    product: Product;
    onClose: () => void;
    onRefresh: () => Promise<void>;
    existingCategories: string[];
    onOpenVariantCreator: () => void;
}) {
    const [tab, setTab] = useState<'details' | 'specs' | 'variants' | 'seo'>('details');
    const [form, setForm] = useState<any>({ ...product });
    const [isSaving, setIsSaving] = useState(false);
    const [imageUploading, setImageUploading] = useState(false);

    const handleSave = async () => {
        setIsSaving(true);
        try {
            await authenticatedFetch('/api/products/manage', {
                method: 'POST',
                body: JSON.stringify({
                    action: 'update_product',
                    range: 'hybrid',
                    data: {
                        _id: form._id,
                        title: form.title,
                        tag: form.tag,
                        priceRange: form.priceRange,
                        description: form.description,
                        specs: form.specs || {},
                        seo: form.seo || {}
                    }
                })
            });
            await onRefresh();
            alert('✅ Modern product updated successfully!');
        } catch (e: any) {
            console.error(e);
            alert('Save failed: ' + e.message);
        } finally {
            setIsSaving(false);
        }
    };

    // Upload Main Image directly to hybrid Sanity
    const handleMainImageChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        setImageUploading(true);
        try {
            const formData = new FormData();
            formData.append('file', file);
            formData.append('range', 'hybrid');

            const res = await authenticatedFetch('/api/upload', { method: 'POST', body: formData });
            const json = await res.json();
            if (json.success && json.asset?._id) {
                // Update product immediately in Sanity
                await authenticatedFetch('/api/products/manage', {
                    method: 'POST',
                    body: JSON.stringify({
                        action: 'update_product',
                        range: 'hybrid',
                        data: {
                            _id: form._id,
                            images: [{
                                _key: crypto.randomUUID(),
                                _type: 'image',
                                asset: { _type: 'reference', _ref: json.asset._id }
                            }]
                        }
                    })
                });

                setForm({ ...form, imageUrl: json.asset.url });
                await onRefresh();
            } else {
                throw new Error(json.error || 'Upload failed');
            }
        } catch (e: any) {
            console.error(e);
            alert('Failed to upload image: ' + e.message);
        } finally {
            setImageUploading(false);
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
            <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-white rounded-3xl w-full max-w-3xl overflow-hidden shadow-2xl border border-gray-100 flex flex-col max-h-[90vh]"
            >
                {/* Header */}
                <div className="p-6 border-b border-gray-100 bg-gray-50/50 flex justify-between items-center">
                    <div>
                        <div className="flex items-center gap-2 text-[10px] font-bold text-indigo-600 uppercase tracking-widest mb-1">
                            <span>Stone Series Product Editor</span>
                            <span>•</span>
                            <span className="text-gray-400 font-mono">{form.slug}</span>
                        </div>
                        <h2 className="text-2xl font-serif text-[#1a1512]">{form.title}</h2>
                    </div>

                    <div className="flex items-center gap-2">
                        <button
                            onClick={handleSave}
                            disabled={isSaving}
                            className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold uppercase tracking-wider shadow-md shadow-indigo-900/20 disabled:opacity-50 transition-all"
                        >
                            {isSaving ? 'Saving...' : 'Save Changes'}
                        </button>
                        <button
                            onClick={onClose}
                            className="p-2.5 text-gray-400 hover:text-gray-600 rounded-xl hover:bg-gray-100"
                        >
                            ✕
                        </button>
                    </div>
                </div>

                {/* Tabs */}
                <div className="flex border-b border-gray-100 px-6 bg-white">
                    {[
                        { id: 'details', label: 'Details & Media' },
                        { id: 'specs', label: 'Technical Specs' },
                        { id: 'variants', label: `Variants (${(form.variants || []).length})` },
                        { id: 'seo', label: 'SEO Metadata' }
                    ].map(t => (
                        <button
                            key={t.id}
                            onClick={() => setTab(t.id as any)}
                            className={`py-3.5 px-4 text-xs font-bold uppercase tracking-wider border-b-2 transition-colors ${
                                tab === t.id
                                    ? 'border-indigo-600 text-indigo-600'
                                    : 'border-transparent text-gray-500 hover:text-gray-800'
                            }`}
                        >
                            {t.label}
                        </button>
                    ))}
                </div>

                {/* Body Content */}
                <div className="p-6 overflow-y-auto flex-1 space-y-6">
                    {tab === 'details' && (
                        <div className="space-y-5">
                            {/* Main Image Upload Box */}
                            <div className="p-4 bg-gray-50 rounded-2xl border border-gray-200/80 flex flex-col sm:flex-row items-center gap-6">
                                <div className="w-32 h-32 rounded-xl bg-gray-200 border border-gray-300 overflow-hidden relative shrink-0 group flex items-center justify-center">
                                    {form.imageUrl ? (
                                        // eslint-disable-next-line @next/next/no-img-element
                                        <img src={form.imageUrl} alt="" className="w-full h-full object-cover" />
                                    ) : (
                                        <div className="text-gray-400 flex flex-col items-center justify-center p-2 text-center">
                                            <ImageIcon size={24} />
                                            <span className="text-[9px] mt-1 font-bold">No Image</span>
                                        </div>
                                    )}

                                    <label className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center cursor-pointer text-white text-[10px] font-bold uppercase tracking-wider text-center p-2">
                                        <span>Change Photo</span>
                                        <input
                                            type="file"
                                            accept="image/*"
                                            onChange={handleMainImageChange}
                                            className="hidden"
                                        />
                                    </label>
                                </div>

                                <div className="flex-1 space-y-1 text-center sm:text-left">
                                    <h4 className="text-sm font-bold text-gray-800">Catalog Hero Image</h4>
                                    <p className="text-xs text-gray-500 leading-relaxed">
                                        Upload an architectural photograph of this modern concrete stone panel. Uploads directly into the isolated Stone Series storage bucket.
                                    </p>
                                    {imageUploading && (
                                        <span className="inline-block text-xs text-indigo-600 font-bold animate-pulse mt-2">
                                            Uploading image...
                                        </span>
                                    )}
                                </div>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs font-bold text-gray-600 uppercase tracking-wider mb-1.5">
                                        Title
                                    </label>
                                    <input
                                        type="text"
                                        value={form.title || ''}
                                        onChange={e => setForm({ ...form, title: e.target.value })}
                                        className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl text-sm outline-none focus:border-indigo-500"
                                    />
                                </div>

                                <div>
                                    <label className="block text-xs font-bold text-gray-600 uppercase tracking-wider mb-1.5">
                                        Category Tag
                                    </label>
                                    <input
                                        type="text"
                                        value={form.tag || ''}
                                        onChange={e => setForm({ ...form, tag: e.target.value })}
                                        className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl text-sm outline-none focus:border-indigo-500"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-gray-600 uppercase tracking-wider mb-1.5">
                                    Price Display
                                </label>
                                <input
                                    type="text"
                                    value={form.priceRange || ''}
                                    onChange={e => setForm({ ...form, priceRange: e.target.value })}
                                    className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl text-sm outline-none focus:border-indigo-500"
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-gray-600 uppercase tracking-wider mb-1.5">
                                    Description
                                </label>
                                <textarea
                                    rows={4}
                                    value={form.description || ''}
                                    onChange={e => setForm({ ...form, description: e.target.value })}
                                    className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl text-sm outline-none focus:border-indigo-500"
                                />
                            </div>
                        </div>
                    )}

                    {tab === 'specs' && (
                        <div className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs font-bold text-gray-600 uppercase tracking-wider mb-1.5">Dimensions (Size)</label>
                                    <input
                                        type="text"
                                        placeholder="e.g. 1200 x 600 x 20 mm"
                                        value={form.specs?.size || ''}
                                        onChange={e => setForm({ ...form, specs: { ...form.specs, size: e.target.value } })}
                                        className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl text-sm outline-none focus:border-indigo-500"
                                    />
                                </div>

                                <div>
                                    <label className="block text-xs font-bold text-gray-600 uppercase tracking-wider mb-1.5">Coverage</label>
                                    <input
                                        type="text"
                                        placeholder="e.g. 1.38 pcs / sq. mt."
                                        value={form.specs?.coverage || ''}
                                        onChange={e => setForm({ ...form, specs: { ...form.specs, coverage: e.target.value } })}
                                        className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl text-sm outline-none focus:border-indigo-500"
                                    />
                                </div>

                                <div>
                                    <label className="block text-xs font-bold text-gray-600 uppercase tracking-wider mb-1.5">Compressive Strength</label>
                                    <input
                                        type="text"
                                        placeholder="e.g. > 45 N/mm²"
                                        value={form.specs?.compressiveStrength || ''}
                                        onChange={e => setForm({ ...form, specs: { ...form.specs, compressiveStrength: e.target.value } })}
                                        className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl text-sm outline-none focus:border-indigo-500"
                                    />
                                </div>

                                <div>
                                    <label className="block text-xs font-bold text-gray-600 uppercase tracking-wider mb-1.5">Water Absorption</label>
                                    <input
                                        type="text"
                                        placeholder="e.g. < 2.5%"
                                        value={form.specs?.waterAbsorption || ''}
                                        onChange={e => setForm({ ...form, specs: { ...form.specs, waterAbsorption: e.target.value } })}
                                        className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl text-sm outline-none focus:border-indigo-500"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-gray-600 uppercase tracking-wider mb-1.5">Application Areas</label>
                                <input
                                    type="text"
                                    placeholder="e.g. Commercial Rainscreen Facades, Interior Accent Walls"
                                    value={form.specs?.application || ''}
                                    onChange={e => setForm({ ...form, specs: { ...form.specs, application: e.target.value } })}
                                    className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl text-sm outline-none focus:border-indigo-500"
                                />
                            </div>
                        </div>
                    )}

                    {tab === 'variants' && (
                        <div className="space-y-4">
                            <div className="flex justify-between items-center">
                                <div>
                                    <h4 className="text-sm font-bold text-gray-800">Sub-Variants</h4>
                                    <p className="text-xs text-gray-500">Color shades, surface textures, and finishes.</p>
                                </div>
                                <button
                                    onClick={onOpenVariantCreator}
                                    className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold uppercase tracking-wider flex items-center gap-1.5"
                                >
                                    <Plus size={14} />
                                    <span>Add Variant</span>
                                </button>
                            </div>

                            {(form.variants || []).length === 0 ? (
                                <div className="p-8 text-center bg-gray-50 rounded-2xl border border-gray-200">
                                    <p className="text-xs text-gray-500 font-bold uppercase tracking-wider">No variants yet.</p>
                                    <p className="text-xs text-gray-400 mt-1">Add variants like "Charcoal Matte", "Sandstone Grey", or "Travertine Off-White".</p>
                                </div>
                            ) : (
                                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                                    {(form.variants || []).map((v: any, idx: number) => (
                                        <div
                                            key={idx}
                                            className="p-3 bg-gray-50 border border-gray-200 rounded-xl flex items-center gap-3"
                                        >
                                            <div className="w-10 h-10 rounded-lg bg-gray-200 overflow-hidden shrink-0">
                                                {v.imageUrl && (
                                                    // eslint-disable-next-line @next/next/no-img-element
                                                    <img src={v.imageUrl} alt="" className="w-full h-full object-cover" />
                                                )}
                                            </div>
                                            <div className="min-w-0 flex-1">
                                                <div className="font-bold text-xs text-gray-900 truncate">{v.name}</div>
                                                {v.family && (
                                                    <div className="text-[10px] text-gray-500 truncate">{v.family}</div>
                                                )}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    )}

                    {tab === 'seo' && (
                        <div className="space-y-4">
                            <div>
                                <label className="block text-xs font-bold text-gray-600 uppercase tracking-wider mb-1.5">Meta Title</label>
                                <input
                                    type="text"
                                    value={form.seo?.metaTitle || ''}
                                    onChange={e => setForm({ ...form, seo: { ...form.seo, metaTitle: e.target.value } })}
                                    className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl text-sm outline-none focus:border-indigo-500"
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-gray-600 uppercase tracking-wider mb-1.5">Meta Description</label>
                                <textarea
                                    rows={3}
                                    value={form.seo?.metaDescription || ''}
                                    onChange={e => setForm({ ...form, seo: { ...form.seo, metaDescription: e.target.value } })}
                                    className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl text-sm outline-none focus:border-indigo-500"
                                />
                            </div>
                        </div>
                    )}
                </div>
            </motion.div>
        </div>
    );
}

