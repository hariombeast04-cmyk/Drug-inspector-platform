@echo off
REM Drug Inspector 26 - Setup Script for Windows
REM This script automates the setup process

setlocal enabledelayedexpansion

echo.
echo 🚀 Drug Inspector 26 - Setup Script
echo ====================================
echo.

REM Check if Node.js is installed
node --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Node.js is not installed!
    echo 📥 Please install Node.js 18+ from https://nodejs.org/
    pause
    exit /b 1
)

for /f "tokens=*" %%i in ('node --version') do set NODE_VERSION=%%i
echo ✅ Node.js found: %NODE_VERSION%

REM Check if npm is installed
npm --version >nul 2>&1
if errorlevel 1 (
    echo ❌ npm is not installed!
    pause
    exit /b 1
)

for /f "tokens=*" %%i in ('npm --version') do set NPM_VERSION=%%i
echo ✅ npm found: %NPM_VERSION%
echo.

REM Step 1: Install dependencies
echo 📦 Installing dependencies...
call npm install

if errorlevel 1 (
    echo ❌ Failed to install dependencies
    pause
    exit /b 1
)

echo ✅ Dependencies installed successfully
echo.

REM Step 2: Check for .env.local
if not exist .env.local (
    echo ⚙️ Creating .env.local from template...
    copy .env.example .env.local
    echo 📝 Please edit .env.local with your Supabase credentials:
    echo    NEXT_PUBLIC_SUPABASE_URL=your_url
    echo    NEXT_PUBLIC_SUPABASE_ANON_KEY=your_key
    echo.
    echo Get credentials from: https://supabase.com/dashboard/projects
    echo.
    pause
)

echo.
echo ✅ Setup complete!
echo.
echo 🚀 To start the development server, run:
echo    npm run dev
echo.
echo 📖 Then open http://localhost:3000 in your browser
echo.
echo 📚 For more information, see README.md
echo.
pause
