@echo off
echo ========================================
echo Cleaning Project for GitHub Upload
echo ========================================
echo.

echo [1/5] Removing Python cache files...
for /d /r . %%d in (__pycache__) do @if exist "%%d" rd /s /q "%%d"
del /s /q *.pyc 2>nul
echo Done!

echo [2/5] Removing node_modules...
if exist frontend\node_modules rd /s /q frontend\node_modules
echo Done!

echo [3/5] Removing package-lock.json...
if exist frontend\package-lock.json del /q frontend\package-lock.json
echo Done!

echo [4/5] Removing .env files (keeping .env.example)...
if exist backend\.env del /q backend\.env
if exist frontend\.env del /q frontend\.env
echo Done!

echo [5/5] Removing virtual environment...
if exist backend\venv rd /s /q backend\venv
echo Done!

echo.
echo ========================================
echo Cleanup Complete!
echo ========================================
echo.
echo Project is ready for GitHub upload.
echo.
echo Next steps:
echo 1. git init
echo 2. git add .
echo 3. git commit -m "Initial commit"
echo 4. git remote add origin YOUR_REPO_URL
echo 5. git push -u origin main
echo.
pause
