'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { createBlogDraft } from '@/app/actions/generate-blog';
import { publishBlog } from '@/app/actions/publish-blog';
import { getHomePageDataAction, getGuideDataAction, getArchitectsGuideDataAction } from '@/app/actions/dashboard-data';
import { updateHomePageFirms, updateTechnicalEdgeImage, updateSpecifierToolkitImage, updateGuideHeroImage, updateArchitectsHeroImage } from '@/app/actions/manage-home';
import { authenticatedFetch } from '@/lib/auth-utils';
import { Plus, Trash2, Save, Sparkles, Home, Images } from 'lucide-react';
import DesignIdeasManager from '@/components/dashboard/DesignIdeasManager';

export default function ContentEnginePage() {
    const [activeTab, setActiveTab] = useState<'blog' | 'home' | 'design-ideas'>('blog');
    const [isLoading, setIsLoading] = useState(false);
    const [isPublishing, setIsPublishing] = useState(false);

    // Homepage Management State
    const [firms, setFirms] = useState<{ name: string }[]>([]);
    const [isSavingHome, setIsSavingHome] = useState(false);
    const [technicalEdgeImage, setTechnicalEdgeImage] = useState<string | null>(null);
    const [technicalEdgeImageFile, setTechnicalEdgeImageFile] = useState<{ file: File; preview: string } | null>(null);
    const [specifierToolkitImage, setSpecifierToolkitImage] = useState<string | null>(null);
    const [specifierToolkitImageFile, setSpecifierToolkitImageFile] = useState<{ file: File; preview: string } | null>(null);
    const [isSavingImage, setIsSavingImage] = useState(false);
    const [isSavingToolkit, setIsSavingToolkit] = useState(false);
    const [guideHeroImage, setGuideHeroImage] = useState<string | null>(null);
    const [guideHeroImageFile, setGuideHeroImageFile] = useState<{ file: File; preview: string } | null>(null);
    const [isSavingGuideHero, setIsSavingGuideHero] = useState(false);
    const [architectsHeroImage, setArchitectsHeroImage] = useState<string | null>(null);
    const [architectsHeroImageFile, setArchitectsHeroImageFile] = useState<{ file: File; preview: string } | null>(null);
    const [isSavingArchitectsHero, setIsSavingArchitectsHero] = useState(false);

    // Draft Result State
    const [draftRequest, setDraftRequest] = useState<{
        success: boolean;
        id?: string;
        title?: string;
        excerpt?: string;
        slug?: string;
        error?: string
    } | null>(null);

    // Final Publish State
    const [publishedResult, setPublishedResult] = useState<{
        success: boolean;
        slug?: string;
        error?: string
    } | null>(null);

    // Load Data
    useEffect(() => {
        const loadHomeData = async () => {
            const res = await getHomePageDataAction();
            const data = res.success ? res.data : null;
            if (data?.trustedFirms) {
                setFirms(data.trustedFirms);
            }
            if (data?.technicalEdgeImageUrl) {
                setTechnicalEdgeImage(data.technicalEdgeImageUrl);
            }
            if (data?.specifierToolkitImageUrl) {
                setSpecifierToolkitImage(data.specifierToolkitImageUrl);
            }
        };
        const loadGuideData = async () => {
            const res = await getGuideDataAction();
            const data = res.success ? res.data : null;
            if (data?.heroImageUrl) {
                setGuideHeroImage(data.heroImageUrl);
            }
        };
        const loadArchitectsData = async () => {
            const res = await getArchitectsGuideDataAction();
            const data = res.success ? res.data : null;
            if (data?.heroImageUrl) {
                setArchitectsHeroImage(data.heroImageUrl);
            }
        };
        loadHomeData();
        loadGuideData();
        loadArchitectsData();
    }, []);

    async function handleGenerate(formData: FormData) {
        setIsLoading(true);
        setDraftRequest(null);
        setPublishedResult(null);

        try {
            const res = await createBlogDraft(formData);
            setDraftRequest(res);
        } catch (err) {
            setDraftRequest({ success: false, error: 'Network error or timed out' });
        } finally {
            setIsLoading(false);
        }
    }

    async function handlePublish() {
        if (!draftRequest?.id) return;

        setIsPublishing(true);
        try {
            const res = await publishBlog(draftRequest.id);
            if (res.success) {
                setPublishedResult(res);
                setDraftRequest(null);
            } else {
                alert('Publish failed: ' + (res as any).error);
            }
        } catch (err) {
            alert('Publish failed due to network error');
        } finally {
            setIsPublishing(false);
        }
    }

    const handleSaveFirms = async () => {
        setIsSavingHome(true);
        try {
            const res = await updateHomePageFirms(firms);
            if (res.success) {
                alert('Homepage firms updated successfully!');
            } else {
                alert('Failed to update firms: ' + res.error);
            }
        } catch (err) {
            alert('Error updating firms');
        } finally {
            setIsSavingHome(false);
        }
    };

    const handleSaveImage = async () => {
        if (!technicalEdgeImageFile) return;
        setIsSavingImage(true);
        try {
            const formData = new FormData();
            formData.append('file', technicalEdgeImageFile.file);
            const uploadRes = await authenticatedFetch('/api/upload', { method: 'POST', body: formData });
            const uploadJson = await uploadRes.json();

            if (uploadJson.success && uploadJson.asset._id) {
                const res = await updateTechnicalEdgeImage(uploadJson.asset._id);
                if (res.success) {
                    alert('Technical Edge Image updated successfully!');
                    setTechnicalEdgeImage(technicalEdgeImageFile.preview);
                    setTechnicalEdgeImageFile(null);
                } else {
                    alert('Failed to update image reference in Sanity');
                }
            } else {
                alert('Image upload failed');
            }
        } catch (err: any) {
            console.error('Upload catch error:', err);
            alert('Error uploading image: ' + (err.message || String(err)));
        } finally {
            setIsSavingImage(false);
        }
    };

    const handleSaveToolkitImage = async () => {
        if (!specifierToolkitImageFile) return;
        setIsSavingToolkit(true);
        try {
            const formData = new FormData();
            formData.append('file', specifierToolkitImageFile.file);
            const uploadRes = await authenticatedFetch('/api/upload', { method: 'POST', body: formData });
            const uploadJson = await uploadRes.json();

            if (uploadJson.success && uploadJson.asset._id) {
                const res = await updateSpecifierToolkitImage(uploadJson.asset._id);
                if (res.success) {
                    alert('Specifier Toolkit Image updated successfully!');
                    setSpecifierToolkitImage(specifierToolkitImageFile.preview);
                    setSpecifierToolkitImageFile(null);
                } else {
                    alert('Failed to update image reference in Sanity');
                }
            } else {
                alert('Image upload failed');
            }
        } catch (err: any) {
            console.error('Upload toolkit catch error:', err);
            alert('Error uploading toolkit image: ' + (err.message || String(err)));
        } finally {
            setIsSavingToolkit(false);
        }
    };

    const handleSaveGuideHeroImage = async () => {
        if (!guideHeroImageFile) return;
        setIsSavingGuideHero(true);
        try {
            const formData = new FormData();
            formData.append('file', guideHeroImageFile.file);
            const uploadRes = await authenticatedFetch('/api/upload', { method: 'POST', body: formData });
            const uploadJson = await uploadRes.json();

            if (uploadJson.success && uploadJson.asset._id) {
                const res = await updateGuideHeroImage(uploadJson.asset._id);
                if (res.success) {
                    alert('Guide Hero Image updated successfully!');
                    setGuideHeroImage(guideHeroImageFile.preview);
                    setGuideHeroImageFile(null);
                } else {
                    alert('Failed to update image reference in Sanity');
                }
            } else {
                alert('Image upload failed');
            }
        } catch (err: any) {
            console.error('Upload guide hero catch error:', err);
            alert('Error uploading guide hero image: ' + (err.message || String(err)));
        } finally {
            setIsSavingGuideHero(false);
        }
    };

    const handleSaveArchitectsHeroImage = async () => {
        if (!architectsHeroImageFile) return;
        setIsSavingArchitectsHero(true);
        try {
            const formData = new FormData();
            formData.append('file', architectsHeroImageFile.file);
            const uploadRes = await authenticatedFetch('/api/upload', { method: 'POST', body: formData });
            const uploadJson = await uploadRes.json();

            if (uploadJson.success && uploadJson.asset._id) {
                const res = await updateArchitectsHeroImage(uploadJson.asset._id);
                if (res.success) {
                    alert('Architects Hero Image updated successfully!');
                    setArchitectsHeroImage(architectsHeroImageFile.preview);
                    setArchitectsHeroImageFile(null);
                } else {
                    alert('Failed to update image reference in Sanity');
                }
            } else {
                alert('Image upload failed');
            }
        } catch (err: any) {
            console.error('Upload architects hero catch error:', err);
            alert('Error uploading architects hero image: ' + (err.message || String(err)));
        } finally {
            setIsSavingArchitectsHero(false);
        }
    };

    const addFirm = () => setFirms([...firms, { name: '' }]);
    const removeFirm = (index: number) => setFirms(firms.filter((_, i) => i !== index));
    const updateFirm = (index: number, name: string) => {
        const newFirms = [...firms];
        newFirms[index].name = name;
        setFirms(newFirms);
    };

    return (
        <div className="max-w-4xl mx-auto py-10 px-6">
            <header className="mb-10">
                <h1 className="text-3xl font-serif text-[#2A1E16] mb-2">UrbanClay Content Engine ✍️</h1>
                <p className="text-gray-500">
                    Manage your website content, from AI-generated blogs to homepage technical authority assets.
                </p>
            </header>

            {/* TAB SYSTEM */}
            <div className="flex gap-4 mb-8">
                <button
                    onClick={() => setActiveTab('blog')}
                    className={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold uppercase tracking-widest text-xs transition-all ${activeTab === 'blog' ? 'bg-[#2A1E16] text-white shadow-lg' : 'bg-white text-gray-600 border border-gray-100 hover:border-gray-200'}`}
                >
                    <Sparkles size={14} />
                    Blog AI
                </button>
                <button
                    onClick={() => setActiveTab('home')}
                    className={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold uppercase tracking-widest text-xs transition-all ${activeTab === 'home' ? 'bg-[#2A1E16] text-white shadow-lg' : 'bg-white text-gray-600 border border-gray-100 hover:border-gray-200'}`}
                >
                    <Home size={14} />
                    Homepage Assets
                </button>
                <button
                    onClick={() => setActiveTab('design-ideas')}
                    className={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold uppercase tracking-widest text-xs transition-all ${activeTab === 'design-ideas' ? 'bg-[#2A1E16] text-white shadow-lg' : 'bg-white text-gray-600 border border-gray-100 hover:border-gray-200'}`}
                >
                    <Images size={14} />
                    Design Ideas
                </button>
            </div>

            {activeTab === 'design-ideas' ? (
                <DesignIdeasManager />
            ) : activeTab === 'blog' ? (
                <>
                    {!draftRequest && !publishedResult && (
                        <div className="bg-white rounded-2xl p-8 border border-[#e5e0d8] shadow-sm">
                            <form action={handleGenerate} className="space-y-6">
                                <div>
                                    <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">Topic / Keyword</label>
                                    <input
                                        name="topic"
                                        type="text"
                                        placeholder="e.g. Benefits of Terracotta Facades in Tropical Climate"
                                        className="w-full text-lg p-4 bg-[#faf9f8] border border-gray-200 rounded-xl focus:border-[var(--terracotta)] outline-none transition-all placeholder:text-gray-300"
                                        required
                                    />
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">Target Audience</label>
                                        <select name="audience" className="w-full p-4 bg-[#faf9f8] border border-gray-200 rounded-xl outline-none">
                                            <option value="Architects">Architects (Technical)</option>
                                            <option value="Homeowners">Homeowners (Inspirational)</option>
                                            <option value="Builders">Builders (Commercial)</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">Tone</label>
                                        <select name="tone" className="w-full p-4 bg-[#faf9f8] border border-gray-200 rounded-xl outline-none">
                                            <option value="Educational">Educational & Expert</option>
                                            <option value="Inspirational">Inspirational & Design</option>
                                            <option value="Technical">Technical & Specification</option>
                                        </select>
                                    </div>
                                </div>

                                <div className="pt-4">
                                    <button
                                        type="submit"
                                        disabled={isLoading}
                                        className="w-full py-5 bg-[#2A1E16] text-white rounded-xl font-bold uppercase tracking-widest hover:bg-[#4a3525] transition-all disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-3"
                                    >
                                        {isLoading ? (
                                            <>
                                                <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                                <span>Drafting Content... (takes ~30s)</span>
                                            </>
                                        ) : (
                                            <>
                                                <span>Generate Draft</span>
                                                <span>✨</span>
                                            </>
                                        )}
                                    </button>
                                </div>
                            </form>
                        </div>
                    )}

                    {/* DRAFT REVIEW STATE */}
                    {draftRequest && (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className={`mt-4 bg-white rounded-xl border p-8 shadow-lg ${draftRequest.success ? 'border-orange-100' : 'border-red-200'}`}
                        >
                            {draftRequest.success ? (
                                <div>
                                    <div className="flex items-center gap-3 mb-6">
                                        <span className="bg-orange-100 text-orange-800 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">Draft Ready</span>
                                        <span className="text-gray-600 text-sm">Review before publishing</span>
                                    </div>

                                    <h2 className="text-2xl font-serif text-[#2A1E16] mb-4">{draftRequest.title}</h2>
                                    <div className="p-6 bg-[#faf9f8] rounded-xl border border-[#e5e0d8] mb-8">
                                        <p className="text-gray-600 leading-relaxed italic">
                                            &quot;{draftRequest.excerpt}&quot;
                                        </p>
                                    </div>

                                    <div className="flex flex-col sm:flex-row gap-4">
                                        <button
                                            onClick={handlePublish}
                                            disabled={isPublishing}
                                            className="flex-1 py-4 bg-green-700 text-white rounded-xl font-bold uppercase tracking-widest hover:bg-green-800 transition-all flex items-center justify-center gap-2"
                                        >
                                            {isPublishing ? 'Publishing...' : 'Approve & Publish 🚀'}
                                        </button>

                                        <a
                                            href={`/studio/structure/journal;${draftRequest.id}`}
                                            target="_blank"
                                            className="px-8 py-4 bg-white border border-gray-300 text-gray-700 rounded-xl font-bold uppercase tracking-widest hover:bg-gray-50 transition-all text-center"
                                        >
                                            Edit Full Draft
                                        </a>

                                        <button
                                            onClick={() => setDraftRequest(null)}
                                            className="px-6 py-4 text-red-500 font-bold hover:bg-red-50 rounded-xl transition-colors"
                                        >
                                            Discard
                                        </button>
                                    </div>
                                </div>
                            ) : (
                                <div>
                                    <h3 className="text-xl font-bold text-red-800 mb-2">Generation Failed</h3>
                                    <p className="text-red-700">{draftRequest.error}</p>
                                    <button onClick={() => setDraftRequest(null)} className="mt-4 text-sm underline">Try Again</button>
                                </div>
                            )}
                        </motion.div>
                    )}

                    {/* PUBLISHED SUCCESS STATE */}
                    {publishedResult && (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="mt-8 p-10 bg-green-50 rounded-2xl border border-green-200 text-center"
                        >
                            <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6 text-3xl">
                                🎉
                            </div>
                            <h3 className="text-2xl font-bold text-green-900 mb-2">Published Successfully!</h3>
                            <p className="text-green-800 mb-8 max-w-lg mx-auto">
                                Your blog post is now live and readable by the world. The SEO tags have been automatically optimized.
                            </p>

                            <div className="flex justify-center gap-4">
                                <a
                                    href={`/journal/${publishedResult.slug}`}
                                    target="_blank"
                                    className="px-8 py-3 bg-green-700 text-white rounded-xl font-bold hover:bg-green-800 transition-colors shadow-lg shadow-green-900/20"
                                >
                                    View Live Post
                                </a>
                                <button
                                    onClick={() => setPublishedResult(null)}
                                    className="px-8 py-3 bg-white text-green-800 border border-green-200 rounded-xl font-bold hover:bg-green-50 transition-colors"
                                >
                                    Create Another
                                </button>
                            </div>
                        </motion.div>
                    )}
                </>
            ) : (
                <div className="bg-white rounded-2xl p-8 border border-[#e5e0d8] shadow-sm">
                    <div className="flex justify-between items-center mb-8">
                        <div>
                            <h2 className="text-xl font-serif text-[#2A1E16]">Trusted Architect Firms</h2>
                            <p className="text-sm text-gray-500 mt-1">Manage the rolling ticker on the homepage.</p>
                        </div>
                        <button
                            onClick={addFirm}
                            className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[var(--terracotta)] hover:text-[#2A1E16] transition-colors"
                        >
                            <Plus size={16} />
                            Add Firm
                        </button>
                    </div>

                    <div className="space-y-4 mb-10">
                        {firms.map((firm, idx) => (
                            <div key={idx} className="flex gap-4 items-center">
                                <div className="flex-1 bg-[#faf9f8] p-4 rounded-xl border border-gray-100 flex items-center gap-4">
                                    <span className="text-[10px] font-bold text-gray-300 uppercase w-4">{idx + 1}</span>
                                    <input
                                        type="text"
                                        value={firm.name}
                                        onChange={(e) => updateFirm(idx, e.target.value)}
                                        placeholder="Firm Name (e.g. Morphogenesis)"
                                        className="flex-1 bg-transparent outline-none text-[var(--ink)] font-medium placeholder:text-gray-300"
                                    />
                                </div>
                                <button
                                    onClick={() => removeFirm(idx)}
                                    className="p-3 text-red-300 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all"
                                >
                                    <Trash2 size={18} />
                                </button>
                            </div>
                        ))}

                        {firms.length === 0 && (
                            <div className="text-center py-12 border border-dashed border-gray-200 rounded-2xl">
                                <p className="text-gray-600 text-sm">No firms added yet.</p>
                                <button onClick={addFirm} className="mt-2 text-[var(--terracotta)] font-bold text-xs uppercase tracking-widest">Add First Firm</button>
                            </div>
                        )}
                    </div>

                    {/* Image Section 1 */}
                    <div className="pt-8 border-t border-gray-100 mb-8">
                        <div className="mb-6">
                            <h2 className="text-xl font-serif text-[#2A1E16]">Technical Edge Background</h2>
                            <p className="text-sm text-gray-500 mt-1">The image shown in the "Failure-Free Facade" section on the homepage.</p>
                        </div>

                        <div className="flex gap-6 items-start">
                            <div className="w-1/2 aspect-[4/5] max-w-[300px] bg-gray-100 rounded-2xl border-2 border-dashed border-gray-200 relative overflow-hidden flex items-center justify-center">
                                {technicalEdgeImageFile ? (
                                    <img src={technicalEdgeImageFile.preview} alt="Preview" className="w-full h-full object-contain bg-white" />
                                ) : technicalEdgeImage ? (
                                    <img src={technicalEdgeImage} alt="Existing" className="w-full h-full object-contain bg-white" />
                                ) : (
                                    <div className="text-center text-gray-600 p-4">
                                        <p className="text-xs uppercase font-bold">No Image Set</p>
                                    </div>
                                )}
                                <input
                                    type="file"
                                    accept="image/*"
                                    className="absolute inset-0 opacity-0 cursor-pointer"
                                    onChange={(e) => {
                                        const file = e.target.files?.[0];
                                        if (file) setTechnicalEdgeImageFile({ file, preview: URL.createObjectURL(file) });
                                    }}
                                />
                            </div>

                            <div className="flex-1 space-y-4">
                                <p className="text-sm text-gray-600">
                                    Click the frame on the left to select a new image. Best format: <strong>Transparent PNG</strong> or WEBP, vertical ratio (4:5).
                                </p>
                                {technicalEdgeImageFile && (
                                    <button
                                        onClick={handleSaveImage}
                                        disabled={isSavingImage}
                                        className="px-6 py-3 bg-[var(--terracotta)] text-white rounded-xl font-bold uppercase tracking-widest shadow-lg hover:bg-[#a85638] transition-all disabled:opacity-50 text-xs w-full sm:w-auto"
                                    >
                                        {isSavingImage ? 'Uploading...' : 'Upload & Save Image'}
                                    </button>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Image Section 2 */}
                    <div className="pt-8 border-t border-gray-100 mb-8">
                        <div className="mb-6">
                            <h2 className="text-xl font-serif text-[#2A1E16]">Specifier Toolkit Image</h2>
                            <p className="text-sm text-gray-500 mt-1">The system diagram shown in the "Fast-Track Your Technical Specification" section on pillar pages.</p>
                        </div>

                        <div className="flex gap-6 items-start">
                            <div className="w-1/2 aspect-video max-w-[400px] bg-gray-100 rounded-2xl border-2 border-dashed border-gray-200 relative overflow-hidden flex items-center justify-center">
                                {specifierToolkitImageFile ? (
                                    <img src={specifierToolkitImageFile.preview} alt="Preview" className="w-full h-full object-contain bg-white" />
                                ) : specifierToolkitImage ? (
                                    <img src={specifierToolkitImage} alt="Existing" className="w-full h-full object-contain bg-white" />
                                ) : (
                                    <div className="text-center text-gray-600 p-4">
                                        <p className="text-xs uppercase font-bold">No Image Set</p>
                                    </div>
                                )}
                                <input
                                    type="file"
                                    accept="image/*"
                                    className="absolute inset-0 opacity-0 cursor-pointer"
                                    onChange={(e) => {
                                        const file = e.target.files?.[0];
                                        if (file) setSpecifierToolkitImageFile({ file, preview: URL.createObjectURL(file) });
                                    }}
                                />
                            </div>

                            <div className="flex-1 space-y-4">
                                <p className="text-sm text-gray-600">
                                    Click the frame on the left to select a new image. Best format: <strong>Transparent PNG</strong> (Detailed system diagram).
                                </p>
                                {specifierToolkitImageFile && (
                                    <button
                                        onClick={handleSaveToolkitImage}
                                        disabled={isSavingToolkit}
                                        className="px-6 py-3 bg-[var(--terracotta)] text-white rounded-xl font-bold uppercase tracking-widest shadow-lg hover:bg-[#a85638] transition-all disabled:opacity-50 text-xs w-full sm:w-auto"
                                    >
                                        {isSavingToolkit ? 'Uploading...' : 'Upload & Save Image'}
                                    </button>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Image Section 3 */}
                    <div className="pt-8 border-t border-gray-100 mb-8">
                        <div className="mb-6">
                            <h2 className="text-xl font-serif text-[#2A1E16]">Selection Guide Hero Image</h2>
                            <p className="text-sm text-gray-500 mt-1">The main image on the /guide page.</p>
                        </div>

                        <div className="flex gap-6 items-start">
                            <div className="w-1/2 aspect-video max-w-[400px] bg-gray-100 rounded-2xl border-2 border-dashed border-gray-200 relative overflow-hidden flex items-center justify-center">
                                {guideHeroImageFile ? (
                                    <img src={guideHeroImageFile.preview} alt="Preview" className="w-full h-full object-cover bg-[#1a1512]" />
                                ) : guideHeroImage ? (
                                    <img src={guideHeroImage} alt="Existing" className="w-full h-full object-cover bg-[#1a1512]" />
                                ) : (
                                    <div className="text-center text-gray-600 p-4">
                                        <p className="text-xs uppercase font-bold">No Image Set</p>
                                    </div>
                                )}
                                <input
                                    type="file"
                                    accept="image/*"
                                    className="absolute inset-0 opacity-0 cursor-pointer"
                                    onChange={(e) => {
                                        const file = e.target.files?.[0];
                                        if (file) setGuideHeroImageFile({ file, preview: URL.createObjectURL(file) });
                                    }}
                                />
                            </div>

                            <div className="flex-1 space-y-4">
                                <p className="text-sm text-gray-600">
                                    Click the frame on the left to select a new image. Best format: <strong>JPG/WEBP</strong>, large landscape.
                                </p>
                                {guideHeroImageFile && (
                                    <button
                                        onClick={handleSaveGuideHeroImage}
                                        disabled={isSavingGuideHero}
                                        className="px-6 py-3 bg-[var(--terracotta)] text-white rounded-xl font-bold uppercase tracking-widest shadow-lg hover:bg-[#a85638] transition-all disabled:opacity-50 text-xs w-full sm:w-auto"
                                    >
                                        {isSavingGuideHero ? 'Uploading...' : 'Upload & Save Image'}
                                    </button>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Image Section 4 */}
                    <div className="pt-8 border-t border-gray-100 mb-8">
                        <div className="mb-6">
                            <h2 className="text-xl font-serif text-[#2A1E16]">Architects Hero Image</h2>
                            <p className="text-sm text-gray-500 mt-1">The main image on the /architects page.</p>
                        </div>

                        <div className="flex gap-6 items-start">
                            <div className="w-1/2 aspect-video max-w-[400px] bg-gray-100 rounded-2xl border-2 border-dashed border-gray-200 relative overflow-hidden flex items-center justify-center">
                                {architectsHeroImageFile ? (
                                    <img src={architectsHeroImageFile.preview} alt="Preview" className="w-full h-full object-cover bg-[#1a1512]" />
                                ) : architectsHeroImage ? (
                                    <img src={architectsHeroImage} alt="Existing" className="w-full h-full object-cover bg-[#1a1512]" />
                                ) : (
                                    <div className="text-center text-gray-600 p-4">
                                        <p className="text-xs uppercase font-bold">No Image Set</p>
                                    </div>
                                )}
                                <input
                                    type="file"
                                    accept="image/*"
                                    className="absolute inset-0 opacity-0 cursor-pointer"
                                    onChange={(e) => {
                                        const file = e.target.files?.[0];
                                        if (file) setArchitectsHeroImageFile({ file, preview: URL.createObjectURL(file) });
                                    }}
                                />
                            </div>

                            <div className="flex-1 space-y-4">
                                <p className="text-sm text-gray-600">
                                    Click the frame on the left to select a new image. Best format: <strong>JPG/WEBP</strong>, large landscape.
                                </p>
                                {architectsHeroImageFile && (
                                    <button
                                        onClick={handleSaveArchitectsHeroImage}
                                        disabled={isSavingArchitectsHero}
                                        className="px-6 py-3 bg-[var(--terracotta)] text-white rounded-xl font-bold uppercase tracking-widest shadow-lg hover:bg-[#a85638] transition-all disabled:opacity-50 text-xs w-full sm:w-auto"
                                    >
                                        {isSavingArchitectsHero ? 'Uploading...' : 'Upload & Save Image'}
                                    </button>
                                )}
                            </div>
                        </div>
                    </div>

                    <div className="pt-8 border-t border-gray-100 flex justify-end">
                        <button
                            onClick={handleSaveFirms}
                            disabled={isSavingHome}
                            className="px-10 py-4 bg-[#2A1E16] text-white rounded-xl font-bold uppercase tracking-widest hover:bg-[#4a3525] transition-all disabled:opacity-50 flex items-center gap-3"
                        >
                            {isSavingHome ? (
                                <>
                                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                    <span>Saving Changes...</span>
                                </>
                            ) : (
                                <>
                                    <Save size={18} />
                                    <span>Save Homepage Firms</span>
                                </>
                            )}
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}
