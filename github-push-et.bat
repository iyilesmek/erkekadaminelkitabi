@echo off
setlocal enabledelayedexpansion
chcp 65001 >nul
title Erkek Adamın El Kitabı - GitHub'a Gönder

cd /d "%~dp0"

echo ==========================================================
echo   GITHUB'A GÖNDER (güvenli stage + commit + push)
echo ==========================================================
echo.

rem --- 1) Git kurulu mu? -----------------------------------------------------
where git >nul 2>nul
if errorlevel 1 (
  echo [HATA] Git bulunamadı.
  echo Çözüm: https://git-scm.com/download/win adresinden kurun, terminali yeniden açın.
  echo.
  pause
  exit /b 1
)

git rev-parse --is-inside-work-tree >nul 2>nul
if errorlevel 1 (
  echo [HATA] Bu klasör bir Git deposu değil (.git yok).
  echo Çözüm: Önce "git init" ve "git remote add origin ^<adres^>" çalıştırın.
  echo.
  pause
  exit /b 1
)

rem --- 2) Remote var mı? -----------------------------------------------------
for /f "delims=" %%r in ('git remote 2^>nul') do set HAS_REMOTE=1
if not defined HAS_REMOTE (
  echo [HATA] Bağlı bir uzak depo (remote) yok.
  echo Çözüm: git remote add origin https://github.com/KULLANICI/REPO.git
  echo.
  pause
  exit /b 1
)

rem --- 3) Geliştirici raporu daima git dışı (uzak depodan geri sil) ----------
echo [1/6] UYGULAMA_GELISTIRICI.html takip kontrolü yapılıyor...
git ls-files --error-unmatch "UYGULAMA_GELISTIRICI.html" >nul 2>nul
if not errorlevel 1 (
  echo       [GÜVENLİK] UYGULAMA_GELISTIRICI.html Git tarafından izleniyor!
  git rm --cached -- "UYGULAMA_GELISTIRICI.html" >nul 2>nul
  if errorlevel 1 (
    echo       [HATA] git rm --cached UYGULAMA_GELISTIRICI.html başarısız.
    echo       Çözüm: dosyayı kapatın ve bu betiği tekrar çalıştırın.
    echo.
    pause
    exit /b 1
  )
  echo       Takip dışı bırakıldı (yerel dosya korunur); commit ile uzak depodan silinecek.
)

rem .gitignore'a rağmen izlenen .env gibi riskli dosyaları uzak depodan çıkar
git ls-files --error-unmatch ".env" >nul 2>nul
if not errorlevel 1 (
  echo       [GÜVENLİK] .env Git tarafından izleniyor; takipten çıkarılıyor...
  git rm --cached -- ".env" >nul 2>nul
)

rem 100 MB üzeri izlenmeyen dosya uyarısı
for /f "delims=" %%f in ('git ls-files -o --exclude-standard 2^>nul') do (
  if exist "%%f" (
    for %%s in ("%%f") do (
      if %%~zs GTR 104857600 (
        echo [UYARI] 100 MB üzeri izlenmeyen dosya: %%f
        echo         Depoya eklemeyin; buluta taşıyın veya .gitignore'a ekleyin.
      )
    )
  )
)

echo.
echo [2/6] Değişiklikler:
git status --short
echo.

if "%~1"=="" (
  set /p MSG=Commit mesajı: 
) else (
  set MSG=%~1
)

if "!MSG!"=="" (
  echo [HATA] Boş commit mesajı girildi. İşlem iptal edildi.
  echo.
  pause
  exit /b 1
)

rem --- 4) Derleme + doğrulama ------------------------------------------------
echo.
echo [3/6] Derleme ve doğrulama (npm run build:fast)...
call npm run build:fast
if errorlevel 1 (
  echo.
  echo [HATA] Derleme başarısız. Hatalı kod gönderilmedi.
  echo Çözüm: Yukarıdaki hata mesajını okuyun, düzeltin ve tekrar deneyin.
  echo.
  pause
  exit /b 1
)

rem --- 5) Stage + commit -----------------------------------------------------
echo.
echo [4/6] Değişiklikler hazırlanıyor (.gitignore kurallarına uyulur)...
git add -A
if errorlevel 1 (
  echo [HATA] git add başarısız.
  echo.
  pause
  exit /b 1
)

git diff --cached --quiet
if not errorlevel 1 (
  echo [BİLGİ] Commit edilecek yeni değişiklik yok. Yine de push denenecek.
) else (
  git commit -m "!MSG!"
  if errorlevel 1 (
    echo [HATA] Commit başarısız.
    echo Çözüm: git kullanıcı adı/e-postanızı ayarlayın:
    echo   git config --global user.name "Ad Soyad"
    echo   git config --global user.email "nehirdijital.dev@gmail.com"
    echo.
    pause
    exit /b 1
  )
)

rem --- 6) Push ---------------------------------------------------------------
echo.
echo [5/6] Uzak depoya gönderiliyor...
git push 2>push-error.tmp
set PUSH_CODE=%ERRORLEVEL%
set PUSH_ERR=
if exist push-error.tmp (
  set /p PUSH_ERR=<push-error.tmp
  del /f /q push-error.tmp >nul 2>nul
)

if not "%PUSH_CODE%"=="0" (
  echo.
  echo [HATA] Push başarısız.
  echo ----------------------------------------------------------
  if defined PUSH_ERR echo Ayrıntı: !PUSH_ERR!
  echo.
  echo Sık nedenler ve çözümler:
  echo  1^) Uzak dal geride kalmış / çakışma (rejected - non-fast-forward):
  echo       git pull --rebase origin main
  echo       git push
  echo  2^) Kimlik doğrulama hatası (Authentication failed / 403):
  echo       GitHub kullanıcı adı ve Personal Access Token ile giriş yapın.
  echo       git config --global credential.helper manager
  echo  3^) Ağ / DNS hatası (Could not resolve host / timeout):
  echo       İnternet bağlantınızı ve proxy ayarlarınızı kontrol edin.
  echo  4^) Dal adı farklı (main yerine master vb.):
  echo       git branch --show-current
  echo       git push -u origin ^<dal-adi^>
  echo ----------------------------------------------------------
  echo.
  pause
  exit /b 1
)

rem --- 7) Son doğrulama ------------------------------------------------------
echo.
echo [6/6] Uzak depo doğrulaması...
git ls-files --error-unmatch "UYGULAMA_GELISTIRICI.html" >nul 2>nul
if not errorlevel 1 (
  echo [UYARI] UYGULAMA_GELISTIRICI.html hala uzak depo listesinde görünüyor.
  echo         git rm --cached UYGULAMA_GELISTIRICI.html ve commit/push yineleyin.
)

echo.
echo ==========================================================
echo   TAMAM. GitHub'a gönderildi.
echo   Cloudflare Pages ~2 dakika içinde yayına alır:
echo   https://erkekadaminelkitabi.pages.dev
echo ==========================================================
echo.
pause
endlocal
