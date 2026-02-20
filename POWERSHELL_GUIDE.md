# QUICK START FOR POWERSHELL USERS

## PowerShell Scripts Available

- `setup.ps1` - Automated setup
- `run_backend.ps1` - Start backend server
- `run_frontend.ps1` - Start frontend server

## Setup Instructions

### 1. Run Setup (PowerShell)
```powershell
.\setup.ps1
```

### 2. Create Database
```sql
CREATE DATABASE taskdb;
```

### 3. Start Backend (PowerShell - Terminal 1)
```powershell
.\run_backend.ps1
```

### 4. Start Frontend (PowerShell - Terminal 2)
```powershell
.\run_frontend.ps1
```

## Manual Setup (PowerShell)

### Backend
```powershell
cd backend
python -m venv venv
.\venv\Scripts\Activate.ps1
pip install -r requirements.txt
uvicorn app.main:app --reload
```

### Frontend
```powershell
cd frontend
npm install
npm start
```

## Execution Policy Issue?

If you get execution policy error, run:
```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

## Alternative: Use CMD Scripts

If PowerShell scripts don't work, use .bat files:
- `setup.bat`
- `run_backend.bat`
- `run_frontend.bat`

## Access Points

- Frontend: http://localhost:3000
- Backend: http://localhost:8000
- API Docs: http://localhost:8000/api/v1/docs
