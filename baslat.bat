@echo off
setlocal
chcp 65001 >nul
title Erkek Adamin El Kitabi - Yerel Gelistirme

cd /d "%~dp0"

echo ==========================================================
echo   ERKEK ADAMIN EL KITABI - YEREL SUNUCU
echo ==========================================================
echo.

where node >nul 2>nul
if errorlevel 1 (
  echo [HATA] Node.js bulunamadi.
  echo Lutfen https://nodejs.org adresinden LTS surumu kurun.
  echo.
  pause
  exit /b 1
)

for /f "delims=" %%v in ('node -v') do set NODE_VER=%%v
echo Node surumu: %NODE_VER%
echo.

if not exist "node_modules" (
  echo [1/2] Bagimliliklar kuruluyor... ilk seferde 1-2 dakika surebilir.
  call npm install
  if errorlevel 1 (
    echo [HATA] npm install basarisiz.
    pause
    exit /b 1
  )
) else (
  echo [1/2] Bagimliliklar hazir.
)

echo.
echo [2/2] Gelistirme sunucusu baslatiliyor...
echo       Adres: http://localhost:5173
echo       Kapatmak icin: Ctrl + C
echo.

start "" http://localhost:5173
call npm run dev

echo.
echo Sunucu kapandi.
pause
endlocal
