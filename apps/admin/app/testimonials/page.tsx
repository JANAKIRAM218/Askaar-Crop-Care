'use client';

import { useState, useEffect } from 'react';
import axios from 'axios';
import { Plus, Trash2, Edit2, Upload, Star, User, Briefcase, FileText, X, Filter } from 'lucide-react';
import { CldUploadButton } from 'next-cloudinary';
import Cookies from 'js-cookie';
import Image from 'next/image';
import { handleApiError } from '../../utils/auth';

interface Testimonial {
    _id: string;
    name: string;
    role: 'farmer' | 'dealer' | 'employee';
    location: string;
    content: { en: string;[key: string]: any } | string;
    mediaUrl: string;
    mediaType: 'image' | 'video';
    rating: number;
    isFeatured: boolean;
    createdAt?: string;
    updatedAt?: string;
}

export default function TestimonialsPage() {
    const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState<'all' | 'farmer' | 'dealer' | 'employee'>('all');
    const [sortDirection, setSortDirection] = useState<'desc' | 'asc'>('desc');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [showMobileFilters, setShowMobileFilters] = useState(false);
    const [editingId, setEditingId] = useState<string | null>(null);
    const [formData, setFormData] = useState({
        name: '',
        role: 'farmer' as 'farmer' | 'dealer' | 'employee',
        location: '',
        content: '',
        mediaUrl: '',
        mediaType: 'image' as 'image' | 'video',
        rating: 5,
        isFeatured: false,
    });

    const token = Cookies.get('token');
    const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';

    useEffect(() => {
        if (token) fetchTestimonials();
    }, [filter, sortDirection, token]);

    const fetchTestimonials = async () => {
        setLoading(true);
        try {
            const params = new URLSearchParams();
            if (filter !== 'all') params.append('role', filter);
            params.append('sortDirection', sortDirection);

            const res = await axios.get(`${API_URL}/testimonials?${params.toString()}`);
            setTestimonials(res.data);
        } catch (error: any) {
            if (!handleApiError(error)) {
                console.error('Error fetching testimonials:', error);
            }
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            // Wrap content in object for backend
            const payload = {
                ...formData,
                content: { en: formData.content }
            };

            if (editingId) {
                await axios.put(
                    `${API_URL}/testimonials/${editingId}`,
                    payload,
                    { headers: { Authorization: `Bearer ${token}` } }
                );
            } else {
                await axios.post(
                    `${API_URL}/testimonials`,
                    payload,
                    { headers: { Authorization: `Bearer ${token}` } }
                );
            }
            setIsModalOpen(false);
            resetForm();
            fetchTestimonials();
        } catch (error: any) {
            if (!handleApiError(error)) {
                console.error('Error saving testimonial:', error);
                alert('Failed to save testimonial');
            }
        }
    };

    const handleDelete = async (id: string) => {
        if (!confirm('Are you sure you want to delete this testimonial?')) return;
        try {
            await axios.delete(`${API_URL}/testimonials/${id}`, {
                headers: { Authorization: `Bearer ${token}` },
            });
            fetchTestimonials();
            setIsModalOpen(false);
            resetForm();
        } catch (error: any) {
            if (!handleApiError(error)) {
                console.error('Error deleting testimonial:', error);
                alert('Failed to delete testimonial');
            }
        }
    };

    const handleEdit = (testimonial: Testimonial) => {
        // Extract string from content object
        const contentStr = typeof testimonial.content === 'string'
            ? testimonial.content
            : testimonial.content?.en || '';

        setFormData({
            name: testimonial.name,
            role: testimonial.role,
            location: testimonial.location || '',
            content: contentStr,
            mediaUrl: testimonial.mediaUrl || '',
            mediaType: testimonial.mediaType || 'image',
            rating: testimonial.rating || 5,
            isFeatured: testimonial.isFeatured,
        });
        setEditingId(testimonial._id);
        setIsModalOpen(true);
    };

    const resetForm = () => {
        setFormData({
            name: '',
            role: 'farmer',
            location: '',
            content: '',
            mediaUrl: '',
            mediaType: 'image',
            rating: 5,
            isFeatured: false,
        });
        setEditingId(null);
    };

    const handleUploadSuccess = (result: any) => {
        setFormData({
            ...formData,
            mediaUrl: result.info.secure_url,
            mediaType: result.info.resource_type === 'video' ? 'video' : 'image',
        });
    };

    const renderContent = (content: any) => {
        if (typeof content === 'string') return content;
        return content?.en || 'No content available';
    };

    return (
        <div className="px-2 py-4 md:p-6">
            {/* Mobile Filter Modal */}
            {showMobileFilters && (
                <div className="md:hidden fixed inset-0 z-[60] bg-black/50 flex items-end">
                    <div className="bg-white w-full rounded-t-2xl shadow-2xl pb-8 flex flex-col animate-in slide-in-from-bottom-full duration-200">
                        <div className="p-4 border-b border-gray-100 flex justify-between items-center bg-gray-50/50 rounded-t-2xl">
                            <div>
                                <h3 className="font-bold text-gray-900 flex items-center"><Filter size={16} className="mr-2"/> Filters</h3>
                            </div>
                            <button onClick={() => setShowMobileFilters(false)} className="p-2 bg-gray-200 rounded-full text-gray-700 hover:bg-gray-300">
                                <X size={16} />
                            </button>
                        </div>
                        <div className="p-4 flex flex-col gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1.5">Type</label>
                                <select
                                    value={filter}
                                    onChange={(e) => setFilter(e.target.value as any)}
                                    className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 px-4 focus:outline-none focus:ring-2 focus:ring-green-500 text-sm text-gray-700"
                                >
                                    <option value="all">All Types</option>
                                    <option value="farmer">Success Stories (Farmers)</option>
                                    <option value="dealer">Dealer Reviews</option>
                                    <option value="employee">Field Reports</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1.5">Sort</label>
                                <select
                                    value={sortDirection}
                                    onChange={(e) => setSortDirection(e.target.value as 'desc' | 'asc')}
                                    className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 px-4 focus:outline-none focus:ring-2 focus:ring-green-500 text-sm text-gray-700"
                                >
                                    <option value="desc">Newest First</option>
                                    <option value="asc">Oldest First</option>
                                </select>
                            </div>
                            <button
                                onClick={() => setShowMobileFilters(false)}
                                className="w-full mt-4 bg-green-600 text-white font-medium py-3 rounded-xl hover:bg-green-700 transition-colors"
                            >
                                Apply Filters
                            </button>
                        </div>
                    </div>
                </div>
            )}

            <div className="flex flex-row justify-between items-center mb-6 gap-2 md:gap-4">
                <div>
                    <h1 className="text-2xl md:text-3xl font-bold text-slate-800">Testimonials</h1>
                    <p className="mt-1 text-xs md:text-sm text-gray-500 hidden md:block">Manage reviews and field reports</p>
                </div>
                
                {/* Desktop Actions */}
                <div className="hidden md:flex gap-2">
                    <select
                        value={filter}
                        onChange={(e) => setFilter(e.target.value as any)}
                        className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 outline-none text-sm"
                    >
                        <option value="all">All Types</option>
                        <option value="farmer">Success Stories (Farmers)</option>
                        <option value="dealer">Dealer Reviews</option>
                        <option value="employee">Field Reports</option>
                    </select>
                    <select
                        value={sortDirection}
                        onChange={(e) => setSortDirection(e.target.value as 'desc' | 'asc')}
                        className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 outline-none text-sm"
                    >
                        <option value="desc">Newest First</option>
                        <option value="asc">Oldest First</option>
                    </select>
                    <button
                        onClick={() => { resetForm(); setIsModalOpen(true); }}
                        className="bg-green-600 text-white px-4 py-2 rounded-lg flex items-center hover:bg-green-700 transition-colors shadow-sm text-sm"
                    >
                        <Plus className="h-5 w-5 mr-2" />
                        Add New
                    </button>
                </div>

                {/* Mobile Actions */}
                <div className="md:hidden flex items-center gap-2">
                    <button
                        onClick={() => setShowMobileFilters(true)}
                        className="p-2.5 bg-white border border-gray-200 text-gray-700 rounded-lg shadow-sm"
                    >
                        <Filter size={20} />
                    </button>
                    <button
                        onClick={() => { resetForm(); setIsModalOpen(true); }}
                        className="bg-green-600 text-white p-2.5 rounded-lg shadow-sm"
                    >
                        <Plus size={20} />
                    </button>
                </div>
            </div>

            {loading ? (
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-6">
                    {[1, 2, 3, 4, 5, 6].map(i => (
                        <div key={i} className="bg-white p-3 sm:p-6 rounded-xl shadow-sm border border-slate-200 flex flex-col animate-pulse">
                            <div className="h-8 w-8 bg-gray-200 rounded-lg mb-3"></div>
                            <div className="mb-3 relative h-24 sm:h-40 w-full rounded-lg bg-gray-200"></div>
                            <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                            <div className="h-3 bg-gray-200 rounded w-1/2 mb-4"></div>
                            <div className="mt-auto pt-2">
                                <div className="h-8 sm:h-10 w-full bg-gray-200 rounded-lg"></div>
                            </div>
                        </div>
                    ))}
                </div>
            ) : testimonials.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-12 text-slate-500 bg-white rounded-xl border border-slate-200">
                    <Star className="h-12 w-12 text-slate-300 mb-3" />
                    <p>No testimonials found.</p>
                </div>
            ) : (
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-6">
                    {testimonials.map((item) => (
                        <div key={item._id} className="bg-white p-3 sm:p-6 rounded-xl shadow-sm border border-slate-200 flex flex-col">
                            <div className="flex items-start justify-between mb-3">
                                <div className={`p-2 rounded-lg ${item.role === 'farmer' ? 'bg-green-100 text-green-700' :
                                    item.role === 'dealer' ? 'bg-blue-100 text-blue-700' :
                                        'bg-purple-100 text-purple-700'
                                    }`}>
                                    {item.role === 'farmer' ? <User size={18} /> :
                                        item.role === 'dealer' ? <Briefcase size={18} /> :
                                            <FileText size={18} />}
                                </div>
                            </div>

                            {item.mediaUrl && (
                                <div className="mb-3 relative h-24 sm:h-40 w-full rounded-lg overflow-hidden bg-slate-100">
                                    {item.mediaType === 'video' ? (
                                        <video src={item.mediaUrl} controls className="w-full h-full object-cover" />
                                    ) : (
                                        <Image src={item.mediaUrl} alt={item.name} fill className="object-cover" />
                                    )}
                                </div>
                            )}

                            <h3 className="font-bold text-sm sm:text-lg text-slate-800 line-clamp-1">{item.name}</h3>
                            <div className="flex flex-col gap-1 mb-3 mt-1">
                                <p className="text-[10px] sm:text-xs text-slate-500 uppercase tracking-wide truncate">{item.role} • {item.location}</p>
                                {item.createdAt && (
                                    <p className="text-[9px] sm:text-[10px] text-slate-400 font-mono truncate">
                                        {new Date(item.createdAt).toLocaleDateString('en-IN', { timeZone: 'Asia/Kolkata', dateStyle: 'medium' })}
                                    </p>
                                )}
                            </div>

                            <button
                                onClick={() => handleEdit(item)}
                                className="mt-auto w-full bg-green-600 text-white py-2 rounded-lg text-xs sm:text-sm font-medium hover:bg-green-700 transition-colors shadow-sm"
                            >
                                Manage Testimonial
                            </button>
                        </div>
                    ))}
                </div>
            )}

            {isModalOpen && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-xl max-w-lg w-full p-6 max-h-[90vh] overflow-y-auto">
                        <h2 className="text-xl font-bold mb-4">{editingId ? 'Edit' : 'Add'} Testimonial/Report</h2>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1">Type</label>
                                    <select
                                        value={formData.role}
                                        onChange={(e) => setFormData({ ...formData, role: e.target.value as any })}
                                        className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
                                    >
                                        <option value="farmer">Success Story (Farmer)</option>
                                        <option value="dealer">Dealer Review</option>
                                        <option value="employee">Field Report</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1">Name</label>
                                    <input
                                        type="text"
                                        required
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Location</label>
                                <input
                                    type="text"
                                    value={formData.location}
                                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                                    className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Content</label>
                                <textarea
                                    required
                                    value={formData.content}
                                    onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                                    className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
                                    rows={4}
                                />
                            </div>

                            {formData.role !== 'employee' && (
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1">Rating (1-5)</label>
                                    <input
                                        type="number"
                                        min="1"
                                        max="5"
                                        value={formData.rating}
                                        onChange={(e) => setFormData({ ...formData, rating: parseInt(e.target.value) })}
                                        className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
                                    />
                                </div>
                            )}

                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Media (Image/Video)</label>
                                {formData.mediaUrl ? (
                                    <div className="relative h-32 w-full bg-slate-100 rounded-lg overflow-hidden mb-2">
                                        {formData.mediaType === 'video' ? (
                                            <video src={formData.mediaUrl} className="w-full h-full object-cover" />
                                        ) : (
                                            <Image src={formData.mediaUrl} alt="Preview" fill className="object-cover" />
                                        )}
                                        <button
                                            type="button"
                                            onClick={() => setFormData({ ...formData, mediaUrl: '' })}
                                            className="absolute top-2 right-2 bg-red-500 text-white p-1 rounded-full hover:bg-red-600"
                                        >
                                            <X size={16} />
                                        </button>
                                    </div>
                                ) : (
                                    <CldUploadButton
                                        uploadPreset={process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET || 'askaar_uploads'}
                                        onSuccess={handleUploadSuccess}
                                        className="w-full border-2 border-dashed border-slate-300 rounded-lg p-6 flex flex-col items-center justify-center text-slate-500 hover:border-green-500 hover:text-green-500 transition-colors"
                                    >
                                        <Upload size={24} className="mb-2" />
                                        <span>Click to Upload Media</span>
                                    </CldUploadButton>
                                )}
                            </div>

                            <div className="flex flex-wrap sm:flex-nowrap gap-3 mt-6">
                                {editingId && (
                                    <button
                                        type="button"
                                        onClick={() => handleDelete(editingId)}
                                        className="w-full sm:w-auto px-4 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors order-3 sm:order-1"
                                    >
                                        Delete
                                    </button>
                                )}
                                <button
                                    type="button"
                                    onClick={() => { setIsModalOpen(false); resetForm(); }}
                                    className="flex-1 px-4 py-2 border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors order-2 sm:order-2"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors order-1 sm:order-3"
                                >
                                    {editingId ? 'Update' : 'Create'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
