'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Download, Eye, X } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

export default function BrochurePage() {
    const { t } = useLanguage();
    const [isViewOpen, setIsViewOpen] = useState(false);

    // Brochure data with Google Drive links
    const brochure = {
        title: 'Askaar Crop Care Product Catalog',
        // Google Drive File ID: 1_EHWUQ4ZNN1uYjN4U5x6TpYOdywGKXqb
        fileUrl: 'https://drive.google.com/uc?export=download&id=1_EHWUQ4ZNN1uYjN4U5x6TpYOdywGKXqb', // Direct download link
        previewUrl: 'https://drive.google.com/file/d/1_EHWUQ4ZNN1uYjN4U5x6TpYOdywGKXqb/preview', // Preview link for iframe
    };

    return (
        <div className="bg-green-50/30 min-h-screen flex flex-col items-center justify-center pt-24 pb-12 px-4 sm:px-6 lg:px-8">

            {/* Page Header */}
            <div className="text-center max-w-3xl mx-auto mb-12">
                <h1 className="text-3xl md:text-4xl font-bold text-green-800 mb-4">
                    Product Catalog
                </h1>
                <p className="text-gray-600 text-lg">
                    Browse our comprehensive product catalog to learn more about our complete range of agricultural
                    solutions, specifications, and recommended usage instructions.
                </p>
            </div>

            {/* Main Card */}
            <div className="bg-white rounded-2xl shadow-xl w-full max-w-5xl overflow-hidden">
                <div className="p-8 md:p-12">

                    {/* Company Logo Space */}
                    <div className="flex justify-center mb-12">
                        <Image
                            src="https://res.cloudinary.com/dje6kfwo1/image/upload/v1767354980/askaarmainlogo_rv32a0.png"
                            alt="Askaar Crop Care Logo"
                            width={120}
                            height={120}
                            className="h-24 w-auto object-contain"
                        />
                        {/* Note: Replace the above div with an <Image /> component when the actual logo file is available 
                 Example: <Image src="/logo.png" alt="Askaar Logo" width={80} height={80} />
             */}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">

                        {/* Download Option */}
                        <div className="bg-green-50 rounded-xl p-8 text-center flex flex-col items-center hover:shadow-md transition-shadow">
                            <div className="h-16 w-16 bg-white rounded-full flex items-center justify-center text-green-600 mb-6 shadow-sm">
                                <Download size={32} />
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-3">Download Catalog</h3>
                            <p className="text-gray-600 mb-8 text-sm leading-relaxed">
                                Get our complete product catalog in PDF format to browse offline at your convenience.
                            </p>
                            <a
                                href={brochure.fileUrl}
                                className="mt-auto bg-green-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all"
                            >
                                Download PDF
                            </a>
                        </div>

                        {/* View Online Option */}
                        <div className="bg-green-50 rounded-xl p-8 text-center flex flex-col items-center hover:shadow-md transition-shadow">
                            <div className="h-16 w-16 bg-white rounded-full flex items-center justify-center text-green-600 mb-6 shadow-sm">
                                <Eye size={32} />
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-3">View Online</h3>
                            <p className="text-gray-600 mb-8 text-sm leading-relaxed">
                                View our catalog directly in your browser without downloading.
                            </p>
                            <button
                                onClick={() => setIsViewOpen(true)}
                                className="mt-auto bg-white text-green-700 border border-green-200 px-8 py-3 rounded-lg font-semibold hover:bg-green-50 transition-colors shadow-sm hover:shadow-md"
                            >
                                View Catalog
                            </button>
                        </div>

                    </div>
                </div>
            </div>

            {/* Footer Text */}
            <div className="mt-12 text-center text-gray-500 text-sm">
                Can't find what you're looking for?{' '}
                <Link href="/contact" className="text-green-600 font-medium hover:underline">
                    Contact us
                </Link>{' '}
                to request specific product information.
            </div>

            {/* View Modal */}
            {isViewOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm" onClick={() => setIsViewOpen(false)}>
                    <div className="relative bg-white rounded-lg w-full max-w-5xl h-[90vh] flex flex-col" onClick={e => e.stopPropagation()}>
                        <div className="flex justify-between items-center p-4 border-b">
                            <h3 className="text-xl font-semibold text-gray-900">{brochure.title}</h3>
                            <button
                                onClick={() => setIsViewOpen(false)}
                                className="text-gray-500 hover:text-gray-700 transition-colors"
                            >
                                <X size={24} />
                            </button>
                        </div>
                        <div className="flex-1 bg-gray-100 overflow-hidden">
                            <iframe
                                src={brochure.previewUrl}
                                className="w-full h-full border-0"
                                title="Brochure Preview"
                                allow="autoplay"
                            ></iframe>
                        </div>
                        <div className="p-4 border-t bg-gray-50 flex justify-end">
                            <a
                                href={brochure.fileUrl}
                                className="flex items-center gap-2 bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-colors"
                            >
                                <Download size={18} />
                                Download PDF
                            </a>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
