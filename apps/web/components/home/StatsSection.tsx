'use client';

import { useRef, useEffect } from 'react';
import {
  motion,
  useInView,
  useSpring,
  useMotionValue,
} from 'framer-motion';
import { Users, MapPin, Package, Award } from 'lucide-react';

const stats = [
  { id: 1, label: 'Happy Farmers', value: 5000, suffix: '+', icon: Users, iconColor: 'text-emerald-400', iconBg: 'bg-emerald-400/10' },
  { id: 2, label: 'Acres Treated', value: 25000, suffix: '+', icon: MapPin, iconColor: 'text-sky-400', iconBg: 'bg-sky-400/10' },
  { id: 3, label: 'Proven Products', value: 40, suffix: '+', icon: Package, iconColor: 'text-amber-400', iconBg: 'bg-amber-400/10' },
  { id: 4, label: 'Dealer Partners', value: 120, suffix: '+', icon: Award, iconColor: 'text-purple-400', iconBg: 'bg-purple-400/10' },
];

function AnimatedCounter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const motionValue = useMotionValue(0);
  const springValue = useSpring(motionValue, { stiffness: 40, damping: 25, duration: 2500 });
  const isInView = useInView(ref, { once: true, margin: '-20px' });

  useEffect(() => {
    if (isInView) motionValue.set(value);
  }, [isInView, value, motionValue]);

  useEffect(() => {
    const unsubscribe = springValue.on('change', (latest) => {
      if (ref.current) {
        ref.current.textContent = Math.floor(latest).toLocaleString('en-IN') + suffix;
      }
    });
    return unsubscribe;
  }, [springValue, suffix]);

  return <span ref={ref} className="text-3xl lg:text-4xl font-bold text-white tracking-tight font-cinzel" />;
}

export default function StatsSection() {
  return (
    <section className="relative -mt-16 z-30 pb-16 pt-0">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-[#0a0f0d] rounded-3xl p-6 lg:p-10 shadow-2xl border border-gray-800 relative overflow-hidden"
        >
          {/* Subtle Background Glow */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-0 left-[20%] w-[300px] h-[300px] rounded-full bg-green-500/10 blur-[100px]" />
          </div>

          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-12">
            <div className="lg:w-1/4 text-center lg:text-left border-b lg:border-b-0 lg:border-r border-gray-800 pb-6 lg:pb-0 lg:pr-8">
              <h2 className="text-2xl font-bold text-white font-cinzel leading-tight mb-2">Trusted <br className="hidden lg:block"/> Nationwide</h2>
              <p className="text-gray-400 text-sm">Empowering Indian Agriculture</p>
            </div>
            
            <div className="lg:w-3/4 w-full grid grid-cols-2 md:grid-cols-4 gap-6">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="flex flex-col items-center lg:items-start text-center lg:text-left group"
                >
                  <div className={`w-10 h-10 rounded-xl ${stat.iconBg} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    <stat.icon className={`w-5 h-5 ${stat.iconColor}`} strokeWidth={2} />
                  </div>
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                  <p className="mt-1 text-sm font-medium text-gray-400">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
