# Sohbet Sanatı

Bağımsız site. Kendi kaynağı, kendi derlemesi, kendi çıktısı vardır.

- Kaynak: `pages-src/sohbet-ve-iletisim/`
- Çıktı:  `public/sohbet-ve-iletisim/`
- Adres:  `/sohbet-ve-iletisim/`
- İçerik: `src/data/content/deep/sohbet/`

## Derleme

Depo kökünden:

```bash
npm run build:modules
```

Yalnızca bu site:

```bash
cd pages-src/sohbet-ve-iletisim
npx vite build
```

## Notlar

- İçerik değişince burası otomatik güncellenir (`npm run build`).
- Bu klasörü elle düzenlemek yerine `src/data/content/deep/sohbet/` altını düzenle.
