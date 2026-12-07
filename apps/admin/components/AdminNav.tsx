'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { LayoutDashboard, Package, MessageSquare, Users, Settings, LogOut, FileText, Star, X } from 'lucide-react';
import Cookies from 'js-cookie';
import Logo from './Logo';

interface AdminNavProps {
    isMobileOpen: boolean;
    onCloseMobile: () => void;
}

export default function AdminNav({ isMobileOpen, onCloseMobile }: AdminNavProps) {
    const pathname = usePathname();
    const router = useRouter();
    const [isAdmin, setIsAdmin] = useState(false);

    useEffect(() => {
        const role = Cookies.get('role');
        if (role === 'admin') {
            setIsAdmin(true);
        }
    }, []);

    if (pathname === '/login') return null;

    const navItems = [
        { name: 'Dashboard', href: '/', icon: LayoutDashboard },
        { name: 'Products', href: '/products', icon: Package },
        { name: 'Inquiries', href: '/inquiries', icon: MessageSquare },
        { name: 'Brochures', href: '/brochures', icon: FileText },
        { name: 'Testimonials', href: '/testimonials', icon: Star },
        { name: 'Team', href: '/team', icon: Users },
        ...(isAdmin ? [{ name: 'Settings', href: '/settings', icon: Settings }] : []),
    ];

    const handleLogout = () => {
        Cookies.remove('token');
        Cookies.remove('role');
        router.push('/login');
    };

    const SidebarContent = () => (
        <div className="flex flex-col h-full bg-white text-slate-800 shadow-xl relative overflow-hidden border-r border-gray-200">
            {/* Subtle glow effect behind logo */}
            <div className="absolute top-0 left-0 w-full h-64 bg-green-500/5 blur-[80px] rounded-full pointer-events-none -translate-y-1/2"></div>

            {/* Header / Logo */}
            <div className="relative z-10 flex items-center p-6 mb-2">
                <Logo />
            </div>

            {/* Nav Items */}
            <nav className="relative z-10 flex-1 px-4 space-y-1.5 overflow-y-auto custom-scrollbar">
                <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-4 px-2 mt-2">Menu</div>
                
                {navItems.map((item, index) => {
                    const Icon = item.icon;
                    const isActive = pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href));
                    return (
                        <Link
                            key={item.name}
                            href={item.href}
                            onClick={onCloseMobile}
                            style={{ 
                                animationDelay: `${index * 75}ms`,
                                animationFillMode: 'both'
                            }}
                            className={`group flex items-center px-3 py-2.5 rounded-xl transition-all duration-300 font-medium ${
                                isMobileOpen ? 'animate-in slide-in-from-left-4 fade-in duration-300' : ''
                            } ${isActive
                                    ? 'bg-green-50 text-green-700 shadow-[inset_3px_0_0_0_#16a34a]'
                                    : 'text-gray-600 hover:bg-gray-50 hover:text-green-700'
                                }`}
                        >
                            <Icon className={`h-5 w-5 mr-3 transition-transform duration-300 ${isActive ? 'scale-110' : 'group-hover:scale-110'}`} />
                            {item.name}
                        </Link>
                    );
                })}
            </nav>

            {/* Bottom Logout Section */}
            <div className="relative z-10 p-4 mt-auto">
                <div className="bg-gray-50 rounded-2xl p-4 border border-gray-100">
                    <p className="text-xs text-gray-500 mb-3">Logged in as Administrator</p>
                    <button
                        onClick={handleLogout}
                        className="flex w-full items-center justify-center px-4 py-2 text-red-600 bg-red-50 hover:bg-red-100 rounded-xl transition-all duration-200 text-sm font-semibold border border-transparent"
                    >
                        <LogOut className="h-4 w-4 mr-2" />
                        Sign Out
                    </button>
                </div>
            </div>
        </div>
    );

    return (
        <>
            {/* Desktop Sidebar */}
            <aside className="hidden md:flex flex-col w-64 h-screen sticky top-0 z-40 bg-white">
                <SidebarContent />
            </aside>

            {/* Mobile Sidebar Overlay */}
            <div className={`fixed inset-0 z-50 flex md:hidden transition-all duration-300 ${isMobileOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}`}>
                <div
                    className={`fixed inset-0 bg-black/60 backdrop-blur-md transition-opacity duration-300 ${isMobileOpen ? 'opacity-100' : 'opacity-0'}`}
                    onClick={onCloseMobile}
                ></div>
                <div className={`relative flex-1 flex flex-col max-w-[280px] w-full bg-white transform transition-transform duration-300 ease-out ${isMobileOpen ? 'translate-x-0' : '-translate-x-full'}`}>
                    <div className="absolute top-4 right-4 z-50">
                        <button
                            className="flex items-center justify-center h-8 w-8 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-600 transition-colors"
                            onClick={onCloseMobile}
                        >
                            <X className="h-5 w-5" />
                        </button>
                    </div>
                    <SidebarContent />
                </div>
            </div>
        </>
    );
}
