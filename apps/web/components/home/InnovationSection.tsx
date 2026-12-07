'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { Leaf, Cpu, Microscope, Sparkles } from 'lucide-react';
import Link from 'next/link';

export default function InnovationSection() {
  return (
    <section className="relative py-20 bg-white overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <span className="inline-flex items-center gap-1.5 py-1 px-2.5 rounded-md bg-blue-50 text-blue-700 text-[10px] font-bold tracking-widest mb-3 uppercase">
            <Cpu className="w-3.5 h-3.5" /> Ag-Tech Innovation
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 font-cinzel mb-4">
            The Future of Farming is Here
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto">
            At Askaar Crop Care, we merge traditional agricultural wisdom with cutting-edge technology to create solutions that are highly effective, deeply sustainable, and fiercely innovative.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:w-1/2 relative rounded-[2rem] overflow-hidden shadow-2xl aspect-[4/3] group"
          >
            <Image
              src="/images/ag_drone.png"
              alt="Agricultural Drone Technology"
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
            <div className="absolute bottom-6 left-6 right-6">
                <div className="bg-white/20 backdrop-blur-md border border-white/30 rounded-2xl p-4 text-white">
                    <h4 className="font-bold text-lg flex items-center gap-2"><Sparkles className="w-5 h-5 text-blue-300"/> Precision Agriculture</h4>
                    <p className="text-sm text-gray-200 mt-1">Our latest bio-formulations are optimized for drone spraying and precision application.</p>
                </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:w-1/2 grid grid-cols-1 sm:grid-cols-2 gap-6"
          >
            <div className="bg-gray-50 rounded-2xl p-6 border border-gray-100 hover:shadow-lg transition-all">
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600 mb-4">
                    <Microscope className="w-6 h-6"/>
                </div>
                <h3 className="font-bold text-gray-900 mb-2">Nanotechnology</h3>
                <p className="text-sm text-gray-500 leading-relaxed">Advanced nano-formulations ensure deeper penetration and higher absorption rates in crops.</p>
            </div>
            
            <div className="bg-gray-50 rounded-2xl p-6 border border-gray-100 hover:shadow-lg transition-all">
                <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center text-green-600 mb-4">
                    <Leaf className="w-6 h-6"/>
                </div>
                <h3 className="font-bold text-gray-900 mb-2">Bio-Engineering</h3>
                <p className="text-sm text-gray-500 leading-relaxed">Proprietary microbial strains bred for high resistance to heat and extreme environmental stress.</p>
            </div>

            <div className="bg-gray-50 rounded-2xl p-6 border border-gray-100 hover:shadow-lg transition-all sm:col-span-2 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                    <h3 className="font-bold text-gray-900 mb-1">Discover Our Research</h3>
                    <p className="text-sm text-gray-500">Learn how our R&D facility is shaping the future.</p>
                </div>
                <Link href="/about" className="bg-blue-600 text-white px-6 py-2.5 rounded-full text-sm font-bold hover:bg-blue-700 transition-colors whitespace-nowrap">
                    View R&D Labs
                </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
