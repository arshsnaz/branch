# Start Backend and Frontend Servers
# This script starts both servers in separate terminal windows

Write-Host "🚀 Starting Branch CS Messaging Application..." -ForegroundColor Cyan

# Start backend server in new window
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$PSScriptRoot\backend'; Write-Host '🔧 Starting Backend Server...' -ForegroundColor Green; npm start"

# Wait a bit for backend to start
Start-Sleep -Seconds 3

# Start frontend server in new window
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$PSScriptRoot\frontend'; Write-Host '🎨 Starting Frontend Server...' -ForegroundColor Green; npm run dev"

# Wait a bit and open browser
Start-Sleep -Seconds 5
Write-Host "`n✅ Servers starting..." -ForegroundColor Green
Write-Host "🌐 Opening browser..." -ForegroundColor Cyan
Start-Process "http://localhost:5173"

Write-Host "`n✅ Application started!" -ForegroundColor Green
Write-Host "Backend: http://localhost:3001" -ForegroundColor White
Write-Host "Frontend: http://localhost:5173" -ForegroundColor White
Write-Host "`nPress Ctrl+C in each terminal window to stop the servers." -ForegroundColor Yellow
