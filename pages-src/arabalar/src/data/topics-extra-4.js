export const topicsExtra4 = {
  'turbo-nasil-calisir': {
    slug: 'turbo-nasil-calisir',
    title: 'Turbo Nasıl Çalışır? Küçük Motor, Büyük Nefes',
    eyebrow: 'Motor · 01',
    intro:
      'Turbo, egzozun boşa giden enerjisini motora geri kazandırır. Bu yüzden küçük bir motor, büyük bir motorun gücünü yakalayabilir. Ama turbo, bakım ister ve doğru kullanım bekler.',
    meta: {
      short: 'Turbo, basınç ve bakım',
      summary:
        'Turbo nasıl güç üretir, turbo gecikmesi nedir, turboyu korumak için ne yapmalı? Küçük motorların büyük sırrı.',
      category: 'Temeller',
      minutes: 10,
      level: 'Orta',
      accent: '#f97316',
      icon: 'Wind',
    },
    sections: [
      {
        type: 'text',
        title: 'Egzozdan geri kazanım',
        body: [
          'Bir motor, havayı ve yakıtı yakarak güç üretir. Ancak yanma sonrası egzoz, hâlâ büyük miktarda enerji taşır. Turbo, bu egzoz gazını bir türbin üzerinden geçirir ve türbini döndürür. Türbin, aynı mil üzerindeki kompresörü çevirir. Kompresör de emme havasını sıkıştırarak motora gönderir. Yani turbo, atılan enerjiyi geri kazanır.',
          'Sıkıştırılan hava, daha yoğun hâle gelir. Daha yoğun hava, daha fazla oksijen demektir. Daha fazla oksijen, daha fazla yakıt yakma imkânı verir. Bu da aynı hacimde daha fazla güç üretir. Bu yüzden turbo, motoru büyütmeden gücü artırır. Küçük motor, hafif kalır; yakıt tüketimi ve vergi avantajı korunur.',
          'Ancak sıkıştırılan hava ısınır. Sıcak hava, daha az yoğundur ve vuruntu riskini artırır. Bu yüzden turbo sisteminde bir ara soğutucu bulunur. Bu ünite, sıkıştırılmış havayı soğutur ve yoğunluğunu artırır. Böylece motor daha verimli yanar ve daha fazla güç üretir.',
        ],
      },
      {
        type: 'text',
        title: 'Turbo gecikmesi',
        body: [
          'Turbo, egzoz gazıyla çalıştığı için gaz pedalına basıldığında anında tepki vermez. Türbinin hızlanması ve basıncın oluşması zaman alır. Bu gecikmeye turbo lag denir. Küçük turbo daha hızlı tepki verir ama üst devirde sınırlıdır; büyük turbo daha güçlüdür ama daha geç devreye girer.',
          'Modern çözümler bu gecikmeyi azaltır. Değişken geometrili turbo, türbin kanatlarını ayarlayarak düşük devirde bile basınç üretir. Elektrikli turbo ise egzoz gazından bağımsız çalışarak neredeyse anında tepki verir. Çift turbo düzenekleri ise küçük ve büyük turboyu birleştirir.',
          'Sürücü açısından turbo gecikmesi, gaz tepkisinde bir yumuşaklık olarak hissedilir. Bu yüzden turbo motorlu araçlarda gaz pedalı, daha kademeli kullanılmalıdır. Ani gaz, gecikme sonrası ani bir güç patlaması yaratabilir. Bu da özellikle ıslak zeminde kontrol sorunu doğurur.',
        ],
      },
      {
        type: 'table',
        title: 'Turbo bileşenleri',
        columns: ['Parça', 'Görev', 'Arıza belirtisi'],
        rows: [
          ['Türbin', 'Egzoz enerjisi', 'Güç kaybı'],
          ['Kompresör', 'Hava sıkıştırma', 'Ses, duman'],
          ['Intercooler', 'Hava soğutma', 'Güç düşüşü'],
          ['Wastegate', 'Basınç kontrolü', 'Aşırı basınç'],
          ['Yağlama', 'Mil koruması', 'Duman, ses'],
        ],
      },
      {
        type: 'text',
        title: 'Turboyu korumak',
        body: [
          'Turbo, çok yüksek devirde döner ve bu yüzden hassas yağlamaya ihtiyaç duyar. Aşırı ısınan turbo, durdurulduğunda yağsız kalır ve mil yatakları zarar görür. Bu yüzden sert bir sürüş sonrası motoru hemen kapatmak yerine kısa süre rölantide bekletmek, turbonun soğumasına yardımcı olur. Bu basit alışkanlık, turbo ömrünü uzatır.',
          'Yağ kalitesi, turbo için kritiktir. Turbo motorlarda tam sentetik yağ neredeyse zorunludur. Mineral yağ, yüksek sıcaklıkta bozulur ve turbo milinde koklaşma yapar. Bu yüzden üreticinin önerdiği yağ spesifikasyonuna uymak, bir tercih değil, bir zorunluluktur.',
          'Hava filtresi de turbo sağlığını doğrudan etkiler. Kirli hava, kompresör kanatlarına zarar verir. Bu yüzden filtre değişimi, turbo bakımının parçasıdır. Küçük bir filtre maliyeti, pahalı bir turbo onarımını önler.',
        ],
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'Soğuk çalıştırma',
        body: 'Turbo motoru soğukken zorlamamak, yağın turboya ulaşmasına zaman tanır. İlk birkaç dakika sakin sürüş, turbo ömrünü belirgin biçimde uzatır.',
      },
      {
        type: 'text',
        title: 'Turbo ve yakıt',
        body: [
          'Turbo, küçük motorlara büyük motor gücü verir ama bu gücü kullanmak yakıt tüketimini artırır. Sakin sürüşte turbo devreye girmez ve motor ekonomik kalır; agresif sürüşte turbo sürekli çalışır ve tüketim yükselir. Bu yüzden turbo motorun ekonomisi, sürüş tarzına çok duyarlıdır.',
          'Turbo motorlar, düşük devirde yüksek tork sunduğu için günlük kullanımda rahattır. Ancak bu tork, lastik ve şanzıman üzerinde ek yük oluşturur. Bu yüzden bakım ve doğru kullanım daha da önemlidir. Güç, sorumluluk getirir.',
          'Turbo, doğru bakımla uzun ömürlüdür; ancak ihmal edildiğinde pahalı bir arızaya dönüşür. Bu yüzden turbo motorlu bir araç, düzenli yağ, filtre ve soğutma kontrolü ister. Bu yatırım, hem performansı hem güvenilirliği korur.',
        ],
      },
      {
        type: 'faq',
        items: [
          {
            q: 'Turbo motor daha mı kısa ömürlü?',
            a: 'Doğru bakımla değil. Ancak ihmal, turbo motorlarda daha pahalı sonuçlar doğurur.',
          },
          {
            q: 'Turbo sesi normal mi?',
            a: 'Hafif ıslık normaldir; ancak metalik ses veya duman, arıza işaretidir.',
          },
        ],
      },
    ],
    takeaways: [
      'Turbo, egzoz enerjisini kullanarak havayı sıkıştırır ve gücü artırır.',
      'Sıkıştırılan hava ısınır; intercooler bunu soğutur.',
      'Turbo lag, basıncın oluşması için geçen süredir.',
      'Turbo, hassas yağlama ve tam sentetik yağ ister.',
      'Sert sürüş sonrası kısa rölanti, turbo ömrünü uzatır.',
    ],
  },

  'dizel-motor-temelleri': {
    slug: 'dizel-motor-temelleri',
    title: 'Dizel Motor: Tork, Verim ve Dikkat',
    eyebrow: 'Motor · 02',
    intro:
      'Dizel, uzun yol ve ağır yük için verimli bir motordur. Ancak farklı bir yanma mantığı ve farklı bakım ihtiyaçları vardır. Bu modül, dizelin güçlü ve zayıf yönlerini anlatır.',
    meta: {
      short: 'Dizel yanma, tork ve bakım',
      summary:
        'Dizel neden verimli, DPF neden tıkanır, kısa mesafe neden zararlı? Dizel motorun gerçekleri ve bakım kuralları.',
      category: 'Temeller',
      minutes: 10,
      level: 'Orta',
      accent: '#64748b',
      icon: 'Cog',
    },
    sections: [
      {
        type: 'text',
        title: 'Sıkıştırma ile ateşleme',
        body: [
          'Benzinli motorda hava-yakıt karışımı bujiyle ateşlenir. Dizel motorda ise buji yoktur; hava çok yüksek oranda sıkıştırılır ve bu sıkıştırma havanın sıcaklığını yükseltir. Yakıt, sıcak havaya püskürtüldüğünde kendiliğinden tutuşur. Bu yüzden dizel, sıkıştırmayla ateşleme prensibiyle çalışır.',
          'Yüksek sıkıştırma, dizelin verimliliğinin kaynağıdır. Daha fazla sıkıştırma, yakıtın enerjisini daha verimli kullanır. Bu yüzden dizel motorlar, aynı güç için benzinliye göre daha az yakıt tüketir. Özellikle uzun yol ve sabit hızda bu avantaj belirgindir.',
          'Dizel, düşük devirde yüksek tork üretir. Bu yüzden yokuşta, yüklü hâlde ve römorkla kullanımda rahattır. Bu tork, dizelin çekiciliğinin önemli bir parçasıdır. Ancak bu tork, şanzıman ve debriyaj üzerinde ek yük oluşturur.',
        ],
      },
      {
        type: 'text',
        title: 'Kısa mesafe sorunu',
        body: [
          'Modern dizel araçlarda partikül filtresi (DPF) bulunur. Bu filtre, egzozdaki kurumu tutar ve zamanla dolar. Filtrenin temizlenmesi için egzozun belirli bir sıcaklığa ulaşması gerekir. Bu da genellikle uzun yol ve yüksek hızda gerçekleşir.',
          'Sürekli kısa mesafe kullanan bir dizel, bu sıcaklığa ulaşamaz. Filtre dolar, motor gücü düşer ve arıza lambası yanar. Bu yüzden dizel, kısa mesafe şehir içi kullanım için ideal değildir. Bu, dizelin en yaygın yanlış kullanımıdır.',
          'DPF tıkanıklığı, bazen yüksek hızda uzun yol yaparak kendiliğinden temizlenebilir. Ancak tıkanma ilerlemişse, profesyonel temizlik veya değişim gerekir. Bu yüzden dizel araç, kullanım profiline uygun seçilmelidir. Yanlış profil, pahalı sonuçlar doğurur.',
        ],
      },
      {
        type: 'table',
        title: 'Dizel bakım kalemleri',
        columns: ['Kalem', 'Aralık', 'Neden'],
        rows: [
          ['Yağ', '10-15 bin km', 'Turbo, enjektör'],
          ['Yakıt filtresi', '20-30 bin km', 'Enjektör koruması'],
          ['Hava filtresi', '20-30 bin km', 'Yanma verimi'],
          ['DPF', 'Kullanıma bağlı', 'Tıkanma'],
          ['Enjektör', 'Kontrol', 'Pahalı onarım'],
        ],
      },
      {
        type: 'text',
        title: 'Yakıt kalitesi ve enjektör',
        body: [
          'Dizel enjektörleri, çok yüksek basınçta ve hassas toleranslarla çalışır. Kirli yakıt, enjektörleri hızla bozar ve onarım çok pahalıdır. Bu yüzden yakıt filtresi düzenli değişmeli ve güvenilir istasyonlardan yakıt alınmalıdır. Bu basit önlem, büyük bir masrafı önler.',
          'Dizel yakıt, soğukta jelleşebilir. Kışın yakıtın donma noktası, mevsime göre ayarlanır. Ancak aşırı soğukta yine de sorun olabilir. Bu yüzden kışın yakıt katkısı veya uygun yakıt seçimi gerekebilir. Bu, bölgeye göre planlanmalıdır.',
          'Dizel motor, bakımlı olduğunda uzun ömürlüdür. Ancak ihmal, enjektör, turbo ve DPF gibi pahalı parçalarda birikimli hasar yaratır. Bu yüzden dizel, düzenli bakım isteyen bir motordur. Bakım maliyeti, benzinliye göre daha yüksek olabilir; ancak uzun yolda yakıt tasarrufu bunu dengeleyebilir.',
        ],
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'Yanlış yakıt',
        body: 'Dizel araca benzin koymak veya tersini yapmak, ciddi hasara yol açar. Yanlış yakıt fark edilirse, motor çalıştırılmadan servise başvurulmalıdır.',
      },
      {
        type: 'text',
        title: 'Dizel mi benzinli mi?',
        body: [
          'Dizel, yılda yüksek kilometre yapan, uzun yol kullanan ve ağır yük taşıyan sürücüler için avantajlıdır. Benzinli ise kısa mesafe, şehir içi ve düşük kilometre için daha uygundur. Bu yüzden seçim, kullanım profiline göre yapılmalıdır.',
          'Dizelin bakım maliyeti ve potansiyel arıza maliyeti, satın alma kararında hesaba katılmalıdır. Sadece yakıt tüketimine bakmak, yanıltıcı olabilir. Toplam sahip olma maliyeti, daha doğru bir ölçüttür.',
          'Dizel motorun sesi ve titreşimi, benzinliye göre daha belirgindir. Ancak modern dizeller, yalıtım ve teknolojiyle bu farkı azaltmıştır. Bu yüzden konfor beklentisi de seçimde rol oynar.',
        ],
      },
      {
        type: 'faq',
        items: [
          {
            q: 'Dizel araçla kısa mesafe gidilir mi?',
            a: 'Gidilebilir, ancak DPF tıkanma riski artar. Ara sıra uzun yol yapmak gerekir.',
          },
          {
            q: 'Dizel daha mı dayanıklı?',
            a: 'Doğru bakımla genellikle uzun ömürlüdür; ancak yakıt ve yağ kalitesine duyarlıdır.',
          },
        ],
      },
    ],
    takeaways: [
      'Dizel, sıkıştırmayla ateşleme prensibiyle çalışır ve yüksek verimlidir.',
      'Düşük devirde yüksek tork sunar; yük ve yokuş için uygundur.',
      'Sürekli kısa mesafe, DPF tıkanmasına yol açar.',
      'Yakıt filtresi ve kaliteli yakıt, enjektör ömrünü korur.',
      'Dizel seçimi, yıllık kilometre ve kullanım profiline göre yapılmalıdır.',
    ],
  },

  'hibrit-sistemler': {
    slug: 'hibrit-sistemler',
    title: 'Hibrit Sistemler: İki Kaynağın Dengesi',
    eyebrow: 'Motor · 03',
    intro:
      'Hibrit, benzinli motor ile elektrik motorunu birleştirir. Amaç, her iki kaynağın güçlü yönünü kullanmaktır. Bu modül, hibrit tiplerini ve gerçek kullanım mantığını anlatır.',
    meta: {
      short: 'Hibrit tipleri ve verimlilik',
      summary:
        'Tam hibrit, mild hibrit ve plug-in hibrit arasındaki fark ne? Hibrit araç gerçekten tasarruf sağlar mı?',
      category: 'Temeller',
      minutes: 10,
      level: 'Orta',
      accent: '#22d3ee',
      icon: 'Zap',
    },
    sections: [
      {
        type: 'text',
        title: 'Hibrit neden var?',
        body: [
          'Benzinli motor, düşük hızda ve kalkışta verimsizdir; elektrik motoru ise kalkışta yüksek tork üretir ve sessizdir. Hibrit, bu iki özelliği birleştirir. Kalkışta elektrik motoru devreye girer, sabit hızda benzinli motor çalışır. Fren enerjisi de bataryaya geri kazanılır. Bu, verimliliği artırır.',
          'Hibrit, tek bir teknoloji değil, bir şemsiye kavramdır. Mild hibrit, elektrik motorunu sadece destek için kullanır; tam hibrit, kısa mesafede tamamen elektrikle gidebilir; plug-in hibrit ise dışarıdan şarj edilebilir ve daha uzun elektrik menzili sunar. Her birinin kullanım mantığı farklıdır.',
          'Hibritin temel avantajı, şehir içi kullanımda ortaya çıkar. Dur-kalk trafikte elektrik motoru devreye girer ve yakıt tüketimi düşer. Ancak otoyolda sabit yüksek hızda, benzinli motor sürekli çalışır ve avantaj azalır. Bu yüzden hibrit, kullanım profiline göre değerlendirilmelidir.',
        ],
      },
      {
        type: 'text',
        title: 'Mild, tam ve plug-in',
        body: [
          'Mild hibrit, küçük bir elektrik motoru ve batarya kullanır. Bu sistem, motoru çalıştırır, kalkışta destek verir ve fren enerjisini geri kazanır. Ancak tek başına elektrikle gitmez. Bu yüzden tasarruf sınırlıdır, ama maliyet de düşüktür. Şehir içi kullanımda küçük bir katkı sağlar.',
          'Tam hibrit, daha büyük batarya ve güçlü elektrik motoruyla kısa mesafede elektrikle gidebilir. Bu sistem, özellikle şehir içinde belirgin tasarruf sağlar. Ancak dışarıdan şarj edilmez; batarya, motor ve fren enerjisiyle dolar. Bu yüzden uzun elektrik menzili yoktur.',
          'Plug-in hibrit, dışarıdan şarj edilebilir ve belirli bir menzilde tamamen elektrikle gider. Bu, günlük kısa yolculuklarda yakıt kullanmadan gitmeyi mümkün kılar. Ancak batarya boşaldığında ağırlık nedeniyle tüketim artabilir. Bu yüzden plug-in, düzenli şarj imkânı olanlar için anlamlıdır.',
        ],
      },
      {
        type: 'table',
        title: 'Hibrit tipleri',
        columns: ['Tip', 'Elektrik menzili', 'Şarj', 'Avantaj'],
        rows: [
          ['Mild', 'Yok', 'Gerekmez', 'Düşük maliyet'],
          ['Tam hibrit', 'Kısa', 'Gerekmez', 'Şehir içi tasarruf'],
          ['Plug-in', 'Orta-uzun', 'Gerekir', 'Elektrikli günlük'],
          ['Menzil uzatıcı', 'Orta', 'Gerekir', 'Uzun yol'],
        ],
      },
      {
        type: 'text',
        title: 'Hibrit bakımı',
        body: [
          'Hibrit araçlar, benzinli motor ve elektrik sistemi olmak üzere iki bakım alanına sahiptir. Benzinli motor için yağ, filtre ve buji bakımı devam eder. Elektrik sistemi ise daha az bakım gerektirir; ancak batarya ve soğutma sistemi kontrol edilmelidir. Bu yüzden hibrit, bakımsız değil, farklı bakım isteyen bir araçtır.',
          'Rejeneratif fren, hibritin önemli bir parçasıdır. Fren yaparken enerji bataryaya geri kazanılır ve fren balataları daha az yıpranır. Bu yüzden hibrit araçlarda balata ömrü genellikle daha uzundur. Ancak fren sistemi yine de kontrol edilmelidir; çünkü paslanma ve kullanım azlığı sorun yaratabilir.',
          'Hibrit batarya, genellikle uzun ömürlüdür; ancak kapasitesi zamanla azalır. Bu azalma, yakıt tüketimini bir miktar artırır. Batarya ömrü, kullanım ve iklime bağlıdır. Bu yüzden batarya garantisi, hibrit alımında önemli bir kriterdir.',
        ],
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'Hibritte sürüş',
        body: 'Hibrit araçta yumuşak hızlanma ve erken gaz bırakma, elektrik motorunun daha çok devreye girmesini sağlar. Agresif sürüş, hibritin avantajını azaltır.',
      },
      {
        type: 'text',
        title: 'Hibrit gerçekten tasarruf mu?',
        body: [
          'Hibritin tasarrufu, kullanım profiline bağlıdır. Şehir içi, dur-kalk ve kısa mesafede avantaj yüksektir; otoyolda sabit hızda avantaj azalır. Bu yüzden hibrit, herkes için aynı tasarrufu sağlamaz. Kullanım profili, kararın merkezinde olmalıdır.',
          'Hibritin satın alma maliyeti, benzinliye göre daha yüksektir. Bu farkın geri dönmesi, yıllık kilometre ve yakıt fiyatına bağlıdır. Bu yüzden hibrit, sadece yakıt tasarrufu değil, toplam maliyet açısından değerlendirilmelidir.',
          'Hibrit, çevresel açıdan da avantaj sağlar; ancak bu, kullanım biçimine bağlıdır. Elektrikle gidilen mesafe arttıkça emisyon azalır. Bu yüzden hibrit, doğru kullanıldığında anlamlı bir çözümdür.',
        ],
      },
      {
        type: 'faq',
        items: [
          {
            q: 'Hibrit batarya biterse ne olur?',
            a: 'Tamamen bitmez; sistem benzinli motorla çalışmaya devam eder. Ancak performans ve tasarruf azalır.',
          },
          {
            q: 'Hibrit için özel servis gerekir mi?',
            a: 'Yüksek voltaj sistemleri için eğitimli servis gerekir. Rutin bakım ise normaldir.',
          },
        ],
      },
    ],
    takeaways: [
      'Hibrit, benzinli ve elektrik motorun güçlü yönlerini birleştirir.',
      'Mild, tam ve plug-in hibrit farklı kullanım mantıklarına sahiptir.',
      'Hibritin avantajı en çok şehir içi dur-kalkta ortaya çıkar.',
      'Rejeneratif fren, balata ömrünü uzatır.',
      'Hibrit seçimi, kullanım profili ve toplam maliyetle yapılmalıdır.',
    ],
  },

  'elektrikli-arac-temelleri': {
    slug: 'elektrikli-arac-temelleri',
    title: 'Elektrikli Araç: Batarya, Menzil ve Şarj',
    eyebrow: 'Motor · 04',
    intro:
      'Elektrikli araç, motoru ve yakıtı değiştirir; sürüş alışkanlığını da. Bu modül, batarya, menzil ve şarj gerçeğini anlatır.',
    meta: {
      short: 'Batarya, menzil ve şarj',
      summary:
        'Menzil neden düşer, hızlı şarj bataryaya zararlı mı, kışın ne değişir? Elektrikli aracın gerçek kullanım rehberi.',
      category: 'Temeller',
      minutes: 11,
      level: 'Orta',
      accent: '#10b981',
      icon: 'Zap',
    },
    sections: [
      {
        type: 'text',
        title: 'Elektrikli aracın kalbi',
        body: [
          'Elektrikli araçta benzinli motor yerine elektrik motoru, yakıt deposu yerine batarya bulunur. Elektrik motoru, neredeyse anında tork üretir ve çok verimlidir. Bu yüzden elektrikli araç, sessiz ve akıcı bir sürüş sunar. Ancak enerji depolama, yani batarya, en kritik parçadır.',
          'Batarya kapasitesi, kilovat-saat (kWh) ile ölçülür. Kapasite arttıkça menzil artar ama ağırlık ve maliyet de artar. Bu yüzden üretici, menzil ile maliyet arasında bir denge kurar. Batarya kimyası ise ömrü, şarj hızını ve soğuk performansını etkiler.',
          'Elektrik motoru, rejeneratif frenleme ile enerji geri kazanır. Gaz bırakıldığında motor, jeneratör gibi çalışır ve bataryayı şarj eder. Bu, şehir içi kullanımda menzili artırır. Ancak bu avantaj, sürüş tarzına bağlıdır.',
        ],
      },
      {
        type: 'text',
        title: 'Menzil neden düşer?',
        body: [
          'Üreticinin açıkladığı menzil, ideal koşullarda ölçülür. Gerçek hayatta menzil, hız, sıcaklık, klima, yük ve sürüş tarzına göre değişir. Yüksek hız, hava direncini artırdığı için menzili belirgin biçimde düşürür. Bu yüzden otoyol menzili, şehir içi menzilden genellikle daha kısadır.',
          'Soğuk hava, batarya kimyasını yavaşlatır ve menzili azaltır. Ayrıca kabin ısıtması ek enerji tüketir. Bu yüzden kışın menzil, yazınkinden daha düşük olabilir. Bu, bir arıza değil, bir fiziksel gerçektir. Isı pompası gibi teknolojiler bu etkiyi azaltır.',
          'Klima da menzili etkiler. Yazın soğutma, kışın ısıtma, bataryadan enerji çeker. Bu yüzden menzil planlaması yaparken iklim kontrolü hesaba katılmalıdır. Ön ısıtma veya ön soğutma, şarj sırasında yapılırsa batarya enerjisini korur.',
        ],
      },
      {
        type: 'table',
        title: 'Menzil etkenleri',
        columns: ['Etken', 'Etki', 'Not'],
        rows: [
          ['Yüksek hız', 'Menzil düşer', 'Hava direnci'],
          ['Soğuk', 'Menzil düşer', 'Batarya kimyası'],
          ['Klima', 'Enerji tüketir', 'Isı pompası yardımcı'],
          ['Yük', 'Menzil düşer', 'Ağırlık'],
          ['Sürüş tarzı', 'Değişken', 'Yumuşak sürüş'],
        ],
      },
      {
        type: 'text',
        title: 'Şarj: yavaş ve hızlı',
        body: [
          'Elektrikli araç, evde yavaş şarj veya istasyonda hızlı şarj ile doldurulabilir. Yavaş şarj, batarya için daha naziktir ve ömrü uzatır. Hızlı şarj ise pratik ama bataryayı daha çok yorar. Bu yüzden günlük kullanımda yavaş şarj, uzun yolda hızlı şarj tercih edilir.',
          'Batarya sağlığı için şarj aralığı önemlidir. Sürekli yüzde yüz veya sıfıra kadar kullanmak, bataryayı yorar. Çoğu üretici, günlük kullanımda yüzde yirmi ile seksen arasında kalmayı önerir. Bu, batarya ömrünü uzatır.',
          'Hızlı şarj, batarya sıcaklığını artırır. Bu yüzden sıcak havada veya uzun yolculuk sonrası hızlı şarj, bataryayı zorlayabilir. Araçların çoğu, sıcaklık yönetimiyle bu etkiyi azaltır. Ancak yine de dengeli kullanım, uzun ömür için önemlidir.',
        ],
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'Ön koşullandırma',
        body: 'Şarj sırasında kabini ön ısıtmak veya soğutmak, batarya enerjisini korur. Bu, özellikle kışın menzili belirgin biçimde artırır.',
      },
      {
        type: 'text',
        title: 'Elektrikli aracın bakımı',
        body: [
          'Elektrikli araç, benzinliye göre daha az bakım gerektirir. Yağ değişimi, buji ve egzoz yoktur. Ancak fren, lastik, süspansiyon ve klima bakımı devam eder. Ayrıca batarya soğutma sistemi ve yüksek voltaj bileşenleri kontrol edilmelidir.',
          'Fren sistemi, elektrikli araçlarda daha az kullanılır çünkü rejeneratif frenleme devreye girer. Bu yüzden balatalar daha uzun ömürlüdür, ama paslanma riski artar. Bu yüzden frenler düzenli kontrol edilmeli ve gerektiğinde kullanılmalıdır.',
          'Lastik aşınması, elektrikli araçlarda daha hızlı olabilir. Çünkü araç daha ağırdır ve tork anında gelir. Bu yüzden doğru lastik seçimi ve basınç kontrolü, elektrikli araçta daha da önemlidir.',
        ],
      },
      {
        type: 'faq',
        items: [
          {
            q: 'Her gün hızlı şarj zararlı mı?',
            a: 'Sürekli hızlı şarj bataryayı daha çok yorar. Günlük kullanımda yavaş şarj tercih edilmelidir.',
          },
          {
            q: 'Batarya ömrü kaç yıl?',
            a: 'Kullanıma bağlı olarak genellikle 8-10 yıl veya daha fazla. Garanti koşulları belirleyicidir.',
          },
        ],
      },
    ],
    takeaways: [
      'Elektrikli araçta batarya, en kritik ve en pahalı parçadır.',
      'Yüksek hız, soğuk ve klima menzili belirgin biçimde düşürür.',
      'Günlük kullanımda yavaş şarj, batarya ömrünü uzatır.',
      'Şarj sırasında ön koşullandırma enerji tasarrufu sağlar.',
      'Elektrikli araç daha az ama farklı bakım gerektirir.',
    ],
  },

  'sanziman-derin': {
    slug: 'sanziman-derin',
    title: 'Şanzıman Derin: Otomatik Tipleri ve Bakım',
    eyebrow: 'Motor · 05',
    intro:
      'Şanzıman, motorun gücünü tekerleğe uygun hıza çevirir. Otomatik tipleri arasındaki fark, sürüş hissini ve bakım maliyetini belirler. Bu modül, tipleri ve bakım kurallarını anlatır.',
    meta: {
      short: 'Otomatik tipleri ve şanzıman bakımı',
      summary:
        'Tork konvertörlü, DSG, CVT ve AMT arasındaki fark ne? Şanzıman yağı neden önemli, ne zaman değişmeli?',
      category: 'Temeller',
      minutes: 11,
      level: 'Orta',
      accent: '#8b5cf6',
      icon: 'GitCompare',
    },
    sections: [
      {
        type: 'text',
        title: 'Şanzıman neden gerekli?',
        body: [
          'Motor, belirli bir devir aralığında verimlidir. Ancak tekerlek hızı, kalkıştan otoyol hızına kadar geniş bir aralıkta değişir. Şanzıman, bu iki hız arasında köprü kurar. Düşük hızda yüksek tork, yüksek hızda düşük devir sağlar. Bu yüzden şanzıman, motorun verimli kalmasını sağlar.',
          'Manuel şanzıman, sürücünün vites seçimini yönetir. Basit, dayanıklı ve ucuzdur; ama yoğun trafikte yorucudur. Otomatik şanzıman ise vites değişimini kendisi yapar. Konfor sunar ama karmaşıklık ve maliyet getirir. Bu yüzden seçim, kullanım profiline bağlıdır.',
          'Otomatik şanzıman tek bir tip değildir. Tork konvertörlü, çift kavramalı, CVT ve yarı otomatik gibi farklı teknolojiler vardır. Her biri, farklı bir sürüş hissi ve bakım ihtiyacı sunar. Bu yüzden otomatik seçimi, tip bilgisi gerektirir.',
        ],
      },
      {
        type: 'text',
        title: 'Dört otomatik tip',
        body: [
          'Tork konvertörlü otomatik, en klasik ve en yumuşak sistemdir. Tork konvertörü, motor ile şanzıman arasında hidrolik bir bağ kurar. Bu, kalkışta yumuşaklık ve dayanıklılık sağlar. Ancak verimlilik, diğer tiplere göre biraz daha düşüktür.',
          'Çift kavramalı şanzıman (DSG/DCT), iki kavrama kullanır. Bir kavrama mevcut vitesi, diğeri sonraki vitesi hazırlar. Bu, çok hızlı ve sportif geçiş sağlar. Ancak dur-kalk trafikte ısınma ve hassas bakım gerektirir. Bu yüzden kullanım ve bakım dikkat ister.',
          'CVT, kademesiz bir sistemdir. Kayış veya zincir, iki kasnak arasında sürekli değişen bir oran sağlar. Bu, pürüzsüz ve ekonomik bir sürüş sunar. Ancak yüksek torkta sınırlıdır ve sürüş hissi monoton olabilir. Yarı otomatik ise manuel şanzımanı robot yönetir; ucuz ama geçişlerde sarsıntı yapabilir.',
        ],
      },
      {
        type: 'table',
        title: 'Şanzıman tipleri',
        columns: ['Tip', 'Karakter', 'Artı', 'Eksi'],
        rows: [
          ['Tork konvertör', 'Yumuşak', 'Dayanıklı', 'Verim'],
          ['DSG / DCT', 'Hızlı', 'Sportif', 'Isınma'],
          ['CVT', 'Kademesiz', 'Ekonomik', 'Tork sınırı'],
          ['AMT', 'Yarı otomatik', 'Ucuz', 'Sarsıntı'],
        ],
      },
      {
        type: 'text',
        title: 'Şanzıman yağı',
        body: [
          'Şanzıman yağı, sadece yağlama değil, aynı zamanda hidrolik basınç ve ısı transferi görevi görür. Otomatik şanzımanda yağ, kavrama ve valf gövdesi için kritiktir. Bu yüzden yağ kalitesi ve seviyesi, şanzıman ömrünü doğrudan etkiler.',
          'Şanzıman yağı değişim aralığı, üreticiye göre değişir. Bazı üreticiler uzun aralık önerir; ancak yoğun trafik ve ağır kullanım, aralığı kısaltabilir. Bu yüzden yağ kontrolü ve gerektiğinde değişim, pahalı bir onarımı önler.',
          'Yanlış yağ kullanımı, ciddi sorun yaratır. Her şanzıman tipi, belirli bir yağ spesifikasyonu gerektirir. Yanlış yağ, geçiş kalitesini bozar ve iç parçalara zarar verir. Bu yüzden yağ değişimi, uzman tarafından ve doğru spesifikasyonla yapılmalıdır.',
        ],
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'Şanzıman uyarı lambası',
        body: 'Şanzıman uyarı lambası yanarsa veya vites geçişlerinde sertlik başlarsa, aracı zorlamadan servise gidin. Isınmış şanzımanla uzun yol, hasarı büyütür.',
      },
      {
        type: 'text',
        title: 'Doğru kullanım',
        body: [
          'Otomatik şanzıman, doğru kullanıldığında uzun ömürlüdür. Aracı tam durdurmadan vites değiştirmek, iç parçalara zarar verir. Ayrıca yokuşta sürekli gaz-fren ile tutmak yerine el freni kullanmak, şanzımanı rahatlatır. Bu küçük alışkanlıklar, ömrü uzatır.',
          'Soğuk havada şanzıman yağı daha kalındır. Bu yüzden ilk birkaç dakika sakin sürüş, yağın ısınmasına ve dolaşmasına yardımcı olur. Ani gaz, soğuk şanzımanı zorlar. Bu yüzden ısınma süresi, bir koruma önlemidir.',
          'DSG ve CVT gibi hassas şanzımanlarda bakım daha da kritiktir. Bu tipler, yağ kalitesine ve sıcaklığa duyarlıdır. Bu yüzden üretici takvimi ve doğru servis, bu şanzımanlarda vazgeçilmezdir.',
        ],
      },
      {
        type: 'faq',
        items: [
          {
            q: 'Otomatik şanzıman yağı hiç değişmez mi?',
            a: 'Bazı üreticiler uzun aralık önerir; ancak yoğun kullanımda değişim ömrü uzatır.',
          },
          {
            q: 'DSG sorunlu mu?',
            a: 'Doğru bakım ve kullanımla güvenilirdir; ancak dur-kalk trafikte ve bakımsızken hassastır.',
          },
        ],
      },
    ],
    takeaways: [
      'Şanzıman, motor devri ile tekerlek hızı arasında köprü kurar.',
      'Tork konvertörlü yumuşak, DSG hızlı, CVT ekonomiktir.',
      'Şanzıman yağı hidrolik ve ısı görevi de görür; kalitesi kritiktir.',
      'Tam durmadan vites değiştirmek iç parçalara zarar verir.',
      'Soğukta sakin sürüş, şanzıman ömrünü uzatır.',
    ],
  },

  'debriyaj-kavrama': {
    slug: 'debriyaj-kavrama',
    title: 'Debriyaj ve Kavrama: Manuelin Kalbi',
    eyebrow: 'Motor · 06',
    intro:
      'Manuel şanzımanda debriyaj, motor ile tekerlek arasındaki bağı kurar ve keser. Doğru kullanım, debriyaj ömrünü belirler. Bu modül, debriyajın işini ve ömrünü anlatır.',
    meta: {
      short: 'Debriyaj ömrü ve doğru kullanım',
      summary:
        'Debriyaj nasıl çalışır, neden erken biter, kavrama noktası nedir? Manuel sürüşte debriyajı korumanın yolları.',
      category: 'Motor',
      minutes: 9,
      level: 'Başlangıç',
      accent: '#fb923c',
      icon: 'Disc3',
    },
    sections: [
      {
        type: 'text',
        title: 'Kavrama nasıl çalışır?',
        body: [
          'Debriyaj, motor ile şanzıman arasında bir sürtünme diskiyle bağ kurar. Pedala basıldığında disk ayrılır ve güç aktarımı kesilir; pedal bırakıldığında disk tekrar birleşir ve güç aktarılır. Bu sayede sürücü, vites değiştirirken motoru şanzımandan ayırabilir.',
          'Kavrama noktası, disklerin birleşmeye başladığı andır. Bu noktada motor gücü tekerleğe aktarılmaya başlar. Acemi sürücüler, bu noktayı bulmakta zorlanır ve aracı sallayabilir. Ancak bu, pratikle gelişen bir beceridir.',
          'Debriyaj, bir sarf parçadır. Her kalkış ve her yarım debriyaj, bir miktar aşınma yaratır. Bu yüzden debriyaj ömrü, sürüş tarzına doğrudan bağlıdır. Sakin sürüş, debriyajı uzun süre korur.',
        ],
      },
      {
        type: 'text',
        title: 'Debriyajı erken bitiren alışkanlıklar',
        body: [
          'En yaygın hata, yarım debriyajda uzun süre kalmaktır. Yokuşta aracı debriyajla tutmak, diski sürekli sürtünmeye maruz bırakır ve hızla aşındırır. Bu yüzden yokuşta el freni kullanmak, debriyajı korur. Bu, küçük ama etkili bir alışkanlıktır.',
          'Ayağı debriyaj pedalı üzerinde tutmak da aşınmayı artırır. Pedal üzerinde dinlenen ayak, farkında olmadan hafif baskı yapar ve diski aralık bırakır. Bu, kayma ve ısınmaya yol açar. Bu yüzden sürüş sırasında ayak, pedalın yanında olmalıdır.',
          'Ağır yükle veya yüksek devirde ani kalkış, debriyajı zorlar. Kademeli ve doğru devirde kalkış, hem debriyajı hem şanzımanı korur. Bu yüzden kalkış, bir teknik meselesidir.',
        ],
      },
      {
        type: 'table',
        title: 'Debriyaj ömrü etkenleri',
        columns: ['Etken', 'Etki', 'Öneri'],
        rows: [
          ['Yarım debriyaj', 'Hızlı aşınma', 'El freni kullan'],
          ['Ayak pedalda', 'Kayma', 'Ayağı çek'],
          ['Ani kalkış', 'Stres', 'Kademeli'],
          ['Ağır yük', 'Yük', 'Doğru devir'],
          ['Şehir trafiği', 'Çok kalkış', 'Sabırlı sürüş'],
        ],
      },
      {
        type: 'text',
        title: 'Debriyaj arıza belirtileri',
        body: [
          'Debriyaj aşındığında birkaç belirti ortaya çıkar. Pedal yükselir, kavrama noktası değişir, hızlanma zayıflar ve yokuşta kayma başlar. Ayrıca yanık kokusu, aşırı kaymanın işaretidir. Bu belirtiler, erken müdahaleyle daha ucuza çözülür.',
          'Debriyaj kayması, motor devrinin artmasına rağmen hızın artmamasıyla kendini gösterir. Bu, gücün tekerleğe tam aktarılmadığını gösterir. Kayma ilerlerse, araç hareket etmekte zorlanır. Bu yüzden belirti fark edildiğinde servise gidilmelidir.',
          'Debriyaj değişimi, genellikle baskı, disk ve rulmanın birlikte değişimini gerektirir. Sadece bir parçayı değiştirmek, kısa sürede tekrar sorun yaratabilir. Bu yüzden set hâlinde değişim, daha ekonomiktir.',
        ],
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'Kavrama noktası',
        body: 'Boş bir alanda kavrama noktasını hissederek öğrenmek, kalkışları yumuşatır ve debriyaj aşınmasını azaltır. Bu, yeni sürücüler için en değerli pratiktir.',
      },
      {
        type: 'text',
        title: 'Debriyaj ve yakıt',
        body: [
          'Doğru debriyaj kullanımı, yakıt tüketimini de etkiler. Gereksiz yarım debriyaj ve yüksek devirde kalkış, yakıt israfı yaratır. Yumuşak ve doğru devirde kalkış, hem debriyajı hem yakıtı korur.',
          'Motor freni, debriyajı yormadan hız kontrolü sağlar. Yokuş inişinde viteste gitmek, frenlere olan yükü azaltır. Ancak bu sırada debriyaja basmamak gerekir. Bu, hem güvenlik hem tasarruf açısından doğrudur.',
          'Debriyaj, manuel sürüşün en çok yıpranan parçalarından biridir. Ancak doğru alışkanlıklarla ömrü uzatılabilir. Bu yüzden debriyaj, bir tüketim değil, bir yatırım olarak görülmelidir.',
        ],
      },
      {
        type: 'faq',
        items: [
          {
            q: 'Debriyaj ne kadar dayanır?',
            a: 'Sürüş tarzına göre 60.000 ile 150.000 kilometre arasında değişir.',
          },
          {
            q: 'Yokuşta debriyajla tutmak zararlı mı?',
            a: 'Evet, sürekli sürtünme diski hızla aşındırır. El freni tercih edilmelidir.',
          },
        ],
      },
    ],
    takeaways: [
      'Debriyaj, motor ile şanzıman arasındaki bağı kurar ve keser.',
      'Yarım debriyajda uzun kalmak en büyük aşınma nedenidir.',
      'Ayak pedalda dinlenmemelidir; hafif baskı bile kayma yaratır.',
      'Kayma, artan devir ama artmayan hızla kendini gösterir.',
      'Debriyaj set hâlinde değiştirilmelidir.',
    ],
  },

  'yakit-sistemleri': {
    slug: 'yakit-sistemleri',
    title: 'Yakıt Sistemleri: Benzin, Dizel ve LPG',
    eyebrow: 'Motor · 07',
    intro:
      'Yakıt sistemi, depodan yanma odasına kadar uzanan bir zincirdir. Her halka, performans ve güvenlik açısından kritiktir. Bu modül, yakıt sistemlerini karşılaştırır.',
    meta: {
      short: 'Benzin, dizel, LPG ve yakıt güvenliği',
      summary:
        'Enjeksiyon nasıl çalışır, LPG avantajlı mı, yakıt filtresi neden önemli? Yakıt sistemlerinin temel mantığı.',
      category: 'Motor',
      minutes: 10,
      level: 'Orta',
      accent: '#eab308',
      icon: 'Fuel',
    },
    sections: [
      {
        type: 'text',
        title: 'Depodan silindire',
        body: [
          'Yakıt sistemi, depodaki yakıtı temizleyerek ve basınçlandırarak motora ulaştırır. Yakıt pompası, yakıtı depodan çeker; filtre, kir ve partikülleri tutar; enjektörler ise yakıtı hassas biçimde püskürtür. Bu zincirin her halkası, yanma kalitesini etkiler.',
          'Modern benzinli motorlar, port enjeksiyonu veya direkt enjeksiyon kullanır. Port enjeksiyonunda yakıt, emme kanalına püskürtülür; direkt enjeksiyonda ise doğrudan silindire. Direkt enjeksiyon, daha verimli yanma sağlar ama karbon birikimine daha yatkındır. Bu yüzden bakım farklıdır.',
          'Dizel sisteminde ise yakıt, çok yüksek basınçla enjektörlere gönderilir. Bu basınç, yakıtın atomize olmasını ve verimli yanmasını sağlar. Dizel enjektörleri, kir ve suya karşı çok hassastır. Bu yüzden yakıt filtresi, dizelde hayati önemdedir.',
        ],
      },
      {
        type: 'text',
        title: 'LPG: avantaj ve sınırlar',
        body: [
          'LPG, benzinli motorlara sonradan takılan bir sistemdir. Yakıt maliyeti düşüktür ve emisyon bir miktar azalır. Ancak LPG, motor gücünde küçük bir kayıp yaratabilir ve ek bakım gerektirir. Ayrıca depolama ve güvenlik kuralları önemlidir.',
          'LPG sistemi, doğru montaj ve bakımla güvenlidir. Ancak yanlış montaj, sızıntı ve güvenlik riski yaratır. Bu yüzden LPG dönüşümü, yetkili ve deneyimli bir atölyede yapılmalıdır. Ayrıca düzenli sızıntı kontrolü şarttır.',
          'LPG, her araç için uygun değildir. Özellikle direkt enjeksiyonlu modern motorlarda, LPG sistemi daha karmaşık ve maliyetlidir. Bu yüzden dönüşüm öncesi teknik uygunluk değerlendirilmelidir.',
        ],
      },
      {
        type: 'table',
        title: 'Yakıt türleri',
        columns: ['Yakıt', 'Avantaj', 'Dezavantaj'],
        rows: [
          ['Benzin', 'Yaygın, sessiz', 'Maliyet'],
          ['Dizel', 'Verimli, tork', 'Bakım, DPF'],
          ['LPG', 'Ucuz', 'Güç kaybı, montaj'],
          ['Elektrik', 'Sessiz, verimli', 'Menzil, şarj'],
        ],
      },
      {
        type: 'text',
        title: 'Yakıt filtresi ve kalite',
        body: [
          'Yakıt filtresi, enjektörleri ve pompayı kirden korur. Kirli filtre, yakıt akışını azaltır ve motor performansını düşürür. Bu yüzden filtre, üretici takvimine göre değişmelidir. Özellikle dizelde bu, pahalı bir onarımı önler.',
          'Yakıt kalitesi de kritiktir. Kirli veya su karışmış yakıt, enjektörlere zarar verir. Bu yüzden güvenilir istasyonlardan yakıt almak, bir tasarruf değil, bir korumadır. Ucuz yakıt, uzun vadede pahalıya gelebilir.',
          'Depoyu sürekli boş bırakmak da sorun yaratır. Yakıt pompası, depodaki yakıtla soğur. Sürekli düşük seviyede çalışmak, pompanın ısınmasına ve ömrünün kısalmasına yol açar. Bu yüzden depoyu çeyrek seviyenin altına düşürmemek akıllıcadır.',
        ],
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'Yakıt sızıntısı',
        body: 'Yakıt kokusu fark ederseniz, aracı çalıştırmayın ve açık alanda bekleyin. Yakıt sızıntısı yangın riski taşır; sigara ve kıvılcımdan uzak durun.',
      },
      {
        type: 'text',
        title: 'Yakıt tasarrufu ve sistem',
        body: [
          'Yakıt sistemi sağlıklı olduğunda, motor daha verimli yanar. Tıkalı filtre, kirli enjektör ve arızalı sensör, tüketimi artırır. Bu yüzden düzenli bakım, sadece performans değil, tasarruf da sağlar.',
          'Sürüş tarzı, yakıt sisteminden bağımsız olarak tüketimi etkiler. Ancak sistem sağlıklı değilse, en iyi sürüş bile tüketimi düşüremez. Bu yüzden önce sistem, sonra alışkanlık gelir.',
          'Yakıt sistemi, aracın en kritik güvenlik bileşenlerinden biridir. Sızıntı, yangın riski taşır. Bu yüzden yakıt kokusu, ıslaklık veya seviye düşüşü ciddiye alınmalıdır. Erken müdahale, hayat kurtarır.',
        ],
      },
      {
        type: 'faq',
        items: [
          {
            q: 'LPG motoru yorar mı?',
            a: 'Doğru montaj ve bakımla yormaz; ancak supap ayarı ve bakım gerekebilir.',
          },
          {
            q: 'Yakıt katkısı gerekli mi?',
            a: 'Kaliteli yakıt ve düzenli bakım genellikle yeterlidir. Katkı, sorun varsa değerlendirilmelidir.',
          },
        ],
      },
    ],
    takeaways: [
      'Yakıt sistemi depodan silindire uzanan bir zincirdir.',
      'Dizel enjektörleri kir ve suya karşı çok hassastır.',
      'LPG ekonomik ama montaj ve bakım gerektirir.',
      'Yakıt filtresi, enjektör ve pompa ömrünü korur.',
      'Depoyu çeyrek altına düşürmemek pompa ömrünü uzatır.',
    ],
  },

  'motor-isinma-start-stop': {
    slug: 'motor-isinma-start-stop',
    title: 'Motor Isınma ve Start-Stop Sistemi',
    eyebrow: 'Motor · 08',
    intro:
      'Motorun doğru sıcaklığa ulaşması, verim ve ömür için kritiktir. Start-stop ise yakıt tasarrufu sağlar ama bazı koşullarda dikkat ister. Bu modül, ikisini birlikte anlatır.',
    meta: {
      short: 'Isınma, rölanti ve start-stop',
      summary:
        'Motoru ısıtmak gerekir mi, rölantide beklemek zararlı mı, start-stop aküyü yorar mı? Günlük kullanımın görünmez detayları.',
      category: 'Motor',
      minutes: 9,
      level: 'Başlangıç',
      accent: '#f59e0b',
      icon: 'Thermometer',
    },
    sections: [
      {
        type: 'text',
        title: 'Soğuk motor neden verimsiz?',
        body: [
          'Soğuk bir motorda yağ daha kalındır ve sürtünme artar. Yakıtın buharlaşması zorlaşır; bu yüzden motor, daha zengin karışımla çalışır. Bu da yakıt tüketimini ve emisyonu artırır. Motor ısındıkça bu etkiler azalır ve verim yükselir.',
          'Bu yüzden kısa mesafe kullanım, motor için zorlayıcıdır. Motor tam ısınmadan durdurulur ve bir sonraki çalıştırmada tekrar soğuk çalışır. Bu döngü, yağ içinde su ve yakıt birikmesine yol açar. Zamanla bu, çamur ve aşınma yaratır.',
          'Motorun ideal sıcaklığa ulaşması, birkaç dakika sürer. Bu süre boyunca sakin sürüş, hem motoru hem yağı korur. Yüksek devirde zorlamak, soğuk motor için zararlıdır. Bu yüzden ilk dakikalar, bir ısınma dönemidir.',
        ],
      },
      {
        type: 'text',
        title: 'Rölantide ısıtmak gerekir mi?',
        body: [
          'Eski araçlarda uzun rölanti ısınma yaygındı. Ancak modern enjeksiyonlu motorlarda bu gerekli değildir ve hatta zararlı olabilir. Rölantide motor yavaş ısınır, yakıt tüketimi artar ve emisyon yükselir. Bu yüzden kısa bir bekleme yeterlidir.',
          'Doğru yaklaşım, motoru çalıştırıp birkaç saniye bekledikten sonra sakin sürüşe başlamaktır. Bu, motorun daha hızlı ve verimli ısınmasını sağlar. Ancak bu sırada yüksek devirden kaçınmak gerekir. Yani ısınma, sürüşle yapılır.',
          'Aşırı soğuk havalarda, cam buzunu çözmek veya kabini ısıtmak için kısa rölanti gerekebilir. Ancak bu, motor ısıtmak için değil, görüş ve konfor içindir. Bu ayrım, doğru alışkanlığın temelidir.',
        ],
      },
      {
        type: 'table',
        title: 'Isınma davranışları',
        columns: ['Davranış', 'Etki', 'Öneri'],
        rows: [
          ['Uzun rölanti', 'Yakıt israfı', 'Kısa bekle'],
          ['Sakin sürüş', 'Verimli ısınma', 'Tercih et'],
          ['Yüksek devir', 'Aşınma', 'Kaçın'],
          ['Kısa mesafe', 'Çamur riski', 'Ara sıra uzun yol'],
          ['Doğru yağ', 'Koruma', 'Spesifikasyon'],
        ],
      },
      {
        type: 'text',
        title: 'Start-stop nasıl çalışır?',
        body: [
          'Start-stop sistemi, araç durduğunda motoru otomatik olarak kapatır ve hareket edince yeniden çalıştırır. Amaç, dur-kalk trafikte ve ışıklarda yakıt tüketimini azaltmaktır. Motor kapalıyken yakıt tüketimi sıfırdır; bu yüzden şehir içinde belirgin tasarruf sağlar.',
          'Sistem, belirli koşullarda devre dışı kalır. Akü zayıfsa, motor soğuksa, klima yoğun çalışıyorsa veya eğim varsa, sistem motoru kapatmaz. Bu, güvenlik ve konfor için alınmış önlemlerdir. Bu yüzden start-stop, her zaman devreye girmez.',
          'Start-stop, özel bir akü ve güçlendirilmiş marş gerektirir. Bu aküler, daha fazla döngüye dayanır. Ancak normal aküyle değiştirilirse, sistem düzgün çalışmaz ve akü hızla yıpranır. Bu yüzden akü değişiminde tip ve spesifikasyon önemlidir.',
        ],
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'Start-stop ve kış',
        body: 'Kışın start-stop, motoru sık kapatıp açarak ısınmayı geciktirebilir. Bu durumda sistemi geçici olarak kapatmak, konfor ve motor sağlığı açısından mantıklı olabilir.',
      },
      {
        type: 'text',
        title: 'Motor ömrü ve alışkanlık',
        body: [
          'Motor ömrü, büyük ölçüde ilk dakikalardaki davranışa bağlıdır. Soğuk motoru zorlamamak, doğru yağ kullanmak ve düzenli bakım yapmak, ömrü uzatır. Bu alışkanlıklar, küçük ama birikimli etki yaratır.',
          'Rölanti süresini azaltmak, hem yakıt hem emisyon açısından faydalıdır. Ancak bu, motoru soğukken zorlamak anlamına gelmez. Denge, sakin sürüşle kurulur. Bu yüzden ısınma, bir sabır meselesidir.',
          'Start-stop, doğru ekipmanla güvenilirdir. Ancak sistemin sürekli devre dışı kalması, akü veya başka bir sorunun işareti olabilir. Bu yüzden bu durum, dikkate alınmalıdır. Küçük bir uyarı, büyük bir arızayı önler.',
        ],
      },
      {
        type: 'faq',
        items: [
          {
            q: 'Motoru sabah ısıtmak için beklemeli miyim?',
            a: 'Modern araçlarda uzun bekleme gerekmez; birkaç saniye sonra sakin sürüş daha doğrudur.',
          },
          {
            q: 'Start-stop motoru yıpratır mı?',
            a: 'Doğru akü ve marş ile tasarlanmıştır; normal kullanımda ek yıpranma yaratmaz.',
          },
        ],
      },
    ],
    takeaways: [
      'Soğuk motor daha zengin karışım ve daha fazla sürtünme yaşar.',
      'Uzun rölanti yerine sakin sürüş, motoru daha verimli ısıtır.',
      'Kısa mesafe kullanım, yağda su ve yakıt birikmesine yol açar.',
      'Start-stop, dur-kalk trafikte yakıt tasarrufu sağlar.',
      'Start-stop özel akü gerektirir; yanlış akü sistemi bozar.',
    ],
  },
}
