'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { Plus, Edit, Trash2, Search, QrCode, Eye, X, Download, Filter } from 'lucide-react';
import Cookies from 'js-cookie';
import { handleApiError } from '../../utils/auth';
import { QRCodeCanvas } from 'qrcode.react';
import { LogoDataUrl } from '../../components/Logo';

const QrLogoUrl = '/images/askaarfaviconlogo.jpg.png';

export default function ProductsList() {
    const [products, setProducts] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [categoryFilter, setCategoryFilter] = useState('All');

    // QR Generation State
    const [generatingQrForId, setGeneratingQrForId] = useState<string | null>(null);
    const [qrUrlToGenerate, setQrUrlToGenerate] = useState('https://askaarcropcare.in');
    
    // QR Modal State
    const [viewQrProduct, setViewQrProduct] = useState<any>(null);
    const [downloadFormat, setDownloadFormat] = useState<'png' | 'jpg' | 'eps'>('png');
    const [toastMessage, setToastMessage] = useState('');
    const [downloadFileName, setDownloadFileName] = useState('');
    const [mobileManageProduct, setMobileManageProduct] = useState<any>(null);
    const [showMobileFilters, setShowMobileFilters] = useState(false);
    const prevProductIdRef = useRef<string | null>(null);

    useEffect(() => {
        if (viewQrProduct) {
            if (prevProductIdRef.current !== viewQrProduct._id) {
                setDownloadFileName(viewQrProduct.name?.en || '');
                prevProductIdRef.current = viewQrProduct._id;
            }
        } else {
            setDownloadFileName('');
            prevProductIdRef.current = null;
        }
    }, [viewQrProduct]);

    useEffect(() => {
        fetchProducts();
    }, []);

    const fetchProducts = async () => {
        try {
            const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1'}/products?limit=100`);
            const data = await res.json();
            setProducts(data.products || []);
        } catch (error) {
            console.error('Failed to fetch products', error);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id: string) => {
        if (!confirm('Are you sure you want to delete this product?')) return;

        try {
            const token = Cookies.get('token');
            const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1'}/admin/products/${id}`, {
                method: 'DELETE',
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });

            if (res.ok) {
                fetchProducts();
            } else if (handleApiError(res)) {
                return;
            } else {
                alert('Failed to delete product');
            }
        } catch (error) {
            console.error('Error deleting product', error);
        }
    };

    const handleGenerateQr = async (product: any) => {
        setGeneratingQrForId(product._id);
        const frontendUrl = process.env.NEXT_PUBLIC_FRONTEND_URL || 'https://askaarcropcare.in';
        const productUrl = `${frontendUrl}/products/${product.slug}`;
        setQrUrlToGenerate(productUrl);
        
        // Wait for the canvas to render the QR code from the state update
        await new Promise(resolve => setTimeout(resolve, 800));

        try {
            const canvas = document.getElementById('hidden-qr-canvas') as HTMLCanvasElement;
            if (!canvas) throw new Error('Canvas not found');
            
            const dataUrl = canvas.toDataURL('image/png');
            
            // Upload to Cloudinary
            const formData = new FormData();
            formData.append('file', dataUrl);
            formData.append('upload_preset', process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET || 'askaar_uploads');
            
            const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME || 'djgmc3zz7';
            const cloudRes = await fetch(`https://api.cloudinary.com/v1_1/${cloudName}/image/upload`, {
                method: 'POST',
                body: formData
            });
            const cloudData = await cloudRes.json();
            
            if (!cloudData.secure_url) {
                console.error("Cloudinary Error:", cloudData);
                throw new Error(cloudData.error?.message || 'Failed to upload to Cloudinary');
            }
            
            // Save to Product via API
            const token = Cookies.get('token');
            const updateRes = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1'}/admin/products/${product._id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({ qrCodeUrl: cloudData.secure_url })
            });
            
            if (updateRes.ok) {
                showToast('QR Code generated Successfully');
                
                // Dynamically update modal if it's currently open for this product
                const updatedProductRes = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1'}/admin/products/${product._id}`, {
                    headers: {
                        'Authorization': `Bearer ${token}`
                    }
                });
                if (updatedProductRes.ok) {
                    const updatedProductData = await updatedProductRes.json();
                    
                    // Instantly update the product list state so 'View QR' has the fresh URL
                    setProducts((prevProducts: any[]) => prevProducts.map(p => p._id === product._id ? updatedProductData : p));
                    
                    setViewQrProduct((prev: any) => {
                        // Only update if the modal is still open for the exact same product
                        if (prev && prev._id === product._id) {
                            return updatedProductData;
                        }
                        return prev;
                    });
                } else if (handleApiError(updatedProductRes)) {
                    return;
                }
                fetchProducts();
            } else if (handleApiError(updateRes)) {
                return;
            } else {
                throw new Error('Failed to update product');
            }
        } catch (err: any) {
            console.error('Error in handleGenerateQr', err);
            alert(`Failed to generate QR Code: ${err.message || 'Unknown error'}`);
        } finally {
            setGeneratingQrForId(null);
        }
    };

    const handleDownloadQr = async () => {
        if (!viewQrProduct?.qrCodeUrl) return;
        
        try {
            const nameToUse = downloadFileName.trim() || viewQrProduct.name?.en || viewQrProduct.slug;
            const sanitizedName = nameToUse.replace(/[/\\?%*:|"<>]/g, '-');
            
            if (downloadFormat === 'eps') {
                let epsUrl = viewQrProduct.qrCodeUrl;
                if (epsUrl.endsWith('.png') || epsUrl.endsWith('.jpg')) {
                    epsUrl = epsUrl.substring(0, epsUrl.lastIndexOf('.')) + '.eps';
                } else {
                    epsUrl += '.eps';
                }
                
                const response = await fetch(epsUrl);
                const blob = await response.blob();
                const objectUrl = URL.createObjectURL(blob);
                
                const a = document.createElement('a');
                a.href = objectUrl;
                a.download = `${sanitizedName}.eps`;
                document.body.appendChild(a);
                a.click();
                document.body.removeChild(a);
                URL.revokeObjectURL(objectUrl);
                return;
            }

            // Fetch the image from Cloudinary with CORS wrapper or let Cloudinary handle CORS
            const response = await fetch(viewQrProduct.qrCodeUrl);
            const blob = await response.blob();
            
            // Create a canvas to potentially change format/background
            const canvas = document.createElement('canvas');
            const ctx = canvas.getContext('2d');
            const img = new Image();
            img.crossOrigin = "Anonymous";
            
            img.onload = () => {
                canvas.width = img.width;
                canvas.height = img.height;
                
                if (downloadFormat === 'jpg') {
                    // Fill white background for JPG
                    ctx!.fillStyle = '#FFFFFF';
                    ctx!.fillRect(0, 0, canvas.width, canvas.height);
                }
                
                ctx!.drawImage(img, 0, 0);
                
                const dataUrl = canvas.toDataURL(`image/${downloadFormat}`);
                const a = document.createElement('a');
                a.href = dataUrl;
                
                // Use the custom filename input or fallback to product details
                a.download = `${sanitizedName}.${downloadFormat}`;
                
                document.body.appendChild(a);
                a.click();
                document.body.removeChild(a);
            };
            
            img.src = URL.createObjectURL(blob);
            
        } catch (error) {
            console.error('Error downloading QR', error);
            alert('Failed to download QR Code. Cross-Origin Policy might restrict direct canvas download. Try right clicking the image and saving.');
        }
    };

    const showToast = (msg: string) => {
        setToastMessage(msg);
        setTimeout(() => setToastMessage(''), 4000);
    };

    const categories = Array.from(new Set(products.map((p: any) => p.category))).filter(Boolean) as string[];

    const filteredProducts = products.filter((p: any) => {
        const matchesSearch = p.name?.en?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                              p.category?.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCategory = categoryFilter === 'All' || p.category === categoryFilter;
        return matchesSearch && matchesCategory;
    });

    return (
        <div className="max-w-7xl mx-auto relative">
            {/* Hidden Canvas for QR Code Generation */}
            <div style={{ position: 'absolute', top: '-9999px', left: '-9999px' }}>
                <QRCodeCanvas 
                    id="hidden-qr-canvas" 
                    value={qrUrlToGenerate} 
                    size={800} 
                    level="H" 
                    imageSettings={{ src: QrLogoUrl, height: 120, width: 120, excavate: true, crossOrigin: 'anonymous' }}
                />
            </div>

            {/* Toast Notification */}
            {toastMessage && (
                <div className="fixed bottom-6 right-6 bg-green-600 text-white px-6 py-3 rounded-lg shadow-xl z-50 animate-bounce flex items-center">
                    <span className="font-semibold">{toastMessage}</span>
                </div>
            )}

            {/* QR Modal */}
            {viewQrProduct && (
                <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                    <div className="bg-white rounded-2xl w-full max-w-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row relative">
                        <button 
                            onClick={() => setViewQrProduct(null)} 
                            className="absolute top-4 right-4 z-10 w-8 h-8 flex items-center justify-center bg-gray-100 text-gray-600 rounded-full hover:bg-gray-200 transition-colors"
                        >
                            <X size={16} />
                        </button>
                        
                        <div className="md:w-1/2 bg-gray-50 flex items-center justify-center p-8 border-b md:border-b-0 md:border-r border-gray-100">
                            {viewQrProduct.qrCodeUrl ? (
                                <img src={viewQrProduct.qrCodeUrl} crossOrigin="anonymous" alt="Product QR" className="w-full max-w-[250px] shadow-sm rounded-xl border border-gray-200 bg-white p-2" />
                            ) : (
                                <div className="text-gray-400 flex flex-col items-center">
                                    <QrCode size={48} className="mb-2 opacity-50" />
                                    <span>No QR Code Generated</span>
                                </div>
                            )}
                        </div>
                        
                        <div className="md:w-1/2 p-8 flex flex-col justify-center">
                            <h2 className="text-2xl font-bold text-gray-900 mb-2">Download QR Code</h2>
                            <p className="text-gray-500 mb-6 text-sm">Download the QR Code to attach it to the product label. When farmers scan this, it will open the specific product page.</p>
                            
                            {/* Filename Input */}
                            <div className="mb-4">
                                <label className="block text-sm font-medium text-gray-700 mb-2">QR Code Filename</label>
                                <input 
                                    type="text"
                                    value={downloadFileName}
                                    onChange={(e) => setDownloadFileName(e.target.value)}
                                    className="w-full border border-gray-300 rounded-lg p-3 text-gray-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 text-sm"
                                    placeholder="Enter file name"
                                />
                            </div>

                            <div className="mb-6">
                                <label className="block text-sm font-medium text-gray-700 mb-2">Image Format</label>
                                <select 
                                    value={downloadFormat} 
                                    onChange={(e) => setDownloadFormat(e.target.value as 'png' | 'jpg' | 'eps')}
                                    className="w-full border border-gray-300 rounded-lg p-3 text-gray-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500"
                                >
                                    <option value="png">PNG (Transparent Background)</option>
                                    <option value="jpg">JPG (White Background)</option>
                                    <option value="eps">EPS (Vector Format)</option>
                                </select>
                            </div>
                            
                            {/* Regenerate QR Code Button */}
                            <button 
                                onClick={() => handleGenerateQr(viewQrProduct)}
                                disabled={generatingQrForId === viewQrProduct._id}
                                className="w-full bg-white border border-gray-300 text-gray-700 font-medium py-3 rounded-lg shadow-sm hover:bg-gray-50 transition-colors flex items-center justify-center mb-3 disabled:opacity-50 text-sm"
                            >
                                {generatingQrForId === viewQrProduct._id ? (
                                    <>
                                        <div className="animate-spin h-5 w-5 border-2 border-gray-500 border-t-transparent rounded-full mr-2"></div>
                                        Regenerating QR Code...
                                    </>
                                ) : (
                                    <>
                                        <QrCode size={18} className="mr-2 text-gray-500" />
                                        Regenerate QR Code
                                    </>
                                )}
                            </button>

                            <button 
                                onClick={handleDownloadQr}
                                className="w-full bg-green-600 text-white font-medium py-3 rounded-lg shadow-sm hover:bg-green-700 transition-colors flex items-center justify-center text-sm"
                            >
                                <Download size={18} className="mr-2" />
                                Download QR
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Mobile Manage Modal */}
            {mobileManageProduct && (
                <div className="md:hidden fixed inset-0 z-[60] bg-black/50 flex items-end">
                    <div className="bg-white w-full rounded-t-2xl shadow-2xl pb-8 flex flex-col animate-in slide-in-from-bottom-full duration-200">
                        <div className="p-4 border-b border-gray-100 flex justify-between items-center bg-gray-50/50 rounded-t-2xl">
                            <div>
                                <h3 className="font-bold text-gray-900">{mobileManageProduct.name?.en}</h3>
                                <p className="text-xs text-gray-500">Manage actions</p>
                            </div>
                            <button onClick={() => setMobileManageProduct(null)} className="p-2 bg-gray-200 rounded-full text-gray-700 hover:bg-gray-300">
                                <X size={16} />
                            </button>
                        </div>
                        <div className="p-4 flex flex-col gap-3">
                            <Link
                                href={`/products/${mobileManageProduct._id}`}
                                className="w-full py-3 px-4 bg-gray-50 border border-gray-200 rounded-xl flex items-center text-blue-600 font-medium hover:bg-blue-50 transition-colors"
                            >
                                <Edit className="h-5 w-5 mr-3" />
                                Edit Product
                            </Link>

                            {mobileManageProduct.qrCodeUrl ? (
                                <>
                                    <button
                                        onClick={() => {
                                            setViewQrProduct(mobileManageProduct);
                                            setMobileManageProduct(null);
                                        }}
                                        className="w-full py-3 px-4 bg-gray-50 border border-gray-200 rounded-xl flex items-center text-green-700 font-medium hover:bg-green-50 transition-colors"
                                    >
                                        <Eye className="h-5 w-5 mr-3" />
                                        View & Download QR
                                    </button>
                                    <button
                                        onClick={() => {
                                            handleGenerateQr(mobileManageProduct);
                                            setMobileManageProduct(null);
                                        }}
                                        className="w-full py-3 px-4 bg-gray-50 border border-gray-200 rounded-xl flex items-center text-gray-700 font-medium hover:bg-gray-100 transition-colors"
                                    >
                                        <QrCode className="h-5 w-5 mr-3" />
                                        Regenerate QR
                                    </button>
                                </>
                            ) : (
                                <button
                                    onClick={() => {
                                        handleGenerateQr(mobileManageProduct);
                                        setMobileManageProduct(null);
                                    }}
                                    className="w-full py-3 px-4 bg-gray-50 border border-gray-200 rounded-xl flex items-center text-gray-700 font-medium hover:bg-gray-100 transition-colors"
                                >
                                    <QrCode className="h-5 w-5 mr-3" />
                                    Generate QR
                                </button>
                            )}

                            <button
                                onClick={() => {
                                    handleDelete(mobileManageProduct._id);
                                    setMobileManageProduct(null);
                                }}
                                className="w-full py-3 px-4 bg-red-50 border border-red-100 rounded-xl flex items-center text-red-600 font-medium hover:bg-red-100 transition-colors mt-2"
                            >
                                <Trash2 className="h-5 w-5 mr-3" />
                                Delete Product
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Mobile Filter Modal */}
            {showMobileFilters && (
                <div className="md:hidden fixed inset-0 z-[60] bg-black/50 flex items-end">
                    <div className="bg-white w-full rounded-t-2xl shadow-2xl pb-8 flex flex-col animate-in slide-in-from-bottom-full duration-200">
                        <div className="p-4 border-b border-gray-100 flex justify-between items-center bg-gray-50/50 rounded-t-2xl">
                            <div>
                                <h3 className="font-bold text-gray-900 flex items-center"><Filter size={16} className="mr-2"/> Filters</h3>
                            </div>
                            <button onClick={() => setShowMobileFilters(false)} className="p-2 bg-gray-200 rounded-full text-gray-700 hover:bg-gray-300">
                                <X size={16} />
                            </button>
                        </div>
                        <div className="p-4 flex flex-col gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1.5">Search Products</label>
                                <div className="relative">
                                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                                    <input
                                        type="text"
                                        placeholder="Search by name or category..."
                                        value={searchTerm}
                                        onChange={(e) => setSearchTerm(e.target.value)}
                                        className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent text-sm"
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1.5">Category</label>
                                <select
                                    value={categoryFilter}
                                    onChange={(e) => setCategoryFilter(e.target.value)}
                                    className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 px-4 focus:outline-none focus:ring-2 focus:ring-green-500 text-sm text-gray-700"
                                >
                                    <option value="All">All Categories</option>
                                    {categories.map((c) => (
                                        <option key={c} value={c}>{c}</option>
                                    ))}
                                </select>
                            </div>
                            <button
                                onClick={() => setShowMobileFilters(false)}
                                className="w-full mt-4 bg-green-600 text-white font-medium py-3 rounded-xl hover:bg-green-700 transition-colors"
                            >
                                Apply Filters
                            </button>
                        </div>
                    </div>
                </div>
            )}

            <div className="flex justify-between items-center mb-6 md:mb-8">
                <div>
                    <h1 className="text-2xl md:text-3xl font-heading font-bold text-gray-900">Products</h1>
                    <p className="mt-1 text-xs md:text-sm text-gray-500">Manage your product inventory</p>
                </div>
                
                {/* Desktop Add Button */}
                <Link
                    href="/products/new"
                    className="hidden md:flex bg-green-600 text-white px-5 py-2.5 rounded-lg items-center font-medium hover:bg-green-700 transition-all shadow-sm hover:shadow-md"
                >
                    <Plus className="h-5 w-5 mr-2" />
                    Add Product
                </Link>

                {/* Mobile Header Actions */}
                <div className="md:hidden flex items-center gap-2">
                    <button
                        onClick={() => setShowMobileFilters(true)}
                        className="p-2.5 bg-white border border-gray-200 text-gray-700 rounded-lg shadow-sm"
                    >
                        <Filter size={20} />
                    </button>
                    <Link
                        href="/products/new"
                        className="bg-green-600 text-white p-2.5 rounded-lg shadow-sm"
                    >
                        <Plus size={20} />
                    </Link>
                </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
                {/* Desktop Filters */}
                <div className="hidden md:flex p-6 border-b border-gray-100 bg-gray-50/50 flex-col md:flex-row gap-4">
                    <div className="relative flex-1 max-w-md">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                        <input
                            type="text"
                            placeholder="Search by name or category..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all text-sm"
                        />
                    </div>
                    <select
                        value={categoryFilter}
                        onChange={(e) => setCategoryFilter(e.target.value)}
                        className="bg-white border border-gray-300 rounded-lg py-2.5 px-4 focus:outline-none focus:ring-2 focus:ring-green-500 min-w-[200px] text-sm text-gray-700"
                    >
                        <option value="All">All Categories</option>
                        {categories.map((c) => (
                            <option key={c} value={c}>{c}</option>
                        ))}
                    </select>
                </div>

                {/* Table for Desktop */}
                <div className="hidden md:block overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Product Name</th>
                                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Category</th>
                                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Slug</th>
                                <th className="px-6 py-4 text-right text-xs font-semibold text-gray-500 uppercase tracking-wider">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {loading ? (
                                <>
                                    {[1, 2, 3, 4, 5].map(i => (
                                        <tr key={i} className="animate-pulse">
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <div className="flex items-center">
                                                    <div className="h-12 w-12 bg-gray-200 rounded-lg"></div>
                                                    <div className="ml-4 h-4 bg-gray-200 rounded w-24"></div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <div className="h-6 bg-gray-200 rounded-full w-20"></div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <div className="h-4 bg-gray-200 rounded w-32"></div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-right">
                                                <div className="flex justify-end gap-2">
                                                    <div className="h-8 bg-gray-200 rounded w-20"></div>
                                                    <div className="h-8 bg-gray-200 rounded-full w-8"></div>
                                                    <div className="h-8 bg-gray-200 rounded-full w-8"></div>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </>
                            ) : filteredProducts.length === 0 ? (
                                <tr>
                                    <td colSpan={4} className="px-6 py-12 text-center text-gray-500">
                                        <div className="flex flex-col items-center">
                                            <div className="bg-gray-100 p-4 rounded-full mb-3">
                                                <Search className="h-6 w-6 text-gray-400" />
                                            </div>
                                            <p className="text-lg font-medium text-gray-900">No products found</p>
                                            <p className="text-sm text-gray-500 mt-1">Try adjusting your search or add a new product.</p>
                                        </div>
                                    </td>
                                </tr>
                            ) : (
                                filteredProducts.map((product: any) => (
                                    <tr key={product._id} className="hover:bg-gray-50 transition-colors group">
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="flex items-center">
                                                <div className="h-12 w-12 flex-shrink-0 rounded-lg overflow-hidden border border-gray-200 bg-gray-100">
                                                    <img
                                                        className="h-full w-full object-cover"
                                                        src={product.images[0]?.url || 'https://placehold.co/48x48?text=No+Img'}
                                                        alt=""
                                                    />
                                                </div>
                                                <div className="ml-4">
                                                    <div className="text-sm font-semibold text-gray-900 group-hover:text-green-700 transition-colors">{product.name.en}</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className="px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-50 text-green-700 border border-green-100">
                                                {product.category}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 font-mono">
                                            {product.slug}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                            <div className="flex justify-end items-center gap-3">
                                                {product.qrCodeUrl ? (
                                                    <>
                                                        <button
                                                            onClick={() => setViewQrProduct(product)}
                                                            className="px-3 py-1.5 text-xs font-medium bg-green-50 text-green-700 hover:bg-green-100 rounded-lg flex items-center border border-green-200 transition-colors shadow-sm"
                                                        >
                                                            <Eye size={14} className="mr-1.5" />
                                                            View QR
                                                        </button>
                                                        <button
                                                            onClick={() => handleGenerateQr(product)}
                                                            disabled={generatingQrForId === product._id}
                                                            className="px-3 py-1.5 text-xs font-medium bg-white text-gray-700 hover:bg-gray-50 hover:text-green-600 rounded-lg flex items-center border border-gray-300 transition-colors shadow-sm disabled:opacity-50"
                                                            title="Regenerate QR Code"
                                                        >
                                                            {generatingQrForId === product._id ? (
                                                                <div className="animate-spin h-3 w-3 border-2 border-gray-500 border-t-transparent rounded-full mr-1.5"></div>
                                                            ) : (
                                                                <QrCode size={14} className="mr-1.5" />
                                                            )}
                                                            Regenerate
                                                        </button>
                                                    </>
                                                ) : (
                                                    <button
                                                        onClick={() => handleGenerateQr(product)}
                                                        disabled={generatingQrForId === product._id}
                                                        className="px-3 py-1.5 text-xs font-medium bg-white text-gray-700 hover:bg-gray-50 hover:text-green-600 rounded-lg flex items-center border border-gray-300 transition-colors shadow-sm disabled:opacity-50"
                                                    >
                                                        {generatingQrForId === product._id ? (
                                                            <div className="animate-spin h-3 w-3 border-2 border-gray-500 border-t-transparent rounded-full mr-1.5"></div>
                                                        ) : (
                                                            <QrCode size={14} className="mr-1.5" />
                                                        )}
                                                        Generate QR
                                                    </button>
                                                )}

                                                <div className="h-4 w-px bg-gray-200 mx-1"></div>

                                                <Link
                                                    href={`/products/${product._id}`}
                                                    className="p-2 text-blue-600 hover:text-blue-900 hover:bg-blue-50 rounded-full transition-colors"
                                                    title="Edit"
                                                >
                                                    <Edit className="h-5 w-5" />
                                                </Link>
                                                <button
                                                    onClick={() => handleDelete(product._id)}
                                                    className="p-2 text-red-600 hover:text-red-900 hover:bg-red-50 rounded-full transition-colors"
                                                    title="Delete"
                                                >
                                                    <Trash2 className="h-5 w-5" />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>

                {/* Cards for Mobile */}
                <div className="md:hidden grid grid-cols-2 gap-3 p-3 bg-gray-50/50">
                    {loading ? (
                        <>
                            {[1, 2, 3, 4].map(i => (
                                <div key={i} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden flex flex-col animate-pulse">
                                    <div className="h-28 w-full bg-gray-200"></div>
                                    <div className="p-3 flex-1 flex flex-col">
                                        <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                                        <div className="h-3 bg-gray-200 rounded w-full mb-1"></div>
                                        <div className="h-3 bg-gray-200 rounded w-1/2 mb-4"></div>
                                        <div className="mt-auto pt-2 border-t border-gray-50">
                                            <div className="h-8 bg-gray-200 rounded-lg w-full"></div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </>
                    ) : filteredProducts.length === 0 ? (
                        <div className="col-span-2 flex flex-col items-center py-8 text-gray-500">
                            <Search className="h-6 w-6 text-gray-400 mb-2" />
                            <p className="text-sm font-medium text-gray-900">No products found</p>
                        </div>
                    ) : (
                        filteredProducts.map((product: any) => (
                            <div key={product._id} className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden flex flex-col">
                                <div className="h-28 w-full bg-gray-100 relative">
                                    <img
                                        className="h-full w-full object-cover"
                                        src={product.images[0]?.url || 'https://placehold.co/150x150?text=No+Img'}
                                        alt={product.name?.en}
                                    />
                                    <div className="absolute top-2 left-2">
                                        <span className="px-2 py-0.5 inline-flex text-[9px] leading-4 font-semibold rounded-full bg-white/90 text-green-800 shadow-sm backdrop-blur-sm truncate max-w-[80px]">
                                            {product.category}
                                        </span>
                                    </div>
                                </div>
                                <div className="p-3 flex-1 flex flex-col">
                                    <h3 className="text-sm font-bold text-gray-900 line-clamp-1">{product.name?.en}</h3>
                                    {product.shortDescription?.en ? (
                                        <p className="text-xs text-gray-500 line-clamp-2 mt-1 mb-2 leading-relaxed">{product.shortDescription.en}</p>
                                    ) : (
                                        <p className="text-xs text-gray-400 italic mt-1 mb-2">No description</p>
                                    )}
                                    <div className="mt-auto pt-2 border-t border-gray-50">
                                        <button 
                                            onClick={() => setMobileManageProduct(product)}
                                            className="w-full bg-green-600 border border-green-600 text-white font-medium py-2 rounded-lg hover:bg-green-700 transition-colors text-xs flex justify-center items-center shadow-sm"
                                        >
                                            Manage Product
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
}
