@echo off
setlocal enabledelayedexpansion
chcp 65001 >nul
title Erkek Adamin El Kitabi - Mobil Build (Web + Android + iOS)

cd /d "%~dp0"

echo ==========================================================
echo   ERKEK ADAMIN EL KITABI - MOBIL BUILD
echo   Tek kaynak (src/) -^> dist/ -^> android/ + ios/
echo ==========================================================
echo.

where node >nul 2>nul
if errorlevel 1 (
  echo [HATA] Node.js bulunamadi. https://nodejs.org adresinden LTS kurun.
  pause
  exit /b 1
)

rem --- 1) Bagimliliklar -----------------------------------------------------
if not exist "node_modules" (
  echo [1/5] Bagimliliklar kuruluyor...
  if exist "package-lock.json" (call npm ci) else (call npm install)
  if errorlevel 1 ( echo [HATA] npm kurulumu basarisiz. & pause & exit /b 1 )
) else (
  echo [1/5] Bagimliliklar hazir.
)

rem --- 2) Web derlemesi -----------------------------------------------------
echo.
echo [2/5] Web derlemesi (npm run build)...
call npm run build
if errorlevel 1 (
  echo [HATA] Derleme basarisiz. Mobil paket uretilmedi.
  pause
  exit /b 1
)

rem --- 3) Surum senkronu ----------------------------------------------------
echo.
echo [3/5] Surum senkronu (package.json -^> Android / iOS)...
call node scripts/version-sync.mjs --check
if errorlevel 1 (
  echo       Senkronize ediliyor...
  call node scripts/version-sync.mjs
  if errorlevel 1 ( echo [HATA] Surum senkronu basarisiz. & pause & exit /b 1 )
)

rem --- 4) Sunucu URL kontrolu (bagimsiz mobil sart) -------------------------
echo.
echo [4/5] Bagimsiz mobil kontrolu (server.url olmamali)...
findstr /i /c:"\"url\"" capacitor.config.json >nul 2>nul
if not errorlevel 1 (
  echo [KRITIK HATA] capacitor.config.json icinde server.url tanimli!
  echo Uygulama canli siteye baglanmamali. Bu alani kaldirin ve tekrar deneyin.
  pause
  exit /b 1
)
echo       OK: server.url yok, icerik dist/ paketinden yuklenir.

rem --- 5) Capacitor sync ----------------------------------------------------
echo.
echo [5/5] Capacitor senkronu (npx cap sync)...
call npx cap sync
if errorlevel 1 (
  echo [HATA] npx cap sync basarisiz.
  pause
  exit /b 1
)

echo.
echo ==========================================================
echo   TAMAM - Mobil projeler hazir:
echo     Android : android/   (Android Studio -^> Build -^> Signed Bundle .aab)
echo     iOS     : ios/App    (yalnizca macOS + Xcode -^> Archive)
echo.
echo   Android .aab derlemek icin (JAVA_HOME = JDK 21):
echo     cd android ^&^& gradlew.bat bundleRelease
echo   Cikti: android\app\build\outputs\bundle\release\app-release.aab
echo ==========================================================
echo.
pause
endlocal
