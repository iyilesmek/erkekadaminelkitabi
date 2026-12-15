# ATIK — Arşivlenen Dosyalar

Bu klasördeki dosyalar **kullanılmıyor**. Silinmediler; ileride gerekirse
geri alınabilsin diye burada tutuluyorlar. Derleme (Vite) bu klasörü
paketlemez; `.gitignore` dışındadır ama `eslint`/`vite` tarafından atlanır.

| Dosya | Neden arşivlendi |
|---|---|
| `kullanilmayan-bilesenler/LegacyFrame.jsx` | `futbol` ve `arabalar` artık kendi bağımsız siteleri olarak yayınlandığı için iframe sarmalayıcı hiçbir yerden import edilmiyor. |
| `kullanilmayan-bilesenler/StandaloneShell.jsx` | Yerini `components/site/SiteShell.jsx` aldı; hiçbir giriş dosyası bu bileşeni kullanmıyor. |
| `eski-kaynaklar/sync-catalog.mjs` | Tek seferlik görsel kataloğu üretme betiği; katalog (`src/data/imageCatalog.json`) depoda sabit. |
| `eski-kaynaklar/fetch-images.mjs` | Tek seferlik görsel indirme betiği; görseller `public/images/` altında sabit. |
| `eski-kaynaklar/flatten-sites.mjs` | Eski `/pages/<slug>/` düzenine geçiş betiği; yeni kök adres düzeninde gereksiz. |
| `eski-kaynaklar/strip-sources.mjs` | Kaynak/telif temizliği tek seferlik çalıştırıldı; katalog artık temiz hâlde. |
| `eski-kaynaklar/neutralize-sources.mjs` | Aynı temizliğin eski sürümü; `strip-sources.mjs` ile birleşti. |
| `eski-kaynaklar/anonymize-cinsel.mjs` | Cinsel modül kaynaklarının anonimleştirilmesi tek seferlik yapıldı. |
| `eski-manifest/site.webmanifest` | Yerini `public/manifest.json` aldı (scope, id, maskable ikon ve kısayollar eklendi). |

## Geri alma

Bir dosya yeniden gerekiyorsa hedef konumuna taşıyın ve derlemeyi tekrarlayın.
Ölü kod tekrar eklenmesin diye `npm run lint` ve `npm run verify` çalıştırın.
