import type { Metadata } from 'next';
import AboutContent from '../../components/about/AboutContent';

export const metadata: Metadata = {
    title: "About Askaar Crop Care",
    description:
        "Learn about Askaar Crop Care, a trusted agricultural company in India delivering innovative and sustainable crop care solutions since 2014.",
};

export default function AboutPage() {
    return <AboutContent />;
}

