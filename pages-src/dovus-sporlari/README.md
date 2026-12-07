# Dövüş Sporları

Bağımsız site. Kendi kaynağı, kendi derlemesi, kendi çıktısı vardır.

- Kaynak: `pages-src/dovus-sporlari/`
- Çıktı:  `public/pages/dovus-sporlari/`
- Adres:  `/pages/dovus-sporlari/`
- İçerik: `src/data/content/deep/dovus/`

## Derleme

Depo kökünden:

```bash
npm run build:modules
```

Yalnızca bu site:

```bash
cd pages-src/dovus-sporlari
npx vite build
```

## Notlar

- İçerik değişince burası otomatik güncellenir (`npm run build`).
- Bu klasörü elle düzenlemek yerine `src/data/content/deep/dovus/` altını düzenle.
