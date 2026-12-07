'use client';
import { useRef } from 'react';
import { motion, useInView, Variant } from 'framer-motion';
import { cn } from '@/utils/cn'; // Assuming utils/cn exists, or I will create it.


type TextRevealProps = {
    text: string;
    className?: string;
    delay?: number;
    direction?: 'up' | 'down';
};

export const TextReveal = ({ text, className, delay = 0 }: TextRevealProps) => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: '-10% 0px' });

    const words = text.split(' ');

    const container: { hidden: Variant; visible: Variant } = {
        hidden: { opacity: 0 },
        visible: (i = 1) => ({
            opacity: 1,
            transition: { staggerChildren: 0.12, delayChildren: 0.04 * i + delay },
        }),
    };

    const child: { hidden: Variant; visible: Variant } = {
        hidden: {
            opacity: 0,
            y: 20,
            filter: 'blur(10px)',
            transition: {
                type: 'spring',
                damping: 12,
                stiffness: 100,
            },
        },
        visible: {
            opacity: 1,
            y: 0,
            filter: 'blur(0px)',
            transition: {
                type: 'spring',
                damping: 12,
                stiffness: 100,
            },
        },
    };

    return (
        <motion.h2
            ref={ref}
            style={{ overflow: 'hidden', display: 'flex', flexWrap: 'wrap' }}
            variants={container}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            className={cn('flex flex-wrap', className)}
        >
            {words.map((word, index) => (
                <motion.span variants={child} style={{ marginRight: '0.2em' }} key={index}>
                    {word}
                </motion.span>
            ))}
        </motion.h2>
    );
};

export const FadeIn = ({ children, className, delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: '-20% 0px' });

    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8, ease: [0.21, 0.45, 0.27, 0.9], delay }}
            className={className}
        >
            {children}
        </motion.div>
    );
};
