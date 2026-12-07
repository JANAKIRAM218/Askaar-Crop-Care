'use client';

import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useRef, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';

interface Category {
    name: string;
    slug: string;
}

export default function CategoryFilter({
    categories,
    currentCategory
}: {
    categories: Category[],
    currentCategory: string
}) {
    const router = useRouter();
    const scrollContainerRef = useRef<HTMLDivElement>(null);
    const { t } = useLanguage();

    return (
        <div className="w-full">
            <div
                ref={scrollContainerRef}
                className="flex items-center gap-3 overflow-x-auto pb-2 scrollbar-hide px-1"
                style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
                {categories.map((cat) => {
                    const isActive = (currentCategory === cat.slug) || (!currentCategory && !cat.slug);

                    return (
                        <Link
                            key={cat.name}
                            href={cat.slug ? `/products?category=${cat.slug}` : '/products'}
                            className={`
                                flex-shrink-0 px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 border
                                ${isActive
                                    ? 'bg-green-600 text-white border-green-600 shadow-md shadow-green-600/20 scale-105'
                                    : 'bg-white text-gray-600 border-gray-200 hover:border-green-500 hover:text-green-600 hover:bg-green-50'
                                }
                            `}
                        >
                            {cat.name}
                        </Link>
                    );
                })}
            </div>
        </div>
    );
}
