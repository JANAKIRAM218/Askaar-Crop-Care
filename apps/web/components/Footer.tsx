'use client';

import Link from 'next/link';
import Image from 'next/image';
import { MapPin, Phone, Mail, Clock, ArrowRight, Leaf, Send } from 'lucide-react';

export default function Footer() {
    const currentYear = new Date().getFullYear();

    const quickLinks = [
        { name: 'Home', href: '/' },
        { name: 'About', href: '/about' },
        { name: 'Products', href: '/products' },
        { name: 'Testimonials', href: '/testimonials' },
        { name: 'Brochure', href: '/brochure' },
        { name: 'Contact', href: '/contact' },
    ];

    const solutions = [
        { name: 'Bio Pesticides', slug: 'bio-pesticides' },
        { name: 'Bio Fertilizers', slug: 'bio-fertilizers' },
        { name: 'Growth Promoters', slug: 'growth-promoters' },
        { name: 'Fungicides', slug: 'fungicides' },
        { name: 'Micronutrients', slug: 'micronutrients' },
    ];

    const socialLinks = [
        {
            name: 'Facebook',
            href: '#',
            hoverColor: 'hover:bg-[#1877F2] hover:border-[#1877F2]',
            icon: (
                <svg className="w-[18px] h-[18px]" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
            ),
        },
        {
            name: 'Instagram',
            href: '#',
            hoverColor: 'hover:bg-gradient-to-br hover:from-[#f09433] hover:via-[#e6683c] hover:to-[#bc1888] hover:border-transparent',
            icon: (
                <svg className="w-[18px] h-[18px]" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                </svg>
            ),
        },
        {
            name: 'X (Twitter)',
            href: '#',
            hoverColor: 'hover:bg-[#1DA1F2] hover:border-transparent',
            icon: (
                <svg className="w-[16px] h-[16px]" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
            ),
        },
        {
            name: 'YouTube',
            href: '#',
            hoverColor: 'hover:bg-[#FF0000] hover:border-[#FF0000]',
            icon: (
                <svg className="w-[18px] h-[18px]" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
            ),
        },
    ];

    return (
        <>
            <footer className="bg-[var(--brand-dark)] text-gray-300 relative overflow-hidden mt-0">
                {/* Grain Overlay */}
                <div className="grain-overlay opacity-30"></div>

                {/* Top SVG Wave Separator */}
                <div className="absolute top-0 left-0 w-full overflow-hidden leading-[0] z-[1]">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 120" preserveAspectRatio="none" className="relative block w-[calc(100%+1.3px)] h-[70px] sm:h-[80px]">
                        <defs>
                            <linearGradient id="footerWaveGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                                <stop offset="0%" stopColor="#166534" stopOpacity="0.3" />
                                <stop offset="50%" stopColor="#22c55e" stopOpacity="0.15" />
                                <stop offset="100%" stopColor="#166534" stopOpacity="0.3" />
                            </linearGradient>
                        </defs>
                        <path d="M0,64L48,58.7C96,53,192,43,288,48C384,53,480,75,576,80C672,85,768,75,864,64C960,53,1056,43,1152,42.7C1248,43,1344,53,1392,58.7L1440,64L1440,0L1392,0C1344,0,1248,0,1152,0C1056,0,960,0,864,0C768,0,672,0,576,0C480,0,384,0,288,0C192,0,96,0,48,0L0,0Z" fill="url(#footerWaveGrad)" />
                        <path d="M0,32L60,37.3C120,43,240,53,360,58.7C480,64,600,64,720,56C840,48,960,32,1080,26.7C1200,21,1320,27,1380,29.3L1440,32L1440,0L1380,0C1320,0,1200,0,1080,0C960,0,840,0,720,0C600,0,480,0,360,0C240,0,120,0,60,0L0,0Z" fill="#fafaf5" />
                    </svg>
                </div>

                {/* Decorative Glow Blurs */}
                <div className="absolute top-20 left-1/4 w-96 h-96 bg-green-900/20 rounded-full blur-[120px] pointer-events-none"></div>
                <div className="absolute bottom-20 right-1/4 w-80 h-80 bg-emerald-900/15 rounded-full blur-[100px] pointer-events-none"></div>

                {/* Main Footer Content */}
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-12 relative z-10">
                    
                    {/* Newsletter Callout */}
                    <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl p-8 md:p-10 mb-16 flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden group">
                        <div className="absolute inset-0 bg-gradient-to-r from-green-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                        <div className="md:w-1/2 relative z-10">
                            <h3 className="text-2xl font-bold text-white font-cinzel mb-2">Join Our Farmer Community</h3>
                            <p className="text-gray-400">Subscribe for the latest crop care tips, product updates, and seasonal farming advice.</p>
                        </div>
                        <div className="md:w-1/2 w-full relative z-10">
                            <form className="flex w-full relative" onSubmit={(e) => e.preventDefault()}>
                                <input 
                                    type="email" 
                                    placeholder="Enter your email address" 
                                    className="w-full bg-white/10 border border-white/20 rounded-full py-4 pl-6 pr-32 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
                                />
                                <button type="submit" className="absolute right-2 top-2 bottom-2 bg-green-600 hover:bg-green-500 text-white rounded-full px-6 font-semibold flex items-center gap-2 transition-colors">
                                    Subscribe <Send className="w-4 h-4" />
                                </button>
                            </form>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">

                        {/* Column 1: Brand */}
                        <div className="space-y-6 md:col-span-2 lg:col-span-1">
                            <div className="flex items-center gap-1 group">
                                <Image
                                    src="https://res.cloudinary.com/djgmc3zz7/image/upload/v1767611924/askaar_uploads/hmqncuysixmepqfhvoqh.png"
                                    alt="Askaar Logo"
                                    width={52}
                                    height={52}
                                    className="h-12 w-auto group-hover:scale-110 transition-transform duration-300"
                                />
                                <div className="flex flex-col leading-none">
                                    <span className="text-2xl font-bold text-white font-poppins tracking-tight">
                                        skaar
                                    </span>
                                    <span className="text-[10px] uppercase tracking-[0.25em] text-green-500/80 font-medium">
                                        crop care
                                    </span>
                                </div>
                            </div>
                            <p className="text-gray-400 leading-relaxed text-sm max-w-xs">
                                Empowering Indian farmers with sustainable, science-backed
                                bio-agricultural solutions since 2014. From seed to harvest,
                                we are your trusted partners in growth.
                            </p>

                            {/* Social Icons */}
                            <div className="flex gap-3 pt-1">
                                {socialLinks.map((social) => (
                                    <a
                                        key={social.name}
                                        href={social.href}
                                        aria-label={social.name}
                                        className={`h-10 w-10 rounded-full border border-white/10 bg-white/5 flex items-center justify-center text-gray-400 hover:text-white transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-green-500/10 ${social.hoverColor}`}
                                    >
                                        {social.icon}
                                    </a>
                                ))}
                            </div>
                        </div>

                        {/* Column 2: Quick Links */}
                        <div>
                            <h3 className="text-white font-bold text-lg mb-6 flex items-center gap-3 font-cinzel">
                                Quick Links
                                <span className="h-[2px] w-10 bg-gradient-to-r from-green-500 to-transparent rounded-full block"></span>
                            </h3>
                            <ul className="space-y-3">
                                {quickLinks.map((link) => (
                                    <li key={link.name}>
                                        <Link href={link.href} className="text-gray-400 hover:text-green-400 transition-all duration-300 flex items-center gap-2 group text-sm font-medium">
                                            <ArrowRight size={14} className="opacity-0 -ml-5 group-hover:opacity-100 group-hover:ml-0 transition-all duration-300 text-green-500" />
                                            {link.name}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Column 3: Our Solutions */}
                        <div>
                            <h3 className="text-white font-bold text-lg mb-6 flex items-center gap-3 font-cinzel">
                                Our Solutions
                                <span className="h-[2px] w-10 bg-gradient-to-r from-green-500 to-transparent rounded-full block"></span>
                            </h3>
                            <ul className="space-y-3">
                                {solutions.map((item) => (
                                    <li key={item.slug}>
                                        <Link href={`/products?category=${item.slug}`} className="text-gray-400 hover:text-green-400 transition-all duration-300 flex items-center gap-2 text-sm font-medium group">
                                            <Leaf size={14} className="text-green-800 group-hover:text-green-500 transition-colors duration-300" />
                                            {item.name}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Column 4: Contact Info */}
                        <div>
                            <h3 className="text-white font-bold text-lg mb-6 flex items-center gap-3 font-cinzel">
                                Contact Info
                                <span className="h-[2px] w-10 bg-gradient-to-r from-green-500 to-transparent rounded-full block"></span>
                            </h3>
                            <ul className="space-y-5">
                                <li className="flex items-start gap-3 text-sm group">
                                    <div className="mt-0.5 p-2 rounded-lg bg-white/5 group-hover:bg-green-500/20 group-hover:text-green-400 transition-colors border border-white/5">
                                        <MapPin className="text-green-500 flex-shrink-0" size={16} />
                                    </div>
                                    <span className="text-gray-400 leading-relaxed group-hover:text-gray-300 transition-colors">
                                        Sy. No. 160, Koheda Post,<br />
                                        Abdullapurmet (M), R.R. Dist.,<br />
                                        Hyderabad, Telangana - 501 511
                                    </span>
                                </li>
                                <li className="flex items-center gap-3 text-sm group">
                                    <div className="p-2 rounded-lg bg-white/5 group-hover:bg-green-500/20 group-hover:text-green-400 transition-colors border border-white/5">
                                        <Phone className="text-green-500 flex-shrink-0" size={16} />
                                    </div>
                                    <a href="tel:+919581023994" className="text-gray-400 hover:text-white transition-colors font-medium text-lg">
                                        +91 9581023994
                                    </a>
                                </li>
                                <li className="flex items-center gap-3 text-sm group">
                                    <div className="p-2 rounded-lg bg-white/5 group-hover:bg-green-500/20 group-hover:text-green-400 transition-colors border border-white/5">
                                        <Mail className="text-green-500 flex-shrink-0" size={16} />
                                    </div>
                                    <a href="mailto:info@askaarcropcare.in" className="text-gray-400 hover:text-white transition-colors">
                                        info@askaarcropcare.in
                                    </a>
                                </li>
                            </ul>
                        </div>
                    </div>

                    {/* Trust Banner */}
                    <div className="border-t border-white/10 pt-8 pb-8 mb-8">
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                            <div className="hidden sm:block h-px w-24 bg-gradient-to-r from-transparent to-[#d4a843]/50"></div>
                            <p className="text-center text-sm sm:text-lg font-bold tracking-widest font-cinzel text-[#d4a843] uppercase">
                                ✦ Trusted by 5000+ Farmers Across India ✦
                            </p>
                            <div className="hidden sm:block h-px w-24 bg-gradient-to-l from-transparent to-[#d4a843]/50"></div>
                        </div>
                    </div>

                    {/* Bottom Bar */}
                    <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                        <p className="text-gray-500 text-sm font-medium">
                            &copy; {currentYear} Askaar Crop Care. All rights reserved.
                        </p>
                        <div className="flex gap-6 text-sm text-gray-500 font-medium">
                            <Link href="/privacy" className="hover:text-green-400 transition-colors duration-300">Privacy Policy</Link>
                            <Link href="/terms" className="hover:text-green-400 transition-colors duration-300">Terms</Link>
                            <Link href="/sitemap" className="hover:text-green-400 transition-colors duration-300">Sitemap</Link>
                        </div>
                    </div>
                </div>
            </footer>

            {/* Floating WhatsApp Button */}
            <a
                href="https://wa.me/919581023994"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat on WhatsApp"
                className="fixed bottom-6 right-6 z-50 h-14 w-14 bg-[#25D366] rounded-full flex items-center justify-center shadow-lg shadow-green-500/30 hover:scale-110 hover:shadow-xl hover:shadow-green-500/40 transition-all duration-300 group"
            >
                <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-20 group-hover:opacity-40"></span>
                <svg className="w-7 h-7 text-white relative z-10" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
            </a>
        </>
    );
}
