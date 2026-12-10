export const dogaParts32 = [
  {
    id: 'barinak-yalitimi',
    title: 'Barınak Yalıtımı: Havayı Hapsetmek',
    kicker: 'Katman · Hava · Zemin',
    intro:
      'Bir barınağı sıcak yapan duvarları değil, içindeki hareketsiz havadır. Ve o hava, yalıtımla tutulur.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Barınak yalıtımı, vücut ısısının dışarı kaçmasını yavaşlatmak için yapılan düzenlemelerdir. Çoğu insan barınağı sadece bir örtü sanır; oysa barınağın asıl işi, içindeki havayı hareketsiz tutmaktır. Hareketsiz hava, iyi bir yalıtkandır. Hareket eden hava ise ısıyı taşır ve kaçırır. Bu yüzden yalıtım, bir hava yönetimi meselesidir. Ve bu yönetim, barınağın konforunu belirler.',
          'İlk kural, zemindir. Isının büyük kısmı zeminden kaybedilir. Çünkü toprak, sürekli olarak vücuttan ısı çeker. Bu yüzden zemine kalın bir yalıtım katmanı serilmelidir: kuru yaprak, çam iğnesi, eğrelti otu veya kuru ot. Bu katman, en az bir karış kalınlıkta olmalıdır. Ve bu, barınağın temelidir.',
          'İkinci kural, katmandır. Yalıtım, tek bir kalın katmandan değil, birkaç ince katmandan oluşur. Katmanlar arasındaki hava boşlukları, ek yalıtım sağlar. Bu yüzden çok katmanlı bir yatak, tek katmanlı kalın bir yataktan daha sıcaktır. Ve bu, doğanın mantığıdır.',
          'Üçüncü kural, kuruluktur. Islak yalıtım, yalıtım değildir. Islanan yaprak veya giysi, ısıyı iletir ve vücudu soğutur. Bu yüzden yalıtım malzemesi kuru olmalıdır. Ve zemin, sudan korunmalıdır.',
          'Dördüncü kural, hacimdir. Barınağın iç hacmi ne kadar küçükse, o kadar kolay ısınır. Büyük bir barınak, vücut ısısını dağıtır ve soğuk kalır. Bu yüzden barınak, vücuda sığacak kadar küçük olmalıdır. Ve bu, verimlilik meselesidir.',
          'Beşinci kural, rüzgârdır. Rüzgâr, yalıtımın en büyük düşmanıdır. Çünkü hava akışı, ısıyı taşır. Bu yüzden barınak, rüzgârdan korunmalıdır. Rüzgâr siperi, bu korumanın temelidir. Ve bu, yalıtımın ön koşuludur.',
          'Altıncı kural, çatıdır. Isı yükselir. Bu yüzden çatı, kalın ve kapalı olmalıdır. Açık bir çatı, tüm sıcak havayı kaçırır. Ve bu, yalıtımın parçasıdır.',
          'Yedinci kural, giriştir. Barınağın girişi, küçük ve rüzgârdan uzak olmalıdır. Büyük bir giriş, ısı kaybını artırır. Bu yüzden giriş, bir bariyer veya kıvrımla korunmalıdır.',
          'Sekizinci kural, nefestir. Yalıtım, havalandırmayı engellememelidir. Kapalı bir barınak, nem biriktirir ve boğucu olur. Bu yüzden küçük bir havalandırma deliği, güvenlik için gereklidir. Ve bu, denge meselesidir.',
          'Dokuzuncu kural, giysidir. Barınak, giysinin yerini tutmaz; giysiyle birlikte çalışır. Bu yüzden ıslak giysi çıkarılmalı ve kuru giysi giyilmelidir. Ve bu, yalıtımın parçasıdır.',
          'Onuncu kural, harekettir. Barınakta hareketsiz kalmak, üşümeyi artırabilir. Ancak aşırı hareket, terlemeye ve ıslanmaya yol açar. Bu yüzden hareket, ölçülü olmalıdır.',
          'On birinci kural, zamandır. Yalıtım, hemen etki etmez. Barınağın ısınması zaman alır. Bu yüzden barınak, hava kararmadan önce hazırlanmalıdır. Ve bu, planlama meselesidir.',
          'Sonuçta barınak yalıtımı, katman, hava ve zeminin birleşimidir. Sıcaklık duvarlardan değil, hareketsiz havadan gelir. Zemini yalıt, katman kur ve rüzgârı kes. İyi yalıtım, iyi bir hava yönetiminin ürünüdür.',
        ],
      },
      {
        type: 'table',
        title: 'Yalıtım katmanları',
        columns: [
          { key: 'katman', label: 'Katman' },
          { key: 'malzeme', label: 'Malzeme' },
          { key: 'gorev', label: 'Görev' },
        ],
        rows: [
          { katman: 'Zemin', malzeme: 'Kuru yaprak, ot', gorev: 'Toprak soğuğu' },
          { katman: 'Alt', malzeme: 'Çam iğnesi', gorev: 'Nem bariyeri' },
          { katman: 'Yatak', malzeme: 'Katmanlı ot', gorev: 'Hava hapsi' },
          { katman: 'Çatı', malzeme: 'Dal, yaprak', gorev: 'Isı kaçağı' },
          { katman: 'Siper', malzeme: 'Dal, taş', gorev: 'Rüzgâr' },
        ],
        note: 'Barınağı sıcak yapan duvarlar değil hareketsiz havadır; zemin yalıtımı ve katman kritiktir.',
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'Bir karış kural',
        body: 'Zemin yalıtımı en az bir karış kalınlıkta olsun. İnce bir yatak, toprağın soğuğunu geçirir ve gece boyunca üşütür.',
      },
    ],
  },

  {
    id: 'yagmurda-kamp',
    title: 'Yağmurda Kamp: Islaklığı Yönetmek',
    kicker: 'Su · Kuruluk · Düzen',
    intro:
      'Yağmurda kampı zorlaştıran şey su değil, ıslanan eşyanın yarattığı kaostur. Ve kaos, düzenle önlenir.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Yağmurda kamp, sürekli nem ve su ile yaşamayı gerektirir. Ancak asıl sorun, yağmurun kendisi değil, eşyanın ıslanması ve ıslak eşyanın yarattığı düzensizliktir. Islak bir uyku tulumu, ısı yalıtımını kaybeder. Islak bir çakmak, işe yaramaz. Bu yüzden yağmurda kamp, bir kuruluk yönetimi meselesidir. Ve bu yönetim, planla başlar.',
          'İlk kural, çadır yeridir. Çadır, su birikmeyen ve akıntı almayan bir yere kurulmalıdır. Çukur veya dere yatağı, yağmurda su altında kalır. Bu yüzden zemin, hafif eğimli ve yüksek olmalıdır. Ve bu, ilk savunmadır.',
          'İkinci kural, çadır yönüdür. Çadırın girişi, rüzgâr ve yağmur yönüne bakmamalıdır. Aksi hâlde yağmur içeri girer. Bu yüzden giriş, rüzgârın tersine çevrilmelidir.',
          'Üçüncü kural, brandadır. Çadırın üzerine ek bir branda, ek koruma sağlar. Ancak branda, çadıra değmemelidir; temas eden branda, suyu çadıra aktarır. Bu yüzden branda, aralıklı bir çatı gibi kurulmalıdır.',
          'Dördüncü kural, eşya düzenidir. Islak ve kuru eşya, ayrı tutulmalıdır. Islak giysi, uyku tulumundan uzak olmalıdır. Bu yüzden çadır içinde bir "kirli bölge" ve bir "temiz bölge" oluşturulmalıdır. Ve bu, düzenin temelidir.',
          'Beşinci kural, su geçirmez torbalardır. Uyku tulumu, giysi ve elektronik eşya, su geçirmez torbalarda saklanmalıdır. Bu, ıslanmayı önler. Ve bu, basit ama etkili bir önlemdir.',
          'Altıncı kural, ateştir. Yağmurda ateş yakmak zor ama mümkündür. Kuru kav, ayrı bir torbada saklanmalıdır. Bu yüzden kav, ıslaklıktan korunmalıdır. Ve bu, hayati bir hazırlıktır.',
          'Yedinci kural, giysidir. Yağmurda pamuklu giysi, ıslanınca ağırlaşır ve ısı yalıtımını kaybeder. Sentetik veya yün, daha iyi bir seçimdir. Bu yüzden giysi, yağmura uygun olmalıdır.',
          'Sekizinci kural, havalandırmadır. Kapalı bir çadır, nem biriktirir ve içeride terleme yaratır. Bu yüzden çadır, hafifçe havalandırılmalıdır. Ve bu, denge meselesidir.',
          'Dokuzuncu kural, kurutmadır. Yağmur dindiğinde, eşya kurutulmalıdır. Güneş ve rüzgâr, bu iş için en iyi araçlardır. Bu yüzden fırsat, değerlendirilmelidir.',
          'Onuncu kural, sabırdır. Yağmurda kamp, aceleyle yapılmaz. Her adım, düzenli ve sakin olmalıdır. Bu yüzden sabır, yağmur kampının temelidir.',
          'On birinci kural, plandır. Hava tahmini, önceden kontrol edilmelidir. Yağmur ihtimali varsa, hazırlık buna göre yapılmalıdır. Bu yüzden plan, yağmur kampının parçasıdır.',
          'Sonuçta yağmurda kamp, su, kuruluk ve düzenin birleşimidir. Asıl sorun su değil, ıslak eşyanın kaosudur. Yeri yükselt, eşyayı ayır ve kuru tut. İyi yağmur kampı, iyi bir düzenin ürünüdür.',
        ],
      },
      {
        type: 'table',
        title: 'Yağmur önlemleri',
        columns: [
          { key: 'onlem', label: 'Önlem' },
          { key: 'uygulama', label: 'Uygulama' },
          { key: 'risk', label: 'Risk' },
        ],
        rows: [
          { onlem: 'Yer', uygulama: 'Yüksek, eğimli', risk: 'Su baskını' },
          { onlem: 'Yön', uygulama: 'Rüzgâr tersi', risk: 'İçeri yağmur' },
          { onlem: 'Branda', uygulama: 'Temassız', risk: 'Su aktarma' },
          { onlem: 'Torba', uygulama: 'Su geçirmez', risk: 'Islak tulum' },
          { onlem: 'Kav', uygulama: 'Ayrı torba', risk: 'Islak ateş' },
        ],
        note: 'Yağmurda asıl sorun su değil ıslak eşya kaosudur; yüksek yer ve ayrı bölgeler belirleyicidir.',
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'Temas eden branda',
        body: 'Çadırın üzerine attığınız branda çadıra temas ederse, suyu çadıra aktarır ve içeriyi ıslatır. Brandayı aralıklı bir çatı gibi kurun.',
      },
    ],
  },

  {
    id: 'soguk-suya-dusme',
    title: 'Soğuk Suya Düşme: İlk Bir Dakika',
    kicker: 'Şok · Nefes · Hareket',
    intro:
      'Buz gibi suya düşen birini öldüren çoğu zaman soğuk değil, ilk dakikadaki panik nefesidir.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Soğuk suya düşme, ani bir ısı şoku ve panik tepkisi yaratır. Vücut, soğuk suyla temas ettiğinde refleks olarak hızlı ve derin nefes alır. Bu tepki, kontrol edilmezse su yutulmasına ve boğulmaya yol açar. Bu yüzden ilk dakika, hayatta kalmanın en kritik anıdır. Ve bu an, nefesle yönetilir.',
          'İlk tepki, şoktur. Soğuk su, cildi ve sinirleri uyarır. Kalp hızı artar, nefes düzensizleşir. Bu, doğal bir tepkidir; ama panik, bu tepkiyi tehlikeli hâle getirir. Bu yüzden şok, tanınmalı ve kabul edilmelidir.',
          'İkinci kural, nefestir. Soğuk suya düşünce ilk yapılması gereken, nefesi kontrol etmektir. Ağız ve burun su üstünde tutulmalı, yavaş ve kontrollü nefes alınmalıdır. Hızlı nefes, panik ve su yutma riski yaratır. Bu yüzden nefes, ilk savunmadır.',
          'Üçüncü kural, sakinliktir. Panik, enerji tüketir ve karar yeteneğini bozar. Bu yüzden sakin kalmak, hayatta kalmanın temelidir. Ve sakinlik, nefesle başlar.',
          'Dördüncü kural, harekettir. Soğuk suda hareketsiz kalmak, vücut ısısını hızla düşürür. Bu yüzden kıyıya doğru kontrollü hareket edilmelidir. Ancak aşırı hareket, enerji tüketir. Bu yüzden hareket, ölçülü olmalıdır.',
          'Beşinci kural, pozisyondur. Yardım gelene kadar, ısı kaybını azaltmak için vücut büzülmelidir. Bacaklar göğse çekilir, kollar göğüste birleştirilir. Bu pozisyon, ısı kaybını yavaşlatır. Ve bu, bir hayatta kalma tekniğidir.',
          'Altıncı kural, kıyıdır. Kıyı yakınsa, hemen çıkılmalıdır. Çıktıktan sonra ıslak giysi çıkarılmalı ve kuru giysi giyilmelidir. Bu yüzden çıkış, ilk hedeftir.',
          'Yedinci kural, ısınmadır. Çıktıktan sonra hızlı ısınma gerekir. Battaniye, kuru giysi ve sıcak içecek, bu süreci destekler. Ancak aşırı sıcak veya alkol, tehlikelidir. Bu yüzden ısınma, kontrollü olmalıdır.',
          'Sekizinci kural, hipotermidir. Uzun süre soğukta kalmak, hipotermiye yol açar. Bu yüzden belirtiler izlenmelidir: titreme, konfüzyon, uyuşukluk. Ve bu, acil müdahale gerektirir.',
          'Dokuzuncu kural, önlemedir. Soğuk su kenarında, can yeleği ve dikkat, en iyi korumadır. Bu yüzden önleme, kazadan önce başlar.',
          'Onuncu kural, ekipmandır. Soğuk su aktivitelerinde, uygun giysi ve can yeleği kullanılmalıdır. Bu yüzden ekipman, hayat kurtarır.',
          'On birinci kural, bilgidir. Soğuk su şoku hakkında bilgi sahibi olmak, panik yerine doğru tepkiyi sağlar. Bu yüzden bilgi, güvenliğin temelidir.',
          'Sonuçta soğuk suya düşme, şok, nefes ve hareketin birleşimidir. Öldüren çoğu zaman soğuk değil panik nefesidir. Nefesi kontrol et, sakin kal ve kontrollü hareket et. İyi tepki, iyi bir bilginin ürünüdür.',
        ],
      },
      {
        type: 'table',
        title: 'Soğuk su tepkisi',
        columns: [
          { key: 'evre', label: 'Evre' },
          { key: 'belirti', label: 'Belirti' },
          { key: 'eylem', label: 'Eylem' },
        ],
        rows: [
          { evre: 'Şok', belirti: 'Hızlı nefes', eylem: 'Nefesi kontrol et' },
          { evre: 'Panik', belirti: 'Su yutma', eylem: 'Sakin kal' },
          { evre: 'Soğuma', belirti: 'Titreme', eylem: 'Büzül, hareket' },
          { evre: 'Hipotermi', belirti: 'Konfüzyon', eylem: 'Isın, yardım' },
          { evre: 'Önlem', belirti: 'Yok', eylem: 'Can yeleği' },
        ],
        note: 'Soğuk suda ilk dakika kritiktir; panik nefesi yerine kontrollü nefes hayat kurtarır.',
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'İlk nefes',
        body: 'Soğuk suya düştüğünüzde ağız ve burnunuzu su üstünde tutup yavaş nefes alın. İlk saniyelerdeki panik nefesi, en büyük boğulma riskidir.',
      },
    ],
  },

  {
    id: 'kaybolma-protokolu',
    title: 'Kaybolma Protokolü: Dur, Düşün, Gözle, Planla',
    kicker: 'Dur · Düşün · Gözle',
    intro:
      'Kaybolduğunuzu fark ettiğiniz an, en tehlikeli tepki yürümeye devam etmektir. Ve en iyi tepki, durmaktır.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Kaybolma protokolü, doğada yönünü kaybeden birinin izlemesi gereken adımlar dizisidir. Kaybolmak, utanç verici bir durum değildir; herkesin başına gelebilir. Ancak kaybolduktan sonra yapılan ilk hareketler, sonucu belirler. Panikle yürümeye devam etmek, durumu kötüleştirir. Bu yüzden protokol, bir durma ve düşünme disiplinidir.',
          'İlk adım, durmaktır. Kaybolduğunuzu fark ettiğinizde hemen durun. Yürümeye devam etmek, daha da uzaklaşmanıza yol açar. Bu yüzden durmak, ilk ve en önemli adımdır.',
          'İkinci adım, düşünmektir. Nerede olduğunuzu, nereden geldiğinizi ve son kesin noktanızı hatırlayın. Bu, zihinsel bir harita oluşturur. Ve bu harita, yönün temelidir.',
          'Üçüncü adım, gözlemdir. Çevreyi dikkatle inceleyin: izler, işaretler, güneş, rüzgâr. Bu ipuçları, yön hakkında bilgi verir. Bu yüzden gözlem, kararın temelidir.',
          'Dördüncü adım, plandır. Bir plan yapın: geri dönmek mi, yerinde kalmak mı, işaret vermek mi? Plan, panik yerine mantık koyar. Bu yüzden plan, protokolün kalbidir.',
          'Beşinci adım, yerinde kalmaktır. Çoğu durumda, yerinde kalmak ve işaret vermek, yürümekten daha güvenlidir. Kurtarma ekipleri, son bilinen konumu arar. Bu yüzden yerinde kalmak, akıllı bir seçimdir.',
          'Altıncı adım, işarettir. Düdük, ayna, ateş veya parlak giysi, kurtarma ekiplerinin sizi bulmasını sağlar. Bu yüzden işaret, hayat kurtarır.',
          'Yedinci adım, korunmadır. Hava kararıyorsa, barınak ve ısı koruması gerekir. Bu yüzden gece, hazırlıklı karşılanmalıdır.',
          'Sekizinci adım, su ve enerjidir. Su ve yiyecek, kontrollü tüketilmelidir. Panik tüketimi, kaynakları hızla bitirir. Bu yüzden tasarruf, hayatta kalmanın parçasıdır.',
          'Dokuzuncu adım, iletişimdir. Telefon veya telsiz varsa, konum ve durum bildirilmelidir. Bu, kurtarmayı hızlandırır.',
          'Onuncu adım, sakinliktir. Panik, yanlış karar yaratır. Bu yüzden sakinlik, protokolün temelidir.',
          'On birinci adım, sabırdır. Kurtarma zaman alabilir. Bu yüzden sabır, hayatta kalmanın parçasıdır.',
          'Sonuçta kaybolma protokolü, dur, düşün, gözle ve planla adımlarından oluşur. En tehlikeli tepki yürümeye devam etmektir. Dur, düşün ve işaret ver. İyi protokol, iyi bir disiplinin ürünüdür.',
        ],
      },
      {
        type: 'table',
        title: 'Kaybolma adımları',
        columns: [
          { key: 'adim', label: 'Adım' },
          { key: 'eylem', label: 'Eylem' },
          { key: 'amacl', label: 'Amaç' },
        ],
        rows: [
          { adim: 'Dur', eylem: 'Yürümeyi bırak', amacl: 'Uzaklaşma' },
          { adim: 'Düşün', eylem: 'Son nokta', amacl: 'Zihinsel harita' },
          { adim: 'Gözle', eylem: 'İz, güneş', amacl: 'Yön' },
          { adim: 'Planla', eylem: 'Kal veya dön', amacl: 'Mantık' },
          { adim: 'İşaret', eylem: 'Düdük, ateş', amacl: 'Kurtarma' },
        ],
        note: 'Kaybolunca en tehlikeli tepki yürümeye devam etmektir; durmak ve işaret vermek güvenlidir.',
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'Düdük kuralı',
        body: 'Kaybolduğunuzda üç kısa düdük çalın ve bekleyin. Üçlü tekrar, uluslararası bir yardım işaretidir ve sesiniz tükenmeden saatlerce sürdürülebilir.',
      },
    ],
  },

  {
    id: 'sinyal-ve-isaret',
    title: 'Sinyal ve İşaret: Görünür Olmak',
    kicker: 'Ses · Işık · Şekil',
    intro:
      'Kurtarma ekipleri sizi arar; ama önce görmeleri gerekir. Ve görünürlük, bir hazırlıktır.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Sinyal ve işaret, doğada kurtarma ekiplerinin dikkatini çekmek için kullanılan yöntemlerdir. Kaybolan bir kişi, ne kadar iyi hazırlanmış olursa olsun, görünmezse bulunamaz. Bu yüzden sinyal, hayatta kalmanın görünmez ama kritik parçasıdır. Ve bu parça, basit araçlarla etkili olabilir.',
          'İlk yöntem, sestir. Düdük, en etkili sinyal aracıdır. Çünkü düdük, sesinizi tüketmeden uzun süre çalınabilir. Üç kısa düdük, yardım işaretidir. Bu yüzden düdük, her doğa yürüyüşünün parçası olmalıdır.',
          'İkinci yöntem, ışıktır. Fener, ayna veya telefon ışığı, gece ve gündüz görünürlük sağlar. Ayna, güneş ışığını yansıtarak kilometrelerce uzaktan görülebilir. Bu yüzden ayna, küçük ama güçlü bir araçtır.',
          'Üçüncü yöntem, şekildir. Yere çizilen büyük işaretler, havadan görülebilir. Bir çarpı, bir ok veya bir daire, kurtarma uçaklarına mesaj verir. Bu yüzden şekil, geniş alanda etkilidir.',
          'Dördüncü yöntem, ateştir. Ateş, hem gece hem gündüz görünür. Duman, gündüz; alev, gece etkilidir. Bu yüzden ateş, çift işlevli bir sinyaldir.',
          'Beşinci yöntem, renktir. Parlak renkli giysi, çadır veya branda, doğada kolay fark edilir. Bu yüzden renk, pasif bir sinyaldir.',
          'Altıncı yöntem, harekettir. Sallanan bir bez veya kol, hareketle dikkat çeker. Bu yüzden hareket, görünürlüğü artırır.',
          'Yedinci yöntem, konumdur. Açık alan, sırt veya tepe, sinyal için en iyi yerdir. Orman içi, sinyali zayıflatır. Bu yüzden konum, sinyalin gücünü belirler.',
          'Sekizinci yöntem, tekrardır. Sinyal, tekrarlanmalıdır. Tek bir düdük veya ışık, gözden kaçabilir. Bu yüzden tekrar, sinyalin parçasıdır.',
          'Dokuzuncu yöntem, düzendir. Sinyal, düzenli aralıklarla verilmelidir. Bu, kurtarma ekiplerinin sinyali tanımasını sağlar. Ve bu, bir iletişimdir.',
          'Onuncu yöntem, hazırlıktır. Sinyal araçları, önceden hazırlanmalıdır. Bu yüzden hazırlık, sinyalin temelidir.',
          'On birinci yöntem, sabırdır. Sinyal, hemen yanıt vermeyebilir. Bu yüzden sabır, sinyalin parçasıdır.',
          'Sonuçta sinyal ve işaret, ses, ışık ve şeklin birleşimidir. Kurtarma sizi arar ama önce görmesi gerekir. Düdük çal, ayna kullan ve ateş yak. İyi sinyal, iyi bir hazırlığın ürünüdür.',
        ],
      },
      {
        type: 'table',
        title: 'Sinyal araçları',
        columns: [
          { key: 'arac', label: 'Araç' },
          { key: 'kosul', label: 'Koşul' },
          { key: 'etki', label: 'Etki' },
        ],
        rows: [
          { arac: 'Düdük', kosul: 'Her zaman', etki: 'Ses' },
          { arac: 'Ayna', kosul: 'Güneşli', etki: 'Işık' },
          { arac: 'Ateş', kosul: 'Gece, gündüz', etki: 'Alev, duman' },
          { arac: 'Parlak bez', kosul: 'Gündüz', etki: 'Renk' },
          { arac: 'Yer işareti', kosul: 'Havadan', etki: 'Şekil' },
        ],
        note: 'Kurtarma sizi arar ama önce görmesi gerekir; düdük, ayna ve ateş en etkili sinyallerdir.',
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'Üçlü sinyal',
        body: 'Üç düdük, üç ışık veya üç ateş, uluslararası yardım işaretidir. Sinyalleri üçlü gruplar hâlinde ve düzenli aralıklarla verin.',
      },
    ],
  },

  {
    id: 'gece-navigasyonu',
    title: 'Gece Navigasyonu: Karanlıkta Yön',
    kicker: 'Yıldız · Göz · Tempo',
    intro:
      'Gece yürümek tehlikelidir; ama bazen zorunludur. Ve karanlık, doğru teknikle okunabilir.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Gece navigasyonu, karanlıkta yön bulma ve güvenli hareket etme becerisidir. Gece yürümek, gündüze göre çok daha risklidir; çünkü arazi görünmez ve tehlikeler gizlenir. Ancak bazen gece yürümek zorunlu olabilir: acil durum, hava değişimi veya zaman baskısı. Bu yüzden gece navigasyonu, bir dikkat ve teknik meselesidir.',
          'İlk kural, ışıktır. Fener, gece yürüyüşünün temel aracıdır. Ancak fener, gece görüşünü bozar. Bu yüzden fener, düşük modda ve gerektiğinde kullanılmalıdır. Ve bu, bir denge meselesidir.',
          'İkinci kural, gözdür. İnsan gözü, karanlığa uyum sağlar; ama bu zaman alır. Bu yüzden göz, karanlığa alıştırılmalıdır. Ve parlak ışık, bu uyumu bozar.',
          'Üçüncü kural, yıldızdır. Kuzey yıldızı, gece yön bulmanın en güvenilir aracıdır. Kuzey yıldızı, kuzeyi gösterir. Bu yüzden yıldız, gece pusulasıdır.',
          'Dördüncü kural, aydır. Ay, gece görünürlüğünü artırır. Ancak ay, yönü değiştirir ve gölge yaratır. Bu yüzden ay, bir yardımcı ama bir yanıltıcıdır.',
          'Beşinci kural, tempodur. Gece yürüyüşü, gündüzden yavaştır. Bu yüzden tempo, yavaş ve dikkatli olmalıdır. Ve bu, güvenliğin temelidir.',
          'Altıncı kural, adımdır. Gece, adımlar kısa ve kontrollü olmalıdır. Belirsiz zemin, burkulma ve düşme riski taşır. Bu yüzden adım, test edici olmalıdır.',
          'Yedinci kural, ekipmandır. Baş lambası, kullanım kolaylığı sağlar. Ancak baş lambası, gözü yorar. Bu yüzden ekipman, duruma göre seçilmelidir.',
          'Sekizinci kural, yönelimdir. Gece, arazi işaretleri görünmez. Bu yüzden yön, pusula ve harita ile korunmalıdır. Ve bu, bir hazırlıktır.',
          'Dokuzuncu kural, dinlenmedir. Gece yürüyüşü, yorgunluk yaratır. Bu yüzden mola ve dinlenme, planlanmalıdır.',
          'Onuncu kural, güvenliktir. Gece yürüyüşü, tek başına yapılmamalıdır. Ekip, güvenliği artırır. Bu yüzden ekip, gece navigasyonunun parçasıdır.',
          'On birinci kural, sabırdır. Gece navigasyonu, aceleyle yapılmaz. Bu yüzden sabır, gecenin temelidir.',
          'Sonuçta gece navigasyonu, yıldız, göz ve temponun birleşimidir. Gece yürümek tehlikelidir ama okunabilir. Yıldızı kullan, tempoyu düşür ve dikkatli ol. İyi gece navigasyonu, iyi bir tekniğin ürünüdür.',
        ],
      },
      {
        type: 'table',
        title: 'Gece araçları',
        columns: [
          { key: 'arac', label: 'Araç' },
          { key: 'kullanim', label: 'Kullanım' },
          { key: 'not', label: 'Not' },
        ],
        rows: [
          { arac: 'Fener', kullanim: 'Düşük mod', not: 'Görüşü koru' },
          { arac: 'Kuzey yıldızı', kullanim: 'Yön', not: 'Kuzey' },
          { arac: 'Pusula', kullanim: 'Yön', not: 'Işıklı' },
          { arac: 'Ay', kullanim: 'Görünürlük', not: 'Gölge' },
          { arac: 'Baş lambası', kullanim: 'Eller serbest', not: 'Göz yorgunluğu' },
        ],
        note: 'Gece yürüyüşü yavaş ve dikkatli olmalı; kuzey yıldızı ve pusula yönü korur.',
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'Gece temposu',
        body: 'Gece yürüyüşünde tempoyu yarıya düşürün. Karanlıkta görünmeyen taş ve çukurlar, burkulma ve düşme riskini artırır.',
      },
    ],
  },
]
