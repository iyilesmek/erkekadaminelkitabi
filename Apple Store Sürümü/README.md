# Apple App Store - Bağımsız iOS Uygulaması (Capacitor)

Uygulama tüm içeriğiyle (`dist/`) iOS paketinin içine gömülür. `capacitor.config.json`
içinde `server.url` **yoktur**; uygulama internetsiz de çalışır. iOS projesi kök
dizindeki `ios/App/` altındadır (Capacitor 7, `iosScheme: capacitor`).

- Bundle ID: `com.erkekadaminelkitabi`
- Geliştirici / destek e-postası: `nehirdijital.dev@gmail.com`
- Geliştirici: Nehir Dijital — Ankara, Türkiye
- Sürüm: `1.0.5` (CFBundleShortVersionString) · Build `10005` (CFBundleVersion)
  — tek kaynak `package.json` + `npm run version:sync`
- iOS 15+ hedefi; yalnızca portrait (iPhone), iPad tüm yönler
- İzinler: hiçbiri (kamera/konum/mikrofon/ATT istenmez)
- `ITSAppUsesNonExemptEncryption = false`
- Reklam: yalnızca alt banner (AdMob), aile dostu, kişiselleştirilmemiş
  (`tagForChildDirectedTreatment=true`, `tagForUnderAgeOfConsent=true`, `maxAdContentRating=General`),
  ATT istenmez, `NSPrivacyTracking=false`
- Hedef kitle: tüm yaş grupları (genel kitle — PEGI 3 / Everyone / 4+)

> **Windows'ta `.ipa` derlenemez.** Arşivleme ve App Store Connect yüklemesi
> yalnızca **macOS + Xcode 15+** üzerinde yapılır. Windows'ta `npx cap add ios`
> ve `npx cap sync ios` çalışır; ancak `pod install` ve `xcodebuild` macOS ister.

## Klasör içeriği

| Dosya | Açıklama |
|---|---|
| `capacitor.config.json` | Kök yapılandırmanın kopyası (referans) |
| `Info.plist` | `ios/App/App/Info.plist` kopyası (GADApplicationIdentifier dahil) |
| `PrivacyInfo.xcprivacy` | Apple gizlilik manifesti (`ios/App/App/` içinde de var) |
| `ExportOptions.plist` | Xcode arşivini App Store Connect'e yüklemek için |
| `magaza-metni.md` | App Store açıklaması, App Privacy/Kids etiketleri |
| `yukleme-adimlari.md` | Xcode arşivleme, imzalama, TestFlight adımları |
| `releases/` | `.ipa` çıktıları (git dışı) |
| `certificates/` | `.p12` / `.mobileprovision` (git dışı — yedekleyin) |

## Hızlı akış (macOS)

```bash
npm ci
npm run build
npm run version:sync
npx cap sync ios          # pod install dahil
npx cap open ios          # Xcode
```

## AdMob (gerçek yayın öncesi)

1. AdMob panelinde iOS uygulaması oluşturun (`com.erkekadaminelkitabi`).
2. `ios/App/App/Info.plist` içindeki `GADApplicationIdentifier` değerini gerçek
   uygulama kimliğiyle (`ca-app-pub-...~...`) değiştirin (şu an Google test kimliği).
3. `.env`: `VITE_ADMOB_TEST_MODE=0`, `VITE_ADMOB_BANNER_ID_IOS=ca-app-pub-.../...`
4. AdMob > Blocking controls: hassas kategorileri engelleyin (alkol, kumar,
   flört, yetişkin, kişisel bakım/hijyen, din/siyaset, kilo verme, şiddet oyunları).
5. `npm run build` → `npx cap sync ios` → Xcode Archive.
