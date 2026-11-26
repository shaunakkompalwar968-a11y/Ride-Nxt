@echo off
title RideNXT - Local Mobility Platform Suite
color 0A

echo ========================================================================
echo   RideNXT - Your City. Your Ride. (Nanded, Maharashtra)
echo   Local Mobility Platform Suite & Real-time Backend
echo ========================================================================
echo.

cd /d "%~dp0"

where node >nul 2>nul
if %errorlevel% neq 0 (
    echo [ERROR] Node.js is not found on your system PATH!
    echo Please install Node.js from https://nodejs.org/
    echo.
    pause
    exit /b 1
)

if not exist "node_modules\" (
    echo [INFO] Installing frontend dependencies...
    call npm.cmd install
    if %errorlevel% neq 0 (
        echo [ERROR] npm install encountered an error.
        pause
        exit /b 1
    )
)

if not exist "server\node_modules\" (
    echo [INFO] Installing backend server dependencies...
    cd server
    call npm.cmd install
    cd ..
)

echo [INFO] Starting RideNXT Real-time Backend Server (Port 5050)...
start "RideNXT Realtime Backend" /min cmd /c "cd /d "%~dp0server" && node index.js"

echo [INFO] Starting RideNXT Local Server (Port 5173)...
echo [INFO] Opening app at http://localhost:5173/
echo.

start /min cmd /c "timeout /t 2 /nobreak >nul && start http://localhost:5173/"

call npm.cmd run dev

pause
