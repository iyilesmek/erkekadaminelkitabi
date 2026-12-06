export const tamirParts2 = [
  {
    id: 'alet-bilgisi',
    title: 'El Aletleri: Doğru Alet, Doğru İş',
    kicker: 'Anahtar · Matkap · Kesici',
    intro:
      'Bir işin yarısı doğru aleti seçmektir. Yanlış alet, işi değil malzemeyi bozar; çoğu zaman da eli yaralar.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Anahtar seçimi, cıvata başına tam oturan ağızla başlar. Gevşek anahtar, cıvata başını yalar; bir sonraki denemede iş imkânsızlaşır. Ayarlı anahtar pratiktir ama tork kontrolü zordur; kritik bağlantılarda (fren, gaz, taşıyıcı) sabit ölçülü anahtar tercih edilir.',
          'Tornavida seçiminde uç, vida başına tam oturmalıdır. Yıldız vida için düz uç kullanmak, hem vidayı hem eli riske atar. Elektrik işlerinde yalıtımlı saplı tornavida şarttır; sıradan tornavida, gerilim altında bir iletkendir.',
          'Matkapta üç değişken vardır: güç, devir ve uç. Beton için darbeli mod ve beton ucu; ahşap için yüksek devir ve ahşap ucu; metal için düşük devir ve HSS ucu. Uç çapı, dübel çapıyla aynı olmalıdır. Aksi hâlde dübel ya boşlukta döner ya da girmez.',
          'Kesici aletlerde keskinlik güvenliktir. Kör testere kayar, kör bıçak zorlanır, zorlanan el kontrolü kaybeder. Kesme yönü daima vücuttan uzağa olmalı; malzeme mengene veya kelepçeyle sabitlenmelidir.',
          'Alet bakımı, kullanım kadar önemlidir. Paslı alet, sürtünmeyi artırır; yağsız mengene, diş sıyırır. Basit bir bakım rutini — temizle, kurula, yağla, yerine kaldır — alet ömrünü ikiye katlar.',
        ],
      },
      {
        type: 'table',
        title: 'Alet seçim tablosu',
        columns: [
          { key: 'is', label: 'İş' },
          { key: 'alet', label: 'Doğru alet' },
          { key: 'yanlis', label: 'Yaygın yanlış' },
        ],
        rows: [
          { is: 'Cıvata sökme', alet: 'Tam ölçü ağız anahtar', yanlis: 'Gevşek ayarlı anahtar' },
          { is: 'Vida sıkma', alet: 'Vidaya uygun uç', yanlis: 'Düz uçla yıldız vida' },
          { is: 'Beton delme', alet: 'Darbeli matkap + beton ucu', yanlis: 'Ahşap ucuyla zorlamak' },
          { is: 'Boru kesme', alet: 'Boru kesici', yanlis: 'Demir testeresiyle eğri kesim' },
          { is: 'Kablo sıyırma', alet: 'Kablo sıyırıcı', yanlis: 'Dişle veya bıçakla sıyırmak' },
        ],
        note: 'Doğru alet, işi hızlandırmaz sadece; malzemeyi ve eli de korur.',
      },
      {
        type: 'cards',
        title: 'Beş temel alet kuralı',
        columns: 2,
        items: [
          { icon: 'Ruler', title: 'Tam oturma', body: 'Anahtar ve tornavida, başa tam oturmalı. Gevşek alet, başı bozar.' },
          { icon: 'Shield', title: 'Yalıtım', body: 'Elektrikte yalıtımlı sap şart. Sıradan metal sap, iletkendir.' },
          { icon: 'Target', title: 'Doğru uç', body: 'Malzemeye göre uç seç. Yanlış uç, deliği ve ucu mahveder.' },
          { icon: 'Scissors', title: 'Keskinlik', body: 'Kör alet kayar. Keskinlik, güvenliğin parçasıdır.' },
          { icon: 'RotateCcw', title: 'Bakım', body: 'Temizle, kurula, yağla. Bakımlı alet iki kat uzun ömürlüdür.' },
        ],
      },
    ],
  },

  {
    id: 'su-tesisati-ileri',
    title: 'Tesisat: Basınç, Boru ve Vana',
    kicker: 'Basınç · Boru türü · Vana',
    intro:
      'Tesisatın dili basınçtır. Basıncı anlamadan yapılan müdahale, sızıntıyı başka bir yere taşır.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Ev tesisatı genellikle 2–4 bar basınçla çalışır. Basınç düşükse musluk zayıf akar, yüksekse contalar zorlanır ve sızıntı başlar. Şebeke basıncı dalgalıysa, girişe basınç düşürücü vana takılır.',
          'Boru türleri, kullanım yerine göre seçilir. PPRC (plastik) sıcak-soğuk su ve ısıtma için yaygındır; bakır, dayanıklı ve uzun ömürlüdür; galvaniz çelik eski yapılarda görülür ve zamanla korozyona uğrar. Yanlış boru seçimi, kısa sürede patlamaya yol açar.',
          'Vana tipleri işlevi belirler: küresel vana (aç/kapa), kelebek vana (kısma), çek valf (tek yön), basınç düşürücü. Her vananın yönü vardır; ters takılan çek valf iş görmez. Vana üzerindeki ok, akış yönünü gösterir.',
          'Su kaçağı teşhisinde üç adım: sayaç testi, görsel kontrol ve basınç testi. Sayaç, musluklar kapalıyken dönüyorsa hat kaçırıyor demektir. Görsel kontrol, ıslak noktayı; basınç testi, gizli kaçağı bulur.',
          'Kışın donma riski olan bölgelerde borular yalıtılmalı, dış musluklar kapatılmalıdır. Donan boru, basınçla çatlar; çözüldüğünde ise su basar. Önlem, tamirden her zaman ucuzdur.',
        ],
      },
      {
        type: 'table',
        title: 'Boru türleri',
        columns: [
          { key: 'tur', label: 'Boru' },
          { key: 'kullanim', label: 'Kullanım' },
          { key: 'not', label: 'Not' },
        ],
        rows: [
          { tur: 'PPRC', kullanim: 'Sıcak/soğuk su, ısıtma', not: 'Ek yerleri kaynak; doğru sıcaklık şart.' },
          { tur: 'Bakır', kullanim: 'Su, gaz, ısıtma', not: 'Uzun ömürlü, pahalı; lehim/pres gerekir.' },
          { tur: 'Galvaniz çelik', kullanim: 'Eski yapılar', not: 'Korozyona açık; değiştirilmesi önerilir.' },
          { tur: 'PEX', kullanim: 'Yerden ısıtma, su', not: 'Esnek; bağlantı rekoru doğru olmalı.' },
        ],
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'Basınç testi',
        body:
          'Yeni tesisatta basınç testi yapılmadan duvar kapatılmaz. Test, hattın sızdırmadığını kanıtlar. Test sonrası basınç düşüyorsa, ek yerleri ve rekorlar tek tek kontrol edilir. Duvar kapandıktan sonra kaçak bulmak, kat kat pahalıdır.',
      },
    ],
  },

  {
    id: 'elektrik-guvenlik-ileri',
    title: 'Elektrik: Pano, Kaçak Akım ve Topraklama',
    kicker: 'Pano · RCD · Toprak',
    intro:
      'Elektrikte güvenlik, üç katmana dayanır: sigorta, kaçak akım rölesi ve topraklama. Biri eksikse koruma yarımdır.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Sigorta (MCB), aşırı akımı keser. Kablo ısınmadan devreyi açar. Ancak sigorta, insanı çarpmaktan korumaz; sadece hattı yanmaktan korur. Bu yüzden sigorta tek başına yeterli değildir.',
          'Kaçak akım rölesi (RCD), toprağa kaçan akımı algılar ve 30 milisaniyede keser. İnsan hayatını koruyan asıl eleman budur. Ayda bir test butonuna basılmalı; çalışmıyorsa derhal değiştirilmelidir.',
          'Topraklama, kaçak akımın güvenli yoldan toprağa akmasını sağlar. Toprak hattı olmayan priz, RCD ile bile tam koruma sağlamaz. Eski yapılarda toprak hattı eksik olabilir; bu, ciddi bir risktir.',
          'Pano etiketlemesi, sonraki arızanın kaderini belirler. Hangi sigorta hangi odayı besliyor? Etiket yoksa, her arızada deneme-yanılma yapılır. Bu, hem zaman hem güvenlik kaybıdır.',
          'Elektrik işlerinde yetkinlik sınırı nettir: priz/anahtar değişimi ve avize montajı yapılabilir; pano değişimi, ana hat ve topraklama sistemi uzman işidir. Sınırı bilmek, ustalığın parçasıdır.',
        ],
      },
      {
        type: 'table',
        title: 'Koruma katmanları',
        columns: [
          { key: 'katman', label: 'Katman' },
          { key: 'korur', label: 'Neyi korur' },
          { key: 'sinir', label: 'Sınırı' },
        ],
        rows: [
          { katman: 'Sigorta (MCB)', korur: 'Kabloyu aşırı akımdan', sinir: 'İnsanı çarpmadan korumaz' },
          { katman: 'Kaçak akım (RCD)', korur: 'İnsanı toprak kaçağından', sinir: 'Aylık test şart' },
          { katman: 'Topraklama', korur: 'Kaçak akımın güvenli akışını', sinir: 'Hat yoksa koruma zayıf' },
        ],
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'Aylık RCD testi',
        body:
          'Kaçak akım rölesinin üzerindeki test butonuna ayda bir bas. Buton, devreyi anında açmalı. Açmıyorsa röle arızalıdır ve insan koruması devre dışıdır; vakit kaybetmeden değiştir. Bu tek alışkanlık, hayat kurtarır.',
      },
    ],
  },

  {
    id: 'duvar-zemin-ileri',
    title: 'Duvar, Zemin ve Yalıtım',
    kicker: 'Nem · Yalıtım · Tamir',
    intro:
      'Duvar ve zemin işleri, görünen yüzeyin altındaki nem ve taşıyıcı katmanla ilgilidir. Yüzeyi boyamak, nedeni çözmez.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Duvar nemi üç kaynaktan gelir: tesisat kaçağı, yükselen zemin nemi (kapilarite) ve yoğuşma. Her birinin çözümü farklıdır. Kaçak varsa tesisat onarılır; kapilarite varsa yatay yalıtım gerekir; yoğuşma varsa havalandırma ve ısı yalıtımı düzenlenir.',
          'Yükselen nem, duvarın alt kısmında tuzlanma ve boya kabarmasıyla kendini gösterir. Boyayı kazıyıp yeniden boyamak, birkaç ayda aynı soruna döner. Kalıcı çözüm, nemi kaynağında kesmektir.',
          'Zemin kaplamasında alt zemin hazırlığı belirleyicidir. Tozlu, yağlı veya nemli zemin üzerine yapılan kaplama, kısa sürede ayrılır. Astar ve nem ölçümü, kaplamadan önce yapılır.',
          'Ses ve ısı yalıtımı, konforu doğrudan etkiler. Dış duvarda ısı yalıtımı, iç yüzeyde yoğuşmayı azaltır; şap altında ses yalıtımı, darbeli gürültüyü keser. Yalıtım, sonradan eklenmesi pahalı bir yatırımdır.',
          'Küçük çatlaklar genellikle sıva hareketidir; yapısal çatlaklar ise geniş, derin ve aktif olanlardır. Genişleyen çatlak, uzman gerektirir. Çatlağın hareketini izlemek için kenarlarına alçı sıva ile iz yapılır.',
        ],
      },
      {
        type: 'table',
        title: 'Nem türleri',
        columns: [
          { key: 'tur', label: 'Tür' },
          { key: 'belirti', label: 'Belirti' },
          { key: 'cozum', label: 'Çözüm' },
        ],
        rows: [
          { tur: 'Tesisat kaçağı', belirti: 'Leke, sürekli damlama', cozum: 'Kaçağı onar' },
          { tur: 'Kapilarite', belirti: 'Alt kısımda tuzlanma', cozum: 'Yatay yalıtım' },
          { tur: 'Yoğuşma', belirti: 'Soğuk yüzeyde damlacık', cozum: 'Havalandırma + ısı yalıtımı' },
        ],
      },
    ],
  },

  {
    id: 'guvenlik-ve-ilk-yardim-ev',
    title: 'Ev Kazaları ve İlk Müdahale',
    kicker: 'Kesik · Yanık · Elektrik',
    intro:
      'Ev ustalığının en önemli parçası, kaza anında ne yapacağını bilmektir. Doğru ilk müdahale, iyileşmeyi belirler.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Kesiklerde ilk adım, temizlik ve baskıdır. Yarayı temiz suyla yıka, kanamayı temiz bezle 5–10 dakika bastır. Derin, kenarları açık veya kirli yaralarda tetanos ve dikiş için sağlık kuruluşuna git.',
          'Yanıklarda ilk dakikalar kritiktir. Yanığı 10–20 dakika serin akan su altında tut. Diş macunu, yağ veya yoğurt sürme; bunlar ısıyı hapseder. Kabarcıkları patlatma. Geniş, derin veya yüz/eklem yanıklarında acil servise başvur.',
          'Elektrik çarpmasında önce akım kesilir. Sigortayı kapatmadan kişiye dokunma. Akım kesildikten sonra solunum ve nabız kontrol edilir; gerekirse 112 aranır ve temel yaşam desteğine başlanır.',
          'Göz yaralanmalarında ovma yok. Temiz suyla yıka, gözü kapat ve sağlık kuruluşuna git. Kimyasal sıçramada en az 15 dakika yıkama yapılır.',
          'Evde bir ilk yardım çantası bulundur: steril gazlı bez, sargı, yara bandı, antiseptik, eldiven, makas, yanık örtüsü. Çantanın içeriğini altı ayda bir kontrol et; son kullanma tarihi geçenleri değiştir.',
        ],
      },
      {
        type: 'cards',
        title: 'Dört acil durum',
        columns: 2,
        items: [
          { icon: 'Droplets', title: 'Kesik', body: 'Temizle, baskı uygula, steril kapat. Derin yarada acil.' },
          { icon: 'Flame', title: 'Yanık', body: 'Serin su 10–20 dk. Kabarcığı patlatma. Geniş yanıkta acil.' },
          { icon: 'Zap', title: 'Elektrik', body: 'Önce akımı kes. Sonra solunum kontrolü ve 112.' },
          { icon: 'Eye', title: 'Göz', body: 'Ovma. Temiz suyla yıka, kapat, sağlık kuruluşuna git.' },
        ],
      },
      {
        type: 'callout',
        tone: 'warning',
        title: '112',
        body:
          'Bilinç kaybı, kontrol edilemeyen kanama, geniş yanık, elektrik çarpması ve göz yaralanmasında vakit kaybetmeden 112’yi ara. İlk yardım, tedavinin yerini tutmaz; doğru yönlendirme hayat kurtarır.',
      },
    ],
  },
]
