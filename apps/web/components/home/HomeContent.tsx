'use client';

import { useLanguage } from '../../context/LanguageContext';
import { FadeIn } from '../ui/TextReveal';
import { ParallaxHero } from '../ParallaxHero';
import dynamic from 'next/dynamic';

const StatsSection = dynamic(() => import('./StatsSection'));
const EstablishmentSection = dynamic(() => import('./EstablishmentSection'));
const InnovationSection = dynamic(() => import('./InnovationSection'));
const CropLifecycleSection = dynamic(() => import('./CropLifecycleSection'));
const ImpactSection = dynamic(() => import('./ImpactSection'));
const TestimonialsSection = dynamic(() => import('./TestimonialsSection'));

export default function HomeContent() {
    const { t } = useLanguage();

    return (
        <div className="flex flex-col min-h-screen">
            {/* Hero Section */}
            <section className="relative h-screen flex items-center justify-center overflow-hidden">
                <ParallaxHero t={t} />
            </section>

            {/* Quick Stats Banner */}
            <StatsSection />

            {/* About / Establishing Section */}
            <EstablishmentSection />

            {/* Innovation Section */}
            <InnovationSection />

            {/* Organic Lifecycle Section */}
            <CropLifecycleSection />

            {/* Results / Impact Section */}
            <ImpactSection />

            {/* Testimonials Section */}
            <TestimonialsSection />
        </div>
    );
}
