import React from 'react';

// Local transparent PNG logo
export const LogoDataUrl = '/images/askaarmainlogo.png';

interface LogoProps {
    className?: string;
    showText?: boolean;
    lightText?: boolean;
}

export default function Logo({ className = "w-10 h-10", showText = true, lightText = false }: LogoProps) {
    return (
        <div className="flex items-center gap-3">
            <img 
                src={LogoDataUrl} 
                alt="Askaar Crop Care Logo" 
                className={`object-contain ${className}`}
                crossOrigin="anonymous"
            />
            
            {showText && (
                <div className="flex flex-col">
                    <span className={`text-lg font-bold leading-tight tracking-tight ${lightText ? 'text-white' : 'text-slate-900'}`}>
                        Askaar
                    </span>
                    <span className={`text-[10px] font-semibold tracking-widest uppercase leading-none ${lightText ? 'text-green-400' : 'text-green-600'}`}>
                        Crop Care
                    </span>
                </div>
            )}
        </div>
    );
}
