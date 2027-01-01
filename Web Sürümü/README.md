# Web Sürümü — Cloudflare Pages

Bu klasör web yayınına ait notları, Cloudflare ayar kopyalarını ve (git dışı)
yerel `dist/` yedeğini tutar. Teknik çekirdek kök dizindedir (`src/`, `public/`,
`vite.config.js`, `package.json`).

## Yayın adresi
- Site: https://erkekadaminelkitabi.pages.dev
- Gizlilik Politikası (kanonik): https://erkekadaminelkitabi.pages.dev/privacy-policy.html
- İngilizce: https://erkekadaminelkitabi.pages.dev/privacy-policy.html#en
- Destek: https://erkekadaminelkitabi.pages.dev/destek/
- Geliştirici: Nehir Dijital — Ankara, Türkiye · `nehirdijital.dev@gmail.com`

## Dosyalar / klasörler

| Yol | Açıklama |
|---|---|
| `dist/` | Yerel derleme yedeği (git dışı — `.gitignore`) |
| `ota/` | `update-<sürüm>.zip` + `manifest.json` (zip git dışı) |
| `cloudflare-ayarlari.md` | Cloudflare Pages ayarları, `_headers` / `_redirects` özeti |

## Otomatik yayın akışı (GitHub → Cloudflare Pages)

1. `main` dalına push → Cloudflare Pages otomatik derler (`npm run build`
   veya `npm ci && npm run build`) ve `dist/` klasörünü yayınlar.
2. `public/_headers` ve `public/_redirects` Vite tarafından `dist/` köküne kopyalanır.
3. `public/privacy-policy.html`, `public/version.json`, `public/sw.js`,
   `public/manifest.json` her derlemede pakete girer.
4. `UYGULAMA_GELISTIRICI.html`, `.env`, `Web Sürümü/dist/`, paketler ve imza
   dosyaları `.gitignore` ile GitHub dışındadır.

## Her güncellemede Web + Mobil

```bat
guncelleme-yayinla.bat
```

Sırasıyla: sürüm artır → `version-sync` (Android + iOS + `public/version.json`)
→ `npm run build` → `npx cap sync` → `npm run ota:package` (zip + SHA-256)
→ `github-push-et.bat` (Cloudflare web yayını + OTA tetikleme).

Mobil OTA için `Web Sürümü/ota/update-<sürüm>.zip` dosyasını `OTA_BASE_URL`
adresine yükleyin (Cloudflare Pages doğrudan yüklemesi `dist/ota/` klasörünü
de yayınlar; `npm run deploy:cf`).
