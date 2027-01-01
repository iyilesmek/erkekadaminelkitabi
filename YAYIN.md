# Yayın Rehberi — Web (Cloudflare Pages) + Bağımsız Mobil (Android / iOS)

Tek kaynak: `src/` → `npm run build` → `dist/`.
Bu `dist/` hem Cloudflare Pages'e hem de Capacitor aracılığıyla
`android/app/src/main/assets/public` ve `ios/App/App/public` içine gömülür.
Mobil uygulama canlı siteye **bağlanmaz** (`server.url` yoktur).

---

## 1. Yerel doğrulama (push öncesi)

```bash
npm ci
npm run lint          # ESLint: 0 hata / 0 uyarı
npm run verify        # içerik: id, tablo, kelime, Kiril karakter
npm run build         # 15 sayfa + 404 + _headers + _redirects + manifest + sw + sitemap
npm run version:check # package.json ↔ Android ↔ iOS sürümleri + server.url yok + 15 site dist'te
npm audit             # 0 zafiyet
```

Windows'ta: `baslat.bat` (geliştirme) · `mobil-build.bat` (web + cap sync).

---

## 2. Web — Cloudflare Pages

| Alan | Değer |
|---|---|
| Production branch | `main` |
| Build command | `npm run build:fast` |
| Build output directory | `dist` |
| Node version | `22` (`NODE_VERSION=22`) |

Ortam değişkenleri:

```
VITE_SITE_URL=https://erkekadaminelkitabi.pages.dev
VITE_MEDIA_BASE=                 # video barındırma adresi (boşsa oynatıcı zarifçe düşer)
VITE_ENABLE_PWA_INSTALL=1
```

- `_headers` ve `_redirects` yalnızca Cloudflare'de etkindir; `vite preview` uygulamaz.
- CI (`.github/workflows/ci-check.yml`): `npm ci → lint → verify → audit → build → version:check → npx cap sync android → çıktı kontrolü`. Yayına almaz.
- Push → Cloudflare otomatik derler (~2 dk).
- Service worker adı `ea-v2`; `sw.js` yalnızca web'de kaydedilir.

### Yaşanmış sorunlar

- **Cloudflare "Build failed" 0 saniyede:** `pages-src/arabalar` iç içe `.git` taşıdığı için gitlink
  olarak kaydedilmişti; `git ls-files -s | grep '^160000'` boş olmalı.
- **CSP `data:` font:** `font-src 'self' data:` gerekli (Vite küçük fontları base64 gömer).
- **CSP `script-src 'self'`:** inline script yok; tema ön yükleme `public/theme-boot.js` ayrı dosyadır.

---

## 3. Sürüm senkronizasyonu (Web + Android + iOS aynı anda)

Tek kaynak: `package.json` → `version`.

```bash
# örnek: 1.0.0 → 1.0.1
npm version patch --no-git-tag-version   # package.json + lock
npm run version:sync                     # Android + iOS + store referansları
```

| Alan | Değer (1.0.0 için) | Nereden |
|---|---|---|
| package.json `version` | `1.0.0` | kaynak |
| Android `versionName` | `1.0.0` | `scripts/version-sync.mjs` |
| Android `versionCode` | `10000` (major*10000+minor*100+patch) | aynı |
| iOS `CFBundleShortVersionString` / `MARKETING_VERSION` | `1.0.0` | aynı (`ios/App/App/Info.plist` + `project.pbxproj`) |
| iOS `CFBundleVersion` / `CURRENT_PROJECT_VERSION` | `10000` | aynı |

`VERSION_CODE` ortam değişkeni verilerek versionCode elle de belirlenebilir.

**Dağıtım gecikmesi notu:** Web push'tan ~2 dakika sonra güncellenir. Android
uygulaması Play Store incelemesi (genelde 1–7 gün) ve kullanıcının "Güncelle"
tıklamasına; iOS uygulaması App Store incelemesi (1–3 gün, bazen daha uzun),
TestFlight ve App Store otomatik güncelleme kapalıysa kullanıcıya bağlıdır.
Bu nedenle web sürümü mobil sürümden önde olabilir; içerik şeması aynı kaldığı
sürece sorun oluşmaz. Acil içerik düzeltmesi gerekiyorsa web'e hemen çıkar,
mobil binary'yi bir sonraki sürümde güncelle.

---

## 4. Android — Capacitor (bağımsız `.aab`)

```bat
mobil-build.bat
cd android
set JAVA_HOME=C:\dev\AndroidBuild\jdk\jdk-21.0.13.1+2
set ANDROID_HOME=C:\dev\PageScanner\android-sdk
gradlew.bat bundleRelease --no-daemon
```

Çıktı: `android/app/build/outputs/bundle/release/app-release.aab`
Kopyası: `MOBİL UYGULAMALARI/Google Play Store/app-release-bundle.aab`

- İmza: `MOBİL UYGULAMALARI/Google Play Store/keystore.properties` → `android/app/build.gradle`
  `signingConfigs.release` (keystore: `MOBİL UYGULAMALARI/Google Play Store/android.keystore`,
  alias `elkitabi`, SHA-256 `71:61:F0:...:CD:89`).
- Paket: `com.erkekadaminelkitabi`, minSdk 23, targetSdk 35, Hermes yok (WebView).
- İçerik: `android/app/src/main/assets/public/` (tüm `dist/` gömülü) — uçak modunda çalışır.
- Native eklentiler: `@capacitor/status-bar`, `@capacitor/splash-screen`,
  `@capacitor/app` (geri tuşu), `@capacitor/keyboard`, `@capacitor/network`
  (çevrimdışı şerit), `@capacitor/preferences` (`ea:*` tercih aynası).
- İmza doğrulama:
  `"%JAVA_HOME%\bin\jarsigner.exe" -verify "MOBİL UYGULAMALARI\Google Play Store\app-release-bundle.aab"`
- Play Console: Data safety **No data collected**, Ads **No ads**, içerik
  derecelendirmesi 18+ → Internal testing → Production.

**Google Play Store ile Google Play Kitaplar farkı:** Bu proje etkileşimli bir
**uygulamadır** → Play Store (`.aab`). EPUB/PDF e-kitap dağıtımı ayrı bir kanaldır
(Play Books Partner Center, ISBN önerilir) ve `.aab` paketini etkilemez. Ayrıntı:
`MOBİL UYGULAMALARI/Google Play Store/README.md`.

---

## 5. iOS — Capacitor (macOS + Xcode 15+ zorunlu)

> Windows'ta `.ipa` **derlenemez**; `pod install` ve `xcodebuild` macOS ister.
> Windows'ta yalnızca `npx cap sync ios` ile `dist` kopyası güncellenir.

```bash
npm ci
npm run build
npm run version:sync
npx cap sync ios        # pod install + dist kopyası
npx cap open ios        # Xcode → Signing Team → Product → Archive → Upload
```

- Bundle ID: `com.erkekadaminelkitabi` · Sürüm: 1.0.0 / Build 10000
- `ios/App/App/Info.plist`: portrait (iPhone), `ITSAppUsesNonExemptEncryption=false`,
  ATS sıkı, kamera/konum izni yok.
- `ios/App/App/PrivacyInfo.xcprivacy`: tracking yok, toplanan veri yok,
  UserDefaults + FileTimestamp (CA92.1/C617.1).
- `MOBİL UYGULAMALARI/App Store/ExportOptions.plist` (teamID doldur) ile
  komut satırından export.
- App Store Connect: **App Privacy: Data Not Collected**, 17+, inceleme notunda
  çevrimdışı çalıştığı ve 4.2'ye uygun native deneyim vurgulanır.

---

## 6. Mobil paket özellikleri (red önleme)

| Özellik | Uygulama |
|---|---|
| Çevrimdışı çalışma | Tüm `dist/` pakette; ağ gerekmez |
| Kalıcı yerel tercih | `@capacitor/preferences` + localStorage aynası |
| Durum çubuğu | `StatusBar` koyu zemin / açık ikon (`#0a0a0c`) |
| Splash | `SplashScreen` — ilk boyamadan sonra `hide()` |
| Android geri tuşu | `App.backButton` — modal kapat → geçmiş → kökte çıkış |
| Klavye | `Keyboard.setResizeMode({ mode: 'body' })` |
| Ağ durumu | `Network` — çevrimdışıyken üstte şerit |
| Güvenli alan | `viewport-fit=cover` + `env(safe-area-inset-*)` |
| Güvenlik | `allowBackup=false`, `usesCleartextTraffic=false`, `webContentsDebuggingEnabled=false`, SW kapalı |
| İzinler | Yalnızca `INTERNET`, `ACCESS_NETWORK_STATE` (istek üzerine YouTube) |

---

## 7. Manuel aksiyonlar (kodla çözülemez)

1. `MOBİL UYGULAMALARI/` klasörünü yedekle (`android.keystore`, `keystore.properties`, `IMZALAMA-BILGILERI.txt`).
2. Play Console hesabı (~25 USD tek seferlik), mağaza metni, ekran görüntüleri.
3. Apple Developer Program + macOS/Xcode ile arşivleme.
4. (Opsiyonel) Video barındırma adresi seç → `VITE_MEDIA_BASE`.
5. (Opsiyonel) Özel alan adı: `VITE_SITE_URL`, `sitemap.xml`, `robots.txt` birlikte güncellenmeli.
6. Her yeni sürümde: `package.json` version → `npm run version:sync` → web push + mobil derleme.

## 8. İletişim bilgisi

- Geliştirici / destek e-postası (web, Android, iOS ortak): `nehirdijital.dev@gmail.com`
- Play Console → Store settings → Developer contact email: `nehirdijital.dev@gmail.com`
- App Store Connect → App Information → Support / iletişim: `nehirdijital.dev@gmail.com`
- Uygulama içinde dizin alt bilgisi, modül alt bilgisi ve hata ekranında bu adres görünür.
- Derleme sırasında değiştirmek için: `.env` içinde `VITE_SUPPORT_EMAIL=nehirdijital.dev@gmail.com`

## 9. Gizlilik Politikası ve Destek sayfaları

- Gizlilik Politikası (TR): `https://erkekadaminelkitabi.pages.dev/gizlilik/` → `public/gizlilik/index.html`
- Gizlilik Politikası (EN): `https://erkekadaminelkitabi.pages.dev/privacy/` → `public/privacy/index.html`
- Destek sayfası: `https://erkekadaminelkitabi.pages.dev/destek/` → `public/destek/index.html`
- Bu sayfalar statiktir, script içermez (CSP uyumlu), `dist/` ve mobil pakete gömülür; çevrimdışı da açılır.
- Play Console → Privacy policy: `https://erkekadaminelkitabi.pages.dev/gizlilik/` · App Store Connect → Privacy Policy URL: `https://erkekadaminelkitabi.pages.dev/gizlilik/` · Support URL: `https://erkekadaminelkitabi.pages.dev/destek/`
