@echo off
title RideNXT - Admin Operations & Real-time Server
color 0B

echo ========================================================================
echo   RideNXT - Local Mobility Platform (Nanded, Maharashtra)
echo   Admin Operations Command Center & Real-time Backend
echo ========================================================================
echo.

cd /d "%~dp0"

where node >nul 2>nul
if %errorlevel% neq 0 (
    echo [ERROR] Node.js is not found on your system PATH!
    echo Please download and install Node.js from https://nodejs.org/
    echo.
    pause
    exit /b 1
)

:: Check frontend dependencies
if not exist "node_modules\" (
    echo [INFO] Installing frontend dependencies...
    call npm.cmd install
    if %errorlevel% neq 0 (
        echo [ERROR] Frontend npm install encountered an error.
        pause
        exit /b 1
    )
)

:: Check backend server dependencies
if not exist "server\node_modules\" (
    echo [INFO] Installing backend server dependencies...
    cd server
    call npm.cmd install
    cd ..
)

echo [INFO] Starting RideNXT Real-time Backend Server (Port 5050)...
start "RideNXT Realtime Backend" /min cmd /c "cd /d "%~dp0server" && node index.js"

echo [INFO] Launching RideNXT Frontend Server (Port 5173)...
echo [INFO] Opening Admin Dashboard in your browser...
echo.

start /min cmd /c "timeout /t 2 /nobreak >nul && start http://localhost:5173/?view=admin"

call npm.cmd run dev

pause
