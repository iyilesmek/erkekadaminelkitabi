export const savunmaParts5 = [
  {
    id: 'tedarik-zinciri',
    title: 'Savunma Tedarik Zinciri',
    kicker: 'Kritik parça · Yedek · Denetim',
    intro:
      'Bir platformun gücü, tedarik zincirinin derinliği kadardır. Tek tedarikçi, tek nokta arızasıdır.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Tedarik zinciri, hammaddeden son montaja uzanan ağdır. Çelik, alaşım, yarı iletken, kablo, yazılım ve test ekipmanı. Her halka, kritik olabilir. Bir vida veya bir sensör eksikse, platform üretilemez. Zincir, en zayıf halkası kadar güçlüdür.',
          'Kritik alt sistemler, stratejik bağımlılık yaratır. Motor, radar, elektro-optik sensör ve yarı iletken. Bu parçalar, genellikle az sayıda ülke veya şirket tarafından üretilir. İhracat izinleri ve yaptırımlar, tedariki doğrudan etkiler. Bağımlılık, operasyonel risk demektir.',
          'Yerlileştirme, bağımlılığı azaltır ama kolay değildir. Bir parçayı yerli üretmek, sertifikasyon, test ve kalite süreçleri gerektirir. İlk üretim pahalıdır; ölçek ekonomisi zaman alır. Yerlileştirme, bir karar değil, on yıllık bir programdır.',
          'Yedeklilik (redundancy), tedarik güvenliğinin anahtarıdır. Tek tedarikçi yerine iki veya üç kaynak. Ancak çift kaynak, maliyeti artırır ve ölçeği düşürür. Denge, kritik parçalarda yedeklilik, kritik olmayanlarda maliyet verimliliği ile kurulur.',
          'Denetim ve şeffaflık, tedarik zincirinin görünmez parçasıdır. Alt tedarikçilerin kim olduğu, nerede üretim yaptığı ve kalite standartları bilinmelidir. Sürpriz bir alt tedarikçi, yaptırım veya kalite krizi yaratabilir. Haritalama, risk yönetiminin ilk adımıdır.',
        ],
      },
      {
        type: 'table',
        title: 'Tedarik riskleri',
        columns: [
          { key: 'risk', label: 'Risk' },
          { key: 'etki', label: 'Etki' },
          { key: 'onlem', label: 'Önlem' },
        ],
        rows: [
          { risk: 'Tek tedarikçi', etki: 'Üretim durması', onlem: 'Çift kaynak' },
          { risk: 'İhracat izni', etki: 'Tedarik kesintisi', onlem: 'Yerlileştirme' },
          { risk: 'Alt tedarikçi', etki: 'Kalite/yaptırım', onlem: 'Haritalama, denetim' },
          { risk: 'Hammadde', etki: 'Fiyat, gecikme', onlem: 'Stok, alternatif' },
        ],
        note: 'Zincir, en zayıf halkası kadar güçlüdür.',
      },
    ],
  },

  {
    id: 'test-dogrulama',
    title: 'Test ve Doğrulama',
    kicker: 'Statik · Uçuş · Simülasyon',
    intro:
      'Test edilmeyen sistem, güvenilir değildir. Hata testte ucuz, sahada pahalıdır.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Statik test, yapının yük altındaki davranışını ölçer. Kanat, gövde ve iniş takımı; belirli yüklere maruz bırakılır. Kırılma noktası, güvenlik marjını gösterir. Statik test, uçuştan önce yapılır. Hata burada yakalanırsa, tasarım değiştirilir.',
          'Uçuş testi, gerçek koşullarda davranışı ölçer. Hız, irtifa, manevra ve sistem entegrasyonu. Test pilotu, riski yönetir; her uçuş, belirli bir hedefe sahiptir. Uçuş zarfı, kademeli genişletilir. Acele, kaza üretir.',
          'Simülasyon, testin sanal hâlidir. Rüzgâr tüneli, donanım-döngü (HIL) testi ve yazılım simülasyonu. Simülasyon, tekrar edilebilir ve düşük maliyetlidir. Ancak gerçek dünyayı tam yansıtmaz. Simülasyon + gerçek test, en güvenilir yaklaşımdır.',
          'Çevresel test: sıcaklık, nem, titreşim, tuzlu sis ve elektromanyetik uyumluluk (EMC). Bir sistem, çölde ve kutupta çalışmalıdır. EMC, elektronik sistemlerin birbirini bozmamasını sağlar. Bu testler, saha güvenilirliğini belirler.',
          'Doğrulama ve validasyon (V&V): doğru şeyi mi yapıyoruz, doğru mu yapıyoruz? Doğrulama, gereksinimleri karşılıyor mu? Validasyon, kullanıcı ihtiyacını karşılıyor mu? İkisi farklı sorulardır. İyi test, her iki soruya cevap verir.',
        ],
      },
      {
        type: 'cards',
        title: 'Dört test',
        columns: 2,
        items: [
          { icon: 'Activity', title: 'Statik', body: 'Yük ve kırılma. Güvenlik marjı.' },
          { icon: 'Plane', title: 'Uçuş', body: 'Gerçek koşul. Kademeli zarf.' },
          { icon: 'Layers', title: 'Simülasyon', body: 'Tekrarlanabilir, ucuz.' },
          { icon: 'Thermometer', title: 'Çevresel', body: 'Sıcaklık, titreşim, EMC.' },
        ],
      },
    ],
  },

  {
    id: 'savunma-diplomasi',
    title: 'Savunma Diplomasisi',
    kicker: 'İttifak · İhracat · Denge',
    intro:
      'Silah satışı, bir ticari işlem değil, uzun vadeli bir ilişkidir. Diplomasi, tedarikin diğer yüzüdür.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'İttifaklar, savunma tedarikini şekillendirir. Ortak standartlar, birlikte çalışabilirlik (interoperability) sağlar. Aynı mühimmat, aynı haberleşme ve aynı prosedürler; ortak harekâtı mümkün kılar. İttifak, sadece güvenlik değil, standart birliğidir.',
          'İhracat, siyasi bir araçtır. Bir ülkeye platform satmak, eğitim, bakım ve yazılım güncellemesiyle on yıllara yayılan bir bağ kurar. Ancak ihracat, insan hakları ve bölgesel istikrar açısından değerlendirilir. Denetimsiz ihracat, çatışmayı körükler.',
          'Teknoloji transferi, hassas bir denge işidir. Alıcı ülke, üretim veya montaj hakkı ister; satıcı, kritik teknolojiyi korumak ister. Transfer, genellikle alt sistemlerle sınırlıdır. En kritik teknoloji (motor, yazılım çekirdeği) genellikle paylaşılmaz. Denge, müzakereyle kurulur.',
          'Bağımlılık ve özerklik arasındaki gerilim, her tedarik kararında vardır. Hazır alım hızlıdır ama bağımlılık yaratır. Yerli geliştirme yavaştır ama özerklik sağlar. Doğru strateji, ikisini karıştırmaktır: kritik alanlarda yerli, diğerlerinde iş birliği.',
          'Güven inşası, savunma diplomasisinin görünmez sermayesidir. Ortak tatbikat, eğitim programı ve personel değişimi; güveni artırır. Güven olmadan, teknoloji paylaşımı ve ortak üretim mümkün değildir. İlişki, sözleşmeden önce kurulur.',
        ],
      },
      {
        type: 'table',
        title: 'Diplomasi araçları',
        columns: [
          { key: 'arac', label: 'Araç' },
          { key: 'amac', label: 'Amaç' },
        ],
        rows: [
          { arac: 'İttifak', amac: 'Birlikte çalışabilirlik' },
          { arac: 'İhracat', amac: 'Uzun vadeli bağ' },
          { arac: 'Teknoloji transferi', amac: 'Kapasite, denge' },
          { arac: 'Tatbikat', amac: 'Güven inşası' },
        ],
        note: 'İlişki, sözleşmeden önce kurulur.',
      },
    ],
  },

  {
    id: 'savunma-medya',
    title: 'Savunma ve Enformasyon',
    kicker: 'Açık kaynak · Dezenformasyon · Algı',
    intro:
      'Modern çatışmada ilk hedef radar değil, algıdır. Enformasyon, silah kadar etkili olabilir.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Açık kaynak istihbaratı (OSINT), kamuya açık verilerden bilgi üretir. Uydu görüntüleri, sosyal medya, gemi takip sistemleri ve resmî açıklamalar. OSINT, hızlı ve düşük maliyetlidir; ancak doğrulama gerektirir. Her görüntü gerçek değildir.',
          'Dezenformasyon, kasıtlı yanlış bilgi yaymaktır. Amaç, karar vericileri yanıltmak, kamuoyunu bölmek veya panik yaratmaktır. Eski görüntüler, bağlamdan koparılmış videolar ve sahte hesaplar; yaygın araçlardır. Doğrulama, ilk savunmadır.',
          'Algı harekâtı, düşmanın karar döngüsünü etkilemeyi hedefler. Caydırıcılık mesajı, güç gösterisi ve psikolojik baskı. Ancak algı yönetimi, yanlış bilgiyle değil, tutarlı mesajla sürdürülebilir. Yalan bir kez ortaya çıkarsa, tüm mesajlar güven kaybeder.',
          'Medya okuryazarlığı, sivil savunmanın parçasıdır. Kaynağı sorgulamak, tarihi kontrol etmek ve çapraz doğrulama yapmak. Bir görüntünün nerede, ne zaman çekildiği; ters görsel arama ile kontrol edilir. Hızlı paylaşım, yanlış bilginin yakıtıdır.',
          'Şeffaflık ve hesap verebilirlik, kurumsal güvenin temelidir. Savunma kurumları, kamuoyunu bilgilendirirken güvenlik ile açıklık arasında denge kurar. Aşırı gizlilik, spekülasyon ve güvensizlik üretir. Doğru iletişim, kriz anında en güçlü araçtır.',
        ],
      },
      {
        type: 'cards',
        title: 'Dört başlık',
        columns: 2,
        items: [
          { icon: 'Eye', title: 'OSINT', body: 'Açık veri. Hızlı ama doğrulama şart.' },
          { icon: 'AlertTriangle', title: 'Dezenformasyon', body: 'Kasıtlı yalan. Çapraz kontrol.' },
          { icon: 'Target', title: 'Algı', body: 'Karar döngüsü. Tutarlı mesaj.' },
          { icon: 'BookOpen', title: 'Okuryazarlık', body: 'Kaynak, tarih, doğrulama.' },
        ],
      },
      {
        type: 'callout',
        tone: 'info',
        title: 'Doğrulama',
        body:
          'Bir görüntü veya iddia, tek kaynaktan doğrulanmaz. Ters görsel arama, konum tespiti ve bağımsız kaynak kontrolü gerekir. Hızlı yayılan bilgi, doğru bilgi değildir. Şüphe, enformasyon çağında bir erdemdir.',
      },
    ],
  },

  {
    id: 'savunma-kariyer',
    title: 'Savunmada Kariyer',
    kicker: 'Mühendislik · Program · Saha',
    intro:
      'Savunma sanayii, teknik derinlik ve disiplin ister. Kariyer, sabırla ve merakla inşa edilir.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Mühendislik yolları: elektrik-elektronik, makine, yazılım, malzeme ve havacılık. Her alan, farklı bir alt sistemde derinleşir. İlk yıllar, temel beceri ve sistem anlayışı kazanmaya ayrılır. Uzmanlaşma, zamanla ve projeyle gelir.',
          'Sistem mühendisliği, parçaları birleştirme disiplinidir. Gereksinim analizi, arayüz yönetimi ve entegrasyon. Sistem mühendisi, hem teknik hem iletişim becerisi ister. En büyük hatalar, genellikle arayüzlerde ortaya çıkar. Uyum, parçadan önemlidir.',
          'Program yönetimi, takvim, bütçe ve risk yönetimidir. Bir projenin gecikmesi, çoğu zaman teknoloji değil, koordinasyon sorunudur. Program yöneticisi, teknik ekiple yönetim arasında köprü kurar. İletişim, teknik kadar kritiktir.',
          'Saha ve test mühendisliği, teoriyi gerçekle sınar. Test, ölçüm ve hata ayıklama. Saha, en dürüst öğretmendir; laboratuvarda çalışan sistem, sahada farklı davranabilir. Saha deneyimi, tasarımı iyileştirir. Bu yüzden mühendisler, sahada zaman geçirmelidir.',
          'Etik ve güvenlik soruşturması, kariyerin parçasıdır. Gizlilik, sadakat ve sorumluluk. Savunmada çalışmak, sadece teknik değil, etik bir taahhüttür. Tasarımın kullanımını düşünmek, mühendislik sorumluluğudur. Güç, sorumlulukla anlam kazanır.',
        ],
      },
      {
        type: 'table',
        title: 'Kariyer yolları',
        columns: [
          { key: 'yol', label: 'Yol' },
          { key: 'odak', label: 'Odak' },
        ],
        rows: [
          { yol: 'Mühendislik', odak: 'Alt sistem, tasarım' },
          { yol: 'Sistem', odak: 'Entegrasyon, arayüz' },
          { yol: 'Program', odak: 'Takvim, bütçe, risk' },
          { yol: 'Saha/test', odak: 'Ölçüm, doğrulama' },
        ],
        note: 'Uyum, parçadan önemlidir; en büyük hatalar arayüzlerde çıkar.',
      },
    ],
  },
]
