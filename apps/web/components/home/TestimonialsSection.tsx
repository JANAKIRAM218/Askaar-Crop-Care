'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Quote, Star, ArrowRight } from 'lucide-react';

interface Testimonial {
  _id?: string;
  name?: string;
  role?: string;
  location?: string;
  text?: string;
  rating?: number;
}

function getTestimonialText(testimonial: any): string {
  if (!testimonial) return '';
  if (typeof testimonial.text === 'string' && testimonial.text.trim().length > 0) {
    return testimonial.text.trim();
  }

  if (testimonial.content) {
    if (typeof testimonial.content === 'string') {
      return testimonial.content.trim();
    }
    return (
      testimonial.content.en || testimonial.content.text || testimonial.content?.message || ''
    ).trim();
  }

  if (typeof testimonial.message === 'string') {
    return testimonial.message.trim();
  }

  return '';
}

const fallbackTestimonials: Testimonial[] = [
  {
    _id: 'fallback-1',
    name: 'Ramesh Kumar',
    role: 'Paddy Farmer, Punjab',
    text: "Askaar products doubled my yield in just one season. The Oxyzen growth promoter and bio-fertilizers gave my paddy crop a noticeable boost. I've never seen results like this from any other brand.",
    rating: 5,
  },
  {
    _id: 'fallback-2',
    name: 'Suresh Reddy',
    role: 'Chilli Farmer, Andhra Pradesh',
    text: "Best bio-pesticides I have ever used. They controlled the pest attack completely without harming the crop or soil. Askaar's technical team also guided me on the right dosage and timing.",
    rating: 5,
  },
  {
    _id: 'fallback-3',
    name: 'Manoj Patel',
    role: 'Cotton Farmer, Gujarat',
    text: "Soil health improved dramatically after using Askaar's bio-fertilizers for two consecutive seasons. My cotton yield is up and input costs are down. Truly a farmer-friendly company.",
    rating: 5,
  },
];

function StarRating({ rating = 5 }: { rating?: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`w-4 h-4 ${
            i < rating ? 'text-amber-400 fill-amber-400' : 'text-gray-200'
          }`}
        />
      ))}
    </div>
  );
}

function truncateText(text: string, maxLength: number): { truncated: string; isTruncated: boolean } {
  if (!text || text.length <= maxLength) {
    return { truncated: text || '', isTruncated: false };
  }
  return {
    truncated: text.slice(0, maxLength).trimEnd() + '...',
    isTruncated: true,
  };
}

function TestimonialCard({
  testimonial,
  index,
}: {
  testimonial: Testimonial;
  index: number;
}) {
  const [expanded, setExpanded] = useState(false);
  const safeText = testimonial.text || '';
  const { truncated, isTruncated } = truncateText(safeText, 150);
  const displayText = expanded ? safeText : truncated;
  const initial = (testimonial.name?.charAt(0) || 'U').toUpperCase();

  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.6,
        delay: index * 0.1,
        ease: [0.21, 0.45, 0.27, 0.9],
      }}
      className="group relative bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-500 hover:-translate-y-1 border-t-[3px] border-green-500 overflow-hidden"
    >
      <div className="p-7">
        {/* Quote icon */}
        <Quote className="w-8 h-8 text-green-200 mb-4" strokeWidth={1.5} />

        {/* Testimonial text */}
        <p className="text-gray-600 leading-relaxed mb-1 italic min-h-[4.5rem]">
          &ldquo;{displayText}&rdquo;
        </p>

        {/* Read more toggle */}
        {isTruncated && (
          <button
            onClick={() => setExpanded(!expanded)}
            className="text-green-600 text-sm font-medium hover:text-green-700 transition-colors mb-4"
          >
            {expanded ? 'Show less' : 'Read more'}
          </button>
        )}
        {!isTruncated && <div className="mb-4" />}

        {/* Star rating */}
        <div className="mb-5">
          <StarRating rating={testimonial.rating ?? 5} />
        </div>

        {/* Farmer info */}
        <div className="flex items-center gap-3 pt-5 border-t border-gray-100">
          <div className="w-11 h-11 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
            <span className="text-green-700 font-bold text-lg">{initial}</span>
          </div>
          <div>
            <h4 className="font-bold text-gray-900 text-sm">{testimonial.name}</h4>
            <p className="text-xs text-gray-500">
              {testimonial.role}
              {testimonial.location ? `, ${testimonial.location}` : ''}
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function TestimonialsSection() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const apiUrl =
      process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';

    async function fetchTestimonials() {
      try {
        const res = await fetch(`${apiUrl}/testimonials`, {
          next: { revalidate: 60 },
        } as RequestInit);

        if (!res.ok) throw new Error('Failed to fetch');

        const data = await res.json();
        const rawTestimonials = Array.isArray(data)
          ? data
          : data?.data ?? data?.testimonials ?? [];

        const list: Testimonial[] = rawTestimonials
          .map((t: any, index: number) => ({
            _id: t._id ?? t.id ?? `testimonial-${index}`,
            name: t.name || t.farmerName?.en || 'Anonymous',
            role: t.role || 'Customer',
            location: t.location || '',
            text: getTestimonialText(t),
            rating: typeof t.rating === 'number' ? t.rating : 5,
          }))
          .filter((t: Testimonial) => t.text && t.text.length > 0);

        if (list.length > 0) {
          setTestimonials(list.slice(0, 6));
        } else {
          setTestimonials(fallbackTestimonials);
        }
      } catch {
        setTestimonials(fallbackTestimonials);
      } finally {
        setLoading(false);
      }
    }

    fetchTestimonials();
  }, []);

  const displayTestimonials = testimonials.length > 0 ? testimonials : fallbackTestimonials;

  return (
    <section className="relative py-24 md:py-32 bg-gradient-to-b from-green-50 to-emerald-50/50 overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section header */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-block text-sm font-semibold uppercase tracking-[0.2em] text-green-700 mb-4"
          >
            Testimonials
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 font-cinzel"
          >
            What Farmers Say About Us
          </motion.h2>
        </div>

        {/* Loading skeleton */}
        {loading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {Array.from({ length: 3 }).map((_, i) => (
              <div
                key={i}
                className="bg-white rounded-xl p-7 shadow-sm border-t-[3px] border-green-200 animate-pulse"
              >
                <div className="h-4 bg-gray-200 rounded w-8 mb-4" />
                <div className="space-y-2 mb-6">
                  <div className="h-3 bg-gray-200 rounded w-full" />
                  <div className="h-3 bg-gray-200 rounded w-5/6" />
                  <div className="h-3 bg-gray-200 rounded w-4/6" />
                </div>
                <div className="flex gap-1 mb-5">
                  {Array.from({ length: 5 }).map((_, j) => (
                    <div key={j} className="w-4 h-4 bg-gray-200 rounded" />
                  ))}
                </div>
                <div className="flex items-center gap-3 pt-5 border-t border-gray-100">
                  <div className="w-11 h-11 bg-gray-200 rounded-full" />
                  <div className="space-y-1.5">
                    <div className="h-3 bg-gray-200 rounded w-24" />
                    <div className="h-2.5 bg-gray-200 rounded w-32" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Testimonial cards grid */}
        {!loading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {displayTestimonials.map((testimonial, index) => (
              <TestimonialCard
                key={testimonial._id || `testimonial-${index}`}
                testimonial={testimonial}
                index={index}
              />
            ))}
          </div>
        )}

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center mt-14"
        >
          <Link
            href="/testimonials"
            className="inline-flex items-center gap-2 text-green-700 font-bold text-lg hover:gap-3 transition-all duration-300 group"
          >
            View All Testimonials
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
