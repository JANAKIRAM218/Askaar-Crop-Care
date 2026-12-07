'use client';

import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import AdminNav from "../components/AdminNav";
import TopHeader from "../components/TopHeader";
import { useState, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { ArrowUp } from "lucide-react";

// Define the fonts
const inter = Inter({ 
    subsets: ["latin"],
    variable: '--font-inter',
    display: 'swap'
});

const plusJakartaSans = Plus_Jakarta_Sans({ 
    subsets: ["latin"],
    variable: '--font-jakarta',
    display: 'swap'
});

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [showScrollTop, setShowScrollTop] = useState(false);
    const mainRef = useRef<HTMLElement>(null);
    const pathname = usePathname();
    const isLoginPage = pathname === '/login';

    const handleScroll = () => {
        if (mainRef.current && mainRef.current.scrollTop > 100) {
            setShowScrollTop(true);
        } else {
            setShowScrollTop(false);
        }
    };

    const scrollToTop = () => {
        mainRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
    };

    // Prevent body scroll when mobile menu is open
    useEffect(() => {
        if (isMobileMenuOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => { document.body.style.overflow = 'unset'; }
    }, [isMobileMenuOpen]);

    return (
        <html lang="en" className={`${inter.variable} ${plusJakartaSans.variable}`}>
            <head>
                <title>Askaar Crop Care - Admin Portal</title>
                <meta name="description" content="Administrative Dashboard for Askaar Crop Care" />
                <link rel="icon" href="/images/askaarfaviconlogo.jpg.png" />
            </head>
            {/* The base font is Inter, background is extremely light gray for contrast */}
            <body className={`font-sans bg-[#f8fafc] text-slate-900 antialiased selection:bg-green-200 selection:text-green-900`}>
                {isLoginPage ? (
                    children
                ) : (
                    <div className="flex h-screen overflow-hidden">
                        {/* Sidebar */}
                        <AdminNav 
                            isMobileOpen={isMobileMenuOpen} 
                            onCloseMobile={() => setIsMobileMenuOpen(false)} 
                        />

                        {/* Main Layout Area */}
                        <div className="flex-1 flex flex-col min-w-0 overflow-hidden relative">
                            <TopHeader onOpenMobileMenu={() => setIsMobileMenuOpen(true)} />
                            
                            {/* Main Content Area */}
                            <main 
                                ref={mainRef}
                                onScroll={handleScroll}
                                className="flex-1 overflow-y-auto p-4 md:p-8 scroll-smooth relative z-0"
                            >
                                <div className="max-w-7xl mx-auto w-full pb-12">
                                    {children}
                                </div>
                            </main>

                            {/* Scroll To Top Button */}
                            {showScrollTop && (
                                <button
                                    onClick={scrollToTop}
                                    className="fixed bottom-6 right-6 z-[100] p-3 bg-green-600 text-white rounded-full shadow-lg hover:bg-green-700 transition-all transform hover:scale-110 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 animate-in fade-in zoom-in duration-200"
                                    aria-label="Scroll to top"
                                >
                                    <ArrowUp className="w-5 h-5" />
                                </button>
                            )}
                        </div>
                    </div>
                )}
            </body>
        </html>
    );
}
