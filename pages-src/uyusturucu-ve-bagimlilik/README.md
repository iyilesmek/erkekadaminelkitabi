# Uyuşturucu ve Bağımlılık

Bağımsız site. Kendi kaynağı, kendi derlemesi, kendi çıktısı vardır.

- Kaynak: `pages-src/uyusturucu-ve-bagimlilik/`
- Çıktı:  `public/uyusturucu-ve-bagimlilik/`
- Adres:  `/uyusturucu-ve-bagimlilik/`
- İçerik: `src/data/content/deep/uyusturucu/`

## Derleme

Depo kökünden:

```bash
npm run build:modules
```

Yalnızca bu site:

```bash
cd pages-src/uyusturucu-ve-bagimlilik
npx vite build
```

## Notlar

- İçerik değişince burası otomatik güncellenir (`npm run build`).
- Bu klasörü elle düzenlemek yerine `src/data/content/deep/uyusturucu/` altını düzenle.
