import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';

async function getProduct(slug: string) {
    try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1'}/products/${slug}`, {
            next: { revalidate: 60 },
        });
        if (!res.ok) return null;
        return res.json();
    } catch (e) {
        return null;
    }
}

export default async function ProductPage({ params }: { params: { slug: string } }) {
    const product = await getProduct(params.slug);

    if (!product) {
        notFound();
    }

    return (
        <div className="bg-white min-h-screen pt-32 sm:pt-40 pb-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="lg:grid lg:grid-cols-2 lg:gap-x-8 lg:items-start">
                    {/* Image Gallery */}
                    <div className="flex flex-col">
                        <div className="relative w-full h-96 rounded-lg overflow-hidden bg-gray-100 mb-4">
                            <Image
                                src={product.images[0]?.url || '/placeholder.jpg'}
                                alt={product.name.en}
                                fill
                                className="object-cover object-center"
                            />
                        </div>
                    </div>

                    {/* Product Info */}
                    <div className="mt-10 px-4 sm:px-0 sm:mt-16 lg:mt-0">
                        <div className="flex justify-between items-center mb-4">
                            <h1 className="text-3xl font-extrabold tracking-tight text-gray-900">{product.name.en}</h1>
                            <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800">
                                {product.category}
                            </span>
                        </div>

                        <div className="mt-6">
                            <h3 className="sr-only">Description</h3>
                            <div className="text-base text-gray-700 space-y-6" dangerouslySetInnerHTML={{ __html: product.fullDescription.en }} />
                        </div>

                        <div className="mt-8 border-t border-gray-200 pt-8">
                            <h3 className="text-sm font-medium text-gray-900">Key Benefits</h3>
                            <ul className="mt-4 pl-4 list-disc space-y-2">
                                {product.benefits.en.map((benefit: string, idx: number) => (
                                    <li key={idx} className="text-sm text-gray-600">{benefit}</li>
                                ))}
                            </ul>
                        </div>

                        {product.targetCrops?.en?.length > 0 && (
                            <div className="mt-8 border-t border-gray-200 pt-8">
                                <h3 className="text-sm font-medium text-gray-900">Used For</h3>
                                <div className="mt-4 flex flex-wrap gap-2">
                                    {product.targetCrops.en.map((crop: string, idx: number) => (
                                        <span key={idx} className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-50 text-green-700 border border-green-100">
                                            {crop}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        )}

                        <div className="mt-8 border-t border-gray-200 pt-8">
                            <h3 className="text-sm font-medium text-gray-900">Available Sizes</h3>
                            <div className="mt-4 flex gap-2">
                                {product.availableSizes.map((size: string) => (
                                    <span key={size} className="inline-flex items-center px-3 py-1 rounded-md text-sm font-medium bg-gray-100 text-gray-800">
                                        {size}
                                    </span>
                                ))}
                            </div>
                        </div>

                        <div className="mt-10 flex gap-4">
                            <Link
                                href={`/contact?product=${product.slug}`}
                                className="flex-1 bg-green-600 border border-transparent rounded-md py-3 px-8 flex items-center justify-center text-base font-medium text-white hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
                            >
                                Inquire About This Product
                            </Link>
                            {product.brochureUrl && (
                                <a
                                    href={product.brochureUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex-1 bg-white border border-gray-300 rounded-md py-3 px-8 flex items-center justify-center text-base font-medium text-gray-700 hover:bg-gray-50"
                                >
                                    Download Brochure
                                </a>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* Testimonials Sections */}
            {product.testimonials && product.testimonials.length > 0 && (() => {
                const farmers = product.testimonials.filter((t: any) => t.role === 'farmer');
                const dealers = product.testimonials.filter((t: any) => t.role === 'dealer');
                const employees = product.testimonials.filter((t: any) => t.role === 'employee');

                const renderTestimonialCard = (t: any) => {
                    // Helper to get localized content safely
                    const getContent = (obj: any) => {
                        if (typeof obj === 'string') return obj;
                        return obj?.en || '';
                    };

                    return (
                        <div key={t._id} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex flex-col h-full hover:shadow-md transition-shadow">
                            <div className="flex items-center gap-4 mb-4">
                                <div className="relative w-12 h-12 rounded-full overflow-hidden bg-gray-100 flex-shrink-0">
                                    {/* Use mediaUrl if it's not explicitly a video, or fallback to placeholder */}
                                    {t.mediaUrl && t.mediaType !== 'video' && t.mediaUrl !== 'image' && t.mediaUrl !== 'null' ? (
                                        <Image
                                            src={t.mediaUrl}
                                            alt={t.name}
                                            fill
                                            className="object-cover"
                                            sizes="48px"
                                        />
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center bg-green-50 text-green-600 font-bold text-lg">
                                            {t.name?.charAt(0) || 'U'}
                                        </div>
                                    )}
                                </div>
                                <div className="min-w-0">
                                    <h4 className="font-semibold text-gray-900 truncate">{t.name || t.farmerName?.en}</h4>
                                    <p className="text-sm text-gray-500 truncate">{getContent(t.location)}</p>
                                </div>
                            </div>

                            {t.mediaUrl && t.mediaUrl !== 'image' && t.mediaUrl !== 'null' && (
                                <div className="mt-4 rounded-xl overflow-hidden bg-gray-100">
                                    {t.mediaType === 'video' ? (
                                        <video src={t.mediaUrl} controls className="w-full h-full object-cover" />
                                    ) : (
                                        <div className="relative w-full h-48">
                                            <Image
                                                src={t.mediaUrl}
                                                alt={`${t.name}'s field`}
                                                fill
                                                className="object-cover"
                                            />
                                        </div>
                                    )}
                                </div>
                            )}

                            <p className="text-gray-600 mb-4 flex-grow italic line-clamp-4">"{getContent(t.content || t.message)}"</p>

                            {t.role !== 'employee' && (
                                <div className="mt-auto pt-4 border-t border-gray-100 flex justify-between items-center text-sm text-gray-500">
                                    <span className="capitalize">{t.role}</span>
                                    {t.rating && (
                                        <div className="flex text-yellow-400">
                                            {[...Array(t.rating)].map((_, i) => (
                                                <svg key={i} className="w-4 h-4 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>
                    );
                };

                return (
                    <div className="space-y-24 mt-24">
                        {farmers.length > 0 && (
                            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                                <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center capitalize">
                                    Farmers review on <span className="text-green-600">{product.name.en}</span>
                                </h2>
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                                    {farmers.map(renderTestimonialCard)}
                                </div>
                            </div>
                        )}

                        {employees.length > 0 && (
                            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                                <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center capitalize">
                                    <span className="text-green-600">{product.name.en}</span> review from Our Team Field report
                                </h2>
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                                    {employees.map(renderTestimonialCard)}
                                </div>
                            </div>
                        )}

                        {dealers.length > 0 && (
                            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                                <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center capitalize">
                                    Dealer's take on <span className="text-green-600">{product.name.en}</span>
                                </h2>
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                                    {dealers.map(renderTestimonialCard)}
                                </div>
                            </div>
                        )}
                    </div>
                );
            })()}
        </div>
    );
}
