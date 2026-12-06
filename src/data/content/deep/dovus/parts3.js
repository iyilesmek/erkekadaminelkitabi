export const swordsParts3 = [
  {
    id: 'boks-savunma-ileri',
    title: 'Boks: İleri Savunma ve Kontra',
    kicker: 'Slip · Roll · Shoulder roll',
    intro:
      'Savunma, saldırının gizli yüzüdür. İyi savunma, rakibin yumruğunu boşa çıkarırken karşılık için pozisyon kazandırır.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Slip, başı omuz hattından yana kaydırarak yumruğu geçirmektir. Kritik nokta gözlerin rakibin omzunda kalmasıdır; gözü kaçıran slip, ikinci yumruğu görmez. Slip, gövdeyi de kaydırır; sadece boyun hareketi değildir.',
          'Roll (dip), gövdeyi yay çizerek alçaltıp hook veya uppercut’ın altından geçmektir. Sırt kavislenir, çene kapanır, ağırlık dizlere iner. Roll sonrası aynı taraftaki elle karşılık vermek, savunmayı saldırıya bağlar.',
          'Shoulder roll, arka omuzla blok yapıp karşı yumruğa dönmektir. Bu, özellikle Philly shell gardında kullanılır. Omuz bloğu, gövdeyi korurken karşı el için yay hazırlar.',
          'Parry, açık elle gelen yumruğu savurmaktır; özellikle jab ve cross’a karşı. Parry sonrası aynı elle jab atmak, rakibin açık kalan hattını cezalandırır. Catch ise yumruğu eldivenle karşılar; enerjiyi emer ama eldiveni yorar.',
          'Kontra zamanlaması, savunmanın kalitesiyle ölçülür. Rakip yumruk atarken açık kalır; savunma anı, hücum anıdır. “Savun → karşı” zinciri, boksun en temel ritmidir.',
        ],
      },
      {
        type: 'table',
        title: 'Savunma ve kontra',
        columns: [
          { key: 'savunma', label: 'Savunma' },
          { key: 'karsi', label: 'Doğal kontra' },
          { key: 'risk', label: 'Risk' },
        ],
        rows: [
          { savunma: 'Slip (dışa)', karsi: 'Cross', risk: 'Gözü kaçırmak' },
          { savunma: 'Slip (içe)', karsi: 'Uppercut', risk: 'Hook açığı' },
          { savunma: 'Roll', karsi: 'Uppercut / hook', risk: 'Diz yükü' },
          { savunma: 'Parry', karsi: 'Aynı el jab', risk: 'Geç parry' },
          { savunma: 'Catch', karsi: 'Cross', risk: 'Eldiven yorgunluğu' },
        ],
        note: 'Her savunmanın doğal bir kontrası vardır; ikisini birlikte çalış.',
      },
      {
        type: 'cards',
        title: 'Dört ilke',
        columns: 2,
        items: [
          { icon: 'Eye', title: 'Göz', body: 'Savunmada göz rakibin omzunda kalır. Gözü kaçırma.' },
          { icon: 'Shield', title: 'Küçük hareket', body: 'Büyük savunma, karşıyı geciktirir. Ekonomik ol.' },
          { icon: 'RotateCcw', title: 'Karşı', body: 'Her savunma bir karşılığa bağlanır. Sadece savunma yetmez.' },
          { icon: 'Scale', title: 'Denge', body: 'Savunmada ağırlık kaymaz. Kayarsa karşı yumruk açık kalır.' },
        ],
      },
    ],
  },

  {
    id: 'kickboks-tekme-ileri',
    title: 'Kickboks: Tekme Çeşitleri ve Kontra',
    kicker: 'Roundhouse · Teep · Low kick',
    intro:
      'Kickboksta tekme, mesafe yönetiminin ana aracıdır. Her tekme, bir mesafe ve bir kontra davetidir.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Roundhouse (dairesel tekme), kalça dönüşüyle kaval kemiğinden atılır. Destek ayağının topuğu dışa döner; tekme sonrası ayak kontrollü düşer. Hedef bacak, gövde veya baş olabilir.',
          'Teep (front kick), dizden öne itilir; mesafe açar ve rakibi iter. Teep, saldırıdan çok kontrol aracıdır. Rakibi uzak tutmak, tekme menzilini yönetmek için kullanılır.',
          'Low kick, uyluğun dış yüzüne kaval ile atılır. Destek ayağı döner, kalça hedefe yönelir. Low kick, rakibin hareketini kısıtlar; üst üste atıldığında bacağı zayıflatır.',
          'Tekme kontrası, tekme atanın dengesiz anını yakalar. Tekme atan ayak yere dönerken açık kalır; bu an, karşı tekme veya yumruk için en iyi fırsattır. Kontra zamanlaması, tekme savunmasının kalitesini gösterir.',
          'Tekme yakalama, tekmeyi koltuk altına alıp rakibi dengesiz bırakmaktır. Yakalanan tekme, tekme atan için büyük risk taşır; bu yüzden tekme sonrası hızla toparlanmak gerekir.',
        ],
      },
      {
        type: 'table',
        title: 'Tekme ve kontra',
        columns: [
          { key: 'tekme', label: 'Tekme' },
          { key: 'mesafe', label: 'Mesafe' },
          { key: 'kontra', label: 'Kontra' },
        ],
        rows: [
          { tekme: 'Roundhouse', mesafe: 'Orta–uzun', kontra: 'Tekme yakalama, cross' },
          { tekme: 'Teep', mesafe: 'Uzun', kontra: 'Yan adım, low kick' },
          { tekme: 'Low kick', mesafe: 'Orta', kontra: 'Check, üst tekme' },
          { tekme: 'Front kick', mesafe: 'Uzun', kontra: 'Yakalama, sweep' },
        ],
      },
    ],
  },

  {
    id: 'muaythai-klincl-ileri',
    title: 'Muay Thai: Klinç ve Diz Ustalığı',
    kicker: 'Plum · Denge · Diz',
    intro:
      'Muay Thai’nin imzası klinçtir. Burada kazanan kol gücüyle değil, pozisyon ve dengeyle kazanır.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Plum (boyun kontrolü), bir el içten, diğer el dıştan boyna yerleşir. Dirsekler içe, alın rakibin alnına yakın. Bu pozisyon, rakibin dengesini bozar ve diz mesafesi açar.',
          'İç pozisyon, klincin anahtarıdır. İçten boyun kontrolü, rakibin kolunu dışarıda bırakır ve seni avantajlı konuma getirir. Dış pozisyonda kalırsan, önce dirseğini içeri alıp pozisyonu geri kazanmalısın.',
          'Diz, kalçadan yukarı itilir; ritmik ve dönüşlü atılır. Diz atarken rakibi kendi ağırlığına çekmek, etkiyi artırır. Tek tek diz atmak yerine ritim kurmak, rakibi yorar.',
          'Denge kırma, rakibi öne, geriye veya yana çekerek yapılır. Rakip dengesini kaybettiğinde, diz veya dirsek için açık kapı kalır. Klinç, bir güç yarışı değil, bir denge oyunudur.',
          'Klinç savunması, pozisyonu geri kazanmaktır. Panikle çekmek, daha çok pozisyon kaybettirir. Önce dirsek, sonra alın, sonra boyun kontrolü geri alınır.',
        ],
      },
      {
        type: 'cards',
        title: 'Klinç dörtlüsü',
        columns: 2,
        items: [
          { icon: 'Hand', title: 'Plum', body: 'İç-dış boyun kontrolü. Denge bozar, diz açar.' },
          { icon: 'Target', title: 'İç pozisyon', body: 'İçten kontrol avantaj. Dışta kalırsan dirsekle geri kazan.' },
          { icon: 'Zap', title: 'Diz', body: 'Kalçadan yukarı. Ritmik ve dönüşlü at.' },
          { icon: 'Scale', title: 'Denge', body: 'Rakibi kendi ağırlığına çek. Klinç denge oyunudur.' },
        ],
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'Boyun güvenliği',
        body:
          'Klinç çalışırken boyun ve omurga zorlanabilir. Isınma, boyun mobilitesi ve kontrollü tempo şarttır. Boyun ağrısı veya baş dönmesi varsa ara ver. Klinç, güç yarışı değil, teknik çalışmasıdır.',
      },
    ],
  },

  {
    id: 'tekvando-puan-ileri',
    title: 'Tekvando: Puan Sistemi ve Strateji',
    kicker: 'WT · Puan · Ring',
    intro:
      'Tekvando, hız ve mesafe oyunudur. Puan sistemi, stratejiyi belirler; doğru tekme, doğru anda puan getirir.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'WT puan sisteminde gövdeye tekme 2 puan, döner tekme 3 puan, kafaya tekme 3 puan, döner kafa tekmesi 4 puandır. Yumruk gövdeye 1 puandır. Bu ağırlık, tekme odaklı bir strateji üretir.',
          'Ön ayak, WT tekvandosunun merkezidir. Puanların çoğu ön ayak tekmeleriyle alınır; çünkü daha hızlı ve daha az risklidir. Ön ayak sürekli aktif tutulur.',
          'Mesafe yönetimi, sıçrama ve kayma ile yapılır. Rakibin menziline girmeden tekme atmak, kontra yemeyi önler. Step, slide ve switch, mesafe oyununun araçlarıdır.',
          'Kontra tekme, savunmanın bitişi değil başlangıcıdır. Rakip tekme atarken açık kalır; karşı tekme, bu anı yakalar. Zamanlama, hızdan önce gelir.',
          'Ring zekâsı, puan farkını ve süreyi yönetmektir. Önde olan dövüşçü, riski azaltır; geride olan, baskıyı artırır. Son saniyelerde puan almak, maçı çevirebilir.',
        ],
      },
      {
        type: 'table',
        title: 'WT puan sistemi',
        columns: [
          { key: 'tekme', label: 'Tekme' },
          { key: 'puan', label: 'Puan' },
        ],
        rows: [
          { tekme: 'Gövde tekme', puan: '2' },
          { tekme: 'Döner gövde', puan: '3' },
          { tekme: 'Kafa tekme', puan: '3' },
          { tekme: 'Döner kafa', puan: '4' },
          { tekme: 'Yumruk (gövde)', puan: '1' },
        ],
        note: 'Puan sistemi, stratejiyi belirler; tekme odaklı bir oyun üretir.',
      },
    ],
  },

  {
    id: 'mma-oyun-plani',
    title: 'MMA: Oyun Planı ve Maç Kurgusu',
    kicker: 'Stil · Eşleşme · Plan',
    intro:
      'MMA’de kazanan, en güçlü olduğu mesafeyi rakibe dayatan dövüşçüdür. Oyun planı, maçın görünmez mimarisidir.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Oyun planı, rakibin en güçlü yönünü nötralize etmekle başlar. Rakip güçlü bir güreşçiyse, mesafeyi koru; güçlü bir vuruşçuysa, clinch ve yere indir. Plan, rakibe göre yazılır.',
          'Eşleşme analizi, rakibin zayıf yönünü bulmaktır. Zayıf yer savunması, düşük kardiyo, tek ayak üzerinde denge, klinçte pasiflik. Bu zayıflık, maç planının hedefidir.',
          'Mesafe kontrolü, maçın merkezidir. Vuruşçu, uzun mesafede; güreşçi, kısa mesafede avantajlıdır. Maç, bu mesafe savaşının etrafında döner.',
          'Kardiyo yönetimi, raunt dağılımını belirler. İlk rauntları çok hızlı geçen dövüşçü, son rauntlarda düşer. Tempo, maç boyunca dağıtılmalıdır.',
          'Adaptasyon, maç içinde planı değiştirmektir. Plan işlemiyorsa, inat etmek kaybettirir. Köşe, dövüşçüye yeni bir yol göstermelidir. Esneklik, plan kadar önemlidir.',
        ],
      },
      {
        type: 'table',
        title: 'Stil eşleşmesi',
        columns: [
          { key: 'stil', label: 'Stil' },
          { key: 'avantaj', label: 'Avantaj' },
          { key: 'zayif', label: 'Zayıflık' },
        ],
        rows: [
          { stil: 'Vuruşçu', avantaj: 'Uzun mesafe', zayif: 'Takedown savunması' },
          { stil: 'Güreşçi', avantaj: 'Kısa mesafe, yer', zayif: 'Vuruş menzili' },
          { stil: 'BJJ', avantaj: 'Yer oyunu', zayif: 'Ayakta kalma' },
          { stil: 'All-round', avantaj: 'Esneklik', zayif: 'Belirgin silah eksikliği' },
        ],
      },
    ],
  },

  {
    id: 'sakatlik-onleme',
    title: 'Dövüşte Sakatlık Önleme',
    kicker: 'Isınma · Yük · Toparlanma',
    intro:
      'Dövüş sporları yüksek risk taşır. Sakatlık önleme, antrenmanın ayrılmaz parçasıdır.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Isınma, 10–15 dakika dinamik hareket içermelidir. Statik esneme, antrenman öncesi performansı düşürebilir; dinamik mobilite daha etkilidir. Boyun, omuz, kalça ve ayak bileği özellikle ısıtılmalıdır.',
          'Yük yönetimi, sakatlığın en büyük belirleyicisidir. Haftada %5–10’dan fazla artış, eklemleri zorlar. Sparring hacmi, haftada 2 seansı geçmemelidir. Aşırı sparring, kronik yorgunluk ve sakatlık üretir.',
          'Toparlanma, uyku ve beslenmeyle desteklenir. 7–9 saat uyku, yeterli protein ve hidrasyon; kas onarımını hızlandırır. Yetersiz toparlanma, sakatlık riskini artırır.',
          'Koruyucu ekipman, riski azaltır ama sıfırlamaz. Dişlik, kask, eldiven, kaval koruyucu ve kasık koruyucu temel ekipmandır. Ekipman, doğru kullanılmazsa koruma sağlamaz.',
          'Baş sağlığı, en kritik konudur. Tekrarlayan baş darbeleri, uzun vadeli nörolojik risk taşır. Baş ağrısı, unutkanlık, ışığa hassasiyet veya denge sorunu varsa antrenman bırakılmalı ve sağlık kuruluşuna başvurulmalıdır.',
        ],
      },
      {
        type: 'cards',
        title: 'Dört önlem',
        columns: 2,
        items: [
          { icon: 'Activity', title: 'Isınma', body: 'Dinamik mobilite, 10–15 dk. Statik esnemeyi sonraya bırak.' },
          { icon: 'TrendingUp', title: 'Yük', body: 'Haftada %5–10 artış. Sparring haftada max 2 seans.' },
          { icon: 'Timer', title: 'Toparlanma', body: 'Uyku, protein, hidrasyon. Yetersiz toparlanma = sakatlık.' },
          { icon: 'Shield', title: 'Ekipman', body: 'Dişlik, kask, eldiven, kaval, kasık. Doğru kullan.' },
        ],
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'Baş darbesi',
        body:
          'Baş darbesi sonrası baş dönmesi, bulantı, denge kaybı veya bulanık görme varsa antrenman derhal bırakılır. Tekrarlayan darbeler, uzun vadeli risk taşır. Sağlık, performanstan önce gelir.',
      },
    ],
  },

  {
    id: 'musabaka-hazirlik',
    title: 'Müsabaka Hazırlığı',
    kicker: 'Kamp · Taper · Tartı',
    intro:
      'Müsabaka, salonda kazanılır; ringde sadece sergilenir. Hazırlık kampı, maçın görünmez kısmıdır.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Kamp dönemi, 6–8 hafta sürer. Bu dönemde teknik, kondisyon ve sparring yoğunlaşır. Hacim yüksek, yoğunluk kademeli artar. Amaç, maç formuna ulaşmaktır.',
          'Taper (azaltma), maçtan 1–2 hafta önce hacmin düşürülmesidir. Amaç, birikmiş yorgunluğu atmak ve tazelenmektir. Taper yanlış yapılırsa, form düşer.',
          'Tartı yönetimi, sıklet kontrolüdür. Aşırı kilo kaybı (dehidrasyon), performansı ve sağlığı bozar. Kademeli ve güvenli kilo yönetimi, maç günü için kritiktir.',
          'Maç günü rutini, ısınma, beslenme ve zihinsel hazırlığı içerir. Rutin, antrenmanda denenmeli; maç günü yeni bir şey denenmemelidir.',
          'Zihinsel hazırlık, görselleştirme ve nefes çalışmasıyla desteklenir. Kaygıyı bastırmak değil, yönetmek hedeftir. Sakinlik, performansın temelidir.',
        ],
      },
      {
        type: 'table',
        title: 'Kamp takvimi',
        columns: [
          { key: 'donem', label: 'Dönem' },
          { key: 'odak', label: 'Odak' },
        ],
        rows: [
          { donem: '6–8 hafta önce', odak: 'Kondisyon + teknik hacim' },
          { donem: '3–4 hafta önce', odak: 'Sparring + taktik' },
          { donem: '1–2 hafta önce', odak: 'Taper, tazelenme' },
          { donem: 'Maç haftası', odak: 'Hafif teknik, tartı, zihin' },
        ],
      },
    ],
  },
]
