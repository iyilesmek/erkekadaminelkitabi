export const tamirParts6 = [
  {
    id: 'cephe-yalitim',
    title: 'Dış Cephe: Yalıtım, Sıva, Boya',
    kicker: 'Mantolama · File · Son kat',
    intro:
      'Dış cephe, binanın hem kalkanı hem yüzüdür. Isı yalıtımı, su yalıtımı ve estetik; aynı sistemin parçalarıdır.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Mantolama (dış cephe ısı yalıtımı), duvar dışına yalıtım plakası yapıştırılıp üzerine sıva ve boya uygulanmasıdır. EPS (beyaz strafor) ucuz ve hafiftir; XPS daha dayanıklı ve suya dirençlidir; taş yünü yanmaz ve ses yalıtımı sağlar. Plaka seçimi, yangın güvenliği ve iklim koşullarına göre yapılır.',
          'Yapıştırma, plakanın arkasına taraklı mala ile yapıştırıcı sürülerek yapılır. Plaka, duvara tam oturmalı; boşluk kalmamalıdır. Boşluk kalan bölge, zamanla su alır ve plaka ayrılır. Kenarlar birbirine sıkı geçmeli, derzler kaydırılmadan (tuğla örgüsü gibi) yerleştirilmelidir.',
          'Plakalar, plastik dübel (çivi) ile mekanik olarak sabitlenir. Dübel sayısı, bina yüksekliği ve rüzgâr yüküne göre hesaplanır. Yalnızca yapıştırmaya güvenmek, özellikle yüksek katlarda risk taşır. Dübel başları, plaka yüzeyine gömülmeli; dışarıda kalan baş, sıvada iz bırakır.',
          'Üzerine file (cam elyaf dokuma) serilir ve yapıştırıcı ile gömülür. File, sıvanın çatlamasını önler ve darbelere karşı dayanıklılık sağlar. File ek yerleri en az 10 cm bindirilmelidir. Köşelerde ve pencere kenarlarında ek köşe profili kullanılır.',
          'Son kat sıva (dekoratif sıva) ve boya, cephenin görünen yüzüdür. Silikonlu veya silikatlı dış cephe boyası, UV ve suya dayanıklıdır. Boya, file ve sıva tamamen kuruduktan sonra uygulanır. Nemli yüzeye atılan boya, kabarır ve dökülür.',
        ],
      },
      {
        type: 'table',
        title: 'Yalıtım plakaları',
        columns: [
          { key: 'plaka', label: 'Plaka' },
          { key: 'lambda', label: 'Isı iletkenliği' },
          { key: 'guclu', label: 'Güçlü yön' },
          { key: 'zayif', label: 'Zayıf yön' },
        ],
        rows: [
          { plaka: 'EPS', lambda: 'Düşük', guclu: 'Ekonomik, hafif', zayif: 'Yanıcı, darbeye hassas' },
          { plaka: 'XPS', lambda: 'Çok düşük', guclu: 'Su direnci, dayanıklı', zayif: 'Pahalı, yanıcı' },
          { plaka: 'Taş yünü', lambda: 'Orta', guclu: 'Yanmaz, ses yalıtımı', zayif: 'Ağır, su emer' },
          { plaka: 'Poliüretan', lambda: 'Çok düşük', guclu: 'İnce kesitte yüksek yalıtım', zayif: 'Yanıcı, UV hassas' },
        ],
        note: 'Yüksek binalarda yanmaz malzeme (taş yünü) tercih edilmelidir; yangın yayılımı kritik bir risktir.',
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'Yangın ve cephe',
        body:
          'Yanıcı yalıtım malzemesi, cephede yangın yayılımını hızlandırabilir. Yüksek binalarda, kaçış yollarında ve komşu binalara yakın cephelerde yanmaz malzeme kullanılmalıdır. Cephe kaplaması ile yalıtım arasındaki hava boşluğu, yangın için baca etkisi yaratabilir; bu detay yönetmeliklere göre çözülmelidir.',
      },
    ],
  },

  {
    id: 'su-yalitimi',
    title: 'Su Yalıtımı: Banyo, Teras, Temel',
    kicker: 'Membran · Çimento esaslı · Detay',
    intro:
      'Su yalıtımı, görünmediği için en çok ihmal edilen; ama en pahalıya mal olan iştir. Suyu kaynağında durdurmak, onarımın tek gerçek çözümüdür.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Banyo ve ıslak hacimlerde su yalıtımı, zeminde ve duvarda en az 30 cm yükseklikte (duş içinde tam yükseklikte) yapılır. Yalıtım öncesi zemin temizlenir, çatlaklar onarılır ve pürüzler giderilir. Yalıtım, düz ve sağlam yüzeyde tutunur.',
          'Çimento esaslı (sürme) yalıtım, iki kat halinde ve çapraz yönlerde uygulanır. İlk kat kurumadan ikinci kat atılmaz. Köşelerde, boru diplerinde ve gider çevresinde file ile takviye yapılır. Bu detay noktaları, suyun en sık sızdığı yerlerdir.',
          'Membran (rulo) yalıtım, teras ve temel gibi geniş yüzeylerde kullanılır. Bitümlü membran, ısı tabancasıyla veya soğuk yapıştırıcıyla serilir. Ek yerleri en az 10 cm bindirilir ve özel yöntemle kapatılır. Membran üzerine koruma şapı dökülür.',
          'Su yalıtımında detay, genel yüzeyden daha önemlidir. Boru geçişleri, gider ağzı, köşe birleşimleri ve kapı eşiği; yalıtımın en zayıf noktalarıdır. Bu noktalarda özel bant, file ve ek kat uygulanır.',
          'Su yalıtımı sonrası su testi yapılır. Banyoda zemin 24 saat su altında bırakılır; alt komşuda sızıntı yoksa yalıtım başarılıdır. Test yapılmadan seramik döşenmez. Test sonrası bulunan sızıntı, seramik altında aranmak zorunda kalınır.',
        ],
      },
      {
        type: 'table',
        title: 'Yalıtım yöntemleri',
        columns: [
          { key: 'yontem', label: 'Yöntem' },
          { key: 'yer', label: 'Kullanım' },
          { key: 'kat', label: 'Katman' },
        ],
        rows: [
          { yontem: 'Çimento esaslı', yer: 'Banyo, mutfak', kat: '2 kat + file' },
          { yontem: 'Bitümlü membran', yer: 'Teras, temel', kat: '1 kat + bindirme' },
          { yontem: 'Poliüretan sıvı', yer: 'Balkon, teras', kat: '2–3 kat' },
          { yontem: 'PVC membran', yer: 'Terlik alanı', kat: '1 kat + kaynak' },
        ],
        note: 'Detay noktaları (boru, gider, köşe) ayrıca takviye edilir; genel yüzey tek başına yetmez.',
      },
      {
        type: 'cards',
        title: 'Dört kural',
        columns: 2,
        items: [
          { icon: 'Droplets', title: 'Yükseklik', body: 'Duşta tam, diğer ıslak alanda 30 cm.' },
          { icon: 'Layers', title: 'Çapraz kat', body: 'İki kat, çapraz yön. Kurumadan ikinci kat yok.' },
          { icon: 'Target', title: 'Detay', body: 'Boru, gider, köşe. File + ek kat.' },
          { icon: 'Timer', title: 'Su testi', body: '24 saat. Test geçmeden seramik yok.' },
        ],
      },
    ],
  },

  {
    id: 'kombi-bakim',
    title: 'Kombi ve Isıtma Sistemi Bakımı',
    kicker: 'Basınç · Petek · Tesisat',
    intro:
      'Kombi, evin kalbidir. Basınç, su kalitesi ve düzenli bakım; hem konforu hem ömrü belirler.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Kombi basıncı, genellikle 1–1,5 bar arasında olmalıdır. Basınç düşükse kombi çalışmaz veya sık sık kapanır; yüksekse emniyet ventili açılır ve su akıtır. Basınç, kombi göstergesinden okunur; düşükse tesisata su takviyesi yapılır.',
          'Su takviyesi, kombinin altındaki doldurma vanasından yapılır. Vana yavaşça açılır, basınç 1,5 bara gelince kapatılır. Hızlı doldurma, hava girmesine ve basınç dalgalanmasına yol açar. Takviye sonrası peteklerdeki hava alınmalıdır.',
          'Petek havası, petek üstündeki purjörden alınır. Purjör açılır, su gelene kadar beklenir. Hava alınmazsa, peteklerin üst kısmı ısınmaz ve kombi verimi düşer. Bu işlem, ısıtma sezonu başında yapılır.',
          'Kombi bakımı, yılda bir kez yetkili servis tarafından yapılmalıdır. Eşanjör temizliği, yanma ayarı ve emniyet kontrolleri; hem verimi hem güvenliği sağlar. Gaz kaçağı riski nedeniyle kombin içi müdahale yetkili kişiye bırakılmalıdır.',
          'Tesisat suyu kalitesi, kombi ömrünü etkiler. Kireçli su, eşanjörde tortu oluşturur ve verimi düşürür. Sert su bölgelerinde, tesisata filtre veya kondisyoner eklenir. Filtre, düzenli olarak temizlenmelidir.',
        ],
      },
      {
        type: 'table',
        title: 'Kombi sorunları',
        columns: [
          { key: 'belirti', label: 'Belirti' },
          { key: 'neden', label: 'Olası neden' },
          { key: 'cozum', label: 'Çözüm' },
        ],
        rows: [
          { belirti: 'Basınç düşük', neden: 'Kaçak / hava', cozum: 'Su takviyesi, kaçak ara' },
          { belirti: 'Petek üstü soğuk', neden: 'Hava', cozum: 'Purjörden hava al' },
          { belirti: 'Sıcak su gelmiyor', neden: 'Eşanjör/tortu', cozum: 'Servis bakımı' },
          { belirti: 'Sık kapanıyor', neden: 'Basınç/aşırı ısınma', cozum: 'Basınç + servis' },
        ],
        note: 'Gazla ilgili her müdahale yetkili servis işidir; kendin açma.',
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'Gaz kokusu',
        body:
          'Gaz kokusu alırsan hiçbir elektrik düğmesine dokunma, çakmak yakma, telefonu içeride kullanma. Gaz vanasını kapat, kapı-pencereyi aç, binayı tahliye et ve 187’yi ara. Gaz kaçağı, en küçük kıvılcımla bile patlamaya yol açabilir.',
      },
    ],
  },

  {
    id: 'kilit-sistemleri',
    title: 'Kapı Kilitleri ve Güvenlik',
    kicker: 'Silindir · Göbek · Bar',
    intro:
      'Kilit, evin ilk savunma hattıdır. Doğru kilit, hem hırsızlığı geciktirir hem güven hissi verir.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Silindir (göbek), kilidin anahtarla açılan parçasıdır. Silindir kalitesi, güvenliğin temelidir. Ucuz silindirler, “bump” veya “pick” yöntemleriyle kolayca açılır. Yüksek güvenlikli silindirler, sertleştirilmiş pim ve çelik bilye içerir.',
          'Silindir uzunluğu, kapı kalınlığına göre seçilir. Kapıdan dışarı taşan silindir, penseyle kırılabilir. Silindir, kapı yüzeyiyle neredeyse aynı hizada olmalıdır. Taşma varsa, koruma rozeti (security rose) kullanılır.',
          'Çelik bar (emniyet barı), kapıyı menteşe tarafından destekler. Menteşe tarafı, kilit kadar zayıftır; kapı zorlanınca menteşeden açılabilir. Bar, bu zayıflığı kapatır. Bar, duvara veya çerçeveye sağlam vidalanmalıdır.',
          'Kilit tipi, kullanım yerine göre seçilir. Giriş kapısında çok noktalı kilit (çoklu kilit dili), daire kapısında silindirli kilit, balkon kapısında mandallı kilit uygundur. Çok noktalı kilit, kapıyı üç noktadan kavrar ve zorlamayı zorlaştırır.',
          'Kilit bakımı basittir: yılda bir kez grafit veya özel kilit yağı uygulanır. Sıvı yağ, toz toplayarak mekanizmayı tıkar. Anahtar zor dönüyorsa, kilit yağı ve yedek anahtar kontrolü yapılır. Anahtarı zorlamak, kilit dişlisini kırar.',
        ],
      },
      {
        type: 'table',
        title: 'Kilit seviyeleri',
        columns: [
          { key: 'seviye', label: 'Seviye' },
          { key: 'ozellik', label: 'Özellik' },
          { key: 'yer', label: 'Uygun yer' },
        ],
        rows: [
          { seviye: 'Temel', ozellik: 'Tek silindir', yer: 'İç oda' },
          { seviye: 'Orta', ozellik: 'Güvenlik silindiri', yer: 'Daire kapısı' },
          { seviye: 'Yüksek', ozellik: 'Çok noktalı + bar', yer: 'Bina girişi' },
          { seviye: 'Akıllı', ozellik: 'Elektronik/parmak izi', yer: 'Konfor + kayıt' },
        ],
        note: 'Silindir kapıdan taşarsa penseyle kırılabilir; koruma rozeti kullan.',
      },
      {
        type: 'cards',
        title: 'Dört önlem',
        columns: 2,
        items: [
          { icon: 'Lock', title: 'Silindir', body: 'Kaliteli, sertleştirilmiş. Taşma yok.' },
          { icon: 'Shield', title: 'Bar', body: 'Menteşe tarafını destekle.' },
          { icon: 'Layers', title: 'Çok nokta', body: 'Üç noktadan kavra. Zorlamayı zorlaştır.' },
          { icon: 'RotateCcw', title: 'Bakım', body: 'Grafit yağ. Sıvı yağ toz toplar.' },
        ],
      },
    ],
  },

  {
    id: 'bahce-dis-mekan',
    title: 'Bahçe ve Dış Mekân İşleri',
    kicker: 'Drenaj · Zemin · Sulama',
    intro:
      'Dış mekân, evin uzantısıdır. Drenaj ve zemin doğru yapılmazsa, su eve doğru akar.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Drenaj, dış mekânın temelidir. Yağmur suyu, binadan uzağa yönlendirilmelidir. Zemin eğimi, binadan dışarı doğru %2 (metrede 2 cm) olmalıdır. Eğim tersse, su temele birikir ve nem yapar.',
          'Yağmur oluğu (çatı oluk) ve iniş borusu, suyu toplayıp uzaklaştırır. Oluk tıkanırsa, su çatıdan taşar ve cepheye akar. Oluk, yılda iki kez (ilkbahar-sonbahar) temizlenmelidir. İniş borusu, suyu binadan en az 1,5 m uzağa bırakmalıdır.',
          'Dış zemin kaplaması (parke taşı, beton, çim), kullanıma göre seçilir. Parke taşı, su geçirgenliği ve estetik sağlar; ancak alt zemin hazırlığı şarttır. Beton, dayanıklıdır ama çatlar; derz (genleşme) boşluğu bırakılmalıdır.',
          'Bahçe sulama sistemi, damla sulama veya fıskiye ile kurulur. Damla sulama, suyu doğrudan köke verir ve buharlaşmayı azaltır. Fıskiye, geniş alan için uygundur ama su israfı yüksektir. Sulama, sabah erken veya akşam yapılmalıdır.',
          'Dış mekân elektriği, IP65 ve üzeri armatür ve prizlerle yapılır. Dış prizler, kapaklı ve topraklı olmalıdır. Dış aydınlatma kabloları, UV dayanıklı ve yer altında korumalı kanalda çekilir.',
        ],
      },
      {
        type: 'table',
        title: 'Dış mekân önlemleri',
        columns: [
          { key: 'alan', label: 'Alan' },
          { key: 'risk', label: 'Risk' },
          { key: 'onlem', label: 'Önlem' },
        ],
        rows: [
          { alan: 'Zemin eğimi', risk: 'Su temele akar', onlem: '%2 dışa eğim' },
          { alan: 'Oluk', risk: 'Taşma, cephe ıslanması', onlem: 'Yılda 2 temizlik' },
          { alan: 'Dış priz', risk: 'Nem, kaçak', onlem: 'IP65, kapaklı' },
          { alan: 'Sulama', risk: 'Su israfı', onlem: 'Damla, sabah' },
        ],
      },
    ],
  },

  {
    id: 'tamir-kaza-onleme',
    title: 'Tamirde Kaza Önleme',
    kicker: 'Merdiven · Toz · Kimyasal',
    intro:
      'Ev kazalarının çoğu, acele ve yanlış ekipmandan kaynaklanır. Önlem, tedaviden ucuzdur.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Merdiven güvenliği, en sık ihmal edilen konudur. Merdiven, sağlam ve düz zemine kurulmalı; kilit mekanizması tam açık olmalıdır. Merdivenin üst basamağına çıkmak, denge kaybına yol açar. Mümkünse ikinci bir kişi merdiveni tutmalıdır.',
          'Toz, özellikle zımpara ve alçı işlerinde ciddi bir risktir. Toz maskesi (FFP2/FFP3), gözlük ve eldiven kullanılmalıdır. Toz, akciğere ve göze zarar verir. Çalışma alanı, kapı ile ayrılarak tozun eve yayılması önlenir.',
          'Kimyasal ürünler (boya, tiner, silikon, yapıştırıcı), havalandırılan ortamda kullanılmalıdır. Tiner ve boya buharı, baş dönmesi ve zehirlenmeye yol açar. Ürünler, orijinal kabında ve çocuklardan uzak saklanır. Farklı kimyasallar karıştırılmaz; tehlikeli gaz çıkabilir.',
          'Kesici aletler, keskin ve doğru kullanılmalıdır. Kör bıçak kayar; keskin bıçak kontrollüdür. Kesme yönü vücuttan uzağa olmalı, malzeme sabitlenmelidir. Elektrikli testere ve matkap kullanırken, gevşek giysi ve takı takılmamalıdır.',
          'Elektrik işlerinde, gerilimsizlik doğrulanmadan çalışılmaz. Islak zemin ve ıslak elde çalışma yapılmaz. Uzatma kablosu, amper değerine uygun olmalı; hasarlı kablo kullanılmamalıdır. Bu kurallar, sıkıcı görünse de hayat kurtarır.',
        ],
      },
      {
        type: 'cards',
        title: 'Dört koruma',
        columns: 2,
        items: [
          { icon: 'Shield', title: 'Merdiven', body: 'Sağlam zemin, tam kilit, üst basamağa çıkma.' },
          { icon: 'Mask', title: 'Toz', body: 'FFP2 maske, gözlük, eldiven. Kapıyı kapat.' },
          { icon: 'Wind', title: 'Kimyasal', body: 'Havalandır, karıştırma, orijinal kap.' },
          { icon: 'Scissors', title: 'Kesici', body: 'Keskin bıçak, sabit malzeme, uzak yön.' },
        ],
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'Karıştırma tehlikesi',
        body:
          'Çamaşır suyu ile tuz ruhu karıştırıldığında klor gazı açığa çıkar; bu, akciğerde ciddi hasara yol açabilir. Farklı temizlik kimyasallarını asla karıştırma. Ürün etiketindeki uyarıları oku. Havalandırma olmadan kimyasal kullanma.',
      },
    ],
  },
]
