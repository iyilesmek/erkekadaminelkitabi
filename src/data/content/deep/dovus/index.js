import { swordsParts } from './parts.js'
import { swordsParts2 } from './parts2.js'
import { swordsParts3 } from './parts3.js'
import { swordsParts4 } from './parts4.js'
import { swordsParts5 } from './parts5.js'
import { swordsParts6 } from './parts6.js'
import { swordsParts7 } from './parts7.js'
import { swordsParts8 } from './parts8.js'
import { swordsParts9 } from './parts9.js'
import { swordsParts10 } from './parts10.js'
import { swordsParts11 } from './parts11.js'
import { swordsParts12 } from './parts12.js'
import { swordsParts13 } from './parts13.js'
import { swordsParts14 } from './parts14.js'
import { swordsParts15 } from './parts15.js'
import { swordsParts16 } from './parts16.js'
import { swordsParts17 } from './parts17.js'
import { swordsParts18 } from './parts18.js'
import { swordsParts19 } from './parts19.js'
import { swordsParts20 } from './parts20.js'
import { swordsParts21 } from './parts21.js'
import { swordsParts22 } from './parts22.js'

const videoPart = {
  id: 'teknik-video-kutuphanesi',
  title: 'Teknik Video Kütüphanesi',
  kicker: 'YouTube · Yerel oynatıcı · Zaman damgası',
  intro:
    'YouTube oynatıcı, yerel video altyapısı ve zaman damgası işaretçileri aynı bileşende. Bir karta tıklandığında oynatıcı yüklenir; zaman damgasına tıklayarak tekniğin ilgili saniyesine atlarsın.',
  blocks: [
    {
      type: 'videos',
      title: 'Beş branştan teknik videolar',
      items: [
        {
          id: 'boks-temel',
          title: 'Boks temelleri: gard, jab ve ayak oyunu',
          channel: 'Teknik Eğitim',
          duration: '12:40',
          youtubeId: '2XqJ6f2JQ4Y',
          description: 'Duruştan jab’e, adım mekaniğinden savunmaya kadar boksun ilk katmanı.',
          timestamps: [
            { t: '00:00', label: 'Gard kurulumu' },
            { t: '02:15', label: 'Jab mekaniği' },
            { t: '05:40', label: 'Ayak oyunu' },
            { t: '09:10', label: 'Slip ve roll' },
          ],
        },
        {
          id: 'low-kick',
          title: 'Low kick: kalça dönüşü ve kaval teması',
          channel: 'Kickboks Akademi',
          duration: '08:25',
          youtubeId: '7n2Y9o3Yf5A',
          description: 'Düşük tekmede gücün bacaktan değil kalça dönüşünden geldiğini adım adım gösterir.',
          timestamps: [
            { t: '00:00', label: 'Duruş' },
            { t: '01:30', label: 'Kalça rotasyonu' },
            { t: '04:05', label: 'Destek ayağı' },
            { t: '06:20', label: 'Kontra savunma' },
          ],
        },
        {
          id: 'muay-thai-klinch',
          title: 'Muay Thai klinç: boyun kontrolü ve diz',
          channel: 'Muay Thai Okulu',
          duration: '10:05',
          youtubeId: '9m3Rr2v9c1Y',
          description: 'Plum pozisyonu, dirsek yerleşimi ve ritmik diz kombinasyonu.',
          timestamps: [
            { t: '00:00', label: 'Klinç girişi' },
            { t: '02:10', label: 'Boyun kontrolü' },
            { t: '05:30', label: 'Diz ritmi' },
            { t: '08:00', label: 'Denge kırma' },
          ],
        },
        {
          id: 'tekvando-dollyo',
          title: 'Tekvando dollyo chagi: dairesel tekme',
          channel: 'Tekvando Merkezi',
          duration: '06:50',
          youtubeId: '4k8Y2m1pQ9E',
          description: 'Destek ayağı pivotu, kalça açısı ve elektronik koruyucuda temas noktası.',
          timestamps: [
            { t: '00:00', label: 'Hazırlık' },
            { t: '01:20', label: 'Pivot' },
            { t: '03:10', label: 'Temas' },
            { t: '04:40', label: 'Kontra' },
          ],
        },
        {
          id: 'mma-sprawl',
          title: 'MMA sprawl ve ayağa kalkma',
          channel: 'MMA Temelleri',
          duration: '09:15',
          youtubeId: '6r1T8s3wZ0K',
          description: 'Double leg savunması, kalça pozisyonu ve kafes kenarında duvar yürüme.',
          timestamps: [
            { t: '00:00', label: 'Takedown tehdidi' },
            { t: '01:45', label: 'Sprawl' },
            { t: '04:20', label: 'Whizzer' },
            { t: '06:50', label: 'Ayağa kalkma' },
          ],
        },
      ],
      note: 'Embed edilen videolar üçüncü taraf kanallara aittir; içerik ve erişilebilirlik ilgili kanalın sorumluluğundadır. Yerel video eklemek için içerik dosyasındaki `src` alanına public yolunu ver.',
    },
    {
      type: 'callout',
      tone: 'warning',
      title: 'Sparring güvenliği',
      body:
        'Video izleyerek öğrenilen teknik, sparring’de denenmez. İlk aylarda antrenör gözetimi, kontrollü güç (%20–30) ve tam ekipman (dişlik, kask, 16 oz eldiven, kaval koruyucu, kasık koruyucu) şarttır. Baş darbesi sonrası baş dönmesi, bulantı veya denge kaybı varsa antrenman derhal bırakılır ve sağlık kontrolü yapılır.',
    },
    {
      type: 'callout',
      tone: 'info',
      title: 'Nasıl çalışılır?',
      body:
        'Yeni bir teknik öğrenirken üç aşama kullan: (1) yavaş ve aynasız gölge tekrar, (2) ayna veya kamera ile form kontrolü, (3) partner/pad ile kontrollü uygulama. Her seansta tek bir teknik seç; 3 set × 10 tekrar yeterlidir. Hız en son eklenir.',
    },
  ],
}

export default {
  lead:
    'Boks, kickboks, Muay Thai, tekvando ve MMA. Branş branş duruş, ayak oyunu, vuruş mekaniği, savunma, kondisyon ve ikonik dövüşçü analizleri; video destekli ve zaman damgalı.',
  parts: [
    ...swordsParts,
    ...swordsParts2,
    videoPart,
    {
      id: 'antrenman-programi',
      title: 'Antrenman Programı ve Toparlanma',
      kicker: 'Haftalık plan · Kondisyon · Sakatlık',
      intro:
        'Branş ne olursa olsun, ilerleme üç değişkene bağlıdır: kaliteli tekrar, yeterli toparlanma ve kademeli yüklenme. Bu bölüm, beş branşı kapsayan bir program mantığı kurar.',
      blocks: [
        {
          type: 'table',
          title: 'Haftalık denge · örnek',
          columns: [
            { key: 'gun', label: 'Gün' },
            { key: 'odak', label: 'Odak' },
            { key: 'yogunluk', label: 'Yoğunluk' },
          ],
          rows: [
            { gun: 'Pazartesi', odak: 'Teknik + pad work', yogunluk: 'Orta' },
            { gun: 'Salı', odak: 'Kuvvet (squat, çekiş, core)', yogunluk: 'Yüksek' },
            { gun: 'Çarşamba', odak: 'Ayak oyunu + savunma', yogunluk: 'Düşük–orta' },
            { gun: 'Perşembe', odak: 'Sparring / partner drili', yogunluk: 'Yüksek (kontrollü)' },
            { gun: 'Cuma', odak: 'Kondisyon (interval)', yogunluk: 'Orta' },
            { gun: 'Cumartesi', odak: 'Mobilite + hafif teknik', yogunluk: 'Düşük' },
            { gun: 'Pazar', odak: 'Dinlenme', yogunluk: '—' },
          ],
          note: 'Sparring hacmi haftada 2 seansı geçmemeli; aşırı sparring sakatlık ve kronik yorgunluk üretir.',
        },
        {
          type: 'cards',
          title: 'Toparlanma',
          columns: 2,
          items: [
            { icon: 'Timer', title: 'Uyku', body: '7–9 saat. Uyku, teknik öğrenmenin ve kas onarımının temelidir. Yetersiz uyku, karar kalitesini ilk düşüren şeydir.' },
            { icon: 'Droplets', title: 'Hidrasyon', body: 'Antrenman öncesi, sırası ve sonrası su. Dehidrasyon, denge ve refleksi bozar; sakatlık riskini artırır.' },
            { icon: 'Activity', title: 'Mobilite', body: 'Kalça, omuz ve ayak bileği mobilitesi; tekme ve yumruk mekaniğinin ön koşuludur. Kısa günlük rutin, uzun seanslardan etkilidir.' },
            { icon: 'ShieldAlert', title: 'Ağrı sinyali', body: 'Keskin, eklem içinde veya uyuşmayla gelen ağrı normal değildir. Devam etme; değerlendirme al.' },
          ],
        },
        {
          type: 'callout',
          tone: 'warning',
          title: 'Baş sağlığı',
          body:
            'Tekrarlayan baş darbeleri, uzun vadeli nörolojik risk taşır. Sparringde baş darbesi hacmini sınırla; baş ağrısı, unutkanlık, ışığa hassasiyet veya denge sorunu varsa antrenmanı bırak ve sağlık kuruluşuna başvur. Koruyucu ekipman riski azaltır, sıfırlamaz.',
        },
      ],
    },
    ...swordsParts3,
    ...swordsParts4,
    ...swordsParts13,
    ...swordsParts14,
    ...swordsParts5,
    ...swordsParts6,
    ...swordsParts7,
    ...swordsParts8,
    ...swordsParts9,
    ...swordsParts10,
    ...swordsParts11,
    ...swordsParts12,
    ...swordsParts15,
    ...swordsParts16,
    ...swordsParts17,
    ...swordsParts18,
    ...swordsParts19,
    ...swordsParts20,
    ...swordsParts21,
    ...swordsParts22],
}
