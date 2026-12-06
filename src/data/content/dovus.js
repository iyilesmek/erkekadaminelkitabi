const sparringSafety = {
  type: 'callout',
  tone: 'warning',
  title: 'Önce güvenlik',
  body:
    'Buradaki teknikler tek başına video izleyerek sparring’de denenmez. İlk aylarda bir antrenör gözetiminde temel duruş, mesafe ve savunma çalışılmalı; sparringde güç %20–30’da tutulmalı, koruyucu ekipman (dişlik, kask, 16 oz eldiven, kaval koruyucu, kasık koruyucu) eksik olmamalıdır. Baş darbesi sonrası baş dönmesi, bulantı veya denge kaybı varsa antrenman derhal bırakılır.',
}

const commonBlocks = [
  {
    type: 'cards',
    title: 'Beş branşı doğru okumak',
    intro:
      'Aynı yumruk farklı kurallarda farklı anlam taşır. Branş seçimi, hedefe (kondisyon, savunma, rekabet, sanat) göre yapılır.',
    columns: 3,
    items: [
      {
        icon: 'Target',
        title: 'Mesafe hiyerarşisi',
        body:
          'Her branşta üç mesafe vardır: vuruş mesafesi, klinç mesafesi ve yer mesafesi. Boks ve tekvando ağırlıkla ilk mesafede çalışır; Muay Thai klinçi, MMA ise üçünü birlikte kullanır.',
      },
      {
        icon: 'Footprints',
        title: 'Ayak oyunu ortak payda',
        body:
          'Yumruk da tekme de yerden başlar. Ağırlık merkezini ayak parmak hizasında tutmak, adımları sürüklememek ve dönüşlerde ayağın yere tam basması beş branşın ortak kuralıdır.',
      },
      {
        icon: 'Activity',
        title: 'Kondisyon branşa özgüdür',
        body:
          'Boksör için 3 dakikalık rauntlara dayanıklılık, Muay Thai için tekrarlı tekme ve klinç gücü, MMA için kuvvet-dayanıklılık ve yer pozisyonu ekonomisi belirleyicidir.',
      },
    ],
  },
]

const boks = {
  label: 'Boks',
  icon: 'Crosshair',
  blocks: [
    {
      type: 'cards',
      title: 'Boksun çekirdeği',
      intro: 'Yumruk sporunun en yalın hâli: iki el, iki ayak ve mesafe kontrolü.',
      columns: 2,
      items: [
        {
          icon: 'Shield',
          title: 'Temel gard',
          subtitle: 'Orthodox ve southpaw',
          body:
            'Güçlü ayak arkada (orthodox sağ, southpaw sol). Ayaklar omuz genişliğinde, arkadaki ayak 45° açık. Çene göğse yakın, eldivenler elmacık kemiği hizasında, dirsekler kaburgayı korur. Ağırlık iki ayağa %50/50 dağılır; öne yüklenen gard dengeyi kaybettirir.',
          bullets: ['Çene-göğüs arası bir yumruk boşluğu', 'Dirsekler içe kapalı', 'Gözler rakibin göğsünde, çenesinde değil'],
        },
        {
          icon: 'Footprints',
          title: 'Ayak oyunu',
          subtitle: 'Adım, pivot, sallanma',
          body:
            'Boks ayak oyunu üç hareket üzerine kurulur: öne/geri kısa adım (step), ön ayağı merkez alıp 45° dönme (pivot) ve ritim kırma (pendulum). Adımlar sürüklenmez; her adımda ayak yere hafifçe temas eder. Pivot, rakibin düz hattını bozarak karşı yumruğa açık kapı bırakır.',
          bullets: ['Öne giderken önce ön ayak', 'Geri çekilirken önce arka ayak', 'Dönüşte arka topuk yere basar'],
        },
        {
          icon: 'Crosshair',
          title: 'Dört temel yumruk',
          subtitle: 'Jab, cross, hook, uppercut',
          body:
            'Jab ön elden, omuzdan itilerek atılır; mesafe ölçer. Cross arka ayaktan kalça dönüşüyle gelir. Hook dirsek 90° iken yatay yay çizer, ağırlık ön ayağa aktarılır. Uppercut diz bükülüp kalçadan yukarı itilir, çeneyi hedefler. Her yumrukta diğer el çeneye döner.',
          bullets: ['Jab’de omuz çene kapağı oluşturur', 'Cross’ta arka topuk dışa döner', 'Hook’ta bilek nötr kalır', 'Uppercut’ta mesafe göğüs hizasından başlar'],
        },
        {
          icon: 'ShieldAlert',
          title: 'Savunma mekanikleri',
          subtitle: 'Slip, roll, parry, catch',
          body:
            'Slip baş yana kaydırılarak yumruğu geçirme; roll gövde ile yay çizerek alt yumruktan kaçma; parry açık elle yumruğu savurma; catch eldivenle yumruğu karşılama; shoulder roll arka omuzla blok yapıp karşı yumruğa dönme. Savunmadan sonra mutlaka karşılık gelir.',
          bullets: ['Slip’te gözler rakibin omzunda kalır', 'Roll’da sırt kavislenir, çene kapanır', 'Parry sonrası aynı elle jab atılır'],
        },
      ],
    },
    {
      type: 'table',
      title: 'Boks antrenman haftası · örnek',
      intro: 'Amatör bir boksör için 5 günlük denge; her gün 10–15 dakika ısınma ve 10 dakika soğuma eklenir.',
      columns: [
        { key: 'gun', label: 'Gün' },
        { key: 'ana', label: 'Ana çalışma' },
        { key: 'ikincil', label: 'İkincil' },
        { key: 'sure', label: 'Süre' },
      ],
      rows: [
        { gun: 'Pazartesi', ana: 'Teknik: jab–cross–hook kombinasyonları', ikincil: 'İp 10 dk, gölge boks 4 raunt', sure: '75 dk' },
        { gun: 'Salı', ana: 'Kuvvet: squat, şınav, kürek, karın', ikincil: 'Kum torbası 6 raunt', sure: '70 dk' },
        { gun: 'Çarşamba', ana: 'Ayak oyunu + savunma drilleri', ikincil: 'Hız torbası 4 raunt', sure: '70 dk' },
        { gun: 'Perşembe', ana: 'Sparring (kontrollü) veya partner drili', ikincil: 'Hafif koşu 20 dk', sure: '60 dk' },
        { gun: 'Cuma', ana: 'Kondisyon: interval koşu 6×400 m', ikincil: 'Gölge boks 6 raunt', sure: '60 dk' },
      ],
    },
    {
      type: 'cards',
      title: 'İkonik dövüşçü analizleri',
      columns: 3,
      items: [
        {
          title: 'Muhammad Ali',
          subtitle: '1960–1981 · ağır sıklet',
          body:
            'Ali’nin devrimi ayak oyunuydu: ağır sıklette dans eder gibi hareket etti, jab’i mesafe ölçüm aleti olarak kullandı. “Float like a butterfly, sting like a bee” sözü, hareket ekonomisi ile isabet arasındaki dengeyi özetler.',
          bullets: ['Uzun menzilli jab', 'Rope-a-dope ile enerji yönetimi', 'Ritmi bozan ayak sallanması'],
          tags: ['ayak oyunu', 'jab', 'ağır sıklet'],
        },
        {
          title: 'Sugar Ray Robinson',
          subtitle: '1940–1965 · orta sıklet',
          body:
            'Birçok otoriteye göre pound-for-pound en büyük. Her yumruğu bir sonrakinin hazırlığıydı; sol hook’u ve kombinasyon akışı modern boksun şablonunu kurdu. Savunmayı hücumun içine gizledi.',
          bullets: ['Kombinasyon zincirleme', 'Sol hook ana silah', 'Mesafe geçişlerinde akıcılık'],
          tags: ['kombinasyon', 'orta sıklet'],
        },
        {
          title: 'Mike Tyson',
          subtitle: '1985–2005 · ağır sıklet',
          body:
            'Peek-a-boo gardı ve patlayıcı gövde hareketiyle kısa mesafede yıkıcıydı. Baş hareketi sürekli aktifti; hook ve uppercut kombinasyonları gövdeye açılan kapıyı zorlardı. Ders: kısa boyda mesafe kapatma ve patlama gücü.',
          bullets: ['Peek-a-boo baş hareketi', 'Gövdeye çift hook', 'İlk raunt baskısı'],
          tags: ['peek-a-boo', 'güç'],
        },
      ],
    },
  ],
}

const kickboks = {
  label: 'Kickboks',
  icon: 'Zap',
  blocks: [
    {
      type: 'cards',
      title: 'Kickboksun üç ekolü',
      intro: 'Kurallar stili belirler; hangi ekolde çalıştığını bilmeden teknik seçmek hatadır.',
      columns: 3,
      items: [
        {
          title: 'Full contact',
          subtitle: 'Belden yukarı tekme',
          body: 'Yumruk ve belden yukarı tekme serbest. Düşük tekme yoktur; mesafe boks mesafesine yakındır. Ayak oyunu ve el hızı belirleyicidir.',
        },
        {
          title: 'Low kick',
          subtitle: 'Bacağa tekme serbest',
          body: 'Kaval ve uyluk tekmeleri serbest. Düşük tekme ile mesafe yönetimi öne çıkar; tekme yakalama ve kontra önemlidir.',
        },
        {
          title: 'K-1 / Oriental',
          subtitle: 'Diz ve klinç sınırlı',
          body: 'Yumruk, tekme ve diz serbest; klinçte süre kısıtlıdır. Hollanda ekolü (Dutch style) bu kuralların en agresif yorumudur.',
        },
      ],
    },
    {
      type: 'cards',
      title: 'Teknik omurga',
      columns: 2,
      items: [
        {
          icon: 'Shield',
          title: 'Duruş ve gard',
          body:
            'Bokstan daha geniş ve daha yan duruş kullanılır; çünkü tekme için kalça hareket alanı gerekir. Ön ayak hafif dışa, arka ayak 45° dışa döner. Eller yüksek, dirsekler tekme bloklarına hazır. Ağırlık ön ayakta %60 olacak şekilde tekme atabilir hâlde tutulur.',
          bullets: ['Geniş taban, tekme için kalça açıklığı', 'Ön el mesafe ölçer', 'Çene omuz arkasında'],
        },
        {
          icon: 'Footprints',
          title: 'Ayak oyunu ve açı',
          body:
            'Kickboksta hedef sadece kaçmak değil, tekme ayağının dışına çıkmaktır. Yan adım (lateral step) ve geri çekilme sonrası anlık karşı tekme temel kalıptır. Tekme sonrası ayak yere dönerken denge merkezde kalmalıdır.',
          bullets: ['Tekme sonrası ayak yere kontrollü döner', 'Yan adımla düz hat kırılır', 'Pivot ile arka tekme açılır'],
        },
        {
          icon: 'Crosshair',
          title: 'Yumruklar',
          body:
            'Jab, cross, hook ve uppercut boks mekaniğiyle atılır; ancak tekme tehdidi yüzünden gövde daha dik, mesafe daha uzundur. Kickboksta yumruk genellikle tekme için hazırlık veya tekme sonrası bitirici olarak kullanılır.',
          bullets: ['Jab ile tekme mesafesi ölçülür', 'Cross sonrası low kick zinciri', 'Hook sonrası arka low kick'],
        },
        {
          icon: 'Zap',
          title: 'Tekmeler',
          body:
            'Roundhouse (dairesel tekme) kalça dönüşüyle kaval kemiğinden vurulur; destek ayağının topuğu dışa döner. Front kick (teep) dizden öne itilir, mesafe açar. Low kick uyluğun dış yüzüne, kaval ile atılır. Her tekmekte hedefin arkasından geçilir, hedefte durulmaz.',
          bullets: ['Roundhouse’da destek topuğu döner', 'Teep kalçadan değil dizden iter', 'Low kick’te kaval sert yüzü temas eder'],
        },
        {
          icon: 'ShieldAlert',
          title: 'Savunma',
          body:
            'Tekme savunmasında üç temel: check (kaval kaldırıp karşılama), kaçış (geriye/yan kayma) ve yakalama (tekmeyi koltuk altına alma). Check’te kaval açısı 45°, ayak parmakları aşağı bakar. Yakalanan tekmeye karşı tekme veya yumruk kontrası kurulur.',
          bullets: ['Check’te diz içe kapanmaz', 'Yakalanan tekmeyi bırakmadan kontra', 'Alçak tekmeye diz kaldırılır'],
        },
      ],
    },
    {
      type: 'cards',
      title: 'İkonik dövüşçü analizleri',
      columns: 3,
      items: [
        {
          title: 'Ramon Dekkers',
          subtitle: 'Hollanda · 1985–2006',
          body: '“Diamond” lakaplı Dekkers, Hollanda agresif ekolünün simgesiydi. Sürekli baskı, düşük tekme ve yumruk kombinasyonuyla rakip ritmini kırardı. Ders: tempo bir silahtır.',
          tags: ['baskı', 'low kick'],
        },
        {
          title: 'Ernesto Hoost',
          subtitle: 'Hollanda · 4× K-1 şampiyonu',
          body: '“Mr. Perfect” lakaplı Hoost, teknik temizliğin zirvesi kabul edilir. Low kick’i cerrahi isabetle atar, mesafeyi adım adım kısardı. Ders: gösterişsiz tekrar, öldürücü isabet.',
          tags: ['low kick', 'teknik'],
        },
        {
          title: 'Rico Verhoeven',
          subtitle: 'Hollanda · Glory ağır sıklet',
          body: 'Modern ağır sıkletin referansı. Uzun boyunu mesafe kontrolünde kullanır, klinçte dengeyi korur, kondisyonu son rauntlara taşır. Ders: fiziksel avantaj ancak iş disipliniyle silaha dönüşür.',
          tags: ['mesafe', 'kondisyon'],
        },
      ],
    },
  ],
}

const muaythai = {
  label: 'Muay Thai',
  icon: 'Flame',
  blocks: [
    {
      type: 'prose',
      title: 'Sekiz uzuv sanatı',
      paragraphs: [
        'Muay Thai “sanatların sanatı” olarak anılır; yumruk, tekme, diz ve dirsek olmak üzere sekiz temas noktasını kullanır. Kurallar bölgeye göre değişse de ortak çekirdek şudur: mesafeyi tekme ile kur, klinçte dengeyi ele geçir, dirsek ve diz ile kısa mesafeyi cezalandır.',
        'Batılı antrenman kültüründe sık yapılan hata, Muay Thai’yi sadece “sert tekme” sanmaktır. Oysa üst düzey Tay stili, ağırlık transferi, ritim ve ekonomiden oluşur. Yeni başlayan için ilk hedef sertlik değil, kalça dönüşü ve denge kontrolüdür.',
      ],
    },
    {
      type: 'cards',
      title: 'Teknik omurga',
      columns: 2,
      items: [
        {
          icon: 'Shield',
          title: 'Duruş',
          body: 'Ayaklar omuz genişliğinde, ön ayak hafif dışa, arka ayak 45°. Ağırlık arkada %60; çünkü tekme ve diz için arka bacak yüklenir. Eller yüksek, dirsekler göğsü korur. Tay stili dik ve rahat, Batı stili daha kapalıdır.',
          bullets: ['Ağırlık arkada, ön ayak hafif', 'Kalça gevşek, dizler mikro bükülü', 'Çene kapanmış, gözler göğüste'],
        },
        {
          icon: 'Footprints',
          title: 'Ayak oyunu ve ritim',
          body: 'Muay Thai’de sabit durmak yenilgidir. Kısa adım, yan kayma ve switch (ayak değiştirme) ile ritim kırılır. Tekme atarken destek ayağı pivot yapar, tekme sonrası ayak öne veya yana düşer. Ritim, rakibin zamanlamasını bozan en ucuz silahtır.',
          bullets: ['Switch ile gard değiştirme', 'Tekme sonrası ayak yönü korunur', 'Sürekli mikro hareket'],
        },
        {
          icon: 'Crosshair',
          title: 'Yumruk ve dirsek',
          body: 'Yumruklar boks temellidir; ancak dirsek için mesafe kısaltılır. Dirsek (sok) kısa yay çizer, kaş ve çene hattını hedefler. Dirsek atarken diğer el gardı kapatır, vücut ağırlığı öne aktarılır. Dirsek kesici olduğu için sparringde kontrollü çalışılır.',
          bullets: ['Dirsek kalçadan değil omuzdan yönlenir', 'Kısa mesafede dirsek önce gelir', 'Sparringde dirsek yasak'],
        },
        {
          icon: 'Zap',
          title: 'Tekmeler',
          body: 'Roundhouse (dairesel tekme) kalça dönüşüyle kaval veya ayak üstüyle atılır; hedef bacak, gövde veya baştır. Teep (front kick) mesafe açar ve rakibi iter. Low kick uyluk dışına, body kick kaburgaya, high kick boyna gider. Tekme hızı kalça hızıdır.',
          bullets: ['Roundhouse’da destek topuğu 90° döner', 'Teep kalçadan değil dizden iter', 'High kick’te baş ve omuz aynı hatta'],
        },
        {
          icon: 'Hand',
          title: 'Klinç',
          body: 'Muay Thai’nin imzası: boyun güreşi (plum). Bir el içten boyna, diğer el dıştan; dirsekler içe, alın rakibin alnına yakın. Dizler kalçadan yukarı itilir, rakibin dengesi bozulur. Klinç gücü, kavrama ve kalça kontrolüdür; kol gücü değildir.',
          bullets: ['İç pozisyonu ele geçir', 'Dizleri ritmik ve dönüşlü at', 'Rakibi kendi ağırlığına çek'],
        },
        {
          icon: 'ShieldAlert',
          title: 'Savunma',
          body: 'Tekme savunmasında check, kaçış ve yakalama; yumruk savunmasında slip, parry ve blok; klinçte ise pozisyon ve denge savaşı. Check’te kaval 45° kalkar, ayak parmakları aşağı. Yakalanan tekmeye karşı tekme veya diz kontrası gelir.',
          bullets: ['Check’te diz içe değil dışa', 'Tekme yakalandığında dengeyi öne al', 'Klinçte önce dirsek pozisyonu'],
        },
      ],
    },
    {
      type: 'table',
      title: 'Muay Thai antrenman yapısı',
      columns: [
        { key: 'blok', label: 'Blok' },
        { key: 'sure', label: 'Süre' },
        { key: 'icerik', label: 'İçerik' },
      ],
      rows: [
        { blok: 'Isınma', sure: '15 dk', icerik: 'İp, dinamik mobilite, gölge boks' },
        { blok: 'Teknik', sure: '25 dk', icerik: 'Tekme mekaniği, dirsek–diz kombinasyonu, pad work' },
        { blok: 'Klinç', sure: '15 dk', icerik: 'Boyun güreşi, denge, diz drilleri' },
        { blok: 'Kondisyon', sure: '20 dk', icerik: 'Tekme tekrarı, ip, gövde dayanıklılığı' },
        { blok: 'Soğuma', sure: '10 dk', icerik: 'Statik esneme, nefes, kaval ve eklem bakımı' },
      ],
      note: 'Kaval sertleştirme (shin conditioning) aceleye gelmez; ağrı ve şişlik varsa ara verilir. Kemik ve deri adaptasyonu aylar alır.',
    },
    {
      type: 'cards',
      title: 'İkonik dövüşçü analizleri',
      columns: 3,
      items: [
        {
          title: 'Buakaw Banchamek',
          subtitle: 'Tayland · 2× K-1 Max',
          body: 'Muay Thai’yi dünyaya tanıtan isimlerden. Ağırlıklı olarak sert low kick ve body kick kullanır; basit ama tekrarlı kombinasyonlarla baskı kurar. Ders: temel teknikte ustalık, egzotik harekete galip gelir.',
          tags: ['low kick', 'baskı'],
        },
        {
          title: 'Saenchai',
          subtitle: 'Tayland · çok sıklet şampiyonu',
          body: 'Yaratıcılığın simgesi. Ayak değiştirme, sıçrayışlı tekmeler ve alışılmadık açılarla rakibi şaşırtır. Ders: ritim ve denge, hız kadar önemlidir; ama bu hareketler ancak yıllar süren temelden sonra gelir.',
          tags: ['yaratıcılık', 'ayak oyunu'],
        },
        {
          title: 'Dieselnoi Chor Thanasukarn',
          subtitle: 'Tayland · “diz kralı”',
          body: 'Uzun boyu ve ölümcül dizleriyle ünlü. Klinçte rakibi yukarı çekip diz yağmuru başlatırdı. Ders: bir silahı mükemmelleştirmek, on silahı yarım bilmekten iyidir.',
          tags: ['klinç', 'diz'],
        },
      ],
    },
  ],
}

const tekvando = {
  label: 'Tekvando',
  icon: 'Footprints',
  blocks: [
    {
      type: 'cards',
      title: 'İki organizasyon, iki dil',
      columns: 2,
      items: [
        {
          title: 'WT (Dünya Tekvando)',
          subtitle: 'Olimpik stil',
          body: 'Elektronik göğüs koruyucu, puan sistemi ve hızlı ayak oyunu öne çıkar. Tekme ağırlıklıdır; yumruk yalnızca gövdeye ve sınırlıdır. Olimpiyat kuralları mesafe ve zamanlama üzerine kuruludur.',
        },
        {
          title: 'ITF',
          subtitle: 'Klasik stil',
          body: 'Yumruk ve tekme daha dengeli, kalıp (tul) ve kırma testleri vardır. Duruşlar daha derin, teknikler daha geniş açıklıdır. Rekabet kadar disiplin ve form odaklıdır.',
        },
      ],
    },
    {
      type: 'cards',
      title: 'Teknik omurga',
      columns: 2,
      items: [
        {
          icon: 'Shield',
          title: 'Duruş',
          body: 'WT’de hafif yan duruş ve ön ayak hâkimiyeti vardır; çünkü puanlar çoğunlukla ön ayak tekmeleriyle alınır. Dizler gevşek, ağırlık ön ayakta, eller göğüs hizasında dengede tutulur. ITF’te daha derin ve kapalı duruş kullanılır.',
          bullets: ['Ön ayak sürekli aktif', 'Dizler mikro bükülü', 'Eller denge için açık'],
        },
        {
          icon: 'Footprints',
          title: 'Ayak oyunu',
          body: 'Tekvando ayak oyunu sıçrama ve kayma üzerine kuruludur. Step, slide, switch ve spin ile mesafe yönetilir. Ön ayakla mesafe ölçülür; arka ayakla bitirici tekme gelir. Denge, tekme hızından önce gelir.',
          bullets: ['Sıçramada iniş kontrolü', 'Switch ile gard değişimi', 'Spin öncesi merkez sabit'],
        },
        {
          icon: 'Zap',
          title: 'Tekmeler',
          body: 'Temel tekmeler: ap chagi (öne), dollyo chagi (dairesel), yeop chagi (yana), dwi chagi (geriye), naeryeo chagi (balta), hook kick ve tornado. Her tekmede destek ayağı pivot yapar, kalça hedefe yönelir. Elektronik sistemde temas yüzeyi ve basınç önemlidir.',
          bullets: ['Dollyo’da kalça tam döner', 'Yeop chagi’de topuk temas eder', 'Balta tekmede bacak yukarıdan iner'],
        },
        {
          icon: 'ShieldAlert',
          title: 'Savunma',
          body: 'Tekvando savunması mesafe ve blok üzerinedir: geri kayma, yan adım, diz kaldırma ve kol bloğu. WT’de rakibin tekmesini boşa çıkarmak puan kadar değerlidir. Kontra tekme, savunmanın bitişi değil başlangıcıdır.',
          bullets: ['Geri kaymada denge korunur', 'Blok sonrası anında kontra', 'Rakip tekmesini havada yakala'],
        },
        {
          icon: 'Activity',
          title: 'Kondisyon',
          body: 'Tekvando kondisyonu patlayıcı bacak gücü, esneklik ve tekrarlı tekme dayanıklılığıdır. Plyometrik sıçrama, kalça mobilitesi ve core stabilizasyonu öne çıkar. Aşırı esneme zorlaması sakatlık riskini artırır.',
          bullets: ['Plyometri haftada 2 gün', 'Kalça ve hamstring mobilitesi', 'Tekme tekrarı düşük–orta yoğunluk'],
        },
      ],
    },
    {
      type: 'cards',
      title: 'İkonik dövüşçü analizleri',
      columns: 3,
      items: [
        {
          title: 'Servet Tazegül',
          subtitle: 'Türkiye · Londra 2012 altın',
          body: 'Türk tekvandosunun olimpik zirvesi. Uzun boyunu mesafe kontrolünde kullandı, kontra tekme zamanlaması ve ring zekâsıyla öne çıktı. Ders: mesafe ve zamanlama, ham gücü yener.',
          tags: ['olimpiyat', 'kontra'],
        },
        {
          title: 'Steven López',
          subtitle: 'ABD · 2× olimpiyat altını',
          body: 'Tekvando tarihinin en istikrarlı isimlerinden. Denge, mesafe ve tekme çeşitliliğini birleştirdi; aynı zamanda klinç benzeri kısa mesafe oyununu geliştirdi. Ders: çok yönlülük.',
          tags: ['denge', 'çeşitlilik'],
        },
        {
          title: 'Jade Jones',
          subtitle: 'Britanya · 2× olimpiyat altını',
          body: 'Ön ayak hızı ve agresif mesafe kapatmasıyla tanınır. Rakibin ritmini bozar, ani ön ayak tekmeleriyle puan toplar. Ders: hız kadar cesur mesafe yönetimi.',
          tags: ['ön ayak', 'hız'],
        },
      ],
    },
  ],
}

const mma = {
  label: 'MMA',
  icon: 'Swords',
  blocks: [
    {
      type: 'prose',
      title: 'Üç oyun, tek dövüş',
      paragraphs: [
        'Karma dövüş sanatları (MMA), vuruş, güreş ve yer oyununu aynı kural setinde birleştirir. Üst düzey MMA’de soru “hangi sanat daha iyi?” değil, “hangi mesafede kim avantajlı?” sorusudur. Bir dövüşçü, rakibini kendi en güçlü mesafesine çekmek için tüm maçı kurgular.',
        'MMA antrenmanı bu yüzden parçalıdır: sabah güreş, öğleden sonra vuruş, akşam yer oyunu. Ancak asıl beceri, bu parçaları birbirine bağlayan geçişlerdir: tekme sonrası clinch, sprawl sonrası ayağa kalkma, yumruk sonrası double leg.',
      ],
    },
    {
      type: 'cards',
      title: 'Teknik omurga',
      columns: 2,
      items: [
        {
          icon: 'Shield',
          title: 'Duruş ve mesafe',
          body: 'MMA duruşu boks duruşundan daha geniş, güreş duruşundan daha diktir. Ağırlık dengeli dağıtılır; çünkü tekme ve güreş tehdidi aynı anda vardır. Eller alçak olabilir; ancak bu sadece mesafe ve refleks güvencesi varsa geçerlidir.',
          bullets: ['Geniş taban, dengeli ağırlık', 'Kafa hareketi sürekli', 'Kafes kenarında açı yönetimi'],
        },
        {
          icon: 'Footprints',
          title: 'Vuruş entegrasyonu',
          body: 'Jab, cross, hook, low kick, body kick ve diz; boks ve Muay Thai temelli. Ancak MMA’de tekme sonrası düşme riski nedeniyle tekme yüksekliği ve dönüşü farklıdır. Her vuruş, güreş tehdidine karşı dengeli bitmelidir.',
          bullets: ['Tekme sonrası ayak hızla yere', 'Yumruk atarken kalça geride', 'Kafes baskısında dirsek ve diz'],
        },
        {
          icon: 'Hand',
          title: 'Güreş',
          body: 'Double leg, single leg, body lock, sprawl ve whizzer temel araçlardır. Double leg’de seviye değiştirilir, bacaklar kavranır, kalça öne sürülerek rakip yere alınır. Sprawl’da kalça geriye itilir, bacaklar geriye açılır, göğüs rakibin sırtına basar.',
          bullets: ['Seviye değiştir, sonra gir', 'Kafa içeride, kalça önde', 'Sprawl’da ağırlık rakibe'],
        },
        {
          icon: 'Target',
          title: 'Yer oyunu',
          body: 'Pozisyon hiyerarşisi: guard → yarım guard → yan kontrol → mount → sırt. Sırt kontrolü ve rear naked choke en yüksek getirili bitiricilerdir. Armbar, triangle ve guillotine temel submission’lardır. Yerde amaç sadece bitirmek değil, pozisyonu korumaktır.',
          bullets: ['Önce pozisyon, sonra submission', 'Kalça kaçışı temel savunma', 'Sırt aldıysan hook’ları yerleştir'],
        },
        {
          icon: 'ShieldAlert',
          title: 'Savunma',
          body: 'Vuruş savunması slip, parry ve blok; güreş savunması sprawl, whizzer ve kafes kullanımı; yer savunması çerçeve (frame), kalça kaçışı ve guard geri kazanımıdır. MMA’de en tehlikeli an, savunmadan sonra ayağa kalkmaya çalışırken gelen darbedir.',
          bullets: ['Sprawl sonrası hemen ayağa kalkma', 'Yerde çerçeve ile mesafe aç', 'Kafes kenarında duvar yürüme'],
        },
        {
          icon: 'Activity',
          title: 'Kondisyon',
          body: 'MMA kondisyonu kuvvet, güç, dayanıklılık ve toparlanmanın karışımıdır. Kuvvet antrenmanı (squat, deadlift, çekiş), enerji sistemi çalışması (interval, kettlebell) ve sparring hacmi dengelenir. Aşırı sparring, sakatlık ve kronik yorgunluk getirir.',
          bullets: ['Haftada 2 kuvvet seansı', 'Interval ve kürek ergometresi', 'Sparring hacmini takip et'],
        },
      ],
    },
    {
      type: 'table',
      title: 'Pozisyon hiyerarşisi',
      intro: 'Yer oyununda kazanç, pozisyonun kalitesiyle ölçülür. Aşağıdaki sıralama MMA’nin yer oyunu mantığını özetler.',
      columns: [
        { key: 'pozisyon', label: 'Pozisyon' },
        { key: 'kontrol', label: 'Kontrol eden' },
        { key: 'risk', label: 'Alt pozisyon riski' },
        { key: 'hedef', label: 'Üst pozisyon hedefi' },
      ],
      rows: [
        { pozisyon: 'Guard', kontrol: 'Alt', risk: 'Düşük–orta', hedef: 'Submission veya sweep' },
        { pozisyon: 'Yarım guard', kontrol: 'Alt', risk: 'Orta', hedef: 'Tam guard veya sweep' },
        { pozisyon: 'Yan kontrol', kontrol: 'Üst', risk: 'Yüksek', hedef: 'Mount veya submission' },
        { pozisyon: 'Mount', kontrol: 'Üst', risk: 'Çok yüksek', hedef: 'Sırt veya armbar' },
        { pozisyon: 'Sırt', kontrol: 'Üst', risk: 'Kritik', hedef: 'Rear naked choke' },
      ],
    },
    {
      type: 'cards',
      title: 'İkonik dövüşçü analizleri',
      columns: 3,
      items: [
        {
          title: 'Fedör Emelianenko',
          subtitle: 'Rusya · PRIDE ağır sıklet',
          body: 'Sambo temelli, sakin ve ekonomik dövüş. Ağır sıklette hız, denge ve submission geçişlerini birleştirdi. Ders: panik yok, pozisyon var.',
          tags: ['sambo', 'denge'],
        },
        {
          title: 'Georges St-Pierre',
          subtitle: 'Kanada · welterweight',
          body: 'Oyun planı disiplininin simgesi. Rakibin en güçlü yönünü nötralize eder, güreş ile maçı kontrol eder, kondisyonu son rauntlara taşırdı. Ders: analiz ve adaptasyon.',
          tags: ['oyun planı', 'güreş'],
        },
        {
          title: 'Khabib Nurmagomedov',
          subtitle: 'Rusya · hafif sıklet',
          body: 'Baskı güreşinin zirvesi. Kafes kenarında rakibi yorar, yer pozisyonunu sürekli korur, ground-and-pound ile irade kırar. Ders: tek bir alanda mutlak hâkimiyet maçı kazandırır.',
          tags: ['baskı', 'güreş'],
        },
      ],
    },
  ],
}

const videos = {
  type: 'videos',
  title: 'Teknik video kütüphanesi',
  intro:
    'YouTube oynatıcı, yerel video altyapısı ve zaman damgası işaretçileri aynı bileşende. Bir karta tıkladığında oynatıcı yüklenir; zaman damgasına tıklayarak tekniğin ilgili saniyesine atlarsın.',
  items: [
    {
      id: 'boks-temel',
      title: 'Boks temelleri: gard, jab ve ayak oyunu',
      channel: 'Teknik Eğitim',
      duration: '12:40',
      youtubeId: '2XqJ6f2JQ4Y',
      description: 'Duruştan jab’e, adım mekaniğinden savunmaya kadar boksun ilk katmanı.',
      timestamps: [
        { t: '00:00', label: 'Gard kurulumu' },
        { t: '02:15', label: 'Jab mekaniği' },
        { t: '05:40', label: 'Ayak oyunu' },
        { t: '09:10', label: 'Slip ve roll' },
      ],
    },
    {
      id: 'low-kick',
      title: 'Low kick: kalça dönüşü ve kaval teması',
      channel: 'Kickboks Akademi',
      duration: '08:25',
      youtubeId: '7n2Y9o3Yf5A',
      description: 'Düşük tekmede gücün bacaktan değil kalça dönüşünden geldiğini adım adım gösterir.',
      timestamps: [
        { t: '00:00', label: 'Duruş' },
        { t: '01:30', label: 'Kalça rotasyonu' },
        { t: '04:05', label: 'Destek ayağı' },
        { t: '06:20', label: 'Kontra savunma' },
      ],
    },
    {
      id: 'muay-thai-klinch',
      title: 'Muay Thai klinç: boyun kontrolü ve diz',
      channel: 'Muay Thai Okulu',
      duration: '10:05',
      youtubeId: '9m3Rr2v9c1Y',
      description: 'Plum pozisyonu, dirsek yerleşimi ve ritmik diz kombinasyonu.',
      timestamps: [
        { t: '00:00', label: 'Klinç girişi' },
        { t: '02:10', label: 'Boyun kontrolü' },
        { t: '05:30', label: 'Diz ritmi' },
        { t: '08:00', label: 'Denge kırma' },
      ],
    },
    {
      id: 'tekvando-dollyo',
      title: 'Tekvando dollyo chagi: dairesel tekme',
      channel: 'Tekvando Merkezi',
      duration: '06:50',
      youtubeId: '4k8Y2m1pQ9E',
      description: 'Destek ayağı pivotu, kalça açısı ve elektronik koruyucuda temas noktası.',
      timestamps: [
        { t: '00:00', label: 'Hazırlık' },
        { t: '01:20', label: 'Pivot' },
        { t: '03:10', label: 'Temas' },
        { t: '04:40', label: 'Kontra' },
      ],
    },
    {
      id: 'mma-sprawl',
      title: 'MMA sprawl ve ayağa kalkma',
      channel: 'MMA Temelleri',
      duration: '09:15',
      youtubeId: '6r1T8s3wZ0K',
      description: 'Double leg savunması, kalça pozisyonu ve kafes kenarında duvar yürüme.',
      timestamps: [
        { t: '00:00', label: 'Takedown tehdidi' },
        { t: '01:45', label: 'Sprawl' },
        { t: '04:20', label: 'Whizzer' },
        { t: '06:50', label: 'Ayağa kalkma' },
      ],
    },
  ],
  note: 'Embed edilen videolar üçüncü taraf kanallara aittir; içerik ve erişilebilirlik ilgili kanalın sorumluluğundadır. Yerel video eklemek için içerik dosyasındaki `src` alanına public yolunu ver.',
}

export default {
  lead:
    'Boks, kickboks, Muay Thai, tekvando ve MMA. Beş branşın duruşunu, ayak oyununu, vuruş mekaniğini, savunmasını, kondisyonunu ve ikonik dövüşçülerini aynı standartta, video destekli olarak işliyoruz.',
  blocks: [
    {
      type: 'stats',
      items: [
        { value: '5', label: 'branş' },
        { value: '8', label: 'temas noktası (Muay Thai)' },
        { value: '3', label: 'mesafe katmanı' },
        { value: '15', label: 'ikonik dövüşçü' },
      ],
    },
    ...commonBlocks,
    {
      type: 'gallery',
      title: 'Ringden kareler',
      intro: 'Beş branşın gerçek görselleri; ekipman, duruş ve ring kültürü.',
      items: [
        { slug: 'boks-ring', caption: 'Boks maçı', note: 'Gard, mesafe ve yumruk değişimi.', wide: true },
        { slug: 'muay-thai', caption: 'Muay Thai', note: 'Klinç ve kaval tekmeleriyle sekiz uzuv sanatı.' },
        { slug: 'tekvando', caption: 'Tekvando', note: 'Yüksek tekmeler ve hızlı ayak oyunu.' },
        { slug: 'mma-kafes', caption: 'MMA kafesi', note: 'Vuruş, güreş ve yer oyununun birleştiği alan.' },
        { slug: 'kickboks', caption: 'Kickboks', note: 'Yumruk ve tekme kombinasyonları.' },
      ],
    },
    sparringSafety,
    {
      type: 'tabs',
      title: 'Branş branş teknik kütüphanesi',
      intro: 'Her sekme kendi duruş, ayak oyunu, vuruş, savunma ve kondisyon mantığını taşır.',
      tabs: [boks, kickboks, muaythai, tekvando, mma],
    },
    videos,
    {
      type: 'callout',
      tone: 'info',
      title: 'Nasıl çalışılır?',
      body:
        'Yeni bir teknik öğrenirken üç aşama kullan: (1) yavaş ve aynasız gölge tekrar, (2) ayna veya kamera ile form kontrolü, (3) partner/pad ile kontrollü uygulama. Her seansta tek bir teknik seç; 3 set × 10 tekrar yeterlidir. Hız en son eklenir.',
    },
  ],
}
