import type { Metadata } from 'next';
import HomeContent from '../components/home/HomeContent';

export const metadata: Metadata = {
    description:
        "Premium crop care products including bio pesticides, bio fertilizers and growth promoters trusted by farmers across India.",
};

export default function Home() {
    return <HomeContent />;
}

