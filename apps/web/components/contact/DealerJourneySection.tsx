'use client';

import { motion } from 'framer-motion';
import { UserPlus, Package, Megaphone, TrendingUp } from 'lucide-react';

const steps = [
  {
    id: '01',
    title: 'Easy Onboarding',
    desc: 'Simple digital registration with dedicated account management and rapid approval.',
    icon: UserPlus,
  },
  {
    id: '02',
    title: 'Initial Stock & Kit',
    desc: 'Receive your first inventory batch along with complete branding and marketing collateral.',
    icon: Package,
  },
  {
    id: '03',
    title: 'Farmer Outreach',
    desc: 'Co-host local farmer meetings (Kisan Sabhas) sponsored by Askaar Crop Care.',
    icon: Megaphone,
  },
  {
    id: '04',
    title: 'High Margin Returns',
    desc: 'Enjoy industry-leading margins, volume bonuses, and rapid inventory turnover.',
    icon: TrendingUp,
  }
];

export default function DealerJourneySection() {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-green-50 to-transparent skew-x-12 translate-x-1/4 pointer-events-none"></div>
      
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center md:text-left mb-16 max-w-2xl">
          <span className="text-green-600 text-xs font-bold tracking-[0.2em] uppercase mb-3 block">Your Path to Profitability</span>
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6 font-cinzel leading-tight">
            The Dealer Growth Ladder
          </h2>
          <p className="text-gray-500 text-lg">
            We don't just sell you products; we build a sustainable business with you. Here is exactly how we help you scale your dealership from day one.
          </p>
        </div>

        {/* Staggered Ladder Layout */}
        <div className="flex flex-col gap-8 md:gap-0 mt-12 relative">
            {/* The vertical timeline line (desktop only) */}
            <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-green-100 via-green-500 to-green-100 -translate-x-1/2"></div>

            {steps.map((step, index) => (
                <motion.div 
                    key={step.id}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6, delay: index * 0.15 }}
                    className={`flex flex-col md:flex-row items-center justify-between w-full ${
                        index % 2 === 0 ? 'md:flex-row-reverse' : ''
                    } group`}
                >
                    {/* Empty Space for layout */}
                    <div className="hidden md:block w-5/12"></div>
                    
                    {/* Center Node */}
                    <div className="z-20 flex items-center justify-center w-12 h-12 rounded-full bg-white border-4 border-green-100 shadow-md group-hover:border-green-500 transition-colors duration-300 my-4 md:my-0">
                        <span className="text-green-700 font-bold font-cinzel">{step.id}</span>
                    </div>

                    {/* Content Card */}
                    <div className="w-full md:w-5/12 relative">
                        <div className={`bg-white p-8 rounded-3xl border border-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.03)] group-hover:shadow-xl transition-all duration-300 ${
                            index % 2 === 0 ? 'md:-ml-8' : 'md:-mr-8'
                        } relative overflow-hidden`}
                        >
                            <div className="absolute -right-4 -top-4 w-24 h-24 bg-green-50 rounded-full opacity-50 group-hover:scale-150 transition-transform duration-700 pointer-events-none"></div>
                            <div className="flex items-start gap-4 relative z-10">
                                <div className="p-3 bg-green-100 text-green-700 rounded-xl flex-shrink-0">
                                    <step.icon className="w-6 h-6" />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-gray-900 mb-2">{step.title}</h3>
                                    <p className="text-gray-500 leading-relaxed text-sm">{step.desc}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>
            ))}
        </div>
      </div>
    </section>
  );
}
