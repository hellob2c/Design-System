@echo off
title Enterprise Design System - Start Servers
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0manage-servers.ps1" -Action start -OpenBrowser
if %ERRORLEVEL% NEQ 0 (
  echo.
  echo Failed to start servers. Review any errors above.
  pause
  exit /b %ERRORLEVEL%
)
echo.
timeout /t 3 /nobreak >nul
