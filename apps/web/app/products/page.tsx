import ProductsClient from './ProductsClient';

async function getProducts(category?: string) {
    try {
        const url = new URL(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1'}/products`);
        url.searchParams.set('limit', '100'); // Get all for now
        if (category) {
            url.searchParams.set('category', category);
        }

        const res = await fetch(url.toString(), {
            next: { revalidate: 60 }, // Cache for 60 seconds
        });

        if (!res.ok) return { products: [] };
        return res.json();
    } catch (e) {
        return { products: [] };
    }
}

const categories = [
    { name: 'All Products', slug: '' },
    { name: 'Growth Promoters', slug: 'growth-promoters' },
    { name: 'Bio-Pesticides', slug: 'bio-pesticides' },
    { name: 'Bio-Fertilizers', slug: 'bio-fertilizers' },
    { name: 'Fungicides', slug: 'fungicides' },
    { name: 'Micronutrients', slug: 'micronutrients' },
];

export default async function ProductsPage({
    searchParams,
}: {
    searchParams: { category?: string };
}) {
    const currentCategory = searchParams.category || '';
    const { products } = await getProducts(currentCategory);

    return <ProductsClient products={products} currentCategory={currentCategory} categories={categories} />;
}
