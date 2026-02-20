Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Cleaning Project for GitHub Upload" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

Write-Host "[1/5] Removing Python cache files..." -ForegroundColor Yellow
Get-ChildItem -Path . -Recurse -Directory -Filter "__pycache__" | Remove-Item -Recurse -Force
Get-ChildItem -Path . -Recurse -File -Filter "*.pyc" | Remove-Item -Force
Write-Host "Done!" -ForegroundColor Green

Write-Host "[2/5] Removing node_modules..." -ForegroundColor Yellow
if (Test-Path "frontend\node_modules") {
    Remove-Item -Path "frontend\node_modules" -Recurse -Force
}
Write-Host "Done!" -ForegroundColor Green

Write-Host "[3/5] Removing package-lock.json..." -ForegroundColor Yellow
if (Test-Path "frontend\package-lock.json") {
    Remove-Item -Path "frontend\package-lock.json" -Force
}
Write-Host "Done!" -ForegroundColor Green

Write-Host "[4/5] Removing .env files (keeping .env.example)..." -ForegroundColor Yellow
if (Test-Path "backend\.env") {
    Remove-Item -Path "backend\.env" -Force
}
if (Test-Path "frontend\.env") {
    Remove-Item -Path "frontend\.env" -Force
}
Write-Host "Done!" -ForegroundColor Green

Write-Host "[5/5] Removing virtual environment..." -ForegroundColor Yellow
if (Test-Path "backend\venv") {
    Remove-Item -Path "backend\venv" -Recurse -Force
}
Write-Host "Done!" -ForegroundColor Green

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Cleanup Complete!" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Project is ready for GitHub upload." -ForegroundColor Green
Write-Host ""
Write-Host "Next steps:" -ForegroundColor Yellow
Write-Host "1. git init"
Write-Host "2. git add ."
Write-Host "3. git commit -m 'Initial commit'"
Write-Host "4. git remote add origin YOUR_REPO_URL"
Write-Host "5. git push -u origin main"
Write-Host ""
