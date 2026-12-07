'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Cookies from 'js-cookie';
import { Loader2, Eye, EyeOff } from 'lucide-react';
import Logo from '../../components/Logo';

export default function LoginPage() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const router = useRouter();

    // Ping the backend API when the login page loads to wake it up from Render's free tier sleep
    useEffect(() => {
        const apiBase = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';
        fetch(`${apiBase}/site-settings`).catch(() => {});
    }, []);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setError('');

        try {
            const apiBase = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';
            const res = await fetch(`${apiBase}/admin/login`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password }),
            });

            if (res.ok) {
                const data = await res.json();
                Cookies.set('token', data.accessToken, { expires: 7 });
                Cookies.set('role', data.role, { expires: 7 });
                router.push('/');
            } else {
                const errData = await res.json();
                setError(errData.message || 'Invalid credentials');
            }
        } catch (err) {
            setError('Something went wrong. Please check your connection.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-[100dvh] bg-[#f8f9fa] flex flex-col items-center justify-center p-3 md:p-4 font-sans text-gray-800">
            <div className="max-w-5xl w-full grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-12 items-center">
                
                {/* Left Side Info */}
                <div className="flex flex-col items-center text-center p-2 md:p-12">
                    <Logo className="w-16 md:w-24 h-auto mx-auto mb-3 md:mb-6" showText={false} />
                    <h1 className="text-3xl md:text-5xl font-bold text-[#1e293b] mb-1 md:mb-3 tracking-tight">ASKAAR</h1>
                    <h2 className="text-lg md:text-2xl text-[#334155] font-medium mb-1 md:mb-4">Admin Management System</h2>
                    <p className="hidden md:block text-[#64748b] max-w-sm mx-auto text-sm md:text-base leading-relaxed">
                        Askaar Crop Care's official platform for managing products, brochures, and user inquiries
                    </p>
                </div>

                {/* Right Side Login Card */}
                <div className="bg-white rounded-lg shadow-[0_8px_30px_rgb(0,0,0,0.08)] overflow-hidden max-w-md w-full mx-auto border border-gray-100">
                    
                    {/* Header */}
                    <div className="bg-[#2563eb] py-6 md:py-8 px-6 text-center text-white">
                        <h2 className="text-xl md:text-2xl font-bold mb-1 md:mb-2 tracking-wide">Askaar Portal</h2>
                        <p className="text-blue-100 text-xs md:text-sm font-medium">Secure Access to Admin Management System</p>
                    </div>
                    
                    {/* Form Section */}
                    <div className="p-5 md:p-8">
                        {error && (
                            <div className="bg-red-50 text-red-600 px-4 py-3 rounded-md mb-4 md:mb-6 text-sm border border-red-200">
                                {error}
                            </div>
                        )}
                        
                        <div className="border border-green-300 rounded-lg p-5 md:p-6 bg-white">
                            <form onSubmit={handleSubmit} className="space-y-4 md:space-y-6 mt-2">
                                <div className="relative">
                                    <input
                                        type="email"
                                        id="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        className="peer w-full px-4 pt-6 pb-2 border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-[#16a34a] focus:border-[#16a34a] transition-colors text-gray-900 bg-transparent text-sm md:text-base placeholder-transparent"
                                        placeholder="Email Address"
                                        required
                                    />
                                    <label 
                                        htmlFor="email"
                                        className="absolute left-4 top-2 text-xs text-gray-500 font-semibold transition-all peer-placeholder-shown:text-sm peer-placeholder-shown:text-gray-400 peer-placeholder-shown:top-3.5 peer-placeholder-shown:font-normal peer-focus:top-2 peer-focus:text-xs peer-focus:text-[#16a34a] peer-focus:font-semibold pointer-events-none"
                                    >
                                        Email Address
                                    </label>
                                </div>

                                <div className="relative">
                                    <input
                                        type={showPassword ? "text" : "password"}
                                        id="password"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        className="peer w-full px-4 pt-6 pb-2 pr-12 border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-[#16a34a] focus:border-[#16a34a] transition-colors text-gray-900 bg-transparent text-sm md:text-base placeholder-transparent"
                                        placeholder="Password"
                                        required
                                    />
                                    <label 
                                        htmlFor="password"
                                        className="absolute left-4 top-2 text-xs text-gray-500 font-semibold transition-all peer-placeholder-shown:text-sm peer-placeholder-shown:text-gray-400 peer-placeholder-shown:top-3.5 peer-placeholder-shown:font-normal peer-focus:top-2 peer-focus:text-xs peer-focus:text-[#16a34a] peer-focus:font-semibold pointer-events-none"
                                    >
                                        Password
                                    </label>
                                    <button 
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute right-3 top-3.5 text-gray-400 hover:text-gray-600 focus:outline-none transition-colors"
                                    >
                                        {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                    </button>
                                </div>

                                <button
                                    type="submit"
                                    disabled={isLoading}
                                    className="w-full bg-[#16a34a] hover:bg-green-600 text-white font-bold py-3 px-4 rounded transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 mt-2 md:mt-4 disabled:opacity-70 disabled:cursor-not-allowed flex justify-center items-center text-sm md:text-base"
                                >
                                    {isLoading ? (
                                        <Loader2 className="h-5 w-5 animate-spin" />
                                    ) : (
                                        'Admin Login'
                                    )}
                                </button>
                            </form>
                        </div>
                    </div>
                </div>

            </div>
            
            {/* Mobile only description */}
            <p className="md:hidden text-[#64748b] text-center max-w-sm mx-auto text-xs leading-relaxed mt-6 px-4">
                Askaar Crop Care's official platform for managing products, brochures, and user inquiries
            </p>
        </div>
    );
}
