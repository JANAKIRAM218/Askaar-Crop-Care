import Image from 'next/image';
import React from 'react';

interface DiagonalSectionProps {
    title: string;
    description: string;
    imageSrc: string;
    features?: string[];
    imagePosition?: 'left' | 'right';
    className?: string;
}

export default function DiagonalSection({
    title,
    description,
    imageSrc,
    features = [],
    imagePosition = 'left',
    className = '',
}: DiagonalSectionProps) {
    return (
        <div className={`relative flex flex-col md:flex-row min-h-[500px] overflow-hidden group ${className}`}>
            {/* Image Side */}
            <div className={`relative w-full md:w-1/2 h-[400px] md:h-auto overflow-hidden ${imagePosition === 'right' ? 'md:order-2' : ''}`}>
                <Image
                    src={imageSrc}
                    alt={`${title} - Askaar Crop Care Agricultural Solutions`}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-black/10"></div>
            </div>

            {/* Content Side */}
            <div className={`relative w-full md:w-1/2 bg-white p-8 md:py-16 flex flex-col justify-center z-20 
                ${imagePosition === 'right' ? 'md:order-1 md:pr-28 md:pl-12' : 'md:pl-28 md:pr-12'}
            `}>
                <h2 className="text-2xl md:text-3xl font-bold text-green-800 mb-4">{title}</h2>
                <p className="text-gray-600 text-base leading-relaxed mb-6">{description}</p>

                {features.length > 0 && (
                    <ul className="space-y-2">
                        {features.map((feature, index) => (
                            <li key={index} className="flex items-center text-gray-700 font-medium text-sm">
                                <span className="w-1.5 h-1.5 bg-green-500 rounded-full mr-3"></span>
                                {feature}
                            </li>
                        ))}
                    </ul>
                )}
            </div>

            {/* Diagonal Separator - Desktop Only */}
            <div
                className={`hidden md:block absolute top-0 bottom-0 w-32 bg-white z-30 transition-shadow duration-300
          ${imagePosition === 'left'
                        ? 'left-1/2 -translate-x-1/2 -skew-x-[12deg] border-l-4 border-white group-hover:shadow-[-20px_0_30px_-10px_rgba(0,0,0,0.2)]'
                        : 'left-1/2 -translate-x-1/2 skew-x-[12deg] border-r-4 border-white group-hover:shadow-[20px_0_30px_-10px_rgba(0,0,0,0.2)]'
                    }
        `}
            ></div>
        </div>
    );
}
