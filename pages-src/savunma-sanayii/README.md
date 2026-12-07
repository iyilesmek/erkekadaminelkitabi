# Savunma Sanayii

Bağımsız site. Kendi kaynağı, kendi derlemesi, kendi çıktısı vardır.

- Kaynak: `pages-src/savunma-sanayii/`
- Çıktı:  `public/pages/savunma-sanayii/`
- Adres:  `/pages/savunma-sanayii/`
- İçerik: `src/data/content/deep/savunma/`

## Derleme

Depo kökünden:

```bash
npm run build:modules
```

Yalnızca bu site:

```bash
cd pages-src/savunma-sanayii
npx vite build
```

## Notlar

- İçerik değişince burası otomatik güncellenir (`npm run build`).
- Bu klasörü elle düzenlemek yerine `src/data/content/deep/savunma/` altını düzenle.
