import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./components/**/*.{js,ts,jsx,tsx,mdx}",
        "./app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: "#16a34a", // green-600
                secondary: "#15803d", // green-700
            },
            fontFamily: {
                sans: ["var(--font-jakarta)", "sans-serif"], // Default highly modern sans
                inter: ["var(--font-inter)", "sans-serif"],
                outfit: ["var(--font-outfit)", "sans-serif"],
                poppins: ["var(--font-jakarta)", "sans-serif"], // Map existing poppins to jakarta
                cinzel: ["var(--font-outfit)", "sans-serif"], // Map existing cinzel to outfit
                serif: ["var(--font-outfit)", "sans-serif"], // Map existing serif
            },
            animation: {
                blob: "blob 7s infinite",
                "slow-zoom": "slow-zoom 20s linear infinite alternate",
                "pulse-subtle": "pulse-subtle 3s ease-in-out infinite",
            },
            keyframes: {
                blob: {
                    "0%": {
                        transform: "translate(0px, 0px) scale(1)",
                    },
                    "33%": {
                        transform: "translate(30px, -50px) scale(1.1)",
                    },
                    "66%": {
                        transform: "translate(-20px, 20px) scale(0.9)",
                    },
                    "100%": {
                        transform: "translate(0px, 0px) scale(1)",
                    },
                },
                "slow-zoom": {
                    "0%": { transform: "scale(1)" },
                    "100%": { transform: "scale(1.1)" },
                },
                "pulse-subtle": {
                    "0%, 100%": { opacity: "1" },
                    "50%": { opacity: "0.8" },
                },
            },
        },
    },
    plugins: [],
};
export default config;
