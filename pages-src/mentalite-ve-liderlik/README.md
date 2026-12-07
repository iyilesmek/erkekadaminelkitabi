# Mentalite & Liderlik

Bağımsız site. Kendi kaynağı, kendi derlemesi, kendi çıktısı vardır.

- Kaynak: `pages-src/mentalite-ve-liderlik/`
- Çıktı:  `public/pages/mentalite-ve-liderlik/`
- Adres:  `/pages/mentalite-ve-liderlik/`
- İçerik: `src/data/content/deep/mentalite/`

## Derleme

Depo kökünden:

```bash
npm run build:modules
```

Yalnızca bu site:

```bash
cd pages-src/mentalite-ve-liderlik
npx vite build
```

## Notlar

- İçerik değişince burası otomatik güncellenir (`npm run build`).
- Bu klasörü elle düzenlemek yerine `src/data/content/deep/mentalite/` altını düzenle.
