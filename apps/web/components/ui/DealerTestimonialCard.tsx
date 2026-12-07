"use client";
import React from "react";
import { motion } from "framer-motion";
import { Star, MapPin, Quote } from "lucide-react";

import Image from "next/image";

interface Testimonial {
    _id: string;
    name: string;
    location?: string;
    text: string;
    image: string;
    rating?: number;
}

export const DealerTestimonialCard = ({ testimonial }: { testimonial: Testimonial }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.5 }}
            className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 border border-blue-100"
        >
            <div className="flex items-start gap-4 mb-4">
                <Image
                    src={testimonial.image}
                    alt={`${testimonial.name} - Askaar Crop Care Dealer`}
                    width={64}
                    height={64}
                    className="w-16 h-16 rounded-full object-cover ring-4 ring-blue-100"
                />
                <div className="flex-1">
                    <h3 className="font-bold text-lg text-gray-900">{testimonial.name}</h3>
                    {testimonial.location && (
                        <div className="flex items-center gap-1 text-sm text-gray-600 mt-1">
                            <MapPin className="w-3 h-3" />
                            <span>{testimonial.location}</span>
                        </div>
                    )}
                    {testimonial.rating && (
                        <div className="flex items-center gap-1 mt-2">
                            {[...Array(5)].map((_, i) => (
                                <Star
                                    key={i}
                                    className={`w-4 h-4 ${i < testimonial.rating! ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
                                        }`}
                                />
                            ))}
                        </div>
                    )}
                </div>
                <Quote className="w-8 h-8 text-blue-200" />
            </div>
            <p className="text-gray-700 leading-relaxed italic">{testimonial.text}</p>
        </motion.div>
    );
};
