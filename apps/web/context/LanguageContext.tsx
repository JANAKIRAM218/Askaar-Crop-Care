'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import en from '../locales/en.json';
import te from '../locales/te.json';
import hi from '../locales/hi.json';
import kn from '../locales/kn.json';

type Language = 'en' | 'te' | 'hi' | 'kn';

interface LanguageContextType {
    language: Language;
    setLanguage: (lang: Language) => void;
    t: (key: string) => string;
    trans: (obj: any) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const translations = { en, te, hi, kn };

export function LanguageProvider({ children }: { children: React.ReactNode }) {
    // Keep the server and first client render identical to avoid hydration mismatches.
    const [language, setLanguage] = useState<Language>('en');

    useEffect(() => {
        const savedLang = localStorage.getItem('language') as Language | null;
        if (savedLang && ['en', 'te', 'hi', 'kn'].includes(savedLang)) {
            setLanguage(savedLang);
        }
    }, []);

    const handleSetLanguage = (lang: Language) => {
        setLanguage(lang);
        if (typeof window !== 'undefined') {
            localStorage.setItem('language', lang);
        }
    };

    const t = (key: string) => {
        const keys = key.split('.');
        let value: any = translations[language];
        for (const k of keys) {
            value = value?.[k];
        }
        return value || key;
    };

    // Helper to get the correct string from a localized object (e.g. product name)
    const trans = (obj: any) => {
        if (!obj) return '';
        if (typeof obj === 'string') return obj;
        return obj[language] || obj['en'] || '';
    };

    const value = React.useMemo(() => ({
        language,
        setLanguage: handleSetLanguage,
        t,
        trans
    }), [language]);

    return (
        <LanguageContext.Provider value={value}>
            {children}
        </LanguageContext.Provider>
    );
}

export function useLanguage() {
    const context = useContext(LanguageContext);
    if (context === undefined) {
        throw new Error('useLanguage must be used within a LanguageProvider');
    }
    return context;
}
