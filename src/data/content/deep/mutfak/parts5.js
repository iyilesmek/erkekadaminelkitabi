export const mutfakParts5 = [
  {
    id: 'turk-mutfagi',
    title: 'Türk Mutfağı: Bölgesel Harita',
    kicker: 'Ege · Karadeniz · Güneydoğu',
    intro:
      'Türk mutfağı tek bir yemek listesi değil, coğrafyanın haritasıdır. Bölge, malzemeyi ve tekniği belirler.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Ege mutfağı, zeytinyağı, ot ve deniz ürünleri üzerine kuruludur. Zeytinyağlılar, enginar, börülce ve ot yemekleri öne çıkar. Pişirme hafiftir; malzemenin kendi tadı korunur. Ege, "az pişir, çok tat" felsefesinin mutfağıdır.',
          'Karadeniz mutfağı, mısır unu, hamsi ve tereyağıyla tanınır. Nemli iklim, mısır ve yeşillik yetiştirir. Hamsi, onlarca farklı yemekte kullanılır: buğulama, pilav, ekmek. Karadeniz, kıtlıktan doğan yaratıcılığın mutfağıdır.',
          'Güneydoğu mutfağı, baharat, kuzu eti ve bulgur üzerine kuruludur. Acı biber, isot ve sumak; yemeğin karakteridir. Kebap çeşitleri, lahmacun ve içli köfte bu bölgenin imzasıdır. Ateş ve baharat, bu mutfağın iki sütunudur.',
          'İç Anadolu mutfağı, tahıl ve hamur işi ağırlıklıdır. Mantı, erişte, gözleme ve tandır; buğdayın hikâyesidir. Kışlık hazırlık (kuruluk, turşu, tarhana) bu coğrafyanın zorunluluğudur. Saklama kültürü, Anadolu mutfağının görünmez temelidir.',
          'Akdeniz ve Doğu Anadolu, kendi iklimlerinin ürünlerini işler. Akdeniz: narenciye, taze balık, sebze. Doğu: et, süt ürünleri, ot ve tereyağı. Bu çeşitlilik, tek bir "Türk mutfağı" tanımını zorlaştırır; doğru tanım, bölgesel mozaiktir.',
        ],
      },
      {
        type: 'table',
        title: 'Bölge ve imza',
        columns: [
          { key: 'bolge', label: 'Bölge' },
          { key: 'malzeme', label: 'Ana malzeme' },
          { key: 'imza', label: 'İmza yemek' },
        ],
        rows: [
          { bolge: 'Ege', malzeme: 'Zeytinyağı, ot', imza: 'Zeytinyağlı, enginar' },
          { bolge: 'Karadeniz', malzeme: 'Mısır, hamsi', imza: 'Hamsili pilav' },
          { bolge: 'Güneydoğu', malzeme: 'Bulgur, isot', imza: 'Kebap, lahmacun' },
          { bolge: 'İç Anadolu', malzeme: 'Buğday, et', imza: 'Mantı, tandır' },
          { bolge: 'Akdeniz', malzeme: 'Balık, narenciye', imza: 'Izgara balık' },
        ],
        note: 'Türk mutfağı bir mozaiktir; bölge, malzemeyi ve tekniği belirler.',
      },
    ],
  },

  {
    id: 'fermantasyon',
    title: 'Fermantasyon ve Turşu',
    kicker: 'Laktik · Tuz · Zaman',
    intro:
      'Fermantasyon, bozulma değil kontrollü dönüşümdür. Tuz ve zaman, iki temel değişkendir.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Laktik fermantasyon, bakterilerin şekeri laktik aside dönüştürmesidir. Asit, zararlı bakterileri baskılar ve ürüne ekşilik verir. Turşu, kimchi, lahana turşusu (sauerkraut) bu yöntemle yapılır. Fermantasyon, buzdolabından önceki saklama teknolojisidir.',
          'Tuz oranı, fermantasyonun güvenliğidir. Sebze ağırlığının yüzde 2-3 tuzu, doğru aralıktır. Az tuz, bozulmaya; çok tuz, fermantasyonu durdurmaya yol açar. Tuz, suyunu bırakması için de gereklidir. Ölçü, tahmin değil, tartı işidir.',
          'Ortam: havasız, karanlık ve serin. Laktik bakteriler oksijensiz çalışır; hava teması küf üretir. Sebzeler, suyun altında kalmalıdır. Ağırlık veya kapak, bu teması engeller. Sıcaklık 18-22 derece ideal, buzdolabı süreci yavaşlatır.',
          'Zaman, tada göre ayarlanır. 3-7 gün hafif ekşi, 2-4 hafta belirgin ekşi. Her gün tat kontrolü yapılır. Kabarcık ve bulanıklık normaldir; küf (yüzeyde tüylü) değildir. Küf görülürse, ürün atılır; "üstünü alırım" güvenli değildir.',
          'Ekşi maya ekmeği de bir fermantasyondur. Yabani maya ve laktik bakteri, un ve suda doğal olarak gelişir. Starter kültür, her hafta beslenir. Ekşi maya, daha uzun fermantasyon ve daha derin aroma verir. Sabır, bu ekmeğin tek sırrıdır.',
        ],
      },
      {
        type: 'cards',
        title: 'Dört kural',
        columns: 2,
        items: [
          { icon: 'Scale', title: 'Tuz', body: 'Yüzde 2-3. Tartıyla, tahminle değil.' },
          { icon: 'Droplets', title: 'Havasız', body: 'Sebze suyun altında. Oksijen küf yapar.' },
          { icon: 'Timer', title: 'Zaman', body: '3-7 gün hafif, 2-4 hafta belirgin.' },
          { icon: 'Eye', title: 'Kontrol', body: 'Kabarcık normal, tüylü küf değil.' },
        ],
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'Küf kuralı',
        body:
          'Yüzeyde tüylü, renkli küf varsa ürün atılır. Küfün görünen kısmı, misel denilen görünmez köklerin yalnızca bir parçasıdır. "Üstünü alıp devam ederim" yaklaşımı, toksin riski taşır. Fermantasyonda şüphe varsa, ürün çöpe gider.',
      },
    ],
  },

  {
    id: 'kahvalti-kulturu',
    title: 'Kahvaltı Kültürü',
    kicker: 'Serpme · Denge · Ritüel',
    intro:
      'Türk kahvaltısı bir öğün değil, bir sofradır. Denge, çeşitlilik ve paylaşım esastır.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Serpme kahvaltı, çok sayıda küçük tabaktan oluşur: peynir, zeytin, domates, salatalık, yumurta, bal, kaymak, börek, ekmek. Amaç doymak değil, tatları bir arada deneyimlemektir. Çeşitlilik, sofranın zenginliğidir; israf ise değil.',
          'Denge: tuzlu (peynir, zeytin), tatlı (bal, reçel), ekşi (domates), yağlı (tereyağı, kaymak) ve taze (yeşillik). Bu beş tat, sofrayı tamamlar. Tek bir tada yüklenmek, damağı yorar. Denge, kahvaltının görünmez kuralıdır.',
          'Yumurta, kahvaltının protein kaynağıdır. Menemen, omlet, haşlanmış veya sahanda. Menemen, düşük ateşte ve sürekli karıştırarak yapılır; yüksek ateş, yumurtayı lastikleştirir. Domates suyu çekmeden yumurta eklenmez.',
          'Çay, kahvaltının ritmidir. Demlik çayı, 5-10 dakika demlenir; fazlası acı olur. İnce belli bardak, sıcaklığı dengeler. Kahve, kahvaltı sonrası tercih edilir. İçecek, sofranın temposunu belirler.',
          'Kahvaltı bir ritüeldir; aceleyle yenmez. Hafta sonu kahvaltısı, ailenin bir araya geldiği zamandır. Telefonsuz sofra, sohbeti canlandırır. Yemek, ilişkiyi besler. Bu yüzden kahvaltı, mutfağın en sosyal öğünüdür.',
        ],
      },
      {
        type: 'table',
        title: 'Sofra dengesi',
        columns: [
          { key: 'tat', label: 'Tat' },
          { key: 'ornek', label: 'Örnek' },
          { key: 'rol', label: 'Rol' },
        ],
        rows: [
          { tat: 'Tuzlu', ornek: 'Peynir, zeytin', rol: 'Ana lezzet' },
          { tat: 'Tatlı', ornek: 'Bal, reçel', rol: 'Denge' },
          { tat: 'Ekşi', ornek: 'Domates', rol: 'Tazelik' },
          { tat: 'Yağlı', ornek: 'Tereyağı, kaymak', rol: 'Doygunluk' },
          { tat: 'Taze', ornek: 'Yeşillik', rol: 'Ferahlık' },
        ],
        note: 'Beş tat bir arada; tek tada yüklenme.',
      },
    ],
  },

  {
    id: 'saklama',
    title: 'Gıda Saklama ve Konserve',
    kicker: 'Kurutma · Tuzlama · Vakum',
    intro:
      'Saklama, bolluk zamanını kıtlık zamanına taşımaktır. Doğru yöntem, gıdanın ömrünü katlar.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Kurutma, suyu uzaklaştırarak bakteri üremesini durdurur. Güneşte, fırında veya kurutucuda yapılır. Sebze, meyve ve et kurutulabilir. Nem oranı düşük olmalıdır; nemli kalan ürün küflenir. Kurutma, en eski saklama yöntemidir.',
          'Tuzlama, ozmoz yoluyla suyu çeker ve bakteri üremesini engeller. Et, balık ve sebze tuzlanabilir. Tuz oranı ve süre, ürüne göre değişir. Yetersiz tuz, bozulmaya yol açar. Tuzlama, fermantasyonla birlikte de kullanılır.',
          'Konserve, ısı ile sterilizasyondur. Kaynar su banyosu (asitli gıdalar) veya düdüklü tencere (düşük asitli gıdalar) kullanılır. Kapak ve kavanoz steril olmalıdır. Yanlış konserve, botulizm riski taşır; bu ölümcül olabilir. Düşük asitli gıdalarda basınçlı konserve şarttır.',
          'Dondurma, en pratik yöntemdir. -18 derece ve altı, bakteri üremesini durdurur ama öldürmez. Çözündükten sonra hızla tüketilmelidir. Tekrar dondurma, kaliteyi ve güvenliği bozar. Etiketleme ve tarih, dondurucunun disiplinidir.',
          'Vakum, oksijeni uzaklaştırır. Oksijen, yağ oksidasyonu ve bakteri üremesini hızlandırır. Vakumlu paket, buzdolabında ve dondurucuda ömrü uzatır. Ancak vakum, botulizm riskini artırabilir; oksijensiz ortam bu bakteriyi besler. Vakumlu ürün, mutlaka soğuk zincirde tutulur.',
        ],
      },
      {
        type: 'cards',
        title: 'Dört yöntem',
        columns: 2,
        items: [
          { icon: 'Sun', title: 'Kurutma', body: 'Su uzaklaşır. Nem kritik.' },
          { icon: 'Scale', title: 'Tuzlama', body: 'Ozmoz. Yetersiz tuz bozar.' },
          { icon: 'Soup', title: 'Konserve', body: 'Isı. Düşük asitte basınç şart.' },
          { icon: 'Snowflake', title: 'Dondurma', body: '-18 °C. Tekrar dondurma yok.' },
        ],
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'Botulizm',
        body:
          'Clostridium botulinum, oksijensiz ortamda ürer ve ölümcül toksin üretir. Evde yapılan düşük asitli konserve (fasulye, et, mısır) basınçlı tencerede yapılmalıdır. Şişmiş kapak, bulanık sıvı veya tuhaf koku, ürünün atılması için yeterlidir. Tadına bakmak bile tehlikelidir.',
      },
    ],
  },

  {
    id: 'menu-planlama',
    title: 'Menü Planlama',
    kicker: 'Akış · Denge · Mevsim',
    intro:
      'Menü, yemeklerin sırası ve dengesidir. İyi menü, damağı yormadan doyurur.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Menü akışı, hafiften ağıra doğru ilerler. Soğuk başlangıç, çorba, ana yemek, tatlı. Ancak günlük yemekte bu sıra esnektir. Önemli olan, tat yoğunluğunun artarak gitmesidir. Ağır başlangıç, ana yemeği gölgeler.',
          'Denge: bir menüde tek bir baskın tat olmalıdır. Ana yemek et ise, başlangıç sebze; tatlı meyve olabilir. Aynı tatta üç yemek, damağı köreltir. Kontrast, menünün anahtarıdır.',
          'Mevsim, menünün pusulasıdır. Yazın hafif ve sulu, kışın doyurucu ve sıcak. Mevsiminde malzeme, hem daha lezzetli hem daha ucuzdur. Menü, mevsimi takip ettiğinde kendiliğinden dengelenir.',
          'Misafir sayısı ve mutfak kapasitesi, menüyü belirler. Çok çeşit yerine, az ama iyi yapılmış yemek. Aynı anda fırında ve ocakta tıkanmamak için pişirme sırası planlanır. Menü, bir lojistik planıdır.',
          'Alışveriş listesi, menüden doğar. Malzeme, yemek sırasına göre gruplanır. Eksik malzeme, servis sırasında panik yaratır. Menü yazılı olursa, alışveriş ve hazırlık da yazılı olur. Kâğıt, hafızadan güvenilirdir.',
        ],
      },
      {
        type: 'table',
        title: 'Örnek akış',
        columns: [
          { key: 'sira', label: 'Sıra' },
          { key: 'yemek', label: 'Yemek' },
          { key: 'islev', label: 'İşlev' },
        ],
        rows: [
          { sira: '1', yemek: 'Soğuk başlangıç', islev: 'İştah aç' },
          { sira: '2', yemek: 'Çorba', islev: 'Isıt, hazırla' },
          { sira: '3', yemek: 'Ana yemek', islev: 'Doyur' },
          { sira: '4', yemek: 'Tatlı', islev: 'Kapat' },
        ],
        note: 'Tat yoğunluğu artarak gitmeli; ağır başlangıç ana yemeği gölgeler.',
      },
    ],
  },

  {
    id: 'pisirme-hata',
    title: 'Sık Yapılan Pişirme Hataları',
    kicker: 'Isı · Tuz · Zaman',
    intro:
      'Yemek bozulmaz; ısı, tuz ve zaman yanlış yönetilir. Hatalar öngörülebilir.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Tava soğukken yemek koymak, en yaygın hatadır. Soğuk tava, eti buhara boğar, kızartmaz. Tava, yağ ile birlikte iyice ısınmalıdır. Damla su tavada dans ediyorsa, sıcaklık yeterlidir. Sıcak tava, Maillard reaksiyonunun kapısıdır.',
          'Tuzu sona bırakmak, lezzeti kaçırır. Tuz, pişirme sırasında malzemeye işler; sonradan eklenen tuz yüzeyde kalır. Ancak redüksiyon yapılacaksa, tuz sona bırakılır. Tuzlama zamanı, yemeğe göre değişir.',
          'Aşırı karıştırma, kızarmayı engeller. Sebze tavada sürekli karıştırılırsa, yüzeyi kızarmaz. Altın rengi alana kadar beklemek gerekir. Sabır, karamelizasyonun anahtarıdır.',
          'Kapağı sık açmak, ısıyı kaçırır. Fırın veya tencere kapağı her açıldığında, sıcaklık düşer ve pişme uzar. Cam kapak veya fırın ışığı, açmadan kontrol sağlar. Merak, yemeğin düşmanıdır.',
          'Sosu erken tuzlamak ve uzun süre kaynatmak, tuzu yoğunlaştırır. Redüksiyon sonrası tuz ayarı yapılmalıdır. Aynı şekilde, sosu çok kaynatmak, aromayı uçurur. Hafif fokurdama, sosun dostudur.',
        ],
      },
      {
        type: 'cards',
        title: 'Dört hata',
        columns: 2,
        items: [
          { icon: 'Flame', title: 'Soğuk tava', body: 'Buhar, kızarma yok. Önce ısıt.' },
          { icon: 'Scale', title: 'Geç tuz', body: 'Pişirirken tuzla; redüksiyonda sonra.' },
          { icon: 'RotateCcw', title: 'Çok karıştırma', body: 'Kızarmayı engeller. Bekle.' },
          { icon: 'Eye', title: 'Kapak açma', body: 'Isı kaçar. Cam kapak kullan.' },
        ],
      },
    ],
  },

  {
    id: 'mutfak-ekonomi',
    title: 'Mutfakta Ekonomi',
    kicker: 'İsraf · Plan · Verim',
    intro:
      'İyi mutfak, pahalı malzeme değil, akıllı kullanımdır. İsraf, görünmez giderdir.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'İsraf, en büyük mutfak gideridir. Alınıp atılan sebze, bozulan süt, bayatlayan ekmek. Haftalık plan ve liste, israfın büyük kısmını önler. Buzdolabını düzenli kontrol etmek, son kullanma tarihini takip etmek gerekir.',
          'Ucuz protein kaynakları: baklagil, yumurta, tavuk but, hamsi. Bunlar, pahalı kesimler kadar besleyicidir. Doğru baharat ve teknik, ucuz malzemeyi lezzetli yapar. Ekonomi, lezzetten ödün vermek değildir.',
          'Bütün hayvan kullanımı (nose to tail), israfı azaltır. Kemikten stok, etten yemek, yağdan kızartma. Bu yaklaşım, hem ekonomik hem sürdürülebilirdir. Klasik mutfak, zaten bu mantıkla doğmuştur.',
          'Mevsiminde almak, hem ucuz hem lezzetlidir. Serada yetişen domates, yaz domatesinin tadını vermez. Mevsimsel alışveriş, bütçeyi ve damağı birlikte korur. Pazar, marketten daha taze ve ucuz olabilir.',
          'Toplu pişirme ve dondurma, zaman ve para kazandırır. Büyük tencere, porsiyonlanıp dondurulur. Ancak her yemek dondurmaya uygun değildir; patates ve makarna dokusunu kaybeder. Plan, yemeğe göre yapılır.',
        ],
      },
      {
        type: 'table',
        title: 'Ekonomi taktikleri',
        columns: [
          { key: 'taktik', label: 'Taktik' },
          { key: 'etki', label: 'Etki' },
        ],
        rows: [
          { taktik: 'Haftalık plan', etki: 'İsraf azalır' },
          { taktik: 'Ucuz protein', etki: 'Bütçe korunur' },
          { taktik: 'Bütün kullanım', etki: 'Stok + yemek' },
          { taktik: 'Mevsim', etki: 'Lezzet + fiyat' },
          { taktik: 'Toplu pişirme', etki: 'Zaman tasarrufu' },
        ],
        note: 'Ekonomi, lezzetten ödün vermek değil; akıllı kullanımdır.',
      },
    ],
  },
]
