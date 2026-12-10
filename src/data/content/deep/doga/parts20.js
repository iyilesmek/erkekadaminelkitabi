export const dogaParts20 = [
  {
    id: 'su-kaynagi-bulma',
    title: 'Su Kaynağı Bulma: Arazinin İpuçları',
    kicker: 'Arazi · İpucu · Doğrulama',
    intro:
      'Susuzluk, ilk gün değil ikinci gün öldürür. Ama suyu bulmak, rastgele yürümek değil, araziyi okumaktır.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Su, hayatta kalmanın en kritik maddesidir. İnsan, gıda olmadan haftalar dayanabilir; ama su olmadan günler içinde çöker. Bu yüzden su bulma, hayatta kalma hiyerarşisinin en üstünde yer alır. Ancak su bulmak, şans değil, bir okuma becerisidir. Arazi, doğru okunduğunda suyun yerini fısıldar.',
          'İlk ipucu, bitki örtüsüdür. Yeşil ve gür bitkiler, suyun yakın olduğunu gösterir. Özellikle kurak bir bölgede aniden yoğunlaşan yeşillik, yeraltı suyunun yüzeye yaklaştığı anlamına gelir. Söğüt, kavak ve saz gibi bitkiler, nemli toprağın göstergesidir. Bu yüzden bitki örtüsü, suyun haritasıdır.',
          'İkinci ipucu, topografyadır. Su, yerçekimiyle alçalır ve çukurlarda birikir. Vadi tabanları, kanyon dipleri ve eğim değişimleri, suyun toplandığı yerlerdir. Bu yüzden yüksek noktadan bakmak, suyun yolunu görmeyi kolaylaştırır. Ancak vadi tabanı, ani sel riski de taşır. Bu yüzden konum, dikkatle seçilmelidir.',
          'Üçüncü ipucu, hayvan izleridir. Hayvanlar, suya düzenli olarak gider. İzler, su kaynağına doğru birleşir. Kuşlar, özellikle sabah ve akşam suya uçar. Arılar ve sinekler, suya yakın dolaşır. Bu yüzden hayvan hareketi, suyun pusulasıdır. Ancak izleri takip ederken yönünüzü kaybetmemek için işaret koymak gerekir.',
          'Dördüncü ipucu, kaya oluşumlarıdır. Kireç taşı ve kum taşı, suyu tutabilir. Kaya çatlakları, yağmur suyunu biriktirebilir. Özellikle geniş yaprak yüzeyli kayaların altındaki oyuklar, yağmur suyunu toplar. Bu yüzden kaya yüzeyleri, küçük ama hayat kurtaran kaynaklar olabilir.',
          'Beşinci ipucu, sabah çiyidir. Çiy, özellikle kurak bölgelerde önemli bir su kaynağıdır. Plastik örtü veya bez, çiyi toplayabilir. Bu yöntem, emek ister ama işe yarar. Bu yüzden çiy, küçük ölçekli bir çözümdür.',
          'Altıncı ipucu, insan izleridir. Patika, çit ve eski yapılar, insan yerleşimini gösterir. Yerleşim, genellikle suya yakındır. Bu yüzden insan izleri, suya giden bir yol olabilir. Ancak yerleşim, aynı zamanda risk de taşıyabilir.',
          'Yedinci ipucu, sesdir. Su sesi, özellikle dar vadilerde uzaktan duyulabilir. Ancak ses, yön konusunda yanıltıcı olabilir. Bu yüzden sesi takip ederken durup dinlemek, yönü netleştirir.',
          'Sekizinci ipucu, buharlaşmadır. Sıcak havada su buharı, bazen uzaktan görülebilir. Ancak bu, nadir ve güvenilmez bir yöntemdir. Bu yüzden buhar, tek başına bir gösterge değildir.',
          'Dokuzuncu ipucu, mevsimdir. Yağmur mevsiminde su bol, kurak mevsimde azdır. Bu yüzden su planı, mevsime göre yapılmalıdır. Mevsim, beklentiyi belirler.',
          'Onuncu ipucu, doğrulamadır. Bulunan su, içilmeden önce doğrulanmalıdır. Berrak su, temiz demek değildir. Bu yüzden su, her zaman arıtılmalıdır. Arıtma, hayat kurtarır.',
          'Sonuçta su kaynağı bulma, arazi, ipucu ve doğrulamanın birleşimidir. Su, araziyi okuyana görünür. Bitkiyi, topografyayı ve hayvan izini oku. Ancak bulduğun suyu arıtmadan içme. İyi su bulma, iyi bir gözlemin ürünüdür.',
        ],
      },
      {
        type: 'table',
        title: 'Su ipuçları',
        columns: [
          { key: 'ipucu', label: 'İpucu' },
          { key: 'anlam', label: 'Anlam' },
          { key: 'guvenilirlik', label: 'Güvenilirlik' },
        ],
        rows: [
          { ipucu: 'Bitki örtüsü', anlam: 'Yakın su', guvenilirlik: 'Yüksek' },
          { ipucu: 'Vadi tabanı', anlam: 'Birikim', guvenilirlik: 'Yüksek' },
          { ipucu: 'Hayvan izi', anlam: 'Kaynağa yol', guvenilirlik: 'Orta' },
          { ipucu: 'Kaya çatlağı', anlam: 'Yağmur suyu', guvenilirlik: 'Orta' },
          { ipucu: 'Çiy', anlam: 'Küçük kaynak', guvenilirlik: 'Düşük' },
        ],
        note: 'Su araziyi okuyana görünür; bulunan su her zaman arıtılmalıdır.',
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'Berrak su',
        body: 'Berrak su temiz değildir. Görünmez mikroorganizmalar ve kimyasallar taşıyabilir. Su kaynağı ne kadar temiz görünürse görünsün, içmeden önce arıtılmalıdır.',
      },
    ],
  },

  {
    id: 'su-aritma-yontemleri',
    title: 'Su Arıtma: Kaynatma, Filtre, Dezenfeksiyon',
    kicker: 'Kaynatma · Filtre · Kimya',
    intro:
      'Suyu bulmak yarısıdır; içilebilir hâle getirmek diğer yarısı. Ve yanlış arıtma, hiç arıtmamaktan kötü olabilir.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Su arıtma, sudaki patojenleri, kimyasalları ve partikülleri uzaklaştırmaktır. Ancak her yöntem, her kirleticiyi gidermez. Bu yüzden arıtma, çok katmanlı düşünülmelidir. Tek bir yöntem, nadiren yeterlidir. Doğru kombinasyon, güvenli su sağlar.',
          'Birinci yöntem, kaynatmadır. Su, en az bir dakika kaynatıldığında, çoğu bakteri, virüs ve parazit ölür. Bu, en güvenilir ve en erişilebilir yöntemdir. Ancak kaynatma, kimyasalları ve ağır metalleri gidermez. Bu yüzden kaynatma, biyolojik arıtmadır. Kimyasal risk varsa, ek yöntem gerekir.',
          'İkinci yöntem, filtrasyondur. Filtre, partikülleri ve bazı mikroorganizmaları tutar. Ancak filtre gözenek boyutu, etkinliği belirler. Kaba filtre, bulanıklığı giderir; ince filtre, bakterileri tutar. Virüsler için ise çok daha ince filtre gerekir. Bu yüzden filtre, gözenek boyutuna göre seçilmelidir.',
          'Üçüncü yöntem, kimyasal dezenfeksiyondur. Klor ve iyot tableti, suyu dezenfekte eder. Ancak bu yöntem, bazı parazitlere karşı etkisizdir ve suya tat verir. Ayrıca doz, dikkatle ayarlanmalıdır. Bu yüzden kimya, bir yedek yöntemdir. İlk tercih değil, tamamlayıcıdır.',
          'Dördüncü yöntem, UV arıtmadır. UV ışığı, mikroorganizmaların DNA’sını bozar. Ancak UV, bulanık suda etkisizdir. Bu yüzden UV öncesi filtre gerekir. Bu, bir kombinasyon yöntemidir.',
          'Beşinci yöntem, güneşle dezenfeksiyondur (SODIS). Şeffaf PET şişe, güneşte altı saat bekletildiğinde, UV ve ısı suyu dezenfekte eder. Bu, düşük maliyetli bir yöntemdir. Ancak bulanık suda etkisizdir ve yavaştır. Bu yüzden acil durumda, sınırlı bir çözümdür.',
          'Altıncı yöntem, damıtmadır. Su buharlaştırılıp yoğuşturulur; bu, tuz ve ağır metalleri giderir. Ancak enerji ve ekipman gerektirir. Bu yüzden damıtma, özel durumlar için uygundur.',
          'Yedinci yöntem, çöktürmedir. Su, bir kapta bekletilir; ağır partiküller dibe çöker. Bu, bulanıklığı azaltır ama mikroorganizmaları gidermez. Bu yüzden çöktürme, bir ön adımdır.',
          'Sekizinci yöntem, aktif karbondur. Aktif karbon, kimyasalları ve tadı giderir. Ancak mikroorganizmaları gidermez. Bu yüzden karbon, bir tamamlayıcıdır.',
          'Dokuzuncu yöntem, kombinasyondur. En güvenli yaklaşım, çöktürme, filtre ve kaynatma birleşimidir. Her katman, bir riski azaltır. Bu yüzden kombinasyon, güvenliğin temelidir.',
          'Onuncu yöntem, testtir. Su, arıtıldıktan sonra bile şüpheliyse, test edilmelidir. Ancak sahada test, her zaman mümkün değildir. Bu yüzden şüphe varsa, kaynatma en güvenli seçenektir.',
          'Sonuçta su arıtma, kaynatma, filtre ve kimyanın birleşimidir. Tek yöntem yeterli değildir; katmanlı arıtma gerekir. Bulanıklığı gider, filtrele ve kaynat. İyi arıtma, iyi bir kombinasyonun ürünüdür.',
        ],
      },
      {
        type: 'table',
        title: 'Arıtma yöntemleri',
        columns: [
          { key: 'yontem', label: 'Yöntem' },
          { key: 'etki', label: 'Etki' },
          { key: 'sinir', label: 'Sınır' },
        ],
        rows: [
          { yontem: 'Kaynatma', etki: 'Biyolojik', sinir: 'Kimyasal' },
          { yontem: 'Filtre', etki: 'Partikül, bakteri', sinir: 'Virüs' },
          { yontem: 'Klor/iyot', etki: 'Dezenfeksiyon', sinir: 'Parazit, tat' },
          { yontem: 'UV', etki: 'Mikroorganizma', sinir: 'Bulanıklık' },
          { yontem: 'Damıtma', etki: 'Tuz, metal', sinir: 'Enerji' },
        ],
        note: 'Tek yöntem yeterli değildir; çöktürme, filtre ve kaynatma birleşimi en güvenlisidir.',
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'Bir dakika kaynat',
        body: 'Su, deniz seviyesinde en az bir dakika kaynatılmalıdır; yüksek rakımda süre artırılmalıdır. Kaynatma, en güvenilir ve en erişilebilir biyolojik arıtma yöntemidir.',
      },
    ],
  },

  {
    id: 'ates-yakma-ileri',
    title: 'Ateş Yakma: Dört Unsur, Üç Yöntem',
    kicker: 'Yakıt · Oksijen · Isı',
    intro:
      'Ateş, hayatta kalmanın ikinci büyük aracıdır. Isıtır, pişirir, arıtır ve moral verir. Ama ateş, sabır ister.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Ateş, üç unsurun birleşimidir: yakıt, oksijen ve ısı. Bu üçü bir araya geldiğinde, yanma başlar. Ancak ateş yakmak, sadece kibrit çakmak değildir. Nem, rüzgâr ve yakıt kalitesi, süreci belirler. Bu yüzden ateş, bir hazırlık işidir. Hazırlıklı olan, tek seferde yakar.',
          'İlk adım, kav (tinder) hazırlamaktır. Kav, kolay tutuşan malzemedir: kuru ot, huş kabuğu, kav şeridi, pamuk ve kuru yaprak. Kav, ince ve kuru olmalıdır. Nemli kav, tutuşmaz. Bu yüzden kav, önceden hazırlanmalı ve kuru tutulmalıdır.',
          'İkinci adım, çıra (kindling) hazırlamaktır. Çıra, kavdan daha kalın ama ince dallardır. Çıra, kavın ateşini büyütür. Sıralama önemlidir: önce kav, sonra ince çıra, sonra kalın odun. Bu yüzden ateş, kademeli büyütülür.',
          'Üçüncü adım, yakıt (fuel) hazırlamaktır. Kalın odunlar, ateşin sürekliliğini sağlar. Ancak ıslak odun, duman ve az ısı verir. Bu yüzden yakıt, kuru ve ölü olmalıdır. Yerdeki kuru dallar, ağaçtan koparılandan daha kuru olabilir.',
          'Dördüncü adım, ateş düzenidir. Üç temel düzen vardır: çadır (teepee), kütük kulübe (log cabin) ve hendek (trench). Çadır, hızlı tutuşur; kütük kulübe, uzun yanar; hendek, rüzgârlı havada korunur. Bu yüzden düzen, koşula göre seçilmelidir.',
          'Beşinci adım, tutuşturmadır. Kibrit, çakmak, çakmak taşı veya sürtme yöntemi kullanılabilir. Ancak en güvenilir yöntem, birden fazla yedek taşımaktır. Bu yüzden tutuşturucu, yedekli olmalıdır. Tek yöntem, risk demektir.',
          'Altıncı adım, hava akışıdır. Ateş, oksijene ihtiyaç duyar. Ancak aşırı rüzgâr, ateşi söndürür. Bu yüzden ateş, rüzgârdan korunmalı ama hava almalıdır. Bu, bir denge meselesidir.',
          'Yedinci adım, söndürmedir. Ateş, tamamen söndürülmelidir. Su, toprak veya kum kullanılabilir. Sıcak kül, yangın riski taşır. Bu yüzden söndürme, ateşin parçasıdır.',
          'Sekizinci adım, güvenliktir. Ateş, çadırdan uzakta ve yanıcı maddelerden arındırılmış bir alanda yakılmalıdır. Rüzgâr yönü, dikkate alınmalıdır. Bu yüzden güvenlik, ateşin temelidir.',
          'Dokuzuncu adım, ıslak havadır. Yağmurda ateş yakmak zordur; ama imkânsız değildir. Kuru odun, ağaç kabuğu altında veya ölü dalların içinde bulunabilir. Bu yüzden ıslak havada, yakıt arayışı daha dikkatli olmalıdır.',
          'Onuncu adım, sabırdır. Ateş, aceleyle yakılmaz. Kavın tutuşması, çıranın büyümesi ve odunun yanması zaman alır. Bu yüzden sabır, ateşin temelidir.',
          'Sonuçta ateş yakma, yakıt, oksijen ve ısının birleşimidir. Üç unsuru dengele, katmanlı hazırla ve sabırlı ol. İyi ateş, iyi bir hazırlığın ürünüdür.',
        ],
      },
      {
        type: 'table',
        title: 'Ateş katmanları',
        columns: [
          { key: 'katman', label: 'Katman' },
          { key: 'malzeme', label: 'Malzeme' },
          { key: 'islev', label: 'İşlev' },
        ],
        rows: [
          { katman: 'Kav', malzeme: 'Kuru ot, kabuk', islev: 'Tutuşma' },
          { katman: 'Çıra', malzeme: 'İnce dal', islev: 'Büyüme' },
          { katman: 'Yakıt', malzeme: 'Kalın odun', islev: 'Süreklilik' },
          { katman: 'Düzen', malzeme: 'Çadır, kütük', islev: 'Hava akışı' },
          { katman: 'Söndürme', malzeme: 'Su, toprak', islev: 'Güvenlik' },
        ],
        note: 'Ateş yakıt, oksijen ve ısının dengesidir; katmanlı hazırlık ve sabır belirleyicidir.',
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'Sıcak kül',
        body: 'Söndürülmüş gibi görünen ateş, saatlerce sıcak kalabilir. Ayrılmadan önce külü su veya toprakla tamamen soğutun; sıcak kül orman yangını başlatabilir.',
      },
    ],
  },

  {
    id: 'barinak-secimi',
    title: 'Barınak Seçimi: İlk Gece Hayatta Kalmak',
    kicker: 'Konum · Yalıtım · Rüzgâr',
    intro:
      'Barınak, dört duvar değil, bir mikro iklimdir. Ve doğru konum, yanlış barınaktan daha önemlidir.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Barınak, vücut ısısını koruyan geçici bir yapıdır. Ancak barınak, sadece bir çatı değildir. Rüzgâr, nem, zemin ve yalıtım; hepsi barınağın parçasıdır. Bu yüzden barınak, bir sistem olarak düşünülmelidir. İyi barınak, hayatta kalma süresini uzatır.',
          'İlk kriter, konumdur. Barınak, sel yatağından, kuru dal yığınından ve ölü ağaçtan uzakta olmalıdır. Ayrıca kar veya kaya düşmesi riski taşıyan yamaçlardan kaçınılmalıdır. Bu yüzden konum, güvenliğin temelidir.',
          'İkinci kriter, rüzgârdır. Rüzgâr, ısı kaybını hızlandırır. Bu yüzden barınak, rüzgârı kesen bir doğal engelin arkasına kurulmalıdır. Kaya, tepe veya ağaç grubu, bu engel olabilir. Bu yüzden rüzgâr yönü, önceden gözlemlenmelidir.',
          'Üçüncü kriter, zemin yalıtımıdır. Vücut ısısının büyük kısmı, soğuk zemine kaybedilir. Bu yüzden barınakta kalın bir yalıtım katmanı gerekir: kuru yaprak, çam iğnesi, dal veya kuru ot. Bu yüzden zemin, barınağın en kritik parçasıdır.',
          'Dördüncü kriter, boyuttur. Barınak, vücudu saran ama çok büyük olmayan bir boyutta olmalıdır. Büyük barınak, ısıyı tutmaz. Bu yüzden barınak, sıkı ve küçük olmalıdır. Küçüklük, sıcaklık demektir.',
          'Beşinci kriter, malzemedir. Doğal malzeme, barınağın temelidir. Dal, yaprak, kar ve taş; hepsi kullanılabilir. Ancak malzeme kuru olmalıdır. Islak malzeme, ısı kaybına yol açar. Bu yüzden malzeme seçimi, dikkat ister.',
          'Altıncı kriter, türdür. Barınak türleri, koşula göre değişir: eğimli (lean-to), çukur (debris hut), kar mağarası ve A-çadır. Her tür, farklı bir iklime uygundur. Bu yüzden tür, koşulla eşleşmelidir.',
          'Yedinci kriter, sudur. Barınak, su kaynağına yakın ama sel riskinden uzak olmalıdır. Bu yüzden su ile mesafe, dengeli olmalıdır. Aşırı yakınlık, risk; aşırı uzaklık, yorgunluk demektir.',
          'Sekizinci kriter, işarettir. Barınak, kurtarma ekipleri tarafından görülebilecek bir yerde olmalıdır. Açık alan, görünürlüğü artırır. Bu yüzden görünürlük, kurtarma şansını artırır.',
          'Dokuzuncu kriter, havalandırmadır. Kapalı barınak, karbonmonoksit riski taşır. Ateş, barınak içinde yakılacaksa, havalandırma şarttır. Bu yüzden havalandırma, hayati önemdedir.',
          'Onuncu kriter, sabırdır. Barınak, aceleyle yapılmaz. Sağlam bir barınak, saatler alabilir. Bu yüzden sabır, barınağın temelidir.',
          'Sonuçta barınak seçimi, konum, yalıtım ve rüzgârın birleşimidir. Dört duvar değil, bir mikro iklimdir. Konumu seç, zemini yalıt ve küçük tut. İyi barınak, iyi bir konumun ürünüdür.',
        ],
      },
      {
        type: 'table',
        title: 'Barınak kriterleri',
        columns: [
          { key: 'kriter', label: 'Kriter' },
          { key: 'onem', label: 'Önem' },
          { key: 'risk', label: 'Risk' },
        ],
        rows: [
          { kriter: 'Konum', onem: 'Güvenlik', risk: 'Sel, düşme' },
          { kriter: 'Rüzgâr', onem: 'Isı kaybı', risk: 'Üşüme' },
          { kriter: 'Zemin yalıtım', onem: 'Isı koruma', risk: 'Hipotermi' },
          { kriter: 'Boyut', onem: 'Sıcaklık', risk: 'Isı kaybı' },
          { kriter: 'Havalandırma', onem: 'Güvenlik', risk: 'Karbonmonoksit' },
        ],
        note: 'Barınak dört duvar değil mikro iklimdir; konum ve zemin yalıtımı en kritik unsurdur.',
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'Kapalı barınakta ateş',
        body: 'Kapalı barınakta ateş yakmak karbonmonoksit birikmesine yol açar. Ateş, mutlaka havalandırmalı bir alanda veya barınak dışında yakılmalıdır.',
      },
    ],
  },

  {
    id: 'hipotermi-onleme',
    title: 'Hipotermi: Sessiz Düşman',
    kicker: 'Belirti · Önlem · Isıtma',
    intro:
      'Hipotermi, soğuktan değil, ısı kaybından olur. Ve ilk belirtisi, kişinin kendi durumunu fark edememesi olabilir.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Hipotermi, vücut çekirdek sıcaklığının otuz beş derecenin altına düşmesidir. Bu, ani bir olay değil, kademeli bir süreçtir. Islaklık, rüzgâr ve yorgunluk, süreci hızlandırır. Bu yüzden hipotermi, bir kombinasyon hastalığıdır. Ve sessiz gelir.',
          'İlk belirti, titreme ve üşümedir. Ancak ilerleyen evrede titreme durur; bu, kötüleşmenin işaretidir. Bu yüzden titremenin durması, iyileşme değil, tehlike işaretidir. Bu ayrım, hayat kurtarır.',
          'İkinci belirti, konuşma ve hareket bozukluğudur. Kişi, sözcükleri karıştırır, yavaşlar ve sakarlar. Bu yüzden bu belirtiler, ciddiye alınmalıdır. Sakarlık, basit bir yorgunluk değildir.',
          'Üçüncü belirti, bilinç değişikliğidir. Kişi, uyku hâline girer, mantıksız davranır ve soğuğu hissetmez. Bu, en tehlikeli evredir. Bu yüzden uyku isteği, tehlikeli bir işarettir.',
          'Önlem, katmanlı giyinmektir. Islak giysi, ısı kaybını hızlandırır. Bu yüzden kuru katman, en önemli korumadır. Yün ve sentetik, pamuktan daha iyidir. Pamuk, ıslandığında ısı tutmaz.',
          'Önlem, rüzgârdan korunmaktır. Rüzgâr, ısı kaybını katlar. Bu yüzden barınak, rüzgâr kesici olmalıdır. Bu, basit ama etkili bir önlemdir.',
          'Önlem, yalıtımdır. Zemin yalıtımı, soğuk zeminle teması keser. Bu yüzden barınakta kalın yalıtım şarttır. Bu, hipoterminin en yaygın nedenini önler.',
          'Isıtma, yavaş olmalıdır. Hızlı ısıtma, ani damar genişlemesi ve şok riski taşır. Bu yüzden ısıtma, kademeli yapılmalıdır. Sıcak içecek, battaniye ve vücut teması; hepsi yavaş ısıtma araçlarıdır.',
          'Isıtma, çekirdekten başlamalıdır. Göğüs, boyun ve baş, öncelikli bölgelerdir. Uzuvlar, sonra ısıtılır. Bu yüzden ısıtma sırası, önemlidir.',
          'Alkol, hipotermide yanlış bir çözümdür. Alkol, damarları genişletir ve ısı kaybını artırır. Bu yüzden alkol, soğukta tehlikelidir. Bu yaygın bir yanlış inanıştır.',
          'Sonuçta hipotermi, belirti, önlem ve ısıtmanın birleşimidir. Soğuktan değil, ısı kaybından olur. Katmanlı giyin, rüzgârdan korun ve yavaş ısıt. İyi koruma, iyi bir hazırlığın ürünüdür.',
        ],
      },
      {
        type: 'table',
        title: 'Hipotermi evreleri',
        columns: [
          { key: 'evre', label: 'Evre' },
          { key: 'belirti', label: 'Belirti' },
          { key: 'davranis', label: 'Davranış' },
        ],
        rows: [
          { evre: 'Hafif', belirti: 'Titreme', davranis: 'Isıt, kuru giysi' },
          { evre: 'Orta', belirti: 'Titreme durur', davranis: 'Barınak, battaniye' },
          { evre: 'Ağır', belirti: 'Bilinç bulanıklığı', davranis: 'Acil yardım' },
          { evre: 'Kritik', belirti: 'Uyku hâli', davranis: 'Yavaş ısıtma' },
          { evre: 'Önlem', belirti: 'Yok', davranis: 'Katman, rüzgâr' },
        ],
        note: 'Titremenin durması iyileşme değil tehlike işaretidir; ısıtma yavaş ve çekirdekten olmalıdır.',
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'Alkol',
        body: 'Alkol, damarları genişleterek ısı kaybını artırır. Soğukta alkol içmek hipotermi riskini yükseltir; bu, yaygın ve tehlikeli bir yanlış inanıştır.',
      },
    ],
  },

  {
    id: 'yon-bulma-teknikleri',
    title: 'Yön Bulma: Pusula Olmadan',
    kicker: 'Güneş · Yıldız · Arazi',
    intro:
      'Kaybolmak, yönünü bilmemek değil, yönünü sanmaktır. Ve doğa, doğru sorulduğunda cevap verir.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Yön bulma, bulunduğun yeri ve gitmek istediğin yönü bilmektir. Bu, bir pusula işi gibi görünür; ama pusula olmadan da mümkündür. Güneş, yıldızlar, rüzgâr ve arazi, doğal pusulalardır. Bu yüzden yön bulma, bir gözlem becerisidir. Gözlem, yönün temelidir.',
          'İlk yöntem, güneştir. Güneş, doğudan doğar, batıdan batar. Öğle vakti, kuzey yarım kürede güneyi gösterir. Ancak güneşin konumu, mevsime göre değişir. Bu yüzden güneş, bir yaklaşım sağlar. Kesinlik için, gölge yöntemi kullanılmalıdır.',
          'İkinci yöntem, gölgedir. Bir çubuğun gölgesi, gün içinde hareket eder. Sabah gölge batıya, öğleden sonra doğuya düşer. Gölgenin en kısa olduğu an, öğle vaktidir. Bu yöntem, kuzey-güney eksenini verir. Bu yüzden gölge, bir pusuladır.',
          'Üçüncü yöntem, yıldızlardır. Kuzey yarım kürede, Kutup Yıldızı kuzeyi gösterir. Kutup Yıldızı, Büyük Ayı takımyıldızının yardımıyla bulunur. Güney yarım kürede, Güney Haçı kullanılır. Bu yüzden yıldızlar, gece pusulasıdır.',
          'Dördüncü yöntem, arazidir. Ağaçların yosunlu tarafı, genellikle kuzeye bakar. Ancak bu, her zaman güvenilir değildir; nem ve gölge etkisi karışır. Bu yüzden arazi ipuçları, tek başına değil, diğer yöntemlerle birlikte kullanılmalıdır.',
          'Beşinci yöntem, rüzgârdır. Hâkim rüzgâr yönü, bölgeye göre değişir. Ağaçların eğimi ve kar birikimi, rüzgâr yönünü gösterebilir. Bu yüzden rüzgâr, yerel bir ipucudur.',
          'Altıncı yöntem, sudur. Akarsular, genellikle alçak noktalara akar ve yerleşime götürür. Bu yüzden suyu takip etmek, medeniyete götürebilir. Ancak bu, her zaman kısa bir yol değildir.',
          'Yedinci yöntem, haritadır. Bir harita, yön bulmanın en güvenilir aracıdır. Ancak harita, pusula veya araziyle birlikte kullanılmalıdır. Bu yüzden harita, bir çerçeve sağlar.',
          'Sekizinci yöntem, GPS’tir. GPS, kesin konum verir; ancak pil ve sinyal gerektirir. Bu yüzden GPS, bir yedek araçtır. Tek başına güvenilmez.',
          'Dokuzuncu yöntem, işarettir. Yürürken işaret koymak, geri dönüş yolunu sağlar. Bu yüzden işaret, kaybolmayı önler. Küçük bir taş yığını bile işe yarar.',
          'Onuncu yöntem, sabırdır. Yön bulmak, aceleyle olmaz. Gözlem ve doğrulama zaman alır. Bu yüzden sabır, yönün temelidir.',
          'Sonuçta yön bulma, güneş, yıldız ve arazinin birleşimidir. Pusula olmadan da mümkündür. Gözlemle, doğrula ve işaret koy. İyi yön bulma, iyi bir gözlemin ürünüdür.',
        ],
      },
      {
        type: 'table',
        title: 'Yön yöntemleri',
        columns: [
          { key: 'yontem', label: 'Yöntem' },
          { key: 'kosul', label: 'Koşul' },
          { key: 'guvenilirlik', label: 'Güvenilirlik' },
        ],
        rows: [
          { yontem: 'Güneş', kosul: 'Gündüz', guvenilirlik: 'Orta' },
          { yontem: 'Gölge', kosul: 'Güneşli', guvenilirlik: 'Yüksek' },
          { yontem: 'Kutup Yıldızı', kosul: 'Gece, kuzey', guvenilirlik: 'Yüksek' },
          { yontem: 'Yosun', kosul: 'Nemli', guvenilirlik: 'Düşük' },
          { yontem: 'GPS', kosul: 'Pil, sinyal', guvenilirlik: 'Yüksek' },
        ],
        note: 'Pusula olmadan da yön bulunur; gölge ve Kutup Yıldızı en güvenilir doğal yöntemlerdir.',
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'Gölge çubuğu',
        body: 'Düz bir zemine çubuk dikin ve gölgesinin ucunu işaretleyin. On beş dakika sonra tekrar işaretleyin. İki nokta arasındaki çizgi, doğu-batı eksenini verir.',
      },
    ],
  },
]
