@echo off
setlocal
chcp 65001 >nul
title Google Play - Imzalama Anahtari Olustur

rem ---------------------------------------------------------------------------
rem  Google Play imzalama anahtari (keystore) olusturur.
rem  Bu dosyayi calistirmadan once JDK 21 kurulu olmalidir (keytool PATH'te).
rem  Uretilen .keystore dosyasini GUVENLI bir yerde yedekleyin; kaybederseniz
rem  uygulamayi Play Store'da guncelleyemezsiniz.
rem ---------------------------------------------------------------------------

cd /d "%~dp0"

where keytool >nul 2>nul
if errorlevel 1 (
  echo [HATA] keytool bulunamadi. JDK 21 kurun: https://adoptium.net
  pause
  exit /b 1
)

set KEYSTORE=android.keystore
set ALIAS=elkitabi

if exist "%KEYSTORE%" (
  echo [UYARI] %KEYSTORE% zaten var. Uzerine yazmak istemiyorsaniz bu pencereyi kapatin.
  pause
)

echo ==========================================================
echo   IMZALAMA ANAHTARI OLUSTURULUYOR
echo   Dosya : %CD%\%KEYSTORE%
echo   Takma ad (alias): %ALIAS%
echo ==========================================================
echo.
echo Sifreleri guvenli bir yere not edin. Devam etmek icin bir tusa basin.
pause >nul

keytool -genkeypair -v ^
  -keystore "%KEYSTORE%" ^
  -alias "%ALIAS%" ^
  -keyalg RSA -keysize 2048 -validity 10000

if errorlevel 1 (
  echo.
  echo [HATA] Anahtar uretilemedi. Sifre en az 6 karakter olmali ve keytool dogru calismali.
  pause
  exit /b 1
)

echo.
echo [TAMAM] %KEYSTORE% olusturuldu.
echo SHA-256 parmak izini almak icin:
echo   keytool -list -v -keystore %KEYSTORE% -alias %ALIAS%
echo Ciktiyi MOBİL UYGULAMALARI\google-play\assetlinks.template.json icine yazin.
echo.
pause
endlocal
