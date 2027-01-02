# Erkek Adamın El Kitabı

15 bağımsız modülden oluşan, çevrimdışı çalışabilen, interaktif ve ansiklopedik
Türkçe dijital platform. **Tek kaynak** (`src/` + `pages-src/`) → hem web PWA
(Cloudflare Pages) hem de bağımsız Android (`.aab`) ve iOS (`.ipa`) uygulaması
(Capacitor 7) olarak paketlenir.

- Sürüm: `1.0.6` / `versionCode 10006` (tek kaynak: `package.json`)
- Gelir modeli: Ücretsiz + Reklamlı + IAP — **Reklamları Kaldır** (tek seferlik, KDV dahil **499,00 TL**, `com.erkekadaminelkitabi.removeads`)
- Dil: **JavaScript (JSX)** · Paketleyici: **Vite 7** → `dist/`
- React 19 · React Router 7 (yalnızca Arabalar) · lucide-react · `@fontsource-variable` (yerel fontlar)
- Capacitor 7 + `@capacitor-community/admob` + `@capgo/capacitor-updater` + `capacitor-plugin-cdv-purchase` (Play Billing 8 / StoreKit 2)
- Geliştirici: **Nehir Dijital** — Ankara, Türkiye · `nehirdijital.dev@gmail.com`
- Reklam: banner + geçiş (her 3 sayfada 1, günde max 3) + ödüllü (istek üzerine, günde max 5, 24 saat reklamsız) + yerel kart; aile dostu, kişiselleştirilmemiş (NPA), G; 11 yasak kategori engelli
- Hedef kitle: tüm yaş grupları (genel kitle — PEGI 3 / Everyone / 4+)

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
npm run serve      # dist/ -> http://localhost:4173
npm run check      # lint + verify + build
```

Windows'ta `baslat.bat` aynı işi yapar (`.env` kontrolü, `npm ci`, tarayıcı).

## Güncelleme yayınlama (Web + Mobil aynı anda)

```bat
guncelleme-yayinla.bat
```

Sıra: `npm run version:bump` → `node scripts/version-sync.mjs` → `npm run build`
→ `npx cap sync` → `npm run ota:package` → `github-push-et.bat`
(Cloudflare Pages web yayını + OTA paketi).

- Android AAB: `cd android && gradlew.bat bundleRelease` (JAVA_HOME = JDK 21)
  → `Android Sürümü/releases/app-release-bundle.aab`
- iOS: yalnızca macOS + Xcode → `Apple Store Sürümü/releases/*.ipa`
- OTA: `Web Sürümü/ota/update-<sürüm>.zip` + SHA-256; zip `OTA_BASE_URL` adresine
  yüklenir. Uygulama açılışta `version.json` okur, internet varsa indirir ve
  sonraki açılışta uygular; çevrimdışıyken gömülü paket çalışır.
- `UYGULAMA_GELISTIRICI.html` ana klasörde tutulur, **GitHub'a asla push edilmez**
  (`github-push-et.bat` takipten çıkarır).

## Mimari

```text
index.html                  dizin sayfası (kök, Vite girişi)
src/                        ortak React kabuğu, içerik, stiller, yardımcılar
  entry-index.jsx           dizin girişi (ErrorBoundary + initNative)
  standalone.jsx            modül girişi (mountModule)
  lib/mobile.js             Capacitor: StatusBar, SplashScreen, App (geri tuşu), Network, Keyboard
  lib/ads.js                AdMob / AdSense katmanı (aile dostu, NPA; banner + geçiş + ödüllü + yerel)
  lib/iap.js                IAP: Reklamları Kaldır (Play Billing / StoreKit 2, 499,00 TL)
  lib/update.js             version.json kontrolü + Capgo OTA (self-hosted manifest)
  lib/errorReport.js        Hata Bildir rapor üretimi + panoya kopyalama
  lib/storage.js            localStorage + @capacitor/preferences aynası
  lib/register-sw.js        SW kaydı (yalnızca web; native'de kapalı)
  components/SettingsModal.jsx  Ayarlar: Hata Bildir / Reklamı Kaldır (IAP) / Görünüm / Hakkında
  components/NativeAdCard.jsx  Yerel (native) reklam kartı / “Sponsorlu” kart
  data/content/deep/*       13 modülün içerik parçaları
pages-src/<slug>/           her modülün bağımsız Vite projesi (scaffold üretir)
public/                     statik kök varlıklar (manifest, sw, version.json, privacy-policy.html, _headers, _redirects, görseller)
scripts/                    build, verify, version-sync, bump-version, ota-package, deploy
android/  ios/              Capacitor native projeleri (git'te; build çıktıları hariç)
Web Sürümü/                 web yayın notları, Cloudflare ayarları, dist/ (git dışı), ota/
Android Sürümü/             Play metinleri, görseller, keystore, releases/ (git dışı)
Apple Store Sürümü/         App Store metinleri, Info.plist, PrivacyInfo.xcprivacy, certificates/ (git dışı)
ATIK/                       kullanılmayan eski dosyalar (arşiv)
```

## Güvenlik ve gizlilik

- Geliştirici olarak kişisel veri toplanmaz; çerez/analitik yok;
  `localStorage`/Preferences yalnızca tema, ziyaret, kontrol listesi ve güncelleme
  bildirimi anahtarlarını tutar.
- Reklam: 4 format (banner, geçiş, ödüllü, yerel); `npa=true`, `tagForChildDirectedTreatment=true`,
  `tagForUnderAgeOfConsent=true`, `maxAdContentRating=G`; AD_ID izni kaldırıldı;
  iOS ATT yok, `NSPrivacyTracking=false`.
- CSP + `X-Frame-Options: DENY` + `nosniff` + `Referrer-Policy` + `Permissions-Policy`
  (`public/_headers`).
- Harici CDN yoktur (fontlar ve ikonlar paket içinde).
- Gizlilik Politikası: https://erkekadaminelkitabi.pages.dev/privacy-policy.html
- Destek: https://erkekadaminelkitabi.pages.dev/destek/
- Geliştirici raporu (git dışı): `UYGULAMA_GELISTIRICI.html`

## İletişim

- Geliştirici / destek e-postası: [nehirdijital.dev@gmail.com](mailto:nehirdijital.dev@gmail.com)
- Gizlilik Politikası: https://erkekadaminelkitabi.pages.dev/privacy-policy.html
- Destek sayfası: https://erkekadaminelkitabi.pages.dev/destek/
- Gizlilik, hata bildirimi ve veri silme talepleri aynı adrese iletilir.

## Yayın

- Web: Cloudflare Pages (`erkekadaminelkitabi.pages.dev`), build `npm run build`, çıktı `dist`.
- Android: Play Console `.aab` → `Android Sürümü/releases/app-release-bundle.aab`.
- iOS: macOS + Xcode ile `ios/App` arşivi (Windows'ta `.ipa` derlenemez).
- Play Console: https://play.google.com/console/u/0/developers/6147440481501817050/home
