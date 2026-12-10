export const swordsParts6 = [
  {
    id: 'boks-kombinasyon-kutuphanesi',
    title: 'Boks: Kombinasyon Kütüphanesi',
    kicker: 'İki vuruş · Üç vuruş · Zincir',
    intro:
      'Kombinasyon, tek tek yumrukların toplamı değil, birbirini açan bir zincirdir. Her yumruk, sonrakinin kapısını açar.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Tek yumruk, rakibe nefes alma fırsatı verir. Kombinasyon, bu fırsatı elinden alır. Ancak kombinasyon rastgele yumruk yağmuru değildir; her vuruş bir sonrakinin açısını, mesafesini ve dengesini hazırlar. İyi kombinasyon, rakibin savunmasını bir yöne çekip diğer yönden vurur.',
          'Temel iki vuruş zinciri jab–cross’tur. Jab mesafeyi ölçer ve rakibin dikkatini çeker; cross arka ayaktan gelen güçle aynı hattı takip eder. Jab’in ardından cross atmak, rakibin gardını öne çekmesini sağlar; cross ise bu boşluğa girer.',
          'Üç vuruş zinciri jab–cross–hook’tur. İki düz yumruk rakibi geriye iter; hook ise yandan gelerek geri çekilen rakibin açık kalan yanağını bulur. Bu zincir, rakibi köşeye sıkıştırmak için idealdir.',
          'Gövde–kafa kombinasyonu, boksun en verimli mantığıdır. Önce gövdeye vuruş yapılır; rakip ellerini indirir, sonra kafaya hook veya uppercut gelir. Ters sıra da işler: kafaya iki yumruk, ardından gövdeye cross. Amaç, savunmayı bir yöne çekip diğer yönden vurmaktır.',
          'Kombinasyonun sonu, her zaman garda dönüşle bitmelidir. Uzun kombinasyonların sonunda dövüşçü açık kalır; bu, rakibin kontrası için en iyi andır. Bu yüzden deneyimli boksör, 3–4 vuruşta durup garda döner; beşinci yumruğu sadece kesin isabet varsa atar.',
        ],
      },
      {
        type: 'table',
        title: 'Kombinasyon kataloğu',
        columns: [
          { key: 'kombinasyon', label: 'Kombinasyon' },
          { key: 'amac', label: 'Amaç' },
          { key: 'risk', label: 'Risk' },
        ],
        rows: [
          { kombinasyon: 'Jab – Cross', amac: 'Mesafe ölç + güç', risk: 'Düşük' },
          { kombinasyon: 'Jab – Jab – Cross', amac: 'Ritim kır + güç', risk: 'Düşük' },
          { kombinasyon: 'Jab – Cross – Hook', amac: 'Yandan bitirici', risk: 'Orta' },
          { kombinasyon: 'Jab – Gövde Cross – Kafa Hook', amac: 'Savunma indir', risk: 'Orta' },
          { kombinasyon: 'Cross – Sol Hook – Sağ Uppercut', amac: 'Kısa mesafe', risk: 'Yüksek' },
          { kombinasyon: 'Jab – Cross – Sol Hook – Sağ Cross', amac: 'Dörtlü baskı', risk: 'Yüksek' },
        ],
        note: 'Uzun kombinasyon, yalnızca isabet oranı yüksekse atılır. Aksi hâlde kontra için davetiye olur.',
      },
      {
        type: 'cards',
        title: 'Kombinasyon kuralları',
        columns: 2,
        items: [
          { icon: 'Layers', title: 'Bir hedef, iki yön', body: 'Savunmayı bir yöne çek, diğer yönden vur. Gövde–kafa veya dış–iç hattı kullan.' },
          { icon: 'Timer', title: 'Ritim', body: 'Aynı hızda yumruk atma. Yavaş–hızlı–duraklama, rakibin zamanlamasını bozar.' },
          { icon: 'Shield', title: 'Garda dön', body: 'Her kombinasyon garda dönüşle biter. Açık kalmak, kontra davetidir.' },
          { icon: 'Target', title: 'Az ve öz', body: 'Üç vuruş, beş vuruştan iyidir. Kaliteli kombinasyon, uzun kombinasyondan üstündür.' },
        ],
      },
    ],
  },

  {
    id: 'boks-ring-generalligi',
    title: 'Boks: Ring Generallığı',
    kicker: 'Merkez · Köşe · Açı',
    intro:
      'Ring, dört halatlı bir alan değil, bir satranç tahtasıdır. Merkezi tutan, maçın ritmini tutar.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Ring generallığı, rakibin nerede durduğunu ve nereye gitmek zorunda olduğunu okumaktır. Merkez, ringin kalbidir; merkezi tutan boksör, rakibini çevresine iter ve halatlara sıkıştırır. Merkezi kaybeden, sürekli geri adım atmak zorunda kalır.',
          'Köşe, boksörün en tehlikeli yeridir. Köşeye sıkışan boksörün kaçış alanı daralır, savunma zorlaşır. Köşeden çıkmanın üç yolu vardır: pivot ile yandan çıkmak, rakibin kolunun altından dönmek ve klinçe girip hakemle ayrılmak. Panikle düz geri çekilmek, daha çok yumruk yemek demektir.',
          'Halatlar, bazen savunma aracıdır. Sırtını halata veren boksör, geri çekilme alanını kaybeder ama rakibi de kendi menziline çeker. “Rope-a-dope” taktiği bunun en ünlü örneğidir: halat kenarında savunma yapıp rakibi yormak.',
          'Açı yönetimi, ring generallığının ileri seviyesidir. Rakibin düz hattından çıkmak, ona yandan yaklaşmak ve vuruş açısı yaratmak. Pivot, yan adım ve dönüşlü adım; açı yaratmanın üç aracıdır.',
          'Ring generallığı, kondisyonla doğrudan bağlantılıdır. Yorulan boksör, merkezi kaybeder; merkezi kaybeden, köşeye sıkışır. Bu yüzden ring zekâsı, yalnızca teknik değil, aynı zamanda dayanıklılık meselesidir.',
        ],
      },
      {
        type: 'table',
        title: 'Ring pozisyonları',
        columns: [
          { key: 'pozisyon', label: 'Pozisyon' },
          { key: 'avantaj', label: 'Avantaj' },
          { key: 'risk', label: 'Risk' },
        ],
        rows: [
          { pozisyon: 'Merkez', avantaj: 'Her yöne hareket, baskı', risk: 'Kuşatılma' },
          { pozisyon: 'Köşe', avantaj: 'Savunma duvarı', risk: 'Kaçış alanı dar' },
          { pozisyon: 'Halat kenarı', avantaj: 'Rakibi çekme', risk: 'Hasar birikimi' },
          { pozisyon: 'Açı', avantaj: 'Yandan vuruş', risk: 'Denge kaybı' },
        ],
        note: 'Ring generallığı, rakibin değil, alanın kontrolüdür.',
      },
      {
        type: 'cards',
        title: 'Dört hamle',
        columns: 2,
        items: [
          { icon: 'Target', title: 'Merkezi tut', body: 'Merkez, ringin kalbi. Merkezi tutan, ritmi tutar.' },
          { icon: 'RotateCcw', title: 'Pivot', body: 'Köşeden çıkmanın en güvenli yolu. 45° dönüş.' },
          { icon: 'Footprints', title: 'Açı yarat', body: 'Düz hattan çık, yandan yaklaş. Vuruş açısı doğar.' },
          { icon: 'Activity', title: 'Kondisyon', body: 'Yorulan merkezi kaybeder. Ring zekâsı dayanıklılık ister.' },
        ],
      },
    ],
  },

  {
    id: 'govde-vuruslari',
    title: 'Gövde Vuruşları ve Gövde Savunması',
    kicker: 'Karaciğer · Kaburga · Solar pleksus',
    intro:
      'Kafaya vuruş maçı bitirir; gövdeye vuruş maçı kazanır. Gövde, rakibin nefesini ve iradesini alır.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Gövde vuruşları, uzun maçlarda belirleyicidir. Kafaya vuruş anlık nakavt getirebilir; gövdeye vuruş ise birikimli hasar yaratır. Rakip her nefeste acı duyar, kollarını indirir, yavaşlar. Bu yüzden deneyimli boksör, gövdeyi bir yatırım olarak görür.',
          'Karaciğer vuruşu, sağ taraftan gelen hook veya cross ile yapılır. Doğru isabet, rakibin birkaç saniye nefesini keser ve dizlerini büker. Bu, “karaciğer shot” olarak bilinen, maçı aniden bitirebilen bir vuruştur.',
          'Solar pleksus (mide boşluğu), göğüs kemiğinin hemen altındadır. Doğru vuruş, diyaframı geçici olarak felç eder; rakip nefes alamaz. Bu vuruş genellikle uppercut veya düz cross ile yapılır.',
          'Kaburga vuruşları, gövde hook’u ile yapılır. Kaburgayı hedeflemek, rakibin kollarını indirmesine ve nefes almasının zorlaşmasına yol açar. Ancak kaburga kırığı riski nedeniyle kontrollü çalışılır.',
          'Gövde savunması, dirsekleri içe kapalı tutmakla başlar. Dirsekler kaburgayı korur; ancak karaciğer ve mide boşluğu açık kalabilir. Bu yüzden gövde savunması, dirsek bloğu, gövde çekme ve mesafe yönetiminin birleşimidir. Rakip gövdeye eğildiğinde, uppercut veya diz (Muay Thai’de) ile cezalandırılır.',
        ],
      },
      {
        type: 'table',
        title: 'Gövde hedefleri',
        columns: [
          { key: 'hedef', label: 'Hedef' },
          { key: 'vurus', label: 'Vuruş' },
          { key: 'etki', label: 'Etki' },
        ],
        rows: [
          { hedef: 'Karaciğer', vurus: 'Sağ hook / cross', etki: 'Nefes kesilmesi, diz bükülmesi' },
          { hedef: 'Solar pleksus', vurus: 'Uppercut / düz cross', etki: 'Diyafram spazmı' },
          { hedef: 'Kaburga', vurus: 'Gövde hook', etki: 'Nefes zorluğu, kol indirme' },
          { hedef: 'Böbrek bölgesi', vurus: 'Kısa hook', etki: 'Ani ağrı (yarışmalarda yasak)' },
        ],
        note: 'Böbrek ve ense vuruşları çoğu kurallarda yasaktır; antrenmanda da çalışılmaz.',
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'Gövde çalışması',
        body:
          'Gövde vuruşları, karın kaslarını güçlendirir ama iç organları korumaz. Sparringde gövdeye güç kontrolü şarttır. Karaciğer ve böbrek bölgesine aşırı güç, ciddi hasar verebilir. Ağrı sürüyorsa tıbbi değerlendirme gerekir.',
      },
    ],
  },

  {
    id: 'hollanda-ekolu',
    title: 'Kickboks: Hollanda Ekolü',
    kicker: 'Baskı · Kombinasyon · Tempo',
    intro:
      'Hollanda ekolü, kickboksu agresif bir bilim hâline getirdi: sürekli baskı, yumruk–tekme zinciri ve bitmeyen tempo.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Hollanda ekolü, 1970’lerde Japon ve Tayland etkilerinin Hollanda’da birleşmesiyle doğdu. Temel felsefe basittir: rakibe nefes aldırma. Sürekli öne baskı, kesintisiz kombinasyon ve yüksek tempo, rakibin ritmini kırar.',
          'Hollanda ekolünün imzası, yumruk–tekme zinciridir. Genellikle 2–3 yumruk, ardından bir tekme gelir: jab–cross–low kick, hook–cross–body kick gibi. Bu zincir, rakibin üst savunmasını meşgul ederken alt hattı cezalandırır.',
          'Düşük tekme (low kick), Hollanda ekolünün en etkili silahıdır. Sert ve tekrarlı low kick, rakibin bacağını zayıflatır ve hareketini kısıtlar. Ramon Dekkers ve Ernesto Hoost, bu silahı mükemmelleştiren isimlerdir.',
          'Baskı, kontrolsüz saldırı değildir. Hollanda ekolünde baskı, mesafeyi kapatmak ve rakibi geri adıma zorlamaktır. Ancak baskı sırasında gard düşmez; dirsekler gövdeyi korur, çene omuz arkasındadır.',
          'Hollanda ekolünün zayıflığı, kondisyon sınırıdır. Yüksek tempo, yüksek enerji tüketir. Tempo düşerse, baskı tersine döner ve dövüşçü açık kalır. Bu yüzden Hollanda ekolü, ciddi bir kardiyo ve dayanıklılık gerektirir.',
        ],
      },
      {
        type: 'table',
        title: 'Hollanda kombinasyonları',
        columns: [
          { key: 'zincir', label: 'Zincir' },
          { key: 'hedef', label: 'Hedef' },
          { key: 'etki', label: 'Etki' },
        ],
        rows: [
          { zincir: 'Jab – Cross – Low kick', hedef: 'Üst meşgul, alt ceza', etki: 'Bacak zayıflar' },
          { zincir: 'Hook – Cross – Body kick', hedef: 'Gövde baskısı', etki: 'Nefes kesilir' },
          { zincir: 'Jab – Low kick', hedef: 'Ritim kır', etki: 'Mesafe kontrolü' },
          { zincir: 'Cross – Hook – High kick', hedef: 'Bitirici', etki: 'Nakavt potansiyeli' },
        ],
        note: 'Zincir, tekrarlandıkça etkili olur; tek seferlik kombinasyon yeterli değildir.',
      },
      {
        type: 'cards',
        title: 'Ekolün dört ilkesi',
        columns: 2,
        items: [
          { icon: 'Flame', title: 'Baskı', body: 'Rakibe nefes aldırma. Sürekli öne.' },
          { icon: 'Layers', title: 'Zincir', body: 'Yumruk–tekme bağlantısı. Üst meşgul, alt ceza.' },
          { icon: 'Zap', title: 'Low kick', body: 'Bacağı zayıflat. Hareketi kısıtla.' },
          { icon: 'Timer', title: 'Tempo', body: 'Yüksek tempo, yüksek enerji. Kardiyo şart.' },
        ],
      },
    ],
  },

  {
    id: 'tekme-savunma-kutuphanesi',
    title: 'Tekme Savunma Kütüphanesi',
    kicker: 'Check · Kaçış · Yakalama',
    intro:
      'Tekme savunması, tekme kadar tekniktir. Her tekme türüne karşı farklı bir cevap vardır.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Check, kaval kaldırarak gelen tekmeyi karşılamaktır. Özellikle low kick ve body kick’e karşı kullanılır. Kaval 45° kalkar, ayak parmakları aşağı bakar, diz dışa açılır. Check yanlış yapılırsa (diz içe kapanır) hem savunma zayıflar hem diz sakatlanır.',
          'Kaçış, tekme hattından çıkmaktır. Geri kayma, yan adım veya gövde çekme ile yapılır. Yüksek tekme (high kick) savunmasında kaçış, check’ten daha güvenlidir; çünkü yüksek tekmeyi check etmek zordur.',
          'Yakalama, tekmeyi koltuk altına alıp rakibi dengesiz bırakmaktır. Yakalanan tekme, tekme atan için büyük risk taşır. Yakalama sonrası karşı tekme, yumruk veya sweep gelir. Ancak yakalama zamanlaması yanlışsa, tekme sana çarpar.',
          'Tekme sonrası kontra, tekme atanın dengesiz anını yakalar. Tekme atan ayak yere dönerken açık kalır; bu an, karşı tekme veya yumruk için en iyi fırsattır. Kontra zamanlaması, tekme savunmasının kalitesini gösterir.',
          'Tekme savunması, mesafe yönetimiyle başlar. Rakibin tekme menziline girmeden durmak, en güvenli savunmadır. Ancak sürekli uzak durmak, puan kaybı ve pasiflik demektir. Denge, doğru mesafede durmaktır.',
        ],
      },
      {
        type: 'table',
        title: 'Tekmeye karşı savunma',
        columns: [
          { key: 'tekme', label: 'Gelen tekme' },
          { key: 'savunma', label: 'En iyi savunma' },
          { key: 'kontra', label: 'Kontra' },
        ],
        rows: [
          { tekme: 'Low kick', savunma: 'Check', kontra: 'Cross / üst tekme' },
          { tekme: 'Body kick', savunma: 'Check / gövde çek', kontra: 'Cross / hook' },
          { tekme: 'High kick', savunma: 'Kaçış / blok', kontra: 'Tekme yakalama' },
          { tekme: 'Teep', savunma: 'Yan adım', kontra: 'Low kick' },
          { tekme: 'Front kick', savunma: 'Yakalama', kontra: 'Sweep / yumruk' },
        ],
        note: 'Her savunmanın doğal bir kontrası vardır; ikisini birlikte çalış.',
      },
    ],
  },

  {
    id: 'muaythai-dirsek',
    title: 'Muay Thai: Dirsek Ustalığı',
    kicker: 'Sok · Kısa yay · Kesici',
    intro:
      'Dirsek, Muay Thai’nin en kesici silahıdır. Kısa mesafede açtığı yaralar maçı anında bitirebilir.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Dirsek (sok), kısa yay çizerek atılır. Omuzdan yönlenir, kalçadan değil. Hedef genellikle kaş, çene, şakak ve burun hattıdır. Dirseğin kesici yüzü, temas anında hedefe dik gelmelidir; aksi hâlde etki azalır.',
          'Dirsek türleri çeşitlidir: yatay dirsek (sok ti), yukarıdan dirsek (sok sap), döner dirsek (sok klap) ve uçan dirsek (sok kradod). Her biri farklı açıdan gelir; savunması da farklıdır.',
          'Dirsek, klinç içinde en etkilidir. Boyun kontrolüyle rakibi çekip dirseği kısa mesafede patlatmak, Muay Thai’nin imza hareketidir. Dirsek atarken diğer el gardı kapatır; aksi hâlde kontra gelir.',
          'Dirsek savunması, mesafe ve blokla yapılır. Dirsek kısa mesafede geldiği için kaçmak zordur; bu yüzden klinçte baş pozisyonu ve dirsek kontrolü kritiktir. Rakibin dirseğini görmek, savunmanın başlangıcıdır.',
          'Dirsek, sparringde genellikle yasaktır veya çok kontrollü çalışılır. Kesici olduğu için yaralanma riski yüksektir. Bu yüzden dirsek çalışması, pad ve kum torbası üzerinde yoğunlaşır; canlı sparringde nadiren kullanılır.',
        ],
      },
      {
        type: 'table',
        title: 'Dirsek türleri',
        columns: [
          { key: 'tur', label: 'Dirsek' },
          { key: 'acis', label: 'Açı' },
          { key: 'hedef', label: 'Hedef' },
        ],
        rows: [
          { tur: 'Yatay (sok ti)', acis: 'Yatay yay', hedef: 'Kaş, çene' },
          { tur: 'Yukarıdan (sok sap)', acis: 'Yukarıdan aşağı', hedef: 'Tepe, burun' },
          { tur: 'Döner (sok klap)', acis: 'Dönüşlü', hedef: 'Şakak, çene' },
          { tur: 'Uçan (sok kradod)', acis: 'Sıçrayışlı', hedef: 'Kafa' },
        ],
        note: 'Dirsek, kısa mesafe silahıdır; menzili yumruktan kısadır.',
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'Dirsek güvenliği',
        body:
          'Dirsek, cilt ve dokuyu kolayca keser. Sparringde dirsek kullanımı genellikle yasaktır. Pad çalışmasında bile hedefe tam güçle vurmak, antrenörü yaralayabilir. Kontrollü tempo ve doğru pad tutuşu şarttır.',
      },
    ],
  },

  {
    id: 'teep-oyunu',
    title: 'Teep Oyunu: Mesafe ve Zamanlama',
    kicker: 'İtiş · Kontrol · Ritim',
    intro:
      'Teep, Muay Thai’nin en sade ama en etkili silahıdır. Vurmaz, iter; ama maçı yönetir.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Teep (front kick), dizden öne itilerek atılır. Kalçadan değil, dizden. Amaç, rakibi itmek ve mesafe açmaktır. Teep, saldırıdan çok kontrol aracıdır; rakibi uzak tutmak, tekme menzilini yönetmek için kullanılır.',
          'Teep’in gücü, zamanlamasındadır. Rakip öne adım atarken teep atmak, onun dengesini bozar ve geri iter. Yanlış zamanlamada teep, boşa gider ve seni açık bırakır.',
          'Teep, kombinasyon başlatıcısı olarak da kullanılır. Teep ile rakibi geri itip ardından tekme veya yumruk atmak, Hollanda ekolünün sık kullandığı bir kalıptır. Ancak teep sonrası ayak yere dönerken denge korunmalıdır.',
          'Teep savunması, yan adım ve yakalamayla yapılır. Teep’i yana kayarak geçmek, rakibin dengesini bozar. Teep’i yakalamak ise daha risklidir; çünkü teep hızlıdır. Yakalama başarılı olursa, rakibi yere indirmek mümkündür.',
          'Teep, düşük ve yüksek varyantlarla çeşitlendirilir. Karın hizasına teep, mesafe açar; göğüs hizasına teep, rakibi daha çok iter; bacak teep’i (teep kha) ise rakibin ön ayağını hedefler. Her varyant, farklı bir işlev görür.',
        ],
      },
      {
        type: 'cards',
        title: 'Teep kullanımı',
        columns: 2,
        items: [
          { icon: 'Target', title: 'Mesafe', body: 'Teep iter, vurmaz. Rakibi uzak tutar.' },
          { icon: 'Timer', title: 'Zamanlama', body: 'Rakip öne adım atarken teep at. Denge bozar.' },
          { icon: 'Layers', title: 'Başlatıcı', body: 'Teep sonrası tekme/yumruk. Ama dengeyi koru.' },
          { icon: 'Shield', title: 'Savunma', body: 'Yan adım en güvenli. Yakalama riskli ama etkili.' },
        ],
      },
    ],
  },

  {
    id: 'tekvando-poomsae',
    title: 'Tekvando: Poomsae ve Kırma',
    kicker: 'Form · Disiplin · Kırma',
    intro:
      'Tekvando yalnızca dövüş değildir; form (poomsae) ve kırma, sanatın disiplin boyutunu temsil eder.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Poomsae, tekvandonun formal hareket dizileridir. Her poomsae, belirli bir teknik sırasını ve felsefi anlamı taşır. Poomsae çalışması, denge, nefes, güç ve konsantrasyonu geliştirir. Rekabet kadar disiplin de buradan gelir.',
          'Poomsae’de temel ilke, hareketin doğru açı, hız ve güçle yapılmasıdır. Her hareketin bir başlangıç ve bitiş noktası vardır; duruşlar arasındaki geçişler de değerlendirilir. Form, yalnızca teknik değil, bir zihinsel disiplindir.',
          'Kırma (kyekpa), tekvandonun güç ve isabet testidir. Tahta, tuğla veya beton blok kırılır. Kırma, ham güç değil, doğru teknik ve odak gerektirir. Yanlış açı veya tereddüt, kırılmayı engeller ve yaralanmaya yol açar.',
          'Poomsae ve kırma, müsabaka tekvandosundan farklı bir zihniyet gerektirir. Müsabaka hız ve mesafe üzerine kuruluyken, poomsae ve kırma disiplin ve konsantrasyon üzerine kuruludur. İkisi birlikte, bütüncül bir tekvando eğitimi oluşturur.',
          'Tekvando eğitiminde poomsae, kemer ilerlemesinin temelidir. Her kemer seviyesi, belirli bir poomsae ile ilişkilidir. Ancak poomsae, yalnızca sınav için değil, yaşam boyu pratik için öğrenilir.',
        ],
      },
      {
        type: 'table',
        title: 'Tekvando disiplinleri',
        columns: [
          { key: 'disiplin', label: 'Disiplin' },
          { key: 'odak', label: 'Odak' },
          { key: 'fayda', label: 'Fayda' },
        ],
        rows: [
          { disiplin: 'Kyorugi (müsabaka)', odak: 'Hız, mesafe', fayda: 'Rekabet' },
          { disiplin: 'Poomsae (form)', odak: 'Denge, disiplin', fayda: 'Teknik temel' },
          { disiplin: 'Kyekpa (kırma)', odak: 'Güç, odak', fayda: 'İsabet' },
          { disiplin: 'Hosinsul (savunma)', odak: 'Kendini savunma', fayda: 'Pratik' },
        ],
        note: 'Bütüncül tekvando, dört disiplini birlikte geliştirir.',
      },
    ],
  },

  {
    id: 'mma-kafes-oyunu',
    title: 'MMA: Kafes Oyunu',
    kicker: 'Duvar · Dönüş · Baskı',
    intro:
      'Kafes, MMA’nin görünmez silahıdır. Duvara sıkışan dövüşçü, alanını ve seçeneklerini kaybeder.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Kafes, bir engel değil, bir araçtır. Rakibi kafese sıkıştırmak, onun hareket alanını daraltır ve kontrolü kolaylaştırır. Kafes kenarında clinch, diz ve takedown için ideal bir pozisyondur.',
          'Kafese sıkışan dövüşçü için üç seçenek vardır: duvar yürüme (wall walk) ile ayağa kalkmak, dönüş (switch) ile pozisyon değiştirmek ve kafes kenarında guard kurmak. Panikle çekmek, daha çok baskı yemek demektir.',
          'Duvar yürüme, sırtı kafeste olan dövüşçünün ayaklarını kafese basarak yukarı tırmanması ve rakibin ağırlığını atmasıdır. Bu, yerden kalkmanın en etkili yoludur. Ancak zamanlama ve güç gerekir.',
          'Kafes kenarında baskı, rakibi yormak için kullanılır. Rakibin sırtını kafese yaslayıp ağırlık vermek, onun enerjisini tüketir. Bu, Khabib Nurmagomedov’un imza taktiğidir: kafes kenarında yor, yere al, kontrol et.',
          'Kafes oyunu, yalnızca fiziksel değil, zihinsel bir savaştır. Kafese sıkışan dövüşçü paniğe kapılırsa, enerjisini boşa harcar. Sakin kalan, doğru anı bekleyen dövüşçü, pozisyonu geri kazanır.',
        ],
      },
      {
        type: 'table',
        title: 'Kafes pozisyonları',
        columns: [
          { key: 'pozisyon', label: 'Pozisyon' },
          { key: 'kontrol', label: 'Kontrol eden' },
          { key: 'hamle', label: 'Hamle' },
        ],
        rows: [
          { pozisyon: 'Sırt kafeste', kontrol: 'Rakip', hamle: 'Duvar yürüme / dönüş' },
          { pozisyon: 'Yüz kafeste', kontrol: 'Sen', hamle: 'Diz / takedown' },
          { pozisyon: 'Kafes kenarı clinch', kontrol: 'Pozisyona göre', hamle: 'Underhook / body lock' },
          { pozisyon: 'Kafes kenarı yer', kontrol: 'Üst', hamle: 'Ground and pound' },
        ],
        note: 'Kafes, alanı daraltır; daralan alan, kontrolü kolaylaştırır.',
      },
    ],
  },

  {
    id: 'takedown-kutuphanesi',
    title: 'Takedown Kütüphanesi',
    kicker: 'Double leg · Single leg · Body lock',
    intro:
      'Takedown, MMA’de maçın yönünü değiştiren hamledir. Vuruşçu bir rakibi yere almak, onun en güçlü silahını elinden alır.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Double leg, en temel takedown’dır. Seviye değiştirilir, bacaklar kavranır, kalça öne sürülerek rakip yere alınır. Kafa içeride, kalça önde olmalıdır. Yanlış yapılırsa, rakibin sprawl’ı seni altına alır.',
          'Single leg, tek bacağı kavrayarak yapılan takedown’dır. Daha az risklidir ama daha fazla teknik gerektirir. Kavranan bacak yukarı kaldırılır, rakip denge kaybeder; ardından yere alınır.',
          'Body lock, rakibin gövdesini kavrayıp kalça hizasında birleştirmektir. Bu pozisyon, rakibi kaldırmak veya yere almak için güçlü bir kaldıraç sağlar. Kafes kenarında özellikle etkilidir.',
          'Takedown savunması, sprawl ile başlar. Kalça geriye itilir, bacaklar geriye açılır, göğüs rakibin sırtına basar. Sprawl sonrası whizzer (overhook) ile kol kontrolü alınır ve rakip yana çevrilir.',
          'Takedown zamanlaması, vuruşla bağlantılıdır. Rakip yumruk atarken seviye değiştirip double leg’e girmek, en etkili takedown başlangıcıdır. Vuruş, rakibin dikkatini üstte tutar; takedown alt hattan gelir.',
        ],
      },
      {
        type: 'table',
        title: 'Takedown türleri',
        columns: [
          { key: 'tur', label: 'Takedown' },
          { key: 'risk', label: 'Risk' },
          { key: 'savunma', label: 'Savunma' },
        ],
        rows: [
          { tur: 'Double leg', risk: 'Orta', savunma: 'Sprawl' },
          { tur: 'Single leg', risk: 'Düşük', savunma: 'Denge / whizzer' },
          { tur: 'Body lock', risk: 'Düşük', savunma: 'Underhook' },
          { tur: 'Trip / sweep', risk: 'Düşük', savunma: 'Denge' },
        ],
        note: 'Her takedown’ın bir savunması vardır; önemli olan zamanlama.',
      },
    ],
  },
]
