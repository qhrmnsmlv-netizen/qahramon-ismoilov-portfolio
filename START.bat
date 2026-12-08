@echo off
setlocal EnableDelayedExpansion
cd /d "%~dp0"
title Qahramon Portfolio - Dev Server

echo ============================================================
echo  Qahramon Ismoilov - Portfolio launcher
echo ============================================================
echo.

if not exist "package.json" (
  echo [ERROR] package.json not found in: %CD%
  echo Place START.bat in the portfolio project folder.
  echo.
  pause
  exit /b 1
)

rem ---- 1. Check for Node.js / npm ----------------------------
set "NODE_DIR="
set "NPM_CMD="

where node >nul 2>nul
if %errorlevel%==0 (
  for /f "delims=" %%i in ('where npm 2^>nul') do if not defined NPM_CMD set "NPM_CMD=%%i"
  goto :node_ok
)

rem Fallback: portable Node.js available on this machine
set "PORTABLE=%LOCALAPPDATA%\Temp\opencode\node-portable\node-v26.13.1-win-x64"
if exist "%PORTABLE%\node.exe" (
  set "NODE_DIR=%PORTABLE%"
  set "PATH=%PORTABLE%;%PATH%"
  set "NPM_CMD=%PORTABLE%\npm.cmd"
  goto :node_ok
)

echo [ERROR] Node.js was not found.
echo Install Node.js LTS from https://nodejs.org/ and run this file again.
echo.
pause
exit /b 1

:node_ok
for /f "delims=" %%v in ('node --version 2^>nul') do set "NODE_VER=%%v"
echo [OK] Working directory: %CD%
echo [OK] Node.js detected: %NODE_VER%
if not defined NPM_CMD set "NPM_CMD=npm.cmd"
echo [OK] npm command: %NPM_CMD%
echo.

rem ---- 2. Check node_modules ----------------------------------
if exist "node_modules\" (
  echo [OK] node_modules already exists. Skipping install.
) else (
  echo [INFO] node_modules not found. Installing dependencies with npm install...
  call "%NPM_CMD%" install
  if errorlevel 1 (
    echo [ERROR] npm install failed. See the messages above.
    echo.
    pause
    exit /b 1
  )
  echo [OK] Dependencies installed.
)
echo.

rem ---- 3. Locate Google Chrome --------------------------------
set "CHROME_EXE="
if exist "%ProgramFiles%\Google\Chrome\Application\chrome.exe" set "CHROME_EXE=%ProgramFiles%\Google\Chrome\Application\chrome.exe"
if exist "%ProgramFiles(x86)%\Google\Chrome\Application\chrome.exe" set "CHROME_EXE=%ProgramFiles(x86)%\Google\Chrome\Application\chrome.exe"
if exist "%LOCALAPPDATA%\Google\Chrome\Application\chrome.exe" set "CHROME_EXE=%LOCALAPPDATA%\Google\Chrome\Application\chrome.exe"

if not defined CHROME_EXE (
  echo [WARN] Google Chrome was not found in the usual locations.
  echo        The default browser will be used instead.
) else (
  echo [OK] Google Chrome: !CHROME_EXE!
)
echo.

rem ---- 4. Watch Vite output and open ONLY the http URL --------
set "VITE_LOG=%TEMP%\qahramon-portfolio-vite-%RANDOM%.log"
if exist "%VITE_LOG%" del "%VITE_LOG%" /q >nul 2>&1

start "" /b powershell -NoProfile -Command "$log='%VITE_LOG%'; $chrome='!CHROME_EXE!'; for($i=0; $i -lt 120; $i++){ if(Test-Path -LiteralPath $log){ $text=Get-Content -LiteralPath $log -Raw -ErrorAction SilentlyContinue; $clean=[regex]::Replace($text, '\x1B\[[0-9;]*[A-Za-z]', ''); $m=[regex]::Match($clean, 'https?://(?:localhost|127\.0\.0\.1):\d+'); if($m.Success){ $url=$m.Value.TrimEnd('/'); Set-Content -LiteralPath '%TEMP%\qahramon-portfolio-opened-url.txt' -Value $url; Write-Host ('[OK] Opening ' + $url); if($chrome){ Start-Process -FilePath $chrome -ArgumentList $url } else { Start-Process -FilePath $url }; break } }; Start-Sleep -Milliseconds 500 }" >nul 2>&1

rem ---- 5. Start Vite, keep the terminal open ------------------
set "NO_COLOR=1"
echo [INFO] Starting the development server from: %CD%
echo [INFO] Chrome will open the detected http:// localhost URL automatically.
echo [INFO] Press Ctrl+C to stop the server. This window stays open.
echo.
powershell -NoProfile -Command "& '%NPM_CMD%' run dev -- --host 127.0.0.1 --bypass-lock 2>&1 | Tee-Object -FilePath '%VITE_LOG%'"

echo.
echo [INFO] Dev server stopped. Review any errors above.
pause
exit /b 0
