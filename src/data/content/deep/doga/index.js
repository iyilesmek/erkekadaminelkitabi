import base from '../../doga.js'
import { dogaParts2 } from './parts2.js'
import { dogaParts3 } from './parts3.js'
import { dogaParts4 } from './parts4.js'
import { dogaParts5 } from './parts5.js'
import { dogaParts6 } from './parts6.js'
import { dogaParts7 } from './parts7.js'
import { dogaParts8 } from './parts8.js'
import { dogaParts9 } from './parts9.js'
import { dogaParts20 } from './parts20.js'
import { dogaParts21 } from './parts21.js'
import { dogaParts22 } from './parts22.js'
import { dogaParts23 } from './parts23.js'
import { dogaParts24 } from './parts24.js'
import { dogaParts30 } from './parts30.js'
import { dogaParts31 } from './parts31.js'
import { dogaParts32 } from './parts32.js'
import { dogaParts33 } from './parts33.js'
import { dogaParts34 } from './parts34.js'
import { dogaParts35 } from './parts35.js'

const intro = {
  id: 'saha-zihniyeti',
  title: 'Saha Zihniyeti: Risk, Öncelik, Karar',
  kicker: 'Öncelik · Risk · Hazırlık',
  intro:
    'Doğada hayatta kalma, kahramanlık değil, öncelik sırasıdır. Panik enerji yakar; sıra korur.',
  blocks: [
    {
      type: 'prose',
      paragraphs: [
        'Hayatta kalma öncelikleri sabittir: barınak ve ısı, su, ateş, işaret. Bu sıralama keyfi değildir; hipotermi saatler içinde, susuzluk günler içinde, açlık haftalar içinde öldürür. Sıralamayı bozan panik, enerjiyi ve zamanı tüketir.',
        'Risk yönetimi, doğaya çıkmadan başlar. Hava tahmini, rota planı, dönüş saati ve acil iletişim planı; dört temel hazırlıktır. “Bir şey olmaz” cümlesi, doğada en pahalı cümledir. Hazırlık, korkaklık değil, sorumluluktur.',
        'Ekipman, yeteneğin yerini tutmaz. En pahalı bıçak, bilgi eksikliğini kapatmaz. Bu yüzden ekipman seçimi, ihtiyaç analiziyle başlar: hangi iklim, kaç gün, kaç kişi, hangi arazi? Cevap netleşmeden alışveriş yapılmaz.',
        'Doğada karar, bilgi eksikliğiyle verilir. Hava değişebilir, patika kapanabilir, yaralanma olabilir. Bu yüzden “kesin plan” değil, “esnek plan” gerekir. Alternatif rota, dönüş noktası ve vazgeçme eşiği önceden belirlenir.',
        'Son ilke, iz bırakmamaktır. Kamp yaptığın yeri geldiğinden daha iyi bırak. Ateş çukurını kapat, çöpünü taşı, canlı ağaç kesme. Doğa bir sahne değil, evdir; evi korumak, orada kalmayı sürdürmenin tek yoludur.',
      ],
    },
    {
      type: 'cards',
      title: 'Dört hazırlık',
      columns: 2,
      items: [
        { icon: 'Cloud', title: 'Hava', body: 'Tahmin, rüzgâr ve sıcaklık. Islaklık + rüzgâr + soğuk üçlüsü en sık ölüm nedenidir.' },
        { icon: 'MapPin', title: 'Rota', body: 'Harita, pusula, alternatif dönüş. Patika kapanabilir; plan esnek olmalı.' },
        { icon: 'Clock', title: 'Süre', body: 'Dönüş saati ve gün ışığı payı. Gece yürüme, riski katlar.' },
        { icon: 'Users', title: 'İletişim', body: 'Nereye gittiğini birine söyle. Acil durumda 112 ve konum bilgisi.' },
      ],
    },
    {
      type: 'table',
      title: 'Öncelik matrisi',
      columns: [
        { key: 'ihtiyac', label: 'İhtiyaç' },
        { key: 'sure', label: 'Kritik süre' },
        { key: 'belirti', label: 'Yokluğunda' },
      ],
      rows: [
        { ihtiyac: 'Barınak / ısı', sure: 'Saatler', belirti: 'Hipotermi, bilinç kaybı' },
        { ihtiyac: 'Su', sure: 'Günler', belirti: 'Dehidrasyon, baş ağrısı, bilinç bulanıklığı' },
        { ihtiyac: 'Ateş', sure: 'Saatler–günler', belirti: 'Isı kaybı, su arıtamama, moral çöküşü' },
        { ihtiyac: 'İşaret', sure: 'Değişken', belirti: 'Kurtarma gecikmesi' },
      ],
    },
  ],
}

const medical = {
  id: 'saha-sagligi',
  title: 'Saha Sağlığı ve Acil Müdahale',
  kicker: 'Yaralanma · Isı · Su',
  intro:
    'Doğada tıbbi yardım gecikir. Bu yüzden temel müdahale bilgisi, ekipman kadar hayatidir.',
  blocks: [
    {
      type: 'steps',
      title: 'Sahada üç acil durum',
      intro: 'Aşağıdaki adımlar temel bilgilendirmedir; sertifikalı ilk yardım eğitimi esastır.',
      items: [
        {
          title: 'Kanama',
          subtitle: 'Doğrudan baskı',
          level: 'Acil',
          steps: [
            'Eldiven giy; yoksa temiz bez kullan.',
            'Yaraya doğrudan baskı uygula, 5–10 dk bırakma.',
            'Kanama durmuyorsa turnike; saat not et.',
            '112’yi ara, kişiyi sıcak tut.',
          ],
        },
        {
          title: 'Hipotermi',
          subtitle: 'Isı kaybı',
          level: 'Acil',
          steps: [
            'Islak giysileri çıkar, kuru ve sıcak katman ekle.',
            'Rüzgârdan korun, barınak kur.',
            'Ilık içecek ver (bilinç açıksa); alkol verme.',
            'Bilinç bulanıklığı varsa acil tahliye.',
          ],
        },
        {
          title: 'Isı çarpması',
          subtitle: 'Aşırı ısınma',
          level: 'Acil',
          steps: [
            'Gölgeye al, giysileri gevşet.',
            'Su ve ıslak bezle soğut; fan varsa kullan.',
            'Bilinç bulanıklığı, kusma veya ateş varsa acil.',
            'Tuz ve sıvı dengesini gözet.',
          ],
        },
      ],
    },
    {
      type: 'callout',
      tone: 'warning',
      title: 'Su güvenliği',
      body:
        'Doğada su berrak olsa bile patojen içerebilir. Tek yöntem yeterli değildir; kaynatma + filtre veya kimyasal arıtma birlikte kullanılmalıdır. Bulanık suyu önce bezle süz. Kaynatma en güvenilir yöntemdir (1 dk; 2.000 m üzerinde 3 dk).',
    },
  ],
}

export default {
  lead:
    'Bushcraft, kamp ekipmanı, bıçak-balta, pusula-harita ve 72 saat deprem protokolü. Saha zihniyeti, acil müdahale ve interaktif ekipman listesiyle.',
  parts: [
        intro,
    { id: 'bushcraft-kamp', title: 'Bushcraft, Kamp ve Acil Durum', kicker: 'Ateş · Barınak · 72 saat', intro: 'Ateş, barınak, düğüm, su, kamp ekipmanı ve deprem protokolü.', blocks: base.blocks },
    medical,
    ...dogaParts2,
    ...dogaParts3,
    ...dogaParts4,
    ...dogaParts5,
    ...dogaParts6,
    ...dogaParts7,
    ...dogaParts8,
    ...dogaParts9,
    ...dogaParts20,
    ...dogaParts21,
    ...dogaParts22,
    ...dogaParts23,
    ...dogaParts24,
    ...dogaParts30,
    ...dogaParts31,
    ...dogaParts32,
    ...dogaParts33,
    ...dogaParts34,
    ...dogaParts35],
}
