#!/bin/bash

# Askaar Crop Care - Production Build Script
# This script builds the Next.js application for production

echo "🚀 Starting production build..."

# Navigate to web app directory
cd apps/web

# Clean previous builds
echo "🧹 Cleaning previous builds..."
rm -rf .next
rm -rf out

# Install dependencies
echo "📦 Installing dependencies..."
npm install

# Run production build
echo "🔨 Building Next.js application..."
npm run build

# Check if build was successful
if [ $? -eq 0 ]; then
    echo "✅ Build completed successfully!"
    echo "📊 Build statistics:"
    du -sh .next
    echo ""
    echo "🎉 Ready to deploy!"
    echo "Run 'npm start' to test the production build locally"
else
    echo "❌ Build failed!"
    exit 1
fi
