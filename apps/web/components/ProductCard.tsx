'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useLanguage } from '../context/LanguageContext';

interface Product {
    _id: string;
    name: any; // Localized object
    slug: string;
    shortDescription: any; // Localized object
    images: { url: string; alt: string }[];
    category: string;
}

export default function ProductCard({ product }: { product: Product }) {
    const { trans } = useLanguage();

    return (
        <div className="group bg-white rounded-3xl shadow-[0_2px_15px_-3px_rgba(0,0,0,0.07),0_10px_20px_-2px_rgba(0,0,0,0.04)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] border border-gray-100 overflow-hidden transition-all duration-300 hover:-translate-y-1 flex flex-col h-full relative">

            {/* Image Container with Unique Inner Shadow Frame */}
            <div className="relative aspect-square w-full bg-gray-50 overflow-hidden">
                <Image
                    src={product.images[0]?.url || '/placeholder.jpg'}
                    alt={`${trans(product.name)} - Askaar Crop Care Product`}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                />

                {/* Requested Unique Inner Bottom Shadow Frame */}
                <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/60 to-transparent z-10 pointer-events-none opacity-80 group-hover:opacity-100 transition-opacity duration-300" />

                {/* Category Badge */}
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full shadow-sm z-20">
                    <span className="text-[10px] font-bold text-gray-900 uppercase tracking-wider">
                        {product.category}
                    </span>
                </div>
            </div>

            {/* Content info */}
            <div className="p-5 flex flex-col flex-grow">
                <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-1 group-hover:text-green-700 transition-colors">
                    {trans(product.name)}
                </h3>
                <p className="text-gray-500 text-sm mb-4 line-clamp-2 leading-relaxed">
                    {trans(product.shortDescription)}
                </p>

                <div className="mt-auto">
                    <Link
                        href={`/products/${product.slug}`}
                        className="group/btn flex items-center justify-center w-full bg-gray-50 hover:bg-green-600 text-gray-900 hover:text-white border border-gray-200 hover:border-transparent py-2 px-3 text-xs sm:py-3 sm:px-4 sm:text-sm font-semibold rounded-xl transition-all duration-300"
                    >
                        <span>View Details</span>
                        <svg className="w-3 h-3 sm:w-4 sm:h-4 ml-1 sm:ml-2 transform group-hover/btn:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                        </svg>
                    </Link>
                </div>
            </div>
        </div>
    );
}
