'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { ChevronDown, Globe, Menu, X, Leaf, Bug, Sprout, FlaskConical, Droplets, ArrowRight, Phone, Mail, MapPin, Home, ChevronRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { cn } from '@/utils/cn';

export default function Navbar() {
    const [isProductsOpen, setIsProductsOpen] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isMobileProductsOpen, setIsMobileProductsOpen] = useState(false);

    const [isScrolled, setIsScrolled] = useState(false);
    const { language, setLanguage, t } = useLanguage();
    const pathname = usePathname();

    const isHomePage = pathname === '/';

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        setIsMobileMenuOpen(false);
        setIsMobileProductsOpen(false);
    }, [pathname]);

    useEffect(() => {
        if (isMobileMenuOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => { document.body.style.overflow = 'unset'; };
    }, [isMobileMenuOpen]);

    const categories = [
        { name: t('categories.growth-promoters'), slug: 'growth-promoters', icon: Sprout, desc: 'Boost plant growth naturally' },
        { name: t('categories.bio-pesticides'), slug: 'bio-pesticides', icon: Bug, desc: 'Organic pest management' },
        { name: t('categories.bio-fertilizers'), slug: 'bio-fertilizers', icon: Leaf, desc: 'Enrich soil & nutrition' },
        { name: t('categories.fungicides'), slug: 'fungicides', icon: FlaskConical, desc: 'Protect against diseases' },
        { name: t('categories.micronutrients'), slug: 'micronutrients', icon: Droplets, desc: 'Essential trace elements' },
    ];

    const isActive = (path: string) => pathname === path;

    // Desktop: Full-width sticky. On scroll, shrinks with blur+shadow
    const desktopNavClass = isScrolled
        ? 'bg-white/95 backdrop-blur-xl border-b border-gray-100 shadow-sm py-3'
        : 'bg-white border-b border-transparent shadow-sm py-4';

    const desktopTextClass = 'text-gray-700 hover:text-green-700';
    const desktopActiveClass = 'text-green-700 font-bold';
    const logoTextClass = 'text-gray-900';

    // Helper for breadcrumbs
    const getPageTitle = (path: string) => {
        if (path.startsWith('/about')) return t('nav.about');
        if (path.startsWith('/products')) return t('nav.products');
        if (path.startsWith('/testimonials')) return t('nav.testimonials');
        if (path.startsWith('/brochure')) return t('nav.brochure');
        if (path.startsWith('/contact')) return t('nav.contact');
        if (path.startsWith('/admin')) return 'Admin';
        return path.split('/')[1] || 'Page';
    };

    return (
        <>
            {/* Precise Spacers to prevent fixed navbar from covering content */}
            <div className="md:hidden h-[88px] w-full" aria-hidden="true" />
            <div className={cn(
                "hidden md:block w-full transition-all duration-300",
                isHomePage ? "h-[116px]" : "h-[156px]"
            )} aria-hidden="true" />

            {/* ===== DESKTOP NAVBAR WRAPPER ===== */}
            <header className="hidden md:block fixed top-0 left-0 right-0 w-full z-50 transition-all duration-500 ease-out">
                {/* TOP CONTACT BAR */}
                <div className={cn(
                    "w-full bg-[#1b2b23] text-gray-300 text-xs transition-all duration-300",
                    isScrolled ? "h-0 opacity-0 overflow-hidden" : "h-9 opacity-100 flex items-center"
                )}>
                    <div className="max-w-7xl mx-auto w-full px-6 lg:px-8 flex justify-between items-center">
                        <div className="flex items-center gap-6">
                            <span className="flex items-center gap-2 hover:text-white transition-colors cursor-pointer">
                                <Phone className="w-3.5 h-3.5" /> +91 95810 23994
                            </span>
                            <span className="flex items-center gap-2 hover:text-white transition-colors cursor-pointer">
                                <Mail className="w-3.5 h-3.5" /> askaarcropcare@gmail.com
                            </span>
                        </div>
                        <div className="flex items-center gap-2 text-gray-400">
                            <MapPin className="w-3.5 h-3.5" /> Hyderabad, Telangana - 500 018
                        </div>
                    </div>
                </div>

                {/* MAIN NAVBAR */}
                <nav className={cn(
                    "w-full relative transition-all duration-500 ease-out",
                    desktopNavClass
                )}>
                    {/* Subtle top gradient line */}
                    {(isScrolled || !isHomePage) && (
                        <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-green-500/30 to-transparent" />
                    )}

                    <div className="max-w-7xl mx-auto px-6 lg:px-8">
                        <div className="flex justify-between items-center h-12">
                            {/* Logo */}
                            <Link href="/" className="flex-shrink-0 flex items-center gap-1.5 group">
                                <Image
                                    src="https://res.cloudinary.com/dje6kfwo1/image/upload/v1767189127/aletter_vksj3p.png"
                                    alt="Askaar Crop Care Logo"
                                    width={36}
                                    height={36}
                                    className="h-8 w-8 transition-transform duration-300 group-hover:scale-110"
                                />
                                <span className={cn("text-2xl font-poppins font-bold transition-colors -ml-0.5", logoTextClass)}>
                                    skaar
                                </span>
                            </Link>

                            {/* Center Navigation Links */}
                            <div className="flex items-center gap-1">
                                <Link href="/" className={cn(
                                    "px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300",
                                    isActive('/') ? desktopActiveClass : desktopTextClass
                                )}>
                                    {t('nav.home')}
                                </Link>

                                <Link href="/about" className={cn(
                                    "px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300",
                                    isActive('/about') ? desktopActiveClass : desktopTextClass
                                )}>
                                    {t('nav.about')}
                                </Link>

                                {/* Products Mega Menu */}
                                <div
                                    className="relative"
                                    onMouseEnter={() => setIsProductsOpen(true)}
                                    onMouseLeave={() => setIsProductsOpen(false)}
                                >
                                    <button className={cn(
                                        "flex items-center gap-1 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300",
                                        pathname.startsWith('/products') ? desktopActiveClass : desktopTextClass
                                    )}>
                                        {t('nav.products')}
                                        <ChevronDown className={cn(
                                            "h-3.5 w-3.5 transition-transform duration-300",
                                            isProductsOpen && "rotate-180"
                                        )} />
                                    </button>

                                    {/* Mega Menu Dropdown */}
                                    <div className={cn(
                                        "absolute left-1/2 -translate-x-1/2 mt-2 w-[520px] rounded-2xl overflow-hidden transition-all duration-300 ease-out",
                                        "bg-white shadow-2xl shadow-black/15 border border-gray-100",
                                        isProductsOpen ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible -translate-y-3'
                                    )}>
                                        {/* Green gradient header */}
                                        <div className="bg-gradient-to-r from-green-800 to-green-600 px-6 py-4">
                                            <p className="text-white font-semibold text-sm">Our Product Range</p>
                                            <p className="text-green-100 text-xs mt-0.5">Premium bio-organic crop care solutions</p>
                                        </div>

                                        <div className="p-4 grid grid-cols-2 gap-2">
                                            {categories.map((category) => {
                                                const Icon = category.icon;
                                                return (
                                                    <Link
                                                        key={category.slug}
                                                        href={`/products?category=${category.slug}`}
                                                        className="flex items-start gap-3 p-3 rounded-xl hover:bg-green-50 transition-all duration-200 group/item"
                                                    >
                                                        <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center text-green-700 group-hover/item:bg-green-600 group-hover/item:text-white transition-colors duration-200">
                                                            <Icon className="h-5 w-5" />
                                                        </div>
                                                        <div>
                                                            <p className="text-sm font-semibold text-gray-900 group-hover/item:text-green-700 transition-colors">{category.name}</p>
                                                            <p className="text-xs text-gray-500 mt-0.5">{category.desc}</p>
                                                        </div>
                                                    </Link>
                                                );
                                            })}
                                        </div>

                                        {/* View All link */}
                                        <div className="border-t border-gray-100 px-6 py-3">
                                            <Link
                                                href="/products"
                                                className="flex items-center gap-2 text-sm font-semibold text-green-700 hover:text-green-800 transition-colors"
                                            >
                                                {t('nav.allProducts')}
                                                <ArrowRight className="h-4 w-4" />
                                            </Link>
                                        </div>
                                    </div>
                                </div>

                                <Link href="/testimonials" className={cn(
                                    "px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300",
                                    isActive('/testimonials') ? desktopActiveClass : desktopTextClass
                                )}>
                                    {t('nav.testimonials')}
                                </Link>

                                <Link href="/brochure" className={cn(
                                    "px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300",
                                    isActive('/brochure') ? desktopActiveClass : desktopTextClass
                                )}>
                                    {t('nav.brochure')}
                                </Link>
                            </div>

                            {/* Right CTA */}
                            <Link
                                href="/contact"
                                className="relative px-6 py-2.5 text-sm font-semibold text-white rounded-full overflow-hidden transition-all duration-300 hover:shadow-lg hover:shadow-green-500/25 group"
                            >
                                <span className="absolute inset-0 bg-gradient-to-r from-green-700 to-green-500 transition-all duration-300 group-hover:from-green-600 group-hover:to-green-400" />
                                <span className="relative flex items-center gap-1.5">
                                    Get a Quote
                                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                                </span>
                            </Link>
                        </div>
                    </div>
                </nav>

                {/* BOTTOM BREADCRUMB BAR */}
                {!isHomePage && (
                    <div className={cn(
                        "w-full bg-[#f4fcf6]/95 backdrop-blur-md border-b border-green-100 py-2.5 transition-all duration-300",
                        isScrolled ? "hidden" : "block"
                    )}>
                        <div className="max-w-7xl mx-auto px-6 lg:px-8">
                            <div className="flex items-center gap-2 text-[13px] font-medium text-gray-500">
                                <Link href="/" className="flex items-center gap-1.5 hover:text-green-700 transition-colors">
                                    <Home className="w-3.5 h-3.5 mb-0.5" /> {t('nav.home')}
                                </Link>
                                <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
                                <span className="text-green-800 font-semibold capitalize">
                                    {getPageTitle(pathname)}
                                </span>
                            </div>
                        </div>
                    </div>
                )}
            </header>

            {/* ===== MOBILE NAVBAR ===== */}
            <nav className={cn(
                "md:hidden fixed left-0 right-0 mx-auto z-50 transition-all duration-500 ease-in-out",
                isMobileMenuOpen
                    ? 'top-0 w-full bg-white shadow-none border-none py-4'
                    : 'top-2 w-[95%] max-w-7xl rounded-full bg-white/95 backdrop-blur-xl border border-gray-100 shadow-xl shadow-black/5 py-2'
            )}>
                <div className="max-w-7xl mx-auto px-4 sm:px-6">
                    <div className="flex justify-between items-center h-14">
                        {/* Logo */}
                        <Link href="/" className={cn("flex-shrink-0 flex items-center gap-2 z-50 transition-opacity duration-300", isMobileMenuOpen ? "opacity-0 pointer-events-none" : "opacity-100")}>
                            <Image
                                src="https://res.cloudinary.com/dje6kfwo1/image/upload/v1767189127/aletter_vksj3p.png"
                                alt="Askaar Crop Care Logo"
                                width={32}
                                height={32}
                                className="h-7 w-7 shadow-sm"
                            />
                            <span className={cn("text-lg font-poppins font-bold transition-colors -ml-1 text-2xl text-gray-900")}>
                                skaar
                            </span>
                        </Link>

                        {/* Mobile Menu Button */}
                        <button
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            className="p-2 rounded-md focus:outline-none transition-colors z-50 text-gray-900"
                            aria-label="Toggle menu"
                        >
                            <div className="flex flex-col gap-1.5 w-6">
                                <span className={cn("block w-full h-0.5 bg-current transition-all duration-300 origin-center", isMobileMenuOpen && "translate-y-2 rotate-45 bg-gray-800")} />
                                <span className={cn("block w-full h-0.5 bg-current transition-all duration-300", isMobileMenuOpen && "opacity-0")} />
                                <span className={cn("block w-full h-0.5 bg-current transition-all duration-300 origin-center", isMobileMenuOpen && "-translate-y-2 -rotate-45 bg-gray-800")} />
                            </div>
                        </button>
                    </div>
                </div>
            </nav>

            {/* Full-Screen Mobile Menu Modal */}
            <div className={cn(
                "md:hidden fixed inset-0 z-40 bg-white/70 backdrop-blur-xl supports-[backdrop-filter]:bg-white/40 transition-all duration-500 ease-in-out",
                isMobileMenuOpen ? "opacity-100 visible" : "opacity-0 invisible pointer-events-none"
            )}>
                {/* Animated Background Pattern */}
                <div className="absolute inset-0 opacity-5">
                    <div className="absolute top-0 left-0 w-64 h-64 bg-green-500 rounded-full blur-3xl"></div>
                    <div className="absolute bottom-0 right-0 w-64 h-64 bg-green-400 rounded-full blur-3xl"></div>
                </div>

                {/* Content Container */}
                <div className="relative h-full flex flex-col">
                    {/* Logo Section at Top */}
                    <div className="pt-20 pb-8 px-8 text-center border-b border-green-100">
                        <div className="flex items-center justify-center gap-3 mb-2">
                            <Image
                                src="https://res.cloudinary.com/dje6kfwo1/image/upload/v1767189127/aletter_vksj3p.png"
                                alt="Askaar Crop Care Logo"
                                width={56}
                                height={56}
                                className="h-10 w-10 shadow-lg"
                            />
                            <span className="text-3xl font-poppins font-bold text-gray-800 -ml-1">
                                skaar
                            </span>
                        </div>
                        <p className="text-sm text-gray-600 mt-2">Premium Crop Care Solutions</p>
                    </div>

                    {/* Navigation Links - Centered */}
                    <div className="flex-1 flex items-center justify-center overflow-y-auto py-8">
                        <div className="w-full max-w-md px-8 space-y-2">
                            <Link href="/" className="block text-center py-4 text-xl font-semibold text-gray-800 hover:text-green-600 hover:bg-white/50 rounded-xl transition-all duration-300 transform hover:scale-105">
                                {t('nav.home')}
                            </Link>

                            <Link href="/about" className="block text-center py-4 text-xl font-semibold text-gray-800 hover:text-green-600 hover:bg-white/50 rounded-xl transition-all duration-300 transform hover:scale-105">
                                {t('nav.about')}
                            </Link>

                            {/* Products Dropdown */}
                            <div className="space-y-2">
                                <button
                                    onClick={() => setIsMobileProductsOpen(!isMobileProductsOpen)}
                                    className="w-full flex items-center justify-center gap-2 py-4 text-xl font-semibold text-gray-800 hover:text-green-600 hover:bg-white/50 rounded-xl transition-all duration-300"
                                >
                                    <span>{t('nav.products')}</span>
                                    <ChevronDown className={cn(
                                        "h-5 w-5 transition-transform duration-300",
                                        isMobileProductsOpen && "rotate-180"
                                    )} />
                                </button>

                                <div className={cn(
                                    "overflow-hidden transition-all duration-500 ease-in-out",
                                    isMobileProductsOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                                )}>
                                    <div className="bg-white/40 backdrop-blur-sm rounded-xl p-4 space-y-2">
                                        {categories.map((category) => (
                                            <Link
                                                key={category.slug}
                                                href={`/products?category=${category.slug}`}
                                                className="block text-center py-2 text-base text-gray-700 hover:text-green-600 hover:bg-white/60 rounded-lg transition-all duration-200"
                                            >
                                                {category.name}
                                            </Link>
                                        ))}
                                        <Link
                                            href="/products"
                                            className="block text-center py-2 text-base text-green-700 font-bold hover:bg-white/60 rounded-lg transition-all duration-200"
                                        >
                                            {t('nav.allProducts')}
                                        </Link>
                                    </div>
                                </div>
                            </div>

                            <Link href="/testimonials" className="block text-center py-4 text-xl font-semibold text-gray-800 hover:text-green-600 hover:bg-white/50 rounded-xl transition-all duration-300 transform hover:scale-105">
                                {t('nav.testimonials')}
                            </Link>

                            <Link href="/brochure" className="block text-center py-4 text-xl font-semibold text-gray-800 hover:text-green-600 hover:bg-white/50 rounded-xl transition-all duration-300 transform hover:scale-105">
                                {t('nav.brochure')}
                            </Link>

                            <Link href="/contact" className="block text-center py-4 text-xl font-semibold text-gray-800 hover:text-green-600 hover:bg-white/50 rounded-xl transition-all duration-300 transform hover:scale-105">
                                {t('nav.contact')}
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
