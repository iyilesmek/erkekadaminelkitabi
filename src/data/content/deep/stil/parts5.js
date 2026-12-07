export const stilParts5 = [
  {
    id: 'saat-mekanizma',
    title: 'Saat Mekanizmaları',
    kicker: 'Mekanik · Kuvars · Kalibre',
    intro:
      'Saat, zamanı ölçen bir makinedir. Mekanizma türü, fiyatı ve karakteri belirler.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Mekanik saat, yay ve dişli sistemiyle çalışır. Kurma yayı enerji depolar, salınım (balance wheel) zamanı böler. Mekanik saat, pilsiz çalışır; ancak düzenli kurma ve bakım ister. Hareketin ritmi, saniye ibresinin akışında görülür.',
          'Kuvars saat, pil ve kuvars kristaliyle çalışır. Kristalin titreşimi zamanı ölçer. Kuvars, mekanikten çok daha hassastır ve ucuzdur. Pil değişimi birkaç yılda bir yapılır. Günlük kullanım için pratik ve güvenilirdir.',
          'Otomatik saat, kol hareketiyle kurulur. İçindeki rotor, hareket enerjisini yaya aktarır. Kullanılmadığında durur; tekrar takılınca çalışır. Otomatik, mekanik saatin pratik versiyonudur. Ancak hareketsizlik, durmaya yol açar.',
          'Kalibre, mekanizmanın kendisidir. Üreticiye özgü kalibreler, kalite ve servis kolaylığı açısından farklıdır. Koleksiyoncular, kalibre adını ve geçmişini takip eder. Kalibre kalitesi, saat fiyatının önemli bir parçasıdır.',
          'Komplikasyonlar, saatın ek işlevleridir: tarih, kronograf, GMT, ay fazı, tourbillon. Her komplikasyon, mekanizmayı karmaşıklaştırır ve maliyeti artırır. Günlük kullanım için tarih yeterlidir; diğerleri zevk ve koleksiyon meselesidir.',
        ],
      },
      {
        type: 'table',
        title: 'Mekanizma türleri',
        columns: [
          { key: 'tur', label: 'Tür' },
          { key: 'enerji', label: 'Enerji' },
          { key: 'hassasiyet', label: 'Hassasiyet' },
          { key: 'bakim', label: 'Bakım' },
        ],
        rows: [
          { tur: 'Mekanik', enerji: 'Yay (kurma)', hassasiyet: 'Orta', bakim: '4-7 yıl' },
          { tur: 'Otomatik', enerji: 'Rotor', hassasiyet: 'Orta', bakim: '4-7 yıl' },
          { tur: 'Kuvars', enerji: 'Pil', hassasiyet: 'Yüksek', bakim: 'Pil' },
          { tur: 'Bahar (spring drive)', enerji: 'Yay + kuvars', hassasiyet: 'Çok yüksek', bakim: 'Servis' },
        ],
        note: 'Günlük için kuvars, tutku için mekanik. İkisi de doğru seçim olabilir.',
      },
    ],
  },

  {
    id: 'ayakkabi-yapimi',
    title: 'Ayakkabı Yapımı',
    kicker: 'Goodyear · Blake · Kalıp',
    intro:
      'Ayakkabının ömrü, yapım tekniğine bağlıdır. İyi yapım, taban değişimiyle onlarca yıl dayanır.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Goodyear welt, en dayanıklı yapım tekniklerinden biridir. Taban, "welt" denilen deri şeritle gövdeye dikilir. Bu dikiş, tabanın değiştirilmesini mümkün kılar. Su yalıtımı yüksektir. Ancak daha ağır ve pahalıdır.',
          'Blake dikiş, tabanın içten gövdeye dikilmesidir. Daha ince ve esnektir; ama taban değişimi sınırlıdır. Konfor ve hafiflik isteyenler için uygundur. Dayanıklılık, Goodyear kadar yüksek değildir.',
          'Kalıp (last), ayakkabının şeklini belirler. Dar kalıp, şık ama sıkı; geniş kalıp, rahat ama hantal. Kalıp numarası, markadan markaya değişir. Denemeden almak, özellikle dar kalıplarda risklidir.',
          'Deri kalitesi, ayakkabının ömrünü belirler. Tam dane (full grain) deri, en dayanıklı ve karakterli olandır. Düzeltilmiş dane (corrected grain), daha ucuz ama daha az nefes alır. Deri, bakımla yaşlanır ve güzelleşir.',
          'Bakım: kalıp, krem, cila ve dinlendirme. Her giyim sonrası kalıp takılır, 24 saat dinlendirilir. Aynı ayakkabıyı her gün giymek, ömrünü kısaltır. İki çift dönüşümlü kullanmak, ömrü ikiye katlar.',
        ],
      },
      {
        type: 'cards',
        title: 'Dört kriter',
        columns: 2,
        items: [
          { icon: 'Hammer', title: 'Yapım', body: 'Goodyear dayanır, Blake esner.' },
          { icon: 'Ruler', title: 'Kalıp', body: 'Şekil ve rahatlık. Dene.' },
          { icon: 'Leaf', title: 'Deri', body: 'Tam dane dayanıklı ve karakterli.' },
          { icon: 'RotateCcw', title: 'Bakım', body: 'Kalıp + dinlenme = uzun ömür.' },
        ],
      },
    ],
  },

  {
    id: 'terzi-detay',
    title: 'Terzi Detayları',
    kicker: 'Astar · Dikiş · Düğme',
    intro:
      'Takımın kalitesi, görünmeyen detaylarda saklıdır. Astar, dikiş ve düğme, fiyatı açıklar.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Astar, ceketin iç yüzüdür. İyi astar, kaygan ve nefes alandır; vücut hareketini kolaylaştırır. Ucuz astar, terletir ve çabuk yıpranır. Yarım astar (half lining), hafif ve serin takımlarda kullanılır. Astar kalitesi, konforu doğrudan etkiler.',
          'Dikiş, dayanıklılığın göstergesidir. İnç başına dikiş sayısı (SPI), kalite ipucudur. El dikişi, makine dikişinden esnektir; özellikle omuz ve yaka gibi noktalarda tercih edilir. Düzensiz dikiş, özensizliğin işaretidir.',
          'Düğme ve ilik, küçük ama belirleyici detaylardır. Sedef veya boynuz düğme, plastikten üstündür. İlik, sıkı ve düzgün olmalıdır. Çalışma düğmesi (functioning cuff), gerçek işlevselliğin göstergesidir; ancak her takımda şart değildir.',
          'Kumaş deseni eşleştirmesi (pattern matching), kalitenin sessiz işaretidir. Cep, yaka ve omuzdaki çizgiler, gövdedeki desenle hizalanır. Desen eşleşmiyorsa, üretim özensizdir. Bu detay, hazır giyimde nadirdir; terzi işi takımlarda beklenir.',
          'İç detaylar: cep astarı, takviye, etiket. İç cepler, telefon ve kart için kullanışlıdır. Takviye dikişleri, ceketin şeklini korur. Bu detaylar görünmez ama ömrü belirler. Kalite, dışarıdan değil, içeriden okunur.',
        ],
      },
      {
        type: 'table',
        title: 'Kalite işaretleri',
        columns: [
          { key: 'detay', label: 'Detay' },
          { key: 'iyi', label: 'İyi' },
          { key: 'zayif', label: 'Zayıf' },
        ],
        rows: [
          { detay: 'Astar', iyi: 'Nefes alan, kaygan', zayif: 'Terletir' },
          { detay: 'Dikiş', iyi: 'Sık ve düzgün', zayif: 'Seyrek, eğri' },
          { detay: 'Düğme', iyi: 'Sedef/boynuz', zayif: 'Plastik' },
          { detay: 'Desen', iyi: 'Eşleşmiş', zayif: 'Hizasız' },
        ],
        note: 'Kalite, görünmeyen detaylarda okunur.',
      },
    ],
  },

  {
    id: 'bakim-gardirob',
    title: 'Gardırop Bakımı',
    kicker: 'Yıkama · Saklama · Güve',
    intro:
      'Kıyafetin ömrü, bakımla uzar. Yanlış yıkama, iyi bir parçayı bir seferde bitirir.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Etiket, bakımın kuralıdır. Sıcaklık, program ve ütü ayarı, kumaşa göre değişir. Etiketi okumadan yıkamak, kumar oynamaktır. Yün ve ipek, hassas program; pamuk, normal program. Keten, yüksek ısıda ütülenir.',
          'Az yıkamak, çok yıkamaktan iyidir. Yün takım, her giyimde yıkanmaz; havalandırma ve fırçalama yeterlidir. Gömlek, her kullanımda yıkanır. Gereksiz yıkama, kumaşı ve rengi yıpratır. Lekeye lokal müdahale, tam yıkamadan önce gelir.',
          'Saklama: askı ve katlama. Takım, geniş omuzlu askıya asılır; örgü, katlanır (asılırsa esner). Nem ve güneş, kumaşa zarar verir. Dolap, kuru ve havalandırılan olmalıdır. Plastik kılıf, nemi hapseder; bez kılıf tercih edilir.',
          'Güve, doğal elyafın düşmanıdır. Sedir ağacı, lavanta ve düzenli temizlik koruma sağlar. Kışlık yün, temiz ve kapalı saklanır. Güve, kir ve ter kokusuna çekilir; temizlik, en iyi savunmadır.',
          'Tamir, atmayı önler. Düğme, dikiş ve fermuar tamiri basittir. Terzi, paça ve bel ayarı yapar. Tamir, yeni alımın yerini tutar ve sürdürülebilirdir. Kıyafeti atmadan önce tamir ihtimali değerlendirilir.',
        ],
      },
      {
        type: 'cards',
        title: 'Dört kural',
        columns: 2,
        items: [
          { icon: 'BookOpen', title: 'Etiket', body: 'Sıcaklık ve program. Oku.' },
          { icon: 'Droplets', title: 'Az yıka', body: 'Havalandır, fırçala. Kumaşı koru.' },
          { icon: 'Home', title: 'Sakla', body: 'Askı/katlama, kuru dolap.' },
          { icon: 'Leaf', title: 'Güve', body: 'Sedir, lavanta, temizlik.' },
        ],
      },
    ],
  },

  {
    id: 'dugun-stil',
    title: 'Özel Gün Stili',
    kicker: 'Düğün · Davet · Tören',
    intro:
      'Özel gün, kıyafetin en çok konuşulduğu andır. Kural, ortama ve role saygıdır.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Düğün davetiyesi, kıyafet kodunu taşır. "Koyu takım", "smoking" veya "şık gündelik" gibi ifadeler, sınırı belirler. Davetiye yoksa, mekân ve saat ipucudur. Akşam ve kapalı mekân, daha resmî; gündüz ve açık alan, daha rahat.',
          'Damat ve sağdıç, uyum içinde ama ayrışan kıyafet giyer. Damat, daha iddialı; sağdıç, daha sade. Renk uyumu, fotoğrafta önemlidir. Aşırı rekabet, fotoğrafı bozar. Amaç, gelin ve damadı öne çıkarmaktır.',
          'Smoking, akşam töreninin en resmî halidir. Siyah veya lacivert, saten yaka, papyon. Gündüz giyilmez; akşam ve kapalı mekân içindir. Gömlek, düğmeli veya pilili olabilir. Ayakkabı, rugan veya parlak deri.',
          'Cenaze ve taziye, sadelik ister. Koyu renk, sade kesim, gösterişsiz aksesuar. Amaç, dikkat çekmemek ve saygı göstermektir. Parfüm ve mücevher, ölçülü kullanılır. Kıyafet, duygunun önüne geçmemelidir.',
          'İş görüşmesi ve resmî davet, takım elbiseyle güven verir. Lacivert veya gri, güvenli seçimdir. Gömlek, beyaz veya açık mavi. Kravat, sade desen. Amaç, hatırlanmak değil, ciddiye alınmaktır.',
        ],
      },
      {
        type: 'table',
        title: 'Ortam ve kıyafet',
        columns: [
          { key: 'ortam', label: 'Ortam' },
          { key: 'kiyafet', label: 'Kıyafet' },
          { key: 'not', label: 'Not' },
        ],
        rows: [
          { ortam: 'Gündüz düğün', kiyafet: 'Takım, açık ton', not: 'Rahat' },
          { ortam: 'Akşam düğün', kiyafet: 'Koyu takım/smoking', not: 'Resmî' },
          { ortam: 'Cenaze', kiyafet: 'Koyu, sade', not: 'Gösterişsiz' },
          { ortam: 'İş görüşmesi', kiyafet: 'Lacivert/gri takım', not: 'Güven' },
        ],
        note: 'Kural, ortama ve role saygıdır.',
      },
    ],
  },

  {
    id: 'kapsul-gardirob',
    title: 'Kapsül Gardırop',
    kicker: 'Az parça · Çok kombin',
    intro:
      'Kapsül gardırop, az sayıda uyumlu parçayla çok kombinasyon kurmaktır. Azlık, kısıt değil özgürlüktür.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Kapsülün temeli, nötr renklerdir: lacivert, gri, beyaz, bej. Bu dört renk, birbiriyle kolayca uyum sağlar. Vurgu rengi (bordo, yeşil) küçük parçalarda kullanılır. Renk sayısı azaldıkça, kombinasyon sayısı artar.',
          'Parça seçimi, işlev ve uyuma göre yapılır. Her parça, en az iki farklı kombinasyonda kullanılabilmelidir. Tek kullanımlık parça, kapsülün düşmanıdır. Kalite, miktardan önce gelir; az ve iyi, çok ve ucuzdan üstündür.',
          'Sayı: 30-40 parça, çoğu kişi için yeterlidir. 5 üst, 5 alt, 2 dış giyim, 3 ayakkabı ve aksesuar. Bu, bir mevsimi rahatça karşılar. Sayı, iklim ve yaşam tarzına göre ayarlanır.',
          'Bakım ve rotasyon, kapsülü sürdürür. Her parça düzenli bakılır, sezon dışı saklanır. Yıpranan parça, aynı işlevi gören yenisiyle değiştirilir. Kapsül, statik değil, yaşayan bir sistemdir.',
          'Kapsülün psikolojik faydası: karar yorgunluğunu azaltır. Sabah "ne giysem" sorusu, dakikalar kazandırır. Az parça, daha çok özgüven demektir. Stil, çokluk değil, tutarlılıktır.',
        ],
      },
      {
        type: 'cards',
        title: 'Kapsül formülü',
        columns: 2,
        items: [
          { icon: 'Palette', title: 'Nötr', body: 'Lacivert, gri, beyaz, bej.' },
          { icon: 'Repeat', title: 'İki kombin', body: 'Her parça en az iki işlevde.' },
          { icon: 'Layers', title: 'Sayı', body: '30-40 parça çoğu kişiye yeter.' },
          { icon: 'RotateCcw', title: 'Rotasyon', body: 'Bakım ve değişim. Yaşayan sistem.' },
        ],
      },
    ],
  },

  {
    id: 'koku-uygulama',
    title: 'Koku Uygulama ve Katmanlama',
    kicker: 'Nabız · Katman · Doz',
    intro:
      'Parfüm, ciltle birleşir ve değişir. Uygulama yeri ve dozu, kokunun karakterini belirler.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Cilt tipi, kokunun kalıcılığını etkiler. Kuru cilt, kokuyu daha hızlı kaybeder; yağlı cilt daha uzun tutar. Nemlendirilmiş cilt, kokuyu daha iyi tutar. Bu yüzden parfüm, nemlendiriciden sonra uygulanır.',
          'Nabız noktaları: bilek, boyun, kulak arkası, göğüs. Vücut ısısı, kokuyu yayar. Ancak bileğe sürüp ovmak, molekülleri bozar; kurumaya bırakmak gerekir. Kıyafete sıkmak, kalıcılığı artırır ama leke riski taşır.',
          'Doz: 2-3 fıs, çoğu durumda yeterlidir. Ofis ve toplu taşıma için daha az; akşam daveti için biraz daha fazla. Parfüm, kendin için değil, çevren için de bir deneyimdir. Aşırı doz, kokuyu değil, rahatsızlığı yayar.',
          'Katmanlama, aynı aileden ürünlerle yapılır. Duş jeli, losyon ve parfüm aynı koku ailesindeyse, koku daha kalıcı olur. Farklı aileleri karıştırmak, uyumsuzluk yaratabilir. Katmanlama, bilinçli yapılırsa derinlik katar.',
          'Saklama: serin, karanlık ve kuru. Banyo, ısı ve nem nedeniyle uygun değildir. Parfüm, açıldıktan sonra 2-3 yıl içinde kullanılır. Rengi koyulaşmış veya kokusu değişmiş parfüm, bozulmuştur. Bozuk parfüm, cildi tahriş edebilir.',
        ],
      },
      {
        type: 'table',
        title: 'Uygulama',
        columns: [
          { key: 'konu', label: 'Konu' },
          { key: 'kural', label: 'Kural' },
        ],
        rows: [
          { konu: 'Cilt', kural: 'Nemlendirilmiş cilde uygula' },
          { konu: 'Yer', kural: 'Nabız noktaları' },
          { konu: 'Doz', kural: '2-3 fıs' },
          { konu: 'Ovma', kural: 'Yok; kurumaya bırak' },
          { konu: 'Saklama', kural: 'Serin, karanlık, kuru' },
        ],
        note: 'Az fark edilir, çok rahatsız eder.',
      },
    ],
  },

  {
    id: 'erkek-bakim',
    title: 'Erkek Bakım Rutini',
    kicker: 'Cilt · Sakal · Tırnak',
    intro:
      'Bakım, gösteriş değil temizliktir. Basit ve düzenli rutin, büyük fark yaratır.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Cilt tipi, ürün seçimini belirler. Kuru, yağlı, karma ve hassas cilt; farklı temizleyici ve nemlendirici ister. Herkes için tek ürün yoktur. Yanlış ürün, kuruluk veya sivilce yapar. Cildi tanımak, ilk adımdır.',
          'Sabah rutini: temizle, nemlendir, güneş koru. Güneş koruyucu, yaşlanmayı ve lekeyi önler. SPF 30 ve üzeri, günlük kullanılmalıdır. Bulutlu havada da güneş koruması gerekir. Bu adım, en çok atlanan ama en etkili olanıdır.',
          'Akşam rutini: temizle, nemlendir. Gün boyu biriken kir, ter ve toz temizlenir. Nemlendirici, gece onarımını destekler. Ağır ürünler yerine hafif ve emici olanlar tercih edilir. Cilt, gece nefes almalıdır.',
          'Sakal bakımı: yıkama, yağ ve şekillendirme. Sakal, cilt gibi bakım ister. Şampuan ve yağ, kaşıntıyı ve kepeği azaltır. Sakal kesimi, yüz şekline göre yapılır. Düzenli kesim, bakımlı görünümün temelidir.',
          'Tırnak ve el: kesim, temizlik, nemlendirme. Tırnak eti kesilmez, itilir. El kremi, özellikle kışın çatlamayı önler. El sıkışmada ilk fark edilen detay tırnaktır. Küçük detay, büyük izlenim bırakır.',
        ],
      },
      {
        type: 'cards',
        title: 'Dört adım',
        columns: 2,
        items: [
          { icon: 'Droplets', title: 'Temizle', body: 'Cilt tipine uygun ürün.' },
          { icon: 'Sun', title: 'Koru', body: 'SPF 30+, her gün.' },
          { icon: 'Leaf', title: 'Nemlendir', body: 'Sabah ve akşam.' },
          { icon: 'Scissors', title: 'Şekillendir', body: 'Sakal ve tırnak düzeni.' },
        ],
      },
    ],
  },
]
