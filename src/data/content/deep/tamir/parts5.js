export const tamirParts5 = [
  {
    id: 'boya-hazirlik',
    title: 'Boya Hazırlığı: Yüzeyin Önemi',
    kicker: 'Zımpara · Astar · Maskeleme',
    intro:
      'Boya işinin %70’i hazırlıktır. Hazırlık atlanırsa, en pahalı boya bile birkaç ayda dökülür.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Yüzey temizliği ilk adımdır. Duvar toz, yağ ve eski boya kalıntısından arındırılır. Yağlı yüzeyde boya tutunmaz; mutfak ve banyo duvarları önce yağ çözücüyle silinir, sonra durulanır.',
          'Zımpara, boyanın tutunacağı pürüzlülüğü sağlar. Yeni sıva 120–150 grit, eski boya 80–100 grit ile zımparalanır. Zımpara tozu mutlaka alınır; toz, boyanın altında kalırsa kabarcık yapar.',
          'Astar, boyanın emilmesini dengeler ve kapatıcılığı artırır. Yeni sıva, alçıpan ve koyu renk üzerine astar şarttır. Astar kurumadan boya atılırsa, boya kabarır veya renk tutmaz.',
          'Maskeleme, düzgün kenar çizgisi için yapılır. Süpürgelik, kapı kasası, priz ve pencere kenarları maskelenir. Maskeleme bandı, boya tam kurumadan değil, hafif nemliyken çıkarılır; böylece kenar temiz kalır.',
          'Çatlak ve delikler, macunla kapatılır. Büyük çatlakta önce derz bandı, sonra macun. Macun katmanları ince olmalı; kalın macun çatlar. Her kat arasında kuruma ve zımpara gerekir.',
        ],
      },
      {
        type: 'table',
        title: 'Zımpara grit rehberi',
        columns: [
          { key: 'yuzey', label: 'Yüzey' },
          { key: 'grit', label: 'Grit' },
          { key: 'amac', label: 'Amaç' },
        ],
        rows: [
          { yuzey: 'Yeni sıva', grit: '120–150', amac: 'Hafif pürüz' },
          { yuzey: 'Eski boya', grit: '80–100', amac: 'Tutunma' },
          { yuzey: 'Macun', grit: '150–180', amac: 'Düzleştirme' },
          { yuzey: 'Astar arası', grit: '220', amac: 'İnce düzeltme' },
        ],
        note: 'Zımpara tozu alınmadan boya atılmaz. Toz, kabarcık ve dökülme yapar.',
      },
      {
        type: 'cards',
        title: 'Dört adım',
        columns: 2,
        items: [
          { icon: 'Droplets', title: 'Temizlik', body: 'Toz ve yağ. Yağlı yüzeyde boya tutmaz.' },
          { icon: 'Scissors', title: 'Zımpara', body: 'Tutunma için pürüz. Tozu al.' },
          { icon: 'Layers', title: 'Astar', body: 'Emilimi dengeler. Yeni sıvada şart.' },
          { icon: 'Ruler', title: 'Maskeleme', body: 'Düzgün kenar. Nemliyken çıkar.' },
        ],
      },
    ],
  },

  {
    id: 'boya-uygulama',
    title: 'Boya Uygulaması: Rulo, Fırça, Püskürtme',
    kicker: 'Kesim · Rulo · Kat',
    intro:
      'Doğru araç, doğru teknik. Rulo geniş yüzey, fırça kesim, püskürtme homojenlik içindir.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Fırça, köşe ve kesim için kullanılır. Tavan-duvar birleşimi, kapı kenarı ve priz çevresi fırçayla boyanır. Fırça, boyaya tam batırılıp fazlası sıyrılır; damlayan fırça iz bırakır.',
          'Rulo, geniş yüzeyler içindir. Rulo, boyaya doyurulup tavada fazlası alınır. Boya, “W” hareketiyle yayılır, sonra dikey düzeltilir. Tek yönde sürülen rulo, iz bırakır.',
          'Boya katları arasında kuruma süresi beklenir. Genellikle 4–6 saat. Erken atılan ikinci kat, boyayı kabartır veya önceki katı kaldırır. Nemli havada süre uzar.',
          'Püskürtme, büyük ve düz yüzeylerde homojen sonuç verir. Ancak maskeleme çok daha titiz olmalıdır; püskürtme sisi her yere gider. Püskürtmede inceltme oranı ve basınç, boya tipine göre ayarlanır.',
          'Boya kalitesi, kapatıcılık ve dayanıklılıkla ölçülür. Ucuz boya, iki katta kapatmaz; üçüncü kat gerekir. Toplam maliyet, kaliteli boyayla benzer olur ama işçilik artar. Mat boya lekeyi gizler, saten boya silinebilir.',
        ],
      },
      {
        type: 'table',
        title: 'Araç seçimi',
        columns: [
          { key: 'arac', label: 'Araç' },
          { key: 'yer', label: 'Kullanım' },
          { key: 'ipucu', label: 'İpucu' },
        ],
        rows: [
          { arac: 'Fırça', yer: 'Köşe, kesim', ipucu: 'Fazlasını sıyır' },
          { arac: 'Rulo', yer: 'Geniş yüzey', ipucu: 'W hareketi' },
          { arac: 'Püskürtme', yer: 'Düz yüzey', ipucu: 'Titiz maskeleme' },
        ],
        note: 'Aynı yüzeyde farklı araç kullanılacaksa, geçiş noktası ıslak boyada birleştirilir.',
      },
      {
        type: 'callout',
        tone: 'info',
        title: 'Boya hesabı',
        body:
          '1 litre boya, tek katta yaklaşık 10–12 m² alan kaplar. İki kat için bu değer yarıya iner. Oda alanını hesaplarken duvar yüksekliğini ve kapı-pencere boşluklarını çıkar. Eksik boya, aynı renk tonunu tutturmakta sorun yaratır.',
      },
    ],
  },

  {
    id: 'alcipan-sistem',
    title: 'Alçıpan Sistemleri',
    kicker: 'Profil · Vida · Derz',
    intro:
      'Alçıpan, hızlı ve temiz bir bölme çözümüdür. Ancak iskelet ve derz doğru yapılmazsa, çatlak kaçınılmazdır.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Alçıpan iskeleti, metal profillerden oluşur. Dikey profiller (C), yatay profiller (U) ve askılar. Profil aralığı genellikle 40–60 cm’dir. Ağır yük asılacaksa, aralık daraltılır veya arka takviye konur.',
          'Alçıpan vidaları, panel kenarından en az 1 cm içeride ve 15–20 cm aralıkla atılır. Vida başı, panel yüzeyine hafifçe gömülür; fazla gömülen vida, kağıdı yırtar ve tutunmayı azaltır.',
          'Derz (ek yeri), önce derz bandı, sonra macun ile kapatılır. Band, macunun içine gömülür; üzerine 2–3 kat ince macun çekilir. Her kat arasında kuruma ve zımpara gerekir.',
          'Köşe profilleri, dış köşelerin düzgün ve dayanıklı olmasını sağlar. Köşe profili vidalanır, üzerine macun çekilir. Profilsiz dış köşe, çabuk kırılır.',
          'Ses ve ısı yalıtımı için, paneller arasına taş yünü veya cam yünü konur. Yalıtım, profillere sıkıştırılmadan yerleştirilir. Boşluk kalan yalıtım, performansı düşürür.',
        ],
      },
      {
        type: 'table',
        title: 'Alçıpan tipleri',
        columns: [
          { key: 'tip', label: 'Tip' },
          { key: 'ozellik', label: 'Özellik' },
          { key: 'yer', label: 'Kullanım' },
        ],
        rows: [
          { tip: 'Standart', ozellik: 'Normal', yer: 'Kuru iç mekân' },
          { tip: 'Yeşil', ozellik: 'Neme dayanıklı', yer: 'Banyo, mutfak' },
          { tip: 'Pembe/kırmızı', ozellik: 'Yangına dayanıklı', yer: 'Kaçış yolu' },
          { tip: 'Akustik', ozellik: 'Ses yalıtımı', yer: 'Sinema, ofis' },
        ],
        note: 'Banyoda standart alçıpan kullanılmaz; yeşil panel şarttır.',
      },
    ],
  },

  {
    id: 'marangozluk-temel',
    title: 'Marangozluk: Ölçü, Kesim, Birleştirme',
    kicker: 'Ahşap · MDF · Dübel',
    intro:
      'Marangozluk, ölçünün sanatıdır. Bir milimetrelik hata, kapının kapanmamasına yeter.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Ahşap türleri, kullanım yerine göre seçilir. Çam yumuşak ve ucuzdur; mobilya iskeletinde kullanılır. Meşe sert ve dayanıklıdır; zemin ve masada tercih edilir. MDF, homojen yapıdadır ve boya kabul eder; ancak suya dayanıksızdır.',
          'Ölçü ve işaretleme, işin temelidir. Gönye ve şerit metre ile çizgi çekilir; kalemin ince ucu kullanılır. Testere payı (kerf) hesaba katılır; testere bıçağı birkaç milimetre malzeme yer.',
          'Kesim, doğru destekle yapılır. Malzeme iki taraftan desteklenmezse, kesim sonunda düşer ve kenar kırılır. Testere, yavaş ve sabit hızda kullanılır; zorlamak, bıçağı eğer.',
          'Birleştirme yöntemleri çeşitlidir: vida, dübel, kavel, geçme. Vida hızlıdır ama görünür. Dübel ve kavel gizli ve sağlamdır; ancak deliklerin tam hizalanması gerekir. Geçme (dovetail), en sağlam ve estetik birleşimdir.',
          'Ahşap, nem ve sıcaklıkla çalışır (genleşir/daralır). Bu yüzden parçalar arasında küçük boşluk bırakılır. Sıkı geçme, nem değişimiyle çatlar. Mobilya arkasında ve altında havalandırma bırakılır.',
        ],
      },
      {
        type: 'table',
        title: 'Ahşap türleri',
        columns: [
          { key: 'tur', label: 'Tür' },
          { key: 'sertlik', label: 'Sertlik' },
          { key: 'kullanim', label: 'Kullanım' },
        ],
        rows: [
          { tur: 'Çam', sertlik: 'Yumuşak', kullanim: 'İskelet, kaba iş' },
          { tur: 'Kayın', sertlik: 'Orta-sert', kullanim: 'Mobilya, sandalye' },
          { tur: 'Meşe', sertlik: 'Sert', kullanim: 'Zemin, masa' },
          { tur: 'MDF', sertlik: 'Homojen', kullanim: 'Boyalı mobilya' },
          { tur: 'Kontrplak', sertlik: 'Katmanlı', kullanim: 'Taşıyıcı yüzey' },
        ],
        note: 'MDF suya dayanıksızdır; ıslak alanda kullanılmaz.',
      },
      {
        type: 'cards',
        title: 'Dört kural',
        columns: 2,
        items: [
          { icon: 'Ruler', title: 'Ölçü', body: 'Gönye + şerit metre. Testere payını hesapla.' },
          { icon: 'Scissors', title: 'Destek', body: 'İki taraftan destekle. Kenar kırılmasın.' },
          { icon: 'Layers', title: 'Birleşim', body: 'Vida hızlı, dübel gizli, geçme sağlam.' },
          { icon: 'Wind', title: 'Boşluk', body: 'Ahşap çalışır. Sıkı geçme çatlar.' },
        ],
      },
    ],
  },

  {
    id: 'kapı-pencere',
    title: 'Kapı ve Pencere Bakımı',
    kicker: 'Menteşe · Fitil · Ayarlama',
    intro:
      'Sıkışan kapı, akan pencere; küçük ayarlarla çözülür. Değiştirmek çoğu zaman gereksizdir.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Kapı sıkışması, genellikle menteşe vidalarının gevşemesinden kaynaklanır. Vidalar sıkılır; tutmuyorsa, delik kürdan veya ahşap tutkalıyla doldurulup yeniden vidalanır. Sıkışan kapı, menteşe ayarıyla düzeltilir.',
          'Menteşe ayarı, kapının üst-alt boşluğunu değiştirir. Üst menteşeyi hafifçe içeri almak, kapıyı yukarı kaldırır. Alt menteşeyi ayarlamak, kapıyı aşağı indirir. Her ayar, çeyrek tur gibi küçük adımlarla yapılır.',
          'Pencere fitili, hava ve su sızdırmazlığını sağlar. Yıpranmış fitil, ıslanma ve ısı kaybına yol açar. Fitil, kanaldan çekilip yenisiyle değiştirilir. Fitil tipi, pencere sistemine göre seçilir.',
          'Pencere kolu ve ispanyolet (kilit mekanizması), zamanla sertleşir. Mekanizmaya yağ uygulanır; ancak aşırı yağ, toz toplar. Kolu zorlamak, ispanyoleti kırar.',
          'Pencere çerçevesi ile duvar arasındaki boşluk, silikon veya poliüretan köpükle kapatılır. Dış cephede UV dayanıklı silikon kullanılır. Yanlış silikon, zamanla çatlar ve su alır.',
        ],
      },
      {
        type: 'table',
        title: 'Kapı/pencere sorunları',
        columns: [
          { key: 'sorun', label: 'Sorun' },
          { key: 'neden', label: 'Neden' },
          { key: 'cozum', label: 'Çözüm' },
        ],
        rows: [
          { sorun: 'Kapı sıkışıyor', neden: 'Menteşe/vida', cozum: 'Ayarla, vidayı sık' },
          { sorun: 'Kapı sürtüyor', neden: 'Alt boşluk', cozum: 'Menteşe yüksekliği' },
          { sorun: 'Pencere su alıyor', neden: 'Fitil', cozum: 'Fitili yenile' },
          { sorun: 'Kol zor dönüyor', neden: 'İspanyolet', cozum: 'Yağla, zorlama' },
        ],
      },
    ],
  },

  {
    id: 'zemin-kaplama',
    title: 'Zemin Kaplama: Laminat ve Seramik',
    kicker: 'Şap · Altlık · Derz',
    intro:
      'Zemin, evin en çok yıpranan yüzeyidir. Alt zemin hazırlığı, kaplamanın ömrünü belirler.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Laminat parke, yüzer sistemle döşenir; zemine yapıştırılmaz. Altına altlık (foam veya mantar) serilir; bu, ses ve nem yalıtımı sağlar. Altlık kalınlığı 2–3 mm’dir; çok kalın altlık, kilitleri zorlar.',
          'Laminat, duvardan 8–10 mm boşluk bırakılarak döşenir. Bu boşluk, genleşme payıdır. Boşluk bırakılmazsa, zemin nemle genleşip kabarır. Boşluk, süpürgelik ile kapatılır.',
          'Seramik, yapıştırıcı (tutkal) ile zemine sabitlenir. Tutkal, taraklı mala ile eşit kalınlıkta yayılır. Seramik, hafifçe bastırılıp döndürülerek yerleştirilir; hava boşluğu kalmamalıdır.',
          'Derz (füg), seramikler arasındaki boşluğa doldurulur. Derz malzemesi, su geçirmez ve esnektir. Derz genişliği 2–5 mm arasıdır. Islak alanda (banyo) derz, su itici katkılı olmalıdır.',
          'Zemin kaplamadan önce nem ölçümü yapılır. Nemli zemine yapılan kaplama, kısa sürede ayrılır veya kabarır. Şap, yeterince kurumadan (genellikle 28 gün) kaplama yapılmaz.',
        ],
      },
      {
        type: 'table',
        title: 'Kaplama karşılaştırma',
        columns: [
          { key: 'kaplama', label: 'Kaplama' },
          { key: 'avantaj', label: 'Avantaj' },
          { key: 'dezavantaj', label: 'Dezavantaj' },
        ],
        rows: [
          { kaplama: 'Laminat', avantaj: 'Hızlı, ekonomik', dezavantaj: 'Suya hassas' },
          { kaplama: 'Seramik', avantaj: 'Dayanıklı, su geçirmez', dezavantaj: 'Soğuk, sert' },
          { kaplama: 'Vinil', avantaj: 'Su geçirmez, yumuşak', dezavantaj: 'Çizilir' },
          { kaplama: 'Masif parke', avantaj: 'Doğal, uzun ömür', dezavantaj: 'Pahalı, bakım' },
        ],
        note: 'Islak alanda laminat kullanılmaz; seramik veya vinil tercih edilir.',
      },
    ],
  },

  {
    id: 'izolasyon',
    title: 'Isı ve Ses Yalıtımı',
    kicker: 'Yün · Köpük · Şap',
    intro:
      'Yalıtım, konforun görünmez yatırımıdır. Doğru yalıtım, faturayı düşürür ve yaşam kalitesini artırır.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Isı yalıtımı, ısı kaybını azaltır. Dış duvar, çatı ve zemin; en çok ısı kaybedilen yerlerdir. Taş yünü, cam yünü, XPS ve EPS en yaygın malzemelerdir. Her birinin ısı iletkenlik katsayısı (lambda) farklıdır.',
          'Malzeme kalınlığı, yalıtım performansını belirler. Kalın malzeme daha iyi yalıtır; ancak maliyet ve hacim artar. Doğru kalınlık, iklim ve bina tipine göre hesaplanır. Yoğuşma riski de hesaba katılır.',
          'Ses yalıtımı, iki tür gürültüyle ilgilenir: hava kaynaklı (konuşma, müzik) ve darbe kaynaklı (ayak sesi, düşen cisim). Hava kaynaklı için kütle ve boşluk; darbe kaynaklı için esnek katman (şap altı) gerekir.',
          'Yalıtımda en kritik nokta, ısı köprüleridir. Kolon, kiriş ve pencere kenarı gibi noktalar, yalıtımı deler. Bu noktalar özel detaylarla çözülür. Isı köprüsü, yalıtımın etkisini büyük ölçüde azaltır.',
          'Buhar kesici (vapor bariyer), nemin yalıtıma girmesini engeller. Yanlış yerleştirilen buhar kesici, yoğuşmayı içeride hapseder ve küfe yol açar. Buhar kesici, sıcak tarafta olmalıdır.',
        ],
      },
      {
        type: 'cards',
        title: 'Dört ilke',
        columns: 2,
        items: [
          { icon: 'Thermometer', title: 'Kalınlık', body: 'İklim ve binaya göre hesapla. Yoğuşmayı unutma.' },
          { icon: 'Waves', title: 'Ses türü', body: 'Hava = kütle, darbe = esnek katman.' },
          { icon: 'AlertTriangle', title: 'Isı köprüsü', body: 'Kolon, kiriş, pencere kenarı. Özel detay.' },
          { icon: 'Droplets', title: 'Buhar kesici', body: 'Sıcak tarafta. Yanlış yer küf yapar.' },
        ],
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'Yoğuşma',
        body:
          'Yalıtımın soğuk yüzeyinde yoğuşma olursa, malzeme ıslanır ve performansı düşer. Zamanla küf ve çürüme başlar. Buhar kesici ve havalandırma, yoğuşmayı önlemenin iki aracıdır. Yalıtım kadar, nem yönetimi de önemlidir.',
      },
    ],
  },

  {
    id: 'tamir-butce',
    title: 'Tamir Bütçesi ve Planlama',
    kicker: 'Öncelik · Maliyet · Zaman',
    intro:
      'Her tamir acil değildir. Doğru önceliklendirme, hem bütçeyi hem güvenliği korur.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Tamirleri üç gruba ayır: güvenlik (elektrik kaçağı, gaz, su baskını), konfor (boya, mobilya) ve estetik (dekorasyon). Güvenlik her zaman önce gelir. Ertelenen güvenlik sorunu, katlanarak büyür.',
          'Küçük onarımlar, büyük onarımları önler. Damlayan musluk, conta değişimiyle çözülür; ertelenirse batarya ve zemin zarar görür. Kireçlenen rezistans, temizlenirse çalışır; ertelenirse tank delinebilir.',
          'Maliyet hesabı, malzeme + işçilik + zaman olarak yapılır. Kendin yapacağın işte işçilik düşer ama zaman ve risk artar. Ustaya vereceğin para, yanlış işin onarım maliyetinden genellikle düşüktür.',
          'Acil durum fonu, tamir bütçesinin görünmez parçasıdır. Beklenmeyen bir arıza (kombi, çatı, tesisat) için ayrılan fon, panik borçlanmayı önler. Bu fon, yatırımdan önce kurulmalıdır.',
          'Mevsim planlaması, maliyeti düşürür. Dış cephe boyası yazın, ısıtma bakımı sonbaharda yapılır. Yoğun sezonda usta bulmak zor ve pahalıdır; sezon dışı çalışmak avantaj sağlar.',
        ],
      },
      {
        type: 'table',
        title: 'Öncelik sırası',
        columns: [
          { key: 'grup', label: 'Grup' },
          { key: 'ornek', label: 'Örnek' },
          { key: 'aciliyet', label: 'Aciliyet' },
        ],
        rows: [
          { grup: 'Güvenlik', ornek: 'Elektrik kaçağı, gaz', aciliyet: 'Hemen' },
          { grup: 'Su hasarı', ornek: 'Kaçak, tıkanıklık', aciliyet: '24 saat' },
          { grup: 'Konfor', ornek: 'Boya, mobilya', aciliyet: 'Planlı' },
          { grup: 'Estetik', ornek: 'Dekorasyon', aciliyet: 'Esnek' },
        ],
        note: 'Güvenlik sorunu ertelenmez. Küçük onarım, büyük hasarı önler.',
      },
    ],
  },
]
