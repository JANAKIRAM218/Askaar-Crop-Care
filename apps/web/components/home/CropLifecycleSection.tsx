'use client';

import { motion } from 'framer-motion';
import { Sprout, Sun, CloudRain, Wheat } from 'lucide-react';

const stages = [
  {
    id: 1,
    title: 'Seed Treatment',
    desc: 'Protect seeds from soil-borne pathogens and boost germination rates.',
    icon: Sprout,
    color: 'text-emerald-600',
    bg: 'bg-emerald-100',
    border: 'border-emerald-200'
  },
  {
    id: 2,
    title: 'Vegetative Growth',
    desc: 'Accelerate root development and foliage expansion.',
    icon: Sun,
    color: 'text-amber-500',
    bg: 'bg-amber-100',
    border: 'border-amber-200'
  },
  {
    id: 3,
    title: 'Flowering & Fruiting',
    desc: 'Enhance flower retention and maximize fruit setting.',
    icon: CloudRain,
    color: 'text-blue-500',
    bg: 'bg-blue-100',
    border: 'border-blue-200'
  },
  {
    id: 4,
    title: 'Harvesting',
    desc: 'Achieve premium quality, higher weight, and longer shelf life.',
    icon: Wheat,
    color: 'text-orange-600',
    bg: 'bg-orange-100',
    border: 'border-orange-200'
  }
];

export default function CropLifecycleSection() {
  return (
    <section className="relative py-24 bg-[#FAFAFA] overflow-hidden">
      {/* Organic Background Shape */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
         <svg viewBox="0 0 1440 320" className="absolute top-0 w-full h-auto text-green-50 opacity-50" fill="currentColor">
           <path d="M0,192L48,176C96,160,192,128,288,138.7C384,149,480,203,576,213.3C672,224,768,192,864,165.3C960,139,1056,117,1152,128C1248,139,1344,181,1392,202.7L1440,224L1440,0L1392,0C1344,0,1248,0,1152,0C1056,0,960,0,864,0C768,0,672,0,576,0C480,0,384,0,288,0C192,0,96,0,48,0L0,0Z"></path>
         </svg>
      </div>

      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <span className="inline-flex items-center gap-1.5 py-1 px-2.5 rounded-md bg-green-100 text-green-800 text-[10px] font-bold tracking-widest mb-3 uppercase">
             The Farmer's Journey
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 font-cinzel mb-4">
            Nutrition for Every Stage
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto">
            From the moment the seed touches the soil to the day of harvest, Askaar Crop Care provides targeted bio-solutions to protect and nourish your crop.
          </p>
        </div>

        {/* Flowing Organic Timeline */}
        <div className="relative mt-20">
            {/* SVG Connecting Line (Hidden on mobile, visible on desktop) */}
            <div className="hidden md:block absolute top-0 left-[12.5%] right-[12.5%] h-[192px] z-0 pointer-events-none">
                <svg width="100%" height="100%" viewBox="0 0 1000 192" preserveAspectRatio="none" className="overflow-visible">
                    <motion.path
                        initial={{ pathLength: 0 }}
                        whileInView={{ pathLength: 1 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 2, ease: "easeInOut" }}
                        d="M 0,48 C 166,48 166,144 333.33,144 C 500,144 500,48 666.67,48 C 833,48 833,144 1000,144"
                        fill="none"
                        stroke="url(#gradient)"
                        strokeWidth="3"
                    />
                    <defs>
                        <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" stopColor="#10b981" />
                            <stop offset="33%" stopColor="#f59e0b" />
                            <stop offset="66%" stopColor="#3b82f6" />
                            <stop offset="100%" stopColor="#ea580c" />
                        </linearGradient>
                    </defs>
                </svg>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-4 relative z-10">
                {stages.map((stage, index) => (
                    <motion.div
                        key={stage.id}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: index * 0.2 }}
                        className={`flex flex-col items-center text-center ${index % 2 === 1 ? 'md:mt-24' : ''}`}
                    >
                        <div className={`w-24 h-24 rounded-full ${stage.bg} ${stage.border} border-4 flex items-center justify-center mb-6 shadow-xl relative`}>
                            <stage.icon className={`w-10 h-10 ${stage.color}`} />
                            {/* Number Badge */}
                            <div className={`absolute -top-3 -right-3 w-8 h-8 rounded-full bg-white shadow-md flex items-center justify-center font-bold text-sm ${stage.color}`}>
                                {stage.id}
                            </div>
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 mb-3 font-cinzel">{stage.title}</h3>
                        <p className="text-gray-500 text-sm leading-relaxed px-2">{stage.desc}</p>
                    </motion.div>
                ))}
            </div>
        </div>
      </div>
    </section>
  );
}
