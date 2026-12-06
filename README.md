# Erkek Adamın El Kitabı

12 ana dikeyden oluşan, interaktif ve ansiklopedik Türkçe dijital platform.
React 19 + Vite 7 + React Router 7 ile geliştirilmiştir; bağımlılıksız CSS ve
lucide-react ikonları kullanır.

## Modüller

| # | Modül | Rota | Tür | Bölüm |
|---|-------|------|-----|-------|
| 01 | Futbol Ansiklopedisi | `/futbol` | Mevcut uygulama (gömülü) | — |
| 02 | Arabalar / OtoAkademi | `/arabalar` | Mevcut uygulama (gömülü) | — |
| 03 | Dövüş Sporları | `/dovus-sporlari` | Yeni | 33 |
| 04 | Tamir & Tadilat | `/tamir-tadilat` | Yeni | 8 |
| 05 | Cinsel ve Duygusal Hayat | `/cinsel-ve-duygusal-hayat` | Yeni | 42 |
| 06 | Savunma Sanayii | `/savunma-sanayii` | Yeni | 8 |
| 07 | Doğa & Hayatta Kalma | `/doga-ve-hayatta-kalma` | Yeni | 8 |
| 08 | Finans & Kariyer | `/finans-ve-kariyer` | Yeni | 8 |
| 09 | Stil & Saat | `/stil-ve-saat` | Yeni | 8 |
| 10 | Ateş & Mutfak | `/ates-ve-mutfak` | Yeni | 8 |
| 11 | Kondisyon & İlk Yardım | `/kondisyon-ve-ilk-yardim` | Yeni | 8 |
| 12 | Mentalite & Liderlik | `/mentalite-ve-liderlik` | Yeni | 8 |

Toplam: **~45.000 kelime · 139 bölüm**.

## Çalıştırma

```bash
npm install
npm run build
npm run serve      # dist/ → http://localhost:4173
```

Geliştirme sunucusu: `npm run dev` → `http://localhost:5173`

> Futbol ve Arabalar uygulamaları `public/apps/` altında derlenmiş olarak durur ve ana platformun
> modül kabuğu içinde gömülü çalışır. Kaynak projeler güncellenirse `npm run build:legacy`
> çıktıyı yeniler; dış kaynak yoksa mevcut kopya korunur. Kaynak klasörler (`.gitignore`)
> depoya gönderilmez, yalnızca derlenmiş çıktı (`public/apps`) izlenir.

## Mimari

```text
src/
  components/
    Layout.jsx        # Sidebar + topbar + global arama (Ctrl+K) + ilerleme
    Hub.jsx           # Ana giriş portalı, kategori filtreleme, arama
    ModulePage.jsx    # Modül kabuğu (hero, içindekiler, okuma çubuğu)
    Dossier.jsx       # Çok bölümlü derin dosya (bölüm rayı + sayaçlar)
    LegacyFrame.jsx   # /futbol ve /arabalar için iframe entegrasyonu
    Blocks.jsx        # Yeniden kullanılabilir içerik bileşenleri
    Icon.jsx
  data/
    modules.js        # 12 modülün meta verisi
    content/          # Modül içerikleri (blok tabanlı veri)
      deep/           # Derin dosya modülleri (parts) — cinsel, dovus, savunma, …
    imageCatalog.json # Wikimedia görsel künyeleri
  lib/
    search.js         # Global arama indeksi ve Türkçe slug üretimi
    hooks.js          # localStorage, ziyaret takibi
    images.js         # Görsel kataloğu erişimi
  styles/             # tokens, base, layout, components, modules, dossier
```

### Derin dosya (dossier) yapısı

Modüller artık iki biçimde olabilir:

- **`blocks`** — tek sayfa, blok listesi (eski biçim).
- **`parts`** — çok bölümlü “derin dosya”. Her bölüm kendi başlığı, girişi ve bloklarıyla gelir;
  sol tarafta sabit bölüm rayı, üstte kelime/okuma sayacı ve okuma ilerlemesi bulunur.

```js
// src/data/content/deep/<modul>/index.js
export default {
  lead: 'Modül özeti…',
  parts: [ { id, title, kicker, intro, blocks: [...] }, ... ],
}
```

Yeni içerik eklemek için `parts` dizisine yeni bir bölüm nesnesi eklemek yeterlidir;
`Dossier.jsx` kelime sayısını, okuma süresini ve bölüm rayını otomatik hesaplar.
Global arama, bölüm başlıklarını ve içindeki alt başlıkları ayrı ayrı indeksler ve
`#bolum-<id>` bağlantısıyla doğrudan ilgili bölüme atlar.

### Blok tipleri

İçerik, `src/data/content/*.js` dosyalarında bildirimsel bloklar hâlinde tutulur.
`Blocks.jsx` bu blokları render eder:

- `prose` — paragraf, alıntı, madde listesi
- `cards` — bilgi kartları (2/3/4 kolon)
- `stats` — istatistik şeridi
- `tabs` — iç içe blok destekleyen sekmeler (hash ile derin bağlantı)
- `steps` — alet / güvenlik / adım adım / sık hatalar akordeonu
- `checklist` — localStorage kalıcı kontrol listesi
- `table` — karşılaştırma tablosu
- `compare` — 3 sisteme kadar interaktif yan yana karşılaştırma
- `videos` — YouTube embed + yerel `<video>` + zaman damgası işaretçileri
- `accordion`, `timeline`, `callout`
- `calculator` — bileşik getiri ve bütçe hesaplayıcıları

## Kaynak kuralı

`/cinsel-ve-duygusal-hayat` modülündeki tüm içerik, yalnızca
`C:\dev\KAYNAKLAR\ErkekAdaminElKitabi\cinsel ve duygusal hayat` klasöründeki 28 Cem Keçe
eserinin içeriğine dayanır. Her rehberin altında kaynak eser belirtilir; harici bilgi
eklenmemiştir. Modül eğitim amaçlıdır, tıbbi veya psikolojik tedavinin yerini tutmaz.

## Görseller

Modül kapakları ve galerilerdeki fotoğraflar Wikimedia Commons’tan alınmıştır ve
`public/images/ea/` altında yerelleştirilmiştir. Kaynak sayfaları
`src/data/imageCatalog.json` içinde tutulur; her galeri öğesinin altında lisans ve
kaynak bağlantısı gösterilir. Görseller eğitim amaçlı, temsilî kullanımdır.

Yeni görsel indirmek için:

```bash
node scripts/fetch-images.mjs   # eksik slug'ları indirir (katalogdakileri atlar)
node scripts/sync-catalog.mjs   # kataloğu dosyalarla eşitler
```

## Notlar

- Tüm arayüz Türkçe, koyu tema ve pirinç vurgu kimliğiyle tutarlıdır.
- `Ctrl+K` veya `/` global aramayı açar; sonuçlar sekme içi başlıklara kadar derin
  bağlantı verir.
- Ziyaret edilen modüller ve kontrol listeleri `localStorage` üzerinde saklanır.
- Savunma Sanayii parametreleri açık kaynak yaklaşık değerlerdir; gizli bilgi içermez.
