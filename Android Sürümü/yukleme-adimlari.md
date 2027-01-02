# Google Play Store'a Yükleme Adımları

## 0) Sürüm senkronu (her release'te)

Tek kaynak `package.json` → `version`. `versionCode` otomatik olarak
`major*10000 + minor*100 + patch` (ör. `1.0.5 → 10005`) hesaplanır.

```bash
npm run version:bump     # patch artır (1.0.5 -> 1.0.6)
npm run version:sync     # package.json -> android/ + ios/ + public/version.json + platform referansları
npm run version:check    # CI kontrolü
```

## 1) Ortam

- Node 22+, **JDK 21** (`JAVA_HOME` — Capacitor 7 Java 21 ister)
- Android SDK: platform `android-36`, build-tools `36.0.0` (`ANDROID_HOME`)
- `capacitor.config.json` içinde `server.url` **olmamalıdır** (`version-sync --check` doğrular)
- İmza: `Android Sürümü/keystore.properties` (git dışı). `storeFile` yolu
  `Android Sürümü/android.keystore` gösterir.

## 2) Derleme (Windows)

```bat
mobil-build.bat
```

Bu betik: sürüm senkronu → web derlemesi → `server.url` kontrolü → `npx cap sync`
→ `Web Sürümü/dist` ve `Android Sürümü/releases` kopyası. Ardından AAB:

```bat
cd android
set JAVA_HOME=C:\dev\AndroidBuild\jdk\jdk-21.0.13.1+2
set ANDROID_HOME=C:\dev\PageScanner\android-sdk
gradlew.bat bundleRelease --no-daemon
```

Çıktı: `android/app/build/outputs/bundle/release/app-release.aab`
Kopyası: `Android Sürümü/releases/app-release-bundle.aab`

## 3) İmza doğrulama

```bat
set JAVA_HOME=C:\dev\AndroidBuild\jdk\jdk-21.0.13.1+2
"%JAVA_HOME%\bin\jarsigner.exe" -verify "Android Sürümü\releases\app-release-bundle.aab"
```

Beklenen SHA-256: `71:61:F0:8A:4D:56:D3:0B:44:56:20:B9:A3:D9:AF:03:D2:1C:F5:26:B9:8E:18:47:AF:72:ED:59:5D:DF:CD:89`
(anahtar `Android Sürümü/IMZALAMA-BILGILERI.txt` içinde; git dışı — yedekleyin.)

## 4) Reklam kimlikleri ve IAP ürünü (mağaza öncesi zorunlu)

1. AdMob: `https://admob.google.com` → Uygulamalar → Android uygulaması ekle
   (`com.erkekadaminelkitabi`). Uygulama kimliği `ca-app-pub-...~...` ve
   banner birim kimliği `ca-app-pub-.../...` alın.
2. `android/gradle.properties` içine `admobAppId=ca-app-pub-...~...` ekleyin
   (veya `ADMOB_APP_ID` ortam değişkeni).
3. `.env`:
   ```
   VITE_ADMOB_TEST_MODE=0
   VITE_ADMOB_BANNER_ID_ANDROID=ca-app-pub-.../...
   VITE_ADMOB_INTERSTITIAL_ID_ANDROID=ca-app-pub-.../...
   VITE_ADMOB_REWARDED_ID_ANDROID=ca-app-pub-.../...
   VITE_IAP_REMOVE_ADS_ID=com.erkekadaminelkitabi.removeads
   ```
   Sıklık: `VITE_ADS_INTERSTITIAL_EVERY=3`, `VITE_ADS_INTERSTITIAL_MAX_PER_DAY=3`, `VITE_ADS_REWARDED_MAX_PER_DAY=5`, `VITE_ADS_REWARDED_FREE_HOURS=24` (varsayılanlar).

   **IAP ürünü:** Play Console > Monetize > Products > In-app products > Create product: Product ID `com.erkekadaminelkitabi.removeads`, ad `Reklamları Kaldır`, açıklama, fiyat **499,00 TL** (KDV dahil), durum Active. Ürün Active olmadan satın alma ekranı “Ürün mağazada henüz yayında değil” mesajı verir.

   **Google Play Billing izni:** `com.android.vending.BILLING` eklenti manifestinden otomatik gelir (`capacitor-plugin-cdv-purchase`).
4. AdMob > Privacy & messaging: kişiselleştirilmemiş + çocuk dostu ayarlarını
   doğrulayın. AdMob > Blocking controls > Ad categories: **alkol, sigara/tütün,
   kumar/bahis, sohbet/flört, yetişkin/cinsel, kişisel bakım/hijyen, faizli
   finans/kredi, İslam dininin haram kıldığı ürün/hizmet/içerikler, taraflı
   din/siyaset, kilo verme, şiddet içerikli oyunlar** kategorilerini engelleyin (kontrol listesi
   `UYGULAMA_GELISTIRICI.html` > Gizlilik Politikası & Reklam sekmesinde).
5. `npm run build` → `npx cap sync android` → AAB yeniden derleyin.

## 5) Play Console (https://play.google.com/console/u/0/developers/6147440481501817050/home)

1. **Store settings > Store listing contact details:** `nehirdijital.dev@gmail.com`
   (Geliştirici adı: Nehir Dijital; adres: Ankara, Türkiye).
2. **App content:**
   - Privacy policy: `https://erkekadaminelkitabi.pages.dev/privacy-policy.html`
   - Ads: **Evet, uygulamam reklam içeriyor** (banner + geçiş + ödüllü + yerel; aile dostu, NPA)
   - In-app purchases: **Evet** — tek seferlik “Reklamları Kaldır” (499,00 TL KDV dahil)
   - Content rating: anketi doldurun → hedef **tüm yaşlar / PEGI 3 / Everyone / 4+**
   - Target audience: **Tüm yaş grupları (genel kitle)**
   - Data safety: geliştirici verisi yok; üçüncü taraf AdMob için **Cihaz veya
     diğer kimlikler** + **reklam etkileşimleri** (reklamcılık, takip yok,
     ilişkilendirilmez) beyan edin.
   - Reklam Kimliği beyanı: **Hayır** (AD_ID izni kaldırıldı)
   - Government apps / Financial features / Health: **Hayır**
   - Login credentials: kısıtlı bölüm yok
3. **Store presence:** `magaza-metni.md`; ikon `play-icon-512.png`; öne çıkan
   görsel `play-feature-1024x500.png`; telefon ekran görüntüleri `screenshots/`.
4. **Release > Internal testing** → `releases/app-release-bundle.aab` yükle.
5. **Closed testing (zorunlu):** 12 test kullanıcısı + 14 gün. Ayrıntılı adımlar
   ve paylaşım şablonları: `kapali-test-paylasim-metinleri.txt`.
6. Üretim erişimi onaylandıktan sonra **Production > Create new release** →
   AAB yükle → incelemeye gönder.

## 6) Canlı güncelleme (OTA) akışı

Mobil paket gömülü içerikle çevrimdışı çalışır; internet varsa
`version.json` okunur:

- `guncelleme-yayinla.bat` sürümü artırır, `public/version.json` + dist'i derler,
  `npx cap sync` yapar, `npm run ota:package` ile
  `Web Sürümü/ota/update-<sürüm>.zip` + SHA-256 üretir, GitHub'a push eder.
- Zip `OTA_BASE_URL` (varsayılan `https://erkekadaminelkitabi.pages.dev/ota`)
  adresine yüklenmelidir. Cloudflare Pages doğrudan yüklemesi (`npm run deploy:cf`)
  `dist/ota/` klasörünü de yayınlar.
- Uygulama açılışta manifesti okur; yeni sürüm varsa
  `@capgo/capacitor-updater` paketi arka planda indirir, SHA-256 doğrular ve
  **sonraki açılışta** etkinleştirir. İnternet yoksa mevcut paket çalışır.
- Native değişiklik (yeni eklenti/izin) yalnızca yeni `.aab` ile mağazaya
  yüklenir.

## 7) Sık hatalar

| Belirti | Neden | Çözüm |
|---|---|---|
| `invalid source release: 21` | Java 17 kullanılıyor | `JAVA_HOME` = JDK 21 |
| `Adlı dosya bulunamadı (gradlew)` | Android projesi yok | `npx cap add android` + `npx cap sync android` |
| Uygulama boş beyaz ekran | `dist` kopyalanmamış | `npm run mobile:android` |
| Play: "Version code already used" | versionCode artmamış | `npm run version:bump` + `version:sync` |
| Play: "minSdk 23" reddi | variables.gradle | minSdk 24 |
| Play: "targetSdk 35" reddi | variables.gradle | targetSdk 36 |
| AAB > 50 MB | `public/` içinde büyük kopya | `public/arabalar/images` kopyasını kaldırın |
| AdMob reklam gelmiyor | Test modu / kimlik yok | `.env` ve `gradle.properties` kimliklerini girin |
