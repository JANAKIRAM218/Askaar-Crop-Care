'use client';
import { useInView, motion } from 'framer-motion';
import { useRef } from 'react';
import { cn } from '@/utils/cn';

type MaskTextProps = {
    text: string;
    className?: string;
    delay?: number;
    duration?: number;
};

export function MaskText({ text, className, delay = 0, duration = 0.75 }: MaskTextProps) {
    const body = useRef(null);
    const isInView = useInView(body, { once: true, margin: '-10%' });

    const words = text.split(' ');

    const container = {
        hidden: { opacity: 0 },
        visible: (i = 1) => ({
            opacity: 1,
            transition: { staggerChildren: 0.05, delayChildren: 0.04 * i + delay }, // Faster stagger for smooth flow
        }),
    };

    const child = {
        hidden: {
            y: "110%", // Slide from slightly below
            opacity: 0,
            transition: {
                duration: duration,
                ease: [0.33, 1, 0.68, 1] as [number, number, number, number]
            }
        },
        visible: {
            y: "0%",
            opacity: 1,
            transition: {
                duration: duration,
                ease: [0.33, 1, 0.68, 1] as [number, number, number, number],
                // delay is handled by staggerChildren in parent
            },
        },
    };

    return (
        <motion.div
            ref={body}
            className={cn("flex flex-wrap overflow-hidden", className)} // Ensure container handles layout
            variants={container}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
        >
            {words.map((word, index) => (
                <div key={index} className="overflow-hidden relative inline-block mr-[0.2em] -mb-[0.2em] pb-[0.2em]">
                    {/* The overflow-hidden div is crucial for the mask effect. Padding/margin tweaks specifically for typography clipping issues */}
                    <motion.span
                        variants={child}
                        className="inline-block"
                    >
                        {word}
                    </motion.span>
                </div>
            ))}
        </motion.div>
    );
}
