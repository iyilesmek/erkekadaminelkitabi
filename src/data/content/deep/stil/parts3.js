export const stilParts3 = [
  {
    id: 'kumas-rehberi-2',
    title: 'Kumaş Rehberi: Elyaf, Dokuma, Mevsim',
    kicker: 'Yün · Pamuk · Keten',
    intro:
      'Kumaş, kıyafetin karakteridir. Aynı kesim, farklı kumaşta tamamen farklı görünür ve davranır.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Doğal elyaflar: yün, pamuk, keten, ipek. Yün, ısı yalıtımı ve şekil koruma sağlar; takım elbise ve kışlık için idealdir. Pamuk, nefes alır ve rahattır; gömlek ve günlük giyim için uygundur. Keten, serin tutar ama kırışır; yazlık ve rahat stiller içindir. İpek, parlak ve incedir; kravat ve akşam giyimi için tercih edilir.',
          'Sentetik elyaflar: polyester, naylon, elastan. Polyester dayanıklı ve ucuzdur; ancak nefes almayabilir ve terletir. Naylon, suya dayanıklıdır; dış giyim ve spor için uygundur. Elastan, esneklik katar; pantolon ve slim kesimlerde kullanılır. Karışımlar, tek elyafın zayıf yönünü kapatır.',
          'Dokuma türü, kumaşın davranışını belirler. Düz dokuma (poplin, oxford) pürüzsüz ve dayanıklıdır; gömlek için idealdir. Twill (gabardin) çapraz dokumadır; pantolon ve ceket için uygundur. Örgü (jersey) esnektir; tişört ve triko için kullanılır. Kadife ve korduroy, dokusuyla mevsim ve stil belirler.',
          'Gramaj (ağırlık), mevsimi belirler. Hafif kumaş (150-200 g/m²) yazlık; orta (200-280) dört mevsim; ağır (280+) kışlık. Takım elbisede 240-280 g/m² yıl boyu, 300+ g/m² kışlık için uygundur. Gramaj, kumaşın dökümünü ve dayanıklılığını etkiler.',
          'Bakım etiketi, kumaşın kaderidir. Yün, elde veya hassas programda yıkanır; sıcak su keçeleştirir. Keten, yüksek ısıda ütülenir. İpek, soğuk su ve düşük ısı ister. Yanlış bakım, iyi bir kıyafeti tek yıkamada mahvedebilir. Etiketi okumak, kıyafeti korumanın ilk adımıdır.',
        ],
      },
      {
        type: 'table',
        title: 'Kumaş karşılaştırma',
        columns: [
          { key: 'kumas', label: 'Kumaş' },
          { key: 'guclu', label: 'Güçlü yön' },
          { key: 'zayif', label: 'Zayıf yön' },
          { key: 'kullanim', label: 'Kullanım' },
        ],
        rows: [
          { kumas: 'Yün', guclu: 'Isı, şekil koruma', zayif: 'Keçeleşme, bakım', kullanim: 'Takım, kışlık' },
          { kumas: 'Pamuk', guclu: 'Nefes, rahatlık', zayif: 'Kırışma', kullanim: 'Gömlek, günlük' },
          { kumas: 'Keten', guclu: 'Serinlik', zayif: 'Kırışma', kullanim: 'Yazlık' },
          { kumas: 'İpek', guclu: 'Parlaklık, incelik', zayif: 'Hassasiyet', kullanim: 'Kravat, akşam' },
          { kumas: 'Polyester', guclu: 'Dayanıklılık, ucuzluk', zayif: 'Terletme', kullanim: 'Spor, dış giyim' },
        ],
        note: 'Karışım kumaşlar, tek elyafın zayıflığını dengeler; etiketi oku.',
      },
    ],
  },

  {
    id: 'renk-teorisi',
    title: 'Renk Teorisi ve Kombinasyon',
    kicker: 'Ton · Kontrast · Denge',
    intro:
      'Renk, ilk izlenimin yarısıdır. Doğru renk, pahalı kıyafetten daha etkili olabilir.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Temel kural: bir kıyafette en fazla üç ana renk. Lacivert, gri, beyaz, bej gibi nötr renkler zemin oluşturur; bir vurgu rengi (bordo, yeşil, hardal) dengeyi tamamlar. Nötr + nötr kombinasyonu her zaman güvenlidir; vurgu rengi, kişilik katar.',
          'Tek renk (monokrom) kombinasyon, uzun ve şık bir görünüm yaratır. Lacivert takım + açık mavi gömlek + koyu mavi kravat; ton farklarıyla derinlik oluşur. Ancak tüm tonların birbirine çok yakın olması, tek parça gibi görünmeye yol açabilir; hafif kontrast gerekir.',
          'Tamamlayıcı renkler (renk çemberinde karşıt) canlı kontrast yaratır: lacivert-turuncu, bordo-yeşil. Bu kombinasyon, dikkat çekmek istendiğinde kullanılır; ancak oran önemlidir. Bir renk baskın, diğeri küçük aksesuarda olmalıdır. Eşit oran, gözü yorar.',
          'Ten rengi ve saç rengi, renk seçimini etkiler. Sıcak ten tonları (sarı-altın) için toprak tonları, hardal, kahve; soğuk ten tonları (pembe-mavi) için lacivert, gri, bordo daha uyumludur. Bu kesin kural değil, başlangıç noktasıdır. Aynada denemek, teoriden daha güvenilirdir.',
          'Desen ve renk birlikte düşünülmelidir. Çizgili gömlek + düz takım güvenli; kareli ceket + çizgili gömlek risklidir. Desenin ölçeği de önemlidir: büyük desen, küçük desenle çatışır. Tek iddialı desen kuralı, çoğu durumda işe yarar.',
        ],
      },
      {
        type: 'cards',
        title: 'Dört kural',
        columns: 2,
        items: [
          { icon: 'Palette', title: 'Üç renk', body: 'İki nötr + bir vurgu. Fazlası gözü yorar.' },
          { icon: 'Layers', title: 'Monokrom', body: 'Ton farklarıyla derinlik. Tamamen aynı ton tek parça gibi görünür.' },
          { icon: 'Contrast', title: 'Tamamlayıcı', body: 'Lacivert-turuncu, bordo-yeşil. Bir renk baskın olmalı.' },
          { icon: 'Eye', title: 'Ten tonu', body: 'Sıcak/soğuk ton başlangıç noktası. Aynada dene.' },
        ],
      },
    ],
  },

  {
    id: 'vucut-tipi',
    title: 'Vücut Tipi ve Kesim',
    kicker: 'Oran · Silüet · Denge',
    intro:
      'İyi kesim, vücudu gizlemez; oranları dengeler. Amaç, ideal vücut değil, doğru silüet.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Vücut tipi genellikle dört kategoriye ayrılır: dikdörtgen, üçgen (armut), ters üçgen ve oval. Ancak bu kategoriler kesin değildir; çoğu insan birden fazla özellik taşır. Amaç, etiket değil, dengeyi anlamaktır.',
          'Dikdörtgen (omuz ve kalça yakın), bel vurgusuyla şekil kazanır. Ceket, bel hizasında hafif daralan kesim; pantolon, düz veya hafif dar. Kalın kemer ve desenli gömlek, dikey çizgi kırar.',
          'Üçgen (kalça omuzdan geniş), üst gövdeye dikkat çeker. Omuz dolgulu ceket, açık renk üst, desenli gömlek; alt gövde daha koyu ve düz. Pantolon, düz kesim; cepler minimal. Amaç, omuz-kalça dengesini kurmak.',
          'Ters üçgen (omuz kalçadan geniş), alt gövdeye hacim katar. Düz pantolon, hafif bol kesim; üst gövde daha sade. Omuz dolgusu abartılmaz. V yaka, omuz genişliğini dengeler.',
          'Oval (orta bölge geniş), dikey çizgi ve yapılı kumaş kullanır. Tek sıra düğmeli ceket, uzunluk; koyu renk, dikey desen. Aşırı dar kıyafet, bölgeyi vurgular; aşırı bol, hacim ekler. Doğru beden, en iyi gizleme aracıdır.',
        ],
      },
      {
        type: 'table',
        title: 'Tip ve kesim',
        columns: [
          { key: 'tip', label: 'Vücut tipi' },
          { key: 'hedef', label: 'Hedef' },
          { key: 'oneri', label: 'Kesim önerisi' },
        ],
        rows: [
          { tip: 'Dikdörtgen', hedef: 'Bel vurgusu', oneri: 'Bel daralan ceket, kemer' },
          { tip: 'Üçgen', hedef: 'Omuz dengesi', oneri: 'Dolgulu ceket, açık üst' },
          { tip: 'Ters üçgen', hedef: 'Alt gövde hacmi', oneri: 'Düz/bol pantolon, sade üst' },
          { tip: 'Oval', hedef: 'Dikey çizgi', oneri: 'Tek sıra ceket, koyu renk' },
        ],
        note: 'Etiket değil denge: amaç vücudu gizlemek değil, oranları uyumlu kılmak.',
      },
    ],
  },

  {
    id: 'ayakkabi-bakim',
    title: 'Ayakkabı: Seçim ve Bakım',
    kicker: 'Deri · Taban · Kalıp',
    intro:
      'Ayakkabı, kıyafetin temelidir. Kirli veya yıpranmış ayakkabı, iyi bir takımı bile gölgeler.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Deri ayakkabı, doğru bakımla yıllarca dayanır. Düzenli temizlik, nemlendirme (krem) ve cilalama; deriyi çatlamaktan korur. Ayakkabıyı giydikten sonra 24 saat dinlendirmek, nemin dağılmasını sağlar. Aynı ayakkabıyı her gün giymek, ömrünü kısaltır.',
          'Kalıp (shoe tree), deri ayakkabının şeklini korur ve nemi emer. Sedir ağacı kalıp, hem koku hem nem kontrolü sağlar. Plastik kalıp, nemi tutabilir. Ayakkabıyı çıkarınca kalıbı takmak, basit ama etkili bir alışkanlıktır.',
          'Taban ve topuk, aşınan parçalardır. Taban aşındığında değiştirmek, ayakkabının ömrünü uzatır. Topuk aşınması, yürüyüşü bozar; erken müdahale gerekir. Tamirciye vermek, yeni ayakkabı almaktan çok daha ekonomiktir.',
          'Renk seçimi, kombinasyonu belirler. Kahverengi ayakkabı, lacivert ve bej ile uyumludur; siyah ayakkabı, gri ve siyah takımlarla. Kemer rengi, ayakkabı rengiyle uyumlu olmalıdır; ancak birebir aynı olmak zorunda değildir, ton yakınlığı yeterlidir.',
          'Spor ayakkabı, her ortama uygun değildir. Resmî ortamda deri; smart casual\'da loafer veya deri sneaker; günlük\'de spor ayakkabı. Ayakkabının temizliği, ortamın ciddiyetine göre ayarlanır. Beyaz tabanlı spor ayakkabı, kirli hâliyle bile "özensiz" görünür.',
        ],
      },
      {
        type: 'cards',
        title: 'Dört bakım adımı',
        columns: 2,
        items: [
          { icon: 'Brush', title: 'Temizle', body: 'Toz ve kir. Nemli bez, yumuşak fırça.' },
          { icon: 'Droplets', title: 'Nemlendir', body: 'Deri kremi. Çatlamayı önler.' },
          { icon: 'Sparkles', title: 'Cilala', body: 'İnce kat, bez ile parlat. Fazla cila birikir.' },
          { icon: 'TreePine', title: 'Kalıpla', body: 'Sedir kalıp. Nem ve şekil koruma.' },
        ],
      },
    ],
  },

  {
    id: 'aksesuar',
    title: 'Aksesuar: Az ve Doğru',
    kicker: 'Saat · Kemer · Gözlük',
    intro:
      'Aksesuar, kıyafetin noktalama işaretidir. Doğru kullanılırsa anlam katar; fazlası cümleyi bozar.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Saat, en kişisel aksesuardır. Klasik bir dress saat (ince kasa, deri kayış) resmî ortama; spor saat (çelik kasa, dayanıklı) günlüğe uyar. Saat boyutu, bilek genişliğiyle orantılı olmalıdır; çok büyük kasa, bileği ezer. Tek saat yeterlidir; koleksiyon bir tutkudur, zorunluluk değil.',
          'Kemer, ayakkabıyla uyum içinde olmalıdır. Kemer tokası, sadeliğiyle kaliteyi gösterir; büyük logolu tokalar, genellikle gösteriş olarak algılanır. Kemer genişliği, pantolon köprüsüne uygun olmalıdır; ince kemer, kalın köprüde sırıtır.',
          'Gözlük, yüz şekline göre seçilir. Yuvarlak yüz için köşeli çerçeve; köşeli yüz için yuvarlak çerçeve denge sağlar. Çerçeve rengi, ten ve saç tonuyla uyumlu olmalıdır. Güneş gözlüğü, yüz ölçüsüne uygun olmalı; aşırı büyük çerçeve, yüzü küçük gösterir.',
          'Yüzük, kolye ve bileklik, erkek stiline ölçülü girer. Tek bir anlamlı parça (yüzük veya ince zincir) yeterlidir. Birden fazla metal tonu karıştırmak, uyumsuzluk yaratabilir. Gümüş ve altın birlikte kullanılacaksa, tonların yakın olması gerekir.',
          'Aksesuarın kalitesi, miktarından önemlidir. Ucuz ve çok sayıda parça yerine, az ve iyi parça. Deri cüzdan, kaliteli kemer, sade saat; bunlar yıllarca kullanılır. Aksesuar, kişiliğin imzasıdır; bağırmadan konuşmalıdır.',
        ],
      },
      {
        type: 'table',
        title: 'Aksesuar dengesi',
        columns: [
          { key: 'parca', label: 'Parça' },
          { key: 'kural', label: 'Kural' },
          { key: 'tuzak', label: 'Tuzak' },
        ],
        rows: [
          { parca: 'Saat', kural: 'Bilek ölçüsüne uygun', tuzak: 'Aşırı büyük kasa' },
          { parca: 'Kemer', kural: 'Ayakkabıyla uyum', tuzak: 'Büyük logolu toka' },
          { parca: 'Gözlük', kural: 'Yüz şekline denge', tuzak: 'Aşırı büyük çerçeve' },
          { parca: 'Takı', kural: 'Tek anlamlı parça', tuzak: 'Metal tonu karışımı' },
        ],
        note: 'Az ve iyi, çok ve ucuzdan her zaman daha şık.',
      },
    ],
  },

  {
    id: 'seyahat-gardirobu',
    title: 'Seyahat Gardırobu',
    kicker: 'Az parça · Çok kombinasyon',
    intro:
      'İyi seyahat çantası, çok kıyafet değil, birbiriyle uyumlu az parça taşır.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Seyahat gardırobunun temeli, nötr renklerdir. Lacivert, gri, beyaz ve bej; birbiriyle kolayca kombinlenir. Bu dört renk üzerine kurulu 8-10 parça, bir haftalık seyahat için yeterlidir. Her parça, en az iki farklı kombinasyonda kullanılabilmelidir.',
          'Katmanlama, seyahatin anahtarıdır. İnce bir tişört, gömlek, merino kazak ve hafif ceket; farklı sıcaklıklarda katman katman giyilebilir. Merino yünü, koku tutmaz ve hızlı kurur; seyahat için ideal. Pamuk, rahat ama daha çabuk kırışır.',
          'Ayakkabı, valizin en ağır parçasıdır. İki çift yeterlidir: bir günlük yürüyüş ayakkabısı, bir smart casual (loafer veya deri sneaker). Resmî bir davet varsa, ince bir dress ayakkabı eklenebilir. Ayakkabıları ayakkabı torbasında taşımak, kıyafetleri korur.',
          'Kırışma yönetimi: kıyafetleri rulo yapmak, katlamaktan daha az kırıştırır. Kırışmayı önleyen kumaşlar (yün karışımı, teknik kumaş) tercih edilir. Otelde buhar (duş buharı) veya seyahat ütüsü, küçük kırışıklıkları giderir.',
          'Aksesuar, az ama işlevsel olmalıdır: bir saat, bir kemer, bir güneş gözlüğü, bir şapka. Bunlar, aynı kıyafeti farklı ortamlara uyarlar. Seyahat gardırobu, bir minimalist yaşam egzersizidir: ne kadar azla, ne kadar çok kombinasyon kurabildiğini gösterir.',
        ],
      },
      {
        type: 'cards',
        title: 'Seyahat kuralları',
        columns: 2,
        items: [
          { icon: 'Palette', title: 'Nötr zemin', body: 'Lacivert, gri, beyaz, bej. Kolay kombin.' },
          { icon: 'Layers', title: 'Katman', body: 'Tişört + gömlek + kazak + ceket. Farklı sıcaklık.' },
          { icon: 'Footprints', title: 'İki ayakkabı', body: 'Günlük + smart casual. Torbada taşı.' },
          { icon: 'Repeat', title: 'İki kombin', body: 'Her parça en az iki kombinasyonda kullanılmalı.' },
        ],
      },
    ],
  },

  {
    id: 'parfum',
    title: 'Parfüm: Notalar ve Kullanım',
    kicker: 'Üst · Kalp · Dip',
    intro:
      'Parfüm, görünmeyen imzadır. Doğru kullanım, kokuyu fark ettirir ama bağırtmaz.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Parfüm üç nota katmanından oluşur: üst notalar (ilk 15-30 dakika), kalp notaları (2-4 saat) ve dip notaları (4 saat+). Üst notalar hafif ve uçucudur (narenciye, yeşil); kalp notaları çiçeksi veya baharatlı; dip notalar ağır ve kalıcıdır (odunsu, misk, amber).',
          'Koku aileleri: aromatik (lavanta, otlar), odunsu (sandal, sedir), oryantal (amber, vanilya), çiçeksi, narenciye ve deri. Günlük için hafif ve ferah; akşam için daha yoğun ve odunsu/oryantal tercih edilir. Mevsim de belirleyicidir: yaz hafif, kış yoğun.',
          'Kullanım yeri: nabız noktaları (bilek, boyun, göğüs). Ancak bileğe sürüp ovmak, molekülleri bozabilir. Sürdükten sonra kurumaya bırakmak daha doğrudur. Kıyafete sıkmak, kalıcılığı artırabilir ama leke riski taşır; açık renkli kıyafette dikkatli olunmalıdır.',
          'Doz, en kritik faktördür. Az parfüm, fark edilir; çok parfüm, rahatsız eder. Genellikle 2-3 fıs yeterlidir. Kapalı ortamda (ofis, toplu taşıma) daha az; akşam davetinde biraz daha fazla. Parfüm, kendin için değil, çevren için de bir deneyimdir.',
          'Saklama: serin, karanlık ve kuru yerde. Banyoda tutmak, ısı ve nem nedeniyle bozulmaya yol açar. Parfümün rengi koyulaşmışsa veya kokusu değişmişse, bozulmuştur. Açıldıktan sonra 2-3 yıl içinde kullanılması önerilir.',
        ],
      },
      {
        type: 'table',
        title: 'Koku aileleri',
        columns: [
          { key: 'aile', label: 'Aile' },
          { key: 'nota', label: 'Tipik notalar' },
          { key: 'ortam', label: 'Uygun ortam' },
        ],
        rows: [
          { aile: 'Aromatik', nota: 'Lavanta, otlar', ortam: 'Günlük, yaz' },
          { aile: 'Odunsu', nota: 'Sandal, sedir', ortam: 'Akşam, kış' },
          { aile: 'Oryantal', nota: 'Amber, vanilya', ortam: 'Akşam, özel' },
          { aile: 'Narenciye', nota: 'Limon, bergamot', ortam: 'Yaz, gündüz' },
          { aile: 'Deri', nota: 'Deri, tütün', ortam: 'Kış, karakter' },
        ],
        note: '2-3 fıs yeterli. Az fark edilir, çok rahatsız eder.',
      },
    ],
  },
]
