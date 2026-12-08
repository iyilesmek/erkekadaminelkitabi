import base from '../../savunma.js'
import { savunmaParts2 } from './parts2.js'
import { savunmaParts3 } from './parts3.js'
import { savunmaParts4 } from './parts4.js'
import { savunmaParts5 } from './parts5.js'
import { savunmaParts6 } from './parts6.js'
import { savunmaParts7 } from './parts7.js'
import { savunmaParts8 } from './parts8.js'
import { savunmaParts9 } from './parts9.js'
import { savunmaParts10 } from './parts10.js'
import { savunmaParts11 } from './parts11.js'
import { savunmaParts12 } from './parts12.js'
import { savunmaParts13 } from './parts13.js'
import { savunmaParts14 } from './parts14.js'
import { savunmaParts15 } from './parts15.js'
import { savunmaParts16 } from './parts16.js'
import { savunmaParts17 } from './parts17.js'
import { savunmaParts18 } from './parts18.js'
import { savunmaParts19 } from './parts19.js'
import { savunmaParts20 } from './parts20.js'
import { savunmaParts21 } from './parts21.js'
import { savunmaParts22 } from './parts22.js'
import { savunmaParts23 } from './parts23.js'

// Existing module content becomes "Bölüm 01"; new analytical chapters follow.
const intro = {
  id: 'savunma-genel',
  title: 'Savunma Sanayii: Neden ve Nasıl',
  kicker: 'Doktrin · Sanayi · Bağımlılık',
  intro:
    'Savunma sanayii, yalnızca silah üretmek değildir; bir ülkenin tehdit algısını, ittifaklarını, teknoloji tabanını ve ekonomisini birlikte yönetme kapasitesidir.',
  blocks: [
    {
      type: 'prose',
      paragraphs: [
        'Bir ülkenin savunma sanayii, önce tehdit algısıyla şekillenir. Coğrafya, komşular, ittifak üyeliği ve tarihsel deneyim; hangi platforma yatırım yapılacağını belirler. Türkiye için bu tablo, çok yönlü bir tehdit yelpazesi çizer: terörle mücadele, sınır güvenliği, deniz yetki alanları, hava savunma ve uzun vadeli teknoloji bağımsızlığı. SİHA ailesinin bu kadar hızlı gelişmesinin nedeni, tam olarak bu çok yönlü ihtiyaçtır.',
        'İkinci belirleyici, sanayi ekosistemidir. Bir savaş uçağı tek bir fabrikada üretilmez; binlerce tedarikçi, test altyapısı, yazılım ekibi ve sertifikasyon süreci gerekir. Türkiye’nin son yirmi yılda kurduğu ekosistem; ASELSAN (elektronik), TUSAŞ (hava platformları), Baykar (insansız sistemler), Roketsan (mühimmat), STM (deniz ve yazılım) gibi kurumların birlikte çalışmasıyla büyüdü.',
        'Üçüncü belirleyici, kritik alt sistem bağımlılığıdır. Motor, yarı iletken, bazı sensörler ve özel alaşımlar hâlâ dışa bağımlıdır. Bu bağımlılık, bir platformun “millî” sayılması için yeterli değildir; çünkü ihracat izinleri, yaptırımlar ve tedarik kesintileri doğrudan operasyonel kapasiteyi etkiler. KAAN’ın motor geliştirme programı, tam olarak bu boşluğu kapatmayı hedefler.',
        'Dördüncü belirleyici, ihracat ve ittifak yönetimidir. Savunma ihracatı, yalnızca ticari bir faaliyet değildir; siyasi bir araçtır. Bir ülkeye platform satmak, eğitim, bakım, mühimmat ve yazılım güncellemesiyle on yıllara yayılan bir ilişki kurmak demektir. Bu yüzden savunma sanayii, dış politikanın ayrılmaz bir parçasıdır.',
        'Beşinci belirleyici, insan kaynağıdır. Mühendis, teknisyen, pilot ve analist yetiştirmeden hiçbir platform kalıcı üstünlük sağlamaz. Türkiye’nin son yıllarda kurduğu teknik üniversiteler, savunma teknolojileri enstitüleri ve sanayi-üniversite iş birlikleri bu açığı kapatmaya yöneliktir.',
      ],
    },
    {
      type: 'cards',
      title: 'Savunma sanayiinin beş ayağı',
      columns: 2,
      items: [
        { icon: 'Target', title: 'Tehdit algısı', body: 'Coğrafya ve tarih, hangi platforma yatırım yapılacağını belirler. Tehdit analizi olmadan teknoloji seçimi rastgele olur.' },
        { icon: 'Layers', title: 'Sanayi ekosistemi', body: 'Tek platform değil, binlerce tedarikçi ve test altyapısı. Ekosistem olmadan üretim kırılgan kalır.' },
        { icon: 'ShieldAlert', title: 'Kritik bağımlılık', body: 'Motor, yarı iletken ve sensörler. Bağımlılık, “millî” iddiasını sınırlar; ihracat izinleri operasyonu etkiler.' },
        { icon: 'Globe2', title: 'İhracat ve ittifak', body: 'Satış, on yıllara yayılan bir ilişkidir: eğitim, bakım, mühimmat, yazılım. Dış politikanın aracıdır.' },
        { icon: 'GraduationCap', title: 'İnsan kaynağı', body: 'Mühendis, teknisyen, pilot ve analist. Platformu kalıcı üstünlüğe çeviren şey insandır.' },
        { icon: 'LineChart', title: 'Bütçe ve sürdürülebilirlik', body: 'Ar-Ge, üretim ve bakım maliyetleri. Bir platformun ömrü, bakım bütçesiyle sınırlıdır.' },
      ],
    },
    {
      type: 'table',
      title: 'Savunma projelerini okuma çerçevesi',
      columns: [
        { key: 'soru', label: 'Soru' },
        { key: 'neden', label: 'Neden önemli' },
      ],
      rows: [
        { soru: 'Hangi tehdide karşı?', neden: 'Platform, tehdit profiline göre tasarlanır.' },
        { soru: 'Hangi alt sistem yerli?', neden: 'Bağımlılık, operasyonel risk demektir.' },
        { soru: 'Hangi mühimmatla uyumlu?', neden: 'Platformun gücü, mühimmat çeşitliliğiyle ölçülür.' },
        { soru: 'Bakım ve eğitim nasıl?', neden: 'Ömür devri maliyeti, satın alma maliyetinden büyüktür.' },
        { soru: 'İhracat izni var mı?', neden: 'İhracat, programın sürdürülebilirliğini belirler.' },
      ],
    },
  ],
}

const doctrine = {
  id: 'doktrin-katman',
  title: 'Katmanlı Savunma ve Doktrin',
  kicker: 'Katman · Sensör · Komuta',
  intro:
    'Bir platform tek başına anlam taşımaz; bir katmanın parçası olarak anlam kazanır. Savunma, sistemlerin değil, sistemler arası ilişkilerin sanatıdır.',
  blocks: [
    {
      type: 'prose',
      paragraphs: [
        'Hava savunması, katmanlı savunmanın en net örneğidir. Çok kısa menzilli sistemler (KORKUT, HİSAR-A) nokta savunması yaparken, orta ve uzun menzilli sistemler (HİSAR-O/U, SİPER) bölge savunması kurar. Hiçbir sistem tek başına “her şeyi” durduramaz; katmanlar birbirini tamamlar.',
        'Sensör ağı, katmanların sinir sistemidir. Radar, erken uyarı, veri bağı ve komuta kontrol merkezi olmadan en iyi füze bile doğru hedefe gidemez. Bu yüzden modern savunmada “silah” kadar “sensör ve yazılım” belirleyicidir. ASELSAN’ın geliştirdiği radar ve komuta kontrol sistemleri, bu görünmez katmanın omurgasıdır.',
        'İnsansız sistemler, bu katmanlara yeni bir boyut ekler. SİHA’lar yalnızca vuruş aracı değil; keşif, gözetleme, hedef tespiti ve hasar değerlendirmesi yapan sensör düğümleridir. Bir SİHA’nın değeri, taşıdığı mühimmattan çok, sağladığı bilgi ve süreklilikten gelir.',
        'Deniz savunmasında katman, su üstü–su altı–hava üçlüsüdür. MİLGEM korvetleri, İ sınıfı fırkateynler, TCG Anadolu ve SİDA’lar; her biri farklı bir görev profilini karşılar. Sürü harekâtı (swarm), insansız platformların maliyet etkin kitle etkisini temsil eder.',
        'Kara savunmasında katman, tank–zırhlı araç–topçu–hava savunma dörtlüsüdür. Altay tankı tek başına değil, zırhlı muharebe aracı, topçu ateşi ve hava savunma şemsiyesiyle anlam kazanır. Bu yüzden “en iyi tank” sorusu yerine “en uyumlu sistem” sorusu sorulmalıdır.',
      ],
    },
    {
      type: 'table',
      title: 'Katmanlı hava savunma',
      columns: [
        { key: 'katman', label: 'Katman' },
        { key: 'menzil', label: 'Tipik menzil' },
        { key: 'ornek', label: 'Örnek sistemler' },
        { key: 'hedef', label: 'Hedef' },
      ],
      rows: [
        { katman: 'Çok kısa', menzil: '0–15 km', ornek: 'KORKUT, Stinger', hedef: 'İHA, helikopter, seyir füzesi' },
        { katman: 'Kısa', menzil: '15–40 km', ornek: 'HİSAR-A', hedef: 'Uçak, İHA' },
        { katman: 'Orta', menzil: '40–100 km', ornek: 'HİSAR-O', hedef: 'Uçak, seyir füzesi' },
        { katman: 'Uzun', menzil: '100+ km', ornek: 'SİPER, S-400, Patriot', hedef: 'Uçak, balistik füze' },
      ],
      note: 'Katmanlar arasında veri bağı ve komuta kontrol olmadan boşluklar oluşur; asıl mühendislik bu boşlukları kapatmaktır.',
    },
    {
      type: 'cards',
      title: 'Doktrin soruları',
      columns: 2,
      items: [
        { icon: 'Radar', title: 'Kim görüyor?', body: 'Sensör ağı, hedefi ne kadar erken ve doğru tespit ediyor? Erken tespit, tepki süresini belirler.' },
        { icon: 'Timer', title: 'Ne kadar hızlı?', body: 'Tespitten angajmana kadar geçen süre. Karar döngüsü, rakibinkinden kısa olmalıdır.' },
        { icon: 'Shield', title: 'Ne kadar dayanıklı?', body: 'Elektronik harp, karıştırma ve fiziksel saldırı altında sistem çalışmaya devam ediyor mu?' },
        { icon: 'Layers', title: 'Kim koordine ediyor?', body: 'Farklı platformlar aynı resmi görüyor mu? Ortak harekât resmi, katmanlı savunmanın ön koşuludur.' },
      ],
    },
  ],
}

const catalog = {
  id: 'platform-katalogu',
  title: 'Platform Kataloğu',
  kicker: 'Hava · Kara · Deniz · Mühimmat',
  intro: base.lead,
  blocks: base.blocks,
}

export default {
  lead:
    'Türk savunma sanayii projeleri ve dünya muadilleri; açık kaynak teknik parametrelerle, katmanlı savunma doktrini ve karşılaştırma tablolarıyla.',
  parts: [
        intro, catalog, doctrine,
    ...savunmaParts2,
    ...savunmaParts3,
    ...savunmaParts4,
    ...savunmaParts5,
    ...savunmaParts6,
    ...savunmaParts7,
    ...savunmaParts8,
    ...savunmaParts9,
    ...savunmaParts10,
    ...savunmaParts11,
    ...savunmaParts12,
    ...savunmaParts13,
    ...savunmaParts14,
    ...savunmaParts15,
    ...savunmaParts16,
    ...savunmaParts17,
    ...savunmaParts18,
    ...savunmaParts19,
    ...savunmaParts20,
    ...savunmaParts21,
    ...savunmaParts22,
    ...savunmaParts23],
}
