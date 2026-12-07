'use client';

import ProductSkeleton from '../../components/skeletons/ProductSkeleton';

export default function Loading() {
    return (
        <div className="bg-gray-50 min-h-screen pt-32 sm:pt-40 pb-20">
            {/* Background Pattern */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px] pointer-events-none" />

            <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header Skeleton */}
                <div className="text-center max-w-2xl mx-auto mb-12 animate-pulse">
                    <div className="h-10 bg-gray-200 rounded-lg w-2/3 mx-auto mb-4 relative overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 animate-shimmer" style={{ backgroundSize: '200% 100%' }}></div>
                    </div>
                    <div className="h-6 bg-gray-200 rounded-lg w-1/2 mx-auto relative overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 animate-shimmer" style={{ backgroundSize: '200% 100%' }}></div>
                    </div>
                </div>

                {/* Filter Skeleton (Pills) */}
                <div className="mb-10 flex gap-3 overflow-hidden pb-2 mx-auto justify-center">
                    {[1, 2, 3, 4, 5, 6].map((i) => (
                        <div key={i} className="h-10 w-24 bg-gray-200 rounded-full flex-shrink-0 animate-pulse relative overflow-hidden">
                            <div className="absolute inset-0 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 animate-shimmer" style={{ backgroundSize: '200% 100%' }}></div>
                        </div>
                    ))}
                </div>

                {/* Grid Skeleton */}
                <main>
                    <div className="mb-4 h-5 w-32 bg-gray-200 rounded animate-pulse relative overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 animate-shimmer" style={{ backgroundSize: '200% 100%' }}></div>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
                        {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                            <ProductSkeleton key={i} />
                        ))}
                    </div>
                </main>
            </div>
        </div>
    );
}
