# Ateş & Mutfak

Bağımsız site. Kendi kaynağı, kendi derlemesi, kendi çıktısı vardır.

- Kaynak: `pages-src/ates-ve-mutfak/`
- Çıktı:  `public/pages/ates-ve-mutfak/`
- Adres:  `/pages/ates-ve-mutfak/`
- İçerik: `src/data/content/deep/mutfak/`

## Derleme

Depo kökünden:

```bash
npm run build:modules
```

Yalnızca bu site:

```bash
cd pages-src/ates-ve-mutfak
npx vite build
```

## Notlar

- İçerik değişince burası otomatik güncellenir (`npm run build`).
- Bu klasörü elle düzenlemek yerine `src/data/content/deep/mutfak/` altını düzenle.
