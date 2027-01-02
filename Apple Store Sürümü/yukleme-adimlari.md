# App Store'a Yükleme Adımları (macOS + Xcode 15+)

> Windows'ta `.ipa` **derlenemez**. Bu adımların tamamı macOS üzerinde yapılır.
> Windows'ta yalnızca `npm run build` + `npx cap sync ios` ile proje güncellenebilir.

## 0) Sürüm senkronu

```bash
npm run version:bump     # 1.0.5 -> 1.0.6
npm run version:sync     # package.json -> ios/App/App/Info.plist + project.pbxproj + version.json
npm run version:check
```

`1.0.5` → `CFBundleShortVersionString 1.0.5`, `CFBundleVersion 10005`
(`project.pbxproj` içinde `MARKETING_VERSION` ve `CURRENT_PROJECT_VERSION` güncellenir).

## 1) Gereksinimler

- macOS 14+, Xcode 15+, CocoaPods (`sudo gem install cocoapods` veya `brew install cocoapods`)
- Apple Developer Program üyeliği
- Node 22+

## 2) Projeyi hazırla

```bash
npm ci
npm run build
npx cap sync ios        # dist -> ios/App/App/public + pod install
open ios/App/App.xcworkspace
```

## 3) Xcode ayarları

1. **Signing & Capabilities** → Team seçin, "Automatically manage signing" açık.
2. **General** → Minimum Deployments: iOS 15.0+.
3. Bundle Identifier: `com.erkekadaminelkitabi`.
   - **In-App Purchase** yeteneği (Capabilities) açık olmalı (StoreKit 2 eklentisi otomatik ekler).
4. Version: `1.0.5`, Build: `10005` (script günceller; Xcode'da kontrol edin).
5. Supported Destinations: iPhone (portrait), iPad (tüm yönler).
6. `ios/App/App/PrivacyInfo.xcprivacy` dosyasının Target Membership'te işaretli
   olduğundan emin olun (AdMob: Cihaz Kimliği + Reklam Verileri, takip yok).
7. `Info.plist`:
   - `GADApplicationIdentifier` → gerçek AdMob iOS uygulama kimliği (test
     kimliği `ca-app-pub-3940256099942544~1458002511` yerine)
   - `SKAdNetworkItems` → `cstr6suwn9.skadnetwork` (AdMob önerisi)
   - `NSUserTrackingUsageDescription` **eklemeyin** (ATT istenmiyor)
   - Kamera/konum/mikrofon anahtarı **yoktur** (eklemeyin).

## 4) Arşivle ve yükle

Xcode → **Product → Archive** → Organizer → Distribute App → **App Store Connect** → Upload.
Komut satırıyla alternatif:

```bash
xcodebuild -workspace ios/App/App.xcworkspace -scheme App -configuration Release \
  -archivePath build/App.xcarchive archive

xcodebuild -exportArchive -archivePath build/App.xcarchive \
  -exportOptionsPlist "Apple Store Sürümü/ExportOptions.plist" \
  -exportPath build/ipa
```

`ExportOptions.plist` içindeki `teamID` alanını kendi Apple Ekip Kimliğinizle doldurun.
`method = app-store-connect`, `destination = upload`.

## 5) App Store Connect

1. **My Apps → + → New App** → Platform iOS → Ad: `Erkek Adamın El Kitabı` →
   Bundle ID `com.erkekadaminelkitabi`.
2. Mağaza metni: `magaza-metni.md`.
   - **Destek e-postası / iletişim:** `nehirdijital.dev@gmail.com`
3. Ekran görüntüleri: 6.7" ve 6.1" iPhone (en az 3'er adet).
4. **App Privacy**: yukarıdaki gizlilik etiketleri (AdMob: Cihaz Kimliği +
   Reklam Verileri, ilişkilendirilmez, takip yok). Geliştirici olarak ayrıca veri
   toplanmaz. Uygulama içi satın alma Apple tarafından işlenir; “Satın Alma”
   veri türünü **toplanıyor** olarak işaretlemeyin (işlem mağazada kalır).
   - **Privacy Policy URL:** `https://erkekadaminelkitabi.pages.dev/privacy-policy.html`
   - **Support URL:** `https://erkekadaminelkitabi.pages.dev/destek/`
   - Destek e-postası: `nehirdijital.dev@gmail.com`
5. **Age Rating**: anketi doldurun; hedef **tüm yaşlar / 4+** (genel kitle).
   - **In-App Purchases:** App Store Connect > Monetization > In-App Purchases > + : Non-Consumable, Product ID `com.erkekadaminelkitabi.removeads`, ad “Reklamları Kaldır”, fiyat **499,00 TL** (KDV dahil), Türkçe açıklama ve ekran görüntüsü.
6. **Export Compliance**: `ITSAppUsesNonExemptEncryption=false` Info.plist'te tanımlı.
7. Build seçin → **Submit for Review**.

## 6) Red riskleri ve önlemler

| Red gerekçesi | Önlem |
|---|---|
| **4.2 Minimum Functionality** | Tüm içerik pakete gömülü, çevrimdışı okuma, tema, arama, hesaplayıcılar, kontrol listeleri, native durum çubuğu/splash/klavye/geri tuşu, çevrimdışı şerit. İnceleme notuna yazın. |
| 1.4.3 Madde kullanımı | Bağımlılık bölümü tedavi/önleme odaklı; teşvik yok. |
| 5.1.1 Gizlilik | `PrivacyInfo.xcprivacy` AdMob veri türleriyle güncel; ATT yok, takip yok. |
| 2.1 Performans | İnceleme notunda internetsiz çalıştığı belirtilir. |
| Reklam (3.2.2) | Yalnızca alt banner, kişiselleştirilmemiş, aile dostu; ATT istemez. |

## 7) Güncelleme akışı

1. `guncelleme-yayinla.bat` (Windows) veya macOS'ta:
   `npm run version:bump` → `npm run version:sync` → `npm run build` → `npx cap sync ios`
2. Xcode → Archive → Upload (Build numarası otomatik artmış olur)
3. App Store Connect → yeni sürüm → incelemeye gönder
4. OTA (`@capgo/capacitor-updater`): web içerik güncellemeleri App Store onayına
   gerek kalmadan `version.json` + `Web Sürümü/ota` zip'i ile sonraki açılışta uygulanır.
