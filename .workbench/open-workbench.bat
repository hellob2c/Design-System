@echo off
title Private Workbench Console
powershell -NoProfile -ExecutionPolicy Bypass -Command "$conn = Get-NetTCPConnection -LocalPort 3777 -State Listen -ErrorAction SilentlyContinue; if (-not $conn) { Start-Process -FilePath 'node' -ArgumentList '%~dp0ops\workbench-server.js' -WorkingDirectory '%~dp0..' -WindowStyle Hidden; Start-Sleep -Seconds 1 }; Start-Process 'http://127.0.0.1:3777'"
