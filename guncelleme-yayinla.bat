@echo off
setlocal enabledelayedexpansion
chcp 65001 >nul
title Erkek Adamın El Kitabı - Güncelleme Yayınla (Web + Mobil OTA)

cd /d "%~dp0"

echo ==========================================================
echo   GÜNCELLEME YAYINLA (Web + Mobil OTA + Mağaza Yedeği)
echo   1) Sürüm yükselt  2) Senkron  3) Build  4) Cap sync
echo   5) OTA paketi     6) GitHub push (Cloudflare + OTA)
echo ==========================================================
echo.

where node >nul 2>nul
if errorlevel 1 (
  echo [HATA] Node.js bulunamadı. https://nodejs.org adresinden LTS kurun.
  pause
  exit /b 1
)

echo [1/6] Sürüm yükseltiliyor (patch)...
call npm run version:bump
if errorlevel 1 ( echo [HATA] Sürüm yükseltilemedi. & pause & exit /b 1 )

echo.
echo [2/6] Sürüm senkronu (Android + iOS + Web version.json)...
call node scripts/version-sync.mjs
if errorlevel 1 ( echo [HATA] Sürüm senkronu başarısız. & pause & exit /b 1 )

echo.
echo [3/6] Web derlemesi (npm run build)...
call npm run build
if errorlevel 1 ( echo [HATA] Derleme başarısız. & pause & exit /b 1 )

echo.
echo [4/6] Capacitor senkronu (önce native; OTA zip'i pakete girmez)...
findstr /i /c:"\"url\"" capacitor.config.json >nul 2>nul
if not errorlevel 1 (
  echo [KRİTİK HATA] capacitor.config.json içinde server.url tanımlı!
  echo Uygulama canlı siteye bağlanmamalı. Bu alanı kaldırın ve tekrar deneyin.
  pause
  exit /b 1
)
call npx cap sync
call node scripts/patch-generated.mjs
if errorlevel 1 ( echo [HATA] npx cap sync başarısız. & pause & exit /b 1 )

echo.
echo [5/6] OTA paketi (Web Sürümü/ota + dist/ota)...
call npm run ota:package
if errorlevel 1 ( echo [HATA] OTA paketi üretilemedi. & pause & exit /b 1 )

echo.
echo [6/6] Platform klasörü yedeği...
if not exist "Web Sürümü\dist" mkdir "Web Sürümü\dist"
robocopy "dist" "Web Sürümü\dist" /MIR /NFL /NDL /NJH /NJS /NP >nul
if not exist "Android Sürümü\releases" mkdir "Android Sürümü\releases"
if exist "android\app\build\outputs\bundle\release\app-release.aab" (
  copy /y "android\app\build\outputs\bundle\release\app-release.aab" "Android Sürümü\releases\app-release-bundle.aab" >nul
  echo       AAB kopyalandı: Android Sürümü\releases\app-release-bundle.aab
)

echo.
echo OTA zip'ini OTA_BASE_URL adresine yüklemeyi unutmayın:
type "Web Sürümü\ota\manifest.json" 2>nul
echo.

call "github-push-et.bat" "Surum guncellemesi: %DATE% %TIME%"
endlocal
