$ErrorActionPreference = 'Stop'
$WorkbenchDir = Split-Path -Parent $PSScriptRoot
$TargetBat = Join-Path $WorkbenchDir 'open-workbench.bat'
$DesktopPath = [Environment]::GetFolderPath('Desktop')
$ShortcutPath = Join-Path $DesktopPath 'Private Workbench.lnk'

$shell = New-Object -ComObject WScript.Shell
$shortcut = $shell.CreateShortcut($ShortcutPath)
$shortcut.TargetPath = $TargetBat
$shortcut.WorkingDirectory = $WorkbenchDir
$shortcut.Hotkey = 'ALT+T'
$shortcut.WindowStyle = 7
$shortcut.Description = 'Launch Private Workbench Console (Alt+T)'
$shortcut.Save()

Write-Host "Created Desktop shortcut with global Windows hotkey Alt+T:" -ForegroundColor Green
Write-Host "  $ShortcutPath -> $TargetBat" -ForegroundColor White
