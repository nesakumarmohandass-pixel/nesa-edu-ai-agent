@echo off
title NESA EDU AI AGENT - Launcher
echo ========================================================
echo       NESA EDU AI AGENT - Starting Clean Dev Server
echo ========================================================
echo.

cd /d "%~dp0"

echo [1/3] Clearing stale Next.js cache...
if exist "frontend\.next" (
    rmdir /s /q "frontend\.next" >nul 2>&1
)

echo [2/3] Starting Backend (FastAPI on http://localhost:8000)...
start "NESA Backend" cmd /k "cd backend && .venv\Scripts\activate && uvicorn app.main:app --reload --port 8000"

timeout /t 2 /nobreak >nul

echo [3/3] Starting Frontend (Next.js on http://localhost:3000)...
start "NESA Frontend" cmd /k "cd frontend && npm run dev"

echo.
echo ========================================================
echo   Services are starting up!
echo   Open your browser at: http://localhost:3000
echo ========================================================
timeout /t 5 >nul
