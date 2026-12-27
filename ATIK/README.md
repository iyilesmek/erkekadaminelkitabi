# ATIK — Arşivlenen Dosyalar

Bu klasördeki dosyalar **kullanılmıyor**. Silinmediler; ileride gerekirse
geri alınabilsin diye burada tutuluyorlar. Vite derlemesi bu klasörü paketlemez;
ESLint tarafından atlanır.

| Yol | Neden arşivlendi |
|---|---|
| `kullanilmayan-bilesenler/LegacyFrame.jsx` | Futbol/Arabalar artık kendi bağımsız siteleri olduğundan iframe sarmalayıcı hiçbir yerden import edilmiyor. |
| `kullanilmayan-bilesenler/StandaloneShell.jsx` | Yerini `components/site/SiteShell.jsx` aldı. |
| `eski-kaynaklar/sync-catalog.mjs` | Tek seferlik görsel kataloğu üretici; katalog depoda sabit. |
| `eski-kaynaklar/fetch-images.mjs` | Tek seferlik görsel indirici; görseller `public/images/` altında sabit. |
| `eski-kaynaklar/flatten-sites.mjs` | Eski `/pages/<slug>/` düzenine geçiş betiği; kök adres düzeninde gereksiz. |
| `eski-kaynaklar/strip-sources.mjs` | Telif temizliği bir kez çalıştırıldı; katalog temiz. |
| `eski-kaynaklar/neutralize-sources.mjs` | Aynı temizliğin eski sürümü. |
| `eski-kaynaklar/anonymize-cinsel.mjs` | Cinsel modül anonimleştirme (bir kez). |
| `eski-manifest/site.webmanifest` | Yerini `public/manifest.json` aldı. |
| `twa-eski/` | Önceki Trusted Web Activity (TWA) denemesi: `twa-manifest.json`, `twa-build/` projesi, TWA referans `AndroidManifest.xml`, `build.gradle`, `gradle.properties`, `assetlinks.template.json`. Uygulama artık **Capacitor ile bağımsız** paketleniyor (`android/` + `ios/`); TWA kullanılmıyor. |

## Geri alma

Bir dosya yeniden gerekiyorsa hedef konumuna taşıyın ve derlemeyi tekrarlayın.
Ölü kod tekrar eklenmesin diye `npm run lint` ve `npm run verify` çalıştırın.
