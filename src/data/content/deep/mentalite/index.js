import base from '../../mentalite.js'
import { mentaliteParts2 } from './parts2.js'
import { mentaliteParts3 } from './parts3.js'
import { mentaliteParts4 } from './parts4.js'
import { mentaliteParts5 } from './parts5.js'
import { mentaliteParts6 } from './parts6.js'
import { mentaliteParts7 } from './parts7.js'
import { mentaliteParts8 } from './parts8.js'
import { mentaliteParts9 } from './parts9.js'
import { mentaliteParts10 } from './parts10.js'
import { mentaliteParts11 } from './parts11.js'
import { mentaliteParts12 } from './parts12.js'
import { mentaliteParts13 } from './parts13.js'
import { mentaliteParts14 } from './parts14.js'
import { mentaliteParts15 } from './parts15.js'
import { mentaliteParts16 } from './parts16.js'

const intro = {
  id: 'stoa-pratigi',
  title: 'Stoa: Teori Değil, Günlük Pratik',
  kicker: 'Kontrol · Yargı · Alışkanlık',
  intro:
    'Stoacılık, duyguları yok saymak değil, yargı ile gerçeği ayırmaktır. Felsefe, okunacak değil, her gün uygulanacak bir disiplindir.',
  blocks: [
    {
      type: 'prose',
      paragraphs: [
        'Stoacılığın çekirdeği, kontrol ayrımıdır: kontrolümüzde olan (düşünce, niyet, davranış) ile olmayan (sonuç, başkalarının görüşü, geçmiş) arasındaki fark. Bu ayrım, enerjiyi doğru yere yönlendirir. Öfke ve kaygı, çoğu zaman kontrol edilemez olanı kontrol etmeye çalışmaktan doğar.',
        'İkinci çekirdek, yargının rolüdür. Epiktetos’a göre bizi rahatsız eden olaylar değil, olaylar hakkındaki düşüncelerimizdir. Bu, olayları küçümsemek değil, tepki ile gerçek arasına bir alan koymaktır. Bu alan, seçim özgürlüğünün yeridir.',
        'Üçüncü çekirdek, memento mori’dir. Ölümü hatırlamak, depresyon değil, öncelik disiplinidir. Bugün yapılması gerekeni ertelemek, yarının garantisi varmış gibi davranmaktır. Sabah “bugün gerçekten ne önemli?” sorusu, bu disiplinin başlangıcıdır.',
        'Dördüncü çekirdek, gönüllü zorluktur. Ara sıra konfordan vazgeçmek, konforun garantili olmadığını hatırlatır ve dayanıklılığı artırır. Amaç kendine eziyet değil, esneklik kazanmaktır.',
        'Beşinci çekirdek, akşam muhasebesidir. Gün sonunda üç soru: Ne iyi yaptım? Nerede kontrolümü kaybettim? Yarın neyi farklı yapacağım? Marcus Aurelius’un Düşünceler’i, bu tür bir öz muhasebenin ürünüdür.',
      ],
    },
    {
      type: 'cards',
      title: 'Beş pratik',
      columns: 2,
      items: [
        { icon: 'Scale', title: 'Kontrol ayrımı', body: 'İki liste: kontrolümde olanlar ve olmayanlar. Enerji yalnızca ilkine.' },
        { icon: 'Eye', title: 'Yargı', body: 'Olay ile tepki arasına alan koy. Rahatsızlık çoğu zaman yargıdan gelir.' },
        { icon: 'Clock', title: 'Memento mori', body: 'Ölümü hatırla, önceliği netleştir. Erteleme, yarının garantisi sanısıdır.' },
        { icon: 'Dumbbell', title: 'Gönüllü zorluk', body: 'Ara sıra konfordan vazgeç. Amaç eziyet değil, dayanıklılık.' },
        { icon: 'BookOpen', title: 'Akşam muhasebesi', body: 'Üç soru: iyi ne yaptım, nerede kaybettim, yarın ne farklı?' },
      ],
    },
  ],
}

const leadership = {
  id: 'liderlik-vakalari',
  title: 'Liderlik: Kriz Anında Karar',
  kicker: 'Vaka · Karar · Sorumluluk',
  intro:
    'Liderlik, sakin günlerde değil, belirsizlik ve baskı altında verilen kararlarda görülür. Aşağıdaki vakalar, karar mekanizmasını inceler.',
  blocks: [
    {
      type: 'table',
      title: 'Kriz karar çerçevesi',
      columns: [
        { key: 'adim', label: 'Adım' },
        { key: 'soru', label: 'Soru' },
        { key: 'cikti', label: 'Çıktı' },
      ],
      rows: [
        { adim: '1 · Dur', soru: 'Şu an gerçekten ne oluyor?', cikti: 'Doğrulanmış durum özeti' },
        { adim: '2 · Ayrıştır', soru: 'Kontrolümde olan / olmayan ne?', cikti: 'İki liste' },
        { adim: '3 · Hedef', soru: 'Başarı 24 saat ve 1 ay sonra neye benzer?', cikti: 'Net hedef cümlesi' },
        { adim: '4 · Seçenek', soru: 'En az üç seçenek nedir?', cikti: 'Alternatifler ve riskleri' },
        { adim: '5 · Danış', soru: 'Kimin bilgisi eksik?', cikti: 'Hızlı danışma listesi' },
        { adim: '6 · Karar', soru: 'Hangi seçenek hedefe en düşük maliyetle götürür?', cikti: 'Karar ve gerekçe' },
        { adim: '7 · İletişim', soru: 'Kimi, ne zaman, nasıl bilgilendireceğim?', cikti: 'Tek mesaj, tek kanal' },
      ],
      note: 'Kriz anında mükemmel karar yoktur; zamanında ve açıklanabilir karar vardır.',
    },
    {
      type: 'prose',
      title: 'Üç ortak örüntü',
      paragraphs: [
        'Tarihsel liderlik vakalarında üç ortak örüntü görülür. Birincisi, net hedef: Atatürk’ün “tam bağımsızlık” hedefi, dağınık direnişi merkezî bir stratejiye bağladı. Hedef net değilse, kaynak ne kadar bol olursa olsun dağılır.',
        'İkinci örüntü, lojistik ve bilgi yönetimidir. Hannibal’ın Alpleri aşması taktik dehaydı; ama lojistiği sürdürememesi stratejik zaferi engelledi. Cengiz Han’ın haberleşme ağı, at sayısından daha belirleyiciydi. Bilgi akışı, karar kalitesini belirler.',
        'Üçüncü örüntü, sorumluluk ve moral yönetimidir. Eisenhower, Normandiya’da farklı ülke ve kişilikleri tek plan altında yönetti; sorumluluğu üstlendi, başarıyı paylaştırdı. Mandela, 27 yıl hapisten sonra intikam değil uzlaşma stratejisini seçti. Liderlik, kazanmak kadar birleştirmeyi de gerektirir.',
      ],
    },
    {
      type: 'callout',
      tone: 'info',
      title: 'Liderlik bir unvan değildir',
      body:
        'Liderlik, bulunduğun yerde sorumluluk almaktır. Bir ekibi, bir aileyi veya yalnızca kendini yönetmek aynı çekirdeğe dayanır: net hedef, doğru bilgi, sakin karar, tutarlı iletişim ve sonuçtan sorumluluk. Tarih, unvanı değil, kriz anındaki davranışı hatırlar.',
    },
  ],
}

export default {
  lead:
    'Marcus Aurelius, Seneca ve Epiktetos’un öğretilerini modern iş, stres ve öfke yönetimine uyarla; liderlerin kriz anındaki karar mekanizmalarını incele.',
  parts: [
    intro,
    { id: 'stoa-ve-liderlik', title: 'Stoa ve Liderlik', kicker: 'Yedi pratik · Sekiz lider', intro: 'Yedi stoacı pratik, üç usta, sekiz lider analizi ve günlük rutin.', blocks: base.blocks },
    leadership,
    ...mentaliteParts2,
    ...mentaliteParts3,
    ...mentaliteParts4,
    ...mentaliteParts5,
    ...mentaliteParts6,
    ...mentaliteParts7,
    ...mentaliteParts8,
    ...mentaliteParts9,
    ...mentaliteParts10,
    ...mentaliteParts11,
    ...mentaliteParts12,
    ...mentaliteParts13,
    ...mentaliteParts14,
    ...mentaliteParts15,
    ...mentaliteParts16],
}
