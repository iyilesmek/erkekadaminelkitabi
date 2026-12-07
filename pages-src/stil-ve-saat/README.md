# Stil & Saat

Bağımsız site. Kendi kaynağı, kendi derlemesi, kendi çıktısı vardır.

- Kaynak: `pages-src/stil-ve-saat/`
- Çıktı:  `public/pages/stil-ve-saat/`
- Adres:  `/pages/stil-ve-saat/`
- İçerik: `src/data/content/deep/stil/`

## Derleme

Depo kökünden:

```bash
npm run build:modules
```

Yalnızca bu site:

```bash
cd pages-src/stil-ve-saat
npx vite build
```

## Notlar

- İçerik değişince burası otomatik güncellenir (`npm run build`).
- Bu klasörü elle düzenlemek yerine `src/data/content/deep/stil/` altını düzenle.
