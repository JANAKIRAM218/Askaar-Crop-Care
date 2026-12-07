'use client';

import { usePathname, useRouter } from 'next/navigation';
import { Search, Bell, Menu, X } from 'lucide-react';
import React, { useState, useEffect, useRef } from 'react';
import Cookies from 'js-cookie';

interface TopHeaderProps {
    onOpenMobileMenu: () => void;
}

export default function TopHeader({ onOpenMobileMenu }: TopHeaderProps) {
    const pathname = usePathname();
    const router = useRouter();
    const [notifications, setNotifications] = useState<any[]>([]);
    const [showDropdown, setShowDropdown] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const fetchNotifications = async () => {
            try {
                const token = Cookies.get('token');
                if (!token) return;
                const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';
                // Fetch new inquiries for notifications
                const res = await fetch(`${apiUrl}/admin/dealer-inquiries`, {
                    headers: { 'Authorization': `Bearer ${token}` }
                });
                if (res.ok) {
                    const data = await res.json();
                    const newInquiries = data.filter((item: any) => item.status === 'New Inquiry');
                    setNotifications(newInquiries);
                }
            } catch (error) {
                console.error("Failed to fetch notifications", error);
            }
        };

        fetchNotifications();
        // Set up polling every 60 seconds
        const interval = setInterval(fetchNotifications, 60000);
        return () => clearInterval(interval);
    }, []);

    // Close dropdown on outside click
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setShowDropdown(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    // Utility to format breadcrumb path
    const pathSegments = pathname.split('/').filter(p => p);
    const breadcrumbLabel = pathSegments.length === 0 
        ? 'Dashboard' 
        : pathSegments[0].charAt(0).toUpperCase() + pathSegments[0].slice(1);

    return (
        <header className="sticky top-0 z-30 flex h-16 w-full items-center justify-between border-b border-gray-200 bg-white/80 px-4 md:px-8 backdrop-blur-md">
            <div className="flex items-center gap-4">
                <button
                    onClick={onOpenMobileMenu}
                    className="md:hidden p-2 -ml-2 text-gray-500 hover:text-gray-900 focus:outline-none"
                >
                    <Menu className="h-6 w-6" />
                </button>
                
                {/* Breadcrumbs */}
                <div className="hidden md:flex items-center text-sm font-medium text-gray-500">
                    <span>Admin</span>
                    <span className="mx-2 text-gray-300">/</span>
                    <span className="text-gray-900 font-semibold">{breadcrumbLabel}</span>
                </div>
            </div>

            <div className="flex items-center gap-4">
                {/* Search Bar Mock */}
                <div className="relative hidden lg:flex items-center">
                    <Search className="absolute left-3 h-4 w-4 text-gray-400" />
                    <input
                        type="text"
                        placeholder="Search..."
                        className="h-9 w-64 rounded-full border border-gray-200 bg-gray-50 pl-10 pr-4 text-sm focus:border-green-500 focus:outline-none focus:ring-1 focus:ring-green-500 transition-all"
                    />
                </div>

                {/* Notifications */}
                <div className="relative" ref={dropdownRef}>
                    <button 
                        onClick={() => setShowDropdown(!showDropdown)}
                        className="relative rounded-full p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-600 transition-colors"
                    >
                        {notifications.length > 0 && (
                            <span className="absolute right-1.5 top-1.5 flex h-2 w-2">
                                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75"></span>
                                <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500"></span>
                            </span>
                        )}
                        <Bell className="h-5 w-5" />
                    </button>

                    {/* Notification Dropdown */}
                    {showDropdown && (
                        <div className="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-xl border border-gray-100 overflow-hidden z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                            <div className="p-4 border-b border-gray-50 flex justify-between items-center bg-gray-50/50">
                                <h3 className="font-semibold text-gray-900">Notifications</h3>
                                <span className="text-xs font-medium bg-green-100 text-green-700 px-2 py-0.5 rounded-full">{notifications.length} New</span>
                            </div>
                            <div className="max-h-[300px] overflow-y-auto">
                                {notifications.length > 0 ? (
                                    <div className="divide-y divide-gray-50">
                                        {notifications.slice(0, 5).map((notif: any) => (
                                            <div 
                                                key={notif._id} 
                                                onClick={() => {
                                                    router.push('/inquiries');
                                                    setShowDropdown(false);
                                                }}
                                                className="p-4 hover:bg-gray-50 cursor-pointer transition-colors"
                                            >
                                                <p className="text-sm font-medium text-gray-900 mb-0.5">New Inquiry</p>
                                                <p className="text-xs text-gray-500 line-clamp-2">
                                                    {notif.name} from {notif.businessName} submitted a new inquiry.
                                                </p>
                                                <p className="text-[10px] text-gray-400 mt-2 font-mono">
                                                    {new Date(notif.createdAt).toLocaleDateString()}
                                                </p>
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <div className="p-8 text-center flex flex-col items-center">
                                        <Bell className="h-8 w-8 text-gray-300 mb-2" />
                                        <p className="text-sm text-gray-500">No new notifications</p>
                                    </div>
                                )}
                            </div>
                            {notifications.length > 0 && (
                                <div 
                                    onClick={() => {
                                        router.push('/inquiries');
                                        setShowDropdown(false);
                                    }}
                                    className="p-3 text-center text-sm text-green-600 font-medium hover:bg-gray-50 cursor-pointer border-t border-gray-50 transition-colors"
                                >
                                    View all inquiries
                                </div>
                            )}
                        </div>
                    )}
                </div>

                {/* Profile / Logo */}
                <div className="flex items-center gap-3 pl-4 border-l border-gray-200">
                    <img 
                        src="/images/askaarmainlogo.png" 
                        alt="Logo" 
                        className="h-8 w-auto object-contain"
                    />
                </div>
            </div>
        </header>
    );
}
