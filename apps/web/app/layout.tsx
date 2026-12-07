import type { Metadata } from "next";
import { Inter, Outfit, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { LanguageProvider } from "../context/LanguageContext";
import { SmoothScrolling } from "../components/SmoothScrolling";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: 'swap' });
const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit", display: 'swap' });
const plusJakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta", display: 'swap' });

export const metadata: Metadata = {
    title: {
        default: "Askaar Crop Care | Agricultural Products Manufacturer in India",
        template: "%s | Askaar Crop Care",
    },
    description:
        "Askaar Crop Care is a leading agricultural products manufacturer in India offering bio pesticides, bio fertilizers, growth promoters and sustainable crop care solutions.",
    metadataBase: new URL("https://askaarcropcare.com"),
    icons: {
        icon: "https://res.cloudinary.com/dje6kfwo1/image/upload/v1767354663/askaar_Logo_iwxifk.jpg",
    },
    openGraph: {
        title: "Askaar Crop Care – Agricultural Products Manufacturer in India",
        description:
            "Empowering Indian farmers with premium crop care products backed by science and sustainability.",
        url: "https://askaarcropcare.in",
        siteName: "Askaar Crop Care",
        locale: "en_IN",
        type: "website",
    },
    robots: {
        index: true,
        follow: true,
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body className={`${inter.variable} ${outfit.variable} ${plusJakarta.variable} font-sans overflow-x-hidden antialiased`}>
                <SmoothScrolling>
                    <LanguageProvider>
                        <Navbar />
                        <main className="w-full relative overflow-x-hidden">{children}</main>
                        <Footer />
                    </LanguageProvider>

                </SmoothScrolling>
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                        __html: JSON.stringify({
                            "@context": "https://schema.org",
                            "@type": "Organization",
                            "name": "Askaar Crop Care",
                            "url": "https://askaarcropcare.in",
                            "logo": "https://res.cloudinary.com/dje6kfwo1/image/upload/v1767354980/askaarmainlogo_rv32a0.png",
                            "contactPoint": {
                                "@type": "ContactPoint",
                                "telephone": "+91 95810 23994",
                                "contactType": "customer service",
                                "email": "askaarcropcare@gmail.com",
                                "areaServed": "IN",
                                "availableLanguage": "en"
                            },
                            "address": {
                                "@type": "PostalAddress",
                                "streetAddress": "Sy. No. 160, Koheda Post, Abdullapurmet (M)",
                                "addressLocality": "Hyderabad",
                                "addressRegion": "Telangana",
                                "postalCode": "501 511",
                                "addressCountry": "IN"
                            }
                        })
                    }}
                />
            </body>
        </html >
    );
}
