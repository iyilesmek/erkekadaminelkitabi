export const tamirParts9 = [
  {
    id: 'atolye-duzeni',
    title: 'Atölye ve Çalışma Alanı',
    kicker: 'Tezgâh · Işık · Depolama',
    intro:
      'İyi atölye, pahalı alet değil, doğru düzendir. Aleti bulmak, işin yarısıdır.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Tezgâh, atölyenin kalbidir. Sağlam, sabit ve uygun yükseklikte olmalıdır. Yükseklik, dirsek hizasına yakın olmalı; çok alçak tezgâh bel ağrısı yapar. Tezgâh üstü, kolay temizlenen ve kaymaz yüzey olmalıdır. Mengene, sabit ve sağlam monte edilir.',
          'Işık, iş güvenliğinin parçasıdır. Gölge bırakmayan, doğrudan çalışma alanını aydınlatan lamba gerekir. Karanlıkta çalışmak, kesik ve hata riskini artırır. Taşınabilir lamba, dar alanlarda işe yarar. Işık, göz yormamalıdır.',
          'Depolama: aletler görünür ve erişilebilir olmalıdır. Manyetik şerit, delikli panel (pegboard) ve çekmeceli dolap. Her aletin yeri sabit olursa, arama süresi sıfırlanır. Dağınık atölye, verimsiz ve tehlikeli atölyedir.',
          'Havalandırma, özellikle boya, tiner ve toz işlerinde kritiktir. Kapalı alanda kimyasal buharı birikir ve zehirler. Vantilatör veya açık pencere, hava akışı sağlar. Maske, havalandırmanın yerini tutmaz; tamamlar.',
          'Güvenlik ekipmanı görünür yerde olmalıdır: gözlük, eldiven, maske, yangın söndürücü ve ilk yardım çantası. Acil durumda aramak, zaman kaybettirir. Atölye düzeni, güvenlik düzenidir. Küçük alışkanlıklar, büyük kazaları önler.',
        ],
      },
      {
        type: 'table',
        title: 'Atölye kontrolü',
        columns: [
          { key: 'alan', label: 'Alan' },
          { key: 'kural', label: 'Kural' },
        ],
        rows: [
          { alan: 'Tezgâh', kural: 'Sabit, dirsek hizası, kaymaz' },
          { alan: 'Işık', kural: 'Gölgesiz, doğrudan' },
          { alan: 'Depolama', kural: 'Görünür, sabit yer' },
          { alan: 'Havalandırma', kural: 'Akış, maske ile birlikte' },
          { alan: 'Güvenlik', kural: 'Görünür, erişilebilir' },
        ],
        note: 'Aleti bulmak işin yarısıdır; düzen verimliliktir.',
      },
    ],
  },

  {
    id: 'beton-tamir',
    title: 'Beton ve Harç Onarımı',
    kicker: 'Karışım · Kür · Çatlak',
    intro:
      'Beton, dayanıklıdır ama bakım ister. Çatlak ve dökülme, erken müdahaleyle durur.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Harç karışımı, kum, çimento ve su oranıdır. Genel oran 3 kum : 1 çimento. Su, yoğurma kıvamında eklenir; fazla su dayanımı düşürür. Karışım, temiz yüzeyde ve temiz suyla yapılır. Oran, işin türüne göre ayarlanır.',
          'Yüzey hazırlığı, onarımın ömrünü belirler. Gevşek parça temizlenir, yüzey ıslatılır, astar (bonding) uygulanır. Tozlu yüzeye harç tutunmaz. Derin oyuklar, katman katman doldurulur. Kalın tek kat, çatlar ve dökülür.',
          'Çatlak onarımı: ince çatlak (saç teli) esnek dolgu ile, geniş çatlak epoksi veya çimento esaslı harçla kapatılır. Yapısal çatlak (geniş, derin, hareketli) uzman gerektirir. Çatlağın nedeni, onarım yöntemini belirler. Körü körüne kapatmak, sorunu gizler.',
          'Kür (curing), betonun dayanım kazanma sürecidir. Harç, ilk 24 saat nemli tutulur; ani kuruma çatlak yapar. Üzeri naylon veya ıslak bez ile örtülür. Sıcak havada daha sık ıslatılır. Kür, görünmez ama belirleyici adımdır.',
          'Donma riski: soğuk havada harç, donarsa dayanım kazanmaz. 5 derece altında onarım yapılmaz veya hızlandırıcı/örtü kullanılır. Sıcak havada ise hızlı kuruma riski vardır. Mevsim, onarım planının parçasıdır.',
        ],
      },
      {
        type: 'cards',
        title: 'Dört adım',
        columns: 2,
        items: [
          { icon: 'Scale', title: 'Karışım', body: '3 kum : 1 çimento. Az su.' },
          { icon: 'Brush', title: 'Hazırlık', body: 'Temizle, ıslat, astar.' },
          { icon: 'Layers', title: 'Katman', body: 'İnce katlar. Kalın çatlar.' },
          { icon: 'Droplets', title: 'Kür', body: '24 saat nemli tut.' },
        ],
      },
    ],
  },

  {
    id: 'cati-bakim',
    title: 'Çatı Bakımı',
    kicker: 'Kaçak · Oluk · Yalıtım',
    intro:
      'Çatı, evin en çok ihmal edilen ve en pahalı onarım noktasıdır. Küçük kaçak, büyük hasarın başlangıcıdır.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Çatı kontrolü, yılda iki kez (ilkbahar ve sonbahar) yapılır. Kırık kiremit, gevşek vida, yırtık membran ve tıkalı oluk aranır. Küçük hasar, erken onarılırsa ucuzdur. Ertelenen kaçak, tavanda ve yalıtımda büyük hasar yapar.',
          'Kaçak tespiti zordur; su, geldiği yerden uzakta damlar. Su, kiremit altında akıp başka noktadan çıkar. Kaçak noktası, tavan lekesinin üstünde değil, yukarıda aranır. Sistemli kontrol, tahminden güvenilirdir.',
          'Oluk ve iniş borusu, suyu uzaklaştırır. Tıkanan oluk, suyun çatıya ve cepheye taşmasına yol açar. Yaprak ve toz, düzenli temizlenir. İniş borusu, suyu binadan en az 1,5 m uzağa bırakmalıdır. Su, temele yönlenirse nem ve çatlak yapar.',
          'Yalıtım: membran, kiremit altı örtü ve ısı yalıtımı. Yırtık membran, suyu taşıyıcıya geçirir. Yalıtım ekleri, bindirme ve yapıştırma kurallarına göre yapılır. Düz çatıda su birikmemeli; eğim ve drenaj kontrol edilir.',
          'Güvenlik: çatıda çalışmak, yüksek risk taşır. Merdiven sabitlenir, kaymaz ayakkabı giyilir, mümkünse emniyet halatı kullanılır. Tek başına çatıya çıkmak, son çare olmalıdır. Islak ve rüzgârlı havada çalışılmaz. Düşme, en ölümcül ev kazasıdır.',
        ],
      },
      {
        type: 'table',
        title: 'Çatı kontrolü',
        columns: [
          { key: 'nokta', label: 'Nokta' },
          { key: 'sorun', label: 'Sorun' },
          { key: 'eylem', label: 'Eylem' },
        ],
        rows: [
          { nokta: 'Kiremit', sorun: 'Kırık, kaymış', eylem: 'Değiştir' },
          { nokta: 'Membran', sorun: 'Yırtık', eylem: 'Yama/yenile' },
          { nokta: 'Oluk', sorun: 'Tıkalı', eylem: 'Temizle' },
          { nokta: 'Drenaj', sorun: 'Su birikimi', eylem: 'Eğim/drenaj' },
        ],
        note: 'Kaçak, damladığı yerde değil, yukarıda aranır.',
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'Çatı güvenliği',
        body:
          'Çatı, ev kazalarının en ölümcül alanıdır. Merdiven sağlam ve sabit olmalı, ayakkabı kaymaz olmalıdır. Islak, buzlu ve rüzgârlı havada çıkılmaz. Mümkünse ikinci kişi bulunur ve telefon yanında taşınır. Yükseklik korkusu değil, yükseklik saygısı gerekir.',
      },
    ],
  },

  {
    id: 'bahce-sulama',
    title: 'Bahçe Sulama Sistemi',
    kicker: 'Damla · Zamanlayıcı · Kışlık',
    intro:
      'Doğru sulama, suyu köke verir; yanlış sulama, suyu sokağa. Sistem, tasarımla başlar.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Damla sulama, suyu doğrudan kök bölgesine verir. Buharlaşma ve yabancı ot azalır. Su tasarrufu yüzde 30-50 olabilir. Damla, basınç düşük olduğu için uzun mesafede verimlidir. Bitki türüne göre damlatıcı aralığı seçilir.',
          'Zamanlayıcı (timer), sulamayı otomatikleştirir. Sabah erken saat, en verimli zamandır; buharlaşma az, yaprak çabuk kurur. Akşam sulama, yaprakta nem bırakır ve mantar riski yaratır. Program, mevsime göre ayarlanır; yağmur sensörü su israfını önler.',
          'Basınç ve filtre: damla sistemi düşük basınçla çalışır; yüksek basınç hortumu patlatır. Basınç düşürücü ve filtre kullanılır. Filtre, kum ve tortuyu tutar; tıkanan damlatıcı, kuru bitki demektir. Filtre, düzenli temizlenir.',
          'Kışlık bakım: sistem boşaltılır, vanalar kapatılır, hortumlar toplanır. Boruda kalan su donarsa çatlar. Donma riski olan bölgelerde, sonbaharda boşaltma yapılır. Bahar açılışında sızıntı kontrol edilir.',
          'Sızıntı ve tıkanıklık: damlatıcı tıkanırsa, bitki susuz kalır. Sirkeli su veya özel temizleyici, kireci çözer. Sızıntı, su faturasını ve zemini bozar. Sistem, sezon başında ve ortasında kontrol edilir. Küçük bakım, büyük kaybı önler.',
        ],
      },
      {
        type: 'cards',
        title: 'Dört kural',
        columns: 2,
        items: [
          { icon: 'Droplets', title: 'Damla', body: 'Köke ver. Yüzde 30-50 tasarruf.' },
          { icon: 'Timer', title: 'Sabah', body: 'Erken saat. Yağmur sensörü.' },
          { icon: 'Gauge', title: 'Basınç', body: 'Düşürücü + filtre.' },
          { icon: 'Snowflake', title: 'Kışlık', body: 'Boşalt. Donma çatlatır.' },
        ],
      },
    ],
  },

  {
    id: 'enerji-verim',
    title: 'Evde Enerji Verimliliği',
    kicker: 'Yalıtım · Cihaz · Alışkanlık',
    intro:
      'Enerji faturası, iki yerden düşer: kaçağı durdurmak ve verimli kullanmak. Önce kaçak.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Isı kaçağı, en büyük gizli giderdir. Kapı ve pencere kenarları, baca ve tavan; ısının kaçtığı noktalardır. Conta, fitil ve yalıtım; küçük maliyetle büyük tasarruf sağlar. Önce kaçağı durdur, sonra cihaz değiştir. Sıra önemlidir.',
          'Aydınlatma: LED, akkor lambaya göre yüzde 80 daha az enerji tüketir ve daha uzun ömürlüdür. Kullanılmayan odada ışık kapatılır. Hareket sensörü, ortak alanlarda tasarruf sağlar. Aydınlatma, en kolay değişimdir.',
          'Beyaz eşya: enerji sınıfı ve kullanım alışkanlığı. Buzdolabı, duvardan uzak ve gölgede olmalı. Çamaşır ve bulaşık makinesi, tam doluyken çalıştırılır. Düşük sıcaklık programı, çoğu yıkama için yeterlidir. Kullanım, cihazdan daha belirleyici olabilir.',
          'Isıtma: termostat ayarı ve programlama. Her 1 derece düşüş, yakıt tüketimini azaltır. Oda, kullanılmadığında daha düşük sıcaklıkta tutulur. Radyatör önünü kapatmamak, ısı dağılımını artırır. Kombi bakımı, verimi korur.',
          'Su: düşük akışlı duş başlığı, musluk havalandırıcı ve kaçak onarımı. Damlayan musluk, ayda yüzlerce litre su kaybettirir. Sıcak su hattı yalıtımı, ısı kaybını azaltır. Su ve enerji, birlikte yönetilir. Küçük onarım, büyük tasarruftur.',
        ],
      },
      {
        type: 'table',
        title: 'Tasarruf sırası',
        columns: [
          { key: 'adim', label: 'Adım' },
          { key: 'etki', label: 'Etki' },
        ],
        rows: [
          { adim: 'Conta/fitil', etki: 'Isı kaçağını durdur' },
          { adim: 'LED', etki: 'Aydınlatmada yüzde 80' },
          { adim: 'Alışkanlık', etki: 'Tam dolum, düşük sıcaklık' },
          { adim: 'Termostat', etki: '1 derece = tasarruf' },
          { adim: 'Kaçak onarımı', etki: 'Su + enerji' },
        ],
        note: 'Önce kaçağı durdur, sonra cihaz değiştir.',
      },
    ],
  },

  {
    id: 'ev-guvenlik-denetimi',
    title: 'Ev Güvenlik Denetimi',
    kicker: 'Elektrik · Su · Yangın',
    intro:
      'Kaza, çoğu zaman öngörülebilir. Denetim, öngörülen riski ortadan kaldırır.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Elektrik: hasarlı kablo, aşırı yüklü priz ve uzatma kablosu zinciri. Bir prize çoklu fiş takmak, ısınma ve yangın riski yaratır. Kaçak akım rölesi (RCD), hayat kurtarır ve test edilmelidir. Nemli alanlarda priz, kapaklı ve topraklı olmalıdır.',
          'Su: hortum, conta ve vana kontrolü. Damlayan musluk, sadece su değil, küf ve hasar da üretir. Ana vana, herkesin bileceği yerde olmalıdır. Tatilde su vanası kapatılır. Su baskını, en pahalı ev hasarlarından biridir.',
          'Yangın: duman dedektörü, söndürücü ve kaçış planı. Dedektör, ayda bir test edilir, yılda bir pili değişir. Söndürücü, mutfak ve girişte bulunur; son kullanma tarihi kontrol edilir. Kaçış yolu, eşya ile kapatılmaz. Plan, tatbikatla pekişir.',
          'Gaz: ocak, kombi ve tüp bağlantıları. Gaz kokusu varsa, düğmeye dokunmadan vana kapatılır, havalandırılır ve 187 aranır. Dedektör, erken uyarı sağlar. Gaz, renksiz ve kokusuz olabilir; koku, katkı maddesidir. Şüphe varsa, tahliye edilir.',
          'Genel: kaygan zemin, keskin köşe, yüksek raf ve çocuk erişimi. Bebek kapısı, köşe koruyucu ve kaymaz paspas. Yaşlılar için tutamak ve iyi aydınlatma. Düşme, ev kazalarının başında gelir. Denetim, yaşam alanını güvenli kılar.',
        ],
      },
      {
        type: 'cards',
        title: 'Dört alan',
        columns: 2,
        items: [
          { icon: 'Zap', title: 'Elektrik', body: 'Kablo, priz, RCD testi.' },
          { icon: 'Droplets', title: 'Su', body: 'Conta, vana, tatil kapat.' },
          { icon: 'Flame', title: 'Yangın', body: 'Dedektör, söndürücü, plan.' },
          { icon: 'Wind', title: 'Gaz', body: 'Koku = vana + 187.' },
        ],
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'RCD testi',
        body:
          'Kaçak akım rölesi, elektrik çarpmasına karşı en önemli korumadır. Test düğmesine basıldığında açma yapmıyorsa, röle arızalıdır ve değiştirilmelidir. Bu test, ayda bir yapılır. Çalışmayan röle, güvenlik yanılsamasıdır; hiç yokmuş gibi tehlikelidir.',
      },
    ],
  },

  {
    id: 'tamir-maliyet',
    title: 'Tamir Maliyeti Hesabı',
    kicker: 'Malzeme · İşçilik · Zaman',
    intro:
      'Tamir kararı, duygusal değil sayısal olmalıdır. Maliyet üç kalemden oluşur.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Malzeme maliyeti, görünen kısımdır. Ancak kalite farkı, uzun vadede maliyeti değiştirir. Ucuz malzeme, kısa ömür ve tekrar işçilik demektir. Toplam maliyet, ilk fiyat değildir. Kalite, gizli tasarruftur.',
          'İşçilik, en değişken kalemdir. Usta ücreti, işin türüne ve bölgeye göre değişir. Kendin yapmak, işçilik tasarrufu sağlar ama zaman ve risk ekler. Hatalı iş, iki kat maliyet üretir. Usta çağırma kararı, risk analiziyle verilir.',
          'Zaman maliyeti, çoğu zaman göz ardı edilir. Kendin yaparken harcanan hafta sonu, alet alımı ve öğrenme süresi. Bu zaman, başka bir işe veya dinlenmeye ayrılabilir. Zaman da bir maliyettir; hesaba katılmalıdır.',
          'Ertelenen tamir maliyeti, katlanarak büyür. Damlayan musluk, bataryayı ve zemini bozar. Küçük çatı kaçağı, tavanda ve yalıtımda büyük hasar yapar. Erken onarım, her zaman daha ucuzdur. Erteleme, görünmez bir borçtur.',
          'Karar çerçevesi: risk, maliyet, zaman ve yetkinlik. Dört boyutu tart, sonra karar ver. "Yapabilir miyim?" sorusu, "yapmalı mıyım?" sorusundan farklıdır. Doğru karar, hem parayı hem güvenliği korur.',
        ],
      },
      {
        type: 'table',
        title: 'Maliyet kalemleri',
        columns: [
          { key: 'kalem', label: 'Kalem' },
          { key: 'icerik', label: 'İçerik' },
          { key: 'tuzak', label: 'Tuzak' },
        ],
        rows: [
          { kalem: 'Malzeme', icerik: 'Parça, sarf', tuzak: 'Ucuz = tekrar iş' },
          { kalem: 'İşçilik', icerik: 'Usta veya kendi', tuzak: 'Hatalı iş 2x' },
          { kalem: 'Zaman', icerik: 'Hafta sonu, öğrenme', tuzak: 'Görünmez maliyet' },
          { kalem: 'Erteleme', icerik: 'Büyüyen hasar', tuzak: 'Katlanan borç' },
        ],
        note: 'Risk, maliyet, zaman, yetkinlik: dördünü tart.',
      },
    ],
  },
]
