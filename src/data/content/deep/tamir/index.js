import base from '../../tamir.js'
import { tamirParts2 } from './parts2.js'
import { tamirParts3 } from './parts3.js'
import { tamirParts4 } from './parts4.js'
import { tamirParts5 } from './parts5.js'
import { tamirParts6 } from './parts6.js'
import { tamirParts7 } from './parts7.js'
import { tamirParts8 } from './parts8.js'
import { tamirParts9 } from './parts9.js'
import { tamirParts10 } from './parts10.js'
import { tamirParts11 } from './parts11.js'
import { tamirParts12 } from './parts12.js'
import { tamirParts13 } from './parts13.js'
import { tamirParts14 } from './parts14.js'
import { tamirParts15 } from './parts15.js'
import { tamirParts16 } from './parts16.js'
import { tamirParts17 } from './parts17.js'
import { tamirParts18 } from './parts18.js'

const intro = {
  id: 'ev-ustaligi',
  title: 'Ev Ustalığı: Zihniyet ve Güvenlik',
  kicker: 'Yaklaşım · Risk · Alet',
  intro:
    'Evde tamir, el becerisinden önce bir zihniyet işidir: işi anlamak, riski ölçmek, doğru aleti seçmek ve gerektiğinde durmayı bilmek.',
  blocks: [
    {
      type: 'prose',
      paragraphs: [
        'Tesisat, elektrik ve duvar işleri; üçü de “görünen belirti” ile “gerçek neden” arasındaki farkı öğretir. Musluğun altındaki su, her zaman musluktan gelmez; bazen bağlantı rekorundan, bazen borudan, bazen yalıtımdan. Usta, belirtiyi değil nedeni arar. Bu, “semptom değil, örüntü” yaklaşımının teknik karşılığıdır.',
        'Elektrikte en tehlikeli an, “kapattım herhalde” anıdır. Sigortayı kapatmak, gerilimsizliği kanıtlamaz. Kontrol kalemi veya multimetre, bu şüphenin tek ilacıdır. Bu yüzden elektrik işi, cesaret değil, teyit işidir. Her adımda “emin miyim?” sorusu, hayat kurtarır.',
        'Tesisatta en sık hata, aşırı sıkmadır. Rekoru “biraz daha sıkayım” düşüncesi, contayı keser ve sızıntıyı büyütür. Doğru tork, dişe zarar vermeden sızdırmazlık sağlayan torktur. Bu, ölçülü güç kavramıdır; dövüşte de, tamirde de geçerlidir.',
        'Boyada başarı, %70 hazırlık, %30 boyadır. Maskeleme, zımpara, astar ve temizlik atlanırsa, en pahalı boya bile kötü sonuç verir. Ustalık, görünmeyen hazırlıkta saklıdır. Aynı şekilde, bir işin kalitesi, iş bittikten sonra değil, işe başlamadan önce belirlenir.',
        'Takım çantası, bir erkeğin “sahada ne yapabileceğini” belirleyen somut sınırdır. Eksik alet, işi değil, malzemeyi bozar. Bu yüzden çekirdek set; ölçme, sıkma, kesme, delme ve güvenlik olmak üzere beş işlevi kapsamalıdır. Gerisi, ihtiyaca göre eklenir.',
      ],
    },
    {
      type: 'cards',
      title: 'Dört zihniyet ilkesi',
      columns: 2,
      items: [
        { icon: 'Search', title: 'Nedeni ara', body: 'Belirtiyi değil, kaynağı bul. Suyun nereden geldiğini görmeden müdahale etme.' },
        { icon: 'ShieldAlert', title: 'Teyit et', body: '“Kapattım” yetmez; “kapalı olduğunu doğruladım” gerekir. Kontrol kalemi, şüphenin ilacıdır.' },
        { icon: 'Scale', title: 'Ölçülü güç', body: 'Aşırı sıkma contayı keser. Doğru tork, sızdırmazlık sağlayan en az güçtür.' },
        { icon: 'Timer', title: 'Hazırlık', body: 'İşin kalitesi başlamadan önce belirlenir. Maskeleme, astar ve malzeme hazırlığı atlanmaz.' },
      ],
    },
    {
      type: 'table',
      title: 'Risk haritası',
      columns: [
        { key: 'is', label: 'İş' },
        { key: 'risk', label: 'Ana risk' },
        { key: 'kural', label: 'Temel kural' },
      ],
      rows: [
        { is: 'Elektrik', risk: 'Elektrik çarpması, yangın', kural: 'Sigorta + gerilimsizlik testi' },
        { is: 'Tesisat', risk: 'Su basması, küf', kural: 'Ana vana + basınç boşaltma' },
        { is: 'Gaz', risk: 'Patlama, zehirlenme', kural: 'Müdahale etme; vanayı kapat, 187’yi ara' },
        { is: 'Taşıyıcı duvar', risk: 'Yapısal hasar', kural: 'Uzman değerlendirmesi olmadan delme' },
        { is: 'Yüksekte çalışma', risk: 'Düşme', kural: 'Sağlam merdiven, denge, ikinci kişi' },
      ],
      note: 'Bu işlerin bir kısmı yetkinlik sınırını aşar. Ustaya ödeme, kazadan sonraki maliyetten her zaman düşüktür.',
    },
  ],
}

const diagnosis = {
  id: 'ariza-teshisi',
  title: 'Arıza Teşhisi: Belirtiden Nedene',
  kicker: 'Teşhis · Test · Karar',
  intro:
    'Usta ile acemi arasındaki fark, alet sayısı değil, teşhis sırasıdır. Doğru soru, doğru testi; doğru test, doğru müdahaleyi getirir.',
  blocks: [
    {
      type: 'steps',
      title: 'Beş adımlı teşhis',
      intro: 'Her arızada aynı sıra izlenir. Adımları atlamak, yanlış parçayı değiştirmekle sonuçlanır.',
      items: [
        {
          title: 'Belirtiyi tanımla',
          subtitle: 'Ne, nerede, ne zaman?',
          level: 'Temel',
          steps: [
            'Belirtiyi tek cümleyle yaz: “musluk altından sürekli damlıyor”.',
            'Ne zaman başladığını ve hangi koşulda arttığını not et.',
            'Benzer belirtilerin başka yerde olup olmadığını kontrol et.',
          ],
        },
        {
          title: 'Olası nedenleri sırala',
          subtitle: 'En basitten karmaşığa',
          level: 'Temel',
          steps: [
            'En sık ve en ucuz nedenle başla: conta, rekor, tıkaç.',
            'Her neden için tek bir doğrulama testi belirle.',
            'Test sonucu görmeden parça değiştirme.',
          ],
        },
        {
          title: 'Testi yap',
          subtitle: 'Tek değişken',
          level: 'Orta',
          steps: [
            'Aynı anda birden fazla değişkeni değiştirme.',
            'Test öncesi ve sonrası durumu fotoğrafla.',
            'Sonuç belirsizse testi tekrarla.',
          ],
        },
        {
          title: 'Müdahale et',
          subtitle: 'Doğru parça, doğru tork',
          level: 'Orta',
          steps: [
            'Doğru parçayı ve contayı kullan.',
            'Torku ölçülü uygula; aşırı sıkma yeni arıza üretir.',
            'Müdahale sonrası 24 saat kontrol et.',
          ],
        },
        {
          title: 'Doğrula ve belgele',
          subtitle: 'Kalıcı çözüm',
          level: 'Orta',
          steps: [
            'Aynı belirtinin tekrarlamadığını kontrol et.',
            'Yapılan işi ve kullanılan parçayı not et.',
            'Tekrarlayan arızada kök nedeni araştır.',
          ],
          note: 'Tekrarlayan arıza, yanlış teşhisin en açık kanıtıdır.',
        },
      ],
    },
    {
      type: 'table',
      title: 'Sık arızalar ve ilk test',
      columns: [
        { key: 'belirti', label: 'Belirti' },
        { key: 'olasi', label: 'Olası neden' },
        { key: 'test', label: 'İlk test' },
      ],
      rows: [
        { belirti: 'Musluk damlıyor', olasi: 'Conta / kartuş', test: 'Musluğu kapat, damlama sürüyor mu?' },
        { belirti: 'Sifon sürekli akıyor', olasi: 'Flapper / şamandıra', test: 'Su seviyesi yükseliyor mu?' },
        { belirti: 'Sigorta atıyor', olasi: 'Kaçak / kısa devre / aşırı yük', test: 'Cihazları çıkar, tekrar dene' },
        { belirti: 'Priz çalışmıyor', olasi: 'Bağlantı / sigorta', test: 'Başka prizde dene, panoyu kontrol et' },
        { belirti: 'Duvar nemli', olasi: 'Tesisat / yoğuşma', test: 'Sayaç dönüyor mu? 24 saat izle' },
      ],
    },
    {
      type: 'callout',
      tone: 'warning',
      title: 'Durma eşiği',
      body:
        'Gaz kokusu, panoda yanık izi, sürekli atan sigorta, taşıyıcı duvarda büyük delik, ana su hattı patlaması ve çatı akıntısında kendin müdahale etme. Bu işler can ve mülk güvenliği açısından uzmanlık gerektirir. Doğru karar, bazen “durup usta çağırmak”tır.',
    },
  ],
}

export default {
  lead:
    'Tesisat, elektrik, boya-alçı ve takım çantası. Her konu için gerekli aletler, güvenlik uyarıları, adım adım rehber, sık hatalar ve arıza teşhisi.',
  parts: [
        intro,
    { id: 'rehberler', title: 'Adım Adım Rehberler', kicker: 'Tesisat · Elektrik · Boya', intro: 'Dört disiplinin uygulama rehberleri; alet, güvenlik, adım ve hata notlarıyla.', blocks: base.blocks },
    diagnosis,
    ...tamirParts2,
    ...tamirParts3,
    ...tamirParts4,
    ...tamirParts5,
    ...tamirParts6,
    ...tamirParts7,
    ...tamirParts8,
    ...tamirParts9,
    ...tamirParts10,
    ...tamirParts11,
    ...tamirParts12,
    ...tamirParts13,
    ...tamirParts14,
    ...tamirParts15,
    ...tamirParts16,
    ...tamirParts17,
    ...tamirParts18],
}
