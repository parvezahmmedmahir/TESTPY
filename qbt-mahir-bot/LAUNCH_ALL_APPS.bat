@echo off
title QBT X-MAHIR BOT PRO V3 - Application Launcher
color 0E
cls

:MENU
echo.
echo ========================================
echo   QBT X-MAHIR BOT PRO V3
echo   Application Launcher
echo ========================================
echo.
echo   Owner: MAHIR
echo   Version: 3.0
echo.
echo ========================================
echo.
echo   [1] Trading Signal Server (Flask Web App)
echo   [2] Footprint Chart (Browser App)
echo   [3] OrderFlow Chart with Rejection Markers (NEW!)
echo   [4] Launch ALL Applications
echo   [5] Exit
echo.
echo ========================================
echo.
set /p choice="Enter your choice (1-5): "

if "%choice%"=="1" goto TRADING_SERVER
if "%choice%"=="2" goto FOOTPRINT_CHART
if "%choice%"=="3" goto ORDERFLOW_CHART
if "%choice%"=="4" goto LAUNCH_ALL
if "%choice%"=="5" goto EXIT
goto MENU

:TRADING_SERVER
cls
echo.
echo ========================================
echo   Starting Trading Signal Server...
echo ========================================
echo.
echo Server will start on: http://localhost:5000
echo.
start "Trading Signal Server" cmd /k "python server.py"
timeout /t 3 /nobreak >nul
echo.
echo Server started! Opening browser...
timeout /t 2 /nobreak >nul
start http://localhost:5000
echo.
echo Press any key to return to menu...
pause >nul
goto MENU

:FOOTPRINT_CHART
cls
echo.
echo ========================================
echo   Opening Footprint Chart...
echo ========================================
echo.
cd app.py\qbt-mahir-bot\tradingview_footprint_chart
start index.html
cd ..\..\..
echo.
echo Footprint Chart opened in browser!
echo.
timeout /t 2 /nobreak >nul
goto MENU

:ORDERFLOW_CHART
cls
echo.
echo ========================================
echo   Opening OrderFlow Chart...
echo ========================================
echo.
start orderflow_chart.html
echo.
echo OrderFlow Chart opened in browser!
echo Features: Auto Rejection Detection
echo.
timeout /t 2 /nobreak >nul
goto MENU

:LAUNCH_ALL
cls
echo.
echo ========================================
echo   Launching ALL Applications...
echo ========================================
echo.
echo [1/3] Starting Trading Signal Server...
start "Trading Signal Server" cmd /k "python server.py"
timeout /t 3 /nobreak >nul
echo.
echo [2/3] Opening Footprint Chart...
cd app.py\qbt-mahir-bot\tradingview_footprint_chart
start index.html
cd ..\..\..
echo.
echo [3/3] Opening OrderFlow Chart...
start orderflow_chart.html
echo.
echo ========================================
echo   All Applications Launched!
echo ========================================
echo.
echo   Trading Server: http://localhost:5000
echo   Footprint Chart: Opened in browser
echo   OrderFlow Chart: Opened in browser
echo.
timeout /t 3 /nobreak >nul
start http://localhost:5000
echo.
echo Press any key to return to menu...
pause >nul
goto MENU

:EXIT
cls
echo.
echo ========================================
echo   Thank you for using
echo   QBT X-MAHIR BOT PRO V3!
echo ========================================
echo.
echo   Trade Smart, Win Big! 🚀
echo.
timeout /t 2 /nobreak >nul
exit

