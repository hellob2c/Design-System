param(
  [ValidateSet('start', 'dev', 'rebuild', 'stop', 'status')]
  [string]$Action = 'start',
  [switch]$OpenBrowser
)

$ErrorActionPreference = 'Stop'
$WorkbenchDir = Split-Path -Parent $PSScriptRoot
$Root = Split-Path -Parent $WorkbenchDir
$LogsDir = Join-Path $PSScriptRoot 'logs'

function Get-ListeningPids([int]$Port) {
  $conns = Get-NetTCPConnection -LocalPort $Port -State Listen -ErrorAction SilentlyContinue
  if (-not $conns) { return @() }
  return @($conns | Select-Object -ExpandProperty OwningProcess -Unique)
}

function Stop-Servers {
  Write-Host "Stopping any running servers on ports 3456 and 3100..." -ForegroundColor Yellow
  foreach ($port in @(3456, 3100)) {
    $pids = Get-ListeningPids $port
    foreach ($procId in $pids) {
      if ($procId -gt 0) {
        try {
          Stop-Process -Id $procId -Force -ErrorAction Stop
          Write-Host "  Stopped PID $procId (port $port)" -ForegroundColor DarkGray
        } catch {
          Write-Warning "Could not stop PID $procId on port ${port}: $_"
        }
      }
    }
  }
  Start-Sleep -Milliseconds 600
}

function Show-Status {
  Write-Host ""
  Write-Host "=== Enterprise Design System Server Status ===" -ForegroundColor Cyan
  foreach ($port in @(3456, 3100)) {
    $pids = Get-ListeningPids $port
    $label = if ($port -eq 3456) { "Design System Studio & API" } else { "Multi-Tenant Next.js Runtime" }
    if ($pids.Count -gt 0) {
      Write-Host "  [ONLINE]  Port $port ($label) -> PID(s): $($pids -join ', ')" -ForegroundColor Green
    } else {
      Write-Host "  [OFFLINE] Port $port ($label)" -ForegroundColor Red
    }
  }
  Write-Host ""
}

if ($Action -eq 'status') {
  Show-Status
  exit 0
}

if ($Action -eq 'stop') {
  Stop-Servers
  Show-Status
  exit 0
}

Set-Location $Root
Stop-Servers

$BuildIdPath = Join-Path $Root 'projects\shared\runtime\.next\BUILD_ID'
if ($Action -eq 'rebuild' -or -not (Test-Path $BuildIdPath)) {
  Write-Host "Building Multi-Tenant Next.js Runtime (@enterprise/runtime)..." -ForegroundColor Cyan
  & npm.cmd --prefix projects --workspace=@enterprise/runtime run build
  if ($LASTEXITCODE -ne 0) {
    Write-Host "Next.js runtime build failed with exit code $LASTEXITCODE." -ForegroundColor Red
    exit $LASTEXITCODE
  }
}

if (-not (Test-Path $LogsDir)) {
  New-Item -ItemType Directory -Path $LogsDir -Force | Out-Null
}

Write-Host "Starting Design System Studio & API (http://127.0.0.1:3456)..." -ForegroundColor Cyan
$studioProc = Start-Process -FilePath 'node' `
  -ArgumentList 'server.js' `
  -WorkingDirectory $Root `
  -RedirectStandardOutput (Join-Path $LogsDir 'server-3456.out.log') `
  -RedirectStandardError (Join-Path $LogsDir 'server-3456.err.log') `
  -WindowStyle Hidden `
  -PassThru

$runtimeScript = if ($Action -eq 'dev') { 'dev' } else { 'start' }
Write-Host "Starting Multi-Tenant Next.js Runtime ($runtimeScript mode -> http://127.0.0.1:3100)..." -ForegroundColor Cyan
$runtimeProc = Start-Process -FilePath 'npm.cmd' `
  -ArgumentList '--prefix', 'projects', '--workspace=@enterprise/runtime', 'run', $runtimeScript `
  -WorkingDirectory $Root `
  -RedirectStandardOutput (Join-Path $LogsDir 'runtime-3100.out.log') `
  -RedirectStandardError (Join-Path $LogsDir 'runtime-3100.err.log') `
  -WindowStyle Hidden `
  -PassThru

$studioReady = $false
$runtimeReady = $false
for ($i = 0; $i -lt 30; $i++) {
  if (-not $studioReady) {
    try {
      $r1 = Invoke-RestMethod -Uri 'http://127.0.0.1:3456/api/health' -TimeoutSec 2 -ErrorAction Stop
      if ($r1.status -eq 'online') { $studioReady = $true }
    } catch {}
  }
  if (-not $runtimeReady) {
    try {
      $r2 = Invoke-WebRequest -Uri 'http://127.0.0.1:3100' -UseBasicParsing -TimeoutSec 2 -ErrorAction Stop
      if ($r2.StatusCode -eq 200) { $runtimeReady = $true }
    } catch {}
  }
  if ($studioReady -and $runtimeReady) { break }
  Start-Sleep -Milliseconds 800
}

Show-Status

if (-not $studioReady -or -not $runtimeReady) {
  Write-Host "One or more servers failed to respond in time. Check logs in: $LogsDir" -ForegroundColor Red
  exit 1
}

Write-Host "Both servers are online and verified!" -ForegroundColor Green
Write-Host "  Studio:  http://127.0.0.1:3456/projects.html" -ForegroundColor White
Write-Host "  Runtime: http://127.0.0.1:3100" -ForegroundColor White
Write-Host "  Logs:    $LogsDir" -ForegroundColor DarkGray

if ($OpenBrowser) {
  Start-Process 'http://127.0.0.1:3456/projects.html'
}
