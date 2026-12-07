'use client';

import { useState, useEffect } from 'react';
import Cookies from 'js-cookie';
import { useRouter } from 'next/navigation';
import { handleApiError } from '../../utils/auth';
import { Users, Trash2, Plus, Edit } from 'lucide-react';

export default function SettingsPage() {
    const [admins, setAdmins] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const router = useRouter();

    const [showAdminModal, setShowAdminModal] = useState(false);
    const [editAdmin, setEditAdmin] = useState<any>(null);
    const [formData, setFormData] = useState({ name: '', email: '', password: '', role: 'editor' });

    useEffect(() => {
        const role = Cookies.get('role');
        if (role !== 'admin') {
            router.push('/');
            return;
        }
        fetchData();
    }, []);

    const fetchData = async () => {
        setLoading(true);
        const token = Cookies.get('token');
        const apiBase = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';

        try {
            const admRes = await fetch(`${apiBase}/admin/users`, { headers: { 'Authorization': `Bearer ${token}` } });
            if (admRes.ok) {
                setAdmins(await admRes.json());
            } else if (handleApiError(admRes)) {
                return;
            }
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const handleSaveAdmin = async (e: React.FormEvent) => {
        e.preventDefault();
        const token = Cookies.get('token');
        const apiBase = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';
        
        const url = editAdmin 
            ? `${apiBase}/admin/users/${editAdmin._id}`
            : `${apiBase}/admin/users`;
            
        const method = editAdmin ? 'PUT' : 'POST';

        try {
            const res = await fetch(url, {
                method,
                headers: { 
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(formData)
            });
            if (res.ok) {
                setShowAdminModal(false);
                fetchData();
            } else if (handleApiError(res)) {
                return;
            } else {
                const err = await res.json();
                alert(err.message || 'Error saving admin');
            }
        } catch (error) {
            console.error(error);
        }
    };

    const handleDeleteAdmin = async (id: string) => {
        if (!confirm('Are you sure you want to delete this user?')) return;
        const token = Cookies.get('token');
        const apiBase = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';

        try {
            const res = await fetch(`${apiBase}/admin/users/${id}`, {
                method: 'DELETE',
                headers: { 'Authorization': `Bearer ${token}` }
            });
            if (res.ok) {
                fetchData();
            } else if (handleApiError(res)) {
                return;
            } else {
                const err = await res.json();
                alert(err.message || 'Error deleting admin');
            }
        } catch (error) {
            console.error(error);
        }
    };

    const openModal = (admin: any = null) => {
        setEditAdmin(admin);
        setFormData({
            name: admin ? admin.name : '',
            email: admin ? admin.email : '',
            password: '',
            role: admin ? admin.role : 'editor'
        });
        setShowAdminModal(true);
    };

    return (
        <div className="space-y-6 max-w-6xl mx-auto pb-12 pt-8">
            <div>
                <h1 className="text-3xl font-heading font-bold text-gray-900 tracking-tight">System Settings</h1>
                <p className="text-gray-500 mt-1">Manage platform access, users, and security settings.</p>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="p-6">
                    {loading ? (
                        <div className="text-center py-12 text-gray-500">Loading settings data...</div>
                    ) : (
                        <div>
                            <div className="flex justify-between items-center mb-4">
                                <h3 className="text-lg font-bold text-gray-900">Admin Users</h3>
                                <button onClick={() => openModal()} className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-green-700 transition-colors">
                                    <Plus className="w-4 h-4" /> Add User
                                </button>
                            </div>
                            
                            <div className="overflow-x-auto border border-gray-100 rounded-lg">
                                <table className="min-w-full divide-y divide-gray-200">
                                    <thead className="bg-gray-50">
                                        <tr>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Role</th>
                                            <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody className="bg-white divide-y divide-gray-200">
                                        {admins.map(admin => (
                                            <tr key={admin._id}>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{admin.name}</td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{admin.email}</td>
                                                <td className="px-6 py-4 whitespace-nowrap">
                                                    <span className={`px-2 py-1 text-xs font-semibold rounded-full ${admin.role === 'admin' ? 'bg-purple-100 text-purple-800' : 'bg-blue-100 text-blue-800'}`}>
                                                        {admin.role}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                                    <button onClick={() => openModal(admin)} className="text-blue-600 hover:text-blue-900 mr-4">
                                                        <Edit className="w-4 h-4" />
                                                    </button>
                                                    <button onClick={() => handleDeleteAdmin(admin._id)} className="text-red-600 hover:text-red-900">
                                                        <Trash2 className="w-4 h-4" />
                                                    </button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* Modal */}
            {showAdminModal && (
                <div className="fixed inset-0 z-50 overflow-y-auto bg-black/50 flex items-center justify-center p-4">
                    <div className="bg-white rounded-2xl w-full max-w-md p-6">
                        <h3 className="text-lg font-bold text-gray-900 mb-4">{editAdmin ? 'Edit Admin' : 'Create New Admin'}</h3>
                        <form onSubmit={handleSaveAdmin} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                                <input required type="text" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full px-3 py-2 border rounded-md" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                                <input required type="email" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} className="w-full px-3 py-2 border rounded-md" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">{editAdmin ? 'New Password (leave blank to keep current)' : 'Password'}</label>
                                <input required={!editAdmin} type="password" value={formData.password} onChange={e => setFormData({...formData, password: e.target.value})} className="w-full px-3 py-2 border rounded-md" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Role</label>
                                <select value={formData.role} onChange={e => setFormData({...formData, role: e.target.value})} className="w-full px-3 py-2 border rounded-md">
                                    <option value="admin">Admin (Full Access)</option>
                                    <option value="editor">Editor (Restricted Settings)</option>
                                </select>
                            </div>
                            <div className="flex justify-end gap-3 pt-4">
                                <button type="button" onClick={() => setShowAdminModal(false)} className="px-4 py-2 text-sm text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200">Cancel</button>
                                <button type="submit" className="px-4 py-2 text-sm text-white bg-green-600 rounded-md hover:bg-green-700">Save</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
