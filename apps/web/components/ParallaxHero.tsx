'use client';

import { useScroll, useTransform, motion } from 'framer-motion';
import { useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { FadeIn } from '../components/ui/TextReveal';

export const ParallaxHero = ({ t }: { t: (key: string) => string }) => {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ['start start', 'end start'],
    });

    // Parallax Effects
    const textY = useTransform(scrollYProgress, [0, 1], ['0%', '-50%']); // Text moves up slower
    const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '20%']); // Background moves slightly
    const bgScale = useTransform(scrollYProgress, [0, 1], [1.2, 1]); // Scale down on scroll
    const textXLeft = useTransform(scrollYProgress, [0, 1], ['0%', '-30%']); // Askaar moves Left slowly (stays visible longer)
    const textXRight = useTransform(scrollYProgress, [0, 1], ['0%', '30%']); // Crop Care moves Right slowly

    return (
        <div ref={containerRef} className="relative w-full h-full overflow-hidden bg-[#1a1a1a]">
            {/* Background Image - Parallax */}
            <motion.div
                style={{ y: bgY, scale: bgScale }}
                className="absolute inset-0 z-0"
            >
                <div className="absolute inset-0 bg-black/50 z-10" /> {/* Darker overlay for contrast with white text */}
                <Image
                    src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=1920&auto=format&fit=crop"
                    alt="Askaar Crop Care - Agricultural Products Manufacturer in India"
                    fill
                    priority
                    sizes="100vw"
                    className="object-cover"
                />
            </motion.div>

            {/* Typography Content - Parallax */}
            <motion.div
                style={{ y: textY }}
                className="relative z-20 h-full flex flex-col items-center justify-center text-center px-4"
            >
                <div className="flex flex-col items-center overflow-x-hidden w-full">
                    {/* Line 1: ASKAAR - Massive Serif - Moves LEFT on Scroll */}
                    <motion.h1
                        style={{ x: textXLeft }}
                        initial={{ opacity: 0, x: -150 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }} // Premium smooth tween
                        className="font-cinzel text-[15vw] leading-[0.8] font-bold text-white tracking-tighter opacity-90 drop-shadow-2xl mix-blend-overlay w-full flex items-center justify-center gap-2"
                    >
                        <Image
                            src="https://res.cloudinary.com/dje6kfwo1/image/upload/v1767189127/aletter_vksj3p.png"
                            alt="Askaar Crop Care Logo Symbol"
                            width={200}
                            height={200}
                            className="w-[14vw] h-[14vw] md:w-[12vw] md:h-[12vw] object-contain drop-shadow-lg -translate-y-[0.3vw] md:-translate-y-[0.1vw]"
                        />
                        SKAAR
                    </motion.h1>

                    {/* Line 2: CROP CARE - Smaller, Widest Tracking - Moves RIGHT on Scroll */}
                    <motion.h2
                        style={{ x: textXRight }}
                        initial={{ opacity: 0, x: 150 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
                        className="text-white text-lg md:text-2xl tracking-[0.5em] font-light mt-4 uppercase border-t border-white/30 pt-4 w-full max-w-md"
                    >
                        CROP CARE
                    </motion.h2>
                </div>

                {/* Buttons & Subtitle - Kept but styled */}
                <div className="mt-16 space-y-8">
                    <FadeIn delay={0.4} className="max-w-xl mx-auto">
                        <p className="text-lg text-gray-200 font-light leading-relaxed">
                            {t('home.subtitle')}
                        </p>
                    </FadeIn>

                    <FadeIn delay={0.6}>
                        <div className="flex flex-col sm:flex-row justify-center gap-6">
                            <Link
                                href="/products"
                                className="bg-white/10 backdrop-blur-md border border-white/20 text-white px-10 py-4 rounded-full font-cinzel tracking-widest hover:bg-white hover:text-black transition-all duration-300 transform hover:scale-105"
                            >
                                {t('home.explore')}
                            </Link>
                            <Link
                                href="/contact"
                                className="px-10 py-4 text-white font-cinzel tracking-widest border-b border-transparent hover:border-white transition-all duration-300"
                            >
                                {t('home.contactBtn')}
                            </Link>
                        </div>
                    </FadeIn>
                </div>
            </motion.div>
        </div>
    );
};
