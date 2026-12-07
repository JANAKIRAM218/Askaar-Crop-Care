'use client';

import { useState, useEffect } from 'react';
import axios from 'axios';
import { Plus, Trash2, FileText, Link as LinkIcon, Upload } from 'lucide-react';
import { CldUploadButton } from 'next-cloudinary';
import Cookies from 'js-cookie';
import { handleApiError } from '../../utils/auth';

interface Brochure {
    _id: string;
    title: string;
    description: string;
    fileUrl: string;
    type: 'drive' | 'upload';
    updatedAt?: string;
}

export default function BrochuresPage() {
    const [brochures, setBrochures] = useState<Brochure[]>([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingId, setEditingId] = useState<string | null>(null);
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        fileUrl: '',
        type: 'upload' as 'drive' | 'upload',
    });

    const token = Cookies.get('token');
    const API_URL = 'http://localhost:4000/api/v1';

    useEffect(() => {
        fetchBrochures();
    }, []);

    const fetchBrochures = async () => {
        try {
            const res = await fetch(`${API_URL}/brochures`);
            if (res.ok) {
                const data = await res.json();
                setBrochures(data);
            } else if (handleApiError(res)) {
                return;
            }
        } catch (error) {
            console.error('Error fetching brochures:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const url = editingId ? `${API_URL}/brochures/${editingId}` : `${API_URL}/brochures`;
            const method = editingId ? 'PUT' : 'POST';
            
            const res = await fetch(url, {
                method,
                headers: { 
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(formData)
            });

            if (res.ok) {
                setIsModalOpen(false);
                setEditingId(null);
                setFormData({ title: '', description: '', fileUrl: '', type: 'upload' });
                fetchBrochures();
            } else if (handleApiError(res)) {
                return;
            } else {
                throw new Error('Failed to save brochure');
            }
        } catch (error) {
            console.error('Error saving brochure:', error);
            alert('Failed to save brochure');
        }
    };

    const handleEdit = (brochure: Brochure) => {
        setFormData({
            title: brochure.title,
            description: brochure.description || '',
            fileUrl: brochure.fileUrl,
            type: brochure.type || 'upload',
        });
        setEditingId(brochure._id);
        setIsModalOpen(true);
    };

    const handleDelete = async (id: string) => {
        if (!confirm('Are you sure you want to delete this brochure?')) return;
        try {
            const res = await fetch(`${API_URL}/brochures/${id}`, {
                method: 'DELETE',
                headers: { Authorization: `Bearer ${token}` },
            });
            if (res.ok) {
                fetchBrochures();
            } else if (handleApiError(res)) {
                return;
            }
        } catch (error) {
            console.error('Error deleting brochure:', error);
            alert('Failed to delete brochure');
        }
    };

    const handleUploadSuccess = (result: any) => {
        setFormData({ ...formData, fileUrl: result.info.secure_url });
    };

    return (
        <div className="p-6">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold text-slate-800">Brochures</h1>
                <button
                    onClick={() => {
                        setEditingId(null);
                        setFormData({ title: '', description: '', fileUrl: '', type: 'upload' });
                        setIsModalOpen(true);
                    }}
                    className="bg-green-600 text-white px-4 py-2 rounded-lg flex items-center hover:bg-green-700 transition-colors"
                >
                    <Plus className="h-5 w-5 mr-2" />
                    Add Brochure
                </button>
            </div>

            {loading ? (
                <div>Loading...</div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {brochures.map((brochure) => (
                        <div key={brochure._id} className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                            <div className="flex items-start justify-between mb-4">
                                <div className="p-3 bg-green-50 rounded-lg text-green-600">
                                    <FileText size={24} />
                                </div>
                                <div className="flex gap-2">
                                    <button
                                        onClick={() => handleEdit(brochure)}
                                        className="text-slate-400 hover:text-blue-500 hover:bg-blue-50 p-2 rounded-lg transition-colors"
                                    >
                                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"></path></svg>
                                    </button>
                                    <button
                                        onClick={() => handleDelete(brochure._id)}
                                        className="text-red-500 hover:bg-red-50 p-2 rounded-lg transition-colors"
                                    >
                                        <Trash2 size={20} />
                                    </button>
                                </div>
                            </div>
                            <h3 className="font-bold text-lg text-slate-800 mb-2">{brochure.title}</h3>
                            {brochure.updatedAt && (
                                <p className="text-[10px] text-slate-400 font-mono mb-2">
                                    Updated: {new Date(brochure.updatedAt).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata', dateStyle: 'medium', timeStyle: 'short' })}
                                </p>
                            )}
                            <p className="text-slate-600 text-sm mb-4 line-clamp-2">{brochure.description}</p>
                            <div className="flex items-center justify-between mt-auto">
                                <span className={`text-xs px-2 py-1 rounded-full ${brochure.type === 'drive' ? 'bg-blue-100 text-blue-700' : 'bg-purple-100 text-purple-700'}`}>
                                    {brochure.type === 'drive' ? 'Google Drive' : 'Uploaded'}
                                </span>
                                <a
                                    href={brochure.fileUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-green-600 text-sm font-medium hover:underline"
                                >
                                    View File
                                </a>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {isModalOpen && (
                <div className="fixed inset-0 bg-black/50 flex items-end sm:items-center justify-center z-50 sm:p-4">
                    <div className="bg-white rounded-t-2xl sm:rounded-xl max-w-md w-full p-6 pb-8 sm:pb-6 shadow-xl animate-in slide-in-from-bottom-8 sm:slide-in-from-bottom-0 duration-200">
                        <h2 className="text-xl font-bold mb-4">{editingId ? 'Edit' : 'Add New'} Brochure</h2>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Title</label>
                                <input
                                    type="text"
                                    required
                                    value={formData.title}
                                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                    className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Description</label>
                                <textarea
                                    value={formData.description}
                                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                    className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
                                    rows={3}
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Type</label>
                                <div className="flex gap-4">
                                    <label className="flex items-center cursor-pointer">
                                        <input
                                            type="radio"
                                            name="type"
                                            value="upload"
                                            checked={formData.type === 'upload'}
                                            onChange={() => setFormData({ ...formData, type: 'upload' })}
                                            className="mr-2 text-green-600 focus:ring-green-500"
                                        />
                                        Direct Upload
                                    </label>
                                    <label className="flex items-center cursor-pointer">
                                        <input
                                            type="radio"
                                            name="type"
                                            value="drive"
                                            checked={formData.type === 'drive'}
                                            onChange={() => setFormData({ ...formData, type: 'drive' })}
                                            className="mr-2 text-green-600 focus:ring-green-500"
                                        />
                                        Google Drive Link
                                    </label>
                                </div>
                            </div>

                            {formData.type === 'upload' ? (
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1">File</label>
                                    {formData.fileUrl ? (
                                        <div className="flex items-center gap-2 text-green-600 bg-green-50 p-2 rounded-lg">
                                            <FileText size={20} />
                                            <span className="text-sm truncate flex-1">File Uploaded</span>
                                            <button
                                                type="button"
                                                onClick={() => setFormData({ ...formData, fileUrl: '' })}
                                                className="text-red-500 hover:text-red-700"
                                            >
                                                <X size={16} />
                                            </button>
                                        </div>
                                    ) : (
                                        <CldUploadButton
                                            uploadPreset={process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET || 'ml_default'}
                                            onSuccess={handleUploadSuccess}
                                            className="w-full border-2 border-dashed border-slate-300 rounded-lg p-8 flex flex-col items-center justify-center text-slate-500 hover:border-green-500 hover:text-green-500 transition-colors"
                                        >
                                            <Upload size={24} className="mb-2" />
                                            <span>Click to Upload PDF</span>
                                        </CldUploadButton>
                                    )}
                                </div>
                            ) : (
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1">Google Drive URL</label>
                                    <div className="flex items-center border rounded-lg overflow-hidden focus-within:ring-2 focus-within:ring-green-500">
                                        <div className="bg-slate-100 p-2 text-slate-500 border-r">
                                            <LinkIcon size={20} />
                                        </div>
                                        <input
                                            type="url"
                                            required
                                            value={formData.fileUrl}
                                            onChange={(e) => setFormData({ ...formData, fileUrl: e.target.value })}
                                            placeholder="https://drive.google.com/..."
                                            className="w-full px-3 py-2 outline-none"
                                        />
                                    </div>
                                    <p className="text-xs text-slate-500 mt-1">Make sure the link is publicly accessible.</p>
                                </div>
                            )}

                            <div className="flex gap-3 mt-6">
                                <button
                                    type="button"
                                    onClick={() => setIsModalOpen(false)}
                                    className="flex-1 px-4 py-2.5 border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    disabled={!formData.fileUrl}
                                    className="flex-1 px-4 py-2.5 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    {editingId ? 'Update' : 'Create'} Brochure
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}

// Helper icon
function X({ size }: { size: number }) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <path d="M18 6 6 18" />
            <path d="m6 6 12 12" />
        </svg>
    );
}
