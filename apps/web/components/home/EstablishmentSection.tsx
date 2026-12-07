'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { CheckCircle2, ArrowRight } from 'lucide-react';

const features = [
  'Premium Bio Products',
  'Sustainable Farming',
  'Pan-India Dealer Network',
  'Expert Technical Support',
];

export default function EstablishmentSection() {
  return (
    <section className="relative py-16 lg:py-24 bg-white overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-16">
          {/* Left — Image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-1/2 relative"
          >
            <div className="relative rounded-[2rem] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.08)] aspect-[4/3] group">
              <Image
                src="/images/askaar-office.png"
                alt="Askaar Crop Care office"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900/40 via-transparent to-transparent" />
              
              {/* Est. Badge Overlay */}
              <div className="absolute bottom-6 left-6 bg-white/95 backdrop-blur px-6 py-3 rounded-2xl shadow-xl flex items-center gap-4 border border-white">
                <div className="w-12 h-12 bg-green-50 rounded-full flex items-center justify-center">
                    <span className="text-green-700 font-bold text-xl font-cinzel">10+</span>
                </div>
                <div>
                    <div className="text-[11px] font-bold tracking-widest text-gray-500 uppercase">Years of</div>
                    <div className="text-[15px] font-bold text-gray-900">Excellence</div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right — Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="w-full lg:w-1/2"
          >
            <span className="inline-flex items-center gap-1.5 py-1 px-2.5 rounded-md bg-[#EEF8F1] text-[#299557] text-[10px] font-bold tracking-widest mb-4 uppercase">
              Established 2014
            </span>

            <h2 className="text-3xl md:text-4xl lg:text-[2.5rem] font-bold text-gray-900 leading-[1.1] mb-5 font-cinzel">
              Establishing Trust in{' '}
              <span className="text-[#299557]">Indian Agriculture</span>
            </h2>

            <p className="text-[15px] text-gray-500 leading-[1.7] mb-4">
              Founded in Hyderabad, Askaar Crop Care has grown from a vision of sustainable farming into a trusted name in bio-organic crop protection. We develop premium bio-pesticides, bio-fertilizers, and growth promoters that boost yield while protecting soil health.
            </p>

            <div className="grid grid-cols-2 gap-y-3 gap-x-4 mb-8">
              {features.map((feature, i) => (
                <div key={feature} className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#299557] flex-shrink-0" />
                  <span className="text-gray-800 text-sm font-semibold">{feature}</span>
                </div>
              ))}
            </div>

            <Link
              href="/about"
              className="inline-flex items-center gap-2 bg-[#299557] text-white px-6 py-3 rounded-full text-sm font-bold hover:bg-green-800 transition-all duration-300 group shadow-lg shadow-green-600/20"
            >
              Read Our Full Story
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
