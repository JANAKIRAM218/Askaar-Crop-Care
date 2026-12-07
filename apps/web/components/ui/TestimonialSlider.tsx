"use client"
import Image from 'next/image';
import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote, Star, MapPin } from 'lucide-react';

interface Testimonial {
    _id: string;
    name: string;
    location?: string;
    text: string;
    image: string;
    rating?: number;
}

interface TestimonialSliderProps {
    testimonials: Testimonial[];
}

const getVisibleCount = (width: number): number => {
    if (width >= 1280) return 3;
    if (width >= 768) return 2;
    return 1;
};

export const TestimonialSlider: React.FC<TestimonialSliderProps> = ({ testimonials }) => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [windowWidth, setWindowWidth] = useState(typeof window !== 'undefined' ? window.innerWidth : 1024);
    const [isAutoPlaying, setIsAutoPlaying] = useState(true);
    const autoPlayRef = useRef<NodeJS.Timeout | null>(null);
    const [direction, setDirection] = useState(1);
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (typeof window === 'undefined') return;

        const handleResize = () => {
            const newWidth = window.innerWidth;
            setWindowWidth(newWidth);

            const oldVisibleCount = getVisibleCount(windowWidth);
            const newVisibleCount = getVisibleCount(newWidth);

            if (oldVisibleCount !== newVisibleCount) {
                const maxIndexForNewWidth = testimonials.length - newVisibleCount;
                if (currentIndex > maxIndexForNewWidth) {
                    setCurrentIndex(Math.max(0, maxIndexForNewWidth));
                }
            }
        };

        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, [windowWidth, currentIndex, testimonials.length]);

    useEffect(() => {
        if (!isAutoPlaying || testimonials.length === 0) return;

        const startAutoPlay = () => {
            autoPlayRef.current = setInterval(() => {
                const visibleCount = getVisibleCount(windowWidth);
                const maxIndex = testimonials.length - visibleCount;

                setCurrentIndex((prev) => {
                    if (prev >= maxIndex) {
                        setDirection(-1);
                        return prev - 1;
                    } else if (prev <= 0) {
                        setDirection(1);
                        return prev + 1;
                    } else {
                        return prev + direction;
                    }
                });
            }, 4000);
        };

        startAutoPlay();

        return () => {
            if (autoPlayRef.current) {
                clearInterval(autoPlayRef.current);
            }
        };
    }, [isAutoPlaying, windowWidth, direction, testimonials.length]);

    const visibleCount = getVisibleCount(windowWidth);
    const maxIndex = testimonials.length - visibleCount;
    const canGoNext = currentIndex < maxIndex;
    const canGoPrev = currentIndex > 0;

    const goNext = () => {
        if (canGoNext) {
            setDirection(1);
            setCurrentIndex((prev) => Math.min(prev + 1, maxIndex));
            pauseAutoPlay();
        }
    };

    const goPrev = () => {
        if (canGoPrev) {
            setDirection(-1);
            setCurrentIndex((prev) => Math.max(prev - 1, 0));
            pauseAutoPlay();
        }
    };

    const pauseAutoPlay = () => {
        setIsAutoPlaying(false);
        setTimeout(() => setIsAutoPlaying(true), 8000);
    };

    const handleDragEnd = (event: any, info: any) => {
        const { offset } = info;
        const swipeThreshold = 30;

        if (offset.x < -swipeThreshold && canGoNext) {
            goNext();
        } else if (offset.x > swipeThreshold && canGoPrev) {
            goPrev();
        }
    };

    const goToSlide = (index: number) => {
        setCurrentIndex(index);
        pauseAutoPlay();
    };

    if (testimonials.length === 0) {
        return null;
    }

    return (
        <div className="px-4 py-8 sm:py-16 overflow-hidden">
            <div className="max-w-7xl mx-auto">
                <div className="relative" ref={containerRef}>
                    <div className="flex justify-center sm:justify-end sm:absolute sm:-top-16 right-0 space-x-2 mb-4 sm:mb-0 z-10">
                        <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={goPrev}
                            disabled={!canGoPrev}
                            className={`p-2 rounded-full ${canGoPrev
                                ? 'bg-white shadow-md hover:bg-blue-50 text-blue-600'
                                : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                                } transition-all duration-300`}
                            aria-label="Previous testimonial"
                        >
                            <ChevronLeft size={20} className="w-4 h-4 sm:w-5 sm:h-5" />
                        </motion.button>
                        <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={goNext}
                            disabled={!canGoNext}
                            className={`p-2 rounded-full ${canGoNext
                                ? 'bg-white shadow-md hover:bg-blue-50 text-blue-600'
                                : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                                } transition-all duration-300`}
                            aria-label="Next testimonial"
                        >
                            <ChevronRight size={20} className="w-4 h-4 sm:w-5 sm:h-5" />
                        </motion.button>
                    </div>

                    <div className="overflow-hidden relative px-2 sm:px-0">
                        <motion.div
                            className="flex"
                            animate={{ x: `-${currentIndex * (100 / visibleCount)}%` }}
                            transition={{
                                type: 'spring',
                                stiffness: 70,
                                damping: 20
                            }}
                        >
                            {testimonials.map((testimonial) => (
                                <motion.div
                                    key={testimonial._id}
                                    className={`flex-shrink-0 w-full ${visibleCount === 3 ? 'lg:w-1/3' :
                                        visibleCount === 2 ? 'md:w-1/2' : 'w-full'
                                        } p-2`}
                                    initial={{ opacity: 0.5, scale: 0.95 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ duration: 0.4 }}
                                    drag="x"
                                    dragConstraints={{ left: 0, right: 0 }}
                                    dragElastic={0.2}
                                    onDragEnd={handleDragEnd}
                                    whileHover={{ y: -5 }}
                                    whileTap={{ scale: 0.98, cursor: 'grabbing' }}
                                    style={{ cursor: 'grab' }}
                                >
                                    <motion.div
                                        className="relative overflow-hidden rounded-xl sm:rounded-2xl p-4 sm:p-6 h-full bg-gradient-to-br from-blue-50 to-white border border-blue-100 shadow-lg"
                                        whileHover={{
                                            boxShadow: "0 20px 25px -5px rgba(59, 130, 246, 0.1), 0 10px 10px -5px rgba(59, 130, 246, 0.04)"
                                        }}
                                    >
                                        <div className="absolute -top-4 -left-4 opacity-10">
                                            <Quote size={windowWidth < 640 ? 40 : 60} className="text-blue-600" />
                                        </div>

                                        <div className="relative z-10 h-full flex flex-col">
                                            <p className="text-sm sm:text-base text-gray-700 font-medium mb-4 sm:mb-6 leading-relaxed italic">
                                                &ldquo;{testimonial.text}&rdquo;
                                            </p>

                                            <div className="mt-auto pt-3 sm:pt-4 border-t border-blue-100">
                                                <div className="flex items-start gap-3">
                                                    <div className="relative flex-shrink-0">
                                                        <Image
                                                            src={testimonial.image}
                                                            alt={`${testimonial.name} - Satisfied Askaar Crop Care Farmer`}
                                                            width={48}
                                                            height={48}
                                                            className="w-10 h-10 sm:w-12 sm:h-12 rounded-full object-cover border-2 border-white shadow-sm ring-2 ring-blue-100"
                                                        />
                                                        <motion.div
                                                            className="absolute inset-0 rounded-full bg-blue-500/20"
                                                            animate={{
                                                                scale: [1, 1.2, 1],
                                                                opacity: [0, 0.3, 0]
                                                            }}
                                                            transition={{
                                                                duration: 2,
                                                                repeat: Infinity,
                                                                repeatDelay: 1
                                                            }}
                                                        />
                                                    </div>
                                                    <div className="flex-1 min-w-0">
                                                        <h4 className="font-bold text-sm sm:text-base text-gray-900 truncate">{testimonial.name}</h4>
                                                        {testimonial.location && (
                                                            <div className="flex items-center gap-1 text-xs sm:text-sm text-gray-600 mt-1">
                                                                <MapPin className="w-3 h-3 flex-shrink-0" />
                                                                <span className="truncate">{testimonial.location}</span>
                                                            </div>
                                                        )}
                                                        {testimonial.rating && (
                                                            <div className="flex items-center gap-1 mt-2">
                                                                {[...Array(5)].map((_, i) => (
                                                                    <Star
                                                                        key={i}
                                                                        className={`w-3 h-3 sm:w-4 sm:h-4 ${i < testimonial.rating! ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
                                                                            }`}
                                                                    />
                                                                ))}
                                                            </div>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </motion.div>
                                </motion.div>
                            ))}
                        </motion.div>
                    </div>

                    <div className="flex justify-center mt-6 sm:mt-8">
                        {Array.from({ length: Math.max(1, testimonials.length - visibleCount + 1) }, (_, index) => (
                            <motion.button
                                key={index}
                                onClick={() => goToSlide(index)}
                                className="relative mx-1 focus:outline-none"
                                whileHover={{ scale: 1.2 }}
                                whileTap={{ scale: 0.9 }}
                                aria-label={`Go to testimonial ${index + 1}`}
                            >
                                <motion.div
                                    className={`w-2 h-2 rounded-full ${index === currentIndex
                                        ? 'bg-blue-600'
                                        : 'bg-gray-300'
                                        }`}
                                    animate={{
                                        scale: index === currentIndex ? [1, 1.2, 1] : 1
                                    }}
                                    transition={{
                                        duration: 1.5,
                                        repeat: index === currentIndex ? Infinity : 0,
                                        repeatDelay: 1
                                    }}
                                />
                                {index === currentIndex && (
                                    <motion.div
                                        className="absolute inset-0 rounded-full bg-blue-600/30"
                                        animate={{
                                            scale: [1, 1.8],
                                            opacity: [1, 0]
                                        }}
                                        transition={{
                                            duration: 1.5,
                                            repeat: Infinity,
                                        }}
                                    />
                                )}
                            </motion.button>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};
