export const tamirParts7 = [
  {
    id: 'merdiven-guvenligi',
    title: 'Yüksekte Çalışma ve Merdiven Güvenliği',
    kicker: 'Basamak · Denge · Düşme',
    intro:
      'Ev kazalarında düşmeler, kesiklerden sonra ikinci sıradadır. Merdiven, en basit ama en tehlikeli ekipmandır.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Merdiven seçimi, işin yüksekliğine göre yapılır. Ev tipi merdivenler genellikle 2–3 metreye kadar uzanır. Merdiven, erişmek istediğin yüksekliğin en az 1 metre üzerinde olmalıdır; böylece en üst basamaklara çıkmak zorunda kalmazsın. Denge kaybının en sık nedeni, son basamaklara uzanmaya çalışmaktır.',
          'Kurulum, merdiven güvenliğinin temelidir. Merdiven düz, sert ve kuru bir zemine kurulmalıdır. Halı veya kaygan zemin, ayakların kaymasına yol açar. Açılır merdivenlerde (merdiven iskelesi) kilit mekanizması tam açık ve yerine oturmuş olmalıdır. Yarım kilitli merdiven, yük altında kapanabilir.',
          'Denge, üç nokta kuralıyla korunur: iki ayak ve bir el sürekli temas hâlinde olmalıdır. Aynı anda iki elle çalışmak, dengeyi bozar. Aletleri kemere veya boyun askısına takmak, iki elin serbest kalmasını sağlar. Bir kovayı merdivenin üst basamağına koymak, ağırlık merkezini kaydırır.',
          'Uzanma, merdiven güvenliğinin en çok ihlal edilen kuralıdır. Merdiveni yeniden konumlandırmak yerine yana uzanmak, düşmenin en yaygın nedenidir. Gövdeni merdivenin dışına çıkarmadan çalış; ulaşamıyorsan merdiveni taşı. Bu, bir dakikalık bir iş gibi görünse de hayat kurtarır.',
          'Yüksekte çalışırken, zeminin altında ne olduğunu bilmek de önemlidir. Elektrik hattı, cam yüzey veya sivri cisimler; düşme durumunda riski büyütür. Mümkünse ikinci bir kişi merdiveni tutmalı veya zemini gözetlemelidir. Tek başına yüksekte çalışmak, her zaman son çare olmalıdır.',
        ],
      },
      {
        type: 'table',
        title: 'Merdiven kuralları',
        columns: [
          { key: 'kural', label: 'Kural' },
          { key: 'neden', label: 'Neden' },
        ],
        rows: [
          { kural: '1 m yüksek merdiven', neden: 'Son basamağa çıkmayı önler' },
          { kural: 'Düz sert zemin', neden: 'Kaymayı önler' },
          { kural: 'Tam kilit', neden: 'Kapanmayı önler' },
          { kural: 'Üç nokta teması', neden: 'Denge' },
          { kural: 'Uzanma yok', neden: 'Düşmeyi önler' },
        ],
        note: 'Merdiveni taşımak 10 saniye sürer; düşmek aylarca sürer.',
      },
      {
        type: 'cards',
        title: 'Dört hazırlık',
        columns: 2,
        items: [
          { icon: 'Ruler', title: 'Yükseklik', body: 'Erişim + 1 m. Son basamağa çıkma.' },
          { icon: 'Home', title: 'Zemin', body: 'Düz, sert, kuru. Halıda kaymaz ayak.' },
          { icon: 'Lock', title: 'Kilit', body: 'Tam açık. Yarım kilit kapanır.' },
          { icon: 'Shield', title: 'Üç nokta', body: 'İki ayak + bir el. Aletleri askıya tak.' },
        ],
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'Tek başına yüksekte çalışma',
        body:
          'Tek başına yüksekte çalışırken düşersen, yardım çağıracak kimse olmayabilir. Telefonu yanında taşı, kapıyı kilitleme, birine haber ver. Mümkünse ikinci bir kişi bulundur. Bu önlem, sıkıcı görünse de hayat kurtarır.',
      },
    ],
  },

  {
    id: 'elektrikli-alet',
    title: 'Elektrikli Aletler: Seçim ve Bakım',
    kicker: 'Matkap · Taşlama · Testere',
    intro:
      'Elektrikli alet, işi hızlandırır ama yanlış kullanıldığında ciddi yaralanma üretir. Doğru alet, doğru uç, doğru koruma.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Matkap seçimi, delme malzemesine göre yapılır. Beton ve tuğla için darbeli matkap; ahşap ve metal için darbesiz matkap yeterlidir. Darbeli matkap, ahşapta kullanılırsa malzemeyi parçalar. Akülü matkaplar, hafif işler için pratiktir; ağır işte kablolu ve güçlü model gerekir.',
          'Taşlama (spiral), metal kesme ve taşlama için kullanılır. Yüksek devirde dönen disk, ciddi yaralanma riski taşır. Koruyucu kapak asla çıkarılmamalıdır. Gözlük, yüz siperi ve eldiven zorunludur. Disk, malzemeye dik ve sabit açıyla tutulur; yandan bastırmak diski kırar.',
          'Dekupaj testeresi, ahşap ve plastikte eğri kesim yapar. Bıçak, malzemeye göre seçilir; yanlış bıçak, yanma veya kırılma yapar. Kesim sırasında malzeme sabitlenmeli, testere kendi hızında ilerletilmelidir. Zorlamak, bıçağı eğer ve kesimi bozar.',
          'Elektrikli alet bakımı, ömrü ve güvenliği belirler. Kablo ezik veya yıpranmışsa kullanılmaz. Fiş ve priz, topraklı olmalıdır. Alet, iş bitiminde temizlenir, havalandırma delikleri tozdan arındırılır. Toz biriken motor, aşırı ısınır ve yanar.',
          'Uzatma kablosu, aletin çektiği akıma uygun olmalıdır. İnce ve uzun kablo, gerilim düşümüne ve ısınmaya yol açar. Kablo, yerde serbest bırakılmamalı; takılma ve kesilme riski vardır. Aleti kablodan çekerek taşımak, kablo iç bağlantısını koparır.',
        ],
      },
      {
        type: 'table',
        title: 'Alet ve malzeme',
        columns: [
          { key: 'alet', label: 'Alet' },
          { key: 'malzeme', label: 'Malzeme' },
          { key: 'koruma', label: 'Koruma' },
        ],
        rows: [
          { alet: 'Darbeli matkap', malzeme: 'Beton, tuğla', koruma: 'Gözlük, maske' },
          { alet: 'Darbesiz matkap', malzeme: 'Ahşap, metal', koruma: 'Gözlük' },
          { alet: 'Spiral', malzeme: 'Metal kesme', koruma: 'Siper, eldiven' },
          { alet: 'Dekupaj', malzeme: 'Ahşap, plastik', koruma: 'Gözlük' },
        ],
        note: 'Koruyucu kapak ve gözlük, isteğe bağlı değildir.',
      },
    ],
  },

  {
    id: 'siva-ve-macun',
    title: 'Sıva ve Macun: Yüzeyi Düzeltmek',
    kicker: 'Alçı · Saten · Zımpara',
    intro:
      'Düzgün yüzey, iyi boyanın ön koşuludur. Sıva ve macun, görünmeyen ama sonucu belirleyen iştir.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Kaba sıva, duvarın ana yüzeyini düzeltir. Kum, çimento ve kireç karışımıyla yapılır; kalın katmanlar hâlinde uygulanır. Kaba sıva kuruduktan sonra ince sıva (saten alçı) çekilir. İnce sıva, pürüzleri kapatır ve boyaya zemin hazırlar.',
          'Saten alçı, ince ve düzgün bir yüzey sağlar. Macun, mala ile ince katmanlar hâlinde sürülür. Kalın tek kat, çatlar ve dökülür. Her kat arasında kuruma beklenir; nemli kat üzerine yeni kat, kabarma yapar.',
          'Macun uygulamasında mala açısı önemlidir. Mala, yüzeye 20–30 derece açıyla tutulur. Fazla macun, kenarlarda birikir ve iz bırakır. Macun, tek yönde değil, çapraz hareketlerle yayılır; böylece yüzey daha düz olur.',
          'Zımpara, kuruyan macunu düzleştirir. 120–180 grit zımpara, ince iş için uygundur. Zımpara, ışık altında yapılmalıdır; ışık, pürüzleri görünür kılar. Toz, mutlaka alınmalı; toz üzerine boya, kabarcık yapar.',
          'Yüzey kontrolü, el ile ve ışıkla yapılır. El, duvar üzerinde gezdirilir; pürüz hissedilirse macunlanır. Işık, duvara yandan tutulur; gölgeler, düz olmayan bölgeleri gösterir. Bu kontrol, boyadan önce yapılmalıdır.',
        ],
      },
      {
        type: 'cards',
        title: 'Dört adım',
        columns: 2,
        items: [
          { icon: 'Layers', title: 'Kaba sıva', body: 'Ana yüzey. Kalın katman.' },
          { icon: 'Brush', title: 'Saten', body: 'İnce, düzgün yüzey. Boyaya zemin.' },
          { icon: 'Scissors', title: 'Zımpara', body: '120–180 grit. Işık altında.' },
          { icon: 'Eye', title: 'Kontrol', body: 'El + yandan ışık. Pürüzü bul.' },
        ],
      },
    ],
  },

  {
    id: 'dolasim-alani',
    title: 'Küçük Mekân Düzenleme',
    kicker: 'Depolama · Işık · Renk',
    intro:
      'Küçük daire, iyi düzenlemeyle büyük görünür. Doğru depolama ve ışık, metrekareden çok daha fazlasını kazandırır.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Dikey depolama, küçük mekânın en etkili aracıdır. Duvarlar, zeminin kullanılmadığı alandır. Raf, askı ve dolap, duvara monte edilerek zemin boşaltılır. Yüksek raflar, az kullanılan eşya için idealdir; sık kullanılan eşya, göz hizasında olmalıdır.',
          'Çok işlevli mobilya, mekânı ikiye katlar. Yatak altı çekmece, açılır masa, duvar yatağı; aynı alanda birden fazla işlev sağlar. Mobilya seçerken, işlev kadar ölçü de önemlidir; büyük mobilya, küçük odayı boğar.',
          'Işık, mekân algısını belirler. Doğal ışık, en değerli kaynaktır; perdeler açık tutulmalı, aynalar ışığı yansıtmalıdır. Aydınlatma, tek bir merkezi lamba yerine katmanlı olmalıdır: tavan, duvar, masa ve zemin. Katmanlı ışık, derinlik yaratır.',
          'Renk seçimi, mekânı büyütür veya küçültür. Açık renkler, duvarları geri iter; koyu renkler, mekânı sıkıştırır. Tek bir duvarı vurgu rengiyle boyamak, derinlik katar. Tavanı açık renk tutmak, yüksekliği artırır.',
          'Dağınıklık, küçük mekânın en büyük düşmanıdır. Her eşyanın bir yeri olmalı; açıkta bırakılan eşya, mekânı daha da küçültür. Gizli depolama (kapaklı dolap, çekmece) dağınıklığı gizler. Bu, psikolojik olarak da ferahlık sağlar.',
        ],
      },
      {
        type: 'table',
        title: 'Küçük mekân taktikleri',
        columns: [
          { key: 'taktik', label: 'Taktik' },
          { key: 'etki', label: 'Etki' },
        ],
        rows: [
          { taktik: 'Dikey depolama', etki: 'Zemin boşalır' },
          { taktik: 'Çok işlevli mobilya', etki: 'Alan ikiye katlanır' },
          { taktik: 'Katmanlı ışık', etki: 'Derinlik' },
          { taktik: 'Açık renk', etki: 'Genişlik algısı' },
          { taktik: 'Gizli depolama', etki: 'Dağınıklık gizlenir' },
        ],
      },
    ],
  },

  {
    id: 'tamir-arac-kiralama',
    title: 'Usta mı, Kendin mi? Karar Verme',
    kicker: 'Risk · Maliyet · Yetkinlik',
    intro:
      'Her işi kendin yapmak kahramanlık değil, bazen aptallıktır. Doğru karar, riski ve yetkinliği tartmaktır.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Kendin yapabileceğin işler, düşük riskli ve geri dönüşü kolay olanlardır: boya, mobilya montajı, musluk contası, priz kapağı. Bu işlerde hata, genellikle estetik veya küçük bir onarımla çözülür. Öğrenme değeri yüksektir.',
          'Usta gerektiren işler, yüksek riskli ve geri dönüşü zor olanlardır: gaz tesisatı, ana elektrik panosu, taşıyıcı duvar, çatı, kombi içi. Bu işlerde hata, can ve mal güvenliğini tehdit eder. Yasal olarak da yetki gerekir.',
          'Maliyet karşılaştırması, yalnızca para değildir. Kendin yaparken harcanan zaman, satın alınan alet ve olası hata maliyeti de hesaba katılır. Bazen usta ücreti, toplam maliyetin en düşük parçasıdır. Özellikle bir kez yapılacak işlerde alet almak mantıksız olabilir.',
          'Yetkinlik, dürüstçe değerlendirilmelidir. “YouTube’da izledim” yeterlilik değildir. İş, el becerisi, doğru alet ve deneyim gerektirir. İlk kez yapılan bir işte, ikinci bir kişiden görüş almak veya küçük bir alanda deneme yapmak akıllıcadır.',
          'Karar verirken şu soruyu sor: “Bu işi yanlış yaparsam ne olur?” Cevap “boya yenilenir” ise kendin yap. Cevap “yangın, su baskını, yaralanma” ise usta çağır. Bu basit soru, çoğu kararı netleştirir.',
        ],
      },
      {
        type: 'table',
        title: 'Karar matrisi',
        columns: [
          { key: 'is', label: 'İş' },
          { key: 'risk', label: 'Hata sonucu' },
          { key: 'karar', label: 'Karar' },
        ],
        rows: [
          { is: 'Boya', risk: 'Estetik', karar: 'Kendin yap' },
          { is: 'Mobilya montajı', risk: 'Küçük onarım', karar: 'Kendin yap' },
          { is: 'Priz değişimi', risk: 'Orta (gerilimsiz!)', karar: 'Dikkatli kendin' },
          { is: 'Gaz tesisatı', risk: 'Patlama', karar: 'Usta (yasal)' },
          { is: 'Ana pano', risk: 'Yangın', karar: 'Usta' },
          { is: 'Taşıyıcı duvar', risk: 'Çökme', karar: 'Usta + mühendis' },
        ],
        note: '“Yanlış yaparsam ne olur?” sorusu, çoğu kararı netleştirir.',
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'Yasal yetki',
        body:
          'Gaz tesisatı, ana elektrik panosu ve bazı yapısal işler yasal olarak yetkili kişilerce yapılmalıdır. Kendin yapman, sigorta kapsamı dışında kalmana ve yasal sorumluluk doğurmana yol açabilir. Bu sınırlar keyfi değil, güvenlik içindir.',
      },
    ],
  },

  {
    id: 'tamir-ariza-gunlugu',
    title: 'Ev Bakım Günlüğü',
    kicker: 'Kayıt · Takvim · Önlem',
    intro:
      'Ev, bir makine gibi bakım ister. Kayıt tutmak, arızaları önler ve maliyeti düşürür.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Ev bakım günlüğü, yapılan işlerin ve tarihlerin kaydıdır. Hangi musluk ne zaman değişti, kombi ne zaman bakımdan geçti, boya ne zaman yapıldı? Bu kayıt, sonraki arızada ve ev satışında değerlidir.',
          'Yıllık bakım takvimi, düzenli işleri hatırlatır. İlkbahar: oluk temizliği, dış cephe kontrolü, klima bakımı. Sonbahar: ısıtma bakımı, çatı kontrolü, drenaj temizliği. Kış: donma önlemleri. Yaz: dış boya, güneşlik.',
          'Garanti belgeleri, faturalar ve servis raporları bir arada saklanmalıdır. Bir arıza durumunda garanti kapsamı, bu belgelerle kanıtlanır. Dijital kopya (fotoğraf) almak, kâğıt kaybını önler.',
          'Acil durum bilgileri, görünür bir yerde olmalıdır: su ana vanası, gaz vanası, elektrik ana sigortası, bina yönetimi, güvenilir usta numaraları. Bu bilgi, kriz anında dakikalar kazandırır.',
          'Günlük tutmak, disiplinin kendisidir. Ayda bir kez 15 dakika ayırmak, yıllık binlerce liralık onarımı önleyebilir. Küçük bir alışkanlık, büyük bir fark yaratır.',
        ],
      },
      {
        type: 'table',
        title: 'Yıllık bakım takvimi',
        columns: [
          { key: 'mevsim', label: 'Mevsim' },
          { key: 'isler', label: 'İşler' },
        ],
        rows: [
          { mevsim: 'İlkbahar', isler: 'Oluk, dış cephe, klima' },
          { mevsim: 'Yaz', isler: 'Dış boya, güneşlik' },
          { mevsim: 'Sonbahar', isler: 'Isıtma, çatı, drenaj' },
          { mevsim: 'Kış', isler: 'Donma önlemi, izolasyon' },
        ],
        note: 'Sezon dışı çalışmak, usta bulmayı kolaylaştırır ve maliyeti düşürür.',
      },
    ],
  },
]
