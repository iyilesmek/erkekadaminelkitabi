# Tamir & Tadilat

Bağımsız site. Kendi kaynağı, kendi derlemesi, kendi çıktısı vardır.

- Kaynak: `pages-src/tamir-tadilat/`
- Çıktı:  `public/pages/tamir-tadilat/`
- Adres:  `/pages/tamir-tadilat/`
- İçerik: `src/data/content/deep/tamir/`

## Derleme

Depo kökünden:

```bash
npm run build:modules
```

Yalnızca bu site:

```bash
cd pages-src/tamir-tadilat
npx vite build
```

## Notlar

- İçerik değişince burası otomatik güncellenir (`npm run build`).
- Bu klasörü elle düzenlemek yerine `src/data/content/deep/tamir/` altını düzenle.
