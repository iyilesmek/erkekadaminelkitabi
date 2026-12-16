@echo off
setlocal enabledelayedexpansion
chcp 65001 >nul
title Erkek Adamin El Kitabi - GitHub'a Gonder

cd /d "%~dp0"

echo ==========================================================
echo   GITHUB'A GONDER (guvenli stage + commit + push)
echo ==========================================================
echo.

rem --- 1) Git kurulu mu? -----------------------------------------------------
where git >nul 2>nul
if errorlevel 1 (
  echo [HATA] Git bulunamadi.
  echo Cozum: https://git-scm.com/download/win adresinden kurun, terminali yeniden acin.
  echo.
  pause
  exit /b 1
)

git rev-parse --is-inside-work-tree >nul 2>nul
if errorlevel 1 (
  echo [HATA] Bu klasor bir Git deposu degil (.git yok).
  echo Cozum: Once "git init" ve "git remote add origin ^<adres^>" calistirin.
  echo.
  pause
  exit /b 1
)

rem --- 2) Remote var mi? -----------------------------------------------------
for /f "delims=" %%r in ('git remote 2^>nul') do set HAS_REMOTE=1
if not defined HAS_REMOTE (
  echo [HATA] Bagli bir uzak depo (remote) yok.
  echo Cozum: git remote add origin https://github.com/KULLANICI/REPO.git
  echo.
  pause
  exit /b 1
)

rem --- 3) 100 MB uzeri izlenmeyen dosya uyarisi -----------------------------
echo [1/5] Depo durumu kontrol ediliyor...
for /f "delims=" %%f in ('git ls-files -o --exclude-standard 2^>nul') do (
  if exist "%%f" (
    for %%s in ("%%f") do (
      if %%~zs GTR 104857600 (
        echo [UYARI] 100 MB uzeri izlenmeyen dosya: %%f
        echo         Depoya eklemeyin; buluta tasiyin veya .gitignore'a ekleyin.
      )
    )
  )
)

rem .gitignore'a ragmen izlenen .env gibi riskli dosyalari uyar
git ls-files --error-unmatch .env >nul 2>nul
if not errorlevel 1 (
  echo [KRITIK UYARI] .env dosyasi Git tarafindan izleniyor!
  echo Cozum: git rm --cached .env  (sonra commit edin)
)

echo.
echo [2/5] Degisiklikler:
git status --short
echo.

if "%~1"=="" (
  set /p MSG=Commit mesaji: 
) else (
  set MSG=%~1
)

if "!MSG!"=="" (
  echo [HATA] Bos commit mesaji girildi. Islem iptal edildi.
  echo.
  pause
  exit /b 1
)

rem --- 4) Derleme + dogrulama ------------------------------------------------
echo.
echo [3/5] Derleme ve dogrulama (npm run build:fast)...
call npm run build:fast
if errorlevel 1 (
  echo.
  echo [HATA] Derleme basarisiz. Hatali kod gonderilmedi.
  echo Cozum: Yukaridaki hata mesajini okuyun, duzeltin ve tekrar deneyin.
  echo.
  pause
  exit /b 1
)

rem --- 5) Stage + commit -----------------------------------------------------
echo.
echo [4/5] Degisiklikler hazirlaniyor (.gitignore kurallarina uyulur)...
git add -A
if errorlevel 1 (
  echo [HATA] git add basarisiz.
  echo.
  pause
  exit /b 1
)

git diff --cached --quiet
if not errorlevel 1 (
  echo [BILGI] Commit edilecek yeni degisiklik yok. Yine de push denenecek.
) else (
  git commit -m "!MSG!"
  if errorlevel 1 (
    echo [HATA] Commit basarisiz.
    echo Cozum: git kullanici adi/e-postanizi ayarlayin:
    echo   git config --global user.name "Ad Soyad"
    echo   git config --global user.email "ornek@eposta.com"
    echo.
    pause
    exit /b 1
  )
)

rem --- 6) Push ---------------------------------------------------------------
echo.
echo [5/5] Uzak depoya gonderiliyor...
git push 2>push-error.tmp
set PUSH_CODE=%ERRORLEVEL%
set PUSH_ERR=
if exist push-error.tmp (
  set /p PUSH_ERR=<push-error.tmp
  del /f /q push-error.tmp >nul 2>nul
)

if not "%PUSH_CODE%"=="0" (
  echo.
  echo [HATA] Push basarisiz.
  echo ----------------------------------------------------------
  if defined PUSH_ERR echo Ayrinti: !PUSH_ERR!
  echo.
  echo Sik nedenler ve cozumler:
  echo  1^) Uzak dal geride kalmis / cakisma (rejected - non-fast-forward):
  echo       git pull --rebase origin main
  echo       git push
  echo  2^) Kimlik dogrulama hatasi (Authentication failed / 403):
  echo       GitHub kullanici adi ve Personal Access Token ile giris yapin.
  echo       git config --global credential.helper manager
  echo  3^) Ag / DNS hatasi (Could not resolve host / timeout):
  echo       Internet baglantinizi ve proxy ayarlarinizi kontrol edin.
  echo  4^) Dal adi farkli (main yerine master vb.):
  echo       git branch --show-current
  echo       git push -u origin ^<dal-adi^>
  echo ----------------------------------------------------------
  echo.
  pause
  exit /b 1
)

echo.
echo ==========================================================
echo   TAMAM. GitHub'a gonderildi.
echo   Cloudflare Pages ~2 dakika icinde yayina alir:
echo   https://erkekadaminelkitabi.pages.dev
echo ==========================================================
echo.
pause
endlocal
