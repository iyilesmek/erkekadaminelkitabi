# Kondisyon & İlk Yardım

Bağımsız site. Kendi kaynağı, kendi derlemesi, kendi çıktısı vardır.

- Kaynak: `pages-src/kondisyon-ve-ilk-yardim/`
- Çıktı:  `public/pages/kondisyon-ve-ilk-yardim/`
- Adres:  `/pages/kondisyon-ve-ilk-yardim/`
- İçerik: `src/data/content/deep/kondisyon/`

## Derleme

Depo kökünden:

```bash
npm run build:modules
```

Yalnızca bu site:

```bash
cd pages-src/kondisyon-ve-ilk-yardim
npx vite build
```

## Notlar

- İçerik değişince burası otomatik güncellenir (`npm run build`).
- Bu klasörü elle düzenlemek yerine `src/data/content/deep/kondisyon/` altını düzenle.
