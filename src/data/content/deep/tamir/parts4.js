export const tamirParts4 = [
  {
    id: 'elektrik-temel',
    title: 'Elektriğin Temelleri: Gerilim, Akım, Direnç',
    kicker: 'Volt · Amper · Ohm',
    intro:
      'Elektrik işine girmeden önce üç temel kavramı bilmek gerekir: gerilim, akım ve direnç. Bunlar olmadan hiçbir ölçüm anlamlı değildir.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Gerilim (volt, V), elektrik potansiyeli farkıdır. Ev prizleri Türkiye’de 220–230 V AC sağlar. Gerilim, suyun basıncı gibidir: yüksek gerilim, güçlü itiş demektir. Bu yüzden 220 V tehlikelidir; 12 V genellikle güvenlidir.',
          'Akım (amper, A), birim zamanda akan elektrik yüküdür. Suyun debisi gibidir. Bir cihazın çektiği akım, gücüne bağlıdır. 2200 W’lık bir ısıtıcı yaklaşık 10 A çeker. Sigorta ve kablo, bu akıma göre seçilir.',
          'Direnç (ohm, Ω), akıma karşı gösterilen zorluktur. Ohm kanunu: V = I × R. Bu denklem, ölçüm ve hesabın temelidir. Direnç arttıkça akım azalır; aynı gerilimde daha az güç aktarılır.',
          'Güç (watt, W), gerilim ile akımın çarpımıdır: P = V × I. Bir cihazın etiketinde yazan watt değeri, o cihazın maksimum güç tüketimidir. Bu değer, sigorta ve kablo seçiminde kullanılır.',
          'Alternatif akım (AC), yönü ve büyüklüğü sürekli değişen akımdır. Ev prizleri AC’dir; frekans 50 Hz’tir. Doğru akım (DC) ise yönü sabittir; piller ve adaptörler DC sağlar. Ölçü aletinin AC/DC modu doğru seçilmelidir.',
        ],
      },
      {
        type: 'table',
        title: 'Temel büyüklükler',
        columns: [
          { key: 'buyukluk', label: 'Büyüklük' },
          { key: 'birim', label: 'Birim' },
          { key: 'benzetme', label: 'Benzetme' },
        ],
        rows: [
          { buyukluk: 'Gerilim', birim: 'Volt (V)', benzetme: 'Su basıncı' },
          { buyukluk: 'Akım', birim: 'Amper (A)', benzetme: 'Su debisi' },
          { buyukluk: 'Direnç', birim: 'Ohm (Ω)', benzetme: 'Boru daralması' },
          { buyukluk: 'Güç', birim: 'Watt (W)', benzetme: 'İş yapma hızı' },
        ],
        note: 'V = I × R ve P = V × I, elektriğin iki temel denklemidir.',
      },
      {
        type: 'callout',
        tone: 'warning',
        title: '220 V tehlikesi',
        body:
          '220 V, insan hayatını tehdit eder. Islak ciltte direnç düşer, çarpılma riski artar. Elektrik işlerinde sigortayı kapat, gerilimsizliği ölç, yalıtımlı alet kullan. Bu üç adım, atlanmaması gereken bir zincirdir.',
      },
    ],
  },

  {
    id: 'elektrik-olcum',
    title: 'Multimetre Kullanımı',
    kicker: 'Gerilim · Direnç · Süreklilik',
    intro:
      'Multimetre, elektriğin gözüdür. Doğru kullanım, arızayı dakikalar içinde bulur; yanlış kullanım, aleti ve kişiyi riske atar.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Gerilim ölçümü, en sık kullanılan moddur. Multimetre V~ (AC) konumuna alınır; problar prize veya kabloya paralel bağlanır. Ölçüm sırasında seri bağlantı yapılmaz; seri bağlantı, kısa devreye yol açar.',
          'Direnç ölçümü, gerilimsiz hatta yapılır. Multimetre Ω konumuna alınır; problar direncin iki ucuna bağlanır. Gerilim altında direnç ölçmek, yanlış değer verir ve aleti bozabilir. Direnç ölçümünden önce hattı izole et.',
          'Süreklilik (continuity) testi, bir bağlantının kopuk olup olmadığını gösterir. Multimetre süreklilik konumuna alınır; problar iki uca bağlanır. Sesli uyarı veya düşük değer, bağlantının sağlam olduğunu gösterir. Bu test, sigorta ve kablo kontrolünde kullanılır.',
          'Akım ölçümü, daha dikkat gerektirir. Multimetre seri bağlanır; yani akım, aletin içinden geçer. Yanlış modda yapılan akım ölçümü, sigortayı attırabilir. Ev tesisatında akım ölçümü genellikle pens ampermetre ile yapılır.',
          'Multimetre seçimi, doğruluk ve güvenlik açısından önemlidir. CAT III veya CAT IV kategorisi, ev ve sanayi tesisatında güvenli ölçüm sağlar. Ucuz ve kategorisiz aletler, yüksek gerilimde tehlike yaratır.',
        ],
      },
      {
        type: 'table',
        title: 'Ölçüm modları',
        columns: [
          { key: 'mod', label: 'Mod' },
          { key: 'baglanti', label: 'Bağlantı' },
          { key: 'uyari', label: 'Uyarı' },
        ],
        rows: [
          { mod: 'Gerilim (V~)', baglanti: 'Paralel', uyari: 'Doğru kademe seç' },
          { mod: 'Direnç (Ω)', baglanti: 'Gerilimsiz', uyari: 'Hattı izole et' },
          { mod: 'Süreklilik', baglanti: 'Gerilimsiz', uyari: 'Sesli uyarı' },
          { mod: 'Akım (A)', baglanti: 'Seri', uyari: 'Pens ampermetre tercih' },
        ],
        note: 'Gerilim paralel, akım seri ölçülür. Karıştırmak kısa devre demektir.',
      },
      {
        type: 'cards',
        title: 'Dört kural',
        columns: 2,
        items: [
          { icon: 'Target', title: 'Doğru mod', body: 'V, Ω, A. Yanlış mod aleti bozar.' },
          { icon: 'Shield', title: 'İzole et', body: 'Direnç ve süreklilik gerilimsiz ölçülür.' },
          { icon: 'Activity', title: 'Kategori', body: 'CAT III/IV, ev ve sanayi için güvenli.' },
          { icon: 'Eye', title: 'Kademe', body: 'Bilinmeyen değerde en yüksek kademeden başla.' },
        ],
      },
    ],
  },

  {
    id: 'elektrik-kablo',
    title: 'Kablo Kesiti ve Sigorta Seçimi',
    kicker: 'mm² · Amper · Hat',
    intro:
      'Yanlış kesit veya yanlış sigorta, yangının en sık nedenidir. Kablo, sigortadan önce yanmamalıdır.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Kablo kesiti (mm²), taşıyabileceği akımı belirler. Aydınlatma hatları genellikle 1,5 mm²; priz hatları 2,5 mm²; ana hatlar ve büyük cihazlar 4–6 mm² kabloyla çekilir. Kesit küçükse, kablo ısınır ve yanar.',
          'Sigorta (MCB), hattı aşırı akımdan korur. Sigorta değeri, kablo kesitine göre seçilir; keyfi büyütülmez. 2,5 mm² kablo için 16 A, 1,5 mm² için 10 A tipik değerlerdir. Daha büyük sigorta, kabloyu korumasız bırakır.',
          'Hat uzunluğu, gerilim düşümünü etkiler. Uzun hatlarda, kesit bir kademe büyütülür. Aksi hâlde hat sonunda gerilim düşer, cihazlar zayıf çalışır. 20 metreden uzun hatlarda bu hesap önemlidir.',
          'Kablo renkleri, işlevi gösterir: kahverengi faz (L), mavi nötr (N), sarı-yeşil toprak (PE). Eski tesisatta farklı renkler olabilir; bu yüzden ölçüm yapmadan renge güvenilmez.',
          'Kablo ekleme, uygun klemens (Wago) ile yapılır. Bantla ek, güvenli değildir; ısınma ve ark riski taşır. Ek noktaları, kutu içinde ve erişilebilir olmalıdır. Duvar içinde ek yapılmaz.',
        ],
      },
      {
        type: 'table',
        title: 'Kesit ve sigorta',
        columns: [
          { key: 'kesit', label: 'Kesit (mm²)' },
          { key: 'akis', label: 'Tipik akım' },
          { key: 'sigorta', label: 'Sigorta' },
          { key: 'kullanim', label: 'Kullanım' },
        ],
        rows: [
          { kesit: '1,5', akis: '~14 A', sigorta: '10 A', kullanim: 'Aydınlatma' },
          { kesit: '2,5', akis: '~19 A', sigorta: '16 A', kullanim: 'Priz' },
          { kesit: '4', akis: '~26 A', sigorta: '20 A', kullanim: 'Büyük cihaz' },
          { kesit: '6', akis: '~34 A', sigorta: '32 A', kullanim: 'Ana hat' },
        ],
        note: 'Sigorta, kabloyu koruyacak şekilde seçilir; büyütülmez.',
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'Yangın riski',
        body:
          'Sigortayı büyütmek, kabloyu korumasız bırakır. Kablo aşırı akımda ısınır, izolasyonu erir ve yangın çıkar. “Sigorta atıyor, büyük takayım” yaklaşımı, en tehlikeli elektrik hatasıdır. Sigorta atıyorsa, nedenini bul.',
      },
    ],
  },

  {
    id: 'elektrik-topraklama',
    title: 'Topraklama ve Kaçak Akım',
    kicker: 'PE · RCD · Hayat',
    intro:
      'Topraklama, elektriğin görünmez can simidi. Kaçak akım rölesiyle birlikte, insan hayatını korur.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Topraklama (PE), cihaz gövdesinin toprağa bağlanmasıdır. Bir kaçak olduğunda, akım gövde yerine toprağa akar. Bu, çarpılma riskini azaltır. Toprak hattı olmayan priz, cihazı korumaz.',
          'Kaçak akım rölesi (RCD), toprağa kaçan akımı algılar. 30 mA eşiği, insan için güvenli sınırdır. RCD, 30 milisaniyede devreyi keser. Bu süre, çarpılmanın ölümcül olmasını önler.',
          'RCD, sigortanın yerine geçmez. Sigorta aşırı akımı, RCD kaçak akımı keser. İkisi birlikte çalışır. Panoda hem MCB hem RCD bulunmalıdır.',
          'RCD test butonu, ayda bir basılmalıdır. Buton, devreyi anında açmalıdır. Açmıyorsa, röle arızalıdır ve koruma devre dışıdır. Bu tek alışkanlık, hayat kurtarır.',
          'Eski yapılarda toprak hattı eksik olabilir. Bu durumda prizlerde toprak yoktur. Çözüm, tesisat yenilemesi veya lokal topraklama yapılmasıdır. Cihazı topraksız prize takmak, riski kabul etmek demektir.',
        ],
      },
      {
        type: 'table',
        title: 'Koruma katmanları',
        columns: [
          { key: 'katman', label: 'Katman' },
          { key: 'korur', label: 'Neyi korur' },
          { key: 'test', label: 'Test' },
        ],
        rows: [
          { katman: 'Topraklama (PE)', korur: 'Cihaz gövdesi', test: 'Toprak ölçümü' },
          { katman: 'RCD (30 mA)', korur: 'İnsan', test: 'Aylık buton' },
          { katman: 'MCB (sigorta)', korur: 'Kablo', test: 'Aşırı yük testi' },
        ],
        note: 'Üç katman birlikte çalışır; biri eksikse koruma yarımdır.',
      },
      {
        type: 'cards',
        title: 'Üç katman',
        columns: 3,
        items: [
          { icon: 'Shield', title: 'Toprak', body: 'Kaçak akımı güvenli yola taşır.' },
          { icon: 'HeartPulse', title: 'RCD', body: 'Kaçak akımı 30 ms’de keser.' },
          { icon: 'Zap', title: 'Sigorta', body: 'Aşırı akımda kabloyu korur.' },
        ],
      },
    ],
  },

  {
    id: 'elektrik-armatur',
    title: 'Armatür ve Aydınlatma',
    kicker: 'LED · Trafo · Dimmer',
    intro:
      'Aydınlatma, elektriğin en görünür yüzüdür. Doğru armatür ve doğru bağlantı, hem konfor hem güvenlik sağlar.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'LED armatürler, akkor lambalara göre çok daha verimlidir. Aynı ışık için %80 daha az enerji tüketir. Ancak LED, ısıyı arkaya atar; bu yüzden havalandırma önemlidir. Kapalı armatürde LED, erken bozulur.',
          'LED şerit ve spotlarda trafo (sürücü) gerekir. Trafo, 220 V’u LED’in ihtiyaç duyduğu gerilime çevirir. Trafo kapasitesi, toplam LED gücünden en az %20 fazla olmalıdır. Aksi hâlde trafo ısınır ve bozulur.',
          'Dimmer (kısıcı), ışık seviyesini ayarlar. Her LED dimmer ile uyumlu değildir. Dimmer uyumsuzsa, ışık titrer veya LED bozulur. Dimmer alırken “dimmable” etiketli LED ve uyumlu dimmer seçilmelidir.',
          'Avize ve sarkıt montajında, tavan taşıyıcısı doğru seçilmelidir. Ağır avizede, alçıpan dübeli yeterli değildir; beton veya profil gerekir. Taşıyıcı, avize ağırlığının birkaç katını taşımalıdır.',
          'Banyo ve dış mekân armatürleri, IP (koruma) sınıfına göre seçilir. Banyoda IP44, duş içinde IP65; dış mekânda IP65 ve üzeri. Yanlış IP sınıfı, nem ve su nedeniyle kısa devreye yol açar.',
        ],
      },
      {
        type: 'table',
        title: 'IP sınıfları',
        columns: [
          { key: 'ip', label: 'IP' },
          { key: 'koruma', label: 'Koruma' },
          { key: 'yer', label: 'Uygun yer' },
        ],
        rows: [
          { ip: 'IP20', koruma: 'Katı cisim', yer: 'Kuru iç mekân' },
          { ip: 'IP44', koruma: 'Sıçrama', yer: 'Banyo' },
          { ip: 'IP65', koruma: 'Su jeti', yer: 'Duş / dış' },
          { ip: 'IP67', koruma: 'Kısa süreli daldırma', yer: 'Havuz kenarı' },
        ],
        note: 'Yanlış IP sınıfı, nem kaynaklı kısa devre ve yangın riski demektir.',
      },
      {
        type: 'callout',
        tone: 'info',
        title: 'LED trafosu',
        body:
          'LED trafosu, toplam gücün en az %20 üzerinde seçilmelidir. Örneğin 60 W LED için 75–100 W trafo. Aksi hâlde trafo sürekli tam yükte çalışır, ısınır ve ömrü kısalır. Trafoyu havalandırılan bir yere monte et.',
      },
    ],
  },

  {
    id: 'elektrik-ariza',
    title: 'Elektrik Arızası Teşhisi',
    kicker: 'Sigorta · Priz · Anahtar',
    intro:
      'Elektrik arızası, doğru sırayla aranırsa dakikalar içinde bulunur. Rastgele kurcalamak, arızayı büyütür.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'İlk adım, arızanın kapsamını belirlemektir. Tek priz mi, tek oda mı, tüm ev mi? Tek prizse, o priz ve bağlantısı; tek odaysa, oda sigortası; tüm evse, ana sigorta veya RCD kontrol edilir.',
          'Sigorta atıyorsa, önce o hattaki tüm cihazları çıkar. Sigortayı aç; tekrar atıyorsa, hat kaçağı veya kısa devre vardır. Atmıyorsa, cihazlardan biri arızalıdır; tek tek takarak bulunur.',
          'RCD atıyorsa, nemli priz, hasarlı kablo veya arızalı cihaz aranır. RCD, kaçak akımı algıladığı için, arıza genellikle toprakla temas eden bir noktadadır. Banyo ve dış prizler ilk şüphelilerdir.',
          'Priz çalışmıyorsa, önce başka bir prizde test edilir. Cihaz sağlamsa, priz sökülür ve bağlantı kontrol edilir. Gevşek kablo, yanmış terminal veya kopuk köprü, sık nedenlerdir.',
          'Anahtar çalışmıyorsa, ampul kontrol edilir; ampul sağlamsa, anahtar sökülür. Anahtar arızalıysa değiştirilir. Anahtar arkasındaki kabloların gevşemesi de sık nedendir.',
        ],
      },
      {
        type: 'table',
        title: 'Arıza matrisi',
        columns: [
          { key: 'belirti', label: 'Belirti' },
          { key: 'ilk', label: 'İlk kontrol' },
          { key: 'sonra', label: 'Sonra' },
        ],
        rows: [
          { belirti: 'Sigorta atıyor', ilk: 'Cihazları çıkar', sonra: 'Hat kaçağı' },
          { belirti: 'RCD atıyor', ilk: 'Nemli priz', sonra: 'Hasarlı cihaz' },
          { belirti: 'Priz çalışmıyor', ilk: 'Cihaz testi', sonra: 'Bağlantı' },
          { belirti: 'Anahtar çalışmıyor', ilk: 'Ampul', sonra: 'Anahtar' },
        ],
        note: 'Kapsamı belirle, sonra daralt. Rastgele kurcalama arızayı büyütür.',
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'Islak elle çalışma',
        body:
          'Elektrik arızası ararken ellerin ve zeminin kuru olmalıdır. Islak ciltte direnç düşer, çarpılma riski artar. Lastik tabanlı ayakkabı, yalıtımlı alet ve kontrol kalemi kullan. Emin değilsen, elektrikçi çağır.',
      },
    ],
  },

  {
    id: 'elektrik-akilli-ev',
    title: 'Akıllı Ev ve Otomasyon',
    kicker: 'Wi-Fi · Röle · Senaryo',
    intro:
      'Akıllı ev, konfor kadar güvenlik ve enerji tasarrufu da sağlar. Ancak temelsiz kurulum, sorun üretir.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Akıllı anahtar ve prizler, Wi-Fi veya Zigbee ile çalışır. Wi-Fi cihazlar doğrudan ağa bağlanır; Zigbee cihazlar bir hub üzerinden bağlanır. Zigbee, daha az enerji tüketir ve daha stabil çalışır; Wi-Fi, kurulumu daha kolaydır.',
          'Akıllı röle, mevcut anahtarın arkasına takılır ve lambayı uzaktan kontrol eder. Röle, nötr hat gerektirir. Nötr hattı olmayan eski tesisatta röle çalışmaz. Bu, kurulum öncesi kontrol edilmesi gereken ilk şeydir.',
          'Senaryo (otomasyon), cihazların belirli koşullarda çalışmasıdır. “Gün batımında ışıklar açılsın”, “hareket algılanınca koridor aydınlansın” gibi. Senaryolar, enerji tasarrufu ve güvenlik sağlar.',
          'Akıllı ev cihazları, güvenlik açısından dikkat ister. Zayıf şifre, güncel olmayan yazılım ve güvenli olmayan ağ, cihazların ele geçirilmesine yol açar. Güçlü şifre, iki faktörlü doğrulama ve düzenli güncelleme şarttır.',
          'Akıllı ev, temel elektrik altyapısına dayanır. Topraklama, RCD ve doğru kesit olmadan akıllı cihaz eklemek, riski artırır. Önce temel güvenlik, sonra otomasyon.',
        ],
      },
      {
        type: 'cards',
        title: 'Dört ilke',
        columns: 2,
        items: [
          { icon: 'Wifi', title: 'Protokol', body: 'Wi-Fi kolay, Zigbee stabil. İhtiyaca göre seç.' },
          { icon: 'Plug', title: 'Nötr hat', body: 'Akıllı röle nötr ister. Önce kontrol et.' },
          { icon: 'Calendar', title: 'Senaryo', body: 'Koşul + eylem. Enerji ve güvenlik.' },
          { icon: 'Lock', title: 'Güvenlik', body: 'Güçlü şifre, güncelleme, ayrı ağ.' },
        ],
      },
    ],
  },
]
