/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
        formats: ['image/avif', 'image/webp'],
        remotePatterns: [
            {
                protocol: 'https',
                hostname: '**',
            },
        ],
    },
    webpack: (config) => {
        return config;
    },
    // Disable static optimization for pages with dynamic imports
    experimental: {
        optimizeCss: false,
    },
};

module.exports = nextConfig;
