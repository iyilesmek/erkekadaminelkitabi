# Erkek Adamın El Kitabı

12 ana dikeyden oluşan, interaktif ve ansiklopedik Türkçe dijital platform.
React 19 + Vite 7 + React Router 7 ile geliştirilmiştir; bağımlılıksız CSS ve
lucide-react ikonları kullanır.

## Modüller

| # | Modül | Rota | Tür | Bölüm |
|---|-------|------|-----|-------|
| 01 | Futbol Ansiklopedisi | `/futbol` | Mevcut uygulama (gömülü) | — |
| 02 | Arabalar / OtoAkademi | `/arabalar` | Mevcut uygulama (gömülü) | — |
| 03 | Dövüş Sporları | `/dovus-sporlari` | Yeni | 106 |
| 04 | Tamir & Tadilat | `/tamir-tadilat` | Yeni | 57 |
| 05 | Cinsel ve Duygusal Hayat | `/cinsel-ve-duygusal-hayat` | Yeni | 42 |
| 06 | Savunma Sanayii | `/savunma-sanayii` | Yeni | 28 |
| 07 | Doğa & Hayatta Kalma | `/doga-ve-hayatta-kalma` | Yeni | 30 |
| 08 | Finans & Kariyer | `/finans-ve-kariyer` | Yeni | 31 |
| 09 | Stil & Saat | `/stil-ve-saat` | Yeni | 31 |
| 10 | Ateş & Mutfak | `/ates-ve-mutfak` | Yeni | 29 |
| 11 | Kondisyon & İlk Yardım | `/kondisyon-ve-ilk-yardim` | Yeni | 34 |
| 12 | Mentalite & Liderlik | `/mentalite-ve-liderlik` | Yeni | 32 |

Toplam: **~127.000 kelime · 442 bölüm**.

### Dövüş Sporları (/dovus-sporlari)

Boks, kickboks, Muay Thai, tekvando ve MMA. 22.000+ kelimelik 106 bölüm:

- Branş branş duruş, gard, ayak oyunu, vuruş mekaniği, savunma ve klinç
- Branş atlası (kural özü, imza teknik, antrenman profili, kime uygun)
- Sıklet tabloları: 17 boks sıkleti, MMA, kickboks, Muay Thai, olimpiyat tekvandosu
- Organizasyonlar ve kemerler: WBA/WBC/IBF/WBO, UFC, PFL, ONE, GLORY, WT, ITF
- Puanlama sistemleri ve skor kartı okuma
- Türkiye: federasyonlar, lisans, milli takım, olimpiyat madalyaları
- Kickboks tarihi, salon adabı, ilk 90 gün planı ve 21 soruluk SSS
- Teknik video kütüphanesi (zaman damgalı), dövüşçü biyografileri, sözlük
- İnteraktif ekipman kontrol listesi ve branş karşılaştırma tabloları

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
index.html              # sayfa dizini (kök)
entries/                # her modül için ayrı HTML girişi
  dovus-sporlari.html
  ...
src/
  entry-index.jsx       # dizin sayfası girişi
  entry-module.jsx      # modül sayfası girişi (data-module ile)
  components/
    Layout.jsx          # paylaşılan üst bar + tema + arama
    IndexPage.jsx       # kök sayfa (yalnızca dizin)
    ModulePage.jsx      # modül kabuğu
    Dossier.jsx         # derin dosya (bölüm rayı)
    Blocks.jsx          # içerik bileşenleri
  data/                 # modül meta + içerik
  lib/                  # arama, tema, istatistik
  styles/
```

Her modül kendi HTML belgesine sahiptir; Vite bunları ayrı sayfa olarak derler
(multi-page). Bu yüzden sayfalar birbirinden tamamen bağımsızdır: kendi başlığı,
kendi JS paketiyle açılır. Router yoktur.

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
- Dövüş Sporları içeriği eğitim amaçlıdır; tıbbi tavsiye değildir. Sakatlık, kronik
  hastalık veya hamilelik durumunda antrenmana başlamadan önce hekime danışılmalıdır.
