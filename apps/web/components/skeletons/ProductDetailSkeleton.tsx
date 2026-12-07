export default function ProductDetailSkeleton() {
    return (
        <div className="bg-white min-h-screen pt-32 sm:pt-40 pb-12 animate-pulse">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="lg:grid lg:grid-cols-2 lg:gap-x-8 lg:items-start">
                    {/* Image Gallery Skeleton */}
                    <div className="flex flex-col">
                        <div className="relative w-full h-96 rounded-lg overflow-hidden bg-gray-200 mb-4 relative">
                            <div className="absolute inset-0 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 animate-shimmer"></div>
                        </div>
                    </div>

                    {/* Product Info Skeleton */}
                    <div className="mt-10 px-4 sm:px-0 sm:mt-16 lg:mt-0">
                        <div className="flex justify-between items-center mb-4">
                            <div className="h-10 bg-gray-200 rounded w-2/3 relative overflow-hidden">
                                <div className="absolute inset-0 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 animate-shimmer"></div>
                            </div>
                            <div className="h-6 bg-gray-200 rounded-full w-24 relative overflow-hidden">
                                <div className="absolute inset-0 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 animate-shimmer"></div>
                            </div>
                        </div>

                        <div className="mt-6 space-y-4">
                            {[1, 2, 3, 4, 5].map(i => (
                                <div key={i} className="h-4 bg-gray-200 rounded w-full relative overflow-hidden">
                                    <div className="absolute inset-0 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 animate-shimmer"></div>
                                </div>
                            ))}
                        </div>

                        <div className="mt-8 border-t border-gray-100 pt-8">
                            <div className="h-5 bg-gray-200 rounded w-1/4 mb-4"></div>
                            <div className="space-y-2">
                                {[1, 2, 3].map(i => (
                                    <div key={i} className="h-4 bg-gray-200 rounded w-3/4 relative overflow-hidden">
                                        <div className="absolute inset-0 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 animate-shimmer"></div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="mt-10 flex gap-4">
                            <div className="flex-1 h-12 bg-gray-200 rounded-md relative overflow-hidden">
                                <div className="absolute inset-0 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 animate-shimmer"></div>
                            </div>
                            <div className="flex-1 h-12 bg-gray-200 rounded-md relative overflow-hidden">
                                <div className="absolute inset-0 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 animate-shimmer"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
