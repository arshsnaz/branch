# Branch CS Messaging - Complete Setup Script
# Run this script to set up and start both backend and frontend

Write-Host "🚀 Branch CS Messaging - Setup Script" -ForegroundColor Cyan
Write-Host "======================================`n" -ForegroundColor Cyan

# Check if Node.js is installed
Write-Host "Checking Node.js installation..." -ForegroundColor Yellow
try {
    $nodeVersion = node --version
    Write-Host "✅ Node.js $nodeVersion found" -ForegroundColor Green
} catch {
    Write-Host "❌ Node.js not found. Please install Node.js 16+ from https://nodejs.org" -ForegroundColor Red
    exit 1
}

# Setup Backend
Write-Host "`n📦 Setting up Backend..." -ForegroundColor Yellow
Push-Location backend

if (-Not (Test-Path "node_modules")) {
    Write-Host "Installing backend dependencies..." -ForegroundColor Cyan
    npm install
    if ($LASTEXITCODE -ne 0) {
        Write-Host "❌ Backend installation failed" -ForegroundColor Red
        exit 1
    }
    Write-Host "✅ Backend dependencies installed" -ForegroundColor Green
} else {
    Write-Host "✅ Backend dependencies already installed" -ForegroundColor Green
}

# Add sample data
Write-Host "`n📥 Adding sample data..." -ForegroundColor Yellow
node src/scripts/addSampleData.js
if ($LASTEXITCODE -ne 0) {
    Write-Host "⚠️  Sample data may have already been added" -ForegroundColor Yellow
} else {
    Write-Host "✅ Sample data added successfully" -ForegroundColor Green
}

Pop-Location

# Setup Frontend
Write-Host "`n📦 Setting up Frontend..." -ForegroundColor Yellow
Push-Location frontend

if (-Not (Test-Path "node_modules")) {
    Write-Host "Installing frontend dependencies..." -ForegroundColor Cyan
    npm install
    if ($LASTEXITCODE -ne 0) {
        Write-Host "❌ Frontend installation failed" -ForegroundColor Red
        exit 1
    }
    Write-Host "✅ Frontend dependencies installed" -ForegroundColor Green
} else {
    Write-Host "✅ Frontend dependencies already installed" -ForegroundColor Green
}

Pop-Location

Write-Host "`n✅ Setup Complete!" -ForegroundColor Green
Write-Host "`n🎯 Next Steps:" -ForegroundColor Cyan
Write-Host "1. Open TWO terminal windows" -ForegroundColor White
Write-Host "`n   Terminal 1 (Backend):" -ForegroundColor Yellow
Write-Host "   cd backend" -ForegroundColor White
Write-Host "   npm start" -ForegroundColor White
Write-Host "`n   Terminal 2 (Frontend):" -ForegroundColor Yellow
Write-Host "   cd frontend" -ForegroundColor White
Write-Host "   npm run dev" -ForegroundColor White
Write-Host "`n2. Open browser to http://localhost:5173" -ForegroundColor White
Write-Host "`n📚 For more details, see:" -ForegroundColor Cyan
Write-Host "   - QUICKSTART.md" -ForegroundColor White
Write-Host "   - README.md" -ForegroundColor White
Write-Host "   - demo-notes.md" -ForegroundColor White
