export const swordsParts9 = [
  {
    id: 'dovus-sozlugu',
    title: 'Dövüş Terimleri Sözlüğü',
    kicker: 'A–Z · Beş branş · Ortak dil',
    intro:
      'Dövüş sporlarının kendine özgü bir dili vardır. Bu sözlük, beş branşın ortak ve ayrı terimlerini tek yerde toplar.',
    blocks: [
      {
        type: 'table',
        title: 'Temel terimler',
        columns: [
          { key: 'terim', label: 'Terim' },
          { key: 'anlam', label: 'Anlam' },
          { key: 'branc', label: 'Branş' },
        ],
        rows: [
          { terim: 'Gard', anlam: 'Savunma duruşu', branc: 'Ortak' },
          { terim: 'Jab', anlam: 'Ön elden düz yumruk', branc: 'Boks' },
          { terim: 'Cross', anlam: 'Arka elden düz yumruk', branc: 'Boks' },
          { terim: 'Hook', anlam: 'Yatay yay yumruk', branc: 'Boks' },
          { terim: 'Uppercut', anlam: 'Alttan çene yumruğu', branc: 'Boks' },
          { terim: 'Slip', anlam: 'Baş yana kaydırma', branc: 'Boks' },
          { terim: 'Roundhouse', anlam: 'Dairesel tekme', branc: 'Kickboks/MT' },
          { terim: 'Teep', anlam: 'Öne itiş tekmesi', branc: 'Muay Thai' },
          { terim: 'Low kick', anlam: 'Bacağa tekme', branc: 'Kickboks' },
          { terim: 'Klinç', anlam: 'Yakın temas kontrolü', branc: 'MT/MMA' },
          { terim: 'Plum', anlam: 'Boyun kontrolü (klinç)', branc: 'Muay Thai' },
          { terim: 'Dollyo', anlam: 'Dairesel tekme', branc: 'Tekvando' },
          { terim: 'Sprawl', anlam: 'Takedown savunması', branc: 'MMA/Güreş' },
          { terim: 'Guard', anlam: 'Yer alt pozisyonu', branc: 'BJJ/MMA' },
          { terim: 'Mount', anlam: 'Üst baskı pozisyonu', branc: 'BJJ/MMA' },
        ],
        note: 'Aynı kavram farklı branşlarda farklı adla anılabilir; bağlam önemlidir.',
      },
      {
        type: 'table',
        title: 'İleri terimler',
        columns: [
          { key: 'terim', label: 'Terim' },
          { key: 'anlam', label: 'Anlam' },
        ],
        rows: [
          { terim: 'Pivot', anlam: 'Destek ayağı üzerinde dönüş' },
          { terim: 'Feint', anlam: 'Sahte hareket' },
          { terim: 'Counter', anlam: 'Karşı vuruş' },
          { terim: 'Check', anlam: 'Tekmeyi kaval ile karşılama' },
          { terim: 'Sweep', anlam: 'Yerden ters çevirme' },
          { terim: 'Submission', anlam: 'Bitirici (kilitleme/boğma)' },
          { terim: 'Takedown', anlam: 'Yere indirme' },
          { terim: 'Clinch', anlam: 'Ayakta yakın temas' },
          { terim: 'Underhook', anlam: 'Koltuk altı kol kontrolü' },
          { terim: 'Whizzer', anlam: 'Dış kol sarması' },
        ],
      },
    ],
  },

  {
    id: 'ring-kafes-mat',
    title: 'Ring, Kafes ve Mat: Zemin Farkları',
    kicker: 'Alan · Zemin · Etki',
    intro:
      'Dövüş alanı, branşı ve stratejiyi belirler. Ring, kafes ve mat; her biri farklı bir dövüş mantığı üretir.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Boks ringi, dört halat ve bir tuvalden oluşur. Halatlar, dövüşçüyü içeride tutar; ancak köşeye sıkışmaya da yol açar. Ring zemini genellikle tuvalle kaplıdır; kayma ve denge, zemin kalitesine bağlıdır.',
          'MMA kafesi (octagon), sekiz kenarlı bir alandır. Kafes, dövüşçünün düşmesini engeller; ancak duvara sıkışma stratejisini mümkün kılar. Kafes teli, tutunma ve tırmanma için kullanılır. Bu, ringden tamamen farklı bir taktiktir.',
          'BJJ matı, yer oyununun zeminidir. Mat, düşüşü yumuşatır ve yer tekniklerine izin verir. Mat kalınlığı ve sürtünmesi, hareket hızını etkiler. Judo ve güreş de mat üzerinde yapılır.',
          'Muay Thai ringi, boks ringine benzer; ancak genellikle daha küçüktür ve klinç için alan bırakır. Tekvando alanı ise genellikle mat kaplı düz bir alandır; halat yoktur. Bu, tekvandonun hızlı ayak oyununu destekler.',
          'Zemin farkı, stratejiyi doğrudan etkiler. Ringde köşe, kafeste duvar, matta pozisyon; dövüşçünün yönetmesi gereken alanlardır. Alanı okuyan dövüşçü, rakibini kendi avantajına çeker.',
        ],
      },
      {
        type: 'table',
        title: 'Alan karşılaştırması',
        columns: [
          { key: 'alan', label: 'Alan' },
          { key: 'ozellik', label: 'Özellik' },
          { key: 'strateji', label: 'Strateji' },
        ],
        rows: [
          { alan: 'Boks ringi', ozellik: 'Halat, köşe', strateji: 'Merkez / köşe' },
          { alan: 'MMA kafesi', ozellik: 'Sekiz kenar, tel', strateji: 'Duvar baskısı' },
          { alan: 'BJJ matı', ozellik: 'Yumuşak zemin', strateji: 'Pozisyon' },
          { alan: 'Tekvando alanı', ozellik: 'Düz mat', strateji: 'Hız, mesafe' },
        ],
        note: 'Alan, dövüşün görünmez kuralıdır; onu okuyan kazanır.',
      },
    ],
  },

  {
    id: 'ekipman-bakimi',
    title: 'Ekipman Bakımı ve Hijyen',
    kicker: 'Eldiven · Kask · Sargı',
    intro:
      'Ekipman, dövüşçünün ikinci derisidir. Bakımsız ekipman, performansı düşürür ve enfeksiyon riski taşır.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Eldiven, ter ve bakteriyi en çok tutan ekipmandır. Her seanstan sonra eldivenin içini havalandır, düzenli olarak içini sil. Nemli eldiven, koku ve cilt enfeksiyonu üretir. Eldiven kurutucu veya gazete kâğıdı, nemi emer.',
          'Kask ve kaval koruyucu, terle temas eden yüzeylerdir. Her seanstan sonra nemli bezle silinmeli, düzenli olarak dezenfekte edilmelidir. Paylaşılan ekipman, cilt mantarı ve bakteriyel enfeksiyon riskini artırır.',
          'El sargısı (wrap), her seanstan sonra yıkanmalıdır. Terli sargı, bakteri üretir ve cilt tahrişine yol açar. Sargıyı düzenli olarak değiştirmek, hem hijyen hem dayanıklılık açısından önemlidir.',
          'Dişlik, kişisel ekipmandır ve paylaşılmaz. Kaynatılıp kişiye uyarlanır; düzenli olarak temizlenmelidir. Dişlik, diş ve çene korumasının yanı sıra sarsıntı riskini de bir miktar azaltır.',
          'Ekipman saklama, ömrünü belirler. Ekipmanı serin ve kuru yerde sakla; doğrudan güneşe maruz bırakma. Deri eldivenler, düzenli yağlanmalıdır. Islak ekipmanı çantada bırakmak, küf ve koku üretir.',
        ],
      },
      {
        type: 'table',
        title: 'Bakım takvimi',
        columns: [
          { key: 'ekipman', label: 'Ekipman' },
          { key: 'siklik', label: 'Sıklık' },
          { key: 'islem', label: 'İşlem' },
        ],
        rows: [
          { ekipman: 'Eldiven', siklik: 'Her seans', islem: 'Havalandır, sil' },
          { ekipman: 'Kask', siklik: 'Her seans', islem: 'Nemli bez, dezenfektan' },
          { ekipman: 'Sargı', siklik: 'Her seans', islem: 'Yıka, kurut' },
          { ekipman: 'Dişlik', siklik: 'Her seans', islem: 'Temizle' },
          { ekipman: 'Kaval koruyucu', siklik: 'Haftada bir', islem: 'Dezenfekte' },
        ],
        note: 'Paylaşılan ekipman, enfeksiyon riskini artırır; kişisel ekipman tercih edilmelidir.',
      },
    ],
  },

  {
    id: 'dovus-teknoloji',
    title: 'Dövüşte Teknoloji',
    kicker: 'Video · Sensör · VR',
    intro:
      'Teknoloji, dövüş antrenmanını dönüştürüyor: video analizi, giyilebilir sensörler ve sanal gerçeklik.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Video analizi, modern dövüş antrenmanının temelidir. Her teknik, maç ve sparring kaydedilir; yavaş çekim ve açı analiziyle incelenir. Bu, antrenörün gözünden kaçan hataları ortaya çıkarır.',
          'Giyilebilir sensörler, vuruş hızı, güç ve hareket verilerini ölçer. Eldiven içine yerleştirilen sensörler, yumruk sayısını ve gücünü kaydeder. Bu veriler, antrenman yükünü ve gelişimi takip etmeyi sağlar.',
          'Sanal gerçeklik (VR), dövüş simülasyonları sunar. Dövüşçü, sanal bir rakibe karşı teknik çalışabilir. VR, gerçek sparringin yerini tutmaz; ancak reaksiyon ve karar pratiği için kullanılır.',
          'Elektronik puanlama sistemleri, özellikle tekvandoda devrim yarattı. Sensörlü koruyucular, temas basıncını ölçer ve puanlamayı objektifleştirir. Ancak bu sistemler, oyunun hızını ve stratejisini de değiştirdi.',
          'Teknoloji, antrenmanı zenginleştirir; ancak temel teknik ve disiplinin yerini tutmaz. En iyi sensör bile, doğru formu öğretemez. Teknoloji, bir araçtır; amaç değil.',
        ],
      },
      {
        type: 'cards',
        title: 'Dört araç',
        columns: 2,
        items: [
          { icon: 'Video', title: 'Video analizi', body: 'Teknik ve maç incelemesi. Kör noktaları açar.' },
          { icon: 'Activity', title: 'Sensör', body: 'Vuruş hızı, güç, hacim. Antrenman yükünü takip eder.' },
          { icon: 'Grid2x2', title: 'VR', body: 'Sanal simülasyon. Reaksiyon pratiği; sparring yerine geçmez.' },
          { icon: 'Radar', title: 'Elektronik puanlama', body: 'Tekvandoda objektiflik. Oyunu değiştirdi.' },
        ],
      },
    ],
  },

  {
    id: 'yaslilikta-dovus',
    title: 'Yaşlılıkta Dövüş ve Hareket',
    kicker: 'Uyarlama · Sağlık · Süreklilik',
    intro:
      'Dövüş sporları yaşla bitmez; uyarlanır. Amaç, rekabet değil, hareket ve disiplinin sürekliliğidir.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Yaşla birlikte fiziksel kapasite değişir: kas kütlesi azalır, eklemler sertleşir, toparlanma yavaşlar. Ancak bu, dövüşün bittiği anlamına gelmez. Uyarlanmış antrenman, yaşlılıkta da hareket ve disiplini sürdürür.',
          'Temas azaltılır. Sparring, yaşla birlikte minimuma indirilir veya tamamen bırakılır. Teknik çalışması, pad, kum torbası ve gölge boks; temassız antrenmanın temelidir.',
          'Eklem sağlığı, yaşlılıkta önceliklidir. Isınma, mobilite ve düşük etkili kardiyo (yüzme, bisiklet) öne çıkar. Yüksek etkili plyometrik ve ağır sparring, eklemleri zorlar.',
          'Güç antrenmanı, yaşlılıkta kas kaybını yavaşlatır. Düşük ağırlık, yüksek tekrar ve kontrollü hareket; kas ve kemik sağlığını korur. Denge çalışması, düşme riskini azaltır.',
          'Dövüş, yaşlılıkta bir “performans” değil, bir “yaşam biçimi”dir. Disiplin, saygı ve hareket; yaşla birlikte daha da değerli hâle gelir. Amaç, ringde kazanmak değil, hayatta güçlü kalmaktır.',
        ],
      },
      {
        type: 'table',
        title: 'Yaşa göre uyarlama',
        columns: [
          { key: 'yas', label: 'Yaş' },
          { key: 'odak', label: 'Odak' },
          { key: 'kacin', label: 'Kaçın' },
        ],
        rows: [
          { yas: '40–50', odak: 'Teknik, kondisyon', kacin: 'Aşırı sparring' },
          { yas: '50–60', odak: 'Mobilite, güç', kacin: 'Yüksek etki' },
          { yas: '60+', odak: 'Hareket, denge', kacin: 'Temas, plyometri' },
        ],
        note: 'Yaş, dövüşün bitişi değil, uyarlanmasıdır.',
      },
    ],
  },

  {
    id: 'antrenman-gunlugu',
    title: 'Antrenman Günlüğü Tutma',
    kicker: 'Kayıt · Takip · Gelişim',
    intro:
      'Ölçülmeyen gelişmez. Antrenman günlüğü, dövüşçünün en sessiz ama en etkili aracıdır.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Antrenman günlüğü, her seansın kaydıdır: ne çalışıldı, nasıl gitti, ne öğrenildi. Bu kayıt, gelişimi görünür kılar ve tekrarlayan hataları ortaya çıkarır. Hafıza yanıltıcıdır; yazılı kayıt dürüsttür.',
          'Günlükte neler olmalı? Tarih, süre, odak (teknik/kondisyon/sparring), yapılan driller, hisler (enerji, ağrı), ve bir sonraki seans için not. Bu bilgiler, antrenman yükünü ve toparlanmayı takip etmeyi sağlar.',
          'Video kaydı, günlüğün tamamlayıcısıdır. Hissettiğin ile yaptığın arasındaki farkı gösterir. Her hafta bir teknik kaydetmek, ilerlemeyi somutlaştırır. Eski ve yeni kayıtları karşılaştırmak, motivasyonu artırır.',
          'Günlük, antrenörle iletişimin aracıdır. Antrenör, günlüğü okuyarak dövüşçünün durumunu anlar. Ağrı, yorgunluk veya motivasyon düşüklüğü, günlükte erken görünür.',
          'Günlük tutmak, disiplinin kendisidir. Her gün birkaç dakika ayırmak, dövüşçünün kendine ve sporuna verdiği değeri gösterir. Küçük bir alışkanlık, büyük bir fark yaratır.',
        ],
      },
      {
        type: 'table',
        title: 'Günlük şablonu',
        columns: [
          { key: 'alan', label: 'Alan' },
          { key: 'ornek', label: 'Örnek' },
        ],
        rows: [
          { alan: 'Tarih / süre', ornek: '12 Mart · 75 dk' },
          { alan: 'Odak', ornek: 'Savunma + klinç' },
          { alan: 'Driller', ornek: 'Slip–cross, plum–diz' },
          { alan: 'His', ornek: 'Enerji iyi, sol diz hafif ağrı' },
          { alan: 'Not', ornek: 'Yarın sol diz dinlendir' },
        ],
        note: 'Ölçülmeyen gelişmez. Günlük, gelişimin aynasıdır.',
      },
    ],
  },

  {
    id: 'rehabilitasyon',
    title: 'Sakatlık Rehabilitasyonu',
    kicker: 'Dinlenme · Kademe · Dönüş',
    intro:
      'Sakatlık, dövüşçünün kariyerinde kaçınılmazdır. Önemli olan, doğru rehab ve kademeli dönüştür.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Sakatlık sonrası ilk hedef, ağrı ve iltihabı kontrol etmektir. Buz, kompresyon, elevasyon ve dinlenme; akut dönemin temelidir. Ancak uzun süreli tam hareketsizlik, kas kaybı ve sertliğe yol açar.',
          'İkinci hedef, hareket açıklığını geri kazanmaktır. Ağrısız hareket, rehabın ilk basamağıdır. Zorlama, iyileşmeyi geciktirir. Her gün küçük ilerleme, büyük fark yaratır.',
          'Üçüncü hedef, kuvveti yeniden inşa etmektir. Düşük yükle başlanır, kademeli artırılır. Sakat bölge kadar, çevre kaslar ve zincir de çalıştırılır. Örneğin diz sakatlığında kalça ve ayak bileği de güçlendirilir.',
          'Dördüncü hedef, spora özgü harekete dönüştür. Teknik driller, pad ve hafif sparring; kademeli olarak eklenir. Ağrı artarsa bir adım geri gidilir. Bu, gerileme değil, ayarlamadır.',
          'Rehabilitasyon, sabır işidir. Erken dönüş, sakatlığın tekrarına yol açar. Hekim ve fizyoterapist onayı olmadan tam yüklenmeye geçilmez. Sağlık, performanstan önce gelir.',
        ],
      },
      {
        type: 'table',
        title: 'Rehab aşamaları',
        columns: [
          { key: 'asama', label: 'Aşama' },
          { key: 'odak', label: 'Odak' },
          { key: 'sure', label: 'Tipik süre' },
        ],
        rows: [
          { asama: '1 · Akut', odak: 'Ağrı, iltihap', sure: '1–3 gün' },
          { asama: '2 · Hareket', odak: 'Açıklık', sure: '1–2 hafta' },
          { asama: '3 · Kuvvet', odak: 'Kas gücü', sure: '2–6 hafta' },
          { asama: '4 · Spor', odak: 'Teknik dönüş', sure: 'Değişken' },
        ],
        note: 'Her aşama, bir öncekinin tamamlanmasını bekler. Acele, nüksü getirir.',
      },
    ],
  },

  {
    id: 'uyku-toparlanma',
    title: 'Uyku ve Toparlanma Protokolü',
    kicker: 'Uyku · Beslenme · Stres',
    intro:
      'Antrenman kası yıkar; uyku inşa eder. Dövüşçü için uyku, en güçlü performans artırıcıdır.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Uyku, 7–9 saat olmalıdır. Derin uyku sırasında büyüme hormonu salgılanır, kas onarılır, sinir sistemi yenilenir. Yetersiz uyku, reaksiyon süresini ve karar kalitesini düşürür; bu, ringde doğrudan kayıp demektir.',
          'Uyku hijyeni, kaliteli uyku için şarttır. Aynı saatte yatmak ve kalkmak, karanlık ve serin oda, yatmadan önce ekran payı. Kafein, yatmadan 6 saat önce kesilmelidir. Alkol, uykuyu bölerek kalitesini düşürür.',
          'Beslenme, toparlanmanın yakıtıdır. Protein, karbonhidrat ve sağlıklı yağ; öğünlere dağıtılır. Antrenman sonrası protein ve karbonhidrat, kas onarımını hızlandırır. Hidrasyon, performansın görünmez belirleyicisidir.',
          'Stres yönetimi, toparlanmanın parçasıdır. Kronik stres, kortizolu yükseltir ve kas yıkımını artırır. Nefes, meditasyon, doğa yürüyüşü; stresi yönetmenin araçlarıdır. Zihinsel dinlenme, fiziksel dinlenme kadar önemlidir.',
          'Aktif dinlenme, hafif hareketle kan akışını artırır. Yürüyüş, yüzme, mobilite; toparlanmayı hızlandırır. Tam hareketsizlik her zaman en iyi seçenek değildir. Dinlenme günleri, programın parçasıdır.',
        ],
      },
      {
        type: 'cards',
        title: 'Dört sütun',
        columns: 2,
        items: [
          { icon: 'Moon', title: 'Uyku', body: '7–9 saat. En güçlü performans artırıcı.' },
          { icon: 'Beef', title: 'Beslenme', body: 'Protein + karbonhidrat + hidrasyon.' },
          { icon: 'Wind', title: 'Stres', body: 'Kronik stres kas yıkar. Nefes, doğa, dinlenme.' },
          { icon: 'RotateCcw', title: 'Aktif dinlenme', body: 'Hafif hareket kan akışını artırır.' },
        ],
      },
      {
        type: 'callout',
        tone: 'info',
        title: 'En ucuz doping',
        body:
          'Uyku, yasal ve ücretsiz en güçlü performans artırıcıdır. Hiçbir takviye, uyku eksikliğini telafi edemez. Antrenman programı kadar, uyku programı da ciddiye alınmalıdır.',
      },
    ],
  },

  {
    id: 'hakem-puanlama',
    title: 'Hakem ve Puanlama Okuma',
    kicker: 'Kriter · Skor · Strateji',
    intro:
      'Maçı dövüşçü yapar, hakem puanlar. Puanlama mantığını bilen dövüşçü, maçı kendi lehine kurgular.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Boks puanlaması, temiz isabet, ring kontrolü ve agresiflik üzerine kuruludur. Her raunt, 10–9 sistemiyle puanlanır; raunt kazanan 10, kaybeden 9 alır. Nakavt veya ağır baskı, 10–8’e yol açar. Rakibin blokuna çarpan yumruk, puan sayılmaz.',
          'MMA puanlaması da 10–9 sistemini kullanır; ancak kriterler farklıdır: etkili vuruş, grappling kontrolü, takedown ve submission tehdidi. Hasar, kontrol ve agresiflik birlikte değerlendirilir. Yakın rauntlar, genellikle kontrol eden dövüşçüye gider.',
          'Muay Thai puanlaması karmaşıktır. Yumruk, tekme, diz ve dirsek farklı puanlar taşır; ancak asıl belirleyici, rakibin dengesini bozmak ve ring kontrolüdür. Tayland puanlamasında tekme ve klinç kontrolü, yumruktan daha değerlidir.',
          'Tekvando puanlaması, elektronik sistemle yapılır. Gövde 2, döner 3, kafa 3, döner kafa 4 puandır. Temas basıncı ve doğru yüzey, puan için kritiktir. Hakem, puanı onaylar veya iptal eder.',
          'Puanlama mantığını bilmek, stratejiyi belirler. Boksör, temiz isabete odaklanır; MMA dövüşçüsü, kontrol ve hasarı dengeler; Muay Thai dövüşçüsü, tekme ve klinç kontrolünü öne çıkarır. Kuralları bilen, maçı kurgular.',
        ],
      },
      {
        type: 'table',
        title: 'Puanlama kriterleri',
        columns: [
          { key: 'branc', label: 'Branş' },
          { key: 'kriter', label: 'Ana kriter' },
          { key: 'sistem', label: 'Sistem' },
        ],
        rows: [
          { branc: 'Boks', kriter: 'Temiz isabet, kontrol', sistem: '10–9' },
          { branc: 'MMA', kriter: 'Hasar, kontrol, agresiflik', sistem: '10–9' },
          { branc: 'Muay Thai', kriter: 'Denge, ring kontrolü', sistem: 'Puan' },
          { branc: 'Tekvando', kriter: 'Temas, yüzey', sistem: 'Elektronik' },
        ],
        note: 'Kuralları bilen dövüşçü, maçı kendi lehine kurgular.',
      },
    ],
  },

  {
    id: 'rakip-okuma',
    title: 'Rakibi Okuma',
    kicker: 'Ritim · Alışkanlık · Açık',
    intro:
      'Ring, bir okuma yarışıdır. Rakibin alışkanlığını erken gören dövüşçü, maçı erken kazanır.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Her dövüşçünün bir ritmi vardır: iki jab sonrası cross, tekme sonrası geri çekilme, yorulunca gard düşürme. Bu ritmi okuyan dövüşçü, rakibin bir sonraki hamlesini tahmin eder. Tahmin, refleksin önüne geçer.',
          'Alışkanlıklar, ilk rauntlarda görünür. Rakip hangi elini öne alıyor, hangi tekmeden sonra duraklıyor, hangi savunmayı tekrar ediyor? Bu soruların cevabı, maç planını oluşturur.',
          'Açık noktalar, savunmanın zayıf halkalarıdır. Gard yüksekse gövde açıktır; gövde korunuyorsa kafa açıktır; tekme atarken denge kaybı vardır. Açığı bulmak, doğru anda vurmaktır.',
          'Feint (sahte hareket), rakibi okumanın tersidir. Sahte hareketle rakibin tepkisini ölçersin. Rakip sahte harekete tepki veriyorsa, gerçek hareketin kapısı açılır. Feint, bilgi toplama aracıdır.',
          'Rakibi okumak, pasif beklemek değildir. Aktif olarak bilgi toplamak, denemek ve gözlemlemektir. Her raunt, bir bilgi turudur. Maçın sonunda en çok öğrenen değil, en hızlı öğrenen kazanır.',
        ],
      },
      {
        type: 'cards',
        title: 'Okuma araçları',
        columns: 2,
        items: [
          { icon: 'Timer', title: 'Ritim', body: 'Tekrarlayan kombinasyonları fark et. Tahmin et.' },
          { icon: 'Eye', title: 'Alışkanlık', body: 'Hangi savunma tekrar ediyor? Açığı orada.' },
          { icon: 'Target', title: 'Açık', body: 'Gard yüksekse gövde açık. Doğru anda vur.' },
          { icon: 'Zap', title: 'Feint', body: 'Sahte hareketle tepki ölç. Bilgi topla.' },
        ],
      },
    ],
  },
]
