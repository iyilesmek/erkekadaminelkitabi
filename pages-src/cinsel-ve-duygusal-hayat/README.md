# Cinsel ve Duygusal Hayat

Bağımsız site. Kendi kaynağı, kendi derlemesi, kendi çıktısı vardır.

- Kaynak: `pages-src/cinsel-ve-duygusal-hayat/`
- Çıktı:  `public/pages/cinsel-ve-duygusal-hayat/`
- Adres:  `/pages/cinsel-ve-duygusal-hayat/`
- İçerik: `src/data/content/deep/cinsel/`

## Derleme

Depo kökünden:

```bash
npm run build:modules
```

Yalnızca bu site:

```bash
cd pages-src/cinsel-ve-duygusal-hayat
npx vite build
```

## Notlar

- İçerik değişince burası otomatik güncellenir (`npm run build`).
- Bu klasörü elle düzenlemek yerine `src/data/content/deep/cinsel/` altını düzenle.
