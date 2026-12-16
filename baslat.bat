@echo off
setlocal
chcp 65001 >nul
title Erkek Adamin El Kitabi - Yerel Gelistirme

cd /d "%~dp0"

echo ==========================================================
echo   ERKEK ADAMIN EL KITABI - YEREL SUNUCU
echo ==========================================================
echo.

rem --- 1) Node kontrolu ------------------------------------------------------
where node >nul 2>nul
if errorlevel 1 (
  echo [HATA] Node.js bulunamadi.
  echo Lutfen https://nodejs.org adresinden LTS surumu kurun ve bu dosyayi tekrar acin.
  echo.
  pause
  exit /b 1
)

for /f "delims=" %%v in ('node -v') do set NODE_VER=%%v
echo Node surumu: %NODE_VER%

rem --- 2) .env kontrolu ------------------------------------------------------
if exist ".env" (
  echo [1/3] .env dosyasi bulundu.
) else if exist ".env.example" (
  echo [1/3] .env yok; .env.example kopyalaniyor...
  copy /y ".env.example" ".env" >nul
  echo       Isterseniz .env icindeki VITE_MEDIA_BASE degerini duzenleyin.
) else (
  echo [1/3] [UYARI] .env ve .env.example bulunamadi; varsayilan degerlerle devam ediliyor.
)
echo.

rem --- 3) Bagimliliklar ------------------------------------------------------
if exist "node_modules" (
  echo [2/3] Bagimliliklar hazir.
) else (
  echo [2/3] Bagimliliklar kuruluyor... ilk seferde 1-2 dakika surebilir.
  if exist "package-lock.json" (
    call npm ci
  ) else (
    call npm install
  )
  if errorlevel 1 (
    echo.
    echo [HATA] Bagimlilik kurulumu basarisiz. Internet baglantinizi ve Node surumunuzu kontrol edin.
    echo.
    pause
    exit /b 1
  )
)
echo.

rem --- 4) Sunucu + tarayici (temiz pencere) ---------------------------------
echo [3/3] Gelistirme sunucusu baslatiliyor...
echo       Adres: http://localhost:5173
echo       Kapatmak icin: Ctrl + C (veya bu pencereyi kapatin)
echo.

rem Tarayiciyi sunucu ayaga kalktiktan sonra ayri/minimize pencerede ac.
start "" /min cmd /c "timeout /t 3 /nobreak >nul & start http://localhost:5173"

call npm run dev

echo.
echo Sunucu kapandi.
pause
endlocal
