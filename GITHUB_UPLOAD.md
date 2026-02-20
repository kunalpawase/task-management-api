# GitHub Upload Guide

## Step 1: Clean Project

Remove unnecessary files before uploading:

```bash
# Remove virtual environment
rm -rf backend/venv

# Remove node_modules
rm -rf frontend/node_modules

# Remove package-lock.json
rm -rf frontend/package-lock.json

# Remove .env files (keep .env.example)
rm backend/.env
rm frontend/.env

# Remove Python cache
find . -type d -name "__pycache__" -exec rm -rf {} +
find . -type f -name "*.pyc" -delete
```

## Step 2: Initialize Git Repository

```bash
cd "D:\backend project"
git init
git add .
git commit -m "Initial commit: Task Management API with FastAPI and React"
```

## Step 3: Create GitHub Repository

1. Go to https://github.com/new
2. Repository name: `task-management-api`
3. Description: `Full-stack Task Management API with FastAPI, PostgreSQL, JWT Auth, and React`
4. Choose: Public or Private
5. DO NOT initialize with README (we already have one)
6. Click "Create repository"

## Step 4: Push to GitHub

```bash
git remote add origin https://github.com/YOUR_USERNAME/task-management-api.git
git branch -M main
git push -u origin main
```

## Step 5: Add Topics (Optional)

On GitHub repository page, add topics:
- `fastapi`
- `react`
- `postgresql`
- `jwt-authentication`
- `rest-api`
- `python`
- `javascript`
- `full-stack`

## Files to Keep

✅ Source code (backend/app/, frontend/src/)
✅ Configuration files (requirements.txt, package.json)
✅ Documentation (README.md, API_DOCUMENTATION.md, etc.)
✅ .gitignore
✅ .env.example (NOT .env)
✅ Scripts (setup.bat, run_*.bat, run_*.ps1)

## Files to Remove/Ignore

❌ backend/venv/
❌ frontend/node_modules/
❌ backend/.env
❌ frontend/.env
❌ __pycache__/
❌ *.pyc
❌ package-lock.json
❌ .DS_Store

## Professional README Checklist

✅ Project title and description
✅ Features list
✅ Tech stack
✅ Installation instructions
✅ Usage examples
✅ API documentation
✅ Screenshots (optional)
✅ License
✅ Contributing guidelines (optional)

## After Upload

1. Add repository description on GitHub
2. Add topics/tags
3. Enable GitHub Pages (optional)
4. Add badges (optional):
   - Python version
   - License
   - Build status

## Example Badges for README

```markdown
![Python](https://img.shields.io/badge/python-3.11+-blue.svg)
![FastAPI](https://img.shields.io/badge/FastAPI-0.109.0-green.svg)
![React](https://img.shields.io/badge/React-18.2.0-blue.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)
```
