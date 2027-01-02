# Yayın Rehberi - Web (Cloudflare Pages) + Bağımsız Mobil (Android / iOS)

## 0. Özet

- Tek kaynak: `src/` + `pages-src/` → `npm run build` → `dist/`
- Web: GitHub `main` → Cloudflare Pages otomatik dağıtım (`erkekadaminelkitabi.pages.dev`)
- Mobil: Capacitor 7, tüm içerik pakete gömülü; `server.url` **yoktur**; çevrimdışı çalışır
- OTA: `version.json` + `Web Sürümü/ota/update-<sürüm>.zip` (SHA-256) → `@capgo/capacitor-updater`
- Geliştirici: **Nehir Dijital** — Ankara, Türkiye · **nehirdijital.dev@gmail.com**
- Gizlilik Politikası (kanonik): https://erkekadaminelkitabi.pages.dev/privacy-policy.html
- Gelir modeli: Ücretsiz + Reklamlı + IAP — **Reklamları Kaldır** (tek seferlik, KDV dahil **499,00 TL**, `com.erkekadaminelkitabi.removeads`)
- Reklam: banner + geçiş (her 3 sayfada 1, günde max 3) + ödüllü (istek üzerine, günde max 5, 24 saat reklamsız) + yerel kart; aile dostu, kişiselleştirilmemiş (NPA), G; yasaklı kategoriler engelli
- Hedef kitle: tüm yaş grupları (genel kitle — PEGI 3 / Everyone / 4+)

## 1. Gereksinimler

| Araç | Sürüm |
|---|---|
| Node | 22+ |
| npm | 10+ |
| JDK (Android) | 21 (`JAVA_HOME`) |
| Android SDK | platform 36, build-tools 36.0.0 (`ANDROID_HOME`) |
| iOS | macOS 14+ + Xcode 15+ + CocoaPods |

## 2. Dosya mimarisi ve push kuralları

| Yol | Git durumu | Açıklama |
|---|---|---|
| `src/`, `public/`, `pages-src/`, `scripts/` | takip edilir | kaynak kod |
| `android/`, `ios/` | takip edilir | Capacitor native projeleri (build/assets/public hariç) |
| `Web Sürümü/` | notlar takip; `dist/`, `ota/*.zip` hariç | web notları + Cloudflare ayarları |
| `Android Sürümü/` | metin/görsel takip; `releases/`, `*.keystore`, `keystore.properties` hariç | Play Store varlıkları + imza |
| `Apple Store Sürümü/` | metin/plist takip; `releases/`, `certificates/` hariç | App Store varlıkları |
| `.env`, `UYGULAMA_GELISTIRICI.html`, `KAYNAK_DOSYALARI/`, `ATIK/` | **git dışı** | yerel kalır |

`github-push-et.bat` her çalışmada `UYGULAMA_GELISTIRICI.html` dosyasını takipten
çıkarır (`git rm --cached`) ve `.env` takibini engeller.

## 3. Sürüm senkronizasyonu

Tek kaynak: `package.json` → `version`.

```bash
npm run version:bump     # patch (1.0.6 -> 1.0.7)
npm run version:sync     # Android + iOS + public/version.json + platform referansları
npm run version:check    # CI kontrolü (fark varsa hata)
```

| Alan | Değer |
|---|---|
| package.json `version` | `1.0.6` |
| Android `versionName` / `versionCode` | `1.0.6` / `10006` (major*10000+minor*100+patch) |
| iOS `CFBundleShortVersionString` / `CFBundleVersion` | `1.0.6` / `10006` |
| `public/version.json` | `version`, `versionCode`, `releasedAt`, `ota` |
| `capacitor.config.json` | appId `com.erkekadaminelkitabi`, webDir `dist`, `server.url` yok |

## 4. Web (Cloudflare Pages)

- Build: `npm run build` · Output: `dist` · Node: 22
- `public/_headers`: CSP, nosniff, X-Frame-Options DENY, Referrer-Policy,
  Permissions-Policy, COOP/CORP; `/version.json` no-store.
- `public/_redirects`: `/gizlilik`, `/privacy` → `/privacy-policy.html`;
  `/pages/<slug>/*` → `/<slug>/:splat`; SPA `/* /index.html 200`.
- PWA: `public/manifest.json`, `public/sw.js` (`ea-v3`, web-only, `/version.json`
  önbelleklenmez), `public/version.json`.
- Gizlilik: `public/privacy-policy.html` (TR + EN). Play Console ve App Store
  Connect'e bu URL girilir.

## 5. Android (Google Play)

1. `mobil-build.bat` (veya `npm run build && npx cap sync android`)
2. `cd android && gradlew.bat bundleRelease --no-daemon`
3. Çıktı: `android/app/build/outputs/bundle/release/app-release.aab`
   → kopya: `Android Sürümü/releases/app-release-bundle.aab`
4. İmza: `Android Sürümü/keystore.properties` → `Android Sürümü/android.keystore`
5. Play Console (https://play.google.com/console/u/0/developers/6147440481501817050/home):
   - Store settings iletişim: `nehirdijital.dev@gmail.com`
   - App content: Privacy policy `https://erkekadaminelkitabi.pages.dev/privacy-policy.html`;
     Ads **Evet**; Content rating **tüm yaşlar / PEGI 3 / Everyone / 4+**;
     Target audience **tüm yaşlar**; Data safety: AdMob için Cihaz veya diğer
     kimlikler + reklam etkileşimleri (reklamcılık, takip yok); Reklam Kimliği **Hayır**
   - Mağaza girişi: `Android Sürümü/magaza-metni.md`, `play-icon-512.png`,
     `play-feature-1024x500.png`, `screenshots/`
   - Kapalı test: 12 test kullanıcısı + 14 gün → ayrıntılar
     `Android Sürümü/kapali-test-paylasim-metinleri.txt`
   - Üretim: Production > yeni sürüm > AAB yükle > incelemeye gönder

## 6. iOS (App Store)

- Windows'ta `.ipa` derlenemez; macOS + Xcode 15+ gerekir.
- `npm run build` → `npx cap sync ios` → Xcode Archive → App Store Connect.
- `Apple Store Sürümü/Info.plist` (AdMob GADApplicationIdentifier + SKAdNetwork),
  `PrivacyInfo.xcprivacy` (Cihaz Kimliği + Reklam Verileri, takip yok),
  `ExportOptions.plist`, `magaza-metni.md`, `yukleme-adimlari.md`.
- App Privacy: AdMob için Cihaz Kimliği + Reklam Verileri (ilişkilendirilmez,
  takip yok); Privacy Policy URL `https://erkekadaminelkitabi.pages.dev/privacy-policy.html`;
  Age Rating tüm yaşlar / 4+; ATT istenmez.

## 7. Reklam (aile dostu, kişiselleştirilmemiş) ve IAP

- Reklam formatları (dördü de açık): **alt banner** her ekranda; **geçiş** her 3 sayfa görüntülemede 1, günde en fazla 3; **ödüllü** istek üzerine, günde en fazla 5, ödül 24 saat reklamsız; **yerel kart** içerik içinde “Sponsorlu” etiketli (web AdSense in-article / mobil birinci taraf “Reklamları Kaldır” kartı).
- IAP: **Reklamları Kaldır** — tek seferlik (non-consumable), ürün ID `com.erkekadaminelkitabi.removeads`, KDV dahil **499,00 TL**. Google Play Billing 8 / Apple StoreKit 2 (`capacitor-plugin-cdv-purchase@13.20.1`). Satın alma sonrası tüm reklamlar kapanır; Ayarlar > Reklamı Kaldır > “Satın Alımları Geri Yükle” ile geri getirilir. Web'de IAP yoktur.
- Play Console: Ads **Evet**, In-app purchases **Evet**; ürün Monetize > Products > In-app products altında Active yapılır. App Store Connect: In-App Purchases > Non-Consumable eklenir.
- Gerçek reklam kimlikleri: `.env` (`VITE_ADMOB_TEST_MODE=0`, banner + interstitial + rewarded ID'leri, `VITE_ADSENSE_CLIENT/SLOT/NATIVE_SLOT`), `android/gradle.properties` (`admobAppId`), `ios/App/App/Info.plist` (`GADApplicationIdentifier`).
- Ayarlar: `npa=true`, `tagForChildDirectedTreatment=true`,
  `tagForUnderAgeOfConsent=true`, `maxAdContentRating=General (G)`.
- `AD_ID` izni kaldırıldı; iOS ATT yok, `NSPrivacyTracking=false`.
- AdMob/AdSense panelinde engellenecek yasak kategoriler: alkol, sigara/tütün, kumar/bahis, sohbet/flört, yetişkin/cinsel, kişisel bakım/hijyen (kadın pedi vb.), faizli finans/kredi, İslam dininin haram kıldığı tüm ürün/hizmet/içerikler, taraflı din/siyaset, kilo verme, şiddet içerikli oyunlar. Kontrol listesi
  `UYGULAMA_GELISTIRICI.html` > Gizlilik Politikası & Reklam sekmesinde.
- Gerçek reklam kimlikleri: `.env` (`VITE_ADMOB_BANNER_ID_ANDROID/IOS`,
  `VITE_ADSENSE_CLIENT/SLOT`, `VITE_ADMOB_TEST_MODE=0`) ve
  `android/gradle.properties` (`admobAppId`) / `ios/App/App/Info.plist`
  (`GADApplicationIdentifier`).

## 8. Canlı güncelleme (OTA)

```bat
guncelleme-yayinla.bat
```

1. Sürüm artır + senkron + build + `npx cap sync` (OTA zip pakete girmez)
2. `npm run ota:package` → `Web Sürümü/ota/update-<sürüm>.zip` + `manifest.json`
   + SHA-256; `public/version.json` ve `dist/version.json` güncellenir
3. Zip'i `OTA_BASE_URL` adresine yükleyin (doğrudan Cloudflare yüklemesi
   `dist/ota/` klasörünü de yayınlar: `npm run deploy:cf`)
4. `github-push-et.bat` → Cloudflare web yayını
5. Uygulama açılışta `version.json` okur; yeni sürüm varsa
   `@capgo/capacitor-updater.download()` → SHA-256 doğrulama → `next()` →
   sonraki açılışta etkinleşir. Çevrimdışıysa gömülü paket çalışır.
   Telemetri kapalıdır (`statsUrl: ""`).

## 9. Koşullu denetim

- Firebase, Auth/Login, Admin rolü veya `.db` dosyası projede kullanılmadığı
  için ilgili adımlar atlandı; `firebase-rules.rules` oluşturulmadı.
