'use client';

import { useRef, useEffect } from 'react';
import {
  motion,
  useInView,
  useSpring,
  useMotionValue,
} from 'framer-motion';
import { Wheat, Bug, IndianRupee, Sprout } from 'lucide-react';

const impactData = [
  { id: 1, title: 'Yield Increase', value: 35, unit: '%', desc: 'Average yield improvement in crops.', icon: Wheat, color: 'text-green-600', bg: 'bg-green-100', border: 'border-green-500' },
  { id: 2, title: 'Pest Control', value: 95, unit: '%', desc: 'Effective control of sucking pests.', icon: Bug, color: 'text-orange-600', bg: 'bg-orange-100', border: 'border-orange-500' },
  { id: 3, title: 'Cost Savings', value: 20, unit: '%', desc: 'Reduction in overall input costs.', icon: IndianRupee, color: 'text-blue-600', bg: 'bg-blue-100', border: 'border-blue-500' },
  { id: 4, title: 'Soil Health', value: 40, unit: '%', desc: 'Improvement in organic carbon.', icon: Sprout, color: 'text-purple-600', bg: 'bg-purple-100', border: 'border-purple-500' },
];

function AnimatedPercent({ value, unit }: { value: number; unit: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const motionValue = useMotionValue(0);
  const springValue = useSpring(motionValue, { stiffness: 40, damping: 25 });
  const isInView = useInView(ref, { once: true, margin: '-20px' });

  useEffect(() => {
    if (isInView) motionValue.set(value);
  }, [isInView, value, motionValue]);

  useEffect(() => {
    const unsub = springValue.on('change', (latest) => {
      if (ref.current) ref.current.textContent = Math.floor(latest) + unit;
    });
    return unsub;
  }, [springValue, unit]);

  return <span ref={ref} className="text-3xl font-bold text-gray-900 font-cinzel leading-none" />;
}

export default function ImpactSection() {
  return (
    <section className="relative py-16 lg:py-24 bg-[#FAFAFA] overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="flex flex-col lg:flex-row gap-12 items-center">
          <div className="lg:w-1/3">
            <span className="inline-flex items-center gap-1.5 py-1 px-2.5 rounded-md bg-[#EEF8F1] text-[#299557] text-[10px] font-bold tracking-widest mb-4 uppercase">
              Proven Results
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 font-cinzel leading-tight mb-4">
              Real Impact on Real Farms
            </h2>
            <p className="text-gray-500 text-[15px] leading-relaxed">
              We measure our success by the prosperity of our farmers. Years of rigorous testing and field applications demonstrate consistent, exceptional results across diverse soil types and crops.
            </p>
          </div>
          
          <div className="lg:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-4">
            {impactData.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className={`bg-white rounded-[1.25rem] p-5 shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-gray-100 hover:shadow-lg transition-all duration-300 flex items-center gap-5`}
              >
                <div className={`w-14 h-14 rounded-2xl ${item.bg} flex items-center justify-center flex-shrink-0`}>
                  <item.icon className={`w-7 h-7 ${item.color}`} strokeWidth={2} />
                </div>
                
                <div>
                  <div className="flex items-baseline gap-2 mb-1">
                    <AnimatedPercent value={item.value} unit={item.unit} />
                    <span className="text-[13px] font-bold text-gray-800 uppercase tracking-wide">{item.title}</span>
                  </div>
                  <p className="text-[12px] text-gray-500 leading-snug">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
