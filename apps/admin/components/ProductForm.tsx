'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Cookies from 'js-cookie';
import { Upload, X, Plus, User, Briefcase, FileText, Star, Eye } from 'lucide-react';
import { CldUploadWidget } from 'next-cloudinary';
import Image from 'next/image';

interface ProductFormProps {
    initialData?: any;
    isEditing?: boolean;
}

export default function ProductForm({ initialData, isEditing = false }: ProductFormProps) {
    const router = useRouter();
    const [loading, setLoading] = useState(false);

    const [testimonialsList, setTestimonialsList] = useState([]);
    const [loadingTestimonials, setLoadingTestimonials] = useState(false);

    // Modal States
    const [isLinkModalOpen, setIsLinkModalOpen] = useState(false);
    const [previewTestimonial, setPreviewTestimonial] = useState<any>(null);

    const [formData, setFormData] = useState({
        name: { en: '' },
        slug: '',
        category: 'Growth Promoters',
        shortDescription: { en: '' },
        fullDescription: { en: '' },
        dosage: { en: '' },
        benefits: { en: [''] },
        targetCrops: { en: [''] },
        usageInstructions: { en: '' },
        availableSizes: [''],
        images: [] as { url: string; alt: string }[],
        brochureUrl: '',
        testimonials: [] as string[],
    });

    useEffect(() => {
        // Fetch testimonials
        const fetchTestimonials = async () => {
            setLoadingTestimonials(true);
            try {
                const baseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';
                const res = await fetch(`${baseUrl}/testimonials`);
                if (res.ok) {
                    const data = await res.json();
                    setTestimonialsList(data.testimonials || data || []);
                }
            } catch (error) {
                console.error('Failed to fetch testimonials', error);
            } finally {
                setLoadingTestimonials(false);
            }
        };

        fetchTestimonials();
    }, []);

    useEffect(() => {
        if (initialData) {
            setFormData({
                ...initialData,
                benefits: { en: initialData.benefits?.en || [''] },
                targetCrops: { en: initialData.targetCrops?.en || [''] },
                availableSizes: initialData.availableSizes || [''],
                images: initialData.images || [],
                testimonials: initialData.testimonials || [],
            });
        }
    }, [initialData]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>, field: string, lang = 'en') => {
        if (field === 'name' || field === 'shortDescription' || field === 'fullDescription' || field === 'dosage' || field === 'usageInstructions') {
            const currentValue = formData[field as keyof typeof formData];
            if (typeof currentValue === 'object' && currentValue !== null && !Array.isArray(currentValue)) {
                setFormData({
                    ...formData,
                    [field]: { ...currentValue, [lang]: e.target.value }
                });
            }
        } else {
            setFormData({ ...formData, [field]: e.target.value });
        }
    };

    const handleArrayChange = (index: number, value: string, field: 'benefits' | 'availableSizes' | 'targetCrops') => {
        if (field === 'benefits') {
            const newBenefits = [...formData.benefits.en];
            newBenefits[index] = value;
            setFormData({ ...formData, benefits: { en: newBenefits } });
        } else if (field === 'targetCrops') {
            const newCrops = [...formData.targetCrops.en];
            newCrops[index] = value;
            setFormData({ ...formData, targetCrops: { en: newCrops } });
        } else {
            const newSizes = [...formData.availableSizes];
            newSizes[index] = value;
            setFormData({ ...formData, availableSizes: newSizes });
        }
    };

    const addArrayItem = (field: 'benefits' | 'availableSizes' | 'targetCrops') => {
        if (field === 'benefits') {
            setFormData({ ...formData, benefits: { en: [...formData.benefits.en, ''] } });
        } else if (field === 'targetCrops') {
            setFormData({ ...formData, targetCrops: { en: [...formData.targetCrops.en, ''] } });
        } else {
            setFormData({ ...formData, availableSizes: [...formData.availableSizes, ''] });
        }
    };

    const removeArrayItem = (index: number, field: 'benefits' | 'availableSizes' | 'targetCrops') => {
        if (field === 'benefits') {
            const newBenefits = formData.benefits.en.filter((_, i) => i !== index);
            setFormData({ ...formData, benefits: { en: newBenefits } });
        } else if (field === 'targetCrops') {
            const newCrops = formData.targetCrops.en.filter((_, i) => i !== index);
            setFormData({ ...formData, targetCrops: { en: newCrops } });
        } else {
            const newSizes = formData.availableSizes.filter((_, i) => i !== index);
            setFormData({ ...formData, availableSizes: newSizes });
        }
    };

    const toggleTestimonialLink = (id: string) => {
        if (formData.testimonials.includes(id)) {
            setFormData({ ...formData, testimonials: formData.testimonials.filter(tId => tId !== id) });
        } else {
            setFormData({ ...formData, testimonials: [...formData.testimonials, id] });
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            const token = Cookies.get('token');
            const url = isEditing
                ? `${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1'}/admin/products/${initialData._id}`
                : `${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1'}/admin/products`;

            const method = isEditing ? 'PUT' : 'POST';

            const res = await fetch(url, {
                method,
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify(formData),
            });

            if (res.ok) {
                router.push('/products');
                router.refresh();
            } else {
                const err = await res.json();
                alert(`Error: ${err.message}`);
            }
        } catch (error) {
            console.error('Submit error', error);
            alert('Something went wrong');
        } finally {
            setLoading(false);
        }
    };

    const renderContent = (content: any) => {
        if (typeof content === 'string') return content;
        return content?.en || 'No content available';
    };

    return (
        <>
            <form onSubmit={handleSubmit} className="space-y-6 md:space-y-8 max-w-4xl mx-auto bg-white p-4 md:p-8 rounded-lg shadow-sm relative">
                {isEditing && initialData?.updatedAt && (
                    <div className="absolute top-4 right-4 md:top-8 md:right-8">
                        <span className="text-xs font-medium text-gray-500 bg-gray-50 px-3 py-1.5 rounded-full border border-gray-100">
                            Last Updated: {new Date(initialData.updatedAt).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata', dateStyle: 'medium', timeStyle: 'short' })}
                        </span>
                    </div>
                )}
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 pt-6 md:pt-0">
                    {/* Basic Info */}
                    <div className="space-y-6">
                        <h3 className="text-lg font-medium text-gray-900 border-b pb-2">Basic Information</h3>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Product Name (English)</label>
                            <input type="text" required value={formData.name.en} onChange={(e) => handleChange(e, 'name')} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring-green-500 border p-2" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Slug (URL)</label>
                            <input type="text" required value={formData.slug} onChange={(e) => handleChange(e, 'slug')} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring-green-500 border p-2" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Category</label>
                            <select value={formData.category} onChange={(e) => handleChange(e, 'category')} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring-green-500 border p-2">
                                <option value="Growth Promoters">Growth Promoters</option>
                                <option value="Bio-Pesticides">Bio-Pesticides</option>
                                <option value="Bio-Fertilizers">Bio-Fertilizers</option>
                                <option value="Fungicides">Fungicides</option>
                                <option value="Micronutrients">Micronutrients</option>
                            </select>
                        </div>
                    </div>

                    {/* Details */}
                    <div className="space-y-6">
                        <h3 className="text-lg font-medium text-gray-900 border-b pb-2">Product Details</h3>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Short Description</label>
                            <textarea rows={3} value={formData.shortDescription.en} onChange={(e) => handleChange(e, 'shortDescription')} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring-green-500 border p-2" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Dosage</label>
                            <input type="text" value={formData.dosage.en} onChange={(e) => handleChange(e, 'dosage')} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring-green-500 border p-2" />
                        </div>
                    </div>
                </div>

                {/* Full Description */}
                <div>
                    <label className="block text-sm font-medium text-gray-700">Full Description (HTML supported)</label>
                    <textarea rows={6} value={formData.fullDescription.en} onChange={(e) => handleChange(e, 'fullDescription')} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring-green-500 border p-2 font-mono text-sm" />
                </div>

                {/* Dynamic Arrays */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                    {/* Benefits */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Key Benefits</label>
                        {formData.benefits.en.map((benefit, index) => (
                            <div key={index} className="flex gap-2 mb-2">
                                <input type="text" value={benefit} onChange={(e) => handleArrayChange(index, e.target.value, 'benefits')} className="flex-1 rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring-green-500 border p-2" />
                                <button type="button" onClick={() => removeArrayItem(index, 'benefits')} className="text-red-500 hover:text-red-700"><X size={20} /></button>
                            </div>
                        ))}
                        <button type="button" onClick={() => addArrayItem('benefits')} className="text-sm text-green-600 font-medium flex items-center mt-2"><Plus size={16} className="mr-1" /> Add Benefit</button>
                    </div>

                    {/* Target Crops */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Used For (Crops)</label>
                        {formData.targetCrops.en.map((crop, index) => (
                            <div key={index} className="flex gap-2 mb-2">
                                <input type="text" value={crop} onChange={(e) => handleArrayChange(index, e.target.value, 'targetCrops')} className="flex-1 rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring-green-500 border p-2" placeholder="e.g. Paddy, Cotton" />
                                <button type="button" onClick={() => removeArrayItem(index, 'targetCrops')} className="text-red-500 hover:text-red-700"><X size={20} /></button>
                            </div>
                        ))}
                        <button type="button" onClick={() => addArrayItem('targetCrops')} className="text-sm text-green-600 font-medium flex items-center mt-2"><Plus size={16} className="mr-1" /> Add Crop</button>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                    {/* Sizes */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Available Sizes</label>
                        {formData.availableSizes.map((size, index) => (
                            <div key={index} className="flex gap-2 mb-2">
                                <input type="text" value={size} onChange={(e) => handleArrayChange(index, e.target.value, 'availableSizes')} className="flex-1 rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring-green-500 border p-2" />
                                <button type="button" onClick={() => removeArrayItem(index, 'availableSizes')} className="text-red-500 hover:text-red-700"><X size={20} /></button>
                            </div>
                        ))}
                        <button type="button" onClick={() => addArrayItem('availableSizes')} className="text-sm text-green-600 font-medium flex items-center mt-2"><Plus size={16} className="mr-1" /> Add Size</button>
                    </div>

                    {/* Testimonials Linking (Button trigger) */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Testimonials</label>
                        <div className="border border-gray-200 rounded-lg p-4 bg-gray-50 flex items-center justify-between">
                            <div>
                                <span className="text-3xl font-bold text-green-600 block">{formData.testimonials.length}</span>
                                <span className="text-xs text-gray-500 uppercase tracking-wide font-semibold">Linked</span>
                            </div>
                            <button
                                type="button"
                                onClick={() => setIsLinkModalOpen(true)}
                                className="bg-green-600 hover:bg-green-700 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors flex items-center shadow-sm"
                            >
                                <Plus size={16} className="mr-2" />
                                Manage Links
                            </button>
                        </div>
                        <p className="text-xs text-gray-500 mt-2">Click to open the testimonial selector.</p>
                    </div>
                </div>

                {/* Images */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Images</label>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                        {formData.images.map((img, idx) => (
                            <div key={idx} className="relative group aspect-square bg-gray-100 rounded-lg overflow-hidden">
                                <img src={img.url} alt={img.alt} className="w-full h-full object-cover" />
                                <button type="button" onClick={() => { const newImages = formData.images.filter((_, i) => i !== idx); setFormData({ ...formData, images: newImages }); }} className="absolute top-2 right-2 bg-red-500 text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"><X size={14} /></button>
                            </div>
                        ))}
                        <CldUploadWidget 
                            uploadPreset={process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET || 'ml_default'} 
                            onSuccess={(result: any) => { 
                                setFormData(prev => ({ ...prev, images: [...prev.images, { url: result.info.secure_url, alt: prev.name.en }] })); 
                            }}
                        >
                            {({ open }) => (
                                <button 
                                    type="button" 
                                    onClick={() => open()} 
                                    className="flex flex-col items-center justify-center border-2 border-dashed border-gray-300 rounded-lg aspect-square hover:border-green-500 hover:text-green-500 transition-colors w-full h-full"
                                >
                                    <Upload size={24} /> <span className="text-xs mt-2">Upload Image</span>
                                </button>
                            )}
                        </CldUploadWidget>
                    </div>
                </div>

                {/* Sticky Action Bar for Mobile / Normal on Desktop */}
                <div className="sticky bottom-0 -mx-4 -mb-4 p-4 mt-6 bg-white border-t border-gray-200 flex justify-end gap-3 z-20 shadow-[0_-10px_15px_-3px_rgba(0,0,0,0.05)] md:static md:mx-0 md:mb-0 md:p-0 md:mt-0 md:shadow-none md:pt-6">
                    <button type="button" onClick={() => router.back()} className="flex-1 md:flex-none px-4 py-3 md:py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-xl md:rounded-md hover:bg-gray-50">Cancel</button>
                    <button type="submit" disabled={loading} className="flex-1 md:flex-none px-4 py-3 md:py-2 text-sm font-medium text-white bg-green-600 border border-transparent rounded-xl md:rounded-md hover:bg-green-700 disabled:opacity-50">{loading ? 'Saving...' : (isEditing ? 'Update Product' : 'Create Product')}</button>
                </div>
            </form>

            {/* Testimonial Linking Modal */}
            {isLinkModalOpen && (
                <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60] flex items-center justify-center p-4">
                    <div className="bg-white rounded-2xl w-full max-w-5xl h-[85vh] flex flex-col shadow-2xl overflow-hidden">
                        <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
                            <div>
                                <h2 className="text-xl font-bold text-gray-900">Link Testimonials</h2>
                                <p className="text-sm text-gray-500 mt-1">Select testimonials to display on this product page.</p>
                            </div>
                            <button onClick={() => setIsLinkModalOpen(false)} className="p-2 hover:bg-gray-200 rounded-full transition-colors text-gray-500">
                                <X size={24} />
                            </button>
                        </div>

                        <div className="flex-1 overflow-y-auto p-6 bg-gray-50/30">
                            {loadingTestimonials ? (
                                <div className="flex items-center justify-center h-full">
                                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
                                </div>
                            ) : testimonialsList.length === 0 ? (
                                <div className="text-center py-20">
                                    <p className="text-gray-500 text-lg">No testimonials found.</p>
                                </div>
                            ) : (
                                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                                    {testimonialsList.map((t: any) => {
                                        const isLinked = formData.testimonials.includes(t._id);
                                        return (
                                            <div key={t._id} className={`bg-white rounded-xl border transition-all duration-200 flex flex-col overflow-hidden ${isLinked ? 'border-green-500 ring-1 ring-green-500 shadow-md' : 'border-gray-200 hover:border-gray-300 shadow-sm'}`}>
                                                <div className="p-4 flex-1">
                                                    <div className="flex justify-between items-start mb-3">
                                                        <div className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${t.role === 'farmer' ? 'bg-green-100 text-green-700' :
                                                                t.role === 'dealer' ? 'bg-blue-100 text-blue-700' : 'bg-purple-100 text-purple-700'
                                                            }`}>
                                                            {t.role}
                                                        </div>
                                                        <div className="flex gap-1">
                                                            {[...Array(t.rating || 5)].map((_, i) => (
                                                                <Star key={i} size={10} className="text-yellow-400 fill-yellow-400" />
                                                            ))}
                                                        </div>
                                                    </div>

                                                    <div className="flex gap-3 mb-3">
                                                        <div className="relative w-12 h-12 rounded-lg bg-gray-100 overflow-hidden flex-shrink-0">
                                                            {t.mediaUrl ? (
                                                                t.mediaType === 'video' ? (
                                                                    <video src={t.mediaUrl} className="w-full h-full object-cover" />
                                                                ) : (
                                                                    <Image src={t.mediaUrl} alt={t.name} fill className="object-cover" />
                                                                )
                                                            ) : (
                                                                <div className="w-full h-full flex items-center justify-center text-gray-400"><User size={20} /></div>
                                                            )}
                                                        </div>
                                                        <div className="min-w-0">
                                                            <h4 className="font-bold text-gray-900 truncate text-sm">{t.name || t.farmerName?.en}</h4>
                                                            <p className="text-xs text-gray-500 truncate">{t.location?.en || t.location}</p>
                                                        </div>
                                                    </div>

                                                    <p className="text-xs text-gray-600 line-clamp-2 h-8 leading-relaxed mb-1">
                                                        {renderContent(t.content)}
                                                    </p>
                                                </div>

                                                <div className="flex border-t border-gray-100 divide-x divide-gray-100 bg-gray-50/50">
                                                    <button
                                                        type="button"
                                                        onClick={() => setPreviewTestimonial(t)}
                                                        className="flex-1 py-2.5 text-xs font-medium text-gray-600 hover:bg-gray-100 hover:text-gray-900 transition-colors flex items-center justify-center gap-1.5"
                                                    >
                                                        <Eye size={14} /> Preview
                                                    </button>
                                                    <button
                                                        type="button"
                                                        onClick={() => toggleTestimonialLink(t._id)}
                                                        className={`flex-1 py-2.5 text-xs font-medium transition-colors flex items-center justify-center gap-1.5 ${isLinked
                                                                ? 'bg-green-50 text-green-700 hover:bg-red-50 hover:text-red-600'
                                                                : 'text-gray-600 hover:bg-green-50 hover:text-green-700'
                                                            }`}
                                                    >
                                                        {isLinked ? (
                                                            <>
                                                                <span className="group-hover:hidden flex items-center gap-1"><Plus size={14} className="rotate-45" /> Linked</span>
                                                                <span className="hidden group-hover:flex items-center gap-1"><X size={14} /> Unlink</span>
                                                            </>
                                                        ) : (
                                                            <><Plus size={14} /> Link</>
                                                        )}
                                                    </button>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            )}
                        </div>

                        <div className="p-4 border-t border-gray-100 bg-white flex justify-end">
                            <button
                                onClick={() => setIsLinkModalOpen(false)}
                                className="px-6 py-2.5 bg-gray-900 text-white text-sm font-medium rounded-lg hover:bg-gray-800 transition-colors shadow-lg shadow-gray-200"
                            >
                                Done
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Preview Modal */}
            {previewTestimonial && (
                <div className="fixed inset-0 bg-black/80 z-[70] flex items-center justify-center p-4 backdrop-blur-sm" onClick={() => setPreviewTestimonial(null)}>
                    <div className="bg-white rounded-2xl max-w-2xl w-full overflow-hidden shadow-2xl relative" onClick={e => e.stopPropagation()}>
                        <button
                            onClick={() => setPreviewTestimonial(null)}
                            className="absolute top-4 right-4 z-10 w-8 h-8 flex items-center justify-center bg-black/50 text-white rounded-full hover:bg-black/70 backdrop-blur-md transition-colors"
                        >
                            <X size={16} />
                        </button>

                        <div className="relative aspect-video bg-black flex items-center justify-center">
                            {previewTestimonial.mediaUrl ? (
                                previewTestimonial.mediaType === 'video' ? (
                                    <video src={previewTestimonial.mediaUrl} controls className="w-full h-full object-contain" />
                                ) : (
                                    <div className="relative w-full h-full">
                                        <Image src={previewTestimonial.mediaUrl} alt="Preview" fill className="object-contain" />
                                    </div>
                                )
                            ) : (
                                <div className="text-gray-500 flex flex-col items-center">
                                    <User size={48} className="mb-2 opacity-50" />
                                    <span>No Media Available</span>
                                </div>
                            )}
                        </div>

                        <div className="p-8">
                            <div className="flex justify-between items-start mb-6">
                                <div>
                                    <h3 className="text-2xl font-bold text-gray-900 mb-1">{previewTestimonial.name || previewTestimonial.farmerName?.en}</h3>
                                    <p className="text-gray-500 flex items-center gap-2">
                                        <span className={`inline-block px-2 py-0.5 rounded textxs font-bold uppercase tracking-wider ${previewTestimonial.role === 'farmer' ? 'bg-green-100 text-green-700' :
                                                previewTestimonial.role === 'dealer' ? 'bg-blue-100 text-blue-700' : 'bg-purple-100 text-purple-700'
                                            }`}>{previewTestimonial.role}</span>
                                        <span>•</span>
                                        {previewTestimonial.location?.en || previewTestimonial.location}
                                    </p>
                                </div>
                                <div className="flex gap-1">
                                    {[...Array(previewTestimonial.rating || 5)].map((_, i) => (
                                        <Star key={i} size={16} className="text-yellow-400 fill-yellow-400" />
                                    ))}
                                </div>
                            </div>

                            <div className="prose prose-sm text-gray-600">
                                <p className="text-lg leading-relaxed">"{renderContent(previewTestimonial.content)}"</p>
                            </div>

                            <div className="mt-8 pt-6 border-t border-gray-100 flex justify-end gap-3">
                                <button
                                    onClick={() => setPreviewTestimonial(null)}
                                    className="px-4 py-2 border border-gray-300 rounded-lg text-gray-600 hover:bg-gray-50 font-medium text-sm"
                                >
                                    Close Preview
                                </button>
                                <button
                                    onClick={() => {
                                        toggleTestimonialLink(previewTestimonial._id);
                                        setPreviewTestimonial(null);
                                    }}
                                    className={`px-4 py-2 rounded-lg text-white font-medium text-sm shadow-sm transition-colors ${formData.testimonials.includes(previewTestimonial._id)
                                            ? 'bg-red-500 hover:bg-red-600'
                                            : 'bg-green-600 hover:bg-green-700'
                                        }`}
                                >
                                    {formData.testimonials.includes(previewTestimonial._id) ? 'Remove Link' : 'Link to Product'}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}
