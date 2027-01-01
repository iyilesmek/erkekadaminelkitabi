@echo off
setlocal enabledelayedexpansion
chcp 65001 >nul
title Erkek Adamın El Kitabı - Mobil Build (Web + Android + iOS)

cd /d "%~dp0"

echo ==========================================================
echo   ERKEK ADAMIN EL KITABI - MOBIL BUILD
echo   Tek kaynak (src/) -^> dist/ -^> android/ + ios/
echo ==========================================================
echo.

where node >nul 2>nul
if errorlevel 1 (
  echo [HATA] Node.js bulunamadı. https://nodejs.org adresinden LTS kurun.
  pause
  exit /b 1
)

rem --- 1) Bağımlılıklar -----------------------------------------------------
if not exist "node_modules" (
  echo [1/6] Bağımlılıklar kuruluyor...
  if exist "package-lock.json" (call npm ci) else (call npm install)
  if errorlevel 1 ( echo [HATA] npm kurulumu başarısız. & pause & exit /b 1 )
) else (
  echo [1/6] Bağımlılıklar hazır.
)

rem --- 2) Sürüm senkronu ----------------------------------------------------
echo.
echo [2/6] Sürüm senkronu (package.json -^> Android / iOS / Web)...
call node scripts/version-sync.mjs --check
if errorlevel 1 (
  echo       Senkronize ediliyor...
  call node scripts/version-sync.mjs
  if errorlevel 1 ( echo [HATA] Sürüm senkronu başarısız. & pause & exit /b 1 )
)

rem --- 3) Web derlemesi -----------------------------------------------------
echo.
echo [3/6] Web derlemesi (npm run build)...
call npm run build
if errorlevel 1 (
  echo [HATA] Derleme başarısız. Mobil paket üretilmedi.
  pause
  exit /b 1
)

rem --- 4) Sunucu URL kontrolü (bağımsız mobil şart) -------------------------
echo.
echo [4/6] Bağımsız mobil kontrolü (server.url olmamalı)...
findstr /i /c:"\"url\"" capacitor.config.json >nul 2>nul
if not errorlevel 1 (
  echo [KRİTİK HATA] capacitor.config.json içinde server.url tanımlı!
  echo Uygulama canlı siteye bağlanmamalı. Bu alanı kaldırın ve tekrar deneyin.
  pause
  exit /b 1
)
echo       OK: server.url yok, içerik dist/ paketinden yüklenir.

rem --- 5) Capacitor sync ----------------------------------------------------
echo.
echo [5/6] Capacitor senkronu (npx cap sync)...
call npx cap sync
call node scripts/patch-generated.mjs
if errorlevel 1 (
  echo [HATA] npx cap sync başarısız.
  pause
  exit /b 1
)

rem --- 6) Platform klasörü senkronu -----------------------------------------
echo.
echo [6/6] Platform klasörleri senkronize ediliyor...
if not exist "Web Sürümü\dist" mkdir "Web Sürümü\dist"
robocopy "dist" "Web Sürümü\dist" /MIR /NFL /NDL /NJH /NJS /NP >nul
if not exist "Android Sürümü\releases" mkdir "Android Sürümü\releases"
if not exist "Apple Store Sürümü\releases" mkdir "Apple Store Sürümü\releases"
if exist "android\app\build\outputs\bundle\release\app-release.aab" (
  copy /y "android\app\build\outputs\bundle\release\app-release.aab" "Android Sürümü\releases\app-release-bundle.aab" >nul
)
echo       Web Sürümü\dist, Android Sürümü\releases, Apple Store Sürümü\releases hazır.

echo.
echo ==========================================================
echo   TAMAM - Mobil projeler hazır:
echo     Android : android/   (Android Studio -^> Build -^> Signed Bundle .aab)
echo     iOS     : ios/App    (yalnızca macOS + Xcode -^> Archive)
echo.
echo   Android .aab derlemek için (JAVA_HOME = JDK 21):
echo     cd android ^&^& gradlew.bat bundleRelease
echo   Cikti: android\app\build\outputs\bundle\release\app-release.aab
echo   OTA paketi için: npm run ota:package
echo ==========================================================
echo.
pause
endlocal
