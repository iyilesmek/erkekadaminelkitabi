export const mutfakParts2 = [
  {
    id: 'et-kesim-ileri',
    title: 'Et Kesimi: Bölge, Damar, Pişirme',
    kicker: 'Kas · Bağ doku · Isı',
    intro:
      'Aynı hayvanın farklı kasları farklı pişirme ister. Yanlış kesime yanlış yöntem, sert et demektir.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Sırt (loin) bölgesi yumuşaktır; antrikot, bonfile ve T-bone buradan çıkar. Izgara, döküm tava ve az pişmiş; bu kesimler için idealdir.',
          'Kaburga (rib) yağlı ve yoğundur; kemikli ribeye ve short rib buradan gelir. Fırın, yavaş pişirme ve tütsüleme uygundur.',
          'But (round) yağsızdır ve serttir; rump ve nuar buradan çıkar. İnce dilim, sote ve rostbif; bu kesimler için uygundur.',
          'Göğüs (brisket) bağ doku zenginidir; uzun ve düşük ısı (12+ saat) gerekir. Karın (plate) lifli ve lezzetlidir; yüksek ısı, kısa süre, liflere dik dilim.',
          'Kesim yönü, yumuşaklığı belirler. Liflere paralel kesilen et, yumuşak olsa bile çiğnenmez. Her zaman liflere dik kes.',
        ],
      },
      {
        type: 'table',
        title: 'Bölge ve yöntem',
        columns: [
          { key: 'bolge', label: 'Bölge' },
          { key: 'kesim', label: 'Kesim' },
          { key: 'yontem', label: 'Yöntem' },
        ],
        rows: [
          { bolge: 'Sırt', kesim: 'Antrikot, bonfile', yontem: 'Izgara, döküm tava' },
          { bolge: 'Kaburga', kesim: 'Ribeye, short rib', yontem: 'Fırın, yavaş pişirme' },
          { bolge: 'But', kesim: 'Rump, nuar', yontem: 'İnce dilim, rostbif' },
          { bolge: 'Göğüs', kesim: 'Brisket', yontem: 'Uzun, düşük ısı' },
          { bolge: 'Karın', kesim: 'Flank, skirt', yontem: 'Yüksek ısı, dik dilim' },
        ],
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'Gıda güvenliği',
        body:
          'Kıymada iç sıcaklık en az 71 °C, kümes hayvanında 74 °C olmalıdır. Çiğ et ve tavukla temas eden yüzeyleri ayrı tut; çapraz bulaşmayı önle. Artan yemeği 2 saat içinde buzdolabına kaldır.',
      },
    ],
  },

  {
    id: 'mangal-ustaligi',
    title: 'Mangal: Isı Bölgeleri ve Duman',
    kicker: 'Doğrudan · Dolaylı · Duman',
    intro:
      'Mangalda tek sıcaklık yoktur. Kömürü ikiye ayırarak doğrudan ve dolaylı pişirme bölgeleri kurulur.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Doğrudan bölge (kömür üstü), yüksek ısıdır (230–290 °C). Biftek, köfte, tavuk göğsü ve sebze için uygundur. Hızlı mühürleme ve kabuk oluşturur.',
          'Dolaylı bölge (kömür yanda), orta ısıdır (150–180 °C). Tavuk but, kaburga ve kalın et için uygundur. Yavaş pişirme ve iç sıcaklık kontrolü sağlar.',
          'Soğuk bölge (kömürsüz), düşük ısıdır (<120 °C). Dinlendirme ve yavaş pişirme için kullanılır. Yanma riskini azaltır.',
          'Duman, lezzetin parçasıdır. Islak odun cipsi (meşe, kiraz, elma) duman üretir. Ancak aşırı duman, acı tat bırakır. Az ve kontrollü duman, dengeyi sağlar.',
          'Kömür, tamamen gri kül kaplamadan et koyma. Alevli pişirme, yanık yüzey ve çiğ iç üretir. Kapak kapalıyken havalandırmayı kontrol et.',
        ],
      },
      {
        type: 'table',
        title: 'Isı bölgeleri',
        columns: [
          { key: 'bolge', label: 'Bölge' },
          { key: 'isi', label: 'Isı' },
          { key: 'kullanim', label: 'Kullanım' },
        ],
        rows: [
          { bolge: 'Doğrudan', isi: '230–290 °C', kullanim: 'Biftek, köfte, sebze' },
          { bolge: 'Dolaylı', isi: '150–180 °C', kullanim: 'Tavuk but, kaburga' },
          { bolge: 'Soğuk', isi: '<120 °C', kullanim: 'Dinlendirme, yavaş pişirme' },
        ],
      },
    ],
  },

  {
    id: 'bicak-ve-dograma',
    title: 'Bıçak ve Doğrama: Kesim Bilimi',
    kicker: 'Pinch grip · Kesim · Güvenlik',
    intro:
      'Keskin bıçak, kör bıçaktan güvenlidir. Doğru tutuş ve kesim, hem hız hem güvenlik sağlar.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Pinch grip, bıçağı kıçtan (bıçak ile sap birleşimi) başparmak ve işaret parmağıyla kavramaktır. Bu tutuş kontrolü artırır ve bileği rahatlatır.',
          'Diğer el “pençe” pozisyonunda parmak uçlarını içe kıvırır. Bıçak, parmak boğumlarına yaslanarak keser. Bu, parmak uçlarını korur.',
          'Temel kesimler: julienne (2–3 mm çubuk), brunoise (2–3 mm küp), dice (1–2 cm küp), chiffonade (ince şerit), paysanne (ince dilim). Aynı yemekte aynı boyut, eşit pişme demektir.',
          'Kesme tahtası kaymasın diye altına nemli bez koy. Bıçağı asla sabunlu suda bırakma; elde yıka, hemen kurula. Kesme yönü daima vücuttan uzağa.',
          'Bıçak bileme, düzenli bakım ister. Önce kaba taş (400–600 grit), sonra ince taş (1000–3000 grit). 15–20° açı, bıçak türüne göre ayarlanır.',
        ],
      },
      {
        type: 'cards',
        title: 'Dört kural',
        columns: 2,
        items: [
          { icon: 'Hand', title: 'Pinch grip', body: 'Kıçtan kavra. Kontrol artar, bilek rahatlar.' },
          { icon: 'Shield', title: 'Pençe', body: 'Parmak uçlarını içe kıvır. Bıçak boğumlara yaslansın.' },
          { icon: 'Ruler', title: 'Aynı boyut', body: 'Eşit pişme için aynı boyut. Julienne, brunoise, dice.' },
          { icon: 'RotateCcw', title: 'Bakım', body: 'Elde yıka, kurula, düzenli bile. Keskin bıçak güvenlidir.' },
        ],
      },
    ],
  },

  {
    id: 'protein-tarifleri',
    title: 'Yüksek Proteinli Pratik Tarifler',
    kicker: 'Az malzeme · Hızlı · Doyurucu',
    intro:
      'Tek başına yaşayan erkek için pratik, az malzemeli ve yüksek proteinli tarifler. Porsiyonlar 1–2 kişilik.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Protein ihtiyacı kişiye göre değişir; genel yetişkin referansı günde 1,0–1,6 g/kg’dır. Böbrek hastalığı gibi özel durumlarda hekim/diyetisyen görüşü gerekir.',
          'Tavada antrikot: 200 g antrikot, tuz, karabiber, tereyağı ve sarımsak. Her yüzü 2–3 dk mühürle, 5 dk dinlendir, liflere dik dilimle. ~45 g protein.',
          'Fırında tavuk but: 2 but, yoğurt, salça, pul biber, kekik. 200 °C’de 35–40 dk. ~35 g protein. Derisi çıtır kalır.',
          'Somon fırın: 180 g somon, limon, dereotu, zeytinyağı. 180 °C’de 15–18 dk. Ortası hafif pembe. ~34 g protein.',
          'Mercimek çorbası: kırmızı mercimek, soğan, havuç, salça. Haşla, blenderdan geçir, limon ve pul biberle servis et. ~18 g protein. Ucuz ve doyurucu.',
        ],
      },
      {
        type: 'table',
        title: 'Hızlı tarifler',
        columns: [
          { key: 'tarif', label: 'Tarif' },
          { key: 'sure', label: 'Süre' },
          { key: 'protein', label: 'Protein' },
        ],
        rows: [
          { tarif: 'Tavada antrikot', sure: '10 dk', protein: '~45 g' },
          { tarif: 'Fırında tavuk but', sure: '40 dk', protein: '~35 g' },
          { tarif: 'Somon fırın', sure: '20 dk', protein: '~34 g' },
          { tarif: 'Yumurtalı omlet', sure: '8 dk', protein: '~24 g' },
          { tarif: 'Mercimek çorbası', sure: '30 dk', protein: '~18 g' },
        ],
      },
    ],
  },

  {
    id: 'kahve-demleme',
    title: 'Kahve: Oran, Öğütüm, Sıcaklık',
    kicker: 'V60 · French Press · Moka',
    intro:
      'Kahve, üç değişkenin dengesidir: oran, öğütüm ve sıcaklık. Oran bozulursa diğerlerini düzeltmek zordur.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Başlangıç referansı 1:16’dır (1 g kahve / 16 g su). Daha güçlü içim için 1:15, daha hafif için 1:17 denenebilir. Oranı sabitlemeden diğer değişkenleri değiştirme.',
          'Su sıcaklığı 90–96 °C arasında olmalıdır. Kaynar su (100 °C) acı ve yanık tatları çıkarır. Filtre kahvede 30 saniyelik blooming (ön ıslatma), kahvenin gazını salmasını sağlar.',
          'V60: orta–ince öğütüm, 2:30–3:00 süre. Dairesel döküş, yatak düz kalmalı. French Press: kalın öğütüm, 4:00 demleme, hemen süz. Moka: ince–orta öğütüm, buhar basıncı, kaynatma değil.',
          'Tat ayarı: ekşi/tuzlu tat az demlenmiş veya iri öğütüm; acı/yanık tat fazla demlenmiş veya ince öğütüm. Önce öğütümü, sonra süreyi, en son oranı değiştir.',
          'Tazelik belirleyicidir. Kahveyi demlemeden hemen önce öğüt. Çekirdeği hava almayan kapta, serin ve karanlık yerde sakla. Kavurma tarihi, son kullanma tarihinden önemlidir.',
        ],
      },
      {
        type: 'table',
        title: 'Demleme referansları',
        columns: [
          { key: 'yontem', label: 'Yöntem' },
          { key: 'oran', label: 'Oran' },
          { key: 'sure', label: 'Süre' },
        ],
        rows: [
          { yontem: 'V60', oran: '1:16', sure: '2:30–3:00' },
          { yontem: 'French Press', oran: '1:15', sure: '4:00' },
          { yontem: 'Moka', oran: '1:10', sure: '3–5 dk' },
          { yontem: 'Espresso', oran: '1:2', sure: '25–30 sn' },
        ],
      },
    ],
  },
]
