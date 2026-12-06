export const swordsParts5 = [
  {
    id: 'ekipman-rehberi',
    title: 'Ekipman Rehberi: Ne, Neden, Ne Zaman',
    kicker: 'Eldiven · Sargı · Kask · Kaval',
    intro:
      'Ekipman, yeteneğin yerini tutmaz; ama sakatlığı azaltır. Doğru ekipman, doğru kullanımla işe yarar.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Eldiven seçimi, branşa ve kullanıma göre değişir. Boks eldiveni 8–16 oz arasıdır; torba için 12–14 oz, sparring için 14–16 oz uygundur. Muay Thai eldiveni, klinç için daha açık parmaktır. MMA eldiveni, güreş ve yer oyununa izin verir.',
          'El sargısı (wrap), bilek ve el kemiklerini destekler. 3,5–4,5 m pamuk-elastan sargı standarttır. Sargı, parmak aralarından geçirilerek bileği sarar; çok sıkı sarım kan akışını bozar, çok gevşek sarım koruma sağlamaz.',
          'Kask, sparringde baş darbelerini azaltır ama sarsıntıyı tamamen önlemez. Dişlik, diş ve çene korumasıdır; kaynatılıp kişiye uyarlanır. Kasık koruyucu, özellikle tekme branşlarında zorunludur.',
          'Kaval koruyucu, düşük tekme ve check çalışmasında bacağı korur. Ayak koruyucu, tekvando ve kickboksta zorunlu olabilir. Bandaj ve bant, küçük sakatlıkları destekler; ama yarayı gizlemez.',
          'Ekipman bakımı da önemlidir. Eldiven içi nem ve bakteri biriktirir; her seanstan sonra kurutulmalı, düzenli temizlenmelidir. Kokan ekipman, cilt enfeksiyonu riskidir.',
        ],
      },
      {
        type: 'table',
        title: 'Ekipman tablosu',
        columns: [
          { key: 'ekipman', label: 'Ekipman' },
          { key: 'islev', label: 'İşlev' },
          { key: 'not', label: 'Not' },
        ],
        rows: [
          { ekipman: 'Eldiven', islev: 'El ve rakip koruması', not: 'Sparringde 14–16 oz' },
          { ekipman: 'Sargı', islev: 'Bilek ve el desteği', not: '3,5–4,5 m, sıkı değil' },
          { ekipman: 'Kask', islev: 'Baş darbesi azaltma', not: 'Sarsıntıyı sıfırlamaz' },
          { ekipman: 'Dişlik', islev: 'Diş/çene koruması', not: 'Kişiye uyarlanır' },
          { ekipman: 'Kaval koruyucu', islev: 'Bacak koruması', not: 'Tekme branşlarında' },
          { ekipman: 'Kasık koruyucu', islev: 'Kasık koruması', not: 'Tekme/klinçte zorunlu' },
        ],
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'Ekipman hijyeni',
        body:
          'Eldiven ve kask, ter ve bakteriyi tutar. Her seanstan sonra ekipmanı havalandır, içini kurut, düzenli temizle. Ciltte kızarıklık, kaşıntı veya iltihap varsa ekipmanı değiştir ve gerekirse hekime başvur.',
      },
    ],
  },

  {
    id: 'yeni-baslayan-yol-haritasi',
    title: 'Yeni Başlayan Yol Haritası: İlk 12 Ay',
    kicker: 'Temel · Alışkanlık · İlerleme',
    intro:
      'İlk yıl, teknik temelin ve alışkanlığın kurulduğu dönemdir. Hızlı sonuç değil, sağlam temel hedeflenir.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'İlk 1–3 ay: duruş, gard, temel adımlar ve savunma. Bu dönemde sparring yapılmaz veya çok kontrollü yapılır. Amaç, bedeni yeni harekete alıştırmak ve sakatlıktan korumaktır.',
          '3–6 ay: temel kombinasyonlar, pad work ve hafif partner drilleri. Kondisyon ve esneklik çalışması eklenir. Teknik kalitesi, hızdan önce gelir.',
          '6–9 ay: kontrollü sparring, mesafe ve zamanlama çalışması. Bu dönemde ekipman tamamlanır ve antrenman düzeni oturur. Haftada 3–4 seans ideal.',
          '9–12 ay: teknik çeşitlilik, branş özel beceriler ve ilk dostluk maçı düşünülebilir. Ancak müsabaka, teknik ve sağlık hazır olduğunda yapılır; acele edilmez.',
          'Tüm yıl boyunca geçerli kural: dinlenme, uyku ve beslenme antrenmanın parçasıdır. Aşırı antrenman, ilerlemeyi durdurur ve sakatlık üretir.',
        ],
      },
      {
        type: 'table',
        title: '12 aylık plan',
        columns: [
          { key: 'donem', label: 'Dönem' },
          { key: 'odak', label: 'Odak' },
          { key: 'sparring', label: 'Sparring' },
        ],
        rows: [
          { donem: '1–3 ay', odak: 'Duruş, gard, adım', sparring: 'Yok / çok hafif' },
          { donem: '3–6 ay', odak: 'Kombinasyon, pad', sparring: 'Hafif drill' },
          { donem: '6–9 ay', odak: 'Mesafe, zamanlama', sparring: 'Kontrollü' },
          { donem: '9–12 ay', odak: 'Branş becerisi', sparring: 'Kontrollü / dostluk maçı' },
        ],
      },
      {
        type: 'cards',
        title: 'Dört alışkanlık',
        columns: 2,
        items: [
          { icon: 'Calendar', title: 'Düzen', body: 'Haftada 3–4 seans, düzenli. Aralıklı yoğunluk, ilerlemeyi bozar.' },
          { icon: 'Timer', title: 'Uyku', body: '7–9 saat. Öğrenme ve onarım uykuda olur.' },
          { icon: 'BookOpen', title: 'Not tut', body: 'Her seansta bir şey öğren, yaz. Tekrar, bilinci pekiştirir.' },
          { icon: 'Shield', title: 'Sabır', body: 'İlk yıl temel yılıdır. Hızlı sonuç değil, sağlam temel.' },
        ],
      },
    ],
  },

  {
    id: 'kadin-dovusculer',
    title: 'Kadın Dövüşçüler: Yol Açan İsimler',
    kicker: 'Tarih · Stil · Ders',
    intro:
      'Kadın dövüş sporları, erkek sporlarının “versiyonu” değil, kendi tarihi ve stili olan bir alandır.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Laila Ali, babasının gölgesinde başladı ama kendi stilini kurdu. Ağır sıklette güç ve mesafe kontrolünü birleştirdi; yenilgisiz emekli oldu. Ders: miras, çalışmayla kimliğe dönüşür.',
          'Lucia Rijker, “Lady Tyson” olarak anıldı. Boks ve kickboksta nadir bir çift kariyer yaptı; güç ve patlayıcılıkla tanındı. Ders: branşlar arası geçiş, temel teknikle mümkündür.',
          'Amanda Nunes, MMA’de iki sıklette şampiyon oldu. Vuruş gücü ve güreş dengesini birleştirdi; baskıyı ve mesafeyi iyi yönetti. Ders: çok yönlülük, tek silahı aşar.',
          'Valentina Shevchenko, teknik temizliğin simgesidir. Muay Thai temelli vuruş, mesafe ve zamanlama; onu uzun süre yenilmez kıldı. Ders: teknik disiplin, yaşla bile korunur.',
          'Claressa Shields, olimpik ve profesyonel boksta zirveye çıktı. Hız, kombinasyon ve ring zekâsıyla öne çıktı. Ders: amatör temel, profesyonel kariyeri taşır.',
        ],
      },
      {
        type: 'table',
        title: 'İsim ve ders',
        columns: [
          { key: 'isim', label: 'Dövüşçü' },
          { key: 'branc', label: 'Branş' },
          { key: 'ders', label: 'Ders' },
        ],
        rows: [
          { isim: 'Laila Ali', branc: 'Boks', ders: 'Miras + çalışma' },
          { isim: 'Lucia Rijker', branc: 'Boks + kickboks', ders: 'Branş geçişi' },
          { isim: 'Amanda Nunes', branc: 'MMA', ders: 'Çok yönlülük' },
          { isim: 'Valentina Shevchenko', branc: 'MMA / Muay Thai', ders: 'Teknik disiplin' },
          { isim: 'Claressa Shields', branc: 'Boks', ders: 'Amatör temel' },
        ],
      },
    ],
  },

  {
    id: 'zihinsel-hazirlik',
    title: 'Zihinsel Hazırlık: Kaygı ve Odak',
    kicker: 'Nefes · Görselleştirme · Rutin',
    intro:
      'Ring, zihnin de savaştığı yerdir. Kaygıyı bastırmak değil, yönetmek gerekir.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Maç öncesi kaygı normaldir. Kalp hızlanır, avuç terler, düşünceler hızlanır. Bu, bedenin hazırlık sinyalidir. Kaygıyı “kötü” etiketlemek, onu büyütür.',
          'Nefes, en hızlı sakinleşme aracıdır. 4 saniye al, 6 saniye ver; 2–3 dakika. Bu, parasempatik sistemi devreye sokar ve kalp hızını düşürür.',
          'Görselleştirme, maçın zihinde provasıdır. Duruş, ilk hamle, savunma, kontra; zihinde canlandırılır. Amaç, beklenmeyeni tanıdık hâle getirmektir.',
          'Rutin, belirsizliği azaltır. Isınma, sargı, eldiven, müzik sırası; her maçta aynı. Rutin, kontrol hissi verir ve kaygıyı düşürür.',
          'Odak, tek bir şeye yöneltilir: “şu an”. Geçmiş hata veya gelecek sonuç, dikkati dağıtır. Ring içinde tek hedef, bir sonraki hamledir.',
        ],
      },
      {
        type: 'cards',
        title: 'Dört araç',
        columns: 2,
        items: [
          { icon: 'Wind', title: 'Nefes', body: '4 al, 6 ver. 2–3 dk. Kalp hızını düşürür.' },
          { icon: 'Eye', title: 'Görselleştirme', body: 'Maçı zihinde prova et. Beklenmeyeni tanıdık yap.' },
          { icon: 'Calendar', title: 'Rutin', body: 'Aynı sıra, aynı hazırlık. Kontrol hissi verir.' },
          { icon: 'Target', title: 'Odak', body: 'Sadece “şu an”. Geçmiş ve gelecek dikkat dağıtır.' },
        ],
      },
      {
        type: 'callout',
        tone: 'info',
        title: 'Kaygı bir işarettir',
        body:
          'Kaygı, önem verdiğinin işaretidir. Onu yok etmeye çalışmak yerine yönetmeyi öğren. Nefes, rutin ve odak; kaygıyı performansa çeviren araçlardır.',
      },
    ],
  },

  {
    id: 'beslenme-hidrasyon',
    title: 'Dövüşçü Beslenmesi ve Hidrasyon',
    kicker: 'Enerji · Protein · Elektrolit',
    intro:
      'Dövüş, yüksek enerji ve hızlı toparlanma ister. Beslenme, antrenmanın görünmez desteğidir.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Antrenman öncesi karbonhidrat, enerji deposunu doldurur. Ağır seanstan 2–3 saat önce kompleks karbonhidrat; seanstan 30–60 dakika önce hafif ve sindirimi kolay bir ara öğün uygundur.',
          'Antrenman sonrası protein ve karbonhidrat, toparlanmayı hızlandırır. İlk 1–2 saat içinde protein (20–40 g) ve karbonhidrat almak, kas onarımını destekler.',
          'Günlük protein, vücut ağırlığının kilogramı başına 1,6–2,2 g aralığında olabilir. Öğünlere dağıtılmalı; tek öğünde yığmak etkisizdir.',
          'Hidrasyon, performansın anahtarıdır. Antrenman öncesi, sırası ve sonrası su; uzun ve yoğun seanslarda elektrolit. İdrar rengi, hidrasyonun basit göstergesidir.',
          'Tartı döneminde beslenme daha da kritiktir. Kademeli açık, yeterli protein ve mikro besin; performansı korur. Aşırı kısıtlama, güç ve bağışıklığı bozar.',
        ],
      },
      {
        type: 'table',
        title: 'Günlük çerçeve',
        columns: [
          { key: 'ogun', label: 'Öğün' },
          { key: 'icerik', label: 'İçerik' },
        ],
        rows: [
          { ogun: 'Antrenman öncesi', icerik: 'Kompleks karbonhidrat + orta protein' },
          { ogun: 'Antrenman sırası', icerik: 'Su / elektrolit' },
          { ogun: 'Antrenman sonrası', icerik: 'Protein + karbonhidrat' },
          { ogun: 'Günlük', icerik: '1,6–2,2 g/kg protein, sebze, sağlıklı yağ' },
        ],
        note: 'Bireysel ihtiyaç değişir; özel durumlarda diyetisyen görüşü gerekir.',
      },
    ],
  },

  {
    id: 'video-analiz',
    title: 'Video Analizi: Kendini İzlemek',
    kicker: 'Kayıt · Etiket · Düzeltme',
    intro:
      'Kamera, en dürüst antrenördür. Kendini izlemek, hissettiğin ile yaptığın arasındaki farkı gösterir.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Kayıt, teknik analizin ilk adımıdır. Gölge boks, pad work ve sparring kaydedilir. Açı, hareketi gösterecek şekilde seçilir: yan ve ön açı birlikte.',
          'Etiketleme, analizi kolaylaştırır. Hangi raunt, hangi teknik, hangi hata? Not almak, tekrarı anlamlı kılar. Kayıt, sadece izlemek için değil, düzeltmek içindir.',
          'Karşılaştırma, ilerlemeyi gösterir. Aynı teknik, farklı zamanlarda kaydedilir; eski ve yeni yan yana izlenir. Bu, motivasyonu da artırır.',
          'Uzman geri bildirimi, kör noktaları açar. Antrenör, kendi göremediğin hatayı görür. Kayıt, bu geri bildirimi somutlaştırır.',
          'Düzeltme, tek bir hata üzerine odaklanır. Aynı anda birçok şeyi değiştirmek, kafa karışıklığı üretir. Bir hata düzeltilir, sonra sıradakine geçilir.',
        ],
      },
      {
        type: 'cards',
        title: 'Dört adım',
        columns: 2,
        items: [
          { icon: 'Video', title: 'Kaydet', body: 'Yan + ön açı. Gölge, pad, sparring.' },
          { icon: 'Bookmark', title: 'Etiketle', body: 'Raunt, teknik, hata. Not al.' },
          { icon: 'TrendingUp', title: 'Karşılaştır', body: 'Eski–yeni yan yana. İlerlemeyi gör.' },
          { icon: 'Target', title: 'Düzelt', body: 'Tek hata, tek odak. Sonra sıradaki.' },
        ],
      },
    ],
  },
]
