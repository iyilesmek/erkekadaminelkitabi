@echo off
setlocal enabledelayedexpansion
chcp 65001 >nul
title Erkek Adamin El Kitabi - GitHub'a Gonder

cd /d "%~dp0"

echo ==========================================================
echo   GITHUB'A GONDER (commit + push)
echo ==========================================================
echo.

where git >nul 2>nul
if errorlevel 1 (
  echo [HATA] Git bulunamadi. https://git-scm.com adresinden kurun.
  pause
  exit /b 1
)

rem --- 1) Buyuk / istenmeyen dosya kontrolu -------------------------------
echo [1/4] Depo durumu kontrol ediliyor...
git rev-parse --is-inside-work-tree >nul 2>nul
if errorlevel 1 (
  echo [HATA] Bu klasor bir Git deposu degil.
  pause
  exit /b 1
)

rem Sahipsiz buyuk dosya uyarisi (100 MB uzeri)
for /f "delims=" %%f in ('git ls-files -o --exclude-standard') do (
  if exist "%%f" (
    for %%s in ("%%f") do (
      if %%~zs GTR 104857600 (
        echo [UYARI] 100 MB uzeri izlenmeyen dosya: %%f
        echo         Depoya eklemeyin; buluta tasiyin.
      )
    )
  )
)

echo.
echo [2/4] Degisiklikler:
git status --short
echo.

if "%~1"=="" (
  set /p MSG=Commit mesaji: 
) else (
  set MSG=%~1
)

if "!MSG!"=="" (
  echo [HATA] Bos commit mesaji.
  pause
  exit /b 1
)

echo.
echo [3/4] Derleme ve dogrulama...
call npm run build:fast
if errorlevel 1 (
  echo [HATA] Derleme basarisiz. Push iptal edildi.
  pause
  exit /b 1
)

echo.
echo [4/4] Commit ve push...
git add -A
git commit -m "!MSG!"
if errorlevel 1 (
  echo [BILGI] Commit edilecek degisiklik yok ya da commit basarisiz.
)
git push
if errorlevel 1 (
  echo [HATA] Push basarisiz. Once "git pull --rebase" deneyin.
  pause
  exit /b 1
)

echo.
echo ==========================================================
echo   TAMAM. Cloudflare Pages ~2 dakika icinde yayina alir.
echo   https://erkekadaminelkitabi.pages.dev
echo ==========================================================
echo.
pause
endlocal
