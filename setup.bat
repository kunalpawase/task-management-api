@echo off
echo ========================================
echo Task Management API - Setup Script
echo ========================================
echo.

echo [1/5] Setting up Backend...
cd backend
python -m venv venv
call venv\Scripts\activate
pip install -r requirements.txt
echo Backend dependencies installed!
echo.

echo [2/5] Setting up Frontend...
cd ..\frontend
call npm install
echo Frontend dependencies installed!
echo.

echo [3/5] Setup complete!
echo.
echo ========================================
echo NEXT STEPS:
echo ========================================
echo 1. Create PostgreSQL database 'taskdb'
echo 2. Update backend\.env if needed
echo 3. Start backend: cd backend ^&^& venv\Scripts\activate ^&^& uvicorn app.main:app --reload
echo 4. Start frontend: cd frontend ^&^& npm start
echo ========================================
pause
