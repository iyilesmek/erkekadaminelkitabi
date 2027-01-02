# Cloudflare Pages Ayarları

## Proje
- Proje adı: `erkekadaminelkitabi`
- Üretim dalı: `main`
- Derleme komutu: `npm run build` (veya `npm ci && npm run build`)
- Çıktı klasörü: `dist`
- Node sürümü: 22 (`.nvmrc` gerekmez; ortam değişkeni `NODE_VERSION=22` önerilir)
- Ortam değişkenleri: `.env.example` içindeki `VITE_*` değerleri Cloudflare
  Pages > Settings > Environment variables bölümüne girilir. `.env` **yüklenmez**.

## Güvenlik başlıkları (`public/_headers`)
- `Content-Security-Policy`: `default-src 'self'`; script/img/connect/frame
  kaynakları yalnızca kendi origin + AdSense/YouTube gömleri için izinli.
- `X-Content-Type-Options: nosniff`
- `X-Frame-Options: DENY`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Permissions-Policy`: konum, mikrofon, kamera, ödeme, USB kapalı
- `Cross-Origin-Opener-Policy` / `Cross-Origin-Resource-Policy: same-origin`
- `/version.json` ve `/privacy-policy.html` önbelleklenmez (`no-store` / `must-revalidate`)

## Yönlendirmeler (`public/_redirects`)
- `/gizlilik` ve `/gizlilik/*` → `/privacy-policy.html` (301)
- `/privacy` ve `/privacy/*` → `/privacy-policy.html` (301)
- `/pages/<slug>/*` → `/<slug>/:splat` (301, eski adresler)
- SPA kabuğu: `/* /index.html 200`

Not: `/privacy-policy.html` statik dosyası SPA kuralından önce sunulur.

## Gizlilik Politikası URL'si
- Kanonik: `https://erkekadaminelkitabi.pages.dev/privacy-policy.html`
- Play Console: App content > Privacy policy
- App Store Connect: App Privacy > Privacy Policy URL
- Eski `/gizlilik/` ve `/privacy/` adresleri yeni sayfaya yönlendirilir.

## Service Worker (`public/sw.js`)
- Yalnızca web'de kaydedilir (Capacitor native'de devre dışı).
- Cache adı: `ea-v3`; `/version.json`, `/.well-known/` ve `/api/` önbelleklenmez.
- Sayfa gezinmeleri: önce ağ, olmazsa önbellek, o da yoksa kabuk.
- Hash'li varlıklar: önce önbellek.

## OTA / Güncelleme
- `public/version.json`: sürüm (1.0.6 / 10006), versionCode, webUrl, privacyUrl, ota (url + sha256).
- Reklam (web): yalnızca `VITE_ADSENSE_CLIENT` + `VITE_ADSENSE_SLOT` (+ `_NATIVE_SLOT`) tanımlıysa alt banner ve in-article yerel kart; IAP web'de yoktur.
- Web: yeni sürüm algılanınca alt şerit "Yeni sürüm yayında — Yenile" gösterilir.
- Mobil: `@capgo/capacitor-updater` (autoUpdate=false, statsUrl="") —
  `version.json` içindeki `ota` alanı doluysa zip indirilir, SHA-256 doğrulanır
  ve sonraki açılışta etkinleşir.
