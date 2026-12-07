'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Target, Eye, Heart, CheckCircle2, TrendingUp, Users, ShieldCheck, BadgePercent, Sprout, Building2, ChevronRight, Truck, Award } from 'lucide-react';

function useInView(options = { threshold: 0.1, triggerOnce: true }) {
    const [isInView, setIsInView] = useState(false);
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) {
                setIsInView(true);
                if (options.triggerOnce && ref.current) observer.unobserve(ref.current);
            } else if (!options.triggerOnce) {
                setIsInView(false);
            }
        }, options);

        if (ref.current) observer.observe(ref.current);
        return () => observer.disconnect();
    }, [options]);

    return { ref, isInView };
}

export default function AboutContent() {
    const { ref: heroRef, isInView: heroInView } = useInView();
    const { ref: farmersRef, isInView: farmersInView } = useInView();
    const { ref: dealersRef, isInView: dealersInView } = useInView();
    const { ref: bentoRef, isInView: bentoInView } = useInView();
    const { ref: timelineRef, isInView: timelineInView } = useInView();

    const timelineData = [
        { year: '2014', title: 'Founded', desc: 'Started in Hyderabad with a sustainable vision.' },
        { year: '2018', title: 'Bio-Line', desc: 'Launched Bio-Pesticides, expanded to AP.' },
        { year: '2022', title: 'Growth', desc: 'Crossed 2000+ farmers, strong dealer network.' },
        { year: '2026', title: 'Future', desc: 'Pursuing ISO certification, Pan-India reach.' }
    ];

    return (
        <main className="overflow-hidden bg-[#FAFAFA]">
            
            {/* HERO SECTION - PARALLAX BACKGROUND */}
            <section className="relative h-[80vh] min-h-[600px] flex items-center justify-center overflow-hidden" ref={heroRef}>
                {/* Fixed Parallax Background */}
                <div 
                    className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat bg-fixed transform scale-105"
                    style={{ backgroundImage: 'url("/images/field_review.png")' }}
                ></div>
                {/* Dark Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-950/70 to-gray-950/40 z-10"></div>
                
                <div className="relative z-20 max-w-5xl mx-auto px-4 text-center">
                    <span className={`inline-block py-1.5 px-4 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-green-300 text-sm font-bold tracking-widest mb-6 uppercase transition-all duration-1000 ${heroInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                        Our Story
                    </span>
                    <h1 className={`text-5xl md:text-6xl lg:text-[5rem] font-bold text-white mb-6 leading-[1.1] tracking-tight font-cinzel transition-all duration-1000 delay-200 ${heroInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                        Cultivating Excellence, <br/> Harvesting Success.
                    </h1>
                    <p className={`text-lg md:text-xl text-gray-300 mb-10 leading-relaxed max-w-2xl mx-auto font-light transition-all duration-1000 delay-400 ${heroInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                        Empowering Indian agriculture since 2014 with scientifically formulated bio-organic crop protection that delivers real results season after season.
                    </p>
                </div>
                
                {/* Fade into next section */}
                <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#FAFAFA] to-transparent z-20"></div>
            </section>

            {/* FARMERS COMPACT SECTION */}
            <section className="py-20 relative z-30 -mt-10" ref={farmersRef}>
                <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="bg-white rounded-[2rem] shadow-[0_20px_50px_rgba(0,0,0,0.06)] overflow-hidden border border-gray-100 flex flex-col lg:flex-row">
                        <div className="lg:w-1/2 p-10 lg:p-14 flex flex-col justify-center">
                            <span className="text-green-600 text-xs font-bold tracking-[0.2em] uppercase mb-3">For Farmers</span>
                            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 leading-tight font-sans">
                                Maximizing Your Yield, <br/> Protecting Your Soil.
                            </h2>
                            <p className="text-gray-500 mb-8 leading-relaxed text-[15px]">
                                We understand that your land is your legacy. Our products are rigorously tested to ensure they eliminate pests and boost growth without leaving harmful chemical residues behind. 
                            </p>
                            
                            <div className="grid grid-cols-2 gap-x-6 gap-y-4 mb-8">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full bg-green-50 flex items-center justify-center text-green-600"><TrendingUp size={18} /></div>
                                    <span className="font-semibold text-gray-800 text-sm">Higher Yields</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full bg-green-50 flex items-center justify-center text-green-600"><ShieldCheck size={18} /></div>
                                    <span className="font-semibold text-gray-800 text-sm">Crop Protection</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full bg-green-50 flex items-center justify-center text-green-600"><Sprout size={18} /></div>
                                    <span className="font-semibold text-gray-800 text-sm">Soil Health</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full bg-green-50 flex items-center justify-center text-green-600"><CheckCircle2 size={18} /></div>
                                    <span className="font-semibold text-gray-800 text-sm">Eco-Friendly</span>
                                </div>
                            </div>
                            
                            <Link href="/products" className="inline-flex items-center text-green-700 font-bold hover:text-green-800 transition-all group w-max">
                                Explore our solutions <ChevronRight className="ml-1 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                            </Link>
                        </div>
                        
                        <div className="lg:w-1/2 relative min-h-[400px]">
                            <Image 
                                src="/images/farmer_holding_product.png" 
                                alt="Farmer with Askaar Product" 
                                fill 
                                className="object-cover"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* DEALERS COMPACT SECTION */}
            <section className="py-10" ref={dealersRef}>
                <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="bg-[#0A1A12] rounded-[2rem] shadow-2xl overflow-hidden flex flex-col lg:flex-row-reverse text-white">
                        <div className="lg:w-1/2 p-10 lg:p-14 flex flex-col justify-center relative z-10">
                            {/* Texture */}
                            <div className="absolute inset-0 opacity-10 mix-blend-overlay pointer-events-none" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}></div>
                            
                            <span className="text-[#34D399] text-xs font-bold tracking-[0.2em] uppercase mb-3 relative z-10">For Dealer Partners</span>
                            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 leading-tight font-sans relative z-10">
                                Grow Your Business <br/> With a Trusted Brand.
                            </h2>
                            <p className="text-gray-400 mb-8 leading-relaxed text-[15px] relative z-10">
                                Join a rapidly expanding pan-India network. We empower our dealer partners with industry-leading margins, extensive marketing support, and products that farmers ask for by name.
                            </p>
                            
                            <div className="grid grid-cols-2 gap-x-6 gap-y-4 mb-8 relative z-10">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-[#34D399]"><BadgePercent size={18} /></div>
                                    <span className="font-semibold text-gray-200 text-sm">High Margins</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-[#34D399]"><Users size={18} /></div>
                                    <span className="font-semibold text-gray-200 text-sm">Marketing Support</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-[#34D399]"><Truck size={18} /></div>
                                    <span className="font-semibold text-gray-200 text-sm">Fast Logistics</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-[#34D399]"><Building2 size={18} /></div>
                                    <span className="font-semibold text-gray-200 text-sm">Training Programs</span>
                                </div>
                            </div>
                            
                            <Link href="/contact?type=dealer" className="inline-flex items-center text-[#34D399] font-bold hover:text-white transition-all group w-max relative z-10">
                                Become a Partner <ChevronRight className="ml-1 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                            </Link>
                        </div>
                        
                        <div className="lg:w-1/2 relative min-h-[400px]">
                            <Image 
                                src="/images/dealer_discussion.png" 
                                alt="Dealer Discussion" 
                                fill 
                                className="object-cover"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* R&D SECTION */}
            <section className="py-16 bg-white overflow-hidden relative">
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-50/50 rounded-full blur-3xl -z-10 translate-x-1/3 -translate-y-1/3"></div>
                <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
                        <div className="lg:w-1/2 relative">
                            <div className="relative rounded-[2rem] overflow-hidden shadow-2xl aspect-square lg:aspect-[4/5] group border border-gray-100">
                                <Image
                                    src="/images/research_lab.png"
                                    alt="Askaar Crop Care R&D Laboratory"
                                    fill
                                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/60 via-transparent to-transparent"></div>
                                <div className="absolute bottom-8 left-8 right-8">
                                    <span className="bg-white/20 backdrop-blur-md text-white text-xs font-bold px-3 py-1.5 rounded-full border border-white/30">ISO 9001:2015 Certified Lab</span>
                                </div>
                            </div>
                        </div>
                        <div className="lg:w-1/2">
                            <span className="text-blue-600 text-xs font-bold tracking-[0.2em] uppercase mb-3 block">Science & Innovation</span>
                            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 font-cinzel leading-tight">
                                State-of-the-Art <br/> <span className="text-blue-600">Research & Development</span>
                            </h2>
                            <p className="text-[15px] text-gray-500 leading-relaxed mb-6">
                                Great agricultural products don't happen by accident. They are meticulously formulated, rigorously tested, and scientifically proven. At Askaar Crop Care, our R&D facility is the beating heart of our innovation.
                            </p>
                            <p className="text-[15px] text-gray-500 leading-relaxed mb-8">
                                Our team of agronomists, microbiologists, and chemical engineers work tirelessly to develop advanced bio-formulations. Every batch of our liquid bio-fertilizers and bio-pesticides undergoes stringent quality control to ensure zero chemical residue, maximum efficacy, and extended shelf life.
                            </p>
                            
                            <div className="grid grid-cols-2 gap-6">
                                <div className="border-l-2 border-blue-500 pl-4">
                                    <div className="text-2xl font-bold text-gray-900 mb-1">15+</div>
                                    <div className="text-sm font-semibold text-gray-600">Lead Scientists</div>
                                </div>
                                <div className="border-l-2 border-green-500 pl-4">
                                    <div className="text-2xl font-bold text-gray-900 mb-1">100%</div>
                                    <div className="text-sm font-semibold text-gray-600">Lab Tested Batches</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* BENTO BOX: MISSION, VISION, VALUES */}
            <section className="py-20" ref={bentoRef}>
                <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        
                        {/* Mission - Wide Card */}
                        <div className={`md:col-span-2 bg-white rounded-3xl p-8 lg:p-10 border border-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.03)] relative overflow-hidden group transition-all duration-700 ${bentoInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                            <div className="absolute right-0 top-0 w-64 h-64 bg-green-50 rounded-full blur-[80px] -mr-20 -mt-20 group-hover:scale-110 transition-transform"></div>
                            <div className="relative z-10 flex flex-col h-full justify-between">
                                <div>
                                    <div className="w-12 h-12 bg-green-100 rounded-2xl flex items-center justify-center text-green-700 mb-6">
                                        <Target className="w-6 h-6" />
                                    </div>
                                    <h3 className="text-2xl font-bold text-gray-900 mb-3 font-sans">Our Mission</h3>
                                    <p className="text-gray-500 leading-[1.7] text-[15px] max-w-lg">
                                        To formulate and deliver innovative, sustainable crop care solutions that maximize agricultural yield while protecting our soil and environment for future generations.
                                    </p>
                                </div>
                                <div className="mt-8 flex items-center gap-4 text-sm font-semibold text-gray-900">
                                    <div className="flex items-center gap-1.5"><Award className="w-4 h-4 text-green-600"/> ISO Certified</div>
                                    <div className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-green-600"/> Lab Tested</div>
                                </div>
                            </div>
                        </div>

                        {/* Vision - Tall Card */}
                        <div className={`bg-[#F4F9F6] rounded-3xl p-8 lg:p-10 border border-green-50 shadow-[0_4px_20px_rgba(0,0,0,0.03)] transition-all duration-700 delay-100 ${bentoInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                            <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-[#299557] mb-6 shadow-sm">
                                <Eye className="w-6 h-6" />
                            </div>
                            <h3 className="text-2xl font-bold text-gray-900 mb-3 font-sans">Our Vision</h3>
                            <p className="text-gray-500 leading-[1.7] text-[15px]">
                                A future where every Indian farmer has access to world-class agricultural technology, ensuring supreme food security and nationwide agricultural prosperity.
                            </p>
                        </div>

                        {/* Values - Wide Card */}
                        <div className={`md:col-span-3 bg-white rounded-3xl p-8 lg:p-10 border border-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.03)] transition-all duration-700 delay-200 flex flex-col md:flex-row items-center justify-between gap-8 ${bentoInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                            <div className="md:w-1/3">
                                <div className="w-12 h-12 bg-amber-50 rounded-2xl flex items-center justify-center text-amber-600 mb-4">
                                    <Heart className="w-6 h-6" />
                                </div>
                                <h3 className="text-2xl font-bold text-gray-900 mb-2 font-sans">Core Values</h3>
                                <p className="text-gray-500 text-[14px]">The principles that drive our innovation and partnerships.</p>
                            </div>
                            <div className="md:w-2/3 grid grid-cols-1 sm:grid-cols-3 gap-6 w-full">
                                <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100">
                                    <h4 className="font-bold text-gray-900 text-[15px] mb-1">Innovation</h4>
                                    <p className="text-xs text-gray-500 leading-relaxed">Continuous R&D in bio-organic formulations.</p>
                                </div>
                                <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100">
                                    <h4 className="font-bold text-gray-900 text-[15px] mb-1">Trust</h4>
                                    <p className="text-xs text-gray-500 leading-relaxed">Absolute transparency with farmers and dealers.</p>
                                </div>
                                <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100">
                                    <h4 className="font-bold text-gray-900 text-[15px] mb-1">Sustainability</h4>
                                    <p className="text-xs text-gray-500 leading-relaxed">Zero-residue, eco-friendly agricultural practices.</p>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </section>

            {/* COMPACT TIMELINE */}
            <section className="py-16 bg-white border-t border-gray-100" ref={timelineRef}>
                <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <span className="text-green-600 text-xs font-bold tracking-[0.2em] uppercase mb-2 block">Our Journey</span>
                        <h2 className="text-3xl font-bold text-gray-900 font-cinzel">A Decade of Growth</h2>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-6 relative">
                        {/* Connecting Line Desktop */}
                        <div className="hidden md:block absolute top-[40px] left-[10%] right-[10%] h-[2px] bg-gradient-to-r from-green-100 via-green-300 to-green-100 z-0"></div>
                        
                        {timelineData.map((item, idx) => (
                            <div key={item.year} className={`relative z-10 flex flex-col items-center text-center transition-all duration-700 delay-${idx*100} ${timelineInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                                <div className="w-20 h-20 bg-white rounded-full border-[4px] border-green-50 shadow-md flex items-center justify-center mb-4 text-green-700 font-bold text-lg font-sans">
                                    {item.year}
                                </div>
                                <h4 className="text-[17px] font-bold text-gray-900 mb-1">{item.title}</h4>
                                <p className="text-[13px] text-gray-500 max-w-[200px] mx-auto leading-relaxed">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </main>
    );
}
