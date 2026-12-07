# Askaar Crop Care - Production Build Script (Windows)
# This script builds the Next.js application for production

Write-Host "🚀 Starting production build..." -ForegroundColor Green

# Navigate to web app directory
Set-Location apps\web

# Clean previous builds
Write-Host "🧹 Cleaning previous builds..." -ForegroundColor Yellow
if (Test-Path .next) {
    Remove-Item -Recurse -Force .next
}
if (Test-Path out) {
    Remove-Item -Recurse -Force out
}

# Install dependencies
Write-Host "📦 Installing dependencies..." -ForegroundColor Cyan
npm install

# Run production build
Write-Host "🔨 Building Next.js application..." -ForegroundColor Magenta
npm run build

# Check if build was successful
if ($LASTEXITCODE -eq 0) {
    Write-Host "✅ Build completed successfully!" -ForegroundColor Green
    Write-Host "📊 Build statistics:" -ForegroundColor Cyan
    $size = (Get-ChildItem .next -Recurse | Measure-Object -Property Length -Sum).Sum / 1MB
    Write-Host (".next folder size: {0:N2} MB" -f $size)
    Write-Host ""
    Write-Host "🎉 Ready to deploy!" -ForegroundColor Green
    Write-Host "Run 'npm start' to test the production build locally" -ForegroundColor Yellow
} else {
    Write-Host "❌ Build failed!" -ForegroundColor Red
    exit 1
}

# Return to root directory
Set-Location ..\..
