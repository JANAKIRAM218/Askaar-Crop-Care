'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Cookies from 'js-cookie';
import Link from 'next/link';
import { handleApiError } from '../utils/auth';
import { Package, MessageSquare, ArrowUpRight, Plus, ExternalLink, Activity as ActivityIcon, Clock } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

export default function Dashboard() {
    const router = useRouter();
    const [stats, setStats] = useState({ products: 0, inquiries: 0 });
    const [activities, setActivities] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const token = Cookies.get('token');
        if (!token) {
            router.push('/login');
            return;
        }

        const fetchDashboardData = async () => {
            setLoading(true);
            try {
                const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';
                
                // Fetch in parallel with cache-busting headers to guarantee fresh data
                const [prodRes, inqRes, actRes] = await Promise.all([
                    fetch(`${apiUrl}/products?limit=1000`, { cache: 'no-store' }), // High limit to fallback to length if count is missing
                    fetch(`${apiUrl}/admin/dealer-inquiries`, { headers: { 'Authorization': `Bearer ${token}` }, cache: 'no-store' }),
                    fetch(`${apiUrl}/admin/activity`, { headers: { 'Authorization': `Bearer ${token}` }, cache: 'no-store' })
                ]);

                const newStats = { products: 0, inquiries: 0 };

                if (prodRes.ok) {
                    const data = await prodRes.json();
                    newStats.products = Array.isArray(data) ? data.length : (data.count || data.products?.length || 0);
                } else if (handleApiError(prodRes)) {
                    return; // Redirects on 401
                }

                if (inqRes.ok) {
                    const inqData = await inqRes.json();
                    newStats.inquiries = inqData.filter((i: any) => i.status === 'New Inquiry').length || inqData.length || 0;
                } else if (handleApiError(inqRes)) {
                    return;
                }

                setStats(newStats);

                if (actRes.ok) {
                    const data = await actRes.json();
                    setActivities(Array.isArray(data) ? data : []);
                } else if (handleApiError(actRes)) {
                    return;
                }
            } catch (error) {
                console.error("Error fetching dashboard data", error);
            } finally {
                setLoading(false);
            }
        };

        fetchDashboardData();
    }, [router]);

    return (
        <div className="space-y-8">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-heading font-bold text-gray-900 tracking-tight">Dashboard Overview</h1>
                    <p className="text-gray-500 mt-1">Welcome back! Here's what's happening today.</p>
                </div>
                <div className="flex gap-3">
                    <Link
                        href="/products/new"
                        className="inline-flex items-center justify-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium shadow-sm"
                    >
                        <Plus className="h-4 w-4 mr-2" />
                        Add Product
                    </Link>
                </div>
            </div>

            {/* Dashboard Layout Grid */}
            <div className="flex flex-col gap-6">
                
                {/* Top Row: Stats */}
                <div className="grid grid-cols-2 gap-3 sm:gap-6">
                    {loading ? (
                        <>
                            <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-4 sm:p-6 animate-pulse">
                                <div className="h-10 w-10 sm:h-12 sm:w-12 bg-gray-200 rounded-lg mb-3 sm:mb-4"></div>
                                <div className="h-3 sm:h-4 w-16 sm:w-24 bg-gray-200 rounded mb-2"></div>
                                <div className="h-6 sm:h-8 w-10 sm:w-16 bg-gray-200 rounded"></div>
                            </div>
                            <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-4 sm:p-6 animate-pulse">
                                <div className="h-10 w-10 sm:h-12 sm:w-12 bg-gray-200 rounded-lg mb-3 sm:mb-4"></div>
                                <div className="h-3 sm:h-4 w-16 sm:w-24 bg-gray-200 rounded mb-2"></div>
                                <div className="h-6 sm:h-8 w-10 sm:w-16 bg-gray-200 rounded"></div>
                            </div>
                        </>
                    ) : (
                        <>
                            {/* Products Card */}
                            <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-4 sm:p-6 transition-all hover:shadow-md">
                                <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-3 sm:mb-4 gap-2">
                                    <div className="h-10 w-10 sm:h-12 sm:w-12 bg-blue-50 rounded-lg flex items-center justify-center text-blue-600">
                                        <Package className="h-5 w-5 sm:h-6 sm:w-6" />
                                    </div>
                                    <span className="self-start sm:self-auto flex items-center text-[10px] sm:text-xs font-medium text-green-600 bg-green-50 px-2 py-1 rounded-full">
                                        <ArrowUpRight className="h-3 w-3 sm:mr-1" />
                                        <span className="hidden sm:inline">Active</span>
                                    </span>
                                </div>
                                <div>
                                    <p className="text-xs sm:text-sm font-medium text-gray-500 line-clamp-1">Total Products</p>
                                    <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mt-1">{stats.products}</h3>
                                </div>
                                <div className="mt-3 sm:mt-4 pt-3 sm:pt-4 border-t border-gray-50 flex items-center justify-between">
                                    <span className="text-[10px] sm:text-xs text-gray-400 hidden sm:inline">Inventory items</span>
                                    <Link href="/products" className="text-xs sm:text-sm font-medium text-blue-600 hover:text-blue-700 inline-flex items-center">
                                        View All <ExternalLink className="h-3 w-3 ml-1 hidden sm:block" />
                                    </Link>
                                </div>
                            </div>

                            {/* Inquiries Card */}
                            <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-4 sm:p-6 transition-all hover:shadow-md">
                                <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-3 sm:mb-4 gap-2">
                                    <div className="h-10 w-10 sm:h-12 sm:w-12 bg-purple-50 rounded-lg flex items-center justify-center text-purple-600">
                                        <MessageSquare className="h-5 w-5 sm:h-6 sm:w-6" />
                                    </div>
                                    <span className="self-start sm:self-auto flex items-center text-[10px] sm:text-xs font-medium text-purple-600 bg-purple-50 px-2 py-1 rounded-full">
                                        New
                                    </span>
                                </div>
                                <div>
                                    <p className="text-xs sm:text-sm font-medium text-gray-500 line-clamp-1">New Inquiries</p>
                                    <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mt-1">{stats.inquiries}</h3>
                                </div>
                                <div className="mt-3 sm:mt-4 pt-3 sm:pt-4 border-t border-gray-50 flex items-center justify-between">
                                    <span className="text-[10px] sm:text-xs text-gray-400 hidden sm:inline">Needs attention</span>
                                    <Link href="/inquiries" className="text-xs sm:text-sm font-medium text-purple-600 hover:text-purple-700 inline-flex items-center">
                                        Manage <ExternalLink className="h-3 w-3 ml-1 hidden sm:block" />
                                    </Link>
                                </div>
                            </div>
                        </>
                    )}

                    {/* Quick Actions / Getting Started */}
                    <div className="bg-gradient-to-br from-green-600 to-green-700 rounded-lg shadow-sm p-6 text-white relative overflow-hidden hidden lg:block">
                        <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-white/10 rounded-full blur-2xl"></div>
                        <div className="relative z-10">
                            <h3 className="text-lg font-bold mb-2">Need Help?</h3>
                            <p className="text-green-100 text-sm mb-4">Check the brochure section to manage your marketing materials.</p>
                            <Link
                                href="/brochures"
                                className="inline-block bg-white text-green-700 font-medium px-4 py-2 rounded-md text-sm hover:bg-green-50 transition-colors"
                            >
                                Go to Brochures
                            </Link>
                        </div>
                    </div>
                </div>

                {/* Bottom Row: Recent Activity */}
                <div>
                    <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-6 h-full min-h-[400px]">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-lg font-bold text-gray-900 flex items-center">
                                <ActivityIcon className="w-5 h-5 mr-2 text-green-600" />
                                Recent Activity
                            </h3>
                        </div>

                        {loading ? (
                            <div className="space-y-4">
                                {[1, 2, 3, 4].map(i => (
                                    <div key={i} className="flex gap-4 animate-pulse">
                                        <div className="h-10 w-10 bg-gray-200 rounded-full shrink-0"></div>
                                        <div className="flex-1 space-y-2 py-1">
                                            <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                                            <div className="h-3 bg-gray-200 rounded w-1/4"></div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : activities.length === 0 ? (
                            <div className="flex flex-col items-center justify-center py-12 text-center">
                                <div className="bg-gray-50 rounded-full p-4 mb-4">
                                    <Clock className="h-8 w-8 text-gray-400" />
                                </div>
                                <h4 className="text-base font-medium text-gray-900">No recent activity</h4>
                                <p className="text-sm text-gray-500 mt-1 max-w-sm">
                                    Activity logs will appear here once you start managing your products and inquiries.
                                </p>
                            </div>
                        ) : (
                            <div className="relative border-l-2 border-gray-100 ml-3 pl-5 space-y-8">
                                {activities.map((activity, index) => {
                                    const timeAgo = formatDistanceToNow(new Date(activity.createdAt), { addSuffix: true });
                                    
                                    // Determine icon and color based on target model
                                    let Icon = ActivityIcon;
                                    let iconBg = "bg-gray-100 text-gray-500";
                                    let linkHref = "#";

                                    if (activity.targetModel === 'Product') {
                                        Icon = Package;
                                        iconBg = "bg-blue-100 text-blue-600";
                                        linkHref = `/products/${activity.targetId}`;
                                    } else if (activity.targetModel === 'DealerInquiry') {
                                        Icon = MessageSquare;
                                        iconBg = "bg-purple-100 text-purple-600";
                                        linkHref = `/inquiries`;
                                    }

                                    return (
                                        <div key={activity._id} className="relative group">
                                            {/* Timeline Node */}
                                            <div className={`absolute -left-[31px] flex h-8 w-8 items-center justify-center rounded-full ring-4 ring-white ${iconBg}`}>
                                                <Icon className="h-4 w-4" />
                                            </div>
                                            
                                            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-1">
                                                <div>
                                                    <p className="text-sm font-medium text-gray-900">
                                                        {activity.action}
                                                    </p>
                                                    <p className="text-sm text-gray-500 mt-0.5">
                                                        {activity.description}
                                                    </p>
                                                </div>
                                                <div className="flex items-center text-xs text-gray-400 whitespace-nowrap">
                                                    <Clock className="h-3 w-3 mr-1" />
                                                    {timeAgo}
                                                </div>
                                            </div>
                                            <Link 
                                                href={linkHref}
                                                className="inline-flex mt-2 text-xs font-medium text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity"
                                            >
                                                View details &rarr;
                                            </Link>
                                        </div>
                                    );
                                })}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
