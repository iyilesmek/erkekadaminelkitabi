export const dogaParts3 = [
  {
    id: 'yon-bulma',
    title: 'Yön Bulma: Harita, Pusula, Gökyüzü',
    kicker: 'Harita · Pusula · Yedek',
    intro:
      'GPS pili bittiğinde geriye üç şey kalır: harita, pusula ve bilgi. Yön bulma, ekipman değil, beceridir.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Harita okuma, yön bulmanın temelidir. Ölçek, yükseklik eğrileri, işaretler ve kuzey oku; haritanın dilidir. Yükseklik eğrileri sıklaşıyorsa arazi dikleşiyor, seyreliyorsa düzleşiyor demektir. Bu bilgi, rota planlamasının görünmez parçasıdır.',
          'Pusula, manyetik kuzeyi gösterir; harita ise coğrafi kuzeyi. Bu ikisi arasındaki fark (manyetik sapma) bölgeye göre değişir. Sapma hesaba katılmazsa, uzun mesafede ciddi yön hatası oluşur. Haritada sapma değeri genellikle yazılıdır.',
          'Harita ve pusulayı birlikte kullanmak, kerteriz almaktır. Haritada bulunduğun noktayı ve hedefi belirle, pusulayla açıyı ölç, araziye uygula. Bu beceri, pratikle gelişir. İlk denemede hata yapmak normaldir; önemli olan, düzenli pratik.',
          'Gökyüzü, yedek yön bulma aracıdır. Kuzey yarım kürede Kutup Yıldızı kuzeyi gösterir. Güneş\'in doğuşu ve batışı doğu-batı eksenini verir; öğle vakti gölge en kısadır ve kuzeyi işaret eder. Bu yöntemler hassas değildir ama acil durumda yön verir.',
          'Modern yedek: GPS ve akıllı telefon. Ancak pil, sinyal ve su geçirmezlik sınırları vardır. GPS\'i tek kaynak yapmak, haritayı ve pusulayı öğrenmemek için bahane değildir. En iyi sistem, iki bağımsız yöntemin birbirini doğrulamasıdır.',
        ],
      },
      {
        type: 'table',
        title: 'Yön araçları',
        columns: [
          { key: 'arac', label: 'Araç' },
          { key: 'guclu', label: 'Güçlü yön' },
          { key: 'sinir', label: 'Sınır' },
        ],
        rows: [
          { arac: 'Harita', guclu: 'Arazi ve rota bilgisi', sinir: 'Güncel olmalı' },
          { arac: 'Pusula', guclu: 'Manyetik kuzey, pilsiz', sinir: 'Sapma hesabı' },
          { arac: 'GPS', guclu: 'Hassas konum', sinir: 'Pil, sinyal' },
          { arac: 'Gökyüzü', guclu: 'Yedek, ekipmansız', sinir: 'Hassas değil, hava' },
        ],
        note: 'İki bağımsız yöntem, tek yöntemden her zaman daha güvenilirdir.',
      },
    ],
  },

  {
    id: 'hava-tahmini',
    title: 'Hava Tahmini ve Bulut Okuma',
    kicker: 'Basınç · Bulut · Rüzgâr',
    intro:
      'Hava, doğada en belirleyici değişkendir. Tahmin, ekipman değil, gözlem becerisidir.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Basınç, hava hareketinin motorudur. Yüksek basınç genellikle açık ve sakin havayı; alçak basınç bulut, yağış ve rüzgârı getirir. Basınç düşüyorsa, hava bozuluyor demektir. Barometre veya altimetre, bu değişimi gösterir.',
          'Bulutlar, hava durumunun görsel göstergesidir. Kümülüs (pamuk yığını) genellikle iyi havayı; kümülonimbus (kule gibi yükselen koyu bulut) fırtınayı işaret eder. Sirrus (ince, yüksek) yaklaşan cephenin habercisi olabilir. Bulut yüksekliği ve rengi, yağış olasılığını gösterir.',
          'Rüzgâr yönü ve hızı, cephe geçişini anlatır. Rüzgâr saat yönünde dönüyorsa (kuzey yarım kürede) genellikle hava düzeliyor; saat yönünün tersine dönüyorsa bozuluyor demektir. Ani rüzgâr artışı, fırtına yaklaşımının işaretidir.',
          'Yerel göstergeler, resmî tahminden daha hızlı bilgi verebilir. Akşam kızıllığı genellikle iyi hava; sabah kızıllığı yağış habercisi olabilir. Hayvan davranışları (kuşların alçalması, böceklerin yoğunlaşması) basınç değişimine duyarlıdır. Ancak bunlar kesin değil, ipucudur.',
          'Tahmin, planı değiştirmek için kullanılmalıdır. Yağış ihtimali yüksekse, rota ve barınak planı buna göre ayarlanır. "Yola çıktık, devam ederiz" yaklaşımı, doğada en riskli kararlardan biridir. Esneklik, tahminin gerçek değerini ortaya çıkarır.',
        ],
      },
      {
        type: 'cards',
        title: 'Dört gözlem',
        columns: 2,
        items: [
          { icon: 'Gauge', title: 'Basınç', body: 'Düşüş = bozulma. Yükseliş = düzelme. Barometre veya altimetre.' },
          { icon: 'Cloud', title: 'Bulut', body: 'Kümülonimbus fırtına. Sirrus cephe habercisi.' },
          { icon: 'Wind', title: 'Rüzgâr', body: 'Saat yönü dönüşü düzelme; tersi bozulma. Ani artış risk.' },
          { icon: 'Sunset', title: 'Yerel', body: 'Akşam kızıllığı iyi, sabah kızıllığı risk. Hayvan davranışı ipucu.' },
        ],
      },
    ],
  },

  {
    id: 'su-aritma',
    title: 'Su Bulma ve Arıtma',
    kicker: 'Kaynak · Filtre · Kaynatma',
    intro:
      'Susuzluk günler içinde öldürür; kirli su ise saatler içinde. Su bulmak kadar, güvenli hâle getirmek de kritiktir.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Su kaynağı ararken yükseklik ve bitki örtüsü ipucudur. Yeşil bitki, suyun yakın olabileceğini gösterir; vadiler ve dere yatakları suyu toplar. Ancak durgun su, akarsuya göre daha risklidir. Kaynağa yakın olmak, suyu daha temiz yapmaz; hayvan dışkısı kaynağı kirletebilir.',
          'Arıtma yöntemleri üç grupta toplanır: kaynatma, filtreleme ve kimyasal dezenfeksiyon. Kaynatma, patojenlerin çoğunu öldürür ve en güvenilir yöntemdir. Deniz seviyesinde 1 dakika, yüksek rakımda 3 dakika kaynatmak gerekir. Kaynatma, kimyasal kirliliği gidermez.',
          'Filtreleme, bulanıklığı ve büyük parçacıkları giderir; bazı filtreler bakteriyi de tutar ama virüsleri tutmayabilir. Bu yüzden filtre + kaynatma veya filtre + kimyasal birlikte kullanılmalıdır. Tek yöntem, her zaman yeterli değildir.',
          'Kimyasal dezenfeksiyon (klor, iyot tabletleri) pratik ama yavaştır; bulanık suda etkisi azalır. Su önce süzülmeli, sonra tablet eklenmelidir. Tablet sonrası bekleme süresi üreticiye göre değişir; kısaltmak, riski artırır.',
          'Su depolama da önemlidir. Temiz kap, kontaminasyonu önler. Suyu güneşte bırakmak, alg üremesine yol açar. Acil durumda su, kişi başı günde en az 3 litre (içme + temel hijyen) olarak planlanmalıdır. Sıcak havada bu miktar artar.',
        ],
      },
      {
        type: 'table',
        title: 'Arıtma yöntemleri',
        columns: [
          { key: 'yontem', label: 'Yöntem' },
          { key: 'etki', label: 'Etkisi' },
          { key: 'sinir', label: 'Sınır' },
        ],
        rows: [
          { yontem: 'Kaynatma', etki: 'Bakteri, virüs, parazit', sinir: 'Kimyasalı gidermez' },
          { yontem: 'Filtre', etki: 'Partikül, bazı bakteri', sinir: 'Virüs tutmayabilir' },
          { yontem: 'Kimyasal', etki: 'Bakteri, virüs', sinir: 'Yavaş, bulanıklıkta zayıf' },
          { yontem: 'UV', etki: 'Mikroorganizma', sinir: 'Bulanıklıkta etkisiz' },
        ],
        note: 'En güvenli yaklaşım: süz + kaynat. Tek yönteme güvenme.',
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'Berrak su güvenli değildir',
        body:
          'Berrak su, patojen içerebilir. Görünüş, koku ve tat güvenlik göstergesi değildir. Doğada hiçbir suyu arıtmadan içme. Kaynatma en güvenilir yöntemdir; filtre ve kimyasal, kaynatmanın yerini tutmaz, tamamlar.',
      },
    ],
  },

  {
    id: 'ates-teknikleri',
    title: 'Ateş: Hazırlık, Tutuşturma, Sürdürme',
    kicker: 'Kav · Çıra · Yakıt',
    intro:
      'Ateş, ısı, ışık, su arıtma ve moral demektir. Ancak yanlış kurulan ateş, söndürmekten daha zordur.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Ateş üç katman gerektirir: kav (tinder), çıra (kindling) ve yakıt (fuel). Kav, kolay tutuşan kuru malzemedir: kuru ot, huş kabuğu, pamuk. Çıra, ince dallar; yakıt, kalın odun. Katmanları atlamak, ateşin sönmesine yol açar.',
          'Tutuşturma yöntemleri çeşitlidir: kibrit, çakmak, çakmak taşı, büyüteç, sürtünme. Her yöntemin yedekleri olmalıdır. Islak kibrit, bitmiş çakmak veya rüzgâr; tek yönteme güvenmeyi cezalandırır. Su geçirmez kibrit ve çakmak, temel ekipmandır.',
          'Ateş düzeni, hava akışına bağlıdır. Çok sıkı yığmak, oksijeni keser; çok gevşek yığmak, ısıyı kaçırır. Koni veya çadır düzeni, hava akışı sağlar. Rüzgârlı havada rüzgâr siperi (taş, toprak) gerekir; ancak siper, ateşi boğmamalıdır.',
          'Sürdürme, yakıt yönetimidir. Küçük dallardan başlayıp kalın oduna geçilir. Yaş odun, duman ve az ısı verir. Kuru odun, yere değil, hava akışına yerleştirilir. Ateşin sönmemesi için, yakıtı önceden hazırlamak gerekir; gece karanlıkta odun aramak zordur.',
          'Söndürme, en az yakma kadar önemlidir. Su, toprak ve karıştırma ile ateş tamamen söndürülür. Sıcak kül, saatler sonra bile yangın çıkarabilir. Orman yangınlarının önemli bir kısmı, söndürülmemiş kamp ateşlerinden kaynaklanır. Ateşi tam söndürmeden alanı terk etme.',
        ],
      },
      {
        type: 'cards',
        title: 'Üç katman',
        columns: 2,
        items: [
          { icon: 'Leaf', title: 'Kav', body: 'Kuru ot, huş kabuğu, pamuk. Kolay tutuşur.' },
          { icon: 'TreePine', title: 'Çıra', body: 'İnce dallar. Alevi büyütür.' },
          { icon: 'Flame', title: 'Yakıt', body: 'Kalın odun. Isıyı sürdürür.' },
          { icon: 'Droplets', title: 'Söndürme', body: 'Su + toprak + karıştırma. Kül saatlerce sıcak kalır.' },
        ],
      },
    ],
  },

  {
    id: 'dugumler',
    title: 'Temel Düğümler',
    kicker: 'Bağlama · Sabitleme · Kurtarma',
    intro:
      'Düğüm, bir aracın yerini tutan beceridir. Doğru düğüm, yükü taşır; yanlış düğüm, yük altında çözülür.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Bowline (kurtarma düğümü), sabit bir ilmek oluşturur ve yük altında sıkışmaz. Bir kişiyi kurtarmak, bir direğe halat bağlamak veya bir tekneyi sabitlemek için kullanılır. Yük altında çözülmemesi, onu güvenlik düğümü yapar.',
          'Clove hitch (kazık bağı), bir direğe veya dala hızlıca bağlamak için kullanılır. Ayarlanabilir olması avantajdır; ancak yük değişirse gevşeyebilir. Bu yüzden yükün sabit olduğu yerlerde tercih edilir.',
          'Taut-line hitch (gergi düğümü), çadır iplerinde kullanılır. Halatı gergin tutar ama gerektiğinde ayarlanabilir. Rüzgârda çadırın gerginliğini ayarlamak için idealdir. Yağmurda halat uzarsa, düğüm gevşetilip yeniden gerginleştirilir.',
          'Figure-eight (sekiz düğümü), halat ucunda durdurucu düğüm olarak kullanılır. Halatın makaradan veya halkadan kaçmasını önler. Ayrıca figure-eight follow-through, emniyet bağlamada kullanılır. Tırmanma ve yük taşımada temel düğümdür.',
          'Düğüm öğrenmek, ezber değil, pratiktir. Karanlıkta, eldivenle ve stres altında düğüm atabilmek gerekir. Her düğümü en az on kez tekrar et; sonra gözlerin kapalı yap. Bu beceri, ekipman arızasında hayat kurtarır.',
        ],
      },
      {
        type: 'table',
        title: 'Dört temel düğüm',
        columns: [
          { key: 'dugum', label: 'Düğüm' },
          { key: 'kullanim', label: 'Kullanım' },
          { key: 'ozellik', label: 'Özellik' },
        ],
        rows: [
          { dugum: 'Bowline', kullanim: 'Sabit ilmek, kurtarma', ozellik: 'Yük altında çözülmez' },
          { dugum: 'Clove hitch', kullanim: 'Direğe bağlama', ozellik: 'Hızlı, ayarlanabilir' },
          { dugum: 'Taut-line', kullanim: 'Çadır ipi', ozellik: 'Gergin, ayarlanabilir' },
          { dugum: 'Figure-eight', kullanim: 'Durdurucu, emniyet', ozellik: 'Güvenilir, kolay kontrol' },
        ],
        note: 'Düğümü karanlıkta ve eldivenle deneyerek öğren.',
      },
    ],
  },

  {
    id: 'saha-yaralanma',
    title: 'Saha Yaralanmaları: Kırık, Burkulma, Zehirlenme',
    kicker: 'Sabitleme · Soğuk · Tahliye',
    intro:
      'Doğada yaralanma, tahliye gecikmesiyle daha tehlikeli hâle gelir. İlk müdahale, durumu kötüleşmekten korur.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Kırık şüphesinde hareket ettirmeden sabitleme yapılır. Sabitleme, kırık bölgenin üstündeki ve altındaki eklemleri içermelidir. Doğal malzeme (dal, karton, sopa) ve bez ile atel yapılabilir. Amaç, kırığı düzeltmek değil, hareketi kısıtlamaktır.',
          'Burkulmada ilk 48 saat soğuk uygulama, şişliği azaltır. Buz doğrudan cilde konmaz; bez arasından 15-20 dakika uygulanır. Sıkıştırma (bandaj) ve yükseltme de şişliği azaltır. Erken hareket, iyileşmeyi hızlandırabilir ama ağrı sınırında yapılmalıdır.',
          'Zehirlenmede önce kaynağı belirle: bitki, mantar, yılan, kimyasal. Kusmayı tetikleme; bazı zehirlerde kusma daha çok zarar verir. Bilinç, solunum ve nabız kontrol edilir; acil yardım çağrılır. Mümkünse zehirli bitki veya yılanın fotoğrafı alınır; bu, tedaviyi hızlandırır.',
          'Yılan ısırığında panik ve hareket, zehirin yayılmasını hızlandırır. Isırılan bölge kalp seviyesinin altında tutulur; yara sabun ve suyla yıkanır. Turnike uygulanmaz (özel durumlar hariç). Yüzük, saat gibi sıkı eşyalar çıkarılır. En kısa sürede hastaneye gidilir.',
          'Tahliye kararı, yaralanmanın ciddiyetine göre verilir. Bilinç kaybı, şiddetli kanama, nefes darlığı, göğüs ağrısı ve omurga yaralanması şüphesi acil tahliye gerektirir. Kendi başına yürüyemeyen birini taşımak, yeni yaralanmalara yol açabilir. Profesyonel yardım çağırmak, kahramanlıktan daha doğrudur.',
        ],
      },
      {
        type: 'cards',
        title: 'Dört kural',
        columns: 2,
        items: [
          { icon: 'Bandage', title: 'Sabitle', body: 'Kırıkta üst ve alt eklemi içer. Düzeltmeye çalışma.' },
          { icon: 'Snowflake', title: 'Soğut', body: 'Burkulmada 48 saat, bez arasından 15-20 dk.' },
          { icon: 'AlertTriangle', title: 'Zehir', body: 'Kusturma. Kaynağı belirle, acil çağır.' },
          { icon: 'Phone', title: 'Tahliye', body: 'Bilinç, kanama, nefes, omurga = acil. Profesyonel yardım.' },
        ],
      },
    ],
  },

  {
    id: '72-saat-cantasi',
    title: '72 Saat Çantası',
    kicker: 'Su · Gıda · Isı · İletişim',
    intro:
      'Afet sonrası ilk 72 saat, yardımın en geciktiği zamandır. Çanta, bu süreyi köprüleyen sigortadır.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Su, çantanın ilk kalemidir. Kişi başı günde 3 litre, 72 saat için 9 litre. Bu, içme ve temel hijyen içindir. Suyu düzenli olarak kontrol et ve son kullanma tarihini takip et. Ağırlık sorun olsa da, susuzluk en hızlı tehdittir.',
          'Gıda, bozulmayan ve pişirme gerektirmeyen olmalıdır: konserve, kuru meyve, enerji barı, fındık. Yüksek kalorili ve hafif ürünler tercih edilir. 72 saat için kişi başı yaklaşık 2.000 kalori/gün hedeflenir. Açlık, ilk 72 saatte ölümcül değildir ama enerji ve moral düşürür.',
          'Isı ve barınak, ikinci önceliktir. Termal battaniye, yağmurluk, kuru giysi ve sağlam ayakkabı. Deprem sonrası evde kalmak riskliyse, dışarıda barınak gerekebilir. Isı kaybı, özellikle yaşlılar ve çocuklar için hızlı tehlike oluşturur.',
          'İletişim ve bilgi: el feneri, yedek pil, düdük, powerbank, radyo. Düdük, sesin bittiği yerde enerji harcamadan sinyal verir. Telefon şebekesi çökebilir; SMS ve internet bazen çalışır. Önemli numaraları kâğıda yaz; telefon şarjı bitebilir.',
          'İlaç, ilk yardım seti, hijyen malzemesi ve önemli belgelerin kopyası unutulmamalıdır. Çanta, herkesin ulaşabileceği bir yerde olmalı; altı ayda bir kontrol edilmeli, tarihi geçen ürünler yenilenmelidir. Çanta, bir kere hazırlanıp unutulan bir eşya değil, yaşayan bir sistemdir.',
        ],
      },
      {
        type: 'table',
        title: '72 saat çantası',
        columns: [
          { key: 'kategori', label: 'Kategori' },
          { key: 'icerik', label: 'İçerik' },
          { key: 'hedef', label: 'Hedef' },
        ],
        rows: [
          { kategori: 'Su', icerik: '9 litre/kişi', hedef: 'İçme + hijyen' },
          { kategori: 'Gıda', icerik: 'Konserve, bar, kuruyemiş', hedef: '2.000 kcal/gün' },
          { kategori: 'Isı', icerik: 'Termal battaniye, yağmurluk', hedef: 'Hipotermi önleme' },
          { kategori: 'İletişim', icerik: 'Fener, düdük, powerbank', hedef: 'Sinyal ve bilgi' },
          { kategori: 'Sağlık', icerik: 'İlk yardım, ilaç, maske', hedef: 'Acil müdahale' },
          { kategori: 'Belge', icerik: 'Kimlik, sigorta kopyası', hedef: 'Resmî işlem' },
        ],
        note: 'Çantayı altı ayda bir kontrol et; su ve ilaç tarihlerini yenile.',
      },
    ],
  },
]
