# Finans & Kariyer

Bağımsız site. Kendi kaynağı, kendi derlemesi, kendi çıktısı vardır.

- Kaynak: `pages-src/finans-ve-kariyer/`
- Çıktı:  `public/pages/finans-ve-kariyer/`
- Adres:  `/pages/finans-ve-kariyer/`
- İçerik: `src/data/content/deep/finans/`

## Derleme

Depo kökünden:

```bash
npm run build:modules
```

Yalnızca bu site:

```bash
cd pages-src/finans-ve-kariyer
npx vite build
```

## Notlar

- İçerik değişince burası otomatik güncellenir (`npm run build`).
- Bu klasörü elle düzenlemek yerine `src/data/content/deep/finans/` altını düzenle.
