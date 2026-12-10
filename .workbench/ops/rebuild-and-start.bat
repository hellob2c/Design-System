@echo off
title Enterprise Design System - Rebuild and Start Servers
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0manage-servers.ps1" -Action rebuild -OpenBrowser
if %ERRORLEVEL% NEQ 0 (
  echo.
  echo Rebuild or startup failed. Review any errors above.
  pause
  exit /b %ERRORLEVEL%
)
echo.
timeout /t 3 /nobreak >nul
