@echo off
title Enterprise Design System - Stop Servers
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0manage-servers.ps1" -Action stop
echo.
timeout /t 2 /nobreak >nul
