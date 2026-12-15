# ⚽ Futbol Ansiklopedisi

Futbol hakkında her şeyi tek bir yerde toplayan, React ile geliştirilmiş interaktif bir
öğrenme uygulaması. Kurallardan taktiklere, Türkiye ve dünya liglerinden turnuvalara,
efsanelerden futbol sözlüğüne kadar geniş bir içerik sunar.

## Özellikler

- **Futbol kuralları** — ofsayt, VAR, penaltı, kartlar, kaleci kuralları ve daha fazlası.
  Ofsayt için adım adım **interaktif saha simülasyonu**.
- **Pozisyonlar** — 11 rolün görevleri, aranan özellikleri ve temsilci oyuncuları.
  Saha üzerindeki role tıklayarak detayları incelersin.
- **Taktikler** — 4-3-3, 4-2-3-1, 3-5-2 gibi 6 diziliş; güçlü yönler, riskler ve
  interaktif diziliş sahası. Tiki-taka, gegenpressing, catenaccio, Total Football.
- **Ligler** — Türkiye piramidi (Süper Lig, TFF 1. Lig, TFF 2. Lig) ve Premier League,
  LaLiga, Serie A, Bundesliga, Ligue 1, Eredivisie, MLS, Brasileirão, Saudi Pro League
  gibi 19 lig. Son şampiyonlar ve lig detayları.
- **Turnuvalar** — Dünya Kupası, Şampiyonlar Ligi, Avrupa Ligi, EURO, Copa América,
  AFCON, Türkiye Kupası ve daha fazlası; şampiyonluk tablolarıyla.
- **Efsaneler** — Pelé, Maradona, Messi, Cruyff, Zidane, Metin Oktay, Hakan Şükür, Alex
  de Souza gibi 22 isim; biyografi, başarılar ve unutulmaz sözler.
- **Tarih** — 1863'ten 2025'e uzanan zaman çizgisi ve dört futbol dönemi.
- **Sözlük** — 70 terim, kategori filtresi ve anlık arama.
- **Quiz** — 14 soruluk bilgi yarışı; anında geri bildirim, açıklama ve sonuç incelemesi.
- **Global arama (⌘K / Ctrl+K)** — tüm içerikte tek aramada gezinme.
- Koyu tema, mobil uyumlu düzen, erişilebilir odak ve klavye kullanımı.

## Teknolojiler

- [React 18](https://react.dev/)
- [Vite 6](https://vite.dev/)
- Saf CSS (harici UI kütüphanesi yok)
- `flag-icons` bayraklarından projeye kopyalanan SVG'ler (çalışma zamanı bağımlılığı yok)

## Çalıştırma

```bash
npm install
npm run dev
```

Tarayıcıda `http://localhost:5173` adresini aç.

Üretim derlemesi:

```bash
npm run build
npm run preview
```

## Proje yapısı

```
src/
├─ components/      # Header, Footer, Pitch, Modal, SearchOverlay, Flag, Icons
├─ data/            # rules, positions, formations, leagues, competitions,
│                   # legends, history, glossary, quiz, nav
├─ pages/           # Home, Rules, Positions, Tactics, Leagues, Competitions,
│                   # Legends, History, Glossary, Quiz
├─ assets/          # Bayrak SVG'leri
├─ App.jsx          # Hash tabanlı yönlendirme + global arama
├─ main.jsx
└─ styles.css       # Tema, bileşen stilleri ve responsive düzen
```

## Notlar

- Yönlendirme `#kurallar` benzeri hash adresleriyle çalışır; herhangi bir router
  bağımlılığı gerektirmez.
- Sezon bilgileri, takım sayıları ve şampiyonluklar zaman içinde değişebilir. İçerik
  genel futbol kültürünü öğretmek amacıyla derlenmiştir.
