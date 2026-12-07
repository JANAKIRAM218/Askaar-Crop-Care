'use client';

import Link from 'next/link';
import { Filter } from 'lucide-react';
import CategoryFilter from '../../components/CategoryFilter';
import ProductCard from '../../components/ProductCard';
import { useLanguage } from '../../context/LanguageContext';

export default function ProductsClient({
    products,
    currentCategory,
    categories: initialCategories
}: {
    products: any[],
    currentCategory: string,
    categories: any[]
}) {
    const { t } = useLanguage();

    const categories = [
        { name: t('categories.all'), slug: '' },
        { name: t('categories.growth-promoters'), slug: 'growth-promoters' },
        { name: t('categories.bio-pesticides'), slug: 'bio-pesticides' },
        { name: t('categories.bio-fertilizers'), slug: 'bio-fertilizers' },
        { name: t('categories.fungicides'), slug: 'fungicides' },
        { name: t('categories.micronutrients'), slug: 'micronutrients' },
    ];

    return (
        <div className="bg-gray-50 min-h-screen pt-32 sm:pt-40 pb-20">
            {/* Background Pattern */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px] pointer-events-none" />

            <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="text-center max-w-2xl mx-auto mb-12">
                    <h1 className="text-3xl md:text-4xl font-bold text-gray-900 tracking-tight mb-4">
                        {categories.find(c => c.slug === currentCategory)?.name || t('products.title')}
                    </h1>
                    <p className="text-gray-500 text-lg">
                        Explore our premium range of crop care solutions designed for maximum yield.
                    </p>
                </div>

                {/* Top Filter Bar */}
                <div className="mb-10 sticky top-20 z-30 bg-gray-50/80 backdrop-blur-md py-4 -mx-4 px-4 sm:mx-0 sm:px-0 sm:rounded-2xl transition-all">
                    <CategoryFilter categories={categories} currentCategory={currentCategory} />
                </div>

                {/* Product Grid */}
                <main>
                    <div className="mb-4 flex justify-between items-center text-sm text-gray-500 font-medium px-2">
                        <span>Showing {products.length} products</span>
                    </div>

                    {products.length > 0 ? (
                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
                            {products.map((product: any) => (
                                <ProductCard key={product._id} product={product} />
                            ))}
                        </div>
                    ) : (
                        <div className="bg-white p-16 rounded-3xl shadow-sm border border-gray-100 text-center">
                            <div className="text-gray-300 mb-6">
                                <Filter size={64} className="mx-auto opacity-50" />
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-2">{t('products.noProducts')}</h3>
                            <p className="text-gray-500 mb-8">
                                {t('products.filter')}
                            </p>
                            <Link
                                href="/products"
                                className="inline-flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-full text-white bg-green-600 hover:bg-green-700 transition-all duration-300 shadow-lg shadow-green-600/20 hover:shadow-green-600/40"
                            >
                                {t('products.viewAll')}
                            </Link>
                        </div>
                    )}
                </main>
            </div>
        </div>
    );
}
