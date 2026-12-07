export const dogaParts5 = [
  {
    id: 'su-gucu',
    title: 'Su Geçişi ve Akarsu Güvenliği',
    kicker: 'Debi · Zemin · Geçiş',
    intro:
      'Akarsu, sakin görünürken öldürebilir. Geçiş, cesaret değil, hesap işidir.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Akarsu hızı ve derinliği, geçişin kaderini belirler. Diz üstü derinlik, yetişkin için bile risklidir. Su, basınçla bacakları iter ve dengeyi bozar. Hızlı akan 30 cm su, bir aracı sürükleyebilir. Derinlik ve hız, birlikte değerlendirilir.',
          'Zemin, en az su kadar önemlidir. Kaygan taş, yosun ve ani çukur; düşmeye yol açar. Geçmeden önce, dip yapısı uzun bir dalla yoklanır. Sağlam basamak bulunmadan geçiş başlamaz. Ayakkabı, kaymaz tabanlı olmalıdır.',
          'Geçiş noktası, geniş ve sığ yerde seçilir. Dar ve derin kesitlerden kaçınılır. Nehir genişledikçe sığlaşır. Kıvrımın iç tarafı genellikle daha sığdır; dış taraf daha derin ve hızlıdır. Akışı okumak, güvenliği artırır.',
          'Geçiş tekniği: yüz akıntıya dönük, gövde hafif öne, adımlar kaymadan. Bir sopa, üçüncü destek noktası olur. Ayaklar, dipte sürüklenerek değil, kaldırılarak atılır. Sabırlı ve yavaş geçiş, hızlı ve düşen geçişten iyidir.',
          'Ekip geçişi, halat ve kol koluyla yapılır. En güçlü kişi akıntı yönünde konumlanır. Halat, akıntıya çapraz bağlanır; düz bağlanırsa su, kişiyi iter. Ekip, tek tek değil, koordineli geçer. Panik, en büyük tehlikeyi yaratır.',
        ],
      },
      {
        type: 'table',
        title: 'Geçiş kararı',
        columns: [
          { key: 'kosul', label: 'Koşul' },
          { key: 'risk', label: 'Risk' },
          { key: 'karar', label: 'Karar' },
        ],
        rows: [
          { kosul: 'Diz üstü', risk: 'Yüksek', karar: 'Alternatif ara' },
          { kosul: 'Hızlı akış', risk: 'Çok yüksek', karar: 'Geçme' },
          { kosul: 'Kaygan zemin', risk: 'Orta', karar: 'Sopa + yavaş' },
          { kosul: 'Geniş-sığ', risk: 'Düşük', karar: 'Uygun nokta' },
        ],
        note: 'Geçmemek de bir karardır; çoğu zaman en doğrusu.',
      },
    ],
  },

  {
    id: 'yaban-hayati',
    title: 'Yaban Hayatıyla Karşılaşma',
    kicker: 'Ayı · Yılan · Mesafe',
    intro:
      'Yaban hayvanı saldırmak istemez; kendini savunur. Mesafe ve sakinlik, en iyi savunmadır.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Ayı ile karşılaşmada: panik yapma, koşma, göz temasını abartma. Yavaşça geri çekil, ses çıkar, kendini büyük göster. Koşmak, av refleksini tetikler. Ayı, insandan genellikle kaçar; ama sürpriz karşılaşma savunma tepkisi doğurur.',
          'Yılan: ani hareket etme, mesafeni koru, geri çekil. Yılan, tehdit algıladığında saldırır. Çoğu ısırık, yanlışlıkla üzerine basma veya yakalama sonucudur. Isırık durumunda hareketi kısıtla, bölgeyi kalp seviyesinin altında tut ve acil yardım al.',
          'Yaban domuzu ve kurt: mesafe koru, köşeye sıkıştırma. Yavruya yaklaşmak, en tehlikeli hatadır. Anne, yavruyu korumak için saldırır. Görüş alanından yavaşça çık; koşma. Gece kampında yiyecek, hayvan erişiminden uzak tutulur.',
          'Böcek ve kene: kene, uzun süre fark edilmez ve hastalık taşır. Vücut kontrolü, her gün yapılır. Kene çıkarılırken ezilmez, başından tutulup düz çekilir. Isırık bölgesi izlenir; kızarıklık ve ateş, hekime başvuru nedenidir.',
          'Beslemek, en büyük hatadır. Beslenen hayvan, insana bağımlı ve saldırgan hâle gelir. Yiyecek, kapalı ve asılı saklanır. Kamp alanı, hayvan yollarından uzak seçilir. Yaban hayvanı, vahşi kalmalıdır; bu, hem onun hem senin güvenliğindir.',
        ],
      },
      {
        type: 'cards',
        title: 'Dört kural',
        columns: 2,
        items: [
          { icon: 'Eye', title: 'Mesafe', body: 'Yaklaşma, köşeye sıkıştırma.' },
          { icon: 'Wind', title: 'Sakin', body: 'Koşma, panik yapma.' },
          { icon: 'Package', title: 'Yiyecek', body: 'Kapalı, asılı, erişimsiz.' },
          { icon: 'Shield', title: 'Kene', body: 'Günlük kontrol, düz çek.' },
        ],
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'Yavru',
        body:
          'Yavruya yaklaşmak, en tehlikeli hatadır. Anne, yavrusunu korumak için saldırır ve geri çekilmez. Yavruyu görürsen, hemen uzaklaş. Yardım etme dürtüsü, doğada ölümcül olabilir. Yaban hayvanına yardım, ancak yetkili kurumlarla yapılır.',
      },
    ],
  },

  {
    id: 'gece-kamp',
    title: 'Gece Kampı ve Uyku',
    kicker: 'Işık · Ses · Güvenlik',
    intro:
      'Gece, doğada en kırılgan zamandır. Hazırlık, karanlıkta panik yaşamamak içindir.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Kamp yeri, gün ışığında seçilir. Gece yer aramak, riskli ve verimsizdir. Zemin düz, kuru ve yüksek olmalı; çukur, sel ve soğuk hava biriktirir. Ağaç altı, ölü dal riski taşır. Kamp, güvenli ve öngörülebilir olmalıdır.',
          'Işık: her kişi için bir el feneri ve yedek pil. Işık, yön bulma, sinyal ve güvenlik aracıdır. Kafa lambası, elleri serbest bırakır. Ateş, ışık ve ısı sağlar ama dikkat çeker. Işık, kontrollü kullanılır; kör edici parlaklık, gece görüşünü bozar.',
          'Ses ve sessizlik: gece sesler abartılı algılanır. Rüzgâr, dal ve hayvan sesleri normaldir. Panik yerine, sesin kaynağını dinle. Kulaklık kullanma; çevresel farkındalık, gece güvenliğinin parçasıdır.',
          'Uyku düzeni: katmanlı giysi, iyi mat ve tulum. Soğuk, yerden gelir; mat, yalıtım sağlar. Tulum, vücut ısısını tutar. Yatmadan önce sıcak içecek ve hafif hareket, üşümeyi azaltır. Aç yatmak, üşümeyi artırır.',
          'Acil durum planı: herkesin el feneri, düdüğü ve dış giysisi hazır olmalı. Çıkış yönü, gündüz belirlenir. Gece panik, en büyük tehlikedir. Sakin kalma, hazırlıkla mümkündür. Gece kampı, karanlıktan değil, hazırlıksızlıktan korkar.',
        ],
      },
      {
        type: 'table',
        title: 'Gece kontrolü',
        columns: [
          { key: 'konu', label: 'Konu' },
          { key: 'hazirlik', label: 'Hazırlık' },
        ],
        rows: [
          { konu: 'Kamp yeri', hazirlik: 'Gündüz seç, yüksek ve kuru' },
          { konu: 'Işık', hazirlik: 'Kafa lambası + yedek pil' },
          { konu: 'Isı', hazirlik: 'Mat + tulum + katman' },
          { konu: 'Ses', hazirlik: 'Dinle, panik yapma' },
          { konu: 'Acil', hazirlik: 'Düdük, dış giysi, çıkış yönü' },
        ],
        note: 'Gece kampı karanlıktan değil, hazırlıksızlıktan korkar.',
      },
    ],
  },

  {
    id: 'ilk-yardim-cantasi',
    title: 'Saha İlk Yardım Çantası',
    kicker: 'Kanama · Kırık · Isı',
    intro:
      'Çanta, hastane değildir; ama zaman kazandırır. Doğru içerik, hayat kurtarır.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Kanama kontrolü, çantanın ilk işlevidir. Gazlı bez, elastik bandaj, turnike ve eldiven. Turnike, sadece kontrol edilemeyen uzuv kanamasında kullanılır ve saati not edilir. Basınçlı pansuman, ilk tercihtir. Kanama, en hızlı ölümcül tehdittir.',
          'Yara temizliği ve pansuman: steril su, antiseptik, yara bandı, flaster. Yara, temiz suyla yıkanır; kir ve taş temizlenir. Enfeksiyon, doğada hızlı yayılır. Pansuman, günlük değiştirilir. Kirli yara, acil değerlendirme gerektirir.',
          'Kırık ve burkulma: atel malzemesi, elastik bandaj, soğuk kompres. Atel, üst ve alt eklemi içerir. Soğuk, şişliği azaltır; doğrudan cilde konmaz. Burkulmada dinlenme, sıkıştırma ve yükseltme. Kırık şüphesinde hareket ettirmemek, en doğrusudur.',
          'Isı ve sıvı: termal battaniye, acil ısıtıcı, oral rehidrasyon tuzu. Hipotermi, hızlı müdahale ister. Sıcak içecek, bilinç açıksa verilir. İshal ve kusma, sıvı kaybına yol açar; ORS, elektrolit dengesini sağlar. Sıvı, ilk yardımın görünmez parçasıdır.',
          'İlaç ve araçlar: ağrı kesici, alerji ilacı, makas, cımbız, iğne, düdük ve not defteri. İlaçlar, son kullanma tarihine göre kontrol edilir. Alerji bilgisi, kişinin yanında taşınır. Çanta, her sezon gözden geçirilir; eksik malzeme, kriz anında fark edilmez.',
        ],
      },
      {
        type: 'cards',
        title: 'Dört grup',
        columns: 2,
        items: [
          { icon: 'Bandage', title: 'Kanama', body: 'Gazlı bez, bandaj, turnike.' },
          { icon: 'Droplets', title: 'Yara', body: 'Steril su, antiseptik, pansuman.' },
          { icon: 'Activity', title: 'Kırık', body: 'Atel, bandaj, soğuk.' },
          { icon: 'Thermometer', title: 'Isı', body: 'Battaniye, ORS, sıcak içecek.' },
        ],
      },
    ],
  },

  {
    id: 'yonsuz-kalma',
    title: 'Yönünü Kaybettiğinde',
    kicker: 'Dur · Düşün · Planla',
    intro:
      'Kaybolmak, utanç değil durumdur. Panik, durumu büyütür; protokol, çözer.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'İlk kural: dur. Kaybolduğunu fark ettiğinde, ilerlemeyi bırak. Her adım, konumu belirsizleştirir. Durmak, düşünmek için alan açar. Panik, enerji yakar ve karar kalitesini düşürür. Sakinlik, ilk yardımdır.',
          'Geri izle: nereden geldin, son kesin nokta neresiydi? Hafif geri dönüş, çoğu zaman yolu buldurur. Ancak geri dönüş, iz kaybolduğunda risklidir. Son kesin noktaya dönmek, yeni bir başlangıçtır. Enerji, planlı harcanır.',
          'Harita ve pusula: konumunu tespit et. Çevredeki belirgin noktalar (dağ, dere, yol) ile haritayı eşleştir. Yön, tahminle değil, ölçümle bulunur. Güneş ve Kutup Yıldızı, yedek yöntemdir. Konum netleşmeden hareket etme.',
          'Sinyal ve bekleme: kaybolduğunda, bulunma olasılığın en yüksek olduğu yer, son bilinen noktadır. Kurtarma ekipleri, rotayı tarar. Düdük, ayna ve ateş ile sinyal ver. Hareket etmek yerine, görünür bir yerde bekle. Enerji ve su, bekleme için korunur.',
          'Karar: hava kararıyorsa, barınak ve ısı önceliklidir. Gece yürümek, riski katlar. Sabah, görüş ve enerji ile plan yapılır. Kaybolma protokolü, sabır ve soğukkanlılıktır. Panik yok, protokol var.',
        ],
      },
      {
        type: 'table',
        title: 'Kaybolma protokolü',
        columns: [
          { key: 'adim', label: 'Adım' },
          { key: 'eylem', label: 'Eylem' },
        ],
        rows: [
          { adim: '1', eylem: 'Dur, panik yapma' },
          { adim: '2', eylem: 'Son kesin noktayı belirle' },
          { adim: '3', eylem: 'Harita + pusula ile konum' },
          { adim: '4', eylem: 'Sinyal ver, görünür yerde bekle' },
          { adim: '5', eylem: 'Gece: barınak ve ısı' },
        ],
        note: 'Kaybolmak utanç değil, durumdur; protokol çözer.',
      },
    ],
  },

  {
    id: 'kuru-odun',
    title: 'Ateş için Kuru Odun Bulma',
    kicker: 'Ölü dal · İç kuru · Reçine',
    intro:
      'Yağmurda bile kuru odun vardır. Doğru yeri bilmek, beceridir.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Ölü ama ayakta duran dallar, en kuru odundur. Yere düşmüş odun, nemi emer. Ağaçta asılı kalmış ölü dallar, yağmurdan korunur. Bunlar, ateş yakmanın en güvenilir kaynağıdır. Canlı dal kesme; hem zor hem ıslak.',
          'Kalın dalın içi, dışından kurudur. Islak kabuğu soyup iç kısmı kullanmak, pratik bir çözümdür. Huş kabuğu, reçine ve ince dallar; tutuşturucu olarak değerlidir. Reçineli ağaç (çam), hızlı tutuşur; ancak kıvılcım ve duman üretir.',
          'Kuru ot ve yaprak, kav olarak kullanılır. Ancak nemli zemin otu, kurumaz. Kaya altı, ağaç kovuğu ve kalın gövde dibi, korunaklı noktalardır. Kav, avuç içinde sıkıldığında dağılmıyorsa, yeterince kurudur.',
          'Kar altında odun: kar, yalıtım sağlar. Kar altındaki ölü dallar, genellikle kurudur. Ancak karı temizlemek zaman alır. Enerji ve zaman dengesi gözetilir. Ateş, ısı ve moral için değerlidir; ama enerji tüketmemelidir.',
          'Ateş hazırlığı: kav, çıra ve yakıt, yakmadan önce ayrılır. Islak ortamda, yedek kav ve kibrit su geçirmez kutuda taşınır. Ateş, hazırlıkla başlar. Odun toplamak, yakmaktan uzun sürer; bu yüzden gündüz yapılır.',
        ],
      },
      {
        type: 'cards',
        title: 'Dört kaynak',
        columns: 2,
        items: [
          { icon: 'TreePine', title: 'Ölü dal', body: 'Ayakta, asılı. En kuru.' },
          { icon: 'Leaf', title: 'Kav', body: 'Kuru ot, huş kabuğu.' },
          { icon: 'Layers', title: 'İç kuru', body: 'Islak kabuğu soy, içi kullan.' },
          { icon: 'Snowflake', title: 'Kar altı', body: 'Yalıtılmış, genelde kuru.' },
        ],
      },
    ],
  },

  {
    id: 'harita-okuma',
    title: 'Harita Okuma',
    kicker: 'Ölçek · Eğri · İşaret',
    intro:
      'Harita, arazinin küçültülmüş hâlidir. Okumak, araziyi önceden görmektir.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Ölçek, haritadaki mesafenin gerçek mesafeye oranıdır. 1:25.000, haritada 1 cm nin 250 m ye karşılık geldiğini gösterir. Ölçek küçüldükçe (1:100.000), detay azalır. Yürüyüş için 1:25.000 veya 1:50.000 uygundur. Ölçek, planlamanın temelidir.',
          'Yükseklik eğrileri, arazi şeklini gösterir. Eğriler sıklaşıyorsa eğim artar; seyreliyorsa düzleşir. Kapalı eğriler, tepe veya çukur olabilir; içindeki işaret belirler. Eğriler arası mesafe, yükseklik farkını verir. Bu bilgi, rota zorluğunu açıklar.',
          'Semboller: yol, patika, dere, bina, orman ve bataklık. Her sembol, bir arazi özelliğidir. Patika, her zaman geçilebilir değildir; mevsim ve bakım durumu önemlidir. Dere, su kaynağı olabilir ama geçiş zorluğu taşır. Semboller, araziyi okumanın alfabesidir.',
          'Kuzey oku ve manyetik sapma, yönün temelidir. Harita, coğrafi kuzeyi gösterir; pusula, manyetik kuzeyi. Sapma, bölgeye göre değişir ve haritada yazılıdır. Sapma hesaba katılmazsa, uzun mesafede ciddi hata oluşur. Yön, ölçümle bulunur.',
          'Konum belirleme (triangülasyon): iki veya üç belirgin noktadan kerteriz alınır. Kerterizlerin kesişimi, konumu verir. Bu beceri, pratikle gelişir. Konum netleşmeden rota çizilmez. Harita, güvenliğin sessiz aracıdır.',
        ],
      },
      {
        type: 'table',
        title: 'Harita unsurları',
        columns: [
          { key: 'unsur', label: 'Unsur' },
          { key: 'islev', label: 'İşlev' },
        ],
        rows: [
          { unsur: 'Ölçek', islev: 'Mesafe hesabı' },
          { unsur: 'Yükseklik eğrisi', islev: 'Arazi şekli' },
          { unsur: 'Sembol', islev: 'Arazi özelliği' },
          { unsur: 'Kuzey oku', islev: 'Yön' },
          { unsur: 'Sapma', islev: 'Pusula düzeltmesi' },
        ],
        note: 'Konum netleşmeden rota çizilmez.',
      },
    ],
  },

  {
    id: 'dogada-hijyen',
    title: 'Doğada Hijyen',
    kicker: 'El · Su · Atık',
    intro:
      'Hijyen, doğada lüks değil, sağlık zorunluluğudur. Hastalık, enerjini sessizce tüketir.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'El hijyeni, hastalığın ilk savunmasıdır. Yemek öncesi, tuvalet sonrası ve çiğ et teması sonrası eller yıkanır. Su kısıtlıysa, el dezenfektanı veya kül-sabun kullanılır. Kirli eller, ishal ve enfeksiyon riskini artırır. Basit alışkanlık, büyük koruma sağlar.',
          'Su yönetimi: içme, yemek ve temizlik suyu ayrılır. İçme suyu, arıtılmış olmalıdır. Temizlik suyu, arıtılmamış olabilir ama içilmez. Kaplar, karışmaz. Etiketleme, karışıklığı önler. Su, sınırlı bir kaynaktır; planlı kullanılır.',
          'Tuvalet: su kaynağından en az 60 m uzakta, 15-20 cm çukur. Gömülür ve işaretlenir. Kağıt, taşınır veya yakılır; gömülmez. Yaban hayvanı ve su kirliliği, bu mesafeyle önlenir. Hijyen, doğanın da korunmasıdır.',
          'Diş ve vücut temizliği: diş fırçalama, tırnak kesimi ve kıyafet havalandırma. Küçük bakım, moral ve sağlığı korur. Islak kıyafet, mantar ve pişik yapar; kurutma önemlidir. Ayak bakımı, yürüyüş kabiliyetini korur. Kabarcık, erken müdahale ister.',
          'Atık: çöp taşınır, gömülmez. Organik atık bile doğada yavaş çürür ve hayvan çeker. Poşet, kapalı taşınır. Hijyen, sadece kendi sağlığın değil, sonraki ziyaretçinin hakkıdır. Doğayı temiz bırakmak, temel sorumluluktur.',
        ],
      },
      {
        type: 'cards',
        title: 'Dört kural',
        columns: 2,
        items: [
          { icon: 'Hand', title: 'El', body: 'Yemek öncesi, tuvalet sonrası.' },
          { icon: 'Droplets', title: 'Su', body: 'İçme ve temizlik ayrı. Etiketle.' },
          { icon: 'MapPin', title: 'Tuvalet', body: '60 m uzak, 20 cm çukur, göm.' },
          { icon: 'Package', title: 'Atık', body: 'Taşı, gömme. Doğayı koru.' },
        ],
      },
    ],
  },
]
