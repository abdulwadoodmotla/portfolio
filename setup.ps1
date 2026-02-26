# Portfolio Setup Script
Write-Host "🎯 Abdul Wadood Portfolio Setup" -ForegroundColor Cyan
Write-Host "================================" -ForegroundColor Cyan
Write-Host ""

# Install dependencies
Write-Host "📦 Installing dependencies..." -ForegroundColor Blue
npm install

# Check if npm is available
if (Get-Command npm -ErrorAction SilentlyContinue) {
    Write-Host ""
    Write-Host "✅ Setup complete!" -ForegroundColor Green
    Write-Host ""
    Write-Host "🚀 Next steps:" -ForegroundColor Yellow
    Write-Host "  1. npm run dev    # Start development server" -ForegroundColor White
    Write-Host "  2. npm run build  # Build for production" -ForegroundColor White
    Write-Host ""
    Write-Host "🌐 Development URL: http://localhost:3000" -ForegroundColor Green
} else {
    Write-Host ""
    Write-Host "❌ Node.js/npm not found. Please install Node.js first." -ForegroundColor Red
    Write-Host "   Download from: https://nodejs.org/" -ForegroundColor Yellow
}
