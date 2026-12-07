export const kondisyonParts4 = [
  {
    id: 'hareket-formu',
    title: 'Dört Temel Lift: Form Analizi',
    kicker: 'Squat · Deadlift · Bench · Press',
    intro:
      'Ağırlık, formu bozan değil, formu ortaya çıkaran şeydir. Doğru form, sakatlığı önler ve gücü artırır.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Squat (çömelme): ayaklar omuz genişliğinde, parmak uçları hafif dışa. Nefes al, karnı sık (bracing), kalçayı geriye ve aşağıya indir. Dizler ayak parmakları yönünde açılır; içe çökmez. Derinlik, kalça diz altına inene kadardır. Topuklar yerden kalkmaz; ağırlık ayak ortasında kalır.',
          'Deadlift (ölü kaldırma): bar, ayak orta hattı üzerinde. Kalça geriye, göğüs öne, sırt nötr (kamburlaşmaz). Bar, bacaklara yakın yükselir; sırt ve kalça aynı anda açılır. Tepe noktada kalça sıkılır, bel geriye yatırılmaz. İniş, kontrollü ve aynı yoldan yapılır.',
          'Bench press (göğüs presi): ayaklar yerde, omuzlar sabit, göğüs kaburgası hafif yukarı. Bar, göğüs alt kısmına iner; dirsekler 45-75 derece açıda. Bar, kontrollü indirilir, patlayıcı ama kontrollü kaldırılır. Kalça banktan kalkmaz; ayaklar yere basar.',
          'Overhead press (omuz presi): karın ve kalça sıkı, kaburga aşağıda. Bar, çene hizasından yukarı iter; baş hafif geriye çekilir, sonra barın altına girer. Bel aşırı çukurlaşmaz; gövde bir blok gibi çalışır. İniş, kontrollü ve aynı yoldan yapılır.',
          'Form hataları genellikle hareket açıklığı, nefes ve tempo kaynaklıdır. Ağırlık artırmadan önce hareketi video ile kaydet ve yandan izle. Ayna, yanıltıcı olabilir; video daha dürüsttür. Form bozulduğunda set biter; ego, sakatlık üretir.',
        ],
      },
      {
        type: 'table',
        title: 'Form kontrol listesi',
        columns: [
          { key: 'lift', label: 'Lift' },
          { key: 'kritik', label: 'Kritik nokta' },
          { key: 'hata', label: 'Yaygın hata' },
        ],
        rows: [
          { lift: 'Squat', kritik: 'Diz-ayak yönü, derinlik', hata: 'Diz içe çökmesi' },
          { lift: 'Deadlift', kritik: 'Nötr sırt, bar yakın', hata: 'Bel kamburlaşması' },
          { lift: 'Bench', kritik: 'Omuz sabit, dirsek açısı', hata: 'Kalça kalkması' },
          { lift: 'Overhead', kritik: 'Gövde blok, kaburga aşağı', hata: 'Bel çukurlaşması' },
        ],
        note: 'Formu video ile kontrol et. Ağırlık, form bozulunca artırılmaz.',
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'Ego lifti',
        body:
          'Aynada iyi görünmek için formu bozan ağırlık, kas değil sakatlık inşa eder. İlerleme, ağırlık değil, kaliteli tekrar sayısıyla ölçülür. Bir set eksik ama doğru, bir set fazla ama yanlıştan her zaman daha değerlidir.',
      },
    ],
  },

  {
    id: 'isi-programi',
    title: 'Isınma ve Soğuma',
    kicker: 'Hazırlık · Aktivasyon · Toparlanma',
    intro:
      'Isınma, antrenmanın ilk setidir. Atlandığında performans düşer, sakatlık riski artar.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Genel ısınma, vücut sıcaklığını ve kalp atışını yükseltir. 5-10 dakika hafif kardiyo (yürüyüş, bisiklet, ip atlama) yeterlidir. Amaç terlemek değil, dokuları ve sinir sistemini hazırlamaktır. Soğuk kas, esneklik ve kuvvet üretiminde zayıftır.',
          'Dinamik hareket açma, statik esnemeden daha etkilidir. Bacak salınımı, kalça çevirme, omuz rotasyonu; hareket açıklığını artırır ve sinir sistemini aktive eder. Statik esneme, antrenman öncesi kuvveti geçici olarak düşürebilir; bu yüzden ısınmada dinamik, soğumada statik tercih edilir.',
          'Spesifik ısınma, yapılacak harekete özgüdür. Squat günü boş bar ile başla, kademeli olarak ağırlığı artır. Çalışma setinin yüzde 40, 60, 80\'i ile 1-3 tekrar; vücudu yüke hazırlar. Bu "ramp-up" setleri, ilk çalışma setinin kalitesini artırır.',
          'Aktivasyon, hedef kasları devreye alır. Glute bridge, band yürüyüşü, scapular çekme; squat ve bench öncesi kasları uyandırır. Aktivasyon, ısınmanın parçasıdır; ayrı bir antrenman değildir. 2-3 set, 10-15 tekrar yeterlidir.',
          'Soğuma, kalp atışını yavaşlatır ve toparlanmayı başlatır. 5 dakika hafif yürüyüş, ardından statik esneme (30-60 saniye her bölge). Soğuma, sakatlığı önlemez ama rahatlama ve uyku kalitesini artırır. Antrenman sonrası ani durmak, baş dönmesine yol açabilir.',
        ],
      },
      {
        type: 'cards',
        title: 'Dört aşama',
        columns: 2,
        items: [
          { icon: 'Flame', title: 'Genel', body: '5-10 dk hafif kardiyo. Vücut sıcaklığı.' },
          { icon: 'RotateCcw', title: 'Dinamik', body: 'Salınım, çevirme. Statik değil.' },
          { icon: 'TrendingUp', title: 'Spesifik', body: 'Ramp-up setleri. Yüke hazırlık.' },
          { icon: 'Activity', title: 'Aktivasyon', body: 'Glute, scapula. Hedef kası uyandır.' },
        ],
      },
    ],
  },

  {
    id: 'set-tekrar',
    title: 'Set, Tekrar ve Yoğunluk',
    kicker: 'RIR · RPE · Hacim',
    intro:
      'Kaç set, kaç tekrar? Cevap, hedefe ve toparlanmaya bağlıdır. Sayı değil, kalite belirleyicidir.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'RIR (Reps In Reserve), setin sonunda kaç tekrar daha yapabileceğindir. RIR 2, "iki tekrar daha yapabilirdim" demektir. Hipertrofi için genellikle RIR 1-3 aralığı etkilidir; her seti tükenişe götürmek gerekmez, hatta toparlanmayı zorlar.',
          'RPE (Rate of Perceived Exertion), algılanan zorluk derecesidir. 1-10 ölçeğinde, RPE 8 "iki tekrar kaldı" anlamına gelir. RPE ve RIR birbirini tamamlar; RPE öznel, RIR daha somuttur. Deneyimli sporcular, bu ölçüleri tutarlı kullanabilir.',
          'Hacim (set sayısı), kas grubu başına haftalık toplam çalışma setidir. Başlangıç için 10-15 set; ilerledikçe 15-20\'ye çıkabilir. Ancak hacim arttıkça toparlanma ihtiyacı da artar. "Daha çok" her zaman "daha iyi" değildir; fazla hacim, ilerlemeyi durdurabilir.',
          'Tekrar aralığı, hedefe göre değişir: kuvvet 1-5, hipertrofi 6-12, dayanıklılık 15-25. Ancak araştırmalar, eşit çabayla (RIR yakın) farklı tekrar aralıklarının benzer hipertrofi ürettiğini gösterir. Önemli olan, setin yeterince zorlu olması ve formun korunmasıdır.',
          'Set arası dinlenme: kuvvet için 3-5 dakika, hipertrofi için 1,5-3 dakika, dayanıklılık için 30-60 saniye. Kısa dinlenme, metabolik stresi artırır ama performansı düşürebilir. Dinlenme, tembellik değil, kaliteli tekrar için gereklidir.',
        ],
      },
      {
        type: 'table',
        title: 'Hedefe göre parametreler',
        columns: [
          { key: 'hedef', label: 'Hedef' },
          { key: 'tekrar', label: 'Tekrar' },
          { key: 'rir', label: 'RIR' },
          { key: 'dinlenme', label: 'Dinlenme' },
        ],
        rows: [
          { hedef: 'Kuvvet', tekrar: '1-5', rir: '1-2', dinlenme: '3-5 dk' },
          { hedef: 'Hipertrofi', tekrar: '6-12', rir: '1-3', dinlenme: '1,5-3 dk' },
          { hedef: 'Dayanıklılık', tekrar: '15-25', rir: '0-2', dinlenme: '30-60 sn' },
          { hedef: 'Güç', tekrar: '1-5 (patlayıcı)', rir: '3-5', dinlenme: '2-4 dk' },
        ],
        note: 'Seti tükenişe götürmek şart değil; RIR 1-3 çoğu hedef için yeterli.',
      },
    ],
  },

  {
    id: 'kardiyo-program',
    title: 'Kardiyo Programlama',
    kicker: 'Bölge · Interval · Haftalık',
    intro:
      'Kardiyo, kuvvetin rakibi değil, tamamlayıcısıdır. Doğru doz, hem sağlık hem performans getirir.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Haftalık kardiyo planı, hedefe göre kurulur. Genel sağlık için 150 dakika orta yoğunluk veya 75 dakika yüksek yoğunluk. Performans için bölge 2 tabanı (120-180 dk) + haftada 1-2 HIIT. Yağ yakımı için kalori dengesi, kardiyodan daha belirleyicidir.',
          'Bölge 2, konuşabildiğin ama şarkı söyleyemediğin tempodur. Kalp hızı maksimumun yüzde 60-70\'i. Bu tempoda mitokondri yoğunluğu artar, yağ oksidasyonu verimli olur. Haftada 3-4 seans, 30-60 dakika. Uzun ve yavaş, kısa ve hızlıdan farklı bir adaptasyon üretir.',
          'HIIT, kısa patlamalar ve dinlenme döngüsüdür. Örnek: 30 saniye sprint / 90 saniye yürüyüş, 8 tur. VO2max\'ı hızlı artırır ama toparlanma maliyeti yüksektir. Haftada 2 seansı geçmemelidir; kuvvet günleriyle çakıştırılmamalıdır.',
          'Kuvvet ve kardiyo aynı gün yapılacaksa, sıra önemlidir. Önce kuvvet, sonra kardiyo; çünkü kardiyo, kuvvet performansını düşürebilir. Ancak hedef dayanıklılıksa, sıra tersine çevrilebilir. Amaç, "interference effect"i (girişim etkisi) minimize etmektir.',
          'Adım sayısı, en basit kardiyo ölçüsüdür. Günde 7.000-10.000 adım, hareketsizliğin risklerini azaltır. Adım, antrenmanın yerini tutmaz ama temel hareket zeminidir. Asansör yerine merdiven, en ucuz kardiyodur. Küçük alışkanlıklar, büyük fark yaratır.',
        ],
      },
      {
        type: 'table',
        title: 'Haftalık örnek',
        columns: [
          { key: 'gun', label: 'Gün' },
          { key: 'plan', label: 'Plan' },
          { key: 'sure', label: 'Süre' },
        ],
        rows: [
          { gun: 'Pazartesi', plan: 'Kuvvet (üst)', sure: '60 dk' },
          { gun: 'Salı', plan: 'Bölge 2', sure: '45 dk' },
          { gun: 'Çarşamba', plan: 'Kuvvet (alt)', sure: '60 dk' },
          { gun: 'Perşembe', plan: 'Dinlenme / yürüyüş', sure: '30 dk' },
          { gun: 'Cuma', plan: 'HIIT', sure: '20 dk' },
          { gun: 'Cumartesi', plan: 'Bölge 2', sure: '60 dk' },
          { gun: 'Pazar', plan: 'Dinlenme', sure: '—' },
        ],
        note: 'HIIT ile kuvvet günlerini ayır; toparlanmayı koru.',
      },
    ],
  },

  {
    id: 'beslenme-pratik',
    title: 'Beslenme: Pratik Uygulama',
    kicker: 'Tabak · Zamanlama · Hidrasyon',
    intro:
      'Makro hesabı kâğıtta kalırsa işe yaramaz. Pratik, tabak düzeninden ve alışveriş listesinden geçer.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Tabak yöntemi, makro saymadan denge kurar. Tabağın yarısı sebze, çeyreği protein, çeyreği kompleks karbonhidrat. Yağ, pişirme ve sosla eklenir. Bu yöntem, kalori saymadan porsiyon kontrolü sağlar; özellikle yeni başlayanlar için pratiktir.',
          'Protein dağılımı, öğünlere yayılmalıdır. Her öğünde 25-40 g protein, kas protein sentezini uyarır. Tek öğünde yığmak, sentezi artırmaz. Yumurta, tavuk, balık, yoğurt, baklagil; pratik protein kaynaklarıdır. Bitkisel beslenenler, kaynakları çeşitlendirmelidir.',
          'Antrenman öncesi ve sonrası beslenme, toplamdan daha az önemlidir ama performansı etkiler. Antrenmandan 2-3 saat önce kompleks karbonhidrat + protein; sonrasında protein + karbonhidrat. "Anabolik pencere" sanıldığı kadar dar değildir; günlük toplam belirleyicidir.',
          'Hidrasyon, performansın görünmez parçasıdır. Yüzde 2 sıvı kaybı, güç ve dayanıklılığı düşürür. İdrar rengi, pratik bir göstergedir: açık sarı iyi, koyu sarı dehidrasyon. Antrenman öncesi 500 ml, sırasında küçük yudumlar, sonrasında kaybı yerine koy.',
          'Alışveriş listesi, beslenmenin altyapısıdır. Haftalık plan, listeye dönüşür; liste, markete. Plansız alışveriş, dürtüsel ve işlenmiş gıdaya yol açar. Buzdolabını hazır ve görünür tutmak, sağlıklı seçimi kolaylaştırır. Çevre, iradeden güçlüdür.',
        ],
      },
      {
        type: 'cards',
        title: 'Dört pratik',
        columns: 2,
        items: [
          { icon: 'Utensils', title: 'Tabak', body: 'Yarısı sebze, çeyrek protein, çeyrek karbonhidrat.' },
          { icon: 'Beef', title: 'Protein', body: 'Her öğünde 25-40 g. Öğünlere yay.' },
          { icon: 'Droplets', title: 'Su', body: 'İdrar rengi açık sarı. Yüzde 2 kayıp performansı düşürür.' },
          { icon: 'ShoppingCart', title: 'Liste', body: 'Plan → liste → market. Dürtüsel alışverişi önler.' },
        ],
      },
      {
        type: 'callout',
        tone: 'info',
        title: 'Takviye sırası',
        body:
          'Önce yemek, sonra takviye. En kanıtlı takviyeler: kreatin monohidrat (güç/hacim), protein tozu (pratiklik), kafein (performans), D vitamini (eksikse). Geri kalanı çoğunlukla pazarlamadır. Takviye, kötü beslenmeyi düzeltmez; iyi beslenmeyi tamamlar.',
      },
    ],
  },

  {
    id: 'uyku-protokol',
    title: 'Uyku Protokolü',
    kicker: 'Ritim · Ortam · Rutin',
    intro:
      'Uyku, antrenmanın görünmeyen üçte biridir. İyi uyku, en güçlü performans arttırıcıdır.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Sirkadiyen ritim, vücudun 24 saatlik döngüsüdür. Aynı saatte yatıp kalkmak, ritmi sabitler. Hafta sonu geç yatmak, "sosyal jet lag" yaratır ve pazartesi yorgunluğuna yol açar. Düzen, süreden daha önemli olabilir.',
          'Işık, ritmin en güçlü düzenleyicisidir. Sabah doğal ışık (10-20 dakika), ritmi başlatır. Akşam parlak ışık ve ekran, melatonin salgısını geciktirir. Yatmadan 1 saat önce ışığı azaltmak, uykuya geçişi kolaylaştırır.',
          'Ortam: karanlık, serin (18-20 °C), sessiz. Karanlık, melatonin için gereklidir; karartma perdesi veya maske. Serin oda, vücut sıcaklığının düşmesini destekler. Gürültü, uykuyu bölmese de derinliğini azaltır; kulak tıkacı veya beyaz gürültü.',
          'Rutin, beyne "uyku zamanı" sinyali verir. Aynı sıra: diş fırçalama, hafif esneme, kitap okuma. Kafein, öğleden sonra kesilmeli; yarı ömrü 5-6 saattir. Alkol, uykuya dalmayı kolaylaştırır ama REM uykusunu bozar; kaliteyi düşürür.',
          'Öğle uykusu (nap), 20 dakikayı geçmemelidir. Uzun nap, gece uykusunu bozar ve uyku ataleti yaratır. Kısa nap, öğleden sonra performansını artırır. Uyku borcu birikir; hafta sonu telafi etmek, tam olarak işe yaramaz. Düzenli uyku, borç biriktirmez.',
        ],
      },
      {
        type: 'table',
        title: 'Uyku kontrol listesi',
        columns: [
          { key: 'madde', label: 'Madde' },
          { key: 'hedef', label: 'Hedef' },
        ],
        rows: [
          { madde: 'Süre', hedef: '7-9 saat' },
          { madde: 'Düzen', hedef: 'Aynı saat ±30 dk' },
          { madde: 'Oda', hedef: 'Karanlık, 18-20 °C' },
          { madde: 'Kafein', hedef: '14:00 sonrası yok' },
          { madde: 'Ekran', hedef: 'Yatmadan 1 saat önce bırak' },
        ],
      },
    ],
  },

  {
    id: 'sakatlik-onleme',
    title: 'Sakatlık Önleme',
    kicker: 'Yük · Toparlanma · Uyarı',
    intro:
      'Sakatlıkların çoğu ani kazadan değil, birikmiş yorgunluktan gelir. Önleme, yükü yönetmektir.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Yük yönetimi, antrenman hacmi ve yoğunluğunun ani artışını önler. Haftalık hacim artışı yüzde 5-10\'u geçmemelidir. "Çok hızlı çok erken" yaklaşımı, tendon ve bağ dokusunu zorlar. Kas hızlı adapte olur, tendon daha yavaş; bu fark sakatlık üretir.',
          'Toparlanma, antrenmanın parçasıdır. Uyku, beslenme, dinlenme günleri ve stres yönetimi. Aynı kas grubunu 48 saat içinde ağır çalıştırmak, kası değil sinir sistemini yorar. Toparlanma eksikse, performans düşer ve sakatlık riski artar.',
          'Uyarı sinyalleri: eklem ağrısı, uyuşma, keskin ağrı, performans düşüşü, uyku bozukluğu, iştah kaybı. Bu sinyaller, yükü azaltmak için bir davettir. Görmezden gelmek, sakatlığı büyütür. "No pain no gain" yaralanma üretir.',
          'Hareket kalitesi, yükten önce gelir. Yorulduğunda form bozuluyorsa, set biter. Egzersiz çeşitliliği, tekrar stresini azaltır; ancak çok fazla çeşitlilik, progresyonu zorlaştırır. Denge: temel hareketler + varyasyon.',
          'Sakatlık sonrası dönüş, kademeli olmalıdır. Ağrısız hareket açıklığı, sonra düşük yükle kuvvet, sonra tam yük. Ağrı artarsa bir adım geri. Bu, gerileme değil, ayarlamadır. Sabır, sakatlığın en iyi ilacıdır.',
        ],
      },
      {
        type: 'cards',
        title: 'Dört önlem',
        columns: 2,
        items: [
          { icon: 'TrendingUp', title: 'Yük', body: 'Haftada yüzde 5-10 artış. Ani sıçrama yok.' },
          { icon: 'Timer', title: 'Toparlanma', body: 'Uyku, beslenme, dinlenme. 48 saat kuralı.' },
          { icon: 'AlertTriangle', title: 'Uyarı', body: 'Keskin ağrı, uyuşma = dur. Görmezden gelme.' },
          { icon: 'RotateCcw', title: 'Dönüş', body: 'Kademeli. Ağrı artarsa bir adım geri.' },
        ],
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'Ağrı ile acı',
        body:
          'Kas yorgunluğu (DOMS) normaldir; eklem ağrısı, keskin ağrı ve uyuşma değildir. Ağrıyı "geçer" diye bastırmak, sakatlığı büyütür. Doğru tepki, yükü azaltmak veya hareketi değiştirmektir. Profesyonel destek, gerektiğinde alınmalıdır.',
      },
    ],
  },

  {
    id: 'olcum-takip',
    title: 'Ölçüm ve Takip',
    kicker: 'Günlük · Haftalık · Objektif',
    intro:
      'Ölçmediğin şeyi yönetemezsin. Ancak her veri değerli değildir; doğru metriği seç.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Antrenman günlüğü, ilerlemenin temelidir. Hangi hareket, kaç set, kaç tekrar, kaç kilo? Bu kayıt, progresif yüklenmeyi görünür kılar. Hafızaya güvenmek, ilerlemeyi belirsizleştirir. Basit bir not defteri veya uygulama yeterlidir.',
          'Objektif metrikler: ağırlık, tekrar sayısı, vücut ölçüleri, dinlenme kalp atışı. Subjektif metrikler: enerji, uyku kalitesi, ağrı, motivasyon. İkisi birlikte okunmalıdır. Sadece ağırlığa bakmak, toparlanmayı gözden kaçırır.',
          'Vücut kompozisyonu, tartıdan daha önemlidir. Aynı kilo, farklı kas-yağ oranı demek olabilir. Bel çevresi, fotoğraf ve kıyafet uyumu, pratik göstergelerdir. Günlük tartı dalgalanır; haftalık ortalama daha güvenilirdir.',
          'Dinlenme kalp atışı (RHR), toparlanmanın göstergesidir. Sabah yataktan kalkmadan ölçülür. Normalden 5-10 atım yüksekse, yorgunluk veya hastalık işareti olabilir. Bu, antrenman yoğunluğunu ayarlamak için bir sinyaldir.',
          'Takip, takıntıya dönüşmemelidir. Her veriyi ölçmek, stres yaratır ve antrenmanın keyfini kaçırır. Amaç, eğilimi görmek; günlük dalgalanmalara takılmamak. Veri, karar aracıdır; amaç değil.',
        ],
      },
      {
        type: 'table',
        title: 'Takip metrikleri',
        columns: [
          { key: 'metrik', label: 'Metrik' },
          { key: 'siklik', label: 'Sıklık' },
          { key: 'amac', label: 'Amaç' },
        ],
        rows: [
          { metrik: 'Ağırlık/tekrar', siklik: 'Her seans', amac: 'Progresif yük' },
          { metrik: 'Bel çevresi', siklik: 'Haftalık', amac: 'Kompozisyon' },
          { metrik: 'Dinlenme nabzı', siklik: 'Günlük', amac: 'Toparlanma' },
          { metrik: 'Uyku/enerji', siklik: 'Günlük', amac: 'Subjektif durum' },
        ],
        note: 'Eğilimi gör, günlük dalgalanmaya takılma.',
      },
    ],
  },
]
