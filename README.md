# Erkek Adamın El Kitabı

15 bağımsız modülden oluşan, çevrimdışı çalışabilen, interaktif ve ansiklopedik
Türkçe dijital platform. **Tek kaynak** (`src/` + `pages-src/`) → hem web PWA
(Cloudflare Pages) hem de bağımsız Android (`.aab`) ve iOS (`.ipa`) uygulaması
(Capacitor 7) olarak paketlenir.

- Dil: **JavaScript (JSX)** · Paketleyici: **Vite 7** → `dist/`
- React 19 · React Router 7 (yalnızca Arabalar) · lucide-react · `@fontsource-variable` (yerel fontlar)
- Toplam içerik: **707.274 kelime / 15 sayfa / 13 derin modül + Futbol + Arabalar**

## Modüller

| # | Modül | Adres | Not |
|---|-------|-------|-----|
| 01 | Futbol Ansiklopedisi | `/futbol/` | Bağımsız Vite projesi (`pages-src/futbol`) |
| 02 | Arabalar / OtoAkademi | `/arabalar/` | Bağımsız Vite projesi (`pages-src/arabalar`), `HashRouter` |
| 03 | Dövüş Sporları | `/dovus-sporlari/` | 164 bölüm |
| 04 | Tamir & Tadilat | `/tamir-tadilat/` | 108 bölüm |
| 05 | Cinsel ve Duygusal Hayat | `/cinsel-ve-duygusal-hayat/` | 139 bölüm |
| 06 | Savunma Sanayii | `/savunma-sanayii/` | 131 bölüm |
| 07 | Doğa & Hayatta Kalma | `/doga-ve-hayatta-kalma/` | 112 bölüm |
| 08 | Finans & Kariyer | `/finans-ve-kariyer/` | 111 bölüm |
| 09 | Stil & Saat | `/stil-ve-saat/` | 100 bölüm |
| 10 | Ateş & Mutfak | `/ates-ve-mutfak/` | 86 bölüm |
| 11 | Kondisyon & İlk Yardım | `/kondisyon-ve-ilk-yardim/` | 85 bölüm |
| 12 | Mentalite & Liderlik | `/mentalite-ve-liderlik/` | 98 bölüm |
| 13 | Uyuşturucu ve Bağımlılık | `/uyusturucu-ve-bagimlilik/` | 158 bölüm |
| 14 | Eril Enerji ve Maskülanite | `/eril-enerji-ve-maskulanite/` | 203 bölüm |
| 15 | Sohbet Sanatı | `/sohbet-ve-iletisim/` | 86 bölüm |

## Çalıştırma

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # dist/ (web + mobil ortak paket)
npm run serve      # dist/ → http://localhost:4173
npm run check      # lint + verify + build
```

Windows'ta `baslat.bat` aynı işi yapar (`.env` kontrolü, `npm ci`, tarayıcı).

## Mobil paketleme (Capacitor — bağımsız, çevrimdışı)

```bat
mobil-build.bat
```

Betik: `npm run build` → `version-sync` → `server.url` kontrolü → `npx cap sync`.
Ardından Android için:

```bat
cd android
set JAVA_HOME=<JDK 21 yolu>
gradlew.bat bundleRelease
```

- `android/` ve `ios/` native projeleri depodadır.
- `capacitor.config.json`: `webDir: "dist"`, **`server.url` yoktur**.
- Sürüm senkronu: `package.json` `version` → Android `versionName`/`versionCode`
  ve iOS `CFBundleShortVersionString`/`CFBundleVersion` (`npm run version:sync`).
- Mağaza metinleri, ikonlar ve imza şablonları: `MOBİL UYGULAMALARI/` (git dışı).
- Yayın rehberi: `YAYIN.md`.

## Mimari

```text
index.html                  dizin sayfası (kök, Vite girişi)
src/                        ortak React kabuğu, içerik, stiller, yardımcılar
  entry-index.jsx           dizin girişi (ErrorBoundary + initNative)
  standalone.jsx            modül girişi (mountModule)
  lib/mobile.js             Capacitor: StatusBar, SplashScreen, App (geri tuşu), Network, Keyboard
  lib/storage.js            localStorage + @capacitor/preferences aynası
  lib/register-sw.js        SW kaydı (yalnızca web; native'de kapalı)
  data/content/deep/*       13 modülün içerik parçaları
pages-src/<slug>/           her modülün bağımsız Vite projesi (scaffold üretir)
public/                     statik kök varlıklar (manifest, sw, _headers, _redirects, tema boot, görseller)
scripts/                    build, verify, version-sync, scaffold, deploy
android/  ios/              Capacitor native projeleri (git'te; build çıktıları hariç)
MOBİL UYGULAMALARI/               mağaza dosyaları + imza anahtarı (git dışı)
ATIK/                       kullanılmayan eski dosyalar (arşiv)
```

## Build sırası

`npm run build`:
`verify-content → gen-stats → scaffold-sites → app-backlink → build-modules → vite build → legacy-redirects → spa-fallback`

## Güvenlik ve gizlilik

- Veri toplanmaz, çerez/analitik yok; `localStorage` yalnızca tema/ziyaret/kontrol listesi.
- CSP + `X-Frame-Options: DENY` + `nosniff` + `Referrer-Policy` + `Permissions-Policy` (`public/_headers`).
- Harici CDN yoktur (fontlar ve ikonlar paket içinde).
- Detaylı envanter: `VERI_TABANI.txt` · Geliştirici raporu: `UYGULAMA_GELISTIRICI.html`.

## İletişim

- Geliştirici / destek e-postası: [nehirdijital.dev@gmail.com](mailto:nehirdijital.dev@gmail.com)
- Gizlilik Politikası: [https://erkekadaminelkitabi.pages.dev/gizlilik/](https://erkekadaminelkitabi.pages.dev/gizlilik/) · [English](https://erkekadaminelkitabi.pages.dev/privacy/)
- Destek sayfası: [https://erkekadaminelkitabi.pages.dev/destek/](https://erkekadaminelkitabi.pages.dev/destek/)
- Gizlilik, hata bildirimi ve veri silme talepleri aynı adrese iletilir.

## Yayın

- Web: Cloudflare Pages (`erkekadaminelkitabi.pages.dev`), build `npm run build:fast`, çıktı `dist`.
- Android: Play Console `.aab` → `MOBİL UYGULAMALARI/Google Play Store/app-release-bundle.aab`.
- iOS: macOS + Xcode ile `ios/App` arşivi (Windows'ta `.ipa` derlenemez).
