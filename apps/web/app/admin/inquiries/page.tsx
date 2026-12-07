'use client';

import { useState, useEffect } from 'react';

interface Inquiry {
    _id: string;
    name: string;
    businessName: string;
    phone: string;
    email: string;
    state: string;
    district: string;
    dealerType: string;
    turnover: string;
    message: string;
    status: string;
    createdAt?: string;
    notes?: string;
}

const DEALER_TYPES = ['All', 'Distributor', 'Retailer', 'Super Stockist', 'Corporate'];
const STATUSES = ['Pending', 'Contacted', 'Verified', 'Onboarded', 'Rejected'];

export default function InquiriesPage() {
    const [inquiries, setInquiries] = useState<Inquiry[]>([]);
    const [loading, setLoading] = useState(true);
    const [filterType, setFilterType] = useState('All');
    const [selectedInquiry, setSelectedInquiry] = useState<Inquiry | null>(null);
    const [updateStatus, setUpdateStatus] = useState('');
    const [updateNote, setUpdateNote] = useState('');
    const [updating, setUpdating] = useState(false);

    useEffect(() => {
        fetchInquiries();
    }, []);

    const fetchInquiries = async () => {
        try {
            const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';
            const response = await fetch(`${apiUrl}/admin/dealer-inquiries`, {
                headers: {
                    // Assuming we might need auth token here later, but for now kept simple or read from localStorage if needed
                    // 'Authorization': `Bearer ${token}` 
                }
            });
            if (response.ok) {
                const data = await response.json();
                setInquiries(data);
            }
        } catch (error) {
            console.error('Failed to fetch inquiries:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleStatusUpdate = async () => {
        if (!selectedInquiry) return;
        setUpdating(true);
        try {
            const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';
            const response = await fetch(`${apiUrl}/admin/dealer-inquiries/${selectedInquiry._id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ status: updateStatus, note: updateNote }),
            });

            if (response.ok) {
                const updatedInquiry = await response.json();
                setInquiries(inquiries.map(i => i._id === updatedInquiry._id ? updatedInquiry : i));
                setSelectedInquiry(null);
                // Reset form
                setUpdateStatus('');
                setUpdateNote('');
            } else {
                alert('Failed to update status');
            }
        } catch (error) {
            console.error('Error updating inquiry:', error);
            alert('Error updating inquiry');
        } finally {
            setUpdating(false);
        }
    };

    const openModal = (inquiry: Inquiry) => {
        setSelectedInquiry(inquiry);
        setUpdateStatus(inquiry.status || 'Pending');
        setUpdateNote(inquiry.notes || '');
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'Pending': return 'bg-yellow-100 text-yellow-800';
            case 'Contacted': return 'bg-blue-100 text-blue-800';
            case 'Verified': return 'bg-purple-100 text-purple-800';
            case 'Onboarded': return 'bg-green-100 text-green-800';
            case 'Rejected': return 'bg-red-100 text-red-800';
            default: return 'bg-gray-100 text-gray-800';
        }
    };

    const filteredInquiries = filterType === 'All'
        ? inquiries
        : inquiries.filter(i => i.dealerType === filterType);

    return (
        <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row justify-between items-center mb-8 gap-4">
                <h1 className="text-3xl font-bold text-gray-900">Inquiry Management</h1>

                {/* Filter */}
                <div className="flex items-center space-x-4">
                    <label className="text-sm font-medium text-gray-700">Filter by Type:</label>
                    <select
                        value={filterType}
                        onChange={(e) => setFilterType(e.target.value)}
                        className="mt-1 block pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-green-500 focus:border-green-500 sm:text-sm rounded-md border"
                    >
                        {DEALER_TYPES.map(type => (
                            <option key={type} value={type}>{type}</option>
                        ))}
                    </select>
                </div>
            </div>

            {loading ? (
                <div className="text-center py-12">Loading...</div>
            ) : (
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {filteredInquiries.map((inquiry) => (
                        <div key={inquiry._id} className="bg-white overflow-hidden shadow rounded-lg hover:shadow-lg transition-shadow duration-300 relative">
                            <div className="px-4 py-5 sm:p-6">
                                {/* Status Badge Top Right */}
                                <div className="absolute top-4 right-4">
                                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusColor(inquiry.status)}`}>
                                        {inquiry.status}
                                    </span>
                                </div>

                                <div className="mb-4">
                                    <h3 className="text-lg leading-6 font-medium text-gray-900">{inquiry.businessName}</h3>
                                    <p className="mt-1 text-sm text-gray-500">{inquiry.name}</p>
                                </div>

                                <div className="space-y-2 mb-4">
                                    <p className="text-sm text-gray-600 flex items-center">
                                        <span className="font-semibold mr-2">Phone:</span> {inquiry.phone}
                                    </p>
                                    <p className="text-sm text-gray-600 flex items-center">
                                        <span className="font-semibold mr-2">Type:</span> {inquiry.dealerType}
                                    </p>
                                </div>

                                <button
                                    onClick={() => openModal(inquiry)}
                                    className="w-full inline-flex justify-center items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-green-700 bg-green-100 hover:bg-green-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
                                >
                                    View Details
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {filteredInquiries.length === 0 && !loading && (
                <div className="text-center py-12 text-gray-500">No inquiries found.</div>
            )}

            {/* Modal */}
            {selectedInquiry && (
                <div className="fixed z-10 inset-0 overflow-y-auto" aria-labelledby="modal-title" role="dialog" aria-modal="true">
                    <div className="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
                        {/* Background overlay */}
                        <div className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity" onClick={() => setSelectedInquiry(null)}></div>

                        <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>

                        <div className="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-2xl sm:w-full">
                            <div className="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
                                <div className="sm:flex sm:items-start">
                                    <div className="mt-3 text-center sm:mt-0 sm:ml-4 sm:text-left w-full">
                                        <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4" id="modal-title">
                                            Inquiry Details
                                        </h3>

                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                                            <div>
                                                <p className="text-xs text-gray-500 uppercase">Name</p>
                                                <p className="text-sm font-medium text-gray-900">{selectedInquiry.name}</p>
                                            </div>
                                            <div>
                                                <p className="text-xs text-gray-500 uppercase">Business Name</p>
                                                <p className="text-sm font-medium text-gray-900">{selectedInquiry.businessName}</p>
                                            </div>
                                            <div>
                                                <p className="text-xs text-gray-500 uppercase">Phone</p>
                                                <p className="text-sm font-medium text-gray-900">{selectedInquiry.phone}</p>
                                            </div>
                                            <div>
                                                <p className="text-xs text-gray-500 uppercase">Email</p>
                                                <p className="text-sm font-medium text-gray-900">{selectedInquiry.email || 'N/A'}</p>
                                            </div>
                                            <div>
                                                <p className="text-xs text-gray-500 uppercase">State</p>
                                                <p className="text-sm font-medium text-gray-900">{selectedInquiry.state}</p>
                                            </div>
                                            <div>
                                                <p className="text-xs text-gray-500 uppercase">District</p>
                                                <p className="text-sm font-medium text-gray-900">{selectedInquiry.district}</p>
                                            </div>
                                            <div>
                                                <p className="text-xs text-gray-500 uppercase">Dealer Type</p>
                                                <p className="text-sm font-medium text-gray-900">{selectedInquiry.dealerType}</p>
                                            </div>
                                            <div>
                                                <p className="text-xs text-gray-500 uppercase">Annual Turnover</p>
                                                <p className="text-sm font-medium text-gray-900">{selectedInquiry.turnover}</p>
                                            </div>
                                        </div>

                                        <div className="mb-6">
                                            <p className="text-xs text-gray-500 uppercase mb-1">Message</p>
                                            <div className="bg-gray-50 p-3 rounded text-sm text-gray-700">
                                                {selectedInquiry.message}
                                            </div>
                                        </div>

                                        <div className="border-t pt-4">
                                            <h4 className="font-medium text-gray-900 mb-3">Update Status</h4>

                                            <div className="grid grid-cols-1 gap-4">
                                                <div>
                                                    <label className="block text-sm font-medium text-gray-700">Status</label>
                                                    <select
                                                        value={updateStatus}
                                                        onChange={(e) => setUpdateStatus(e.target.value)}
                                                        className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-green-500 focus:border-green-500 sm:text-sm rounded-md border"
                                                    >
                                                        {STATUSES.map(s => (
                                                            <option key={s} value={s}>{s}</option>
                                                        ))}
                                                    </select>
                                                </div>

                                                <div>
                                                    <label className="block text-sm font-medium text-gray-700">Note / Remark (Optional)</label>
                                                    <textarea
                                                        rows={2}
                                                        value={updateNote}
                                                        onChange={(e) => setUpdateNote(e.target.value)}
                                                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring-green-500 sm:text-sm border p-2"
                                                        placeholder="Add a note about this status change..."
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
                                <button
                                    type="button"
                                    onClick={handleStatusUpdate}
                                    disabled={updating}
                                    className="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-green-600 text-base font-medium text-white hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 sm:ml-3 sm:w-auto sm:text-sm disabled:opacity-50"
                                >
                                    {updating ? 'Updating...' : 'Update & Save'}
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setSelectedInquiry(null)}
                                    className="mt-3 w-full inline-flex justify-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-base font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 sm:mt-0 sm:ml-3 sm:w-auto sm:text-sm"
                                >
                                    Close
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
