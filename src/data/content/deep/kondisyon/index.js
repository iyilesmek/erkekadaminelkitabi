import base from '../../kondisyon.js'
import { kondisyonParts2 } from './parts2.js'
import { kondisyonParts3 } from './parts3.js'
import { kondisyonParts4 } from './parts4.js'
import { kondisyonParts5 } from './parts5.js'
import { kondisyonParts6 } from './parts6.js'
import { kondisyonParts7 } from './parts7.js'
import { kondisyonParts8 } from './parts8.js'
import { kondisyonParts9 } from './parts9.js'
import { kondisyonParts10 } from './parts10.js'
import { kondisyonParts11 } from './parts11.js'
import { kondisyonParts12 } from './parts12.js'
import { kondisyonParts13 } from './parts13.js'
import { kondisyonParts14 } from './parts14.js'
import { kondisyonParts15 } from './parts15.js'

const intro = {
  id: 'antrenman-bilimi',
  title: 'Antrenman Bilimi: Yük, Hacim, Toparlanma',
  kicker: 'Progresif yüklenme · Hacim · Uyku',
  intro:
    'Kas büyümesi ve güç, sihirli hareketlerden değil, üç değişkenden gelir: progresif yüklenme, yeterli hacim ve toparlanma.',
  blocks: [
    {
      type: 'prose',
      paragraphs: [
        'Progresif yüklenme, kasın zamanla artan bir uyarana maruz kalmasıdır. Bu artış her hafta %5–10’u geçmemelidir; hızlı artış eklemleri ve bağ dokusunu zorlar. Ağırlık artmıyorsa tekrar, set veya kalite artırılabilir. İlerleme, sadece barın ağırlığı değildir.',
        'Hacim, kas grubu başına haftalık çalışma seti sayısıdır. Başlangıç için haftada 10–15 set yeterlidir; ilerledikçe artırılabilir. Ancak hacim arttıkça toparlanma ihtiyacı da artar. “Daha çok” her zaman “daha iyi” değildir; fazla hacim, ilerlemeyi durdurabilir.',
        'Yoğunluk, kaldırılan ağırlığın maksimuma oranıdır. Güç için %80–90, hipertrofi için %65–80 aralığı yaygındır. Ancak form bozulmadan tamamlanan tekrar sayısı, yüzdeden daha güvenilir bir ölçüttür. Form bozulduğunda set biter.',
        'Toparlanma, antrenmanın görünmeyen yarısıdır. Uyku 7–9 saat, protein 1,6 g/kg civarı, dinlenme günleri ve stres yönetimi. Aynı kas grubunu 48 saat içinde tekrar ağır çalıştırmak, kası değil sinir sistemini yorar.',
        'Ağrı, bir sinyaldir. Keskin, eklem içinde veya uyuşmayla gelen ağrı normal değildir. “No pain no gain” yaralanma üretir. Doğru tepki, yükü azaltmak veya hareketi değiştirmektir; ağrıyı görmezden gelmek değil.',
      ],
    },
    {
      type: 'cards',
      title: 'Dört değişken',
      columns: 2,
      items: [
        { icon: 'TrendingUp', title: 'Progresif yük', body: 'Haftada %5–10 artış. Ağırlık, tekrar veya kalite; biri artmalı.' },
        { icon: 'Layers', title: 'Hacim', body: 'Haftada 10–15 set (kas grubu). Çok hacim, toparlanmayı aşarsa ilerlemeyi durdurur.' },
        { icon: 'Gauge', title: 'Yoğunluk', body: 'Güç %80–90, hipertrofi %65–80. Form bozulunca set biter.' },
        { icon: 'Timer', title: 'Toparlanma', body: 'Uyku, protein, dinlenme. Aynı kası 48 saat içinde ağır çalıştırma.' },
      ],
    },
    {
      type: 'callout',
      tone: 'warning',
      title: 'Ağrı sinyali',
      body:
        'Keskin, eklem içinde veya uyuşmayla gelen ağrı normal değildir. Devam etme; değerlendirme al. Sakatlık sonrası dönüş, kademeli yüklenmeyle yapılır; ağrıyı bastırarak değil.',
    },
  ],
}

const recovery = {
  id: 'toparlanma-beslenme',
  title: 'Toparlanma, Beslenme ve Sakatlık',
  kicker: 'Uyku · Protein · Rehab',
  intro:
    'Antrenman kası yıkar; toparlanma kası inşa eder. Bu yüzden uyku ve beslenme, programın parçasıdır.',
  blocks: [
    {
      type: 'table',
      title: 'Toparlanma kontrol listesi',
      columns: [
        { key: 'baslik', label: 'Başlık' },
        { key: 'hedef', label: 'Hedef' },
        { key: 'not', label: 'Not' },
      ],
      rows: [
        { baslik: 'Uyku', hedef: '7–9 saat', not: 'En güçlü toparlanma aracı.' },
        { baslik: 'Protein', hedef: '1,6 g/kg', not: 'Öğünlere dağıt; tek öğünde yığma.' },
        { baslik: 'Su', hedef: 'İdrar açık sarı', not: 'Dehidrasyon performansı düşürür.' },
        { baslik: 'Dinlenme', hedef: 'Haftada 1–2 gün', not: 'Aktif dinlenme de sayılır.' },
        { baslik: 'Stres', hedef: 'Yönetilebilir', not: 'Kronik stres, toparlanmayı bozar.' },
      ],
      note: 'Böbrek hastalığı gibi özel durumlarda protein hedefi için hekim/diyetisyen görüşü gerekir.',
    },
    {
      type: 'prose',
      title: 'Sakatlıktan dönüş',
      paragraphs: [
        'Sakatlık sonrası dönüş, sabır ister. İlk hedef ağrısız hareket açıklığı, sonra düşük yükle kuvvet, en son tam yüklenme. Ağrı artarsa bir adım geri gidilir; bu, gerileme değil, ayarlamadır.',
        'Rehabilitasyon, sadece sakat bölgeyi değil, tüm zinciri çalıştırır. Örneğin diz sakatlığında kalça ve ayak bileği mobilitesi, omuz sakatlığında göğüs ve sırt dengeleri ihmal edilmez.',
        'İlk yardım bilgisi burada devreye girer: Heimlich, turnike, kesik ve yanık müdahalesi. Antrenman salonunda da sahada da aynı ilke geçerlidir: önce güvenlik, sonra performans.',
      ],
    },
  ],
}

export default {
  lead:
    'Antrenman bilimi, dört temel liftin form analizi, sakatlıktan korunma; Heimlich, turnike, kesik-yanık müdahalesi ve acil tıbbi kit.',
  parts: [
    intro,
    { id: 'kuvvet-ve-ilk-yardim', title: 'Kuvvet ve İlk Yardım', kicker: 'Form · Program · Acil', intro: 'Dört temel lift, haftalık program, acil protokoller ve acil kit.', blocks: base.blocks },
    recovery,
    ...kondisyonParts2,
    ...kondisyonParts3,
    ...kondisyonParts4,
    ...kondisyonParts5,
    ...kondisyonParts6,
    ...kondisyonParts7,
    ...kondisyonParts8,
    ...kondisyonParts9,
    ...kondisyonParts10,
    ...kondisyonParts11,
    ...kondisyonParts12,
    ...kondisyonParts13,
    ...kondisyonParts14,
    ...kondisyonParts15],
}
