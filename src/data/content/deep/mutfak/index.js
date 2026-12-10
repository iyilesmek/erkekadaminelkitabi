import base from '../../mutfak.js'
import { mutfakParts2 } from './parts2.js'
import { mutfakParts3 } from './parts3.js'
import { mutfakParts4 } from './parts4.js'
import { mutfakParts5 } from './parts5.js'
import { mutfakParts6 } from './parts6.js'
import { mutfakParts7 } from './parts7.js'
import { mutfakParts8 } from './parts8.js'
import { mutfakParts9 } from './parts9.js'
import { mutfakParts10 } from './parts10.js'
import { mutfakParts11 } from './parts11.js'
import { mutfakParts12 } from './parts12.js'
import { mutfakParts13 } from './parts13.js'
import { mutfakParts14 } from './parts14.js'
import { mutfakParts15 } from './parts15.js'

const intro = {
  id: 'ates-bilimi',
  title: 'Ateş ve Isı Bilimi',
  kicker: 'Maillard · Isı · Zaman',
  intro:
    'İyi yemek, tarif değil ısı yönetimidir. Yüzey sıcaklığı, iç sıcaklık ve zaman; üç değişkeni kontrol eden aşçı, orta malzemeden iyi sonuç alır.',
  blocks: [
    {
      type: 'prose',
      paragraphs: [
        'Mühürleme, etin suyunu “içeride kilitlediği” için değil, Maillard reaksiyonuyla lezzet kabuğu oluşturduğu için yapılır. Etin yüzeyi kuru olmalıdır; nem varsa yüzey 100 °C’yi geçemez ve kahverengileşme olmaz. Bu yüzden kâğıt havluyla kurulama, mühürlemenin ilk adımıdır.',
        'Isı transferi üç yolla olur: iletim (tava–et), taşınım (fırın havası) ve ışınım (mangal). Döküm tava iletimde güçlüdür; fırın taşınımda dengelidir; mangal ışınımda yoğundur. Aynı et, farklı yöntemde farklı kabuk ve iç doku verir.',
        'İç sıcaklık, güvenliğin ve lezzetin ortak ölçüsüdür. Dana için az pişmiş 52–55 °C, orta 60–63 °C; kıymada güvenlik için 71 °C; kümes hayvanında 74 °C. Et termometresi, tahminden daha güvenilirdir. “Gözle anlarım” yaklaşımı, özellikle kalın kesimlerde yanıltır.',
        'Dinlendirme, pişirme kadar önemlidir. Et kesildiğinde sular dışarı akar; dinlendirme, suların liflere geri dağılmasını sağlar. Kalın kesimde 5–10 dakika, büyük parçada 15–20 dakika. Dinlenme sırasında iç sıcaklık 2–4 °C artar; hedefin biraz altında pişirmek gerekir.',
        'Bıçak becerisi, ısı kadar temeldir. Keskin bıçak, kör bıçaktan güvenlidir. Pinch grip (kıçtan kavrama) kontrolü artırır; diğer el “pençe” pozisyonunda parmak uçlarını içe kıvırır. Aynı boyut, eşit pişme demektir; bu yüzden doğrama, yemeğin yarısıdır.',
      ],
    },
    {
      type: 'cards',
      title: 'Dört ısı ilkesi',
      columns: 2,
      items: [
        { icon: 'Flame', title: 'Kuru yüzey', body: 'Nem varsa Maillard olmaz. Et ve sebzeyi pişirmeden önce kurula.' },
        { icon: 'Thermometer', title: 'İç sıcaklık', body: 'Güvenlik ve lezzet termometreyle ölçülür. Tahmin, kalın kesimde yanıltır.' },
        { icon: 'Timer', title: 'Dinlendirme', body: 'Suların dağılması için bekle. Dinlenme, pişirmenin son adımıdır.' },
        { icon: 'Scissors', title: 'Bıçak', body: 'Keskin bıçak güvenlidir. Aynı boyut, eşit pişme demektir.' },
      ],
    },
  ],
}

const coffee = {
  id: 'kahve-degiskenleri',
  title: 'Kahve: Oran, Öğütüm, Sıcaklık',
  kicker: 'V60 · French Press · Moka',
  intro:
    'Kahve, üç değişkenin dengesidir: oran, öğütüm ve sıcaklık. Oran bozulursa diğerlerini düzeltmek zordur.',
  blocks: [
    {
      type: 'table',
      title: 'Demleme referansları',
      columns: [
        { key: 'yontem', label: 'Yöntem' },
        { key: 'oran', label: 'Oran' },
        { key: 'ogutum', label: 'Öğütüm' },
        { key: 'sure', label: 'Süre' },
      ],
      rows: [
        { yontem: 'V60', oran: '1:16', ogutum: 'Orta–ince', sure: '2:30–3:00' },
        { yontem: 'French Press', oran: '1:15', ogutum: 'Kalın', sure: '4:00' },
        { yontem: 'Moka Pot', oran: '1:10', ogutum: 'İnce–orta', sure: '3–5 dk' },
        { yontem: 'Espresso', oran: '1:2', ogutum: 'Çok ince', sure: '25–30 sn' },
        { yontem: 'Cold brew', oran: '1:8', ogutum: 'Kalın', sure: '12–18 saat' },
      ],
      note: 'Oranlar başlangıç referansıdır; kavurma derecesi ve tazeliğe göre ayarlanır.',
    },
    {
      type: 'prose',
      title: 'Tat ayarı',
      paragraphs: [
        'Ekşi ve tuzlu tat, genellikle az demlenmiş veya iri öğütülmüş kahveyi işaret eder. Acı ve yanık tat ise fazla demlenmiş veya ince öğütülmüş kahveyi. Ayar yaparken önce öğütümü, sonra süreyi, en son oranı değiştir.',
        'Su sıcaklığı 90–96 °C arasında olmalıdır. Kaynar su, acı ve yanık tatları çıkarır. Filtre kahvede blooming (30 saniye ön ıslatma), kahvenin gazını salmasını sağlar; bu adım atlanırsa tat dengesiz olur.',
        'Tazelik belirleyicidir. Kahve öğütüldükten sonra hızla aromasını kaybeder; öğütmeyi demlemeden hemen önce yap. Çekirdeği hava almayan kapta, serin ve karanlık yerde sakla. Kavurma tarihi, son kullanma tarihinden daha önemlidir.',
      ],
    },
  ],
}

export default {
  lead:
    'Et kesim bölgeleri, döküm tava mühürleme, mangal ısı kontrolü, et dinlendirme, bıçak teknikleri, 15 yüksek proteinli tarif ve V60/French Press/Moka oranları.',
  parts: [
    intro,
    { id: 'et-mutfak-kahve', title: 'Et, Mutfak ve Kahve', kicker: 'Kesim · Tarif · Demleme', intro: 'Altı et bölgesi, mühürleme, on beş tarif ve üç demleme yöntemi.', blocks: base.blocks },
    coffee,
    ...mutfakParts2,
    ...mutfakParts3,
    ...mutfakParts4,
    ...mutfakParts5,
    ...mutfakParts6,
    ...mutfakParts7,
    ...mutfakParts8,
    ...mutfakParts9,
    ...mutfakParts10,
    ...mutfakParts11,
    ...mutfakParts12,
    ...mutfakParts13,
    ...mutfakParts14,
    ...mutfakParts15],
}
