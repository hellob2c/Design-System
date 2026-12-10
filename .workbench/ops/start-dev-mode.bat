@echo off
title Enterprise Design System - Start Dev Mode (HMR)
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0manage-servers.ps1" -Action dev -OpenBrowser
if %ERRORLEVEL% NEQ 0 (
  echo.
  echo Failed to start dev mode. Review any errors above.
  pause
  exit /b %ERRORLEVEL%
)
echo.
timeout /t 3 /nobreak >nul
