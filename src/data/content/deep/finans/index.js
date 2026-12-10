import base from '../../finans.js'
import { finansParts2 } from './parts2.js'
import { finansParts3 } from './parts3.js'
import { finansParts4 } from './parts4.js'
import { finansParts5 } from './parts5.js'
import { finansParts6 } from './parts6.js'
import { finansParts7 } from './parts7.js'
import { finansParts8 } from './parts8.js'
import { finansParts9 } from './parts9.js'
import { finansParts10 } from './parts10.js'
import { finansParts11 } from './parts11.js'
import { finansParts12 } from './parts12.js'
import { finansParts13 } from './parts13.js'
import { finansParts23 } from './parts23.js'
import { finansParts24 } from './parts24.js'
import { finansParts25 } from './parts25.js'
import { finansParts26 } from './parts26.js'
import { finansParts20 } from './parts20.js'
import { finansParts21 } from './parts21.js'
import { finansParts22 } from './parts22.js'

const intro = {
  id: 'para-zihniyeti',
  title: 'Para Zihniyeti: Karar, Risk ve Disiplin',
  kicker: 'Davranış · Risk · Disiplin',
  intro:
    'Finansal okuryazarlık, formül ezberi değil, karar disiplinidir. Piyasa matematik kadar psikoloji de işidir.',
  blocks: [
    {
      type: 'prose',
      paragraphs: [
        'Yatırımın en büyük düşmanı, bilgi eksikliği değil, davranışsal hatadır. Panik satışı, aşırı güven, kayıptan kaçınma ve sürü psikolojisi; en iyi stratejiyi bile bozar. Bu yüzden ilk adım, kendi risk profilinizi dürüstçe tanımaktır: %30 düşüşte ne yaparsınız? Cevap “satmam” ise, portföyünüz buna uygun mu?',
        'İkinci adım, hedefi netleştirmektir. “Zengin olmak” bir hedef değil, bir dilektir. Hedef; “5 yıl sonra peşinatsız ev için 1 milyon TL” gibi ölçülebilir olmalıdır. Vade, hedefin en belirleyici parçasıdır: kısa vadeli para likit ve düşük riskli olmalı; uzun vadeli para oynaklığa dayanabilir.',
        'Üçüncü adım, maliyet disiplinidir. Komisyon, fon gideri ve gereksiz işlem; uzun vadede getirinin sessiz katilidir. Yıllık %1 ek maliyet, 20 yılda ciddi bir fark yaratır. Bu yüzden “ne alacağım” sorusundan önce “ne kadar ödeyeceğim” sorusu gelir.',
        'Dördüncü adım, otomasyondur. İrade yerine sistem kurun: maaş gelir gelmez birikim ve yatırım payını otomatik ayırın. “Ay sonunda kalanı biriktiririm” yaklaşımı neredeyse hiç işlemez; çünkü harcama, gelire göre ayarlanır.',
        'Beşinci adım, sigortadır. Sağlık, hayat ve konut sigortası; yatırım değil, koruma aracıdır. Büyük bir sağlık gideri, yılların birikimini tek seferde silebilir. Koruma katmanı olmadan büyüme katmanı kırılgandır.',
      ],
    },
    {
      type: 'cards',
      title: 'Beş finansal disiplin',
      columns: 2,
      items: [
        { icon: 'Brain', title: 'Davranış', body: 'Panik, aşırı güven ve sürü psikolojisi. Strateji kadar psikoloji de yönetilir.' },
        { icon: 'Target', title: 'Hedef', body: 'Ölçülebilir hedef ve vade. “Zengin olmak” değil, “5 yılda şu tutar”.' },
        { icon: 'Percent', title: 'Maliyet', body: 'Komisyon, fon gideri, gereksiz işlem. Küçük maliyetler uzun vadede büyür.' },
        { icon: 'RotateCcw', title: 'Otomasyon', body: 'İrade yerine sistem. Gelir gelir gelmez birikim payını ayır.' },
        { icon: 'Shield', title: 'Koruma', body: 'Sigorta, acil fon. Büyüme katmanı, koruma katmanı olmadan kırılgandır.' },
        { icon: 'Scale', title: 'Denge', body: 'Risk-getiri-likidite üçgeni. Her araç farklı bir denge sunar.' },
      ],
    },
  ],
}

const portfolio = {
  id: 'portfoy-senaryolari',
  title: 'Portföy Senaryoları',
  kicker: 'Profil · Dağılım · Yeniden dengeleme',
  intro:
    'Portföy, tek bir “doğru” cevap değil, kişiye ve vadeye göre değişen bir denge sorunudur. Aşağıdaki senaryolar birer çerçevedir, tavsiye değildir.',
  blocks: [
    {
      type: 'table',
      title: 'Üç profil, üç dağılım',
      columns: [
        { key: 'profil', label: 'Profil' },
        { key: 'vade', label: 'Vade' },
        { key: 'dagitim', label: 'Örnek dağılım' },
        { key: 'not', label: 'Not' },
      ],
      rows: [
        { profil: 'Temkinli', vade: '0–3 yıl', dagitim: 'Mevduat/DİBS ağırlıklı, az hisse', not: 'Amaç anaparanın korunması.' },
        { profil: 'Dengeli', vade: '3–7 yıl', dagitim: 'Hisse + borçlanma + altın', not: 'Oynaklık kabul edilir, çeşitlendirme şart.' },
        { profil: 'Büyüme', vade: '7+ yıl', dagitim: 'Hisse/fon ağırlıklı, uydu varlıklar', not: 'Kısa vadeli düşüşe dayanıklılık gerekir.' },
      ],
      note: 'Yüzdeler kişiye göre değişir; bu tablo bir başlangıç çerçevesidir. Vergi ve enflasyon hesaba katılmalıdır.',
    },
    {
      type: 'prose',
      title: 'Yeniden dengeleme',
      paragraphs: [
        'Portföy dağılımı, zamanla piyasa hareketleriyle kayar. Yükselen varlık sınıfı portföyde fazla ağırlık kazanır; bu da riski artırır. Yeniden dengeleme, hedef ağırlıklara geri dönme işlemidir.',
        'İki yöntem vardır: takvimle (örneğin yılda bir) veya eşikle (ağırlık %5’ten fazla sapınca). Takvim yöntemi basit ve disiplinlidir; eşik yöntemi daha duyarlıdır ama daha çok işlem gerektirir.',
        'Yeniden dengeleme, duygusal olarak zordur; çünkü “iyi giden” varlıktan satıp “kötü giden” varlıktan almayı gerektirir. Oysa bu, riski kontrol altında tutmanın en sistematik yoludur. Disiplin, tam burada devreye girer.',
      ],
    },
    {
      type: 'calculator',
      title: 'Bileşik getiri hesaplayıcı',
      intro: 'Aylık ek yatırım ve yıllık getiri varsayımıyla vade sonu tahminini hesapla. Sonuç nominaldir; enflasyon ve vergi hariçtir.',
      kind: 'compound',
    },
  ],
}

export default {
  lead:
    'Yatırım araçları, enflasyondan korunma, maaş/araç/ev pazarlığı, girişimcilik ve bütçe. İnteraktif bileşik getiri ve bütçe hesaplayıcılarıyla.',
  parts: [
    intro,
    { id: 'yatirim-ve-pazarlik', title: 'Yatırım, Pazarlık ve Kariyer', kicker: 'Araçlar · Taktik · Bütçe', intro: 'Altı yatırım aracı, dokuz pazarlık taktiği, girişimcilik ve bütçe.', blocks: base.blocks },
    portfolio,
    ...finansParts2,
    ...finansParts3,
    ...finansParts4,
    ...finansParts5,
    ...finansParts6,
    ...finansParts7,
    ...finansParts8,
    ...finansParts9,
    ...finansParts10,
    ...finansParts11,
    ...finansParts12,
    ...finansParts13,
    ...finansParts20,
    ...finansParts21,
    ...finansParts22,
    ...finansParts23,
    ...finansParts24,
    ...finansParts25,
    ...finansParts26],
}
