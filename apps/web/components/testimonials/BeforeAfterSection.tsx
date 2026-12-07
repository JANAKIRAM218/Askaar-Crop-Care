'use client';

import { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ArrowRight, Leaf, ShieldAlert, MoveHorizontal } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

export default function BeforeAfterSection() {
  const [sliderPos, setSliderPos] = useState(50);
  const [isInteractive, setIsInteractive] = useState(false);
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  const currentClipPath = isInteractive 
    ? `polygon(${sliderPos}% 0, 100% 0, 100% 100%, ${sliderPos}% 100%)`
    : isInView
      ? 'polygon(50% 0, 100% 0, 100% 100%, 50% 100%)'
      : 'polygon(70% 0, 100% 0, 100% 100%, 30% 100%)';

  return (
    <section className="relative py-24 bg-gray-900 overflow-hidden text-white">
      {/* Background with grain */}
      <div className="absolute inset-0 opacity-10 mix-blend-overlay pointer-events-none" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}></div>
      
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <span className="text-green-400 text-xs font-bold tracking-[0.2em] uppercase mb-3 block">Seeing is Believing</span>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 font-cinzel leading-tight">
            The Askaar Transformation
          </h2>
          <p className="text-gray-400 text-lg">
            Don't just take our word for it. See the visual difference in crop health, yield density, and pest resistance after just one season of applying the Askaar Bio-Regimen.
          </p>
        </div>

        {/* Diagonal Split Visual */}
        <div ref={containerRef} className="relative w-full aspect-[4/3] md:aspect-[21/9] rounded-3xl overflow-hidden shadow-2xl group border border-gray-800">
            
            {/* Left Side: Before (Standard Crop) */}
            <div className="absolute inset-0 w-full h-full">
                <Image
                    src="/images/unhealthy_crop.png"
                    alt="Sick crop before treatment"
                    fill
                    className="object-cover"
                />
                <div className="absolute inset-0 bg-black/40"></div>
                <div className="absolute top-6 left-6 z-20">
                    <span className="bg-black/50 backdrop-blur-md text-white font-bold px-4 py-2 rounded-lg border border-white/10 uppercase tracking-widest text-xs">
                        Before
                    </span>
                </div>
            </div>

            {/* Right Side: After (Askaar Crop) - Diagonal Clip */}
            <motion.div 
                initial={{ clipPath: 'polygon(70% 0, 100% 0, 100% 100%, 30% 100%)' }}
                animate={{ clipPath: currentClipPath }}
                transition={{ duration: isInteractive ? 0 : 1.5, ease: "easeInOut" }}
                onAnimationComplete={() => {
                    if (isInView) setIsInteractive(true);
                }}
                className="absolute inset-0 w-full h-full overflow-hidden shadow-[-20px_0_50px_rgba(0,0,0,0.5)]"
            >
                <Image
                    src="/images/healthy_crop.png"
                    alt="Healthy Crop After Askaar"
                    fill
                    className="object-cover transition-transform duration-1000"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-green-900/40 to-transparent"></div>
                <div className="absolute top-6 right-6 z-20">
                    <span className="bg-green-500/80 backdrop-blur-md text-white font-bold px-4 py-2 rounded-lg border border-green-400 uppercase tracking-widest text-xs">
                        After Askaar
                    </span>
                </div>
                
                {/* Benefits List Overlay */}
                <div className="absolute bottom-6 right-6 md:bottom-12 md:right-12 z-20 bg-black/60 backdrop-blur-md p-6 rounded-2xl border border-white/10 max-w-sm hidden md:block">
                    <ul className="space-y-3">
                        <li className="flex items-center gap-3">
                            <Leaf className="w-5 h-5 text-green-400" />
                            <span className="text-gray-200 text-sm font-semibold">Lush vegetative growth</span>
                        </li>
                        <li className="flex items-center gap-3">
                            <Leaf className="w-5 h-5 text-green-400" />
                            <span className="text-gray-200 text-sm font-semibold">High pest resistance</span>
                        </li>
                        <li className="flex items-center gap-3">
                            <Leaf className="w-5 h-5 text-green-400" />
                            <span className="text-gray-200 text-sm font-semibold">Premium yield density</span>
                        </li>
                    </ul>
                </div>
            </motion.div>

            {/* The Draggable Line & Handle (Only visible when interactive) */}
            {isInteractive && (
                <div 
                    className="absolute top-0 bottom-0 w-1 bg-green-500 cursor-ew-resize z-30 pointer-events-none shadow-[0_0_15px_rgba(34,197,94,0.8)] flex items-center justify-center transition-all duration-75"
                    style={{ left: `${sliderPos}%`, transform: 'translateX(-50%)' }}
                >
                    <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg border-2 border-green-500 text-green-600">
                        <MoveHorizontal className="w-5 h-5" />
                    </div>
                </div>
            )}

            {/* Invisible Range Input for Dragging */}
            {isInteractive && (
                <input 
                    type="range"
                    min="0"
                    max="100"
                    value={sliderPos}
                    onChange={(e) => setSliderPos(Number(e.target.value))}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-40"
                    title="Drag to compare before and after"
                />
            )}
        </div>

        <div className="mt-12 text-center">
             <Link href="/products" className="inline-flex items-center justify-center gap-2 bg-green-600 hover:bg-green-500 text-white px-8 py-4 rounded-full font-bold transition-colors group">
                 Explore Our Solutions
                 <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
             </Link>
        </div>
      </div>
    </section>
  );
}
