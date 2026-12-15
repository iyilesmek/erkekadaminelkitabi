export const topicsExtra9 = {
  'yokus-teknikleri': {
    slug: 'yokus-teknikleri',
    title: 'Yokuş Teknikleri: İniş ve Çıkış',
    eyebrow: 'Sürüş · 07',
    intro:
      'Yokuş, sürücünün becerisini sınar. Yanlış teknik, fren ve motoru yorar; doğru teknik, kontrolü korur. Bu modül, yokuş iniş ve çıkışını anlatır.',
    meta: {
      short: 'Yokuş iniş ve çıkış teknikleri',
      summary:
        'Yokuşta fren nasıl kullanılır, motor freni neden önemli, kalkışta ne yapmalı? Yokuş kontrolünün püf noktaları.',
      category: 'Sürüş',
      minutes: 9,
      level: 'Orta',
      accent: '#f59e0b',
      icon: 'TrendingUp',
    },
    sections: [
      {
        type: 'text',
        title: 'İnişte motor freni',
        body: [
          'Uzun yokuş inişinde sadece frene güvenmek, frenleri aşırı ısıtır. Isınan fren, tutuşunu kaybeder ve pedal boşalabilir. Bu yüzden inişte motor freni kullanılmalıdır. Bu, frenlere olan yükü azaltır.',
          'Motor freni, düşük viteste gaz bırakılarak yapılır. Motor, tekerleği yavaşlatır ve hız kontrolü sağlar. Bu yöntem, frenlerin soğuk kalmasına yardımcı olur. Bu yüzden iniş, bir vites disiplinidir.',
          'Ani vites küçültme, tekerlekleri kilitleyebilir. Bu yüzden vites, kademeli küçültülmelidir. Bu, kontrolü korur. Bu yüzden sabır, inişin temelidir.',
        ],
      },
      {
        type: 'text',
        title: 'Çıkışta kalkış',
        body: [
          'Dik yokuşta kalkış, debriyaj ve gaz dengesi ister. Manuel araçta el freni, bu dengeyi kolaylaştırır. Bu yüzden yokuş kalkışı, debriyajı yormadan yapılmalıdır.',
          'Otomatik araçlarda yokuş kalkış desteği, geri kaçmayı önler. Ancak bu sistem, her araçta yoktur. Bu yüzden sürücü, yine de kontrolü korumalıdır.',
          'Ağır yükte çıkış, motoru zorlar ve hararet riskini artırır. Bu yüzden yük ve sıcaklık izlenmelidir. Bu, bir öngörü meselesidir.',
        ],
      },
      {
        type: 'table',
        title: 'Yokuş kuralları',
        columns: ['Durum', 'Teknik', 'Risk'],
        rows: [
          ['İniş', 'Motor freni', 'Fren ısınması'],
          ['Çıkış', 'Doğru vites', 'Hararet'],
          ['Kalkış', 'El freni', 'Geri kaçma'],
          ['Ağır yük', 'Düşük vites', 'Zorlanma'],
          ['Buz', 'Yavaş, yumuşak', 'Kayma'],
        ],
      },
      {
        type: 'text',
        title: 'Buz ve ıslak yokuş',
        body: [
          'Buzlu yokuş, en zorlu koşuldur. Tutuş azalır, fren ve gaz tepkisi değişir. Bu yüzden hız düşük, hareketler yumuşak olmalıdır. Bu, bir sabır sınavıdır.',
          'Yokuşta durmak, buzda kalkıştan daha zordur. Bu yüzden mümkünse durmaktan kaçınılmalıdır. Ancak güvenlik için durmak gerekiyorsa, yumuşak ve kontrollü yapılmalıdır.',
          'Kış lastiği ve zincir, buzlu yokuşta yardımcı olur. Ancak hiçbir ekipman, aşırı hızı affetmez. Bu yüzden ekipman, doğru sürüşle anlam kazanır.',
        ],
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'Fren ısınması',
        body: 'Uzun inişte sürekli frene basmak, frenleri aşırı ısıtır ve tutuşu kaybettirir. Motor freni, bu riski azaltır.',
      },
      {
        type: 'text',
        title: 'Yük ve denge',
        body: [
          'Ağır yük, yokuşta aracın dengesini değiştirir. Arka ağırlık, ön tekerleğin tutuşunu azaltabilir. Bu yüzden yük, dengeli yerleştirilmelidir.',
          'Yokuşta direksiyon hareketleri, yumuşak olmalıdır. Ani manevra, dengeyi bozar. Bu yüzden kontrol, küçük hareketlerle korunur.',
          'Yokuş, sürücünün aracını tanımasını gerektirir. Motor, fren ve vites davranışı, yokuşta daha belirgin hissedilir. Bu yüzden deneyim, burada önemlidir.',
        ],
      },
      {
        type: 'faq',
        items: [
          {
            q: 'Yokuş inişte boşta gitmek mantıklı mı?',
            a: 'Hayır. Motor freni kaybedilir ve frenlere yük artar. Viteste inmek daha güvenlidir.',
          },
          {
            q: 'Otomatik araçta motor freni var mı?',
            a: 'Evet. Düşük vites (L, 2, 1) veya manuel mod ile motor freni kullanılabilir.',
          },
        ],
      },
    ],
    takeaways: [
      'Uzun inişte motor freni, frenleri korur.',
      'Ani vites küçültme tekerlekleri kilitleyebilir.',
      'Yokuş kalkışında el freni dengeyi kolaylaştırır.',
      'Buzlu yokuşta hız ve hareket yumuşak olmalıdır.',
      'Ağır yük, yokuşta dengeyi değiştirir.',
    ],
  },

  'vites-kullanimi': {
    slug: 'vites-kullanimi',
    title: 'Vites Kullanımı: Doğru Devir, Doğru Güç',
    eyebrow: 'Sürüş · 08',
    intro:
      'Vites, motorun gücünü tekerleğe uygun hıza çevirir. Doğru vites, hem verim hem kontrol sağlar. Bu modül, vites kullanımının mantığını anlatır.',
    meta: {
      short: 'Doğru devir ve vites seçimi',
      summary:
        'Hangi devirde vites değişmeli, motor freni nasıl kullanılır, yanlış vites ne yapar? Pratik vites rehberi.',
      category: 'Sürüş',
      minutes: 8,
      level: 'Başlangıç',
      accent: '#22c55e',
      icon: 'GitCompare',
    },
    sections: [
      {
        type: 'text',
        title: 'Devir ve verim',
        body: [
          'Motor, belirli bir devir aralığında verimlidir. Çok düşük devir, motoru zorlar ve vuruntu yaratır; çok yüksek devir, yakıt tüketimini artırır. Bu yüzden doğru devir, verim ve güç dengesidir.',
          'Vites değişimi, bu dengeyi korur. Hızlanırken vites büyütülür, yavaşlarken küçültülür. Bu, motorun verimli bölgede kalmasını sağlar. Bu yüzden vites, bir araçtır; amaç değil.',
          'Modern araçlarda vites göstergesi, ekonomik sürüş için ipucu verir. Bu gösterge, doğru devri öğretir. Bu yüzden gösterge, bir rehberdir.',
        ],
      },
      {
        type: 'text',
        title: 'Motor freni',
        body: [
          'Motor freni, gaz bırakıldığında motorun tekerleği yavaşlatmasıdır. Bu, frenlere olan yükü azaltır ve yakıt tüketimini düşürür. Bu yüzden motor freni, hem güvenlik hem ekonomi sağlar.',
          'Motor freni, özellikle inişte ve kaygan zeminde faydalıdır. Ancak ani vites küçültme, tekerlekleri kilitleyebilir. Bu yüzden motor freni, kademeli uygulanmalıdır.',
          'Boşta gitmek, motor frenini devre dışı bırakır. Bu, hem güvenlik hem verim açısından yanlıştır. Bu yüzden viteste gitmek, her zaman daha doğrudur.',
        ],
      },
      {
        type: 'table',
        title: 'Vites durumları',
        columns: ['Durum', 'Vites', 'Neden'],
        rows: [
          ['Kalkış', '1', 'Tork'],
          ['Şehir', '2-3', 'Denge'],
          ['Otoyol', 'Üst', 'Verim'],
          ['İniş', 'Düşük', 'Motor freni'],
          ['Yavaşlama', 'Kademeli', 'Kontrol'],
        ],
      },
      {
        type: 'text',
        title: 'Yanlış vitesin bedeli',
        body: [
          'Çok yüksek viteste düşük hız, motoru zorlar ve yakıt tüketimini artırır. Bu, özellikle yokuşta belirginleşir. Bu yüzden vites, koşula göre seçilmelidir.',
          'Çok düşük viteste yüksek devir, gereksiz yakıt ve gürültü yaratır. Bu, motoru da yorar. Bu yüzden denge, vites kullanımının temelidir.',
          'Yanlış vites, şanzıman ve debriyajı da yorar. Bu yüzden vites, bir alışkanlık değil, bir bilinç meselesidir.',
        ],
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'Ekonomik sürüş',
        body: 'Erken vites büyütmek ve sabit hızda gitmek, yakıt tüketimini düşürür. Ancak motoru zorlamayacak devirde kalmak şarttır.',
      },
      {
        type: 'text',
        title: 'Otomatik ve manuel',
        body: [
          'Otomatik şanzıman, vitesi kendisi seçer. Ancak manuel mod, inişte ve özel durumlarda kontrol sağlar. Bu yüzden otomatik araçta da vites mantığı bilinmelidir.',
          'Manuel şanzıman, daha fazla kontrol ve daha düşük maliyet sunar. Ancak doğru kullanım, deneyim ister. Bu yüzden manuel, bir beceri meselesidir.',
          'Vites kullanımı, sürüşün görünmez dilidir. Doğru vites, motoru, yakıtı ve güvenliği korur. Bu yüzden vites, küçük bir detay değil, temel bir beceridir.',
        ],
      },
      {
        type: 'faq',
        items: [
          {
            q: 'Ne devirde vites değişmeli?',
            a: 'Araç ve motor tipine göre değişir; genellikle 2.000-3.000 devir ekonomik aralıktır.',
          },
          {
            q: 'Boşta gitmek yakıt tasarrufu sağlar mı?',
            a: 'Hayır, modern araçlarda motor freni daha ekonomik ve güvenlidir.',
          },
        ],
      },
    ],
    takeaways: [
      'Doğru devir, verim ve güç dengesidir.',
      'Motor freni, frenleri korur ve yakıt tasarrufu sağlar.',
      'Boşta gitmek güvenlik ve verim açısından yanlıştır.',
      'Yanlış vites motor, şanzıman ve yakıtı yorar.',
      'Otomatik araçta da vites mantığı bilinmelidir.',
    ],
  },

  'romork-cekme': {
    slug: 'romork-cekme',
    title: 'Römork Çekme: Ağırlık ve Denge',
    eyebrow: 'Sürüş · 09',
    intro:
      'Römork, aracın davranışını kökten değiştirir. Ağırlık, fren ve denge yeni kurallar gerektirir. Bu modül, güvenli römork çekmeyi anlatır.',
    meta: {
      short: 'Römork çekme güvenliği',
      summary:
        'Römork ağırlığı nasıl dağıtılır, fren nasıl değişir, savrulma nasıl önlenir? Ağır yükle güvenli sürüş.',
      category: 'Sürüş',
      minutes: 9,
      level: 'Orta',
      accent: '#f97316',
      icon: 'Layers',
    },
    sections: [
      {
        type: 'text',
        title: 'Ağırlık dağılımı',
        body: [
          'Römorkta yük, dengeli dağıtılmalıdır. Ağır yük, römorkun merkezine ve dingile yakın yerleştirilmelidir. Bu, savrulma riskini azaltır. Bu yüzden yükleme, bir denge işidir.',
          'Çeki demiri ağırlığı, çok hafif veya çok ağır olmamalıdır. Çok hafif, savrulmaya; çok ağır, arka aksı zorlar. Bu yüzden üretici değerleri takip edilmelidir.',
          'Yük, sabitlenmelidir. Hareket eden yük, dengeyi bozar ve tehlike yaratır. Bu yüzden bağlama, bir zorunluluktur.',
        ],
      },
      {
        type: 'text',
        title: 'Fren ve mesafe',
        body: [
          'Römork, durma mesafesini uzatır. Bu yüzden takip mesafesi artırılmalıdır. Bu, bir güvenlik kuralıdır.',
          'Römork freni varsa, doğru ayarlanmalıdır. Fren dengesizliği, savrulmaya yol açabilir. Bu yüzden fren sistemi, düzenli kontrol edilmelidir.',
          'Yokuş inişinde motor freni, römorkla daha da önemlidir. Frenlere olan yük artar. Bu yüzden düşük vites ve sabır gerekir.',
        ],
      },
      {
        type: 'table',
        title: 'Römork kuralları',
        columns: ['Konu', 'Kural', 'Risk'],
        rows: [
          ['Yük', 'Dengeli', 'Savrulma'],
          ['Demir', 'Doğru ağırlık', 'Denge'],
          ['Fren', 'Ayarlı', 'Kontrol'],
          ['Mesafe', 'Artır', 'Çarpışma'],
          ['Hız', 'Düşür', 'Savrulma'],
        ],
      },
      {
        type: 'text',
        title: 'Savrulma',
        body: [
          'Römork savrulması, ani direksiyon veya rüzgârla başlayabilir. Bu durumda panik fren, savrulmayı büyütür. Bu yüzden gaz yavaşça bırakılmalı ve direksiyon sabit tutulmalıdır.',
          'Savrulmayı önlemek, düzeltmekten kolaydır. Doğru yükleme, düşük hız ve yumuşak hareketler, riski azaltır. Bu yüzden önlem, her zaman önceliklidir.',
          'Yan rüzgâr, römorku etkiler. Bu yüzden açık alanlarda ve köprülerde hız düşürülmelidir. Bu, bir öngörü meselesidir.',
        ],
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'Savrulmada fren',
        body: 'Römork savrulurken sert fren yapmak, durumu kötüleştirir. Gazı yavaşça bırakın, direksiyonu sabit tutun ve hızın kendiliğinden düşmesine izin verin.',
      },
      {
        type: 'text',
        title: 'Geri manevra',
        body: [
          'Römorkla geri manevra, ayna ve sabır ister. Direksiyon, römorkun yönüne göre çevrilir. Bu, pratikle öğrenilen bir beceridir.',
          'Geri manevrada yardımcı bir kişi, güvenliği artırır. Ancak iletişim net olmalıdır. Bu yüzden işaretler önceden kararlaştırılmalıdır.',
          'Römork çekmek, bir sorumluluktur. Yük, fren ve denge, sürücünün kontrolündedir. Bu yüzden hazırlık, römork sürüşünün temelidir.',
        ],
      },
      {
        type: 'faq',
        items: [
          {
            q: 'Römork için özel ehliyet gerekir mi?',
            a: 'Ağırlığa göre değişir. Belirli sınırın üzerinde özel ehliyet gerekebilir.',
          },
          {
            q: 'Römorkta hız sınırı nedir?',
            a: 'Genellikle normalden düşüktür ve yasal sınırlara tabidir; tabelalar takip edilmelidir.',
          },
        ],
      },
    ],
    takeaways: [
      'Römorkta yük dengeli ve sabit olmalıdır.',
      'Çeki demiri ağırlığı üretici değerinde olmalıdır.',
      'Takip mesafesi ve fren mesafesi artırılmalıdır.',
      'Savrulmada sert fren yapılmamalıdır.',
      'Yan rüzgâr ve köprülerde hız düşürülmelidir.',
    ],
  },

  'off-road-teknikleri': {
    slug: 'off-road-teknikleri',
    title: 'Off-Road Teknikleri: Arazi Okuma',
    eyebrow: 'Sürüş · 10',
    intro:
      'Arazi, bir yol değil, bir problemdir. Doğru teknik ve sabır, aracı ve sürücüyü korur. Bu modül, temel off-road tekniklerini anlatır.',
    meta: {
      short: 'Arazi sürüşünün temelleri',
      summary:
        'Çamur, kum, taş ve su geçişinde ne yapmalı? Arazi okuma ve güvenli sürüş teknikleri.',
      category: 'Sürüş',
      minutes: 9,
      level: 'Orta',
      accent: '#84cc16',
      icon: 'Car',
    },
    sections: [
      {
        type: 'text',
        title: 'Araziyi okumak',
        body: [
          'Arazi sürüşü, zemini okumakla başlar. Çamur, kum, taş ve su, farklı yaklaşımlar gerektirir. Bu yüzden hız ve teknik, zemine göre ayarlanmalıdır. Bu, bir gözlem işidir.',
          'Zemin sertliği, lastik basıncı ve çekişle ilgilidir. Yumuşak zeminde düşük basınç, tutuşu artırır. Ancak bu, taşta risk yaratır. Bu yüzden denge, arazi sürüşünün temelidir.',
          'Bilinmeyen araziye girmek, risklidir. Bu yüzden önce yürüyerek keşif yapmak, güvenliği artırır. Bu, bir önlemdir.',
        ],
      },
      {
        type: 'text',
        title: 'Çamur ve kum',
        body: [
          'Çamurda momentum önemlidir. Durmak, çamura saplanmak demektir. Bu yüzden sabit hız ve yumuşak gaz tercih edilir. Bu, bir tekniktir.',
          'Kumda düşük basınç ve sabit hız, batmayı önler. Ani gaz, tekerleği kuma gömer. Bu yüzden yumuşaklık, kumda kritiktir.',
          'Her iki zeminde de direksiyon hareketleri yumuşak olmalıdır. Ani manevra, çekişi bozar. Bu yüzden sabır, arazi sürüşünün anahtarıdır.',
        ],
      },
      {
        type: 'table',
        title: 'Zemin ve teknik',
        columns: ['Zemin', 'Teknik', 'Risk'],
        rows: [
          ['Çamur', 'Momentum', 'Saplanma'],
          ['Kum', 'Düşük basınç', 'Batma'],
          ['Taş', 'Yavaş', 'Lastik hasarı'],
          ['Su', 'Yavaş, sabit', 'Motor'],
          ['Eğim', 'Düşük vites', 'Devrilme'],
        ],
      },
      {
        type: 'text',
        title: 'Su geçişi',
        body: [
          'Su geçişi, en riskli arazi durumlarından biridir. Derinlik bilinmiyorsa, geçmemek gerekir. Su, motora girerse ağır hasar yaratır. Bu yüzden önce derinlik kontrol edilmelidir.',
          'Geçiş, yavaş ve sabit hızda yapılmalıdır. Dalga yaratmak, suyun motora girmesine yol açar. Bu yüzden hız, kontrol için düşük olmalıdır.',
          'Geçiş sonrası frenler kurutulmalıdır. Islak fren, tutuş kaybeder. Bu yüzden birkaç hafif fren, güvenliği artırır.',
        ],
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'Yalnız sürüş',
        body: 'Araziye yalnız girmek risklidir. Saplanma veya arıza durumunda yardım gecikebilir. Mümkünse grup hâlinde ve iletişimle hareket edin.',
      },
      {
        type: 'text',
        title: 'Ekipman ve hazırlık',
        body: [
          'Arazi ekipmanı, güvenliğin parçasıdır. Çekme halatı, kürek, kompresör ve ilk yardım çantası temel ekipmandır. Bu yüzden ekipman, önceden hazırlanmalıdır.',
          'Lastik ve süspansiyon, araziye uygun olmalıdır. Yanlış lastik, çekişi azaltır. Bu yüzden araç, araziye hazırlanmalıdır.',
          'Arazi sürüşü, çevreye saygı gerektirir. Hassas alanlarda sürüş, zarar verir. Bu yüzden izin verilen yollar kullanılmalıdır.',
        ],
      },
      {
        type: 'faq',
        items: [
          {
            q: 'Dört çeker şart mı?',
            a: 'Zorlu arazide büyük avantaj sağlar; ancak hafif arazi tek çekerle de mümkün olabilir.',
          },
          {
            q: 'Lastik basıncı düşürülmeli mi?',
            a: 'Yumuşak zeminde evet; ancak taşta risk yaratır ve sonrasında normale döndürülmelidir.',
          },
        ],
      },
    ],
    takeaways: [
      'Arazi sürüşü, zemini okumakla başlar.',
      'Çamurda momentum, kumda düşük basınç önemlidir.',
      'Su geçişinde derinlik kontrolü şarttır.',
      'Geçiş sonrası frenler kurutulmalıdır.',
      'Yalnız arazi sürüşü risklidir; ekipman ve grup güvenliği artırır.',
    ],
  },

  'karavan-kullanimi': {
    slug: 'karavan-kullanimi',
    title: 'Karavan Kullanımı: Ev ve Yol',
    eyebrow: 'Sürüş · 11',
    intro:
      'Karavan, evi yola taşır. Ancak boyut, ağırlık ve sistemler, farklı bir kullanım gerektirir. Bu modül, karavan kullanımının temellerini anlatır.',
    meta: {
      short: 'Karavan sürüşü ve sistemler',
      summary:
        'Karavan nasıl yüklenir, su ve elektrik sistemi nasıl yönetilir, park ederken nelere dikkat edilmeli?',
      category: 'Sürüş',
      minutes: 9,
      level: 'Orta',
      accent: '#0ea5e9',
      icon: 'Home',
    },
    sections: [
      {
        type: 'text',
        title: 'Ağırlık ve denge',
        body: [
          'Karavan, yüksek ağırlık ve büyük hacim demektir. Bu yüzden yük dağılımı kritiktir. Ağır eşyalar, tabana ve dingile yakın yerleştirilmelidir. Bu, dengeyi korur.',
          'Aşırı yük, fren ve süspansiyonu zorlar. Bu yüzden ağırlık sınırı bilinmeli ve aşılmamalıdır. Bu, hem güvenlik hem yasal bir konudur.',
          'Karavan, yan rüzgârdan daha çok etkilenir. Bu yüzden hız ve direksiyon hareketleri yumuşak olmalıdır. Bu, bir kontrol meselesidir.',
        ],
      },
      {
        type: 'text',
        title: 'Su ve elektrik',
        body: [
          'Karavan, temiz su, atık su ve elektrik sistemlerine sahiptir. Bu sistemler, düzenli kontrol ve bakım gerektirir. Bu yüzden kullanım öncesi kontrol, bir alışkanlık olmalıdır.',
          'Atık su tankı, düzenli boşaltılmalıdır. Yanlış boşaltma, çevreye zarar verir ve yasal sorun yaratır. Bu yüzden boşaltma, uygun noktalarda yapılmalıdır.',
          'Elektrik sistemi, akü ve güneş paneliyle desteklenebilir. Ancak enerji yönetimi, planlama gerektirir. Bu yüzden tüketim, bilinçli yapılmalıdır.',
        ],
      },
      {
        type: 'table',
        title: 'Karavan sistemleri',
        columns: ['Sistem', 'Kontrol', 'Risk'],
        rows: [
          ['Su', 'Temiz, atık', 'Sızıntı'],
          ['Elektrik', 'Akü, panel', 'Enerji'],
          ['Gaz', 'Sızıntı', 'Yangın'],
          ['Fren', 'Ayar', 'Duruş'],
          ['Lastik', 'Basınç', 'Patlama'],
        ],
      },
      {
        type: 'text',
        title: 'Park ve konaklama',
        body: [
          'Karavan parkı, düz ve sağlam zemin gerektirir. Eğimli zemin, konforu ve güvenliği azaltır. Bu yüzden park yeri, dikkatle seçilmelidir.',
          'Takoz ve denge ayakları, karavanı sabitler. Bu, kayma ve sallanmayı önler. Bu yüzden sabitleme, parkın parçasıdır.',
          'Konaklama sırasında gaz ve elektrik güvenliği önemlidir. Havalandırma ve sızıntı kontrolü, hayati önemdedir. Bu yüzden güvenlik, her zaman önceliklidir.',
        ],
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'Gaz güvenliği',
        body: 'Karavanda gaz sızıntısı, kapalı alanda ölümcül olabilir. Düzenli sızıntı testi ve havalandırma, vazgeçilmezdir.',
      },
      {
        type: 'text',
        title: 'Yol hazırlığı',
        body: [
          'Karavanla yola çıkmadan önce tüm sistemler kontrol edilmelidir. Su, elektrik, gaz ve fren, güvenliğin temelidir. Bu yüzden kontrol listesi, bir alışkanlık olmalıdır.',
          'Karavan, yavaş ve dikkatli sürüş gerektirir. Ani manevra ve fren, savrulma riskini artırır. Bu yüzden sabır, karavan sürüşünün temelidir.',
          'Karavan, bir yaşam biçimidir. Ancak bu yaşam, planlama ve sorumluluk ister. Bu yüzden hazırlık, keyifli bir yolculuğun anahtarıdır.',
        ],
      },
      {
        type: 'faq',
        items: [
          {
            q: 'Karavan için özel ehliyet gerekir mi?',
            a: 'Ağırlığa göre değişir; belirli sınırın üzerinde özel ehliyet gerekebilir.',
          },
          {
            q: 'Karavanla otoyolda hız sınırı nedir?',
            a: 'Genellikle normalden düşüktür; yasal sınırlar ve tabelalar takip edilmelidir.',
          },
        ],
      },
    ],
    takeaways: [
      'Karavanda yük dağılımı dengeyi belirler.',
      'Su, elektrik ve gaz sistemleri düzenli kontrol ister.',
      'Atık su uygun noktalarda boşaltılmalıdır.',
      'Park yeri düz ve sağlam olmalıdır.',
      'Karavan, yavaş ve sabırlı sürüş gerektirir.',
    ],
  },

  'paylasimli-yol': {
    slug: 'paylasimli-yol',
    title: 'Paylaşımlı Yol: Motosiklet, Bisiklet, Yaya',
    eyebrow: 'Sürüş · 12',
    intro:
      'Yol, sadece arabalara ait değildir. Motosiklet, bisiklet ve yaya, en kırılgan yol kullanıcılarıdır. Bu modül, paylaşımlı yol bilincini anlatır.',
    meta: {
      short: 'Kırılgan yol kullanıcıları',
      summary:
        'Motosiklet neden görünmez, bisikletliye nasıl yaklaşmalı, yaya önceliği nedir? Paylaşımlı yolda güvenlik.',
      category: 'Sürüş',
      minutes: 8,
      level: 'Başlangıç',
      accent: '#ec4899',
      icon: 'UserRound',
    },
    sections: [
      {
        type: 'text',
        title: 'Kırılganlık hiyerarşisi',
        body: [
          'Yolda herkes eşit hakka sahiptir; ancak korunma açısından eşit değildir. Yaya en kırılgan, bisikletli ve motosikletli ise araçlara göre daha korumasızdır. Bu yüzden büyük araç, daha fazla sorumluluk taşır. Bu, bir etik meselesidir.',
          'Motosiklet, küçük profili nedeniyle kolayca gözden kaçar. Bu yüzden motosikletlilere özellikle dikkat edilmelidir. Kavşaklarda ve şerit değişiminde bu dikkat hayat kurtarır.',
          'Bisiklet, sessiz ve yavaştır. Bu yüzden yaklaşırken mesafe ve yumuşaklık gerekir. Ani korna veya yakın geçiş, tehlike yaratır.',
        ],
      },
      {
        type: 'text',
        title: 'Yaya önceliği',
        body: [
          'Yaya geçidi, yayanın hakkıdır. Ancak yaya her zaman görünür değildir. Park hâlindeki araçların arasından veya durak çevresinden çıkabilir. Bu yüzden hız düşürülmeli ve taranmalıdır.',
          'Yaya ile göz teması, niyeti anlamayı sağlar. Bu, bir iletişimdir. Ve bu iletişim, güvenliği artırır.',
          'Çocuk ve yaşlı yaya, daha öngörülemezdir. Bu yüzden okul ve hastane çevresinde ekstra dikkat gerekir. Bu, bir öngörü meselesidir.',
        ],
      },
      {
        type: 'table',
        title: 'Kullanıcı ve dikkat',
        columns: ['Kullanıcı', 'Risk', 'Dikkat'],
        rows: [
          ['Yaya', 'Görünmezlik', 'Geçit, hız'],
          ['Bisiklet', 'Yakın geçiş', 'Mesafe'],
          ['Motosiklet', 'Kör nokta', 'Kavşak'],
          ['Çocuk', 'Ani hareket', 'Okul'],
          ['Yaşlı', 'Yavaş', 'Sabır'],
        ],
      },
      {
        type: 'text',
        title: 'Şerit paylaşımı',
        body: [
          'Bisiklet ve motosikletle aynı şeridi paylaşırken mesafe bırakılmalıdır. Bu, ani manevra için alan sağlar. Bu yüzden mesafe, bir güvenlik yatırımıdır.',
          'Sağa dönerken bisiklet yolunu kontrol etmek kritiktir. Bu kontrol, birçok kazayı önler. Bu yüzden dönüş öncesi kontrol, bir alışkanlık olmalıdır.',
          'Kapı açma riski, park hâlindeki araçların yanında artar. Bu yüzden bisikletliye yakın park ederken dikkat edilmelidir. Bu, karşılıklı bir nezakettir.',
        ],
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'Korna',
        body: 'Korna, bir uyarı aracıdır; bir cezalandırma değil. Bisikletli veya yayaya yakınken korna çalmak, panik yaratabilir. Sabır ve mesafe daha etkilidir.',
      },
      {
        type: 'text',
        title: 'Ortak sorumluluk',
        body: [
          'Yol güvenliği, ortak bir sorumluluktur. Her kullanıcı, diğerinin hakkına saygı göstermelidir. Bu yüzden paylaşım, bir kültür meselesidir.',
          'Kırılgan kullanıcıları korumak, sadece yasal değil, ahlaki bir görevdir. Bu yüzden büyük araç, daha fazla özen göstermelidir. Bu, bir olgunluk göstergesidir.',
          'Paylaşımlı yol bilinci, kazaları azaltır. Bu yüzden eğitim ve farkındalık, sürekli bir çaba gerektirir. Ve bu çaba, her yolculukta yenilenir.',
        ],
      },
      {
        type: 'faq',
        items: [
          {
            q: 'Bisikletliye ne kadar mesafe?',
            a: 'En az bir metre, tercihen daha fazla; hız arttıkça mesafe de artmalıdır.',
          },
          {
            q: 'Motosiklet neden görünmez?',
            a: 'Küçük profili ve tek farı nedeniyle mesafe ve hız tahmini zorlaşır.',
          },
        ],
      },
    ],
    takeaways: [
      'Büyük araç, daha fazla sorumluluk taşır.',
      'Motosiklet küçük profiliyle kolayca gözden kaçar.',
      'Yaya geçidinde hız düşürmek ve taramak gerekir.',
      'Bisikletliye mesafe bırakmak ani manevra alanı sağlar.',
      'Yol güvenliği ortak bir kültür meselesidir.',
    ],
  },

  'acil-tahliye': {
    slug: 'acil-tahliye',
    title: 'Acil Tahliye: Araçtan Güvenli Çıkış',
    eyebrow: 'Güvenlik · 08',
    intro:
      'Bazı durumlarda araç, güvenli yer değildir. Yangın, su baskını veya kaza, hızlı tahliye gerektirebilir. Bu modül, güvenli çıkışı anlatır.',
    meta: {
      short: 'Araçtan hızlı ve güvenli çıkış',
      summary:
        'Kapı açılmazsa ne yapmalı, cam nasıl kırılır, çocuk ve yaşlı tahliyesi nasıl olur? Acil durumda hayat kurtaran adımlar.',
      category: 'Güvenlik',
      minutes: 8,
      level: 'Orta',
      accent: '#ef4444',
      icon: 'DoorOpen',
    },
    sections: [
      {
        type: 'text',
        title: 'Ne zaman tahliye?',
        body: [
          'Araçta yangın, su baskını veya yakıt sızıntısı varsa, tahliye gerekebilir. Ancak her durumda hızlı çıkmak doğru değildir. Trafik akışı tehlikeliyse, araç içinde kalmak daha güvenli olabilir. Bu yüzden karar, duruma göre verilmelidir.',
          'Yangın durumunda hız kritiktir. Duman ve ısı hızla yayılır. Bu yüzden araçtan uzaklaşmak, ilk önceliktir. Ancak panik, çıkışı zorlaştırır. Bu yüzden sakinlik, hayat kurtarır.',
          'Su baskınında, su yükselmeden çıkmak gerekir. Kapı, su basıncı nedeniyle açılmayabilir. Bu yüzden cam, alternatif çıkış olabilir.',
        ],
      },
      {
        type: 'text',
        title: 'Kapı ve cam',
        body: [
          'Kapı açılmıyorsa, cam kırılmalıdır. Ancak cam, doğru noktadan kırılmalıdır. Kenar köşeler, daha kolay kırılır. Bu yüzden sert bir cisimle köşeye vurmak etkilidir.',
          'Cam kırma aleti, araçta bulunmalıdır. Ancak aletin yeri bilinmiyorsa, kritik anda işe yaramaz. Bu yüzden alet, erişilebilir bir yerde tutulmalıdır.',
          'Kırılan cam, yaralanma riski taşır. Bu yüzden kıyafet veya bezle korunmak gerekir. Bu, bir güvenlik önlemidir.',
        ],
      },
      {
        type: 'table',
        title: 'Tahliye adımları',
        columns: ['Durum', 'Adım', 'Not'],
        rows: [
          ['Yangın', 'Uzaklaş', 'Duman'],
          ['Su', 'Cam kır', 'Basınç'],
          ['Kaza', 'Güvenli çık', 'Trafik'],
          ['Çocuk', 'Önce çıkar', 'Yardım'],
          ['Yaralı', 'Hareket ettirme', 'Omurga'],
        ],
      },
      {
        type: 'text',
        title: 'Çocuk ve yaşlı',
        body: [
          'Çocuk ve yaşlı, tahliyede yardım gerektirebilir. Bu yüzden önce onların güvenliği sağlanmalıdır. Bu, bir öncelik meselesidir.',
          'Çocuk koltuğu, tahliyeyi zorlaştırabilir. Bu yüzden kilit mekanizması bilinmelidir. Bu, bir hazırlık meselesidir.',
          'Panik hâlindeki çocuk, sakin bir sesle yönlendirilmelidir. Bu, tahliyeyi kolaylaştırır. Bu yüzden iletişim, tahliyenin parçasıdır.',
        ],
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'Emniyet kemeri',
        body: 'Tahliye öncesi emniyet kemeri çözülmelidir. Panik anında kemer unutulabilir; bu, çıkışı geciktirir.',
      },
      {
        type: 'text',
        title: 'Hazırlık',
        body: [
          'Acil tahliye, hazırlıkla kolaylaşır. Cam kırma aleti, ilk yardım çantası ve reflektör, erişilebilir olmalıdır. Bu yüzden ekipman, tanınmalıdır.',
          'Aile bireyleri, acil durum planını bilmelidir. Nerede buluşulacak, kim yardım çağıracak? Bu sorular, kaosu azaltır. Bu yüzden plan, bir güvenlik aracıdır.',
          'Tahliye, son çaredir. Ancak gerektiğinde hızlı ve kararlı olmak, hayat kurtarır. Bu yüzden bilgi ve hazırlık, en iyi savunmadır.',
        ],
      },
      {
        type: 'faq',
        items: [
          {
            q: 'Cam hangi noktadan kırılır?',
            a: 'Kenar köşeler daha kolay kırılır. Sert bir cisimle köşeye vurun.',
          },
          {
            q: 'Su altında kapı açılır mı?',
            a: 'Su basıncı nedeniyle zorlaşır. Cam kırmak daha güvenilir bir çıkış olabilir.',
          },
        ],
      },
    ],
    takeaways: [
      'Tahliye kararı, duruma göre verilir.',
      'Yangında hız, suda ise cam alternatif çıkıştır.',
      'Cam, kenar köşeden daha kolay kırılır.',
      'Çocuk ve yaşlı önceliklidir.',
      'Hazırlık ve plan, tahliyeyi kolaylaştırır.',
    ],
  },

  'yol-yardim': {
    slug: 'yol-yardim',
    title: 'Yol Yardım: Yolda Kalmadan Önce',
    eyebrow: 'Güvenlik · 09',
    intro:
      'Yolda kalmak, planlanmamış bir moladır. Ancak doğru hazırlık, bu molayı kısa ve güvenli kılar. Bu modül, yol yardım mantığını anlatır.',
    meta: {
      short: 'Yolda kalma ve yardım',
      summary:
        'Yolda kalınca ne yapmalı, hangi ekipman gerekli, yol yardım hizmeti nasıl seçilir? Güvenli bekleme ve çözüm.',
      category: 'Güvenlik',
      minutes: 8,
      level: 'Başlangıç',
      accent: '#0ea5e9',
      icon: 'Phone',
    },
    sections: [
      {
        type: 'text',
        title: 'Önce güvenlik',
        body: [
          'Yolda kalındığında ilk adım, güvenliği sağlamaktır. Araç, mümkünse banket veya acil cepte durdurulmalıdır. Dörtlüler yakılmalı ve reflektör yerleştirilmelidir. Bu, ikinci kaza riskini azaltır.',
          'Yolcu ve sürücü, trafikten uzak ve güvenli bir noktada beklemelidir. Araç içinde beklemek, bazı durumlarda daha güvenli olabilir. Bu yüzden karar, trafik akışına göre verilmelidir.',
          'Yardım çağrısı, konum ve durum bilgisiyle yapılmalıdır. Bu, yardımın hızını artırır. Bu yüzden bilgi, hazır olmalıdır.',
        ],
      },
      {
        type: 'text',
        title: 'Temel ekipman',
        body: [
          'Yol yardım ekipmanı, küçük ama kritik parçalardan oluşur. Reflektör, takviye kablosu, el feneri, ilk yardım çantası ve temel aletler, bu ekipmanın parçasıdır. Bu yüzden ekipman, düzenli kontrol edilmelidir.',
          'Stepne ve kriko, lastik değişimi için gereklidir. Ancak kullanım bilinmiyorsa, ekipman yeterli değildir. Bu yüzden ekipmanı tanımak, bir alışkanlık olmalıdır.',
          'Su, battaniye ve atıştırmalık, özellikle kışın ve uzun yolda faydalıdır. Bu, beklemeyi güvenli ve konforlu kılar.',
        ],
      },
      {
        type: 'table',
        title: 'Yol yardım ekipmanı',
        columns: ['Ekipman', 'Kullanım', 'Not'],
        rows: [
          ['Reflektör', 'Uyarı', 'Zorunlu'],
          ['Takviye', 'Akü', 'Sıralı'],
          ['Stepne', 'Lastik', 'Basınç'],
          ['Fener', 'Görünürlük', 'Pil'],
          ['İlk yardım', 'Yaralanma', 'Tarih'],
        ],
      },
      {
        type: 'text',
        title: 'Yol yardım hizmeti',
        body: [
          'Yol yardım hizmeti, arıza ve kaza durumunda destek sağlar. Kapsam, sigorta veya abonelikle sunulabilir. Bu yüzden hizmet, önceden araştırılmalıdır.',
          'Hizmetin kapsamı, çekme, akü takviyesi, lastik değişimi ve yakıt gibi kalemleri içerebilir. Ancak sınırlar değişebilir. Bu yüzden koşullar okunmalıdır.',
          'Konum ve iletişim bilgisi, hızlı yardım için önemlidir. Bu yüzden hizmet numarası, erişilebilir bir yerde tutulmalıdır.',
        ],
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'Konum paylaşımı',
        body: 'Yolda kalınca konumunuzu net paylaşın. Yol adı, kilometre taşı veya yakın bir nokta, yardımın hızını artırır.',
      },
      {
        type: 'text',
        title: 'Soğukkanlılık',
        body: [
          'Yolda kalmak, stres yaratır. Ancak panik, doğru kararı engeller. Bu yüzden sakin kalmak, ilk adımdır. Bu, bir zihinsel hazırlıktır.',
          'Bekleme süresi, güvenli ve konforlu geçirilmelidir. Araç içinde veya güvenli bir noktada beklemek, duruma göre seçilir. Bu yüzden plan, esnek olmalıdır.',
          'Yol yardım, bir güvenlik ağıdır. Ancak en iyi çözüm, arızayı önlemektir. Bu yüzden düzenli bakım, yol yardımdan daha değerlidir.',
        ],
      },
      {
        type: 'faq',
        items: [
          {
            q: 'Otoyolda araç içinde beklenir mi?',
            a: 'Trafik akışına göre değişir. Güvenli bankette ve emniyet kemeri takılı beklemek genellikle önerilir.',
          },
          {
            q: 'Yol yardım sigortada var mı?',
            a: 'Bazı poliçelerde ek teminat olarak sunulur; kapsam kontrol edilmelidir.',
          },
        ],
      },
    ],
    takeaways: [
      'Yolda kalınca önce güvenlik sağlanır.',
      'Dörtlü ve reflektör, ikinci kaza riskini azaltır.',
      'Temel ekipman düzenli kontrol edilmelidir.',
      'Yol yardım hizmeti ve kapsamı önceden bilinmelidir.',
      'En iyi çözüm, arızayı önleyen düzenli bakımdır.',
    ],
  },

  'trafikte-iletisim': {
    slug: 'trafikte-iletisim',
    title: 'Trafikte İletişim: Sinyal, Far, Korna',
    eyebrow: 'Sürüş · 13',
    intro:
      'Trafik, sözsüz bir dildir. Sinyal, far ve korna, bu dilin kelimeleridir. Ancak yanlış kullanım, iletişimi gürültüye çevirir. Bu modül, doğru trafik iletişimini anlatır.',
    meta: {
      short: 'Sinyal, far ve korna kullanımı',
      summary:
        'Sinyal ne zaman verilmeli, far nasıl kullanılır, korna ne zaman çalınır? Trafikte anlaşılır iletişim.',
      category: 'Sürüş',
      minutes: 8,
      level: 'Başlangıç',
      accent: '#3b82f6',
      icon: 'Volume2',
    },
    sections: [
      {
        type: 'text',
        title: 'Sinyal bir niyet beyanıdır',
        body: [
          'Sinyal, dönüş veya şerit değişimi niyetini bildirir. Ancak sinyal, bir izin değil, bir bildirimdir. Bu yüzden sinyal verdikten sonra çevre kontrol edilmelidir. Bu, güvenliğin temelidir.',
          'Sinyal, zamanında verilmelidir. Çok erken veya çok geç sinyal, kafa karışıklığı yaratır. Bu yüzden sinyal, manevradan önce ve makul sürede verilmelidir.',
          'Sinyal vermeden dönmek, en yaygın iletişim hatasıdır. Bu, diğer sürücüleri hazırlıksız yakalar ve kaza riskini artırır. Bu yüzden sinyal, bir alışkanlık olmalıdır.',
        ],
      },
      {
        type: 'text',
        title: 'Far ile konuşmak',
        body: [
          'Far, görünürlük ve iletişim aracıdır. Kısa far, normal seyirde kullanılır; uzun far, boş yolda görüşü artırır. Ancak uzun far, karşı araç varken kamaşma yaratır. Bu yüzden far, saygıyla kullanılmalıdır.',
          'Far selektörü, bir uyarı olabilir. Ancak sürekli selektör, saldırganlık olarak algılanır. Bu yüzden selektör, ölçülü kullanılmalıdır.',
          'Dörtlü flaşör, tehlike veya arıza bildirir. Ancak park yeri bulma gibi amaçlarla kullanmak, anlamını zayıflatır. Bu yüzden flaşör, gerçek acil durumlara ayrılmalıdır.',
        ],
      },
      {
        type: 'table',
        title: 'İletişim araçları',
        columns: ['Araç', 'Anlam', 'Yanlış'],
        rows: [
          ['Sinyal', 'Niyet', 'Geç verme'],
          ['Kısa far', 'Seyir', 'Kapalı gitme'],
          ['Uzun far', 'Boş yol', 'Kamaşma'],
          ['Korna', 'Uyarı', 'Öfke'],
          ['Flaşör', 'Tehlike', 'Park'],
        ],
      },
      {
        type: 'text',
        title: 'Korna',
        body: [
          'Korna, bir uyarı aracıdır. Tehlike veya dikkat çekme amacıyla kullanılır. Ancak trafikte öfke ifadesi olarak kullanmak, gerilimi artırır. Bu yüzden korna, ölçülü olmalıdır.',
          'Korna, özellikle yaya ve bisikletliye yakınken panik yaratabilir. Bu yüzden korna yerine sabır ve mesafe tercih edilmelidir. Bu, bir nezaket meselesidir.',
          'Uzun ve sürekli korna, gürültü kirliliği yaratır. Bu yüzden korna, kısa ve gerekli olduğunda çalınmalıdır.',
        ],
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'Sinyal ve ayna',
        body: 'Sinyal vermeden önce ayna ve kör nokta kontrolü yapın. Sinyal, niyeti bildirir; ama güvenliği sağlamaz.',
      },
      {
        type: 'text',
        title: 'Sabır ve saygı',
        body: [
          'Trafik iletişimi, saygıya dayanır. Anlayışlı ve öngörülebilir davranış, herkes için güvenliği artırır. Bu yüzden iletişim, bir kültür meselesidir.',
          'Agresif sürüş, iletişimi bozar. Ani manevra ve öfke, kazaları artırır. Bu yüzden sakinlik, en etkili iletişimdir.',
          'İyi iletişim, kazaları azaltır ve trafiği akıcı kılar. Bu yüzden sinyal, far ve korna, doğru kullanıldığında bir güvenlik aracıdır.',
        ],
      },
      {
        type: 'faq',
        items: [
          {
            q: 'Sinyal ne zaman verilmeli?',
            a: 'Manevradan önce, makul sürede ve çevre kontrolünden sonra.',
          },
          {
            q: 'Korna ne zaman çalınır?',
            a: 'Tehlike ve dikkat çekme durumunda; öfke ifadesi olarak değil.',
          },
        ],
      },
    ],
    takeaways: [
      'Sinyal bir niyet beyanıdır, izin değildir.',
      'Uzun far, karşı araç varken kamaşma yaratır.',
      'Korna uyarı aracıdır, öfke aracı değildir.',
      'Flaşör gerçek tehlikeye ayrılmalıdır.',
      'Sabır ve saygı, en etkili trafik iletişimidir.',
    ],
  },

  'otopark-teknikleri': {
    slug: 'otopark-teknikleri',
    title: 'Otopark Teknikleri: Paralel, Dik, Açılı',
    eyebrow: 'Sürüş · 14',
    intro:
      'Park etmek, sürüşün en çok ihmal edilen becerisidir. Doğru teknik, hem güvenliği hem zamanı korur. Bu modül, park tekniklerini anlatır.',
    meta: {
      short: 'Paralel, dik ve açılı park',
      summary:
        'Paralel park nasıl yapılır, dik parkta referans noktası nedir, dar alanda ne yapmalı? Park becerisinin adımları.',
      category: 'Sürüş',
      minutes: 8,
      level: 'Başlangıç',
      accent: '#8b5cf6',
      icon: 'CircleParking',
    },
    sections: [
      {
        type: 'text',
        title: 'Paralel park',
        body: [
          'Paralel park, en zorlu park türüdür. Ancak doğru referans noktalarıyla kolaylaşır. Önce park yerine paralel yaklaşılır, sonra geri manevrayla yerleşilir. Bu, bir geometri işidir.',
          'Ayna ve arka görüş, paralel parkın temelidir. Ancak sensörler ve kamera da yardımcı olur. Bu yüzden teknoloji, becerinin yerini tutmasa da destekler.',
          'Acele, paralel parkta en büyük hatadır. Yavaş ve kademeli hareket, düzeltmeyi kolaylaştırır. Bu yüzden sabır, parkın anahtarıdır.',
        ],
      },
      {
        type: 'text',
        title: 'Dik ve açılı park',
        body: [
          'Dik park, alışveriş merkezlerinde yaygındır. Referans noktası, park çizgisi veya yandaki araçtır. Doğru hizada yaklaşmak, parkı kolaylaştırır. Bu yüzden yaklaşma açısı önemlidir.',
          'Açılı park, daha kolaydır. Ancak çıkışta görüş kısıtlı olabilir. Bu yüzden geri çıkarken dikkatli olmak gerekir. Bu, bir görüş meselesidir.',
          'Her park türünde, çevre kontrolü şarttır. Yaya, bisikletli ve diğer araçlar, park sırasında hareket edebilir. Bu yüzden park, bir dikkat işidir.',
        ],
      },
      {
        type: 'table',
        title: 'Park türleri',
        columns: ['Tür', 'Zorluk', 'İpucu'],
        rows: [
          ['Paralel', 'Yüksek', 'Referans, yavaş'],
          ['Dik', 'Orta', 'Hiza'],
          ['Açılı', 'Düşük', 'Çıkış görüşü'],
          ['Yokuş', 'Orta', 'El freni'],
          ['Dar', 'Yüksek', 'Ayna, sabır'],
        ],
      },
      {
        type: 'text',
        title: 'Yokuşta park',
        body: [
          'Yokuşta park, aracın kaymaması için önlem gerektirir. El freni, vites ve tekerlek yönü, bu önlemin parçasıdır. Bu yüzden yokuş parkı, bir dikkat meselesidir.',
          'Tekerlekler, yokuş yönüne göre çevrilmelidir. Bu, aracın kayması durumunda kaldırıma yönelmesini sağlar. Bu, basit ama etkili bir önlemdir.',
          'Yokuşta park ederken, takoz kullanmak ek güvenlik sağlar. Bu, özellikle ağır araçlarda önemlidir.',
        ],
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'Kapı mesafesi',
        body: 'Park ederken yandaki araçlara kapı açma mesafesi bırakın. Bu, hem hasarı önler hem nezaket gösterir.',
      },
      {
        type: 'text',
        title: 'Park becerisi',
        body: [
          'Park becerisi, pratikle gelişir. Boş bir alanda tekrar etmek, güveni artırır. Bu yüzden pratik, park korkusunu azaltır.',
          'Sensör ve kamera, parkı kolaylaştırır ama kör noktaları vardır. Bu yüzden teknoloji, dikkatin yerini tutmaz.',
          'İyi park, güvenliğin ve nezaketin göstergesidir. Bu yüzden park, sürüşün önemli bir parçasıdır. Ve bu parça, özen ister.',
        ],
      },
      {
        type: 'faq',
        items: [
          {
            q: 'Paralel parkta anahtar nedir?',
            a: 'Doğru yaklaşma açısı, referans noktası ve yavaş geri manevra.',
          },
          {
            q: 'Yokuşta tekerlek nasıl çevrilir?',
            a: 'Kaldırım tarafına, yokuş yönüne göre çevrilir; el freni ve vites de kullanılır.',
          },
        ],
      },
    ],
    takeaways: [
      'Paralel park, doğru referans ve sabırla kolaylaşır.',
      'Dik parkta yaklaşma açısı belirleyicidir.',
      'Her parkta çevre kontrolü şarttır.',
      'Yokuşta tekerlek yönü ve el freni önemlidir.',
      'Sensör yardımcıdır ama dikkatin yerini tutmaz.',
    ],
  },
}
