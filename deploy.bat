@echo off
title NESA EDU AI AGENT - Deployer
echo ===================================================
echo     NESA EDU AI AGENT - Cloud Deployment Script
echo ===================================================
echo.

cd /d "%~dp0"

echo [1/4] Checking Google Cloud Authentication...
call gcloud auth print-access-token >nul 2>&1
if %errorlevel% neq 0 (
    echo Authenticating with Google Cloud...
    call gcloud auth login
)

set /p PROJECT_ID="Enter your Google Cloud Project ID (e.g. nesa-edu-agent): "
call gcloud config set project %PROJECT_ID%

echo.
echo [2/4] Enabling required GCP APIs...
call gcloud services enable run.googleapis.com artifactregistry.googleapis.com cloudbuild.googleapis.com firestore.googleapis.com

set /p GEMINI_KEY="Enter your Gemini API Key: "

echo.
echo [3/4] Deploying Backend to Cloud Run...
cd backend
call gcloud run deploy nesa-edu-backend ^
  --source ./backend ^
  --region us-central1 ^
  --allow-unauthenticated ^
  --project inbound-source-485217-q8 ^
  --set-env-vars "GOOGLE_CLOUD_PROJECT=inbound-source-485217-q8,SKIP_AUTH=true,GEMINI_MODEL=gemini-3.5-flash" --memory 1Gi

for /f "tokens=*" %%i in ('gcloud run services describe nesa-edu-backend --platform managed --region us-central1 --format "value(status.url)"') do set BACKEND_URL=%%i

echo.
echo Backend deployed at: %BACKEND_URL%
cd ..

echo.
echo [4/4] Building and Deploying Frontend...
cd frontend
echo Next.js export build with API_URL=%BACKEND_URL% ...
set NEXT_PUBLIC_API_URL=%BACKEND_URL%
call npm run build

echo.
echo Deploying to Firebase Hosting...
call firebase deploy --only hosting

echo.
echo ===================================================
echo Deployment Complete! Check your Firebase live URL!
echo ===================================================
pause
