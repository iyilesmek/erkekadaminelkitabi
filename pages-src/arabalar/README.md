# OtoAkademi

Arabalar hakkında her şeyi öğrenebileceğin, React tabanlı interaktif Türkçe öğrenme platformu.

## Özellikler

- **12 öğrenme modülü** — temel mekanik, motor, kasa tipleri, segmentler, güvenlik, sürüş dinamiği, yol yardımı, ikinci el, trafik ve ilk yardım.
- **Gerçek ders fotoğrafları** — her dersin kapağında ve ilgili bölümlerde Wikimedia Commons’tan yerelleştirilmiş motor, fren, süspansiyon, lastik, çarpışma testi ve ilk yardım görselleri.
- **İnteraktif anlatımlar** — dört zamanlı motor döngüsü, karşılaştırma kartları, tablolar, adım adım rehberler ve kontrol listeleri.
- **Kasa tipi galerisi** — gerçek araç fotoğraflarıyla 10 gövde tipi; örnek model bağlantısı, avantaj, dezavantaj ve ölçüler.
- **Motor karar yardımcısı** — kullanım alışkanlıklarına göre benzin, dizel, elektrik, hibrit veya LPG önerisi.
- **Gösterge paneli** — 23 uyarı ışığı, renk kodları, anlamları ve yapılması gerekenler.
- **Lastik hesaplayıcı** — ölçü okuma, dış çap/çevre hesabı, alternatif ölçü karşılaştırması ve diş derinliği kontrolü.
- **Türkiye pazarı** — 2025 tam yıl ve 2026 Ocak–Ekim ODMD verileriyle en çok satan markalar, modeller, yakıt dağılımı ve marka profilleri.
- **65 modellik model kütüphanesi** — gövde tipi, segment ve menşei filtreleri, gerçek araç fotoğrafları ve fotoğraf yüklenemezse SVG siluet yedeği.
- **Oto sözlüğü** — 70'e yakın terim, kategori ve alfabe filtreleri.
- **Video dersler** — proje klasöründeki 9 yerel MP4 dosyası, Range destekli oynatıcı.
- **32 soruluk bilgi testi** — kategori/soru sayısı seçimi, anında açıklama ve en iyi skor kaydı.
- **İlerleme takibi** — modül tamamlama ve kontrol listeleri `localStorage` üzerinde saklanır.
- **Global arama** — `Ctrl+K` veya `/` ile modüller, ders başlıkları, modeller, markalar, terimler ve uyarı ışıkları arasında arama.

## Çalıştırma

```bash
npm install
npm run dev
```

Üretim derlemesi:

```bash
npm run build
npm run preview
```

> Videolar `public/` klasörüne kopyalanmaz. `vite.config.js` içindeki küçük middleware, proje kökündeki `.mp4` dosyalarını `/media/<dosya-adı>` adresinden HTTP Range desteğiyle sunar. Bu nedenle video dosyalarının proje kökünde kalması gerekir. Büyük video dosyaları GitHub’a gönderilmez (`*.mp4` .gitignore içindedir).

## Görsel kaynakları

Model kütüphanesindeki ve kasa tipi galerisindeki gerçek araç fotoğrafları Wikimedia Commons / Wikipedia’dan alınmış ve `public/images/models/` altında yerelleştirilmiştir. Her fotoğrafın kaynak sayfası `public/images/models/credits.json` dosyasında listelenir; model detay ve kasa tipi sayfalarında “Fotoğraf: Wikimedia Commons” bağlantısı bulunur.

Ders sayfalarındaki teknik fotoğraflar `public/images/lessons/` altındadır ve kaynak sayfaları `src/data/lessonImages.js` içindeki `page` alanlarında tutulur. Görsel yüklenemezse yerine sade bir yer tutucu gösterilir.

## Teknoloji

- Vite 7 + React 19
- React Router 7
- lucide-react ikonları
- Manrope ve Space Grotesk değişken fontları
- Bağımlılıksız CSS (koyu tema, turuncu vurgu, responsive yerleşim)

## Klasör yapısı

```text
src/
  components/   Layout, arama, kartlar, SVG araç silüeti, içerik renderer
  context/      İlerleme ve kontrol listesi durumu
  data/         Modüller, dersler, modeller, sözlük, test, videolar
  lib/          Arama indeksi
  pages/        Ana sayfa, dersler, araç bilgisi sayfaları, test
  styles/       Tema ve sayfa stilleri
```

## Kaynak

İçerik, proje klasöründeki `Temel Araba Rehberi.docx` belgesi ve yerel video derslerden derlenmiştir.
