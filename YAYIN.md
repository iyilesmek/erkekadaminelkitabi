# Yayın Rehberi (Cloudflare Pages · Play Store · App Store)

Bu dosya, canlıya çıkışta izlenecek adımları ve **sahada karşılaşılmış** sorunların
çözümlerini içerir. Tüm komutlar bu deponun kökünde çalıştırılır.

---

## 1. Yerel doğrulama (push öncesi)

```bash
npm ci
npm run lint      # ESLint: 0 hata / 0 uyarı
npm run verify    # içerik: id, tablo, kelime, Kiril karakter
npm run build     # 15 sayfa + 404 + _headers + _redirects + manifest + sitemap
npm audit         # 0 zafiyet
```

Beklenen çıktı:

```
✓ içerik envanteri: 707.274 kelime · 15 sayfa
✓ built in ~2 s
✓ 15 eski /pages/ adresi kök adreslere yönlendirildi
✓ 404.html (dizin) yazıldı
```

---

## 2. Cloudflare Pages ayarları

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

`_headers` ve `_redirects` yalnızca Cloudflare'de etkindir; `vite preview`
bunları uygulamaz. Bu yüzden güvenlik başlıkları **canlıda** doğrulanır:

```bash
curl -sI https://erkekadaminelkitabi.pages.dev/ | grep -iE 'content-security|x-frame|referrer|permissions'
```

---

## 3. Yaşanmış sorunlar ve çözümleri

### 3.1 Cloudflare derlemesi 0 saniyede "Build failed" veriyordu

**Belirti:** Push sonrası GitHub kontrolü `Cloudflare Pages → failure`,
başlangıç ve bitiş zaman damgası **aynı saniye**. Log'a erişim yok.

**Kök neden:** `pages-src/arabalar/` klasörü kendi `.git` dizinini taşıdığı için
`git add -A` onu **alt modül (gitlink, mode 160000)** olarak kaydetmişti; ancak
`.gitmodules` dosyası yoktu. Cloudflare checkout aşamasında şu hatayla duruyordu:

```
fatal: No url found for submodule path 'pages-src/arabalar' in .gitmodules
```

**Çözüm (uygulandı):**

```bash
git rm --cached pages-src/arabalar       # yanlış gitlink kaydını sil
# pages-src/arabalar/.git klasörünü depo dışına taşı (PowerShell):
#   Move-Item pages-src\arabalar\.git C:\yedek\arabalar-git
git add pages-src/arabalar               # dosyaları normal olarak ekle
```

**Doğrulama:** `git ls-files -s | grep '^160000'` → **boş** olmalı.

> Kural: İç içe `.git` klasörü olan bir dizini asla doğrudan `git add` etmeyin.
> Önce iç içe depoyu kaldırın veya `.gitmodules` ile gerçek bir alt modül tanımlayın.

### 3.2 CSP gömülü yazı tipini engelliyordu

**Belirti:** Konsolda `Loading the font 'data:font/woff2;base64,…' violates …
"font-src 'self'"`.

**Kök neden:** Vite, 4 KB altındaki font dosyalarını CSS içine base64 `data:`
URI olarak gömüyor; CSP `font-src 'self'` bunları reddediyor.

**Çözüm (uygulandı):** `public/_headers` → `font-src 'self' data:`

### 3.3 Lighthouse "label-content-name-mismatch"

**Belirti:** Görünen metni "Ara Ctrl K" olan düğmenin erişilebilir adı yalnızca
"Sayfalarda ara" idi.

**Çözüm (uygulandı):** `aria-label="Ara (Ctrl K) — sayfalarda ara"` ve modül
sayfalarında `Ara (Ctrl K) — <site> içinde`.

### 3.4 CI doğrulaması

`.github/workflows/ci-check.yml` yalnızca `main` dalına push/PR geldiğinde
`npm ci → lint → verify → audit → build:fast` çalıştırır; **yayına almaz**.
Yayın, push sonrası Cloudflare Pages entegrasyonu ile yürür. Git entegrasyonu
dışında doğrudan yükleme için `.env` içindeki `CLOUDFLARE_API_TOKEN` ve
`CLOUDFLARE_ACCOUNT_ID` ile `npm run deploy:cf` kullanılabilir (bu değerler
depoya girmez).

---

## 4. Yayın sonrası kontrol listesi

```bash
BASE=https://erkekadaminelkitabi.pages.dev
for p in / /futbol/ /arabalar/ /dovus-sporlari/ /tamir-tadilat/ \
         /cinsel-ve-duygusal-hayat/ /savunma-sanayii/ /doga-ve-hayatta-kalma/ \
         /finans-ve-kariyer/ /stil-ve-saat/ /ates-ve-mutfak/ \
         /kondisyon-ve-ilk-yardim/ /mentalite-ve-liderlik/ \
         /uyusturucu-ve-bagimlilik/ /eril-enerji-ve-maskulanite/ \
         /sohbet-ve-iletisim/ /manifest.json /sw.js /sitemap.xml /robots.txt; do
  printf "%-34s %s\n" "$p" "$(curl -s -o /dev/null -w '%{http_code}' $BASE$p)"
done
curl -s -o /dev/null -w '%{http_code} -> %{redirect_url}\n' $BASE/pages/futbol/   # 301 -> /futbol/
```

- [x] 16/16 sayfa `200`
- [x] CSP + `X-Frame-Options: DENY` + `nosniff` + `Referrer-Policy` + `Permissions-Policy`
- [x] `/pages/futbol/` → `301 /futbol/`
- [x] `manifest.json` 6 ikon, `sw.js` `Service-Worker-Allowed: /`
- [x] `sitemap.xml` 16 URL, `robots.txt` sitemap bildiriyor
- [x] Lighthouse (mobil): Erişilebilirlik **100**, Best Practices **100**, SEO **100**
- [x] 320–375 px: yatay taşma **0 px**

---

## 5. Google Play (TWA / Bubblewrap)

```bash
cd "store-assets/google-play"
npx @bubblewrap/cli doctor
npx @bubblewrap/cli init --manifest ./twa-manifest.json   # android.keystore ÜRETİR — YEDEKLE
keytool -list -v -keystore android.keystore -alias elkitabi | grep SHA256
# SHA-256'yı assetlinks.template.json içine yaz → public/.well-known/assetlinks.json
npx @bubblewrap/cli build                                  # app-release-signed.aab
```

Play Console → içerik derecelendirme (18+) → **Veri güvenliği: Veri toplanmıyor**
→ Internal testing → Production %10.

## 6. Apple App Store (Capacitor)

macOS + Xcode 15+ zorunludur. Kök dizindeki `capacitor.config.json` kullanılır.

```bash
npm i -D @capacitor/cli && npm i @capacitor/core @capacitor/ios
npx cap init "El Kitabı" com.erkekadaminelkitabi.app --web-dir=dist
npx cap add ios
npm run build && npx cap sync ios && npx cap open ios
```

`Info.plist`, `PrivacyInfo.xcprivacy` ve `ExportOptions.plist` dosyaları
`store-assets/apple-app-store/` klasöründen kopyalanır. App Privacy: **Data Not Collected**.

---

## 7. Manuel aksiyonlar (kodla çözülemez)

1. `store-assets/` klasörünü yedekle (git dışında: `.gitignore` içindedir).
2. Video arşivi (9 dosya, ~488 MB) için barındırma adresi seç → `VITE_MEDIA_BASE`.
3. Android keystore üret, SHA-256'yı `assetlinks.json` olarak yayınla.
4. Play Console / App Store Connect hesapları ve mağaza görselleri.
5. (İsteğe bağlı) `npm run deploy:cf` için `CLOUDFLARE_API_TOKEN` + `CLOUDFLARE_ACCOUNT_ID`.
6. (İsteğe bağlı) Özel alan adı: `VITE_SITE_URL`, `sitemap.xml`, `robots.txt`
   ve mağaza manifestlerindeki host birlikte güncellenmeli.
