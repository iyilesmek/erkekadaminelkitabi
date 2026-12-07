export const tamirParts8 = [
  {
    id: 'kombi-ariza-mantigi',
    title: 'Kombi Arıza Mantığı: Kodu Okumak',
    kicker: 'Kod · Sensör · Emniyet',
    intro:
      'Kombi arıza kodu, bir teşhis değil, bir işarettir. Kod, nereden bakılacağını söyler; nedeni söylemez.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Kombi ekranındaki arıza kodu (E01, F28, A03 gibi), üreticiye göre farklı anlamlar taşır. Aynı kod, bir markada ateşleme hatası, diğerinde basınç düşüklüğü olabilir. Bu yüzden ilk adım, kombinin kullanım kılavuzundaki kod tablosuna bakmaktır. Kod, genel bir kategori verir; kesin neden için kontrol gerekir.',
          'En yaygın arıza grupları: ateşleme (alev oluşmaması), sıcak su (kullanım suyu ısınmaması), basınç (düşük/yüksek), sıcaklık (aşırı ısınma), fan/pompa (devir veya ses) ve sensör (hatalı okuma). Her grup, farklı bir kontrol zinciri gerektirir. Kod, bu zincirin giriş noktasıdır.',
          'Ateşleme sorunu: gaz vanası kapalı, gaz basıncı düşük, iyonizasyon elektrodu kirli, ateşleme trafosu arızalı olabilir. İlk kontrol, gaz vanasının açık ve gazın mevcut olduğundan emin olmaktır. Elektrot temizliği, yetkili servis işidir; gaz hattına müdahale kesinlikle yapılmaz.',
          'Basınç sorunu: tesisatta hava, kaçak veya genleşme tankı arızası. Basınç düşükse su takviyesi yapılır; ancak sürekli düşüyorsa kaçak vardır. Basınç yüksekse emniyet ventili açılır; genleşme tankı basıncı kontrol edilir. Basınç, kombinin sağlık göstergesidir.',
          'Sensör ve fan: sıcaklık sensörü, basınç sensörü, hava akış sensörü ve fan. Kirli sensör, hatalı okuma ve gereksiz kapanma yapar. Fan sesi veya devir sorunu, yanma verimini düşürür. Bu parçalar, yetkili servis tarafından kontrol edilmelidir. Kullanıcı, sadece gözlem ve basit kontroller yapabilir.',
        ],
      },
      {
        type: 'table',
        title: 'Arıza grupları',
        columns: [
          { key: 'grup', label: 'Grup' },
          { key: 'belirti', label: 'Belirti' },
          { key: 'kontrol', label: 'İlk kontrol' },
        ],
        rows: [
          { grup: 'Ateşleme', belirti: 'Alev yok', kontrol: 'Gaz vanası' },
          { grup: 'Sıcak su', belirti: 'Su ısınmıyor', kontrol: 'Eşanjör, sensör' },
          { grup: 'Basınç', belirti: 'Düşük/yüksek', kontrol: 'Kaçak, tank' },
          { grup: 'Fan/pompa', belirti: 'Ses, devir', kontrol: 'Servis' },
          { grup: 'Sensör', belirti: 'Hatalı okuma', kontrol: 'Servis' },
        ],
        note: 'Kod, kategori verir; neden için zincir kontrolü gerekir.',
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'Gaz ve emniyet',
        body:
          'Kombi içi gaz hattı, yanma odası ve emniyet ventili; yetkili servis işidir. Kullanıcı, sadece basınç okuma, su takviyesi ve filtre temizliği gibi sınırlı işlemleri yapabilir. Gaz kokusu varsa, hiçbir düğmeye dokunmadan vanayı kapat, havalandır ve 187\'yi ara. Kombi, bir emniyet cihazıdır; kurcalamak, hayatı riske atar.',
      },
    ],
  },

  {
    id: 'camasir-makinesi',
    title: 'Çamaşır Makinesi: Arıza Rehberi',
    kicker: 'Su · Tahliye · Tambur',
    intro:
      'Çamaşır makinesi arızalarının çoğu, filtre ve hortum gibi basit noktalardan kaynaklanır. Önce en ucuz ihtimali kontrol et.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Su almıyor: musluk kapalı, giriş hortumu bükülmüş, giriş filtresi tıkalı veya su kesintisi. İlk kontrol, musluğun açık ve hortumun düz olduğundan emin olmaktır. Giriş filtresi (musluk tarafındaki küçük süzgeç), kireç ve tortuyla tıkanabilir; temizlenmesi basit bir işlemdir.',
          'Su tahliye etmiyor: tahliye hortumu tıkalı, pompa filtresi tıkalı veya pompa arızalı. Pompa filtresi, makinenin alt ön kısmındadır; açmadan önce yere havlu ve kap koy. Filtre, saç, düğme ve yabancı cisimle tıkanabilir. Filtre temizliği, kullanıcı tarafından yapılabilir.',
          'Tambur dönmüyor: kayış kopmuş/gevşemiş, motor kömürü bitmiş veya kapı kilidi arızalı. Kayış, arka kapağın altında görünür; kopmuşsa değiştirilir. Motor kömürü, uzun kullanımda aşınır; değişimi servis işidir. Kapı kilidi, makine çalışmıyorsa ve hata kodu veriyorsa kontrol edilir.',
          'Aşırı titreme ve ses: makine dengesiz, nakliye vidaları takılı, ayaklar ayarsız veya tambur yatağı aşınmış. Makine, düz zeminde ve ayakları dengede olmalıdır. Nakliye vidaları (yeni makinede) çıkarılmamışsa, tambur serbest dönmez ve ciddi hasar oluşur. Yatak sesi (uğultu), servis gerektirir.',
          'Su kaçağı: kapı contası yırtık, hortum gevşek/çatlak, pompa contası arızalı veya deterjan çekmecesi tıkalı. Kapı contası, en sık kaçak noktasıdır; temizlenmeli ve yırtık varsa değiştirilmelidir. Hortum bağlantıları, kelepçeyle sıkı olmalıdır. Kaçak, zemine ve alt komşuya zarar vermeden durdurulmalıdır.',
        ],
      },
      {
        type: 'table',
        title: 'Belirti ve neden',
        columns: [
          { key: 'belirti', label: 'Belirti' },
          { key: 'neden', label: 'Olası neden' },
          { key: 'cozum', label: 'Çözüm' },
        ],
        rows: [
          { belirti: 'Su almıyor', neden: 'Musluk/filtre', cozum: 'Aç, filtre temizle' },
          { belirti: 'Tahliye yok', neden: 'Pompa filtresi', cozum: 'Filtre temizle' },
          { belirti: 'Tambur dönmüyor', neden: 'Kayış/kömür', cozum: 'Servis' },
          { belirti: 'Titreme', neden: 'Denge/vida', cozum: 'Ayarla, vida çıkar' },
          { belirti: 'Kaçak', neden: 'Conta/hortum', cozum: 'Değiştir, sık' },
        ],
        note: 'Önce filtre, hortum ve denge; sonra servis.',
      },
      {
        type: 'callout',
        tone: 'info',
        title: 'Filtre bakımı',
        body:
          'Pompa filtresi, 2-3 ayda bir temizlenmelidir. Filtre tıkalıysa, makine suyu tahliye edemez ve hata verir. Filtreyi açmadan önce makineyi kapat, fişi çek ve yere havlu koy. Filtre kapağındaki küçük tahliye hortumu ile suyu boşaltabilirsin. Bu basit bakım, servis çağırma ihtiyacının büyük kısmını ortadan kaldırır.',
      },
    ],
  },

  {
    id: 'bulasik-makinesi',
    title: 'Bulaşık Makinesi: Arıza Rehberi',
    kicker: 'Su · Tahliye · Isıtma',
    intro:
      'Bulaşık makinesi, su ve ısı sistemlerinin birleşimidir. Arızaların çoğu, filtre ve tuz sistemiyle ilgilidir.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Bulaşıklar kirli çıkıyor: filtre tıkalı, püskürtme kolları tıkalı, deterjan yetersiz veya tuz bitmiş. Filtre, makinenin tabanında; yemek artığı ve yağla tıkanır. Püskürtme kollarındaki delikler, kireçle tıkanabilir; sirkeli suyla temizlenir. Tuz, su sertliğine göre ayarlanmalıdır.',
          'Su almıyor: musluk kapalı, giriş hortumu bükülmüş, aquastop filtresi tıkalı veya su kesintisi. Giriş filtresi, musluk tarafında; kireç ve tortuyla tıkanır. Aquastop (emniyet hortumu), kaçak durumunda suyu keser; arızalanırsa değiştirilir. Musluk ve hortum, ilk kontrol noktasıdır.',
          'Su tahliye etmiyor: tahliye hortumu tıkalı, pompa tıkalı veya pompa arızalı. Tahliye hortumu, lavabo sifonuna bağlıdır; tıkanıklık sık görülür. Pompa, yemek artığıyla tıkanabilir; temizlenmesi gerekir. Tahliye sorunu, su birikmesi ve koku yapar.',
          'Isıtma yok: rezistans arızalı, termostat/sensör arızalı veya ısıtma rölesi bozuk. Isıtma olmadan bulaşıklar temizlenmez ve kurumaz. Rezistans kontrolü, multimetre ile yapılabilir ama elektrik bilgisi gerektirir. Şüphe varsa, fiş çekilip servis çağrılmalıdır.',
          'Koku ve tortu: filtre temizliği, tuz seviyesi, deterjan kalitesi ve düzenli boş çalıştırma. Ayda bir, makine boşken yüksek sıcaklıkta çalıştırmak, yağ ve tortuyu temizler. Kapı contası, nem ve küf tutabilir; düzenli silinmelidir. Bakım, arızadan ucuzdur.',
        ],
      },
      {
        type: 'table',
        title: 'Belirti ve çözüm',
        columns: [
          { key: 'belirti', label: 'Belirti' },
          { key: 'neden', label: 'Olası neden' },
          { key: 'cozum', label: 'Çözüm' },
        ],
        rows: [
          { belirti: 'Kirli bulaşık', neden: 'Filtre/kol', cozum: 'Temizle, tuz ekle' },
          { belirti: 'Su almıyor', neden: 'Musluk/filtre', cozum: 'Aç, filtre temizle' },
          { belirti: 'Tahliye yok', neden: 'Hortum/pompa', cozum: 'Temizle' },
          { belirti: 'Isıtma yok', neden: 'Rezistans/sensör', cozum: 'Servis' },
        ],
        note: 'Ayda bir boş sıcak yıkama, yağ ve tortuyu temizler.',
      },
    ],
  },

  {
    id: 'buzdolabi',
    title: 'Buzdolabı: Soğutma Sorunları',
    kicker: 'Kompresör · Gaz · Sensör',
    intro:
      'Buzdolabı arızası, gıda kaybı demektir. Erken müdahale, hem gıdayı hem maliyeti korur.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Soğutmuyor: kapı contası yırtık, termostat yanlış ayarlı, hava kanalları tıkalı, kompresör arızalı veya gaz kaçağı. İlk kontrol, kapı contasının sıkı kapanması ve iç hava kanallarının önünün açık olmasıdır. Aşırı dolu buzdolabı, hava dolaşımını engeller ve soğutmayı bozar.',
          'Aşırı soğutuyor/donuyor: termostat arızalı, sensör hatalı veya hava kanalı ayarı bozuk. Sebze bölmesi donuyorsa, hava kanalı fazla açık olabilir. Sıcaklık ayarı, mevsim ve yüke göre yapılmalıdır. Kışın daha düşük, yazın daha yüksek ayar gerekebilir.',
          'Su birikiyor: tahliye deliği tıkalı. Buzdolabının arka alt kısmındaki tahliye deliği, yemek artığı ve buzla tıkanır. Ilık su ve ince tel ile açılabilir. Tahliye tıkanıklığı, suyun tabana birikmesine ve kokuya yol açar. Basit ama sık görülen bir sorundur.',
          'Ses ve titreşim: buzdolabı dengesiz, kompresör titreşimi veya fan arızası. Buzdolabı, düz zeminde ve duvardan hafif uzakta olmalıdır. Kompresör sesi normaldir; ancak sürekli uğultu veya tıkırtı, arıza işareti olabilir. Fan sesi, buzlanma veya yatak aşınmasından kaynaklanabilir.',
          'Buzlanma (no-frost modellerde): defrost sistemi arızalı, rezistans veya sensör bozuk. No-frost buzdolabında buzlanma, defrost sisteminin çalışmadığını gösterir. Bu, servis gerektiren bir arızadır. Manuel defrost modellerde buzlanma normaldir; düzenli çözme gerekir. Model tipi, arıza yorumunu değiştirir.',
        ],
      },
      {
        type: 'cards',
        title: 'Dört kontrol',
        columns: 2,
        items: [
          { icon: 'Snowflake', title: 'Conta', body: 'Sıkı kapanmalı. Yırtık = soğuk kaçağı.' },
          { icon: 'Wind', title: 'Hava', body: 'Kanallar açık, aşırı dolu değil.' },
          { icon: 'Droplets', title: 'Tahliye', body: 'Arka alt delik tıkalıysa su birikir.' },
          { icon: 'Thermometer', title: 'Ayar', body: 'Mevsime göre. Donuyorsa kanal.' },
        ],
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'Gaz ve kompresör',
        body:
          'Soğutucu gaz ve kompresör, uzman işidir. Gaz kaçağı, çevre ve sağlık riski taşır; yetkisiz müdahale yasaktır. Kompresör değişimi, ciddi maliyet ve teknik bilgi gerektirir. Buzdolabını yatırarak taşımak, kompresör yağının kaçmasına yol açabilir; taşıma sonrası en az 4 saat dik bekletilmelidir.',
      },
    ],
  },

  {
    id: 'klima-bakim',
    title: 'Klima: Bakım ve Arıza',
    kicker: 'Filtre · Gaz · Drenaj',
    intro:
      'Klima, hem konfor hem sağlık cihazıdır. Kirli filtre, hem verimi düşürür hem havayı kirletir.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Filtre temizliği, en basit ve en etkili bakımdır. İç ünite filtresi, 2-4 haftada bir temizlenmelidir. Tozlu filtre, hava akışını azaltır, soğutmayı zayıflatır ve kompresörü yorar. Filtre, ılık suyla yıkanır, tamamen kuruduktan sonra takılır. Nemli filtre, küf ve koku yapar.',
          'Soğutmuyor: gaz eksikliği, kirli filtre, kirli dış ünite veya kompresör arızası. Gaz eksikliği, genellikle kaçak demektir; sadece gaz dolumu yeterli değildir, kaçak bulunmalıdır. Dış ünite, toz ve yaprakla tıkanabilir; temizlenmelidir. Soğutma sorunu, gaz ve temizlikle başlar.',
          'Su damlatıyor: drenaj hortumu tıkalı veya eğimi bozuk. İç ünitede biriken yoğuşma suyu, drenaj hortumuyla dışarı atılır. Hortum tıkanırsa, su iç üniteden damlar. Hortumun eğimi, suyun akmasını sağlamalıdır. Drenaj temizliği, basit ama önemli bir bakımdır.',
          'Koku: kirli filtre, küf, drenaj birikintisi veya evaporatör kirliliği. Klima, nemli ortamda çalıştığı için küf riski taşır. Filtre ve evaporatör temizliği, koku sorununu çözer. Klima temizleyici sprey, evaporatöre uygulanabilir; ancak elektrik kesilmiş olmalıdır. Düzenli bakım, kokuyu önler.',
          'Gaz ve montaj: gaz dolumu ve kaçak tespiti, yetkili servis işidir. Montaj kalitesi, klimanın ömrünü belirler; yanlış montaj, gaz kaçağı ve verim kaybı yapar. Dış ünite, gölgeli ve hava akışı iyi bir yere konmalıdır. Klima, yılda bir profesyonel bakımdan geçmelidir.',
        ],
      },
      {
        type: 'table',
        title: 'Klima sorunları',
        columns: [
          { key: 'belirti', label: 'Belirti' },
          { key: 'neden', label: 'Olası neden' },
          { key: 'cozum', label: 'Çözüm' },
        ],
        rows: [
          { belirti: 'Soğutmuyor', neden: 'Gaz/filtre', cozum: 'Temizle, servis' },
          { belirti: 'Su damlatıyor', neden: 'Drenaj', cozum: 'Hortum temizle' },
          { belirti: 'Koku', neden: 'Küf/filtre', cozum: 'Temizle' },
          { belirti: 'Ses', neden: 'Dış ünite', cozum: 'Servis' },
        ],
        note: 'Filtre 2-4 haftada bir; yılda bir profesyonel bakım.',
      },
    ],
  },

  {
    id: 'su-aritma',
    title: 'Su Arıtma ve Filtre Sistemleri',
    kicker: 'Filtre · Membran · Değişim',
    intro:
      'Su arıtma, düzenli filtre değişimiyle çalışır. Değişmeyen filtre, arıtma değil, kirlilik kaynağı olur.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Su arıtma cihazı, genellikle üç aşamalı ön filtre (sediment, karbon) ve ters ozmoz (RO) membranından oluşur. Sediment filtre, tortu ve partikülü; karbon filtre, klor ve tadı; membran, çözünmüş maddeleri tutar. Her filtre, farklı bir işlev görür ve farklı aralıkta değişir.',
          'Filtre değişim aralığı: sediment ve karbon 6-12 ay, membran 2-3 yıl (su kalitesine göre). Tıkalı filtre, su akışını azaltır ve arıtma kalitesini düşürür. Değişim zamanı, genellikle cihazın gösterge panelinde veya etiketle hatırlatılır. Erken değişim, geç değişimden daha güvenlidir.',
          'Su akışı azaldı: filtre tıkalı, membran tıkalı, tank basıncı düşük veya giriş basıncı yetersiz. İlk kontrol, filtrelerin değişim zamanıdır. Tank (basınç tankı) hava basıncı, zamanla düşer; kontrol edilmelidir. Giriş basıncı düşükse, pompa gerekebilir.',
          'Tat/koku sorunu: karbon filtre ömrünü doldurmuş, membran hasarlı veya tank kirlenmiş. Karbon filtre, klor ve organik maddeleri tutar; ömrü dolunca tat bozulur. Membran hasarı, arıtma kalitesini düşürür. Tank temizliği veya değişimi, koku sorununu çözebilir.',
          'Kaçak: bağlantı gevşek, conta aşınmış veya filtre yuvası çatlak. Kaçak, dolap içinde nem ve hasara yol açar. Bağlantılar sıkılmalı, contalar değiştirilmelidir. Cihaz, düzenli kontrol edilmeli; kaçak erken fark edilmelidir. Su arıtma, bir bakım sistemidir; kurulumla bitmez.',
        ],
      },
      {
        type: 'cards',
        title: 'Dört parça',
        columns: 2,
        items: [
          { icon: 'Filter', title: 'Sediment', body: 'Tortu, partikül. 6-12 ay.' },
          { icon: 'Droplets', title: 'Karbon', body: 'Klor, tat. 6-12 ay.' },
          { icon: 'Layers', title: 'Membran', body: 'Çözünmüş madde. 2-3 yıl.' },
          { icon: 'Gauge', title: 'Tank', body: 'Basınç. Zamanla düşer.' },
        ],
      },
    ],
  },

  {
    id: 'kucuk-aletler',
    title: 'Küçük Ev Aletleri',
    kicker: 'Süpürge · Ütü · Blender',
    intro:
      'Küçük aletler, büyük arıza yapmaz; ama düzenli bakım ister. Çoğu sorun, basit temizlikle çözülür.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Elektrikli süpürge: emiş gücü düşükse, toz haznesi dolu, filtre tıkalı, hortum tıkalı veya boru ekleri gevşek. Filtre, düzenli yıkanmalı ve kurutulmalıdır. Hortum, bükülme veya tıkanma açısından kontrol edilir. Emiş kaybı, genellikle hava yolundaki tıkanıklıktan kaynaklanır.',
          'Ütü: buhar gelmiyor veya damlatıyorsa, kireç birikmiş veya su haznesi yanlış doldurulmuş olabilir. Kireç çözme (self-clean) fonksiyonu düzenli kullanılmalıdır. Musluk suyu, kireç yapar; saf su veya damıtılmış su tercih edilir. Taban plaka, yanmış kalıntıdan temizlenmelidir.',
          'Blender: çalışmıyor veya düzensiz çalışıyorsa, emniyet kilidi (hazne yerine oturmamış), aşırı yüklenme veya motor kömürü aşınması olabilir. Hazne doğru oturmadan çalışmaz; bu bir emniyet özelliğidir. Aşırı yüklenme, motoru durdurabilir; soğutup tekrar denenir. Bıçak, sıvı ve katıyı dengeleyerek çalıştırılır.',
          'Mikrodalga: ısıtmıyorsa, kapı kilidi, magnetron veya sigorta arızalı olabilir. Mikrodalga, yüksek voltaj içerir; kullanıcı müdahalesi tehlikelidir. Kapı contası ve kilit, güvenlik açısından kritiktir. Boş çalıştırma, magnetronu bozabilir; her zaman yiyecek veya su kabı konmalıdır.',
          'Ortak bakım: fiş ve kablo kontrolü, havalandırma deliklerinin açık tutulması, düzenli temizlik. Küçük aletler, toz ve nemden korunmalıdır. Kablo hasarı, elektrik kaçağı riski taşır; hasarlı kablo kullanılmamalıdır. Basit bakım, aletlerin ömrünü uzatır ve yangın riskini azaltır.',
        ],
      },
      {
        type: 'table',
        title: 'Alet ve sorun',
        columns: [
          { key: 'alet', label: 'Alet' },
          { key: 'sorun', label: 'Sık sorun' },
          { key: 'cozum', label: 'Çözüm' },
        ],
        rows: [
          { alet: 'Süpürge', sorun: 'Emiş düşük', cozum: 'Filtre/hortum' },
          { alet: 'Ütü', sorun: 'Buhar yok', cozum: 'Kireç çöz' },
          { alet: 'Blender', sorun: 'Çalışmıyor', cozum: 'Kilit/soğut' },
          { alet: 'Mikrodalga', sorun: 'Isıtmıyor', cozum: 'Servis' },
        ],
        note: 'Mikrodalga ve yüksek voltaj: kullanıcı müdahalesi yok.',
      },
    ],
  },

  {
    id: 'ortak-alan-bakim',
    title: 'Apartman Ortak Alan Bakımı',
    kicker: 'Asansör · Hidrofor · Yangın',
    intro:
      'Ortak alanlar, herkesin ama kimsenin sahiplenmediği alanlardır. Bakım, koordinasyon ve kayıt ister.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Asansör, yılda bir resmî bakım ve periyodik kontrol gerektirir. Bakım kaydı, yasal zorunluluktur. Asansör arızası, can güvenliği riskidir; yetkisiz müdahale yapılmaz. Kabin içi acil buton ve telefon, düzenli kontrol edilmelidir. Asansör, ortak alanın en kritik ve en denetimli parçasıdır.',
          'Hidrofor ve su deposu: bina su basıncını sağlar. Hidrofor arızası, üst katlarda su kesintisi demektir. Su deposu, düzenli temizlenmeli (yılda 1-2 kez) ve kapalı tutulmalıdır. Açık depo, kirlilik ve bakteri riski taşır. Basınç ayarı ve pompa bakımı, yetkili servis işidir.',
          'Yangın sistemleri: yangın söndürücü, alarm, tahliye yolu ve acil aydınlatma. Söndürücüler, yıllık kontrol ve basınç testinden geçmelidir. Tahliye yolu, eşya ile kapatılmamalıdır. Acil aydınlatma, elektrik kesintisinde çalışmalıdır. Yangın sistemi, bir kez kontrol edilip unutulacak bir şey değildir.',
          'Ortak elektrik: merdiven aydınlatması, otomatik kapı, garaj ve dış aydınlatma. Ortak sayaç ve sigorta panosu, düzenli kontrol edilmelidir. Aydınlatma, enerji verimli LED ile değiştirilebilir. Ortak elektrik gideri, yönetim planında şeffaf olmalıdır. Kaçak veya aşırı yük, yangın riski taşır.',
          'Kayıt ve planlama: bakım takvimi, arıza kaydı, usta iletişimi ve bütçe. Ortak alan bakımı, bir yönetim işidir. Düzenli kayıt, hem sorumluluğu hem maliyeti netleştirir. Acil durum numaraları (asansör, elektrik, su, yangın) görünür bir yerde olmalıdır. Ortak alan, birlikte yaşamanın aynasıdır.',
        ],
      },
      {
        type: 'table',
        title: 'Ortak alan',
        columns: [
          { key: 'alan', label: 'Alan' },
          { key: 'siklik', label: 'Sıklık' },
          { key: 'not', label: 'Not' },
        ],
        rows: [
          { alan: 'Asansör', siklik: 'Yıllık + acil', not: 'Yasal, yetkili' },
          { alan: 'Hidrofor', siklik: 'Yıllık', not: 'Basınç, pompa' },
          { alan: 'Su deposu', siklik: '1-2 yıl', not: 'Temizlik, kapalı' },
          { alan: 'Yangın', siklik: 'Yıllık', not: 'Söndürücü, tahliye' },
          { alan: 'Elektrik', siklik: 'Düzenli', not: 'Pano, aydınlatma' },
        ],
        note: 'Kayıt ve takvim, ortak alan bakımının omurgasıdır.',
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'Yetki sınırı',
        body:
          'Asansör, hidrofor, yangın sistemi ve ortak elektrik panosu; yetkili servis ve yasal denetim gerektirir. Yönetim, bu sistemlerde kendi başına müdahale etmemelidir. Sorumluluk, sadece maliyet değil, can güvenliği meselesidir. Doğru usta, doğru kayıt, doğru zamanlama; ortak alanın sigortasıdır.',
      },
    ],
  },
]
