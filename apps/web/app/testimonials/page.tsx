import TestimonialsClient from './TestimonialsClient';

async function getTestimonials() {
    try {
        let apiUrl = process.env.NEXT_PUBLIC_API_URL || 'https://askaar-crop-care.onrender.com/api/v1';
        if (!apiUrl.endsWith('/api/v1') && apiUrl.includes('onrender.com')) {
            apiUrl = `${apiUrl}/api/v1`;
        }

        const response = await fetch(`${apiUrl}/testimonials`, {
            // Keep navigation responsive if the hosted API is cold or temporarily unavailable.
            next: { revalidate: 300 },
            signal: AbortSignal.timeout(2000),
        });

        if (!response.ok) {
            return [];
        }

        return await response.json();
    } catch (error) {
        // The page has local fallback content; don't hold navigation for an unavailable API.
        console.warn('Testimonials API unavailable; using fallback content.');
        return [];
    }
}

export default async function TestimonialsPage() {
    const testimonials = await getTestimonials();
    return <TestimonialsClient initialTestimonials={testimonials} />;
}
