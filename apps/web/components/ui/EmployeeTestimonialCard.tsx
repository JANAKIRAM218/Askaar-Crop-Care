"use client";
import React from "react";
import { motion } from "framer-motion";
import { Briefcase, MapPin, TrendingUp } from "lucide-react";

import Image from "next/image";

interface Testimonial {
    _id: string;
    name: string;
    location?: string;
    text: string;
    image: string;
}

export const EmployeeTestimonialCard = ({ testimonial, index }: { testimonial: Testimonial; index: number }) => {
    const isEven = index % 2 === 0;

    return (
        <motion.div
            initial={{ opacity: 0, x: isEven ? -50 : 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className={`flex flex-col md:flex-row gap-6 items-center ${isEven ? "md:flex-row" : "md:flex-row-reverse"} mb-12`}
        >
            <div className="relative flex-shrink-0">
                <div className="absolute inset-0 bg-gradient-to-br from-purple-400 to-pink-400 rounded-2xl blur-lg opacity-30"></div>
                <Image
                    src={testimonial.image}
                    alt={`${testimonial.name} - Askaar Crop Care Team Member`}
                    width={160}
                    height={160}
                    className="relative w-32 h-32 md:w-40 md:h-40 rounded-2xl object-cover shadow-2xl ring-4 ring-white"
                />
                <div className="absolute -bottom-3 -right-3 bg-purple-600 text-white p-3 rounded-full shadow-lg">
                    <Briefcase className="w-5 h-5" />
                </div>
            </div>

            <div className={`flex-1 ${isEven ? "md:text-left" : "md:text-right"}`}>
                <div className="bg-white rounded-2xl p-6 shadow-xl border-l-4 border-purple-500">
                    <div className="flex items-center gap-2 mb-3">
                        <TrendingUp className="w-5 h-5 text-purple-600" />
                        <h3 className="font-bold text-xl text-gray-900">{testimonial.name}</h3>
                    </div>
                    {testimonial.location && (
                        <div className="flex items-center gap-1 text-sm text-gray-600 mb-4">
                            <MapPin className="w-4 h-4" />
                            <span>{testimonial.location}</span>
                        </div>
                    )}
                    <p className="text-gray-700 leading-relaxed">{testimonial.text}</p>
                    <div className="mt-4 pt-4 border-t border-gray-100">
                        <span className="text-sm font-medium text-purple-600">Field Report</span>
                    </div>
                </div>
            </div>
        </motion.div>
    );
};
