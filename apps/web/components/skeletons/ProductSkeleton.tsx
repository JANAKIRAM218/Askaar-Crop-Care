export default function ProductSkeleton() {
    return (
        <div className="bg-white rounded-3xl p-4 border border-gray-100 shadow-sm animate-pulse flex flex-col h-full">
            {/* Image Placeholder */}
            <div className="bg-gray-200 rounded-2xl aspect-square w-full mb-4 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 animate-shimmer" style={{ backgroundSize: '200% 100%' }}></div>
            </div>

            {/* Content placeholders */}
            <div className="flex-1 flex flex-col space-y-3">
                <div className="h-6 bg-gray-200 rounded-md w-3/4 relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 animate-shimmer"></div>
                </div>
                <div className="h-4 bg-gray-200 rounded-md w-full relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 animate-shimmer"></div>
                </div>
                <div className="h-4 bg-gray-200 rounded-md w-1/2 relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 animate-shimmer"></div>
                </div>

                {/* Button placeholder */}
                <div className="mt-auto pt-4">
                    <div className="h-10 bg-gray-200 rounded-xl w-full relative overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 animate-shimmer"></div>
                    </div>
                </div>
            </div>
        </div>
    );
}
