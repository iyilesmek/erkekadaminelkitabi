# Google Play Store - Bağımsız Android Uygulaması (Capacitor)

Uygulama artık **Trusted Web Activity değildir**. Tüm HTML, CSS, JS, font,
görsel ve içerik (`dist/`) doğrudan APK/AAB içine gömülür (`android/app/src/main/assets/public`).
`capacitor.config.json` içinde `server.url` **yoktur**; uygulama internet olmadan
da tam çalışır.

- Paket adı: `com.erkekadaminelkitabi`
- Geliştirici / destek e-postası: `nehirdijital.dev@gmail.com`
- Geliştirici: Nehir Dijital — Ankara, Türkiye
- Sürüm: `1.0.5` / `versionCode 10005` (tek kaynak: `package.json`)
- minSdk 24 · targetSdk 36 · compileSdk 36
- İzinler: `INTERNET` (reklam, isteğe bağlı YouTube gömleri, sürüm/OTA kontrolü),
  `ACCESS_NETWORK_STATE` (çevrimdışı şerit). `com.google.android.gms.permission.AD_ID`
  **kaldırıldı** (araç `tools:node="remove"`).
- Yedekleme: `allowBackup=false` · `usesCleartextTraffic=false`
- Reklam: yalnızca alt banner (AdMob), aile dostu, kişiselleştirilmemiş (`npa=true`,
  `tagForChildDirectedTreatment=true`, `tagForUnderAgeOfConsent=true`, `maxAdContentRating=G`).
- Hedef kitle: tüm yaş grupları (genel kitle — PEGI 3 / Everyone / 4+)

## Klasör içeriği

| Dosya | Açıklama |
|---|---|
| `releases/app-release-bundle.aab` | İmzalı, Play Console'a yüklenecek çıktı (git dışı) |
| `android.keystore` | Release imza anahtarı (git dışı - YEDEKLEYİN) |
| `keystore.properties` | Gradle'ın okuduğu imza ayarları (git dışı) |
| `IMZALAMA-BILGILERI.txt` | SHA-256, alias, şifre notları (git dışı) |
| `keystore-olustur.bat` | Yeni keystore üretme yardımcısı (mevcut anahtar varsa dokunmayın) |
| `build.gradle` | `android/app/build.gradle` referans kopyası (sürüm senkronu buraya da yazılır) |
| `AndroidManifest.xml` | `android/app/src/main/AndroidManifest.xml` referans kopyası |
| `play-icon-512.png` | Play Console 512×512 ikon |
| `play-feature-1024x500.png` | Play Console öne çıkan görsel |
| `screenshots/*.png` | 1080×1920 telefon ekran görüntüleri (5 adet) |
| `magaza-metni.md` | Mağaza metni, kategori, içerik derecelendirme, veri güvenliği, reklam beyanı |
| `yukleme-adimlari.md` | Derleme, imzalama, kapalı test ve yükleme adımları |
| `kapali-test-paylasim-metinleri.txt` | Google Groups kurulumu + TR/EN paylaşım şablonları + 14 gün takip listesi |

## Derleme (tek komut)

```bat
mobil-build.bat
```

veya:

```bash
npm run build
node scripts/version-sync.mjs
npx cap sync android
cd android
set JAVA_HOME=C:\dev\AndroidBuild\jdk\jdk-21.0.13.1+2
set ANDROID_HOME=C:\dev\PageScanner\android-sdk
gradlew.bat bundleRelease --no-daemon
```

Çıktı: `android/app/build/outputs/bundle/release/app-release.aab` — bu klasöre
kopyası `Android Sürümü/releases/app-release-bundle.aab`.

> **İmza yolu:** `android/app/build.gradle` içindeki `keystorePropertiesFile`
> artık `../Android Sürümü/keystore.properties` dosyasını okur. `Android Sürümü/`
> klasörünü taşırsanız `keystore.properties` içindeki `storeFile` yolunu da güncelleyin.

## Reklam kimliği (gerçek yayın öncesi)

Test modunda Google test uygulama kimliği kullanılır
(`ca-app-pub-3940256099942544~3347511713`). Gerçek reklamlar için:

1. AdMob panelinde Android uygulaması oluşturun (`com.erkekadaminelkitabi`).
2. `android/gradle.properties` dosyasına `admobAppId=ca-app-pub-XXXX~YYYY` ekleyin
   (veya derleme sırasında `ADMOB_APP_ID` ortam değişkeni verin).
3. `.env` içine `VITE_ADMOB_BANNER_ID_ANDROID=ca-app-pub-XXXX/YYYY`,
   `VITE_ADMOB_TEST_MODE=0` yazın.

`VITE_ADMOB_TEST_MODE=1` iken reklamlar Google test reklamıdır; mağaza
incelemesine göndermeden önce **0** yapın.

## Google Play Store ile Google Play Kitaplar farkı

Bu proje bir **uygulama**dır (etkileşimli rehber, hesaplayıcılar, arama,
kontrol listeleri, 15 bağımsız modül). Bu yüzden **Google Play Store** üzerinden
`.aab` olarak yayınlanır.
