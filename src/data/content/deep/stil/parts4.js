export const stilParts4 = [
  {
    id: 'takim-elbise',
    title: 'Takım Elbise: Kesim ve Terzi',
    kicker: 'İtalyan · İngiliz · Amerikan',
    intro:
      'Takım elbise, hazır alınan değil, uyarlanan bir kıyafettir. Terzi, satın almanın yarısıdır.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Üç ana kesim ekolü vardır: İtalyan (Napoli/Roma), İngiliz (Savile Row) ve Amerikan (ivy/sack). İtalyan kesim, yapılı omuz ve dar bel ile karakterizedir; hafif ve akıcıdır. İngiliz kesim, yapılı omuz, çift yırtmaç ve daha yapısal bir görünüm sunar. Amerikan kesim, daha rahat ve düz; günlük kullanıma uygundur.',
          'Omuz, ceketin en kritik noktasıdır. Omuz dikişi, omzun bittiği yerde olmalı; ne taşmalı ne de dar olmalı. Omuz, terzi tarafından büyük ölçüde düzeltilemez; bu yüzden doğru omuzla almak şarttır. Kol boyu, bilek kemiğini hafifçe geçmeli; gömlek manşeti görünmelidir.',
          'Ceket boyu, kalçayı kapatmalı; parmak uçlarına yakın olmalı. Kısa ceket, vücudu orantısız gösterir. Bel, doğal bel hizasında hafifçe daralmalı; çok dar, hareketi kısıtlar. Yırtmaç (vent): tek yırtmaç klasik, çift yırtmaç daha sportif ve hareketlidir. Yırtmaçsız, daha modern ve dar kesimlerde görülür.',
          'Pantolon: bel, doğal bel hizasında; paça, ayakkabıya hafifçe değmeli. "Break" (paçanın kırılması) miktarı zevke bağlıdır: tam break klasik, no break modern. Paça genişliği, vücut tipine göre; slim, dar; straight, düz; tapered, üstte geniş altta dar.',
          'Terzi düzeltmeleri: kol boyu, paça boyu, bel daraltma, gömlek daraltma. Bu küçük dokunuşlar, hazır bir takımı "sana ait" hâle getirir. Terziye gitmeden önce, ne istediğini bil; aynada hareket et, otur, kollarını kaldır. Konfor, şıklığın ön koşuludur.',
        ],
      },
      {
        type: 'table',
        title: 'Kesim ekolleri',
        columns: [
          { key: 'ekol', label: 'Ekol' },
          { key: 'omuz', label: 'Omuz' },
          { key: 'karakter', label: 'Karakter' },
        ],
        rows: [
          { ekol: 'İtalyan', omuz: 'Yapılı, hafif', karakter: 'Akıcı, dar bel' },
          { ekol: 'İngiliz', omuz: 'Yapılı, yapısal', karakter: 'Klasik, çift yırtmaç' },
          { ekol: 'Amerikan', omuz: 'Doğal, rahat', karakter: 'Düz, günlük' },
        ],
        note: 'Omuz düzeltilemez; doğru omuzla al, gerisini terzi halleder.',
      },
      {
        type: 'callout',
        tone: 'info',
        title: 'Terzi kontrolü',
        body:
          'Takımı almadan önce üç hareket yap: otur, kollarını öne uzat, kollarını yukarı kaldır. Ceket arkadan çekmiyorsa, omuz rahatsa ve bel hareketi kısıtlamıyorsa, doğru bedendir. Aynada hareketsiz durmak, yanıltıcıdır; kıyafet hareketle test edilir.',
      },
    ],
  },

  {
    id: 'gomlek-yaka',
    title: 'Gömlek ve Yaka Tipleri',
    kicker: 'Yaka · Kol · Kumaş',
    intro:
      'Gömlek, takımın zeminidir. Doğru yaka, yüzü çerçeveler; yanlış yaka, her şeyi bozar.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Yaka tipleri: düz yaka (point), yayvan yaka (spread), düğmeli yaka (button-down), çıtçıtlı yaka (pin collar) ve italyan yakası. Düz yaka, klasik ve güvenli; yayvan yaka, geniş yüz ve büyük düğüm için; düğmeli yaka, smart casual için; pin collar, resmî ve iddialı.',
          'Yaka boyutu, yüz ve kravat düğümüyle orantılı olmalı. Küçük yaka + büyük düğüm = uyumsuzluk. Geniş yaka + ince düğüm = boşluk. Yaka ucu, ceket yakasının altına girmeli; çok uzun yaka, dışarı taşar ve özensiz görünür.',
          'Kol boyu, bilek kemiğini hafifçe geçmeli; ceket kolundan 1-1,5 cm görünmeli. Manşet tipi: tek düğme (günlük), çift düğme (klasik), fransız manşet (kol düğmeli, resmî). Fransız manşet, kol düğmesi gerektirir; düğme takmayı unutmak, boşluk bırakır.',
          'Kumaş: poplin (pürüzsüz, resmî), oxford (dokulu, günlük), twill (dayanıklı, az kırışır), keten (yazlık, kırışır), flanel (kışlık, yumuşak). Beyaz ve açık mavi, en çok kullanılan renklerdir; desenli gömlek, daha rahat ortamlara uygundur.',
          'Gömlek bedeni: omuz dikişi doğru yerde, göğüs rahat ama bol değil, bel hafif daralmalı. Hazır gömlek, genellikle belde bol durur; daraltmak mümkündür. Gömlek pantolonun içine girdiğinde, bel çevresinde fazla kumaş birikmemeli. Doğru beden, hem konfor hem görünüm sağlar.',
        ],
      },
      {
        type: 'cards',
        title: 'Dört yaka',
        columns: 2,
        items: [
          { icon: 'Shirt', title: 'Düz', body: 'Klasik, güvenli. Her yüze uyar.' },
          { icon: 'Shirt', title: 'Yayvan', body: 'Geniş yüz, büyük düğüm. İddialı.' },
          { icon: 'Shirt', title: 'Düğmeli', body: 'Smart casual. Rahat.' },
          { icon: 'Shirt', title: 'Fransız manşet', body: 'Kol düğmeli, resmî. Düğmeyi unutma.' },
        ],
      },
    ],
  },

  {
    id: 'kravat-dugum',
    title: 'Kravat ve Düğüm',
    kicker: 'Genişlik · Düğüm · Uzunluk',
    intro:
      'Kravat, takımın imzasıdır. Doğru genişlik ve düğüm, yüz ve yaka ile uyum içinde olmalı.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Kravat genişliği, ceket yaka genişliğiyle orantılı olmalı. Dar yaka + dar kravat; geniş yaka + geniş kravat. Genel kural: 7-9 cm arası, çoğu durumda güvenli. Çok dar kravat, moda; çok geniş, eski görünür.',
          'Düğüm tipleri: four-in-hand (basit, hafif asimetrik, çoğu yaka için), half-Windsor (simetrik, orta boy), Windsor (büyük, simetrik, geniş yaka için), Pratt (ters, orta boy). Four-in-hand, en yaygın ve pratiktir; hemen her yakaya uyar.',
          'Kravat uzunluğu: kemer tokasının hemen üstünde veya ortasında bitmeli. Çok kısa, amatör; çok uzun, özensiz görünür. Uzunluk, boy ve gövde ile ayarlanır; düğümü sıkılaştırarak veya gevşeterek değil, kravatın arkasını doğru hizalayarak.',
          'Kravat malzemesi: ipek (parlak, resmî), yün (mat, kışlık), polyester (ucuz, dayanıklı ama kalitesiz görünür). İpek kravat, düğümü düzgün tutar ve ışığı yansıtır. Desen: düz renk (güvenli), çizgili (klasik), puanlı (sportif), ekose (dikkatli). Tek iddialı desen kuralı burada da geçerli.',
          'Kravat bakımı: kullandıktan sonra çöz, askıya al; düğümü açık bırakmak, kumaşı yorar. Leke varsa, kuru temizleme. Ütülemek gerekirse, düşük ısı ve bez arasından. Kravatı sıkı bağlayıp çıkarmamak, kumaşı ve dikişi zorlar.',
        ],
      },
      {
        type: 'table',
        title: 'Düğüm seçimi',
        columns: [
          { key: 'dugum', label: 'Düğüm' },
          { key: 'boyut', label: 'Boyut' },
          { key: 'yaka', label: 'Uygun yaka' },
        ],
        rows: [
          { dugum: 'Four-in-hand', boyut: 'Küçük-orta', yaka: 'Düz, düğmeli' },
          { dugum: 'Half-Windsor', boyut: 'Orta', yaka: 'Yayvan' },
          { dugum: 'Windsor', boyut: 'Büyük', yaka: 'Geniş yayvan' },
          { dugum: 'Pratt', boyut: 'Orta', yaka: 'Çoğu yaka' },
        ],
        note: 'Kravat ucu, kemer tokasının üstünde bitmeli.',
      },
    ],
  },

  {
    id: 'gunluk-stil',
    title: 'Günlük Stil: Smart Casual',
    kicker: 'Denim · Chino · Loafer',
    intro:
      'Smart casual, en zor stildir: ne çok resmî ne çok rahat. Denge, parçaların kalitesinde ve uyumunda.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Smart casual\'ın temeli, temiz ve yapılı parçalardır. Koyu denim (raw veya koyu yıkama), chino pantolon, düz tişört, gömlek, hafif ceket (blazer), loafer veya deri sneaker. Spor ayakkabı ve eşofman, smart casual\'a girmez; ama temiz bir deri sneaker girer.',
          'Renk paleti: lacivert, gri, bej, beyaz, zeytin yeşili. Bu renkler birbiriyle kolayca kombinlenir. Desenli parça (çizgili gömlek, ekose ceket) tek başına kullanılmalı; gerisi düz olmalı. Aşırı renk ve desen, "smart" kısmını kaybettirir.',
          'Katmanlama, smart casual\'ın anahtarıdır. Tişört + gömlek + blazer; ya da gömlek + merino kazak. Katmanlar, farklı sıcaklıklarda ve ortamlarda uyum sağlar. Katman sayısı arttıkça, renk uyumu daha kritik olur.',
          'Ayakkabı: loafer (deri, rahat), deri sneaker (temiz, minimal), chelsea bot (kışlık). Spor ayakkabı, sadece çok rahat ortamlarda. Ayakkabının temizliği, smart casual\'ın görünmez kuralıdır; kirli ayakkabı, tüm kombinasyonu bozar.',
          'Aksesuar: sade saat, deri kemer, minimal çanta. Fazla aksesuar, "casual" kısmını abartır. Smart casual, "özenli ama rahat" demektir; ne pijama ne takım. Ayna karşısında "bir parça fazla mı?" diye sor; cevap genellikle evetse, çıkar.',
        ],
      },
      {
        type: 'cards',
        title: 'Dört parça',
        columns: 2,
        items: [
          { icon: 'Shirt', title: 'Üst', body: 'Tişört, gömlek, merino kazak. Temiz ve yapılı.' },
          { icon: 'Layers', title: 'Alt', body: 'Koyu denim, chino. Düz kesim.' },
          { icon: 'Footprints', title: 'Ayakkabı', body: 'Loafer, deri sneaker. Temiz olmalı.' },
          { icon: 'Watch', title: 'Aksesuar', body: 'Sade saat, deri kemer. Fazlası bozar.' },
        ],
      },
    ],
  },

  {
    id: 'bakim-rutini',
    title: 'Kişisel Bakım Rutini',
    kicker: 'Cilt · Saç · Tırnak',
    intro:
      'Bakım, gösteriş değil, temizlik ve sağlıktır. Basit bir rutin, büyük fark yaratır.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Cilt bakımı üç adımdır: temizleme, nemlendirme, güneş koruma. Sabah ve akşam temizleyici; ardından nemlendirici. Sabah, güneş koruyucu (SPF 30+) eklenir. Cilt tipi (kuru, yağlı, karma) ürün seçimini belirler; herkes için tek ürün yoktur.',
          'Tıraş, cilt bakımının parçasıdır. Tıraş öncesi ılık su ve jel/krem; tıraş sonrası nemlendirici ve alkolsüz tonik. Keskin jilet, kırmızı noktaları azaltır. Tıraş sonrası yanma, yanlış teknik veya tahriş işaretidir; alkol bazlı ürünler kurutur.',
          'Saç bakımı: saç tipine uygun şampuan, haftada 2-3 yıkama. Her gün yıkamak, saçı kurutabilir. Saç kremi, uzun saçta gereklidir; kısa saçta şart değil. Saç şekillendirici (pomad, wax, krem), az miktarda ve saça değil, parmaklara uygulanır.',
          'Tırnak bakımı: düzenli kesim, temizlik, nemlendirme. Tırnak eti, kesilmez; itilir. Tırnakların temizliği, el sıkışmada ilk fark edilen detaydır. El kremi, özellikle kışın, çatlamayı önler.',
          'Uyku, su ve beslenme, bakımın görünmez parçasıdır. Yetersiz uyku, ciltte solukluk ve göz altı morluğu yapar. Su, cilt nemini destekler. İşlenmiş şeker, ciltte iltihap ve sivilceyi artırabilir. En pahalı krem, kötü uykuyu telafi etmez.',
        ],
      },
      {
        type: 'table',
        title: 'Günlük rutin',
        columns: [
          { key: 'zaman', label: 'Zaman' },
          { key: 'adim', label: 'Adım' },
          { key: 'not', label: 'Not' },
        ],
        rows: [
          { zaman: 'Sabah', adim: 'Temizle + nemlendir + SPF', not: 'Güneş koruma atlanmaz' },
          { zaman: 'Akşam', adim: 'Temizle + nemlendir', not: 'Gün kirini al' },
          { zaman: 'Haftalık', adim: 'Tırnak, saç', not: 'Düzenli bakım' },
          { zaman: 'Günlük', adim: 'Su, uyku', not: 'Görünmez temel' },
        ],
        note: 'Basit ve düzenli, pahalı ve düzensizden iyidir.',
      },
    ],
  },

  {
    id: 'imaj-iletisim',
    title: 'İmaj ve İletişim',
    kicker: 'Duruş · Ses · İzlenim',
    intro:
      'Kıyafet kapıyı açar; duruş, ses ve davranış içeri girer. İlk izlenim, saniyeler içinde oluşur.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'İlk izlenim, ilk 7 saniyede oluşur ve büyük ölçüde görsel ipuçlarına dayanır: duruş, yüz ifadesi, göz teması, kıyafet. Bu, adil değil ama gerçektir. İyi haber: bu ipuçlarının çoğu kontrol edilebilir.',
          'Duruş, özgüvenin en güçlü göstergesidir. Dik omuz, açık göğüs, rahat kollar. Kambur duruş, kapalı kol, aşağı bakış; çekingenlik sinyali verir. Duruş, sadece görünüm değil, nefes ve ses kalitesini de etkiler.',
          'Göz teması, güvenin temelidir. Çok az göz teması, kaçamak; çok fazla, agresif. Doğal aralık: konuşurken yüzde 50, dinlerken yüzde 70. Göz temasını kırmak için yana değil, hafif aşağıya bak; bu, düşünme sinyali verir.',
          'Ses: hız, ton, hacim. Hızlı konuşma, heyecan veya güvensizlik; çok yavaş, sıkıcı. Ton, düzse monoton; aşırı yükselirse yapay. Hacim, ortama göre ayarlanır; çok alçak, güvensiz; çok yüksek, baskıcı. Ses kaydı alıp dinlemek, en dürüst geri bildirimdir.',
          'Kıyafet, iletişimin sessiz parçasıdır. Temiz, ütülü, bedene uygun; ortama uygun. Aşırı iddialı kıyafet, dikkat çeker ama mesajı gölgeleyebilir. Amaç, "bak bana" değil, "beni dinle" demektir. İmaj, içerikle uyumlu olduğunda güçlüdür.',
        ],
      },
      {
        type: 'cards',
        title: 'Dört sinyal',
        columns: 2,
        items: [
          { icon: 'User', title: 'Duruş', body: 'Dik omuz, açık göğüs. Özgüven ve nefes.' },
          { icon: 'Eye', title: 'Göz teması', body: 'Konuşurken yüzde 50, dinlerken yüzde 70.' },
          { icon: 'Mic', title: 'Ses', body: 'Hız, ton, hacim. Kayıt al, dinle.' },
          { icon: 'Shirt', title: 'Kıyafet', body: 'Temiz, uygun. Dikkat çekme, dinlet.' },
        ],
      },
      {
        type: 'callout',
        tone: 'info',
        title: 'İçerik kraldır',
        body:
          'İmaj kapıyı açar ama içeriği taşımaz. Boş bir konuşma, iyi bir takımla bile inandırıcı olmaz. Önce bilgi ve hazırlık, sonra sunum. İmaj, içeriğin ambalajıdır; ambalaj iyi ama içerik boşsa, hayal kırıklığı büyür.',
      },
    ],
  },

  {
    id: 'alisveris-stratejisi',
    title: 'Alışveriş Stratejisi',
    kicker: 'Bütçe · Kalite · Zaman',
    intro:
      'İyi gardırop, çok alışverişle değil, doğru alışverişle kurulur. Az ve öz, her zaman kazanır.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Temel parçalarla başla: lacivert takım, beyaz gömlek, koyu denim, gri chino, deri ayakkabı, sade saat. Bu altı parça, çok sayıda kombinasyon üretir. Önce temel, sonra "karakter" parçaları. Ters sıra, gardırobu dağınık ve kullanışsız yapar.',
          'Kalite, fiyat etiketi değildir. Dikiş kalitesi, kumaş içeriği, astar ve düğme; kalitenin göstergeleridir. El dikişi, makine dikişinden dayanıklıdır. Kumaş etiketi (yün, pamuk, keten) sentetik karışımdan daha uzun ömürlüdür. Ucuz ama kaliteli, pahalı ama kötüden iyidir.',
          'Bütçe: gardıroba yıllık gelirin belirli bir yüzdesini ayır. Tek seferde büyük alışveriş yerine, kademeli ve planlı. İndirim dönemleri, temel parçalar için fırsattır; ama dürtüsel alışverişe dönüşmemeli. Liste ile git, listede olmayanı almamaya çalış.',
          'Deneme, alışverişin şartıdır. Bedenler markaya göre değişir; etiket değil, uyum önemlidir. Aynada hareket et, otur, kollarını kaldır. Işık, renk algısını etkiler; mümkünse doğal ışıkta bak. Online alışverişte iade koşullarını kontrol et.',
          'Sürdürülebilirlik: az al, iyi al, uzun kullan. Hızlı moda, ucuz ama kısa ömürlüdür; toplam maliyeti yüksektir. Klasik parçalar, yıllarca modası geçmeden kullanılır. Gardırop, bir yatırımdır; enflasyona karşı da bir tür koruma. Kaliteli parça, ikinci el değerini de korur.',
        ],
      },
      {
        type: 'table',
        title: 'Temel gardırop',
        columns: [
          { key: 'parca', label: 'Parça' },
          { key: 'renk', label: 'Renk' },
          { key: 'oncelik', label: 'Öncelik' },
        ],
        rows: [
          { parca: 'Takım', renk: 'Lacivert', oncelik: '1' },
          { parca: 'Gömlek', renk: 'Beyaz', oncelik: '1' },
          { parca: 'Denim', renk: 'Koyu', oncelik: '2' },
          { parca: 'Chino', renk: 'Gri/bej', oncelik: '2' },
          { parca: 'Ayakkabı', renk: 'Kahve/siyah', oncelik: '1' },
          { parca: 'Saat', renk: 'Sade', oncelik: '2' },
        ],
        note: 'Önce temel, sonra karakter. Ters sıra dağınıklık üretir.',
      },
    ],
  },

  {
    id: 'mevsim-gecis',
    title: 'Mevsim Geçişi ve Katmanlama',
    kicker: 'İlkbahar · Sonbahar · Kış',
    intro:
      'Mevsim geçişi, gardırobun en zor dönemidir. Katmanlama, tek kıyafetle farklı sıcaklıklara uyum sağlar.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Katmanlama üç seviyeden oluşur: taban (base), orta (mid) ve dış (outer). Taban, teri yönetir (merino, teknik kumaş); orta, ısı yalıtımı sağlar (kazak, fleece); dış, rüzgâr ve suyu engeller (ceket, parka). Her katman, farklı bir işlev görür.',
          'İlkbahar/sonbahar, ince katmanlar gerektirir: tişört + gömlek + hafif ceket. Sıcaklık değişince, bir katman çıkarılır veya eklenir. Bu esneklik, tek kalın kıyafetten daha kullanışlıdır. Renk uyumu, katman sayısı arttıkça daha önemli olur.',
          'Kış: taban (termal), orta (yün kazak), dış (palto/parka). Palto, takım üzerine giyilebilir; parka, daha sportif. Bere, atkı, eldiven; ısı kaybını azaltır. Ayakkabı, su geçirmez ve kaymaz tabanlı olmalı. Kışın katman, hem ısı hem stil sağlar.',
          'Yaz: hafif, nefes alan kumaşlar (keten, pamuk, hafif yün). Açık renkler, güneşi yansıtır. Şapka ve güneş gözlüğü, hem koruma hem stil. Katmanlama yazın da mümkündür: ince gömlek + hafif keten ceket, akşam serinliği için.',
          'Geçiş döneminde, hava tahminini takip et. Sabah serin, öğlen sıcak olabilir; katmanlı giyin. Araba veya çantada ince bir ceket bulundurmak, pratik bir çözümdür. Mevsim geçişi, gardırobu esnek kullanma becerisidir.',
        ],
      },
      {
        type: 'cards',
        title: 'Üç katman',
        columns: 2,
        items: [
          { icon: 'Layers', title: 'Taban', body: 'Merino, teknik. Teri yönetir.' },
          { icon: 'Thermometer', title: 'Orta', body: 'Kazak, fleece. Isı yalıtımı.' },
          { icon: 'Wind', title: 'Dış', body: 'Ceket, parka. Rüzgâr ve su.' },
          { icon: 'Sun', title: 'Yaz', body: 'Keten, pamuk, açık renk. Nefes ve yansıma.' },
        ],
      },
    ],
  },
]
