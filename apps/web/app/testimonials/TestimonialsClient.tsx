'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { ArrowRight, Leaf, ShieldAlert, MoveHorizontal, Quote, Star, MapPin, Store, Wheat, Bug, Sprout, CheckCircle, ChevronLeft, ChevronRight, Users, TrendingUp, Award, Play, ChevronDown } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { useLanguage } from '../../context/LanguageContext';
import { cn } from '@/utils/cn';
import BeforeAfterSection from '../../components/testimonials/BeforeAfterSection';
import { TestimonialsColumn } from '../../components/ui/TestimonialsColumn';
import { TestimonialSlider } from '../../components/ui/TestimonialSlider';
import { EmployeeTestimonialCard } from '../../components/ui/EmployeeTestimonialCard';

function useInView(options = { threshold: 0.1 }) {
    const [isInView, setIsInView] = useState(false);
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) {
                setIsInView(true);
                observer.unobserve(entry.target);
            }
        }, options);

        if (ref.current) observer.observe(ref.current);
        return () => observer.disconnect();
    }, [options]);

    return { ref, isInView };
}

const AnimatedCounter = ({ end, duration = 2000, suffix = '' }: { end: number, duration?: number, suffix?: string }) => {
    const [count, setCount] = useState(0);
    const { ref, isInView } = useInView();

    useEffect(() => {
        if (!isInView) return;
        
        let startTimestamp: number;
        const step = (timestamp: number) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            setCount(Math.floor(progress * end));
            if (progress < 1) {
                window.requestAnimationFrame(step);
            }
        };
        window.requestAnimationFrame(step);
    }, [isInView, end, duration]);

    return <span ref={ref}>{count}{suffix}</span>;
};

interface Testimonial {
    _id: string;
    name: string;
    role: 'farmer' | 'dealer' | 'employee';
    location?: string;
    content: any;
    mediaUrl?: string;
    mediaType?: 'image' | 'video';
    rating?: number;
    isFeatured?: boolean;
}

export default function TestimonialsClient({ initialTestimonials = [] }: { initialTestimonials: Testimonial[] }) {
    const { ref: heroRef, isInView: heroInView } = useInView();
    const { trans } = useLanguage();

    const [showAllEmployees, setShowAllEmployees] = useState(false);
    const INITIAL_EMPLOYEE_COUNT = 4;

    const dbFarmers = initialTestimonials.filter(t => t.role === 'farmer');
    const dbDealers = initialTestimonials.filter(t => t.role === 'dealer');
    const dbEmployees = initialTestimonials.filter(t => t.role === 'employee');

    const dummyFarmers: Testimonial[] = [
        { _id: 'f1', name: "Srinivas Reddy", location: "Telangana", content: { en: "After switching to Askaar Bio-Regimen, my paddy yield increased by 35%. The soil feels healthier and pests are gone." }, rating: 5, role: "farmer" },
        { _id: 'f2', name: "Patel Kumar", location: "Gujarat", content: { en: "I was struggling with bollworm in my cotton fields. Askaar's protective sprays completely eradicated them while saving my crop's quality." }, rating: 5, role: "farmer" },
        { _id: 'f3', name: "Ramesh Babu", location: "Andhra Pradesh", content: { en: "The growth promoters worked like magic on my chilli crop. The yield density is the best I've seen in 10 years." }, rating: 4, role: "farmer" }
    ];

    const dummyDealers: Testimonial[] = [
        { _id: 'd1', name: "Kisan Agro Center", location: "Maharashtra", content: { en: "Partnering with Askaar was the best business decision. High demand from farmers and excellent margins." }, rating: 5, role: "dealer" },
        { _id: 'd2', name: "Sri Sai Fertilizers", location: "Karnataka", content: { en: "The product quality is unmatched. Farmers keep coming back for Askaar products every season." }, rating: 5, role: "dealer" }
    ];
    
    const dummyEmployees: Testimonial[] = [
        { _id: 'e1', name: "Amit Singh", location: "Field Agronomist", content: { en: "Working with farmers on the ground, I've seen firsthand how Askaar products turn failing crops into record harvests." }, role: "employee" }
    ]

    const farmersList = dbFarmers.length > 0 ? dbFarmers : dummyFarmers;
    const dealersList = dbDealers.length > 0 ? dbDealers : dummyDealers;
    const employeesList = dbEmployees.length > 0 ? dbEmployees : dummyEmployees;

    // Helper to prevent 404s if the DB contains placeholder strings like "image" or "null"
    const getValidImageUrl = (url: string | undefined, fallback: string) => {
        if (!url || url === 'image' || url === 'null' || url === 'undefined') return fallback;
        return url;
    };

    // Transform farmer testimonials for the column component
    const transformedFarmers = farmersList.map(t => ({
        text: typeof t.content === 'object' ? trans(t.content) : t.content,
        image: getValidImageUrl(t.mediaUrl, 'https://images.unsplash.com/photo-1595152772835-219674b2a8a6?auto=format&fit=crop&w=400&q=80'),
        name: t.name,
        role: t.location || 'Farmer'
    }));

    const columnSize = Math.ceil(transformedFarmers.length / 3);
    const firstColumn = transformedFarmers.slice(0, columnSize);
    const secondColumn = transformedFarmers.slice(columnSize, columnSize * 2);
    const thirdColumn = transformedFarmers.slice(columnSize * 2);

    // Transform dealer testimonials
    const transformedDealers = dealersList.map(t => ({
        _id: t._id,
        name: t.name,
        location: t.location,
        text: typeof t.content === 'object' ? trans(t.content) : t.content,
        image: getValidImageUrl(t.mediaUrl, 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&q=80'),
        rating: t.rating
    }));

    // Transform employee testimonials
    const transformedEmployees = employeesList.map(t => ({
        _id: t._id,
        name: t.name,
        location: t.location,
        text: typeof t.content === 'object' ? trans(t.content) : t.content,
        image: getValidImageUrl(t.mediaUrl, 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&q=80')
    }));

    return (
        <main className="overflow-hidden bg-[var(--brand-warm-white)]">
            {/* SECTION 1: HERO */}
            <section className="relative py-24 bg-gradient-to-b from-green-50 to-[var(--brand-warm-white)]" ref={heroRef}>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h1 className={`text-5xl md:text-6xl font-cinzel font-bold text-gray-900 mb-6 ${heroInView ? 'animate-fade-in-up' : 'opacity-0'}`}>
                        Real Farmers. <span className="text-gradient-green">Real Results.</span>
                    </h1>
                    <p className={`text-lg text-gray-600 max-w-3xl mx-auto mb-16 ${heroInView ? 'animate-fade-in-up delay-100' : 'opacity-0'}`}>
                        Thousands of farmers across India have transformed their yields with Askaar Crop Care products. Here are their stories of growth, resilience, and success.
                    </p>
                    
                    <div className={`grid grid-cols-2 md:grid-cols-4 gap-6 ${heroInView ? 'animate-fade-in-up delay-200' : 'opacity-0'}`}>
                        <div className="bg-white p-6 rounded-2xl shadow-sm border border-green-100">
                            <Users className="w-8 h-8 text-green-600 mx-auto mb-3" />
                            <div className="text-3xl font-bold text-gray-900 mb-1"><AnimatedCounter end={5000} suffix="+" /></div>
                            <div className="text-sm text-gray-500 font-medium">Farmers Trust Us</div>
                        </div>
                        <div className="bg-white p-6 rounded-2xl shadow-sm border border-green-100">
                            <MapPin className="w-8 h-8 text-green-600 mx-auto mb-3" />
                            <div className="text-3xl font-bold text-gray-900 mb-1"><AnimatedCounter end={25000} suffix="+" /></div>
                            <div className="text-sm text-gray-500 font-medium">Acres Treated</div>
                        </div>
                        <div className="bg-white p-6 rounded-2xl shadow-sm border border-green-100">
                            <TrendingUp className="w-8 h-8 text-green-600 mx-auto mb-3" />
                            <div className="text-3xl font-bold text-gray-900 mb-1"><AnimatedCounter end={30} suffix="%" /></div>
                            <div className="text-sm text-gray-500 font-medium">Avg. Yield Increase</div>
                        </div>
                        <div className="bg-white p-6 rounded-2xl shadow-sm border border-green-100">
                            <Award className="w-8 h-8 text-green-600 mx-auto mb-3" />
                            <div className="text-3xl font-bold text-gray-900 mb-1"><AnimatedCounter end={100} suffix="%" /></div>
                            <div className="text-sm text-gray-500 font-medium">Organic & Safe</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* SECTION 2: BEFORE/AFTER COMPARISON */}
            <BeforeAfterSection />

            {/* Farmers Section - Auto-scrollable Banner */}
            <section className="bg-gradient-to-b from-green-50 to-white py-20 relative overflow-hidden">
                <div className="container z-10 mx-auto px-4">
                    <div className="flex flex-col items-center justify-center max-w-[540px] mx-auto mb-12">
                        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-poppins tracking-tighter mt-5 text-gray-900">
                            What Farmers Say
                        </h2>
                        <p className="text-center mt-5 text-gray-600">
                            Real experiences from farmers across India who trust <span className="font-poppins font-bold text-green-700">Askaar Crop Care</span> products.
                        </p>
                    </div>

                    <div className="flex justify-center gap-6 mt-10 [mask-image:linear-gradient(to_bottom,transparent,black_25%,black_75%,transparent)] max-h-[740px] overflow-hidden">
                        {firstColumn.length > 0 && <TestimonialsColumn testimonials={firstColumn} duration={15} />}
                        {secondColumn.length > 0 && <TestimonialsColumn testimonials={secondColumn} className="hidden md:block" duration={19} />}
                        {thirdColumn.length > 0 && <TestimonialsColumn testimonials={thirdColumn} className="hidden lg:block" duration={17} />}
                    </div>
                </div>
            </section>

            {/* Dealers Section - Interactive Slider */}
            <section className="bg-white py-20">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-12 px-4">
                        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-poppins tracking-tighter text-gray-900">
                            Our Business Partners
                        </h2>
                        <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
                            Trusted by dealers nationwide for quality products and excellent support.
                        </p>
                    </div>
                    <TestimonialSlider testimonials={transformedDealers} />
                </div>
            </section>

            {/* Employees Section - Field Reports */}
            <section className="bg-gradient-to-b from-purple-50 to-white py-20">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-poppins tracking-tighter text-gray-900">
                            From Our Team
                        </h2>
                        <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
                            Insights and success stories from our field officers and agronomists across India.
                        </p>
                    </div>

                    <div className="space-y-8">
                        {transformedEmployees
                            .slice(0, showAllEmployees ? transformedEmployees.length : INITIAL_EMPLOYEE_COUNT)
                            .map((employee, index) => (
                                <EmployeeTestimonialCard key={employee._id} testimonial={employee} index={index} />
                            ))}
                    </div>

                    {transformedEmployees.length > INITIAL_EMPLOYEE_COUNT && (
                        <div className="flex justify-center mt-12">
                            <button
                                onClick={() => setShowAllEmployees(!showAllEmployees)}
                                className="group flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
                            >
                                <span>{showAllEmployees ? 'Show Less' : `View More (${transformedEmployees.length - INITIAL_EMPLOYEE_COUNT} more)`}</span>
                                <ChevronDown className={`w-5 h-5 transition-transform duration-300 ${showAllEmployees ? 'rotate-180' : ''}`} />
                            </button>
                        </div>
                    )}
                </div>
            </section>

            {/* SECTION 6: CASE STUDIES */}
            <section className="py-24 bg-white relative">
                 <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 font-cinzel">In-Depth Case Studies</h2>
                        <div className="w-24 h-1 bg-green-500 mx-auto rounded-full"></div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {/* Case Study 1 */}
                        <div className="bg-gray-50 rounded-2xl overflow-hidden border border-gray-100 shadow-sm premium-card flex flex-col">
                            <div className="bg-green-100 p-6 relative overflow-hidden">
                                <div className="absolute -right-4 -bottom-4 opacity-20"><Wheat size={100} /></div>
                                <h3 className="text-xl font-bold text-green-900 relative z-10">Paddy Revolution</h3>
                                <p className="text-green-700 text-sm font-medium relative z-10 mt-1">Telangana (5 Acres)</p>
                            </div>
                            <div className="p-6 flex-grow flex flex-col gap-4">
                                <div>
                                    <div className="text-xs font-bold text-red-500 uppercase tracking-wider mb-1">Challenge</div>
                                    <p className="text-gray-700 text-sm">Severe pest infestation and stunted growth leading to low yields.</p>
                                </div>
                                <div>
                                    <div className="text-xs font-bold text-blue-500 uppercase tracking-wider mb-1">Solution</div>
                                    <p className="text-gray-700 text-sm">Applied Askaar Bio-Pesticides followed by Growth Promoters schedule.</p>
                                </div>
                                <div className="mt-auto pt-4 border-t border-gray-200">
                                    <div className="flex items-center gap-2 text-green-600 font-bold">
                                        <CheckCircle size={18} /> 35% Yield Increase in one season
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Case Study 2 */}
                        <div className="bg-gray-50 rounded-2xl overflow-hidden border border-gray-100 shadow-sm premium-card flex flex-col">
                            <div className="bg-blue-100 p-6 relative overflow-hidden">
                                <div className="absolute -right-4 -bottom-4 opacity-20"><Bug size={100} /></div>
                                <h3 className="text-xl font-bold text-blue-900 relative z-10">Cotton Quality Save</h3>
                                <p className="text-blue-700 text-sm font-medium relative z-10 mt-1">Gujarat (8 Acres)</p>
                            </div>
                            <div className="p-6 flex-grow flex flex-col gap-4">
                                <div>
                                    <div className="text-xs font-bold text-red-500 uppercase tracking-wider mb-1">Challenge</div>
                                    <p className="text-gray-700 text-sm">Bollworm damage severely impacting fiber quality and plant health.</p>
                                </div>
                                <div>
                                    <div className="text-xs font-bold text-blue-500 uppercase tracking-wider mb-1">Solution</div>
                                    <p className="text-gray-700 text-sm">Integrated pest management utilizing Askaar's organic protective sprays.</p>
                                </div>
                                <div className="mt-auto pt-4 border-t border-gray-200">
                                    <div className="flex items-center gap-2 text-green-600 font-bold">
                                        <CheckCircle size={18} /> 42% Pest Reduction, Grade A Fiber
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Case Study 3 */}
                        <div className="bg-gray-50 rounded-2xl overflow-hidden border border-gray-100 shadow-sm premium-card flex flex-col">
                            <div className="bg-purple-100 p-6 relative overflow-hidden">
                                <div className="absolute -right-4 -bottom-4 opacity-20"><Sprout size={100} /></div>
                                <h3 className="text-xl font-bold text-purple-900 relative z-10">Sugarcane Success</h3>
                                <p className="text-purple-700 text-sm font-medium relative z-10 mt-1">Karnataka (12 Acres)</p>
                            </div>
                            <div className="p-6 flex-grow flex flex-col gap-4">
                                <div>
                                    <div className="text-xs font-bold text-red-500 uppercase tracking-wider mb-1">Challenge</div>
                                    <p className="text-gray-700 text-sm">Stunted growth, yellowing leaves, and severe nutrient deficiency.</p>
                                </div>
                                <div>
                                    <div className="text-xs font-bold text-blue-500 uppercase tracking-wider mb-1">Solution</div>
                                    <p className="text-gray-700 text-sm">Regimented application of Askaar Bio-Fertilizers and Micronutrients.</p>
                                </div>
                                <div className="mt-auto pt-4 border-t border-gray-200">
                                    <div className="flex items-center gap-2 text-green-600 font-bold">
                                        <CheckCircle size={18} /> 31% Growth Increase, High Sugar
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-20 bg-green-700 text-center px-4">
                <h2 className="text-3xl font-bold text-white mb-6 font-cinzel">Have an Askaar Success Story?</h2>
                <p className="text-green-100 mb-8 max-w-2xl mx-auto">We love hearing how our products have helped your farm grow. Share your story with us and get featured!</p>
                <Link href="/contact" className="inline-block bg-white text-green-800 px-8 py-3 rounded-full font-bold shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all">
                    Contact Us Today
                </Link>
            </section>
        </main>
    );
}
