# Eril Enerji ve Maskülanite

Bağımsız site. Kendi kaynağı, kendi derlemesi, kendi çıktısı vardır.

- Kaynak: `pages-src/eril-enerji-ve-maskulanite/`
- Çıktı:  `public/eril-enerji-ve-maskulanite/`
- Adres:  `/eril-enerji-ve-maskulanite/`
- İçerik: `src/data/content/deep/eril/`

## Derleme

Depo kökünden:

```bash
npm run build:modules
```

Yalnızca bu site:

```bash
cd pages-src/eril-enerji-ve-maskulanite
npx vite build
```

## Notlar

- İçerik değişince burası otomatik güncellenir (`npm run build`).
- Bu klasörü elle düzenlemek yerine `src/data/content/deep/eril/` altını düzenle.
