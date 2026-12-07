export const mutfakParts4 = [
  {
    id: 'et-pisirme',
    title: 'Et Pişirme: Kesim ve Sıcaklık',
    kicker: 'Bölge · Mühürleme · Dinlenme',
    intro:
      'Et, ısı ve zamanla yönetilir. Kesim bilgisi, doğru pişirme yöntemini belirler.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Dana eti bölgeleri: antrikot (kaburga altı, yağlı, lezzetli), bonfile (en yumuşak, yağsız), kontrfile (bel, dengeli), kaburga (uzun pişirme), incik (haşlama), göğüs (haşlama/füme). Her bölge, farklı pişirme yöntemi ister. Yumuşak kesimler hızlı; sert kesimler uzun pişirme.',
          'Mühürleme (searing), Maillard reaksiyonuyla lezzet kabuğu oluşturur. Et yüzeyi kuru olmalı; nem, 100 °C\'yi geçmeyi engeller. Yüksek ısı, döküm tava veya ızgara. Mühürleme "suyu kilitler" efsanesi yanlıştır; ama lezzet ve doku için gereklidir.',
          'İç sıcaklık, güvenlik ve lezzetin ortak ölçüsüdür. Dana: az pişmiş 52-55 °C, orta 60-63 °C, iyi pişmiş 71 °C+. Kıyma: 71 °C (güvenlik). Tavuk: 74 °C. Et termometresi, tahminden güvenilirdir. Kalın kesimlerde merkez sıcaklığı kontrol edilmelidir.',
          'Dinlendirme, pişirmenin son adımıdır. Et kesildiğinde sular akar; dinlendirme, suların liflere dağılmasını sağlar. Kalın kesimde 5-10 dakika, büyük parçada 15-20 dakika. Dinlenme sırasında iç sıcaklık 2-4 °C artar; hedefin biraz altında pişir.',
          'Sert kesimler (incik, kaburga), düşük sıcaklıkta uzun pişirme ister. Kolajen, 60-70 °C üzerinde jelatine dönüşür; bu, yumuşaklık ve dolgunluk verir. 3-4 saat fırın veya düdüklü tencere. Hızlı pişirme, sert eti daha sert yapar.',
        ],
      },
      {
        type: 'table',
        title: 'Dana sıcaklıkları',
        columns: [
          { key: 'pisme', label: 'Pişme' },
          { key: 'sicaklik', label: 'İç sıcaklık' },
          { key: 'doku', label: 'Doku' },
        ],
        rows: [
          { pisme: 'Az pişmiş', sicaklik: '52-55 °C', doku: 'Yumuşak, sulu' },
          { pisme: 'Orta', sicaklik: '60-63 °C', doku: 'Dengeli' },
          { pisme: 'İyi', sicaklik: '71 °C+', doku: 'Sıkı, kuru' },
          { pisme: 'Kıyma', sicaklik: '71 °C', doku: 'Güvenlik sınırı' },
        ],
        note: 'Termometre kullan; renk ve süre güvenilir değil.',
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'Çiğ et hijyeni',
        body:
          'Çiğ etle temas eden tahta, bıçak ve yüzey; sıcak sabunlu suyla temizlenmeli. Çiğ et suyu, pişmiş yemeğe veya salataya bulaşmamalı. Buzdolabında çiğ et alt rafa konur. Çapraz bulaşma, gıda zehirlenmesinin en sık nedenlerindendir.',
      },
    ],
  },

  {
    id: 'sebze-teknik',
    title: 'Sebze Teknikleri',
    kicker: 'Soté · Fırın · Buhar',
    intro:
      'Sebze, etten daha zor pişirilir; çünkü her sebzenin su ve şeker dengesi farklıdır.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Soté, yüksek ısı ve az yağ ile hızlı pişirmedir. Sebze, tavaya tek kat ve aralıklı yerleştirilir; kalabalık tava, buhar yapar ve kızartmaz. Karıştırma, altın rengi alana kadar bekletilir. Soté, sebzenin rengini ve dokusunu korur.',
          'Fırında sebze, kuru ısıyla karamelizasyon sağlar. 200-220 °C, zeytinyağı, tuz; tek kat. Sebzeler eşit boyutta kesilir; eşit pişme için. Fırın tepsisini önceden ısıtmak, alt yüzeyin kızarmasını sağlar. Nemli sebze, buhar yapar; kurulama önemlidir.',
          'Buhar, vitamin kaybını azaltır ve sebzenin kendi tadını korur. Su kaynadıktan sonra sebze buharda 3-8 dakika pişirilir. Aşırı pişirme, rengi ve dokuyu bozar. Buharda pişen sebze, zeytinyağı ve limonla servis edilebilir.',
          'Haşlama, tuzlu suda pişirmedir. Yeşil sebzeler (brokoli, fasulye), kaynar suda kısa süre haşlanır ve buzlu suya alınır (blanching); bu, rengi korur ve pişmeyi durdurur. Haşlama suyu, vitamin içerir; çorba veya sos için kullanılabilir.',
          'Kavurma (roasting) ve ızgara, sebzeye duman ve derinlik katar. Biber, patlıcan, soğan; doğrudan ateş veya fırında közlenir. Közlenmiş sebze, kabuğu soyulup zeytinyağı ve sarımsakla tatlandırılır. Bu teknikler, sebzeyi ana yemek yapar.',
        ],
      },
      {
        type: 'cards',
        title: 'Dört teknik',
        columns: 2,
        items: [
          { icon: 'Flame', title: 'Soté', body: 'Yüksek ısı, tek kat. Buhar değil, kızart.' },
          { icon: 'CookingPot', title: 'Fırın', body: '200-220 °C, kuru, tek kat. Karamelizasyon.' },
          { icon: 'Droplets', title: 'Buhar', body: 'Vitamin korur, 3-8 dk. Aşırma.' },
          { icon: 'Soup', title: 'Haşlama', body: 'Tuzlu su, blanching + buz. Renk korur.' },
        ],
      },
    ],
  },

  {
    id: 'corba-teknik',
    title: 'Çorba Teknikleri',
    kicker: 'Stok · Bağlama · Denge',
    intro:
      'Çorba, mutfağın en esnek yemeğidir. İyi stok, doğru kıvam ve denge, çorbayı karakterli kılar.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Çorba temeli stoktur. Et, tavuk veya sebze stoğu; çorbanın derinliğini belirler. Su yerine stok kullanmak, lezzeti belirgin biçimde artırır. Hazır bulyon, pratik ama tuzlu ve yapay olabilir; ev yapımı stok tercih edilir.',
          'Bağlama (kıvam), çorbanın dokusunu belirler. Un-tereyağı rue, nişasta, yumurta-limon (terbiye) veya blender ile püre. Her yöntem, farklı bir doku verir. Terbiye, ekşi-tuzlu denge için; un rue, kadifemsi doku için kullanılır.',
          'Denge: tuz, ekşi, tatlı ve acı. Mercimek çorbasına limon, domates çorbasına az şeker, ezogelin\'e nane/pul biber. Denge, tadarak ayarlanır. Tarif, başlangıç noktasıdır; malzeme kalitesi ve damak zevki belirleyicidir.',
          'Kıvam ayarı: çok koyu çorba, kaşıkta durur; çok sulu, lezzetsiz görünür. Sıcak çorba, soğudukça koyulaşır; servis öncesi kıvam ayarlanır. Gerekirse sıcak stok eklenir. Un veya nişasta, soğuk suyla açılıp eklenir; topaklanma önlenir.',
          'Servis: sıcak kâse, taze otlar, limon, kruton veya tereyağı. Sıcaklık, çorbanın lezzetini etkiler; ılık çorba, tatsız görünür. Üzerine eklenen yağ (tereyağı, zeytinyağı), aroma ve parlaklık katar. Sunum, basit ama özenli olmalı.',
        ],
      },
      {
        type: 'table',
        title: 'Bağlama yöntemleri',
        columns: [
          { key: 'yontem', label: 'Yöntem' },
          { key: 'doku', label: 'Doku' },
          { key: 'ornek', label: 'Örnek' },
        ],
        rows: [
          { yontem: 'Rue (un-tereyağı)', doku: 'Kadifemsi', ornek: 'Kremalı çorba' },
          { yontem: 'Nişasta', doku: 'Pürüzsüz, parlak', ornek: 'Tavuk çorbası' },
          { yontem: 'Terbiye', doku: 'Ekşi, ipeksi', ornek: 'Mercimek, işkembe' },
          { yontem: 'Blender', doku: 'Püre, yoğun', ornek: 'Sebze çorbası' },
        ],
        note: 'Kıvam, servis sıcaklığında ayarlanır; soğudukça koyulaşır.',
      },
    ],
  },

  {
    id: 'tatli-temel',
    title: 'Tatlı Temelleri',
    kicker: 'Şeker · Yumurta · Fırın',
    intro:
      'Tatlı, mutfağın kimyasıdır. Şeker ve yumurta, ısıyla farklı yapılar oluşturur.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Şeker, tatlandırıcı olduğu kadar yapı malzemesidir. Keklerde nem tutar, karamelize olur, krema stabilize eder. Şeker miktarını keyfî azaltmak, dokuyu bozabilir. Tarif, bir denge hesabıdır; malzeme oranları rastgele değildir.',
          'Yumurta, tatlıların bağlayıcısıdır. Sarısı yağ ve lesitin içerir (emülgatör); beyazı protein köpüğü oluşturur. Krem şanti, beze, sufle; yumurta tekniğine dayanır. Oda sıcaklığındaki yumurta, daha iyi köpürür.',
          'Karamel, şekerin kontrollü yanmasıdır. Şeker, su ile eritilir; renk amber olunca ateşten alınır. Çok koyu, acı; çok açık, tatsız. Karamel, sıcakken akışkan, soğuyunca sertleşir. Tereyağı ve krema eklenirse, yumuşak karamel sosu olur.',
          'Fırın tatlılarında ölçü hassastır. Un, kabartma tozu, şeker ve yağ oranları; kekin kabarmasını ve dokusunu belirler. Fazla karıştırma, gluteni geliştirir ve sert kek yapar. Malzemeleri oda sıcaklığında hazırlamak, homojen karışım sağlar.',
          'Çikolata, eritme ve temperleme tekniği ister. Eritme, benmari veya mikrodalga (düşük güç); su teması çikolatayı bozar. Temperleme, parlaklık ve çıtırlık için yapılır. Ev mutfağında temperleme zor olabilir; kaliteli çikolata ve doğru eritme yeterlidir.',
        ],
      },
      {
        type: 'cards',
        title: 'Dört temel',
        columns: 2,
        items: [
          { icon: 'Candy', title: 'Şeker', body: 'Tat + yapı. Keyfî azaltma dokuyu bozar.' },
          { icon: 'Egg', title: 'Yumurta', body: 'Sarı emülgatör, beyaz köpük. Oda sıcaklığı.' },
          { icon: 'Flame', title: 'Karamel', body: 'Amber renk. Koyu = acı.' },
          { icon: 'CookingPot', title: 'Fırın', body: 'Ölçü hassas. Fazla karıştırma sertleştirir.' },
        ],
      },
    ],
  },

  {
    id: 'mutfak-planlama',
    title: 'Mutfak Planlama ve Verimlilik',
    kicker: 'Düzen · Akış · Temizlik',
    intro:
      'İyi mutfak, iyi düzenle başlar. Aleti doğru yerde tutmak, yemek süresini kısaltır.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Mutfak düzeni, iş akışına göre kurulur: yıkama, doğrama, pişirme, servis. Bu dört bölge, üçgen veya hat oluşturur. Buzdolabı, lavabo ve ocak arasındaki mesafe, hareketi belirler. Aletler, kullanıldıkları yere yakın olmalı.',
          'Mise en place (her şey yerli yerinde), pişirmeden önce hazırlıktır. Malzemeler doğranır, ölçülür, kaplara konur. Bu, pişirme sırasında panik ve hata azaltır. Profesyonel mutfağın temelidir; ev mutfağında da işe yarar.',
          'Temizlik, pişirme sırasında yapılır ("clean as you go"). Boş bekleyen tencereler yıkanır, tezgâh silinir. Bu, iş bitiminde büyük bir temizlik yükünü önler. Temiz tezgâh, güvenli ve verimli çalışma sağlar.',
          'Alet bakımı: bıçak keskin, tencere temiz, fırın düzenli. Kirli fırın, duman ve koku yapar. Bakımsız alet, performansı düşürür. Düzenli bakım, ekipmanın ömrünü uzatır ve yemek kalitesini artırır.',
          'Planlama: haftalık menü, alışveriş listesi, hazırlık sırası. Aynı malzemeyi birden fazla yemekte kullanmak, israfı azaltır. Artan malzeme, dondurulur veya başka yemeğe dönüşür. Mutfak, bir sistemdir; iyi sistem, iyi yemek üretir.',
        ],
      },
      {
        type: 'table',
        title: 'İş akışı',
        columns: [
          { key: 'bolge', label: 'Bölge' },
          { key: 'islev', label: 'İşlev' },
          { key: 'ipucu', label: 'İpucu' },
        ],
        rows: [
          { bolge: 'Yıkama', islev: 'Temizlik, hazırlık', ipucu: 'Lavabo yakın' },
          { bolge: 'Doğrama', islev: 'Kesme, ölçme', ipucu: 'Tezgâh geniş' },
          { bolge: 'Pişirme', islev: 'Ocak, fırın', ipucu: 'Alet yakın' },
          { bolge: 'Servis', islev: 'Tabak, sunum', ipucu: 'Akış kesintisiz' },
        ],
        note: 'Mise en place + clean as you go = sakin mutfak.',
      },
    ],
  },

  {
    id: 'icecek-kultur',
    title: 'İçecek Kültürü',
    kicker: 'Çay · Kahve · Fermente',
    intro:
      'İçecek, yemeğin tamamlayıcısıdır. Doğru sıcaklık ve demleme, karakteri belirler.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Türk çayı, demlikte demlenir. Su kaynar, çaydanlığa dökülür; 5-10 dakika demlenir. Çayın tazeliği ve su kalitesi, tadı belirler. Fazla demleme, acı ve buruk tat verir. Bardak, ince belli; sıcaklık, içimi etkiler.',
          'Kahve, üç değişkenin dengesidir: oran, öğütüm, sıcaklık. Türk kahvesi, ince öğütüm ve cezve ile pişirilir; köpük, düşük ateşte oluşur. Filtre kahve, 1:16 oran; 92-96 °C su. Espresso, 1:2 oran, 25-30 saniye. Her yöntem, farklı bir tat profili üretir.',
          'Fermente içecekler: kombucha, kefir, turşu suyu. Fermantasyon, probiyotik ve asidik tat sağlar. Hijyen kritiktir; kontaminasyon, bozulmaya yol açar. Evde fermantasyon, sabır ve temizlik ister. Şişeler, hava geçirmez ve steril olmalı.',
          'Soğuk içecekler: limonata, ayran, şalgam. Denge, ekşi-tuzlu-tatlı arasında kurulur. Buz, içeceği seyreltir; buz yerine soğutulmuş malzeme kullanmak, tadı korur. Sunum, taze ot veya meyve ile zenginleşir.',
          'İçecek servisi: sıcak içecek, önceden ısıtılmış fincan; soğuk içecek, soğutulmuş bardak. Sıcaklık, algılanan tadı etkiler. Basit bir detay, deneyimi büyük ölçüde değiştirir. İçecek, yemeğin sessiz tamamlayıcısıdır.',
        ],
      },
      {
        type: 'cards',
        title: 'Dört içecek',
        columns: 2,
        items: [
          { icon: 'Coffee', title: 'Çay', body: '5-10 dk demleme. Fazlası acı.' },
          { icon: 'Coffee', title: 'Kahve', body: 'Oran + öğütüm + sıcaklık. 1:16 filtre.' },
          { icon: 'Droplets', title: 'Fermente', body: 'Kombucha, kefir. Hijyen kritik.' },
          { icon: 'Snowflake', title: 'Soğuk', body: 'Buz seyreltir. Soğutulmuş malzeme.' },
        ],
      },
    ],
  },

  {
    id: 'sofra-adabi',
    title: 'Sofra Adabı ve Servis',
    kicker: 'Düzen · Sıra · Sohbet',
    intro:
      'Sofra, yemeğin sahnesidir. Düzen ve adap, hem saygı hem konfor sağlar.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Sofra düzeni: çatal solda, bıçak sağda (ağzı tabağa dönük), kaşık sağda. Bardak, bıçağın üst sağında. Peçete, çatalın solunda veya tabağın üstünde. Bu düzen, uluslararası standarttır; karışıklığı önler.',
          'Servis sırası: soğuk başlangıç, çorba, ana yemek, tatlı. Ancak günlük yemekte bu sıra esnektir. Önemli olan, yemeğin sıcak ve zamanında gelmesi. Misafir, en önemli kişi; servis ona göre yapılır.',
          'Çatal-bıçak kullanımı: bıçak sağ elde, çatal sol elde (Amerikan usulü) veya çatal sağ elde (Avrupa usulü). Yemek sırasında çatal-bıçak tabağa bırakılır; "bitirdim" işareti, ikisinin tabakta paralel durmasıdır. Ağız doluyken konuşulmaz.',
          'Sohbet, sofranın ruhudur. Yemek, iletişim için bir araçtır. Telefonu masaya koymamak, göz teması kurmak, dinlemek; sofrayı canlandırır. Ağır konular (siyaset, tartışma) yemek sırasında ertelenir. Sofra, bir araya gelme ritüelidir.',
          'Ev sahibi olarak: misafiri karşıla, içecek ikram et, yemeği açıkla. Misafir olarak: teşekkür et, tabağına aldığın kadarını bitir, övgüde bulun. Küçük nezaketler, sofra deneyimini unutulmaz kılar. Adap, kural değil, saygının dilidir.',
        ],
      },
      {
        type: 'table',
        title: 'Sofra düzeni',
        columns: [
          { key: 'parca', label: 'Parça' },
          { key: 'yer', label: 'Yer' },
          { key: 'not', label: 'Not' },
        ],
        rows: [
          { parca: 'Çatal', yer: 'Sol', not: 'Tabak yanı' },
          { parca: 'Bıçak', yer: 'Sağ', not: 'Ağzı tabağa dönük' },
          { parca: 'Kaşık', yer: 'Sağ', not: 'Bıçağın yanı' },
          { parca: 'Bardak', yer: 'Sağ üst', not: 'Bıçağın üstü' },
          { parca: 'Peçete', yer: 'Sol/üst', not: 'Çatal yanı' },
        ],
        note: 'Adap, kural değil, saygının dilidir.',
      },
    ],
  },
]
