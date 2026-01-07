@echo off
echo Setting up environment...
set PATH=C:\Program Files\nodejs;%PATH%

if not exist node_modules (
    echo Installing dependencies...
    call npm install
)

echo.
echo ==========================================================
echo   IMPORTANT: KEEP THIS WINDOW OPEN!
echo ==========================================================
echo.
echo   1. Open your Browser (Chrome, Edge, etc.)
echo   2. Type this address at the top:
echo.
echo      http://localhost:5173
echo.
echo ==========================================================
echo.
call npm run dev
pause
