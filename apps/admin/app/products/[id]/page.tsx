'use client';

import { useEffect, useState } from 'react';
import ProductForm from '../../../components/ProductForm';
import Cookies from 'js-cookie';

export default function EditProductPage({ params }: { params: { id: string } }) {
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const token = Cookies.get('token');
                const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1'}/admin/products/${params.id}`, {
                    headers: {
                        'Authorization': `Bearer ${token}`
                    }
                });
                if (res.ok) {
                    const data = await res.json();
                    setProduct(data);
                }
            } catch (error) {
                console.error('Failed to fetch product', error);
            } finally {
                setLoading(false);
            }
        };

        fetchProduct();
    }, [params.id]);

    if (loading) return <div>Loading...</div>;
    if (!product) return <div>Product not found</div>;

    return (
        <div>
            <h1 className="text-3xl font-heading font-bold text-gray-900 mb-8">Edit Product</h1>
            <ProductForm initialData={product} isEditing={true} />
        </div>
    );
}
