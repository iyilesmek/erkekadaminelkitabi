import base from '../../stil.js'
import { stilParts2 } from './parts2.js'
import { stilParts3 } from './parts3.js'
import { stilParts4 } from './parts4.js'
import { stilParts5 } from './parts5.js'
import { stilParts6 } from './parts6.js'
import { stilParts7 } from './parts7.js'
import { stilParts8 } from './parts8.js'
import { stilParts9 } from './parts9.js'
import { stilParts10 } from './parts10.js'
import { stilParts11 } from './parts11.js'
import { stilParts12 } from './parts12.js'
import { stilParts13 } from './parts13.js'
import { stilParts14 } from './parts14.js'
import { stilParts15 } from './parts15.js'
import { stilParts16 } from './parts16.js'
import { stilParts17 } from './parts17.js'

const intro = {
  id: 'stil-ilkeleri',
  title: 'Stil İlkeleri: Oran, Doku, Bağlam',
  kicker: 'Silüet · Doku · Bağlam',
  intro:
    'Klasik stil, pahalı olmak değil, doğru oran ve bağlam kurmaktır. Önce silüet, sonra kumaş, en son marka gelir.',
  blocks: [
    {
      type: 'prose',
      paragraphs: [
        'Bir kıyafetin iyi görünmesini belirleyen ilk şey bedene uyumdur. Omuz dikişi omzun bittiği yerde olmalı; kol boyu bilek kemiğini hafifçe geçmeli; pantolon paçası ayakkabıya hafifçe değmeli. Markası ne olursa olsun, bedene uymayan parça iyi görünmez. Terziye verilecek küçük düzeltmeler, yeni kıyafetten daha büyük fark yaratır.',
        'İkinci ilke orandır. Vücut uzunsa daha uzun ceket ve geniş pantolon; kısa boyda daha kısa ceket ve yüksek bel tercih edilir. Desenli parçayı tek tut: çizgili gömlek + düz takım ya da çizgili takım + düz gömlek. Aynı anda iki iddialı desen, gözü yorar.',
        'Üçüncü ilke dokudur. Kumaş, mevsimi ve bağlamı taşır. Yün serin tutar ve şeklini korur; pamuk nefes alır ama kırışır; keten serindir ama resmî akşam için uygun değildir. Doku uyumu, renk uyumundan daha ince bir beceridir.',
        'Dördüncü ilke bağlamdır. Aynı takım, farklı aksesuarla farklı yerlere gider. Kravat ve oxford ile resmî; balıkçı yaka ve loafer ile smart casual. Bağlamı okumak, “ne giymeliyim” sorusundan önce “nereye gidiyorum” sorusunu sormaktır.',
        'Beşinci ilke sadeliktir. Aynı anda birden fazla iddialı parça kullanma. Saat, kemer ve ayakkabı metal tonları uyumlu olsun. İyi stil, konuşulmayan stildir; göze batmadan doğru görünür.',
      ],
    },
    {
      type: 'cards',
      title: 'Beş ilke',
      columns: 2,
      items: [
        { icon: 'Ruler', title: 'Uyum', body: 'Omuz dikişi, kol boyu, paça. Bedene uymayan parça iyi görünmez.' },
        { icon: 'Scale', title: 'Oran', body: 'Boy ve vücut tipine göre ceket/pantolon dengesi. Deseni tek tut.' },
        { icon: 'Layers', title: 'Doku', body: 'Yün, pamuk, keten, ipek. Mevsim ve bağlam dokudan okunur.' },
        { icon: 'MapPin', title: 'Bağlam', body: 'Resmî, smart casual, günlük. Önce mekân, sonra kıyafet.' },
        { icon: 'Minus', title: 'Sadelik', body: 'Tek iddialı parça. Metal tonları uyumlu; göze batmayan doğruluk.' },
      ],
    },
  ],
}

const care = {
  id: 'bakim-ve-koleksiyon',
  title: 'Bakım, Koleksiyon ve Zaman',
  kicker: 'Deri · Saat · Gardırop',
  intro:
    'İyi parça, bakımla uzun ömürlüdür. Koleksiyon ise çokluk değil, işlev ve anlam birikimidir.',
  blocks: [
    {
      type: 'table',
      title: 'Bakım takvimi',
      columns: [
        { key: 'parca', label: 'Parça' },
        { key: 'siklik', label: 'Sıklık' },
        { key: 'islem', label: 'İşlem' },
      ],
      rows: [
        { parca: 'Yün takım', siklik: 'Her giyim sonrası', islem: '24 saat dinlendir, fırçala' },
        { parca: 'Deri ayakkabı', siklik: 'Ayda bir', islem: 'Krem, su itici, kalıp' },
        { parca: 'Gömlek', siklik: 'Her kullanım', islem: 'Ilık yıka, düşük ısıda ütüle' },
        { parca: 'Mekanik saat', siklik: '2–3 yılda bir', islem: 'Su direnci ve conta kontrolü' },
        { parca: 'Kravat', siklik: 'Kullanım sonrası', islem: 'Askıya al, düğümü çöz' },
      ],
      note: 'Bakım, yeni alışverişten ucuzdur ve parçanın ömrünü belirgin biçimde uzatır.',
    },
    {
      type: 'prose',
      title: 'Koleksiyon mantığı',
      paragraphs: [
        'Saat koleksiyonu, pahalı olmak zorunda değildir. Üç işlevi kapsayan az sayıda saat yeterlidir: günlük spor/diver, resmî dress ve bir “karakter” parçası (chronograph, GMT veya vintage). Bu üçlü, çoğu durumu karşılar.',
        'İlk saat alınırken servis ağı, yedek parça ve garanti süresi araştırılır. Moda markalarının saatleri yerine saat markaları tercih edilir. Mekanik saatte bakım aralığı 4–7 yıldır; manyetik alan, darbe ve suya karşı dikkat gerekir.',
        'Gardırop da aynı mantıkla kurulur: birbiriyle uyumlu az sayıda kaliteli parça. Lacivert takım, beyaz gömlek, iyi bir deri ayakkabı ve doğru kemer; onlarca kombinasyon üretir. Koleksiyon, çokluk değil, uyum birikimidir.',
      ],
    },
  ],
}

export default {
  lead:
    'Takım elbise kesimleri, kumaş bilgisi, ayakkabı-kemer uyumu, mekanik saat kültürü, yüz tipine göre saç-sakal ve parfüm notaları. Stil ilkeleri ve bakım takvimiyle.',
  parts: [
    intro,
    { id: 'stil-saat-bakim', title: 'Giyim, Saat ve Bakım', kicker: 'Kesim · Mekanizma · Koku', intro: 'Altı kesim, altı saat türü, altı koku ailesi ve gardırop.', blocks: base.blocks },
    care,
    ...stilParts2,
    ...stilParts3,
    ...stilParts4,
    ...stilParts5,
    ...stilParts6,
    ...stilParts7,
    ...stilParts8,
    ...stilParts9,
    ...stilParts10,
    ...stilParts11,
    ...stilParts12,
    ...stilParts13,
    ...stilParts14,
    ...stilParts15,
    ...stilParts16,
    ...stilParts17],
}
