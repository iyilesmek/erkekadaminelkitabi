export const topicsExtra10 = {
  'adas-sürücü-asistanlari': {
    slug: 'adas-sürücü-asistanlari',
    title: 'Sürücü Asistanları: Yardım mı, Rehavet mi?',
    eyebrow: 'Teknoloji · 01',
    intro:
      'Modern araçlar, şerit takibi, acil fren ve adaptif hız sabitleyici gibi sistemlerle gelir. Ancak bu sistemler, sürücünün yerini almaz. Bu modül, asistanların sınırlarını anlatır.',
    meta: {
      short: 'ADAS sistemleri ve sınırları',
      summary:
        'Şerit takibi, acil fren, adaptif hız sabitleyici nasıl çalışır, nerede yetersiz kalır? Asistanların gerçek yetenekleri.',
      category: 'Teknoloji',
      minutes: 9,
      level: 'Orta',
      accent: '#38bdf8',
      icon: 'Cpu',
    },
    sections: [
      {
        type: 'text',
        title: 'Asistan ne yapar?',
        body: [
          'Sürücü asistanları, sürüşü kolaylaştırmak ve güvenliği artırmak için tasarlanır. Şerit takibi, direksiyona hafif müdahale eder; adaptif hız sabitleyici, öndeki araçla mesafeyi korur; acil fren, çarpışmayı önlemek için devreye girer. Bu sistemler, kaza riskini azaltabilir.',
          'Ancak asistanlar, bir yardımcıdır; bir otopilot değildir. Sistem, sensörlerin gördüğü kadarıyla çalışır. Yağmur, sis, kirli sensör ve yol çizgisi olmayan yollar, sistemi yanıltabilir. Bu yüzden sürücü, her zaman dikkatli olmalıdır.',
          'Asistanların seviyesi, markadan markaya değişir. Bazı sistemler daha yetenekli, bazıları daha sınırlıdır. Bu yüzden sistem, tanınmadan güvenilmemelidir. Bu, bir okuryazarlık meselesidir.',
        ],
      },
      {
        type: 'text',
        title: 'Rehavet riski',
        body: [
          'Asistanlar, sürücüde bir güven hissi yaratabilir. Ancak bu güven, rehavete dönüşebilir. Dikkati dağılan sürücü, acil durumda tepki veremeyebilir. Bu yüzden asistan, dikkatin yerini tutmaz.',
          'Bazı sistemler, direksiyona dokunulmadığında uyarı verir. Ancak bu uyarı, dikkatin tam olduğu anlamına gelmez. Bu yüzden uyarı, bir hatırlatmadır; bir garanti değildir.',
          'Asistanların sınırlarını bilmek, güvenliği artırır. Hangi durumda çalışmadığını bilmek, beklentiyi doğru kurar. Bu yüzden bilgi, en iyi korumadır.',
        ],
      },
      {
        type: 'table',
        title: 'Asistan sistemleri',
        columns: ['Sistem', 'Görev', 'Sınır'],
        rows: [
          ['Şerit takibi', 'Konum', 'Çizgisiz yol'],
          ['Adaptif hız', 'Mesafe', 'Keskin viraj'],
          ['Acil fren', 'Çarpışma', 'Sensör kirliliği'],
          ['Kör nokta', 'Uyarı', 'Hava koşulu'],
          ['Park', 'Manevra', 'Dar alan'],
        ],
      },
      {
        type: 'text',
        title: 'Doğru kullanım',
        body: [
          'Asistanlar, uygun yollarda ve koşullarda kullanılmalıdır. Şehir içi karmaşık trafik, bazı sistemler için zorlayıcıdır. Bu yüzden kullanım, koşula göre ayarlanmalıdır.',
          'Sistemlerin ayarları, sürücüye göre yapılmalıdır. Mesafe, hassasiyet ve uyarı seviyesi değiştirilebilir. Bu yüzden ayar, kişisel bir tercihtir.',
          'Asistanlar, sürüş becerisinin yerini tutmaz. Bu yüzden temel sürüş becerisi, her zaman korunmalıdır. Bu, bir güvenlik yatırımıdır.',
        ],
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'Eller direksiyonda',
        body: 'Asistan sistemler, sürücünün ellerini ve dikkatini ortadan kaldırmaz. Direksiyon kontrolü ve çevre gözlemi, her zaman sürücüde kalmalıdır.',
      },
      {
        type: 'text',
        title: 'Gelecek',
        body: [
          'Asistanlar, her yıl daha yetenekli hâle geliyor. Ancak tam otonomi, hâlâ uzak bir hedef. Bu yüzden bugünün sistemleri, bir yardımcı olarak görülmelidir.',
          'Yasal düzenlemeler, asistanların kullanımını çerçeveliyor. Bu yüzden sorumluluk, hâlâ sürücüde. Bu, hukuki bir gerçektir.',
          'Teknoloji, güvenliği artırabilir ama sihir yaratmaz. Bu yüzden dikkat, her zaman en önemli sistemdir. Ve bu sistem, sürücünün kendisidir.',
        ],
      },
      {
        type: 'faq',
        items: [
          {
            q: 'Asistanlara güvenebilir miyim?',
            a: 'Yardımcı olarak evet; ancak dikkatin yerini tutmaz ve her koşulda çalışmaz.',
          },
          {
            q: 'Şerit takibi neden çalışmaz?',
            a: 'Çizgisiz yol, kötü hava ve kirli sensörler sistemi yanıltabilir.',
          },
        ],
      },
    ],
    takeaways: [
      'Asistanlar yardımcıdır, otopilot değildir.',
      'Sensör kirliliği ve kötü hava sistemi yanıltır.',
      'Asistanlar rehavet riski yaratabilir.',
      'Sistem ayarları ve sınırları bilinmelidir.',
      'Direksiyon ve dikkat her zaman sürücüde kalır.',
    ],
  },

  'otonom-surus': {
    slug: 'otonom-surus',
    title: 'Otonom Sürüş: Seviyeler ve Gerçekler',
    eyebrow: 'Teknoloji · 02',
    intro:
      'Otonom sürüş, geleceğin vaadi olarak sunulur. Ancak seviyeler ve gerçekler, çoğu zaman karıştırılır. Bu modül, otonominin bugünkü durumunu anlatır.',
    meta: {
      short: 'Otonomi seviyeleri ve bugün',
      summary:
        'Seviye 0-5 ne demek, tam otonomi neden zor, bugün ne mümkün? Otonom sürüşün gerçekçi fotoğrafı.',
      category: 'Teknoloji',
      minutes: 9,
      level: 'Orta',
      accent: '#8b5cf6',
      icon: 'Brain',
    },
    sections: [
      {
        type: 'text',
        title: 'Altı seviye',
        body: [
          'Otonom sürüş, seviye 0’dan 5’e kadar sınıflandırılır. Seviye 0, tamamen manuel sürüştür. Seviye 1 ve 2, sürücüye yardım eden sistemleri içerir. Seviye 3, belirli koşullarda sürücünün devreden çıkmasına izin verir. Seviye 4 ve 5 ise sürücüsüz sürüşü hedefler.',
          'Bugün yaygın olan sistemler, genellikle seviye 1 ve 2’dir. Bu sistemler, direksiyon ve hız kontrolüne yardım eder; ancak sürücü, her an hazır olmalıdır. Bu yüzden bu sistemler, otonom değil, asistandır.',
          'Seviye 3, sınırlı koşullarda otonomi sunar; ancak sürücünün devreye girmesi gerekebilir. Bu geçiş, zorlu bir problemdir. Bu yüzden seviye 3, yaygınlaşması zor bir seviyedir.',
        ],
      },
      {
        type: 'text',
        title: 'Tam otonomi neden zor?',
        body: [
          'Tam otonomi, milyonlarca senaryoyu yönetmeyi gerektirir. Yaya, bisikletli, hava durumu, yol çalışması ve öngörülemeyen davranışlar, her biri bir problemdir. Bu yüzden otonomi, bir mühendislik maratonudur.',
          'Sensörler, her zaman yeterli değildir. Lidar, kamera ve radar, farklı güçlü yönlere sahiptir; ancak hiçbiri mükemmel değildir. Bu yüzden sensör füzyonu, kritik bir teknolojidir.',
          'Etik ve hukuk, otonominin diğer engelidir. Bir kaza durumunda sorumluluk kimde? Bu soru, henüz net bir cevaba sahip değildir. Bu yüzden otonomi, sadece teknik değil, toplumsal bir meseledir.',
        ],
      },
      {
        type: 'table',
        title: 'Otonomi seviyeleri',
        columns: ['Seviye', 'Sürücü', 'Örnek'],
        rows: [
          ['0', 'Tam kontrol', 'Manuel'],
          ['1', 'Yardım', 'Hız sabitleyici'],
          ['2', 'Kısmi', 'Şerit + hız'],
          ['3', 'Koşullu', 'Sınırlı otonomi'],
          ['4-5', 'Yok', 'Sürücüsüz'],
        ],
      },
      {
        type: 'text',
        title: 'Bugün ne mümkün?',
        body: [
          'Bugün, belirli bölgelerde sürücüsüz taksiler test ediliyor. Ancak bu, sınırlı alan ve koşullarda çalışır. Genel kullanım için tam otonomi, hâlâ uzaktır.',
          'Kamyon konvoyları ve otopark otomasyonu, otonominin erken uygulamalarıdır. Bu alanlar, daha kontrollü olduğu için daha hızlı ilerler. Bu yüzden otonomi, önce sınırlı alanlarda yaygınlaşacaktır.',
          'Bireysel araçlarda ise asistanlar artacak; ancak tam otonomi, mevzuat ve altyapıyla birlikte gelecektir. Bu yüzden beklenti, gerçekçi olmalıdır.',
        ],
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'Seviye karışıklığı',
        body: 'Pazarlama dili, seviye 2 sistemleri otonom gibi sunabilir. Bu yüzden aracın gerçek seviyesini ve sınırlarını öğrenmek, güvenlik için şarttır.',
      },
      {
        type: 'text',
        title: 'İnsan faktörü',
        body: [
          'Otonomi arttıkça, insan faktörü azalmaz; değişir. Sürücü, devreden çıktığında dikkatini kaybedebilir; ancak gerektiğinde hızla devreye girmesi gerekir. Bu geçiş, zorlu bir problemdir.',
          'Bu yüzden otonomi, insan-makine iş birliği meselesidir. Sistem, insanı desteklemeli; onu hazırlıksız bırakmamalıdır. Bu, tasarımın temelidir.',
          'Otonomi, sürüşü dönüştürecek; ancak bu dönüşüm, kademeli olacaktır. Bu yüzden bugünün sürücüsü, hem teknolojiyi hem kendi rolünü anlamalıdır.',
        ],
      },
      {
        type: 'faq',
        items: [
          {
            q: 'Bugün tam otonom araç var mı?',
            a: 'Genel kullanım için hayır. Sınırlı alanlarda test ve pilot uygulamalar vardır.',
          },
          {
            q: 'Seviye 2 otonom mu?',
            a: 'Hayır, kısmi asistandır; sürücü her an hazır olmalıdır.',
          },
        ],
      },
    ],
    takeaways: [
      'Otonomi, seviye 0-5 arasında sınıflandırılır.',
      'Bugün yaygın sistemler seviye 1-2’dir.',
      'Tam otonomi, senaryo çeşitliliği nedeniyle zordur.',
      'Etik ve hukuk, otonominin önemli engelidir.',
      'İnsan-makine geçişi, otonominin kritik problemidir.',
    ],
  },

  'sarj-altyapisi': {
    slug: 'sarj-altyapisi',
    title: 'Şarj Altyapısı: Ev, İş ve Yol',
    eyebrow: 'Teknoloji · 03',
    intro:
      'Elektrikli araç, şarj imkânı kadar pratiktir. Bu modül, ev, iş ve yol şarjının gerçeklerini anlatır.',
    meta: {
      short: 'Ev, iş ve hızlı şarj',
      summary:
        'Ev şarjı nasıl kurulur, AC ve DC farkı ne, menzil kaygısı nasıl yönetilir? Şarj altyapısının pratik rehberi.',
      category: 'Teknoloji',
      minutes: 9,
      level: 'Orta',
      accent: '#22c55e',
      icon: 'Zap',
    },
    sections: [
      {
        type: 'text',
        title: 'Şarj hızları',
        body: [
          'Elektrikli araçlar, farklı hızlarda şarj edilir. Ev prizi, en yavaş seçenektir ve genellikle acil durum içindir. Duvar kutusu (wallbox), daha hızlı ve güvenli bir ev şarjı sunar. Hızlı şarj istasyonları ise DC ile çok daha hızlı şarj sağlar.',
          'AC ve DC şarj arasındaki fark, güç dönüşümünün nerede yapıldığıdır. AC şarjda dönüşüm araçta, DC şarjda istasyonda yapılır. Bu yüzden DC, daha hızlı ama daha maliyetli bir altyapı gerektirir.',
          'Şarj hızı, batarya sağlığını etkiler. Sürekli hızlı şarj, bataryayı daha çok yorar. Bu yüzden günlük şarj için yavaş, uzun yol için hızlı şarj tercih edilmelidir.',
        ],
      },
      {
        type: 'text',
        title: 'Ev şarjı',
        body: [
          'Ev şarjı, elektrikli araç sahipliğinin en büyük avantajıdır. Araç, gece boyunca şarj edilir ve sabah dolu olur. Bu, istasyon arama ihtiyacını azaltır.',
          'Duvar kutusu kurulumu, elektrik tesisatı ve güvenlik gerektirir. Bu yüzden kurulum, uzman tarafından yapılmalıdır. Yanlış kurulum, yangın riski taşır.',
          'Ev şarjı, tarife ve saat seçimiyle daha ekonomik olabilir. Gece tarifesi, maliyeti düşürür. Bu yüzden şarj planlaması, bir tasarruf aracıdır.',
        ],
      },
      {
        type: 'table',
        title: 'Şarj türleri',
        columns: ['Tür', 'Hız', 'Kullanım'],
        rows: [
          ['Ev prizi', 'Çok yavaş', 'Acil'],
          ['Wallbox', 'Yavaş-orta', 'Günlük'],
          ['AC istasyon', 'Orta', 'İş, alışveriş'],
          ['DC hızlı', 'Hızlı', 'Uzun yol'],
          ['DC ultra', 'Çok hızlı', 'Otoyol'],
        ],
      },
      {
        type: 'text',
        title: 'Menzil kaygısı',
        body: [
          'Menzil kaygısı, elektrikli araç sahiplerinin en yaygın endişesidir. Ancak bu kaygı, planlama ve altyapıyla azalır. Bu yüzden rota ve şarj noktaları önceden planlanmalıdır.',
          'Şarj ağı, her geçen yıl genişliyor. Ancak kırsal alanlarda ve yoğun güzergâhlarda hâlâ boşluklar var. Bu yüzden uzun yol, önceden planlanmalıdır.',
          'Araç içi navigasyon, şarj noktalarını gösterebilir. Ancak bu bilgi, her zaman güncel olmayabilir. Bu yüzden yedek plan, akıllıcadır.',
        ],
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'Şarj aralığı',
        body: 'Batarya sağlığı için günlük kullanımda yüzde 20-80 aralığında kalmak önerilir. Bu, batarya ömrünü uzatır.',
      },
      {
        type: 'text',
        title: 'Gelecek',
        body: [
          'Şarj altyapısı, elektrikli araç yaygınlaşmasının anahtarıdır. Hızlı şarj, batarya teknolojisi ve akıllı şebeke, bu alanı dönüştürüyor. Bu yüzden altyapı, araç kadar önemlidir.',
          'Ev şarjı, çoğu kullanıcı için yeterlidir. Uzun yol ve yoğun kullanım, hızlı şarjı gerektirir. Bu yüzden ihtiyaç, kullanım profiline bağlıdır.',
          'Şarj, bir alışkanlık meselesidir. Telefon şarj eder gibi araç şarj etmek, elektrikli araç deneyimini kolaylaştırır. Bu yüzden alışkanlık, geçişin anahtarıdır.',
        ],
      },
      {
        type: 'faq',
        items: [
          {
            q: 'Ev prizinden şarj güvenli mi?',
            a: 'Acil durumlar için mümkündür; ancak düzenli kullanım için wallbox daha güvenli ve hızlıdır.',
          },
          {
            q: 'Hızlı şarj bataryaya zararlı mı?',
            a: 'Sürekli hızlı şarj yorar; günlük kullanımda yavaş şarj tercih edilmelidir.',
          },
        ],
      },
    ],
    takeaways: [
      'Ev şarjı, elektrikli araç sahipliğinin en büyük avantajıdır.',
      'AC ve DC şarj, dönüşümün yerine göre farklıdır.',
      'Sürekli hızlı şarj bataryayı yorar.',
      'Menzil kaygısı, planlama ve altyapıyla azalır.',
      'Batarya sağlığı için yüzde 20-80 aralığı önerilir.',
    ],
  },

  'arac-yazilimi-guncelleme': {
    slug: 'arac-yazilimi-guncelleme',
    title: 'Araç Yazılımı: Güncelleme ve Riskler',
    eyebrow: 'Teknoloji · 04',
    intro:
      'Modern araç, yazılımla çalışır. Güncelleme, bazen sorunu çözer; bazen yeni sorun yaratır. Bu modül, yazılım güncellemesinin mantığını anlatır.',
    meta: {
      short: 'Yazılım güncellemesi ve risk',
      summary:
        'Güncelleme neden gerekir, nasıl yapılır, riskleri neler? Araç yazılımının güvenli yönetimi.',
      category: 'Teknoloji',
      minutes: 8,
      level: 'Orta',
      accent: '#38bdf8',
      icon: 'Cpu',
    },
    sections: [
      {
        type: 'text',
        title: 'Yazılım neden önemli?',
        body: [
          'Modern araçta motor, şanzıman, fren ve multimedya, yazılımla yönetilir. Bu yazılımlar, performansı, verimliliği ve güvenliği belirler. Bu yüzden yazılım, aracın görünmez beynidir.',
          'Güncelleme, bazen bir arızayı giderir veya yeni bir özellik ekler. Ancak her güncelleme gerekli değildir. Bu yüzden güncelleme, bir ihtiyaç değerlendirmesiyle yapılmalıdır.',
          'Yanlış veya yarıda kalan güncelleme, sistemi bozabilir. Bu yüzden güncelleme, doğru ekipman ve ortamda yapılmalıdır. Bu, bir güvenlik meselesidir.',
        ],
      },
      {
        type: 'text',
        title: 'Güncelleme türleri',
        body: [
          'Bazı güncellemeler, serviste yapılır. Bu yöntem, daha güvenli ve kontrollüdür. Ancak zaman ve maliyet gerektirir.',
          'Bazı araçlar, havadan güncelleme (OTA) destekler. Bu, pratik bir yöntemdir; ancak bağlantı ve batarya durumu kritiktir. Yarıda kalan OTA güncellemesi, sorun yaratabilir.',
          'Multimedya güncellemeleri, genellikle düşük risklidir. Motor ve fren gibi kritik sistemlerin güncellemeleri ise daha yüksek risk taşır. Bu yüzden tür ayrımı, önemlidir.',
        ],
      },
      {
        type: 'table',
        title: 'Güncelleme alanları',
        columns: ['Alan', 'Risk', 'Yöntem'],
        rows: [
          ['Multimedya', 'Düşük', 'OTA'],
          ['Motor', 'Yüksek', 'Servis'],
          ['Şanzıman', 'Yüksek', 'Servis'],
          ['Fren', 'Yüksek', 'Servis'],
          ['Harita', 'Düşük', 'OTA'],
        ],
      },
      {
        type: 'text',
        title: 'Güvenli güncelleme',
        body: [
          'Güncelleme öncesi batarya ve bağlantı kontrol edilmelidir. Yetersiz enerji, güncellemeyi yarıda bırakabilir. Bu yüzden hazırlık, güncellemenin parçasıdır.',
          'Güncelleme sırasında aracın kullanılmaması gerekir. Bu, sürecin güvenliğini sağlar. Bu yüzden zamanlama, önemlidir.',
          'Güncelleme sonrası sistemler kontrol edilmelidir. Beklenmeyen bir davranış varsa, servise başvurulmalıdır. Bu, bir takip meselesidir.',
        ],
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'Yarıda güncelleme',
        body: 'Güncelleme sırasında kontak kapatmak veya bağlantıyı kesmek, kontrol ünitesini bozabilir. Güncellemeyi tamamlanana kadar bekleyin.',
      },
      {
        type: 'text',
        title: 'Garanti ve yazılım',
        body: [
          'Yetkili servis güncellemeleri, garantiyle uyumludur. Bağımsız yazılım müdahaleleri ise garantiyi etkileyebilir. Bu yüzden müdahale, dikkatle yapılmalıdır.',
          'Performans yazılımları, motor ömrünü ve emisyonu etkileyebilir. Bu yüzden bu tür uygulamalar, ciddi sorumluluk gerektirir. Bu, bir risk meselesidir.',
          'Yazılım, aracın geleceğini şekillendirir. Bu yüzden güncelleme, bilinçli bir karar olmalıdır. Ve bu karar, bilgiyle verilmelidir.',
        ],
      },
      {
        type: 'faq',
        items: [
          {
            q: 'Her güncelleme yapılmalı mı?',
            a: 'Güvenlik ve arıza gideren güncellemeler önceliklidir; gereksiz olanlar ertelenebilir.',
          },
          {
            q: 'OTA güvenli mi?',
            a: 'Doğru koşullarda güvenlidir; ancak batarya ve bağlantı kritiktir.',
          },
        ],
      },
    ],
    takeaways: [
      'Yazılım, aracın görünmez beynidir.',
      'Her güncelleme gerekli değildir; ihtiyaç değerlendirmesi gerekir.',
      'Kritik sistem güncellemeleri servis ortamında yapılmalıdır.',
      'Yarıda kalan güncelleme sistemi bozabilir.',
      'Bağımsız yazılım müdahaleleri garantiyi etkileyebilir.',
    ],
  },

  'baglantili-arac': {
    slug: 'baglantili-arac',
    title: 'Bağlantılı Araç: Veri ve Mahremiyet',
    eyebrow: 'Teknoloji · 05',
    intro:
      'Yeni araçlar, internete bağlanır ve veri üretir. Bu, konfor sağlar ama mahremiyet soruları yaratır. Bu modül, bağlantılı aracın iki yüzünü anlatır.',
    meta: {
      short: 'Araç verisi ve mahremiyet',
      summary:
        'Araç hangi verileri toplar, bu veriler nasıl kullanılır, mahremiyet nasıl korunur? Bağlantılı aracın gerçekleri.',
      category: 'Teknoloji',
      minutes: 8,
      level: 'Orta',
      accent: '#6366f1',
      icon: 'Cpu',
    },
    sections: [
      {
        type: 'text',
        title: 'Araç ne bilir?',
        body: [
          'Bağlantılı bir araç, konum, hız, sürüş alışkanlığı, yakıt tüketimi ve arıza verisi toplar. Bu veriler, bakım ve güvenlik için kullanılabilir. Ancak aynı veriler, mahremiyet riski de taşır.',
          'Konum verisi, hareket örüntüsünü gösterir. Bu, kişisel hayat hakkında bilgi verebilir. Bu yüzden veri paylaşımı, bilinçli yapılmalıdır.',
          'Sürüş verisi, sigorta ve fiyatlandırmada kullanılabilir. Bu, avantaj veya dezavantaj yaratabilir. Bu yüzden veri kullanımı, şeffaf olmalıdır.',
        ],
      },
      {
        type: 'text',
        title: 'Konfor ve güvenlik',
        body: [
          'Bağlantı, uzaktan güncelleme, acil çağrı ve arıza bildirimi sağlar. Bu, konfor ve güvenliği artırır. Bu yüzden bağlantı, faydalı bir araçtır.',
          'Acil çağrı sistemi, kaza durumunda otomatik yardım çağırabilir. Bu, hayat kurtarabilir. Bu yüzden bağlantı, bir güvenlik ağıdır.',
          'Trafik ve navigasyon verisi, yolculuğu kolaylaştırır. Bu, günlük kullanımda somut fayda sağlar. Bu yüzden bağlantı, pratik bir değerdir.',
        ],
      },
      {
        type: 'table',
        title: 'Veri türleri',
        columns: ['Veri', 'Fayda', 'Risk'],
        rows: [
          ['Konum', 'Navigasyon', 'Mahremiyet'],
          ['Hız', 'Güvenlik', 'Profil'],
          ['Arıza', 'Bakım', 'Paylaşım'],
          ['Alışkanlık', 'Sigorta', 'Fiyat'],
          ['Ses', 'Asistan', 'Gizlilik'],
        ],
      },
      {
        type: 'text',
        title: 'Mahremiyet',
        body: [
          'Araç verisi, kullanıcı onayıyla toplanmalıdır. Ancak onay süreçleri, çoğu zaman karmaşıktır. Bu yüzden kullanıcı, ayarları kontrol etmelidir.',
          'Veri paylaşımı, üçüncü taraflarla yapılabilir. Bu, reklam ve sigorta gibi alanlarda kullanılır. Bu yüzden paylaşım, şeffaf olmalıdır.',
          'Veri güvenliği, siber riskleri de kapsar. Bir araç, hacklenebilir bir cihazdır. Bu yüzden güncelleme ve güvenlik, kritiktir.',
        ],
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'Ayarları gözden geçirin',
        body: 'Araç ayarlarında veri paylaşımı ve bağlantı seçeneklerini düzenli kontrol edin. Hangi verinin paylaşıldığını bilmek, mahremiyeti korur.',
      },
      {
        type: 'text',
        title: 'Denge',
        body: [
          'Bağlantı, fayda ve risk dengesidir. Konfor ve güvenlik için veri paylaşımı gerekebilir; ancak sınır bilinmelidir. Bu yüzden denge, bilinçli bir tercihtir.',
          'Üretici, veri politikasını açıkça sunmalıdır. Ancak kullanıcı, bu politikayı okumalıdır. Bu yüzden okuryazarlık, mahremiyetin temelidir.',
          'Bağlantılı araç, geleceğin gerçeğidir. Bu yüzden mahremiyet, tasarımın parçası olmalıdır. Ve bu, hem üretici hem kullanıcı sorumluluğudur.',
        ],
      },
      {
        type: 'faq',
        items: [
          {
            q: 'Araç verim satılıyor mu?',
            a: 'Bazı durumlarda üçüncü taraflarla paylaşılabilir. Veri politikası ve ayarlar kontrol edilmelidir.',
          },
          {
            q: 'Bağlantı kapatılabilir mi?',
            a: 'Birçok araçta veri paylaşımı ve bağlantı ayarları kısmen kapatılabilir.',
          },
        ],
      },
    ],
    takeaways: [
      'Bağlantılı araç, konum ve sürüş verisi toplar.',
      'Veri, bakım ve güvenlik için faydalıdır.',
      'Aynı veri, mahremiyet ve profil riski taşır.',
      'Veri paylaşımı şeffaf olmalıdır.',
      'Ayarları kontrol etmek, mahremiyeti korur.',
    ],
  },

  'arac-paylasim': {
    slug: 'arac-paylasim',
    title: 'Araç Paylaşımı: Sahip Olmadan Kullanmak',
    eyebrow: 'Teknoloji · 06',
    intro:
      'Herkesin araca sahip olması gerekmez. Paylaşım, maliyeti ve park sorununu azaltabilir. Bu modül, araç paylaşımının mantığını anlatır.',
    meta: {
      short: 'Paylaşım modelleri ve maliyet',
      summary:
        'Kısa süreli kiralama, abonelik ve ortak kullanım nasıl çalışır, kime uygun? Sahip olmadan araç kullanmanın gerçekleri.',
      category: 'Teknoloji',
      minutes: 8,
      level: 'Başlangıç',
      accent: '#14b8a6',
      icon: 'KeyRound',
    },
    sections: [
      {
        type: 'text',
        title: 'Paylaşım modelleri',
        body: [
          'Araç paylaşımı, farklı modellerde sunulur: dakika bazlı kısa kiralama, günlük kiralama, abonelik ve komşular arası ortak kullanım. Her model, farklı ihtiyaca hitap eder. Bu yüzden seçim, kullanım sıklığına bağlıdır.',
          'Kısa süreli paylaşım, şehir içi ve nadir kullanım için uygundur. Araç, uygulama ile bulunur ve kısa süre kullanılır. Bu, park ve bakım yükünü ortadan kaldırır.',
          'Abonelik, düzenli kullanım için aylık ücret sunar. Bu, sahip olmanın bazı yüklerini azaltır. Bu yüzden abonelik, karma kullanıcılar için cazip olabilir.',
        ],
      },
      {
        type: 'text',
        title: 'Maliyet karşılaştırması',
        body: [
          'Araç sahipliği, satın alma, sigorta, vergi, bakım ve park gibi sabit maliyetler içerir. Paylaşım ise kullanım başına ücretlendirilir. Bu yüzden az kullanan biri için paylaşım daha ekonomik olabilir.',
          'Çok kullanan biri için sahiplik, uzun vadede daha ekonomik olabilir. Bu yüzden kullanım sıklığı, kararın temelidir.',
          'Park ve bakım yükü, sahipliğin görünmez maliyetidir. Paylaşım, bu yükü azaltır. Bu yüzden şehir içinde paylaşım, pratik bir seçenek olabilir.',
        ],
      },
      {
        type: 'table',
        title: 'Kullanım ve model',
        columns: ['Kullanım', 'Model', 'Neden'],
        rows: [
          ['Nadir', 'Kısa kiralama', 'Sabit maliyet yok'],
          ['Düzenli', 'Abonelik', 'Esneklik'],
          ['Yoğun', 'Sahiplik', 'Uzun vade'],
          ['Şehir', 'Paylaşım', 'Park'],
          ['Tatil', 'Günlük kiralama', 'Pratik'],
        ],
      },
      {
        type: 'text',
        title: 'Riskler',
        body: [
          'Paylaşılan araçta hasar ve sorumluluk, dikkatle okunmalıdır. Muafiyet ve sigorta kapsamı, maliyeti belirler. Bu yüzden sözleşme, önemlidir.',
          'Araç temizliği ve bakım durumu, paylaşımda değişken olabilir. Bu yüzden teslim öncesi kontrol, önemlidir.',
          'Veri paylaşımı, paylaşım modellerinde de gündeme gelir. Bu yüzden mahremiyet, dikkate alınmalıdır.',
        ],
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'Kullanım hesabı',
        body: 'Yıllık toplam kullanımınızı hesaplayın. Ayda birkaç kez kullanıyorsanız, paylaşım sahiplikten çok daha ekonomik olabilir.',
      },
      {
        type: 'text',
        title: 'Gelecek',
        body: [
          'Araç paylaşımı, şehirlerde yaygınlaşıyor. Bu, park ve trafik sorununu azaltabilir. Bu yüzden paylaşım, bir şehir çözümü olarak görülebilir.',
          'Otonom taksiler, paylaşımın bir sonraki adımı olabilir. Ancak bu, altyapı ve mevzuat gerektirir. Bu yüzden gelecek, kademeli olacaktır.',
          'Paylaşım, sahiplik kültürünü değiştiriyor. Ancak herkes için uygun değildir. Bu yüzden seçim, kişisel ihtiyaca bağlıdır.',
        ],
      },
      {
        type: 'faq',
        items: [
          {
            q: 'Paylaşım sigortalı mı?',
            a: 'Genellikle evet; ancak kapsam ve muafiyet modele göre değişir.',
          },
          {
            q: 'Kimler için uygun?',
            a: 'Az kullananlar, şehir içinde yaşayanlar ve park sorunu olanlar için uygundur.',
          },
        ],
      },
    ],
    takeaways: [
      'Paylaşım modelleri, farklı ihtiyaçlara hitap eder.',
      'Az kullanan için paylaşım daha ekonomik olabilir.',
      'Çok kullanan için sahiplik uzun vadede avantajlıdır.',
      'Sözleşme ve muafiyet dikkatle okunmalıdır.',
      'Paylaşım, şehirde park ve trafik sorununu azaltabilir.',
    ],
  },

  'yakit-fiyat-yonetimi': {
    slug: 'yakit-fiyat-yonetimi',
    title: 'Yakıt Fiyatı Yönetimi: Tasarruf Alışkanlıkları',
    eyebrow: 'Ekonomi · 01',
    intro:
      'Yakıt fiyatı, sürücünün kontrolünde değildir; ancak tüketim kontrol edilebilir. Bu modül, gerçek tasarruf alışkanlıklarını anlatır.',
    meta: {
      short: 'Tüketimi düşüren alışkanlıklar',
      summary:
        'Hangi alışkanlık ne kadar tasarruf sağlar, istasyon seçimi önemli mi, gereksiz mitler neler? Yakıt tasarrufunun gerçekleri.',
      category: 'Ekonomi',
      minutes: 8,
      level: 'Başlangıç',
      accent: '#22c55e',
      icon: 'Fuel',
    },
    sections: [
      {
        type: 'text',
        title: 'En büyük etki sürüşte',
        body: [
          'Yakıt tüketimini etkileyen en büyük faktör, sürüş tarzıdır. Agresif hızlanma ve fren, tüketimi yüzde otuza kadar artırabilir. Bu yüzden akıcı sürüş, en etkili tasarruftur.',
          'Sabit hız, özellikle otoyolda büyük fark yaratır. Hız sabitleyici, küçük dalgalanmaları önler. Bu yüzden sabitlik, tasarrufun temelidir.',
          'Erken gaz bırakma, motor freni ve momentum kullanımı, yakıtı azaltır. Bu alışkanlıklar, hem güvenli hem ekonomiktir.',
        ],
      },
      {
        type: 'text',
        title: 'Araç bakımı',
        body: [
          'Doğru lastik basıncı, tüketimi belirgin biçimde etkiler. Düşük basınç, yuvarlanma direncini artırır. Bu yüzden basınç, aylık kontrol edilmelidir.',
          'Kirli hava filtresi ve eskimiş buji, verimi düşürür. Bu yüzden düzenli bakım, tasarrufun parçasıdır. Bu, hem motor hem yakıt için faydalıdır.',
          'Gereksiz yük, tüketimi artırır. Bagajdaki ağırlıklar, her kilometrede taşınır. Bu yüzden bagaj temizliği, basit bir tasarruftur.',
        ],
      },
      {
        type: 'table',
        title: 'Tasarruf etkileri',
        columns: ['Alışkanlık', 'Etki', 'Zorluk'],
        rows: [
          ['Akıcı sürüş', 'Yüksek', 'Orta'],
          ['Doğru basınç', 'Orta', 'Kolay'],
          ['Bakım', 'Orta', 'Planlı'],
          ['Yük azaltma', 'Düşük', 'Kolay'],
          ['Klima ayarı', 'Düşük-orta', 'Kolay'],
        ],
      },
      {
        type: 'text',
        title: 'İstasyon ve fiyat',
        body: [
          'İstasyon seçimi, küçük bir tasarruf sağlayabilir. Ancak kalitesiz yakıt, uzun vadede pahalı olabilir. Bu yüzden fiyat kadar kalite de önemlidir.',
          'Yakıt alırken depoyu tam doldurmak, istasyon ziyaretini azaltır. Ancak ağırlık artışı, küçük bir tüketim artışı yaratır. Bu yüzden denge, önemlidir.',
          'Yakıt fiyatı uygulamaları, fiyat karşılaştırması sağlar. Ancak bu, küçük bir avantajdır. Bu yüzden asıl tasarruf, sürüştedir.',
        ],
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'Mitler',
        body: 'Motoru ısıtmak için uzun rölanti, boşta yokuş inmek ve manyetik cihazlar tasarruf sağlamaz. Aksine zarar verebilir. Gerçek tasarruf, sürüş ve bakımdadır.',
      },
      {
        type: 'text',
        title: 'Elektrikli ve hibrit',
        body: [
          'Elektrikli araçta tasarruf, şarj alışkanlığıyla ilgilidir. Yavaş şarj ve ön koşullandırma, maliyeti düşürür. Bu yüzden enerji yönetimi, yakıt yönetiminin yerini alır.',
          'Hibritte ise yumuşak sürüş, elektrik motorunun daha çok devreye girmesini sağlar. Bu yüzden sürüş tarzı, hibritte de belirleyicidir.',
          'Tasarruf, bir alışkanlıklar bütünüdür. Tek bir hile değil, günlük tercihler toplamıdır. Bu yüzden kalıcı tasarruf, kalıcı alışkanlık ister.',
        ],
      },
      {
        type: 'faq',
        items: [
          {
            q: 'En etkili tasarruf nedir?',
            a: 'Akıcı ve sakin sürüş. Agresif sürüş, tüketimi en çok artıran faktördür.',
          },
          {
            q: 'Yakıt katkısı tasarruf sağlar mı?',
            a: 'Genellikle mucize sağlamaz; düzenli bakım daha etkilidir.',
          },
        ],
      },
    ],
    takeaways: [
      'En büyük tasarruf, sürüş tarzındadır.',
      'Lastik basıncı ve bakım, tüketimi doğrudan etkiler.',
      'Gereksiz yük, her kilometrede maliyet yaratır.',
      'İstasyon seçimi küçük, kalite büyük fark yaratır.',
      'Tasarruf, alışkanlıklar bütünüdür.',
    ],
  },

  'surdurulebilirlik': {
    slug: 'surdurulebilirlik',
    title: 'Sürdürülebilir Araç Kullanımı',
    eyebrow: 'Ekonomi · 02',
    intro:
      'Sürdürülebilirlik, sadece elektrikli araç değildir. Bakım, sürüş ve tüketim alışkanlıkları da çevresel etkiyi belirler. Bu modül, pratik sürdürülebilirliği anlatır.',
    meta: {
      short: 'Çevresel etkiyi azaltmak',
      summary:
        'Emisyon nasıl azalır, bakımın çevresel etkisi ne, eski aracı ne yapmalı? Günlük sürdürülebilirlik adımları.',
      category: 'Ekonomi',
      minutes: 8,
      level: 'Başlangıç',
      accent: '#22c55e',
      icon: 'Recycle',
    },
    sections: [
      {
        type: 'text',
        title: 'Emisyon nereden gelir?',
        body: [
          'Bir aracın çevresel etkisi, yakıt tüketimi, üretim ve atık süreçlerinden oluşur. Egzoz emisyonu, kullanım sırasında ortaya çıkar. Ancak üretim ve bertaraf da önemlidir. Bu yüzden etki, bir yaşam döngüsü meselesidir.',
          'Sürüş tarzı, emisyonu doğrudan etkiler. Agresif sürüş, daha fazla yakıt ve daha fazla emisyon demektir. Bu yüzden akıcı sürüş, çevresel bir katkıdır.',
          'Bakım, emisyonu etkiler. Kirli filtre ve arızalı sensör, verimi düşürür. Bu yüzden düzenli bakım, çevre dostu bir alışkanlıktır.',
        ],
      },
      {
        type: 'text',
        title: 'Araç ömrü',
        body: [
          'Bir aracı uzun süre kullanmak, yeni araç üretiminin çevresel maliyetini azaltır. Bu yüzden bakımlı bir aracı uzun süre kullanmak, sürdürülebilir bir tercihtir.',
          'Eski aracın doğru bertarafı, çevresel etkiyi azaltır. Geri dönüşüm ve parça yeniden kullanımı, bu sürecin parçasıdır. Bu yüzden bertaraf, bir sorumluluktur.',
          'Lastik ve akü gibi parçalar, özel bertaraf gerektirir. Bu yüzden bu parçalar, rastgele atılmamalıdır. Bu, bir çevre sorumluluğudur.',
        ],
      },
      {
        type: 'table',
        title: 'Etki alanları',
        columns: ['Alan', 'Etki', 'Adım'],
        rows: [
          ['Yakıt', 'Emisyon', 'Akıcı sürüş'],
          ['Bakım', 'Verim', 'Düzenli servis'],
          ['Ömür', 'Üretim', 'Uzun kullanım'],
          ['Atık', 'Kirlilik', 'Geri dönüşüm'],
          ['Lastik', 'Atık', 'Doğru bertaraf'],
        ],
      },
      {
        type: 'text',
        title: 'Alternatifler',
        body: [
          'Elektrikli ve hibrit araçlar, kullanım emisyonunu azaltabilir. Ancak bu, enerji kaynağına bağlıdır. Bu yüzden elektrikli araç, temiz enerjiyle daha anlamlıdır.',
          'Toplu taşıma ve paylaşım, araç sayısını azaltır. Bu, hem trafik hem emisyon açısından faydalıdır. Bu yüzden alternatif ulaşım, sürdürülebilirliğin parçasıdır.',
          'Bisiklet ve yürüyüş, kısa mesafede en temiz seçenektir. Bu yüzden kısa yolculuklarda alternatif düşünmek, çevresel bir katkıdır.',
        ],
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'Küçük adımlar',
        body: 'Doğru basınç, gereksiz yükü azaltmak ve akıcı sürüş, hem cebinize hem çevreye katkı sağlar. Sürdürülebilirlik, küçük alışkanlıklarla başlar.',
      },
      {
        type: 'text',
        title: 'Denge',
        body: [
          'Sürdürülebilirlik, bir yaşam tarzı meselesidir. Ancak herkes için aynı çözüm yoktur. Bu yüzden seçim, koşullara göre yapılmalıdır.',
          'Maliyet ve çevre, her zaman çelişmez. Verimli sürüş, hem tasarruf hem daha az emisyon sağlar. Bu yüzden ortak fayda, mümkündür.',
          'Gelecek, daha temiz ve verimli araçlara yöneliyor. Ancak bugünün alışkanlıkları da önemlidir. Bu yüzden değişim, bugünden başlar.',
        ],
      },
      {
        type: 'faq',
        items: [
          {
            q: 'Eski aracı değiştirmek çevreye iyi mi?',
            a: 'Her zaman değil. Bakımlı bir aracı uzun süre kullanmak, üretim maliyetini azaltır.',
          },
          {
            q: 'Elektrikli araç her zaman temiz mi?',
            a: 'Kullanım emisyonu düşüktür; ancak etki, enerji kaynağına ve üretime bağlıdır.',
          },
        ],
      },
    ],
    takeaways: [
      'Çevresel etki, yaşam döngüsü boyunca oluşur.',
      'Akıcı sürüş, emisyonu ve maliyeti azaltır.',
      'Bakımlı aracı uzun kullanmak sürdürülebilirdir.',
      'Lastik ve akü özel bertaraf gerektirir.',
      'Küçük alışkanlıklar, çevresel katkı sağlar.',
    ],
  },

  'cocuk-guvenligi': {
    slug: 'cocuk-guvenligi',
    title: 'Çocuk Güvenliği: Koltuk ve Kurallar',
    eyebrow: 'Güvenlik · 10',
    intro:
      'Çocuk güvenliği, doğru koltuk ve doğru kullanımla başlar. Ancak yaygın hatalar, korumayı azaltır. Bu modül, çocuk güvenliğinin temellerini anlatır.',
    meta: {
      short: 'Çocuk koltuğu ve güvenlik',
      summary:
        'Hangi yaşta hangi koltuk, ISOFIX neden önemli, ön koltuk ne zaman? Çocuk güvenliğinin somut kuralları.',
      category: 'Güvenlik',
      minutes: 9,
      level: 'Başlangıç',
      accent: '#f43f5e',
      icon: 'HeartPulse',
    },
    sections: [
      {
        type: 'text',
        title: 'Yaşa göre koltuk',
        body: [
          'Çocuk güvenliği, yaş ve boya göre koltuk seçimiyle başlar. Bebekler için ana kucağı, küçük çocuklar için oto koltuğu, büyük çocuklar için yükseltici kullanılır. Bu yüzden koltuk, çocuğun gelişimine göre seçilmelidir.',
          'Arka yönlü koltuk, küçük çocuklarda boyun ve omurga koruması sağlar. Bu yüzden mümkün olduğunca uzun süre arka yönlü kullanım önerilir.',
          'Yükseltici, emniyet kemerinin doğru noktadan geçmesini sağlar. Bu yüzden yükseltici, boya uygun olmalıdır. Erken geçiş, korumayı azaltır.',
        ],
      },
      {
        type: 'text',
        title: 'Doğru montaj',
        body: [
          'Koltuk montajı, güvenliğin en kritik adımıdır. Yanlış montaj, koltuğu işlevsiz kılabilir. Bu yüzden montaj, kılavuza göre yapılmalıdır.',
          'ISOFIX, montajı kolaylaştırır ve hata riskini azaltır. Ancak ISOFIX kadar, üst bağlantı veya destek ayağı da önemlidir. Bu yüzden sistem, bütünüyle kullanılmalıdır.',
          'Koltuk, sallanmayacak kadar sıkı olmalıdır. Gevşek koltuk, çarpışmada koruma sağlamaz. Bu yüzden sıkılık, kontrol edilmelidir.',
        ],
      },
      {
        type: 'table',
        title: 'Yaş ve koltuk',
        columns: ['Yaş', 'Koltuk', 'Konum'],
        rows: [
          ['0-1', 'Ana kucağı', 'Arka, ters'],
          ['1-4', 'Oto koltuğu', 'Arka, ters'],
          ['4-8', 'Oto koltuğu', 'Arka, düz'],
          ['8-12', 'Yükseltici', 'Arka'],
          ['12+', 'Kemer', 'Arka'],
        ],
      },
      {
        type: 'text',
        title: 'Ön koltuk',
        body: [
          'Ön koltuk, hava yastığı nedeniyle küçük çocuklar için risklidir. Bu yüzden çocuklar, mümkünse arka koltukta oturmalıdır. Bu, en güvenli konumdur.',
          'Ön koltukta arka yönlü koltuk kullanmak, hava yastığı açıldığında ciddi risk yaratır. Bu yüzden bu kombinasyondan kaçınılmalıdır. Bu, kritik bir uyarıdır.',
          'Hava yastığı kapatma özelliği varsa bile, arka koltuk her zaman daha güvenlidir. Bu yüzden arka koltuk, ilk tercih olmalıdır.',
        ],
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'Kalın kıyafet',
        body: 'Kalın mont, kemerin doğru oturmasını engeller. Bu yüzden çocuk, ince kıyafetle koltuğa oturtulmalı; battaniye üzerine örtülmelidir.',
      },
      {
        type: 'text',
        title: 'Yaygın hatalar',
        body: [
          'Kemerin gevşek bağlanması, en yaygın hatadır. Bu, çarpışmada korumayı azaltır. Bu yüzden kemer, sıkı olmalıdır.',
          'Koltuğun erken değiştirilmesi, korumayı azaltır. Bu yüzden geçiş, boy ve kilo sınırlarına göre yapılmalıdır.',
          'Koltukta oyuncak ve yastık kullanımı, risk yaratabilir. Bu yüzden koltuk, üreticinin önerdiği gibi kullanılmalıdır.',
        ],
      },
      {
        type: 'faq',
        items: [
          {
            q: 'Çocuk ne zaman öne oturabilir?',
            a: 'Boy ve yaşa göre değişir; genellikle 12 yaş ve belirli boy sonrası önerilir.',
          },
          {
            q: 'İkinci el koltuk alınır mı?',
            a: 'Geçmişi bilinmiyorsa risklidir. Kaza geçirmiş koltuk kullanılmamalıdır.',
          },
        ],
      },
    ],
    takeaways: [
      'Koltuk, yaş ve boya göre seçilmelidir.',
      'Arka yönlü kullanım, küçük çocuklarda daha güvenlidir.',
      'Doğru ve sıkı montaj kritiktir.',
      'Arka koltuk, en güvenli konumdur.',
      'Kalın kıyafet ve gevşek kemer korumayı azaltır.',
    ],
  },

  'evcil-hayvan-tasima': {
    slug: 'evcil-hayvan-tasima',
    title: 'Evcil Hayvan Taşıma: Güvenli Yolculuk',
    eyebrow: 'Güvenlik · 11',
    intro:
      'Evcil hayvan, araçta serbest olmamalıdır. Hem kendi güvenliği hem yolcular için taşıma kuralları vardır. Bu modül, güvenli taşımayı anlatır.',
    meta: {
      short: 'Evcil hayvanla güvenli sürüş',
      summary:
        'Kafes mi kemer mi, ön koltuk riskli mi, uzun yolda nelere dikkat etmeli? Evcil hayvanla güvenli yolculuk.',
      category: 'Güvenlik',
      minutes: 8,
      level: 'Başlangıç',
      accent: '#f59e0b',
      icon: 'HeartPulse',
    },
    sections: [
      {
        type: 'text',
        title: 'Serbest taşıma riski',
        body: [
          'Serbest dolaşan bir evcil hayvan, sürücünün dikkatini dağıtır ve ani frende savrulur. Bu, hem hayvan hem yolcular için risk yaratır. Bu yüzden taşıma, sabitleme gerektirir.',
          'Küçük bir hayvan, çarpışmada büyük bir kuvvetle savrulur. Bu yüzden kafes veya kemer, koruma sağlar. Bu, bir güvenlik meselesidir.',
          'Sürücünün kucağında hayvan taşımak, özellikle tehlikelidir. Bu, hava yastığı ve direksiyon kontrolü açısından risk yaratır. Bu yüzden bu alışkanlıktan kaçınılmalıdır.',
        ],
      },
      {
        type: 'text',
        title: 'Taşıma yöntemleri',
        body: [
          'Kafes, küçük hayvanlar için en güvenli seçenektir. Kafes, sabitlenmeli ve havalandırılmalıdır. Bu yüzden kafes seçimi, boyuta uygun olmalıdır.',
          'Kemer adaptörü, orta boy hayvanlar için kullanılabilir. Ancak bu ürün, doğru takılmalıdır. Bu yüzden kullanım, kılavuza göre yapılmalıdır.',
          'Bagaj bölmesi, büyük hayvanlar için uygun olabilir. Ancak bölme, havalandırmalı ve güvenli olmalıdır. Bu yüzden bagaj, hayvan için konforlu ve güvenli hâle getirilmelidir.',
        ],
      },
      {
        type: 'table',
        title: 'Taşıma seçenekleri',
        columns: ['Boyut', 'Yöntem', 'Not'],
        rows: [
          ['Küçük', 'Kafes', 'Sabit'],
          ['Orta', 'Kemer adaptörü', 'Doğru tak'],
          ['Büyük', 'Bagaj bölmesi', 'Havalandırma'],
          ['Kedi', 'Kafes', 'Kapalı'],
          ['Uzun yol', 'Mola', 'Su'],
        ],
      },
      {
        type: 'text',
        title: 'Yolculuk hazırlığı',
        body: [
          'Uzun yolculukta düzenli mola, hayvanın rahatlamasını sağlar. Su ve tuvalet ihtiyacı, molalarda karşılanır. Bu yüzden mola planı, taşımanın parçasıdır.',
          'Hayvan, yolculuğa alıştırılmalıdır. Kısa denemeler, uzun yol için hazırlık sağlar. Bu yüzden alıştırma, stresi azaltır.',
          'Sıcak havalarda araç içi sıcaklık hızla yükselir. Bu yüzden hayvan, araçta yalnız bırakılmamalıdır. Bu, hayati bir uyarıdır.',
        ],
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'Sıcak araç',
        body: 'Sıcak havada araç içi sıcaklık dakikalar içinde ölümcül seviyeye çıkabilir. Evcil hayvanı araçta yalnız bırakmayın.',
      },
      {
        type: 'text',
        title: 'Yasal ve pratik',
        body: [
          'Bazı ülkelerde evcil hayvan taşıma kuralları vardır. Bu yüzden seyahat öncesi kurallar kontrol edilmelidir. Bu, bir hazırlık meselesidir.',
          'Hayvanın huzuru, sürücünün huzurudur. Gergin bir hayvan, dikkati dağıtır. Bu yüzden konfor, güvenliğin parçasıdır.',
          'Evcil hayvanla yolculuk, planlama ister. Ancak doğru hazırlıkla, keyifli bir deneyim olabilir. Bu yüzden özen, her şeydir.',
        ],
      },
      {
        type: 'faq',
        items: [
          {
            q: 'Kedi araçta nasıl taşınır?',
            a: 'Kapalı ve havalandırmalı kafesle, sabitlenmiş şekilde taşınmalıdır.',
          },
          {
            q: 'Hayvan ön koltukta olur mu?',
            a: 'Risklidir. Arka koltuk veya bagaj bölmesi daha güvenlidir.',
          },
        ],
      },
    ],
    takeaways: [
      'Evcil hayvan araçta serbest olmamalıdır.',
      'Kafes veya kemer adaptörü, koruma sağlar.',
      'Uzun yolda mola ve su planlanmalıdır.',
      'Sıcak havada hayvan araçta yalnız bırakılmamalıdır.',
      'Taşıma kuralları, seyahat öncesi kontrol edilmelidir.',
    ],
  },

  'engelli-arac-donusumu': {
    slug: 'engelli-arac-donusumu',
    title: 'Engelli Araç Dönüşümü: Erişim ve Bağımsızlık',
    eyebrow: 'Teknoloji · 07',
    intro:
      'Araç dönüşümü, engelli bireyler için bağımsızlık sağlar. Ancak doğru dönüşüm, teknik ve yasal bir süreçtir. Bu modül, temel dönüşüm mantığını anlatır.',
    meta: {
      short: 'Araç dönüşümü ve erişim',
      summary:
        'Hangi dönüşümler var, yasal süreç nasıl işler, güvenlik nasıl sağlanır? Engelli araç dönüşümünün temelleri.',
      category: 'Teknoloji',
      minutes: 8,
      level: 'Orta',
      accent: '#0ea5e9',
      icon: 'KeyRound',
    },
    sections: [
      {
        type: 'text',
        title: 'Dönüşüm türleri',
        body: [
          'Araç dönüşümü, farklı ihtiyaçlara göre yapılır. El kumandaları, rampa, lift, döner koltuk ve pedal düzenlemeleri yaygın dönüşümlerdir. Her biri, belirli bir ihtiyaca cevap verir. Bu yüzden dönüşüm, kişiye özel olmalıdır.',
          'El kumandaları, gaz ve fren kontrolünü direksiyona taşır. Bu, bacak kullanımı sınırlı olanlar için bağımsızlık sağlar. Bu yüzden kumanda, ergonomik olmalıdır.',
          'Rampa ve lift, tekerlekli sandalye erişimi sağlar. Bu dönüşümler, araç yapısını değiştirir. Bu yüzden mühendislik ve güvenlik kritiktir.',
        ],
      },
      {
        type: 'text',
        title: 'Güvenlik ve yasal süreç',
        body: [
          'Dönüşüm, aracın yapısını etkileyebilir. Bu yüzden güvenlik ve denge yeniden değerlendirilmelidir. Bu, bir mühendislik meselesidir.',
          'Dönüşüm, yetkili ve sertifikalı bir atölyede yapılmalıdır. Bu, yasal uygunluk ve güvenlik sağlar. Bu yüzden atölye seçimi, kritiktir.',
          'Dönüşüm sonrası tescil ve muayene gerekebilir. Bu yüzden süreç, önceden araştırılmalıdır. Bu, bir hazırlık meselesidir.',
        ],
      },
      {
        type: 'table',
        title: 'Dönüşüm türleri',
        columns: ['Dönüşüm', 'İhtiyaç', 'Not'],
        rows: [
          ['El kumandası', 'Bacak', 'Ergonomi'],
          ['Rampa', 'Tekerlekli sandalye', 'Yapı'],
          ['Lift', 'Yüksek araç', 'Mekanik'],
          ['Döner koltuk', 'Erişim', 'Konfor'],
          ['Pedal', 'Sol bacak', 'Ayar'],
        ],
      },
      {
        type: 'text',
        title: 'Erişim ve konfor',
        body: [
          'Dönüşüm, sadece teknik değil, konfor meselesidir. Koltuk yüksekliği, kapı genişliği ve manevra alanı, günlük kullanımı belirler. Bu yüzden konfor, tasarımın parçasıdır.',
          'Bagaj ve depolama, tekerlekli sandalye için düzenlenmelidir. Bu, pratikliği artırır. Bu yüzden depolama, planlanmalıdır.',
          'Kullanıcı eğitimi, dönüşümün parçasıdır. Cihazların doğru kullanımı, güvenliği sağlar. Bu yüzden eğitim, bir zorunluluktur.',
        ],
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'Kişiye özel',
        body: 'Her engel ve ihtiyaç farklıdır. Dönüşüm, kişisel değerlendirme ve deneme ile planlanmalıdır. Standart çözümler herkese uymaz.',
      },
      {
        type: 'text',
        title: 'Bağımsızlık',
        body: [
          'Araç dönüşümü, bağımsızlık ve sosyal katılım sağlar. Bu, yaşam kalitesini artırır. Bu yüzden dönüşüm, bir yatırımdır.',
          'Maliyet ve destek, sürecin parçasıdır. Bazı ülkelerde destek programları vardır. Bu yüzden kaynaklar araştırılmalıdır.',
          'Erişilebilir ulaşım, bir hak meselesidir. Bu yüzden dönüşüm, sadece bireysel değil, toplumsal bir değerdir. Ve bu değer, herkesin katkısıyla büyür.',
        ],
      },
      {
        type: 'faq',
        items: [
          {
            q: 'Dönüşüm garantiyi etkiler mi?',
            a: 'Yetkili ve onaylı dönüşüm, uygun belgelerle garantiyle uyumlu olabilir.',
          },
          {
            q: 'Her araç dönüştürülebilir mi?',
            a: 'Her araç uygun değildir; teknik değerlendirme gerekir.',
          },
        ],
      },
    ],
    takeaways: [
      'Dönüşüm, kişiye özel planlanmalıdır.',
      'El kumandası, rampa ve lift yaygın çözümlerdir.',
      'Dönüşüm, güvenlik ve denge açısından değerlendirilmelidir.',
      'Yetkili atölye ve yasal süreç şarttır.',
      'Erişilebilir ulaşım, bir hak meselesidir.',
    ],
  },
}
