import type { Metadata } from "next";
import { Inter, Cinzel } from "next/font/google";
import "./globals.css";
import Navbar from "../components/Navbar";
import { LanguageProvider } from "../context/LanguageContext";
import { SmoothScrolling } from "../components/SmoothScrolling";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const cinzel = Cinzel({ subsets: ["latin"], variable: "--font-cinzel" });

export const metadata: Metadata = {
    title: "Askaar Crop Care",
    description: "Premium crop care solutions for modern agriculture",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body className={`${inter.variable} ${cinzel.variable} font-sans`}>
                <SmoothScrolling>
                    <LanguageProvider>
                        <Navbar />
                        <main>{children}</main>
                        <footer className="bg-gray-800 text-white py-8 mt-12">
                            <div className="max-w-7xl mx-auto px-4 text-center">
                                <p>&copy; 2024 Askaar Crop Care. All rights reserved.</p>
                            </div>
                        </footer>
                    </LanguageProvider>
                </SmoothScrolling>
            </body>
        </html>
    );
}
