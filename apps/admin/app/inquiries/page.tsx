'use client';

import { useState, useEffect } from 'react';
import Cookies from 'js-cookie';
import { handleApiError } from '../../utils/auth';
import { Filter, X } from 'lucide-react';

interface Inquiry {
    _id: string;
    name: string;
    businessName: string;
    phone: string;
    email: string;
    country: string;
    state: string;
    district: string;
    dealerType: string;
    turnover: string;
    message: string;
    interestedProduct?: string;
    status: string;
    notes?: string;
    createdAt: string;
}

const DEALER_TYPES = ['All', 'Retailer', 'Distributor', 'Farmer', 'Other'];
const STATUSES = ['New Inquiry', 'Contacted', 'Follow-Up Required', 'Deal Finalized / Converted', 'Closed / Not Interested'];

export default function AdminInquiries() {
    const [inquiries, setInquiries] = useState<Inquiry[]>([]);
    const [filterType, setFilterType] = useState('All');
    const [statusFilter, setStatusFilter] = useState('All');
    const [startDate, setStartDate] = useState('');
    const [endDate, setEndDate] = useState('');
    const [interestedProduct, setInterestedProduct] = useState('');
    const [sortDirection, setSortDirection] = useState('desc');

    const [selectedInquiry, setSelectedInquiry] = useState<Inquiry | null>(null);
    const [loading, setLoading] = useState(true);

    // Status Update State
    const [updateStatus, setUpdateStatus] = useState('');
    const [updateNote, setUpdateNote] = useState('');
    const [updating, setUpdating] = useState(false);
    const [showMobileFilters, setShowMobileFilters] = useState(false);

    const [error, setError] = useState('');

    useEffect(() => {
        fetchInquiries();
    }, [filterType, statusFilter, startDate, endDate, interestedProduct, sortDirection]);

    const fetchInquiries = async () => {
        setLoading(true);
        setError('');
        try {
            const token = Cookies.get('token');
            if (!token) {
                setError('No authentication token found. Please login again.');
                setLoading(false);
                return;
            }

            const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';
            
            const params = new URLSearchParams();
            if (filterType !== 'All') params.append('dealerType', filterType);
            if (statusFilter !== 'All') params.append('status', statusFilter);
            if (startDate) params.append('startDate', startDate);
            if (endDate) params.append('endDate', endDate);
            if (interestedProduct) params.append('interestedProduct', interestedProduct);
            params.append('sortDirection', sortDirection);

            const res = await fetch(`${apiUrl}/admin/dealer-inquiries?${params.toString()}`, {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });

            if (res.ok) {
                const data = await res.json();
                setInquiries(data);
            } else if (handleApiError(res)) {
                return; // Redirecting to login
            } else {
                const errData = await res.json().catch(() => ({}));
                console.error('Failed to fetch inquiries:', res.status, res.statusText, errData);
                setError(`Failed to load inquiries. Status: ${res.status} ${res.statusText}. Message: ${errData.message || 'Unknown error'}`);
            }
        } catch (error) {
            console.error('Error fetching inquiries:', error);
            setError(`Network error: ${(error as Error).message}`);
        } finally {
            setLoading(false);
        }
    };

    const handleStatusUpdate = async () => {
        if (!selectedInquiry) return;
        setUpdating(true);
        try {
            const token = Cookies.get('token');
            const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';
            const res = await fetch(`${apiUrl}/admin/dealer-inquiries/${selectedInquiry._id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({
                    status: updateStatus,
                    notes: updateNote
                })
            });

            if (res.ok) {
                const updated = await res.json();
                setInquiries(inquiries.map(i => i._id === updated._id ? updated : i));
                setSelectedInquiry(null); // Close modal
                setUpdateNote('');
            } else {
                alert('Failed to update status');
            }
        } catch (error) {
            console.error('Error updating status:', error);
        } finally {
            setUpdating(false);
        }
    };

    const openModal = (inquiry: Inquiry) => {
        setSelectedInquiry(inquiry);
        setUpdateStatus(inquiry.status);
        setUpdateNote(inquiry.notes || '');
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'New Inquiry': return 'bg-blue-100 text-blue-800';
            case 'Contacted': return 'bg-yellow-100 text-yellow-800';
            case 'Follow-Up Required': return 'bg-orange-100 text-orange-800';
            case 'Deal Finalized / Converted': return 'bg-green-100 text-green-800';
            case 'Closed / Not Interested': return 'bg-gray-100 text-gray-800';
            default: return 'bg-gray-100 text-gray-800';
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
                    <h1 className="text-3xl font-bold text-gray-900">Inquiry Management</h1>

                    {/* Desktop Filters */}
                    <div className="hidden md:flex flex-wrap items-center gap-3 w-full md:w-auto">
                        <input
                            type="text"
                            placeholder="Search by Product..."
                            value={interestedProduct}
                            onChange={(e) => setInterestedProduct(e.target.value)}
                            className="block px-3 py-2 text-sm border-gray-300 focus:outline-none focus:ring-green-500 focus:border-green-500 rounded-md border bg-white shadow-sm"
                        />

                        <select
                            value={filterType}
                            onChange={(e) => setFilterType(e.target.value)}
                            className="block pl-3 pr-8 py-2 text-sm border-gray-300 focus:outline-none focus:ring-green-500 focus:border-green-500 rounded-md border bg-white shadow-sm"
                        >
                            {DEALER_TYPES.map(type => (
                                <option key={type} value={type}>{type}</option>
                            ))}
                        </select>

                        <select
                            value={statusFilter}
                            onChange={(e) => setStatusFilter(e.target.value)}
                            className="block pl-3 pr-8 py-2 text-sm border-gray-300 focus:outline-none focus:ring-green-500 focus:border-green-500 rounded-md border bg-white shadow-sm"
                        >
                            <option value="All">All Statuses</option>
                            {STATUSES.map(s => (
                                <option key={s} value={s}>{s}</option>
                            ))}
                        </select>

                        <div className="flex items-center gap-1">
                            <input
                                type="date"
                                value={startDate}
                                onChange={(e) => setStartDate(e.target.value)}
                                className="block px-2 py-2 text-sm border-gray-300 focus:outline-none focus:ring-green-500 focus:border-green-500 rounded-md border bg-white shadow-sm"
                            />
                            <span className="text-gray-500">-</span>
                            <input
                                type="date"
                                value={endDate}
                                onChange={(e) => setEndDate(e.target.value)}
                                className="block px-2 py-2 text-sm border-gray-300 focus:outline-none focus:ring-green-500 focus:border-green-500 rounded-md border bg-white shadow-sm"
                            />
                        </div>

                        <select
                            value={sortDirection}
                            onChange={(e) => setSortDirection(e.target.value)}
                            className="block pl-3 pr-8 py-2 text-sm border-gray-300 focus:outline-none focus:ring-green-500 focus:border-green-500 rounded-md border bg-white shadow-sm"
                        >
                            <option value="desc">Newest First</option>
                            <option value="asc">Oldest First</option>
                        </select>
                    </div>

                    {/* Mobile Actions */}
                    <div className="md:hidden flex items-center">
                        <button
                            onClick={() => setShowMobileFilters(true)}
                            className="p-2.5 bg-white border border-gray-200 text-gray-700 rounded-lg shadow-sm flex items-center gap-2 font-medium"
                        >
                            <Filter size={18} /> Filters
                        </button>
                    </div>
                </div>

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
                            <div className="p-4 flex flex-col gap-4 max-h-[70vh] overflow-y-auto">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Search by Product</label>
                                    <input
                                        type="text"
                                        placeholder="Product Name..."
                                        value={interestedProduct}
                                        onChange={(e) => setInterestedProduct(e.target.value)}
                                        className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 px-4 focus:outline-none focus:ring-2 focus:ring-green-500 text-sm text-gray-700"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Dealer Type</label>
                                    <select
                                        value={filterType}
                                        onChange={(e) => setFilterType(e.target.value)}
                                        className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 px-4 focus:outline-none focus:ring-2 focus:ring-green-500 text-sm text-gray-700"
                                    >
                                        {DEALER_TYPES.map(type => (
                                            <option key={type} value={type}>{type}</option>
                                        ))}
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Status</label>
                                    <select
                                        value={statusFilter}
                                        onChange={(e) => setStatusFilter(e.target.value)}
                                        className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 px-4 focus:outline-none focus:ring-2 focus:ring-green-500 text-sm text-gray-700"
                                    >
                                        <option value="All">All Statuses</option>
                                        {STATUSES.map(s => (
                                            <option key={s} value={s}>{s}</option>
                                        ))}
                                    </select>
                                </div>
                                <div className="grid grid-cols-2 gap-2">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1.5">Start Date</label>
                                        <input
                                            type="date"
                                            value={startDate}
                                            onChange={(e) => setStartDate(e.target.value)}
                                            className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 px-4 focus:outline-none focus:ring-2 focus:ring-green-500 text-sm text-gray-700"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1.5">End Date</label>
                                        <input
                                            type="date"
                                            value={endDate}
                                            onChange={(e) => setEndDate(e.target.value)}
                                            className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 px-4 focus:outline-none focus:ring-2 focus:ring-green-500 text-sm text-gray-700"
                                        />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Sort</label>
                                    <select
                                        value={sortDirection}
                                        onChange={(e) => setSortDirection(e.target.value)}
                                        className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 px-4 focus:outline-none focus:ring-2 focus:ring-green-500 text-sm text-gray-700"
                                    >
                                        <option value="desc">Newest First</option>
                                        <option value="asc">Oldest First</option>
                                    </select>
                                </div>
                                <button
                                    onClick={() => setShowMobileFilters(false)}
                                    className="w-full mt-2 bg-green-600 text-white font-medium py-3 rounded-xl hover:bg-green-700 transition-colors"
                                >
                                    Apply Filters
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                {error && (
                    <div className="mb-6 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded relative">
                        {error}
                    </div>
                )}

                {loading ? (
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {[1, 2, 3, 4, 5, 6].map(i => (
                            <div key={i} className="bg-white overflow-hidden shadow-sm border border-gray-200 rounded-xl relative animate-pulse">
                                <div className="px-4 py-5 sm:p-6 flex flex-col h-full">
                                    <div className="absolute top-4 right-4 h-5 w-20 bg-gray-200 rounded-full"></div>
                                    <div className="mb-4">
                                        <div className="h-5 w-3/4 bg-gray-200 rounded mb-2"></div>
                                        <div className="h-4 w-1/2 bg-gray-200 rounded mb-2"></div>
                                        <div className="h-4 w-1/3 bg-gray-200 rounded"></div>
                                    </div>
                                    <div className="space-y-3 mb-6">
                                        <div className="h-4 w-full bg-gray-200 rounded"></div>
                                        <div className="h-4 w-2/3 bg-gray-200 rounded"></div>
                                        <div className="h-4 w-3/4 bg-gray-200 rounded"></div>
                                    </div>
                                    <div className="mt-auto">
                                        <div className="h-10 w-full bg-gray-200 rounded-lg"></div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {inquiries.map((inquiry) => (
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
                                        <p className="mt-1 text-sm text-gray-500">{inquiry.country || 'India'}</p>
                                    </div>

                                    <div className="space-y-2 mb-4">
                                        <p className="text-sm text-gray-600 flex items-center">
                                            <span className="font-semibold mr-2">Submitted:</span> 
                                            {new Date(inquiry.createdAt).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata', dateStyle: 'medium', timeStyle: 'short' })}
                                        </p>
                                        <p className="text-sm text-gray-600 flex items-center">
                                            <span className="font-semibold mr-2">Phone:</span> {inquiry.phone}
                                        </p>
                                        <p className="text-sm text-gray-600 flex items-center">
                                            <span className="font-semibold mr-2">Type:</span> {inquiry.dealerType}
                                        </p>
                                        {inquiry.interestedProduct && (
                                            <p className="text-sm text-gray-600 flex items-center">
                                                <span className="font-semibold mr-2">Product:</span> {inquiry.interestedProduct}
                                            </p>
                                        )}
                                    </div>

                                    <button
                                        onClick={() => openModal(inquiry)}
                                        className="w-full inline-flex justify-center items-center px-4 py-2.5 border border-transparent text-sm font-medium rounded-lg text-green-700 bg-green-100 hover:bg-green-200 transition-colors mt-2"
                                    >
                                        View Details
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {inquiries.length === 0 && !loading && (
                    <div className="text-center py-12 text-gray-500">No inquiries found.</div>
                )}
            </div>

            {/* Modal */}
            {selectedInquiry && (
                <div className="fixed z-50 inset-0 overflow-y-auto" aria-labelledby="modal-title" role="dialog" aria-modal="true">
                    <div className="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
                        {/* Background overlay */}
                        <div className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity" onClick={() => setSelectedInquiry(null)}></div>

                        <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>

                        <div className="inline-block align-bottom bg-white rounded-t-2xl sm:rounded-2xl text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-2xl w-full">
                            <div className="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
                                <div className="sm:flex sm:items-start">
                                    <div className="mt-3 text-left sm:mt-0 sm:ml-4 w-full">
                                        <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4" id="modal-title">
                                            Inquiry Details
                                        </h3>

                                        <div className="bg-gray-50 rounded-lg p-4 mb-6 border border-gray-100">
                                            <dl className="divide-y divide-gray-200">
                                                <div className="py-3 flex justify-between">
                                                    <dt className="text-sm font-medium text-gray-500">Name</dt>
                                                    <dd className="text-sm font-medium text-gray-900 text-right">{selectedInquiry.name}</dd>
                                                </div>
                                                <div className="py-3 flex justify-between">
                                                    <dt className="text-sm font-medium text-gray-500">Business Name</dt>
                                                    <dd className="text-sm font-medium text-gray-900 text-right">{selectedInquiry.businessName}</dd>
                                                </div>
                                                <div className="py-3 flex justify-between">
                                                    <dt className="text-sm font-medium text-gray-500">Phone</dt>
                                                    <dd className="text-sm font-medium text-gray-900 text-right">{selectedInquiry.phone}</dd>
                                                </div>
                                                <div className="py-3 flex justify-between">
                                                    <dt className="text-sm font-medium text-gray-500">Email</dt>
                                                    <dd className="text-sm font-medium text-gray-900 text-right">{selectedInquiry.email || 'N/A'}</dd>
                                                </div>
                                                <div className="py-3 flex justify-between">
                                                    <dt className="text-sm font-medium text-gray-500">Location</dt>
                                                    <dd className="text-sm font-medium text-gray-900 text-right">
                                                        {selectedInquiry.district}, {selectedInquiry.state}, {selectedInquiry.country || 'India'}
                                                    </dd>
                                                </div>
                                                <div className="py-3 flex justify-between">
                                                    <dt className="text-sm font-medium text-gray-500">Dealer Type</dt>
                                                    <dd className="text-sm font-medium text-gray-900 text-right">{selectedInquiry.dealerType}</dd>
                                                </div>
                                                <div className="py-3 flex justify-between">
                                                    <dt className="text-sm font-medium text-gray-500">Annual Turnover</dt>
                                                    <dd className="text-sm font-medium text-gray-900 text-right">{selectedInquiry.turnover}</dd>
                                                </div>
                                                {selectedInquiry.interestedProduct && (
                                                    <div className="py-3 flex justify-between">
                                                        <dt className="text-sm font-medium text-gray-500">Interested Product</dt>
                                                        <dd className="text-sm font-medium text-green-700 text-right">{selectedInquiry.interestedProduct}</dd>
                                                    </div>
                                                )}
                                            </dl>
                                        </div>

                                        <div className="mb-6">
                                            <h4 className="text-sm font-medium text-gray-500 mb-2">Message</h4>
                                            <div className="bg-white p-4 rounded-lg text-sm text-gray-700 leading-relaxed border border-gray-200 shadow-sm">
                                                {selectedInquiry.message || <span className="text-gray-400 italic">No message provided.</span>}
                                            </div>
                                        </div>

                                        <div className="border-t pt-6">
                                            <h4 className="font-medium text-gray-900 mb-4">Update Status</h4>

                                            <div className="grid grid-cols-1 gap-4">
                                                <div>
                                                    <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                                                    <select
                                                        value={updateStatus}
                                                        onChange={(e) => setUpdateStatus(e.target.value)}
                                                        className="mt-1 block w-full pl-3 pr-10 py-2.5 text-base border-gray-300 focus:outline-none focus:ring-green-500 focus:border-green-500 sm:text-sm rounded-lg border bg-white shadow-sm appearance-none bg-[url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20width%3D%2220%22%20height%3D%2220%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cpath%20d%3D%22M5%206l5%205%205-5%22%20stroke%3D%22%236B7280%22%20stroke-width%3D%222%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%3C%2Fsvg%3E')] bg-[length:1.25rem_1.25rem] bg-[right_0.75rem_center] bg-no-repeat"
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
