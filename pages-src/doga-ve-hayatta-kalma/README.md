# Doğa & Hayatta Kalma

Bağımsız site. Kendi kaynağı, kendi derlemesi, kendi çıktısı vardır.

- Kaynak: `pages-src/doga-ve-hayatta-kalma/`
- Çıktı:  `public/pages/doga-ve-hayatta-kalma/`
- Adres:  `/pages/doga-ve-hayatta-kalma/`
- İçerik: `src/data/content/deep/doga/`

## Derleme

Depo kökünden:

```bash
npm run build:modules
```

Yalnızca bu site:

```bash
cd pages-src/doga-ve-hayatta-kalma
npx vite build
```

## Notlar

- İçerik değişince burası otomatik güncellenir (`npm run build`).
- Bu klasörü elle düzenlemek yerine `src/data/content/deep/doga/` altını düzenle.
