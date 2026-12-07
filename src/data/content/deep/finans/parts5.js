export const finansParts5 = [
  {
    id: 'gelir-cesitleri',
    title: 'Gelir Çeşitleri ve Dayanıklılık',
    kicker: 'Aktif · Pasif · Portföy',
    intro:
      'Tek gelir, tek nokta arızasıdır. Gelir çeşitliliği, finansal dayanıklılığın temelidir.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Aktif gelir, zaman ve emek karşılığıdır: maaş, serbest iş, danışmanlık. Sınırı, zaman ve enerjidir. Gelir artışı, genellikle daha çok çalışmayı gerektirir. Aktif gelir, başlangıç noktasıdır; ancak tek başına ölçeklenmez.',
          'Pasif gelir, sürekli emek gerektirmeyen gelirdir: kira, temettü, lisans, dijital ürün. Tamamen pasif değildir; yönetim ve bakım ister. "Pasif" kelimesi, "emek yok" değil, "emek zamanla azalır" demektir. Kira için bakım, temettü için araştırma gerekir.',
          'Portföy geliri, birikimin getirisidir. Temettü, faiz ve değer artışı. Bu gelir, sermaye gerektirir; ancak zamanla büyür. Portföy geliri, emeklilik ve finansal bağımsızlık için temeldir. Bileşik getiri, bu gelirin motorudur.',
          'Gelir çeşitlendirmesi, korelasyona dikkat etmelidir. Aynı sektörde üç iş, gerçek çeşitlendirme değildir; sektör krizi hepsini vurur. Farklı müşteri, farklı sektör, farklı gelir türü; gerçek dayanıklılık sağlar. Çeşitlendirme, odak kaybına dönüşmemelidir.',
          'Gelir artışı, yaşam tarzı enflasyonuna kurban gitmemelidir. Her zam, harcamaya değil, birikime yönlendirilirse, özgürlük hızlanır. Gelir artışının bir kısmını otomatik yatırıma bağlamak, disiplini sistemleştirir. Gelir, bir araçtır; amaç değil.',
        ],
      },
      {
        type: 'table',
        title: 'Gelir türleri',
        columns: [
          { key: 'tur', label: 'Tür' },
          { key: 'kaynak', label: 'Kaynak' },
          { key: 'sinir', label: 'Sınır' },
        ],
        rows: [
          { tur: 'Aktif', kaynak: 'Maaş, serbest iş', sinir: 'Zaman' },
          { tur: 'Pasif', kaynak: 'Kira, lisans', sinir: 'Sermaye, yönetim' },
          { tur: 'Portföy', kaynak: 'Temettü, faiz', sinir: 'Sermaye' },
          { tur: 'Dijital', kaynak: 'Ürün, kurs', sinir: 'Pazarlama' },
        ],
        note: 'Gerçek çeşitlendirme, farklı sektör ve müşteri demektir.',
      },
    ],
  },

  {
    id: 'vergi-planlama',
    title: 'Vergi Planlaması',
    kicker: 'Yasal · Belge · Zaman',
    intro:
      'Vergi planlaması, kaçırmak değil, yasal çerçevede verimli olmaktır. Belge, her şeydir.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Vergi planlaması, gelir ve giderlerin yasal sınırlar içinde düzenlenmesidir. Vergi kaçırma suçtur; vergiden kaçınma ise yasal haktır. Aradaki çizgi, mevzuat ve niyetle belirlenir. Şüphe varsa, uzman görüşü alınır.',
          'Gider belgeleri, vergi yükünü azaltır. Serbest çalışan için ofis, ulaşım, ekipman ve eğitim giderleri düşülebilir. Belgesiz gider, yok sayılır. Düzenli arşiv, denetimde koruma sağlar. Kâğıt ve dijital kopya birlikte tutulur.',
          'Gelir zamanlaması, vergi dilimlerini etkiler. Yıl sonu faturalar, bir sonraki yıla ertelenebilir; ancak bu, nakit akışını da etkiler. Peşin ödeme ve taksit, vergi planlamasının araçlarıdır. Zamanlama, yasal sınırlar içinde yapılır.',
          'Yatırım araçlarının vergilendirmesi farklıdır. Mevduat stopajı, temettü stopajı, kira geliri beyanı. Aynı nominal getiri, farklı net getiri üretir. Vergi sonrası getiri, kararın doğru ölçüsüdür. Vergi, getirinin sessiz ortağıdır.',
          'Beyan ve ödeme takvimi, disiplin ister. Gecikme faizi ve ceza, planlamayı bozar. Otomatik hatırlatma ve takvim, bu riski azaltır. Vergi, yılda bir düşünülen bir konu değil, sürekli bir disiplindir.',
        ],
      },
      {
        type: 'cards',
        title: 'Dört ilke',
        columns: 2,
        items: [
          { icon: 'Scale', title: 'Yasal', body: 'Kaçırma suç, kaçınma hak.' },
          { icon: 'Package', title: 'Belge', body: 'Belgesiz gider yok sayılır.' },
          { icon: 'Calendar', title: 'Zaman', body: 'Dilim ve nakit akışı.' },
          { icon: 'Percent', title: 'Net getiri', body: 'Vergi sonrası ölç.' },
        ],
      },
    ],
  },

  {
    id: 'gayrimenkul',
    title: 'Gayrimenkul Yatırımı',
    kicker: 'Kira · Değer · Kaldıraç',
    intro:
      'Gayrimenkul, kira ve değer artışı sunar; ama likidite ve bakım maliyeti taşır.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Brüt kira getirisi, yıllık kiranın konut değerine oranıdır. Net getiri ise aidat, vergi, bakım ve boş kalma düşüldükten sonra hesaplanır. Net getiri, genellikle brütün yarısına kadar düşer. Yatırım kararı, net getiriyle verilir.',
          'Değer artışı, lokasyon ve arz-talep ile belirlenir. Ulaşım, okul, hastane ve imar planı; değeri etkiler. Ancak değer artışı garanti değildir; piyasa döngüleri vardır. Tek bir bölgeye yatırım, yoğunlaşma riski taşır.',
          'Kaldıraç (kredi), gayrimenkulün en güçlü aracıdır. Küçük peşinatla büyük varlık kontrol edilir. Ancak kaldıraç, kaybı da büyütür. Faiz oranı yükselirse, taksit yükü artar. Kaldıraç, nakit akışıyla dengelenmelidir.',
          'Likidite, gayrimenkulün zayıf noktasıdır. Satış haftalar, aylar sürebilir; işlem maliyeti yüksektir. Acil nakit ihtiyacında, gayrimenkul zor satılır. Bu yüzden acil fon, gayrimenkulden ayrı tutulur.',
          'Yönetim, pasif görünen yatırımın görünmez emeğidir. Kiracı bulma, tahliye, tamir ve aidat takibi. Uzaktan yönetim, profesyonel destek gerektirir. Gayrimenkul, "al ve unut" değil, "al ve yönet" yatırımıdır.',
        ],
      },
      {
        type: 'table',
        title: 'Getiri hesabı',
        columns: [
          { key: 'kalem', label: 'Kalem' },
          { key: 'etki', label: 'Etki' },
        ],
        rows: [
          { kalem: 'Brüt kira', etki: 'Başlangıç göstergesi' },
          { kalem: 'Aidat/vergi', etki: 'Net getiriyi düşürür' },
          { kalem: 'Bakım', etki: 'Yıllık gider' },
          { kalem: 'Boş kalma', etki: 'Gelir kaybı' },
          { kalem: 'Değer artışı', etki: 'Uzun vadeli' },
        ],
        note: 'Karar, net getiri ve toplam getiri üzerinden verilir.',
      },
    ],
  },

  {
    id: 'kripto-varlik',
    title: 'Dijital Varlıklar',
    kicker: 'Oynaklık · Saklama · Düzenleme',
    intro:
      'Dijital varlıklar, yüksek oynaklık ve düzenleme belirsizliği taşır. Portföyün küçük bir diliminde kalmalıdır.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Dijital varlıklar, merkeziyetsiz kayıt teknolojisi üzerine kuruludur. Değeri, benimseme ve spekülasyondan gelir. Teknoloji potansiyeli gerçek olabilir; ancak fiyat hareketleri serttir. Yüzde 50 düşüş, bu varlık sınıfında olağandışı değildir.',
          'Saklama, en kritik konudur. Borsada tutulan varlık, borsanın riskini taşır. Özel anahtar, varlığın gerçek sahipliğidir; kaybı, varlığın kaybıdır. Soğuk cüzdan, uzun vadeli saklama için daha güvenlidir. Yedekleme, güvenli ve çevrimdışı olmalıdır.',
          'Düzenleme, ülkeden ülkeye değişir ve hızla güncellenir. Vergi, bildirim ve lisans kuralları farklıdır. Yasal çerçeve netleşmeden, büyük pozisyon almak risklidir. Mevzuat, yatırım kararının parçasıdır.',
          'Dolandırıcılık, bu alanda yaygındır. "Garantili getiri", "özel fırsat" ve acele baskısı; tipik işaretlerdir. Resmî olmayan kanallardan gelen yatırım teklifleri reddedilir. Şüphe varsa, teklif yoktur.',
          'Portföy kuralı: kaybetmeyi göze alabileceğin tutar. Yüzde 5 gibi küçük bir dilim, ana birikimi korurken deneyim kazandırır. Kaldıraçlı işlem, bu alanda en hızlı kaybettiren araçtır. Dijital varlık, bir bahis değil, sınırlı bir yatırım olmalıdır.',
        ],
      },
      {
        type: 'cards',
        title: 'Dört risk',
        columns: 2,
        items: [
          { icon: 'TrendingDown', title: 'Oynaklık', body: 'Yüzde 50 düşüş normal. Küçük dilim.' },
          { icon: 'Lock', title: 'Saklama', body: 'Özel anahtar = sahiplik. Soğuk cüzdan.' },
          { icon: 'Scale', title: 'Düzenleme', body: 'Vergi ve bildirim değişken.' },
          { icon: 'ShieldAlert', title: 'Dolandırıcılık', body: 'Garantili getiri = kırmızı bayrak.' },
        ],
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'Kaldıraç',
        body:
          'Kaldıraçlı işlem, küçük fiyat hareketiyle tüm pozisyonu silebilir. Dijital varlıklarda oynaklık yüksek olduğu için, kaldıraç kayıp riskini katlar. Bu, yatırım değil spekülasyondur. Ana birikim, kaldıraçsız ve düşük riskli araçlarda kalmalıdır.',
      },
    ],
  },

  {
    id: 'emeklilik-plan',
    title: 'Emeklilik Planı',
    kicker: 'Vade · Katkı · Sağlık',
    intro:
      'Emeklilik, son yılda değil, ilk yılda kazanılır. Zaman, en güvenilir avantajdır.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Emeklilik hedefi, yaşam standardını korumaktır. Gelirin yüzde 70-80 kadarı, emeklilikte yeterli olabilir. Ancak sağlık giderleri arttığı için, bu oran yükselebilir. Hedef, kişisel gider yapısına göre hesaplanır.',
          'Bileşik getiri, erken başlamanın gücüdür. 25 yaşında başlayan, 35 yaşında başlayandan çok daha az katkıyla benzer sonuca ulaşır. Zaman, yüksek getiri arayışından daha güvenilirdir. Erken başlamak, en demokratik avantajdır.',
          'Katkı oranı, gelirin yüzde 10-20 arası olabilir. Ancak asıl belirleyici, tutarlılıktır. Her yıl küçük artış, otomatikleştirilirse, birikim hızlanır. Panikle fon değiştirmek, birikimi bozar. Disiplin, getiriden önce gelir.',
          'Emeklilik fonu seçimi, vadeye uygun olmalıdır. Uzun vadede hisse ağırlıklı fonlar, tarihsel olarak daha yüksek reel getiri potansiyeli sunmuştur; ama garanti değildir. Vade yaklaştıkça, risk azaltılır. Yaş ve vade, dağılımı belirler.',
          'Sağlık ve barınma, emeklilik planının görünmez parçasıdır. Sağlık sigortası, düzenli kontrol ve barınma düzeni. Emeklilik, sadece para değil, yaşam düzenidir. Plan, bütüncül olmalıdır.',
        ],
      },
      {
        type: 'table',
        title: 'Emeklilik kontrolü',
        columns: [
          { key: 'baslik', label: 'Başlık' },
          { key: 'hedef', label: 'Hedef' },
        ],
        rows: [
          { baslik: 'Başlangıç', hedef: 'Mümkün olduğunca erken' },
          { baslik: 'Katkı', hedef: 'Gelirin yüzde 10-20' },
          { baslik: 'Dağılım', hedef: 'Vadeye uygun' },
          { baslik: 'Sağlık', hedef: 'Sigorta ve kontrol' },
          { baslik: 'Gözden geçirme', hedef: 'Yılda bir' },
        ],
        note: 'Zaman, getiriden daha güvenilir bir avantajdır.',
      },
    ],
  },

  {
    id: 'sigorta-detay',
    title: 'Sigorta Poliçesi Okuma',
    kicker: 'Teminat · İstisna · Muafiyet',
    intro:
      'Poliçe, küçük yazılarda saklıdır. Teminat kadar istisna da okunmalıdır.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Teminat, poliçenin neyi karşıladığıdır. Ancak asıl soru, neyi karşılamadığıdır: istisnalar. İstisna listesi, genellikle küçük yazıdadır ve en kritik bilgiyi taşır. Poliçe alırken önce istisnalar okunur.',
          'Muafiyet, hasarın belirli bir kısmının sigortalıda kaldığı tutardır. Yüksek muafiyet, düşük prim demektir; ancak küçük hasarlar cepten ödenir. Düşük muafiyet, yüksek prim. Denge, kişisel risk toleransına göre kurulur.',
          'Bekleme süresi, teminatın başlaması için geçmesi gereken süredir. Sağlık sigortasında yaygındır. Bekleme süresi içinde oluşan hastalık, kapsam dışıdır. Poliçe alırken bu süre mutlaka kontrol edilir.',
          'Yenileme koşulları, uzun vadeli güvenceyi belirler. Sigorta şirketi, her yıl yenilemeyi reddedebilir mi? Prim, yaşla nasıl artar? Bu sorular, poliçenin sürdürülebilirliğini belirler. Ucuz prim, kötü yenileme koşuluyla anlamsızlaşır.',
          'Hasar anında, bildirim süresi ve belge listesi kritiktir. Geç bildirim, reddedilme nedeni olabilir. Poliçe numarası, acil iletişim ve belge listesi, görünür bir yerde tutulur. Kriz anında panik değil, prosedür işletilir.',
        ],
      },
      {
        type: 'cards',
        title: 'Dört okuma',
        columns: 2,
        items: [
          { icon: 'Shield', title: 'Teminat', body: 'Ne karşılıyor?' },
          { icon: 'AlertTriangle', title: 'İstisna', body: 'Ne karşılamıyor? En kritik.' },
          { icon: 'Minus', title: 'Muafiyet', body: 'Ne kadar cepten?' },
          { icon: 'RotateCcw', title: 'Yenileme', body: 'Prim ve kabul koşulu.' },
        ],
      },
    ],
  },

  {
    id: 'cocuk-para',
    title: 'Çocuğa Para Eğitimi',
    kicker: 'Harçlık · Tasarruf · Örnek',
    intro:
      'Para eğitimi, ders değil davranıştır. Çocuk, söyleneni değil, gördüğünü öğrenir.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Harçlık, ilk para deneyimidir. Düzenli ve öngörülebilir olmalıdır. Harçlık, ödül veya ceza aracı yapılmamalıdır; aksi hâlde para, ilişkiyi koşullandırır. Amaç, karar vermeyi öğretmektir.',
          'Üç kavanoz yöntemi: harca, biriktir, paylaş. Her harçlık üçe bölünür. Bu, bütçe, tasarruf ve cömertlik kavramlarını somutlaştırır. Kavanozlar görünür olmalıdır; soyut hesap, çocuk için anlamsızdır.',
          'Bekleme ve hedef, en güçlü öğretmendir. İstediği oyuncağı almak için biriktirmek, sabrı ve planlamayı öğretir. Hemen almak, dürtü kontrolünü zayıflatır. Küçük yaşta kurulan bu alışkanlık, yetişkinlikte kalır.',
          'Reklam ve tüketim, kaçınılmazdır. Çocuğa reklamın amacını anlatmak, eleştirel düşünmeyi geliştirir. "Bu ürün ne vaat ediyor, gerçekten öyle mi?" sorusu, medya okuryazarlığının başlangıcıdır.',
          'En güçlü ders, ebeveynin davranışıdır. Çocuk, bütçe konuşmalarını, alışveriş kararlarını ve birikim alışkanlığını gözlemler. Tutarlılık, anlatıdan güçlüdür. Para, ailede konuşulan ve yönetilen bir konu olmalıdır; tabu değil.',
        ],
      },
      {
        type: 'table',
        title: 'Yaşa göre',
        columns: [
          { key: 'yas', label: 'Yaş' },
          { key: 'odak', label: 'Odak' },
        ],
        rows: [
          { yas: '5-7', odak: 'Kavanoz, bekleme' },
          { yas: '8-11', odak: 'Bütçe, hedef' },
          { yas: '12-15', odak: 'Kazanç, tasarruf' },
          { yas: '16+', odak: 'Banka, faiz, plan' },
        ],
        note: 'En güçlü ders, ebeveynin tutarlı davranışıdır.',
      },
    ],
  },

  {
    id: 'finansal-hata',
    title: 'Pahalı Finansal Hatalar',
    kicker: 'Panik · Kaldıraç · Dolandırıcılık',
    intro:
      'Finansal kayıpların çoğu, bilgi eksikliğinden değil, davranıştan gelir.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Panik satışı, en pahalı hatadır. Piyasa düşerken satmak, kaybı realize eder ve toparlanmayı kaçırır. Duygusal karar, planı bozar. Önceden yazılmış plan, panik anında fren görevi görür.',
          'Aşırı kaldıraç, ikinci büyük hatadır. Borçla yatırım, kaybı katlar. Kaldıraç, sadece nakit akışı güçlüyse ve risk anlaşılıyorsa kullanılır. Kaldıraçlı pozisyon, gece uyutmayacaksa fazladır.',
          'Tek varlığa yoğunlaşma, üçüncü hatadır. Tüm birikimi tek hisseye veya tek gayrimenkule yatırmak, çeşitlendirmeyi ortadan kaldırır. Konsantrasyon servet yaratabilir ama yok da edebilir. Risk toleransı, konsantrasyonu sınırlar.',
          'Dolandırıcılık, dördüncü hatadır. Yüksek getiri, garantili kazanç ve acele baskısı; klasik işaretlerdir. Resmî olmayan teklifler, reddedilir. Şüphe, en iyi savunmadır. "Kaçırırsam üzülürüm" korkusu, en pahalı duygudur.',
          'Maliyet ihmali, sessiz hatadır. Yüksek komisyon, fon gideri ve sık işlem; uzun vadede getiriyi yer. Küçük yüzdeler, bileşik etkiyle büyür. Maliyet disiplini, getiri kadar önemlidir.',
        ],
      },
      {
        type: 'cards',
        title: 'Dört hata',
        columns: 2,
        items: [
          { icon: 'TrendingDown', title: 'Panik', body: 'Düşerken satmak. Plan fren.' },
          { icon: 'Flame', title: 'Kaldıraç', body: 'Kaybı katlar. Gece uyutmalı.' },
          { icon: 'Target', title: 'Yoğunlaşma', body: 'Tek varlık = risk. Çeşitlendir.' },
          { icon: 'ShieldAlert', title: 'Dolandırıcılık', body: 'Garantili getiri = yalan.' },
        ],
      },
    ],
  },
]
