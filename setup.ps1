Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Task Management API - Setup Script" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

Write-Host "[1/3] Setting up Backend..." -ForegroundColor Yellow
Set-Location backend
python -m venv venv
.\venv\Scripts\Activate.ps1
pip install -r requirements.txt
Write-Host "Backend dependencies installed!" -ForegroundColor Green
Write-Host ""

Write-Host "[2/3] Setting up Frontend..." -ForegroundColor Yellow
Set-Location ..\frontend
npm install
Write-Host "Frontend dependencies installed!" -ForegroundColor Green
Write-Host ""

Write-Host "[3/3] Setup complete!" -ForegroundColor Green
Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "NEXT STEPS:" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "1. Create PostgreSQL database 'taskdb'"
Write-Host "2. Update backend\.env if needed"
Write-Host "3. Start backend: .\run_backend.ps1"
Write-Host "4. Start frontend: .\run_frontend.ps1"
Write-Host "========================================" -ForegroundColor Cyan
