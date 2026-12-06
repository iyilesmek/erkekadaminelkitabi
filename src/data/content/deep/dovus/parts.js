export const swordsParts = [
  {
    id: 'dovus-bilimi',
    title: 'Dövüşün Bilimi: Mesafe, Zamanlama, Denge',
    kicker: 'Biyomekanik · Algı · Karar',
    intro:
      'Beş branş değişse de dövüşün çekirdeği aynıdır: mesafe yönetimi, zamanlama ve denge. Bu bölüm, tekniklerin altındaki ortak bilimi kurar.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Bir yumruk ya da tekme, kasların değil kararların ürünüdür. Dövüşçü, rakibin mesafesini, hızını ve niyetini okur; sonra hareketi seçer. Bu nedenle dövüş eğitimi yalnızca tekrar değil, algı ve karar eğitimidir. Keçe’nin cinsellikte “bedenin sinyallerini okuma” dediği şeyin dövüşteki karşılığı, rakibin sinyallerini okumaktır.',
          'Mesafe hiyerarşisi üç katmandan oluşur: vuruş mesafesi, klinç mesafesi ve yer mesafesi. Her branş bu katmanlarda farklı uzmanlaşır. Boks ve tekvando ağırlıkla ilk katmanda çalışır; Muay Thai klinçi, MMA ise üçünü birlikte kullanır. Dövüşçünün avantajı, rakibini kendi en güçlü katmanına çekmektir.',
          'Zamanlama, mesafenin ikizidir. Doğru teknik yanlış anda atılırsa boşa gider. Zamanlama üç sinyalle kurulur: rakibin ağırlık transferi, nefes ritmi ve hazırlık hareketi. Rakip ağırlığını öne aldığında geri çekilmek, nefes verirken hücum etmek, hazırlık hareketini görüp kontra atmak; üst düzey dövüşün görünmez dili budur.',
          'Denge, tüm tekniklerin ön koşuludur. Ağırlık merkezi ayak parmak hizasında, dizler mikro bükülü, gövde nötr olmalıdır. Tekme atarken destek ayağının pivot yapması, yumruk atarken arka topuğun dönmesi; gücün yerden geldiğini gösterir. Yerden gelmeyen güç, sadece kol gücüdür ve çabuk tükenir.',
          'Karar yorgunluğu, teknik yorgunluğundan önce gelir. Dövüşçü yorulduğunda ilk bozulan şey karar kalitesidir: mesafe yanlış okunur, gereksiz hareket yapılır, savunma gecikir. Bu yüzden kondisyon, yalnızca kas dayanıklılığı değil, karar dayanıklılığıdır. Keçe’nin “zihin ve beden aynı disiplinle yönetilir” ilkesi dövüşte birebir geçerlidir.',
        ],
      },
      {
        type: 'cards',
        title: 'Dört ortak ilke',
        columns: 2,
        items: [
          { icon: 'Target', title: 'Mesafe', body: 'Rakibin menzilini ölç, kendi menzilini koru. Her branşın “ideal mesafesi” farklıdır; avantaj, mesafeyi belirleyendedir.' },
          { icon: 'Timer', title: 'Zamanlama', body: 'Doğru teknik yanlış anda boşa gider. Ağırlık transferi, nefes ve hazırlık hareketi zamanlamanın üç sinyalidir.' },
          { icon: 'Scale', title: 'Denge', body: 'Güç yerden gelir. Destek ayağı pivotu, arka topuk dönüşü ve nötr gövde, tekniğin gücünü belirler.' },
          { icon: 'Brain', title: 'Karar', body: 'Yorgunlukta ilk bozulan karardır. Kondisyon, karar dayanıklılığını da kapsar.' },
        ],
      },
      {
        type: 'table',
        title: 'Üç mesafe katmanı',
        columns: [
          { key: 'katman', label: 'Katman' },
          { key: 'branc', label: 'Uzman branşlar' },
          { key: 'silah', label: 'Ana silahlar' },
          { key: 'risk', label: 'Risk' },
        ],
        rows: [
          { katman: 'Vuruş mesafesi', branc: 'Boks, tekvando, kickboks', silah: 'Jab, cross, tekme', risk: 'Mesafe kaybı, kontra' },
          { katman: 'Klinç mesafesi', branc: 'Muay Thai, güreş', silah: 'Diz, dirsek, boyun kontrolü', risk: 'Denge kaybı, sıkışma' },
          { katman: 'Yer mesafesi', branc: 'MMA, BJJ', silah: 'Pozisyon, submission', risk: 'Pozisyon kaybı, bitirici' },
        ],
        note: 'Üst düzey dövüşçü, tek katmanda değil, katmanlar arası geçişte ustalaşır.',
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'Güvenlik önce',
        body:
          'Buradaki teknikler video izleyerek sparring’de denenmez. İlk aylarda antrenör gözetiminde temel duruş, mesafe ve savunma çalışılmalı; sparringde güç %20–30’da tutulmalı, koruyucu ekipman eksik olmamalıdır. Baş darbesi sonrası baş dönmesi, bulantı veya denge kaybı varsa antrenman derhal bırakılır.',
      },
    ],
  },

  {
    id: 'boks-derin',
    title: 'Boks: Bilimin Yumruklaşması',
    kicker: 'Gard · Ayak · Dört yumruk',
    intro:
      'Boks, en yalın görünen ama en disiplinli dövüş sporudur. İki el, iki ayak ve mesafe kontrolü; geri kalan her şey bu temelin üzerine kurulur.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Boksun temel duruşu, tüm tekniğin temelidir. Güçlü ayak arkada (orthodox sağ, southpaw sol), ayaklar omuz genişliğinde, arkadaki ayak 45° açık. Çene göğse yakın, eldivenler elmacık kemiği hizasında, dirsekler kaburgayı korur. Ağırlık iki ayağa %50/50 dağılır; öne yüklenen gard, dengeyi kaybettirir.',
          'Ayak oyunu üç hareket üzerine kurulur: öne/geri kısa adım, ön ayağı merkez alıp 45° dönme (pivot) ve ritim kırma (pendulum). Adımlar sürüklenmez; her adımda ayak yere hafifçe temas eder. Pivot, rakibin düz hattını bozarak karşı yumruğa açık kapı bırakır.',
          'Dört temel yumruk vardır: jab, cross, hook, uppercut. Jab ön elden, omuzdan itilerek atılır; mesafe ölçer. Cross arka ayaktan kalça dönüşüyle gelir. Hook dirsek 90° iken yatay yay çizer, ağırlık ön ayağa aktarılır. Uppercut diz bükülüp kalçadan yukarı itilir, çeneyi hedefler. Her yumrukta diğer el çeneye döner.',
          'Savunma, hücumun gizli yüzüdür. Slip baş yana kaydırılarak yumruğu geçirme; roll gövde ile yay çizerek alt yumruktan kaçma; parry açık elle yumruğu savurma; catch eldivenle yumruğu karşılama; shoulder roll arka omuzla blok yapıp karşı yumruğa dönmedir. Savunmadan sonra mutlaka karşılık gelir.',
          'Boks antrenmanı, tekniğin yanında kondisyonu da yapılandırır. İp, gölge boks, kum torbası, hız torbası, sparring ve interval koşu; her biri farklı bir enerji sistemini çalıştırır. Ancak en önemli antrenman, tekrarın kalitesidir: yavaş ve doğru tekrar, hızlı ve yanlış tekrardan üstündür.',
        ],
      },
      {
        type: 'steps',
        title: 'Dört yumruğun mekaniği',
        intro: 'Her yumruk, kalçadan başlayan bir zincirdir. Aşağıdaki sıra, mekaniği katman katman kurar.',
        items: [
          {
            title: 'Jab',
            subtitle: 'Mesafe ölçer',
            level: 'Temel',
            steps: [
              'Ön ayaktan hafif itiş al, omzu çene hizasına kaldır.',
              'Ön kolu düz hatta uzat; bilek nötr, yumruk sıkılı.',
              'Hedefte durma; hızla geri çek ve diğer el çeneye dön.',
            ],
            note: 'Jab’in gücü değil, isabeti ve hızı belirleyicidir.',
          },
          {
            title: 'Cross',
            subtitle: 'Güç yumruğu',
            level: 'Temel',
            steps: [
              'Arka topuğu dışa döndür, kalçayı öne aktar.',
              'Arka kolu omuz hizasında uzat; gövde hafif döner.',
              'Çeneyi omuz arkasına sakla; geri dönüşte gardı kapat.',
            ],
          },
          {
            title: 'Hook',
            subtitle: 'Yatay yay',
            level: 'Temel',
            steps: [
              'Ön ayağa ağırlık aktar, dirseği 90° sabitle.',
              'Kalça ve gövdeyle yatay yay çiz; bilek nötr kalsın.',
              'Hedefi geç, hedefte durma; dönüşte gardı koru.',
            ],
          },
          {
            title: 'Uppercut',
            subtitle: 'Çene avcısı',
            level: 'Orta',
            steps: [
              'Dizleri hafif bük, gövdeyi alçalt.',
              'Kalçadan yukarı it; dirsek içe kapalı, yumruk çeneye.',
              'Tepe noktada omzu çeneye yaklaştır; hemen garda dön.',
            ],
          },
        ],
      },
      {
        type: 'table',
        title: 'Boks antrenman haftası · örnek',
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
        title: 'İkonik boksörler',
        columns: 3,
        items: [
          { title: 'Muhammad Ali', subtitle: '1960–1981 · ağır sıklet', body: 'Ali’nin devrimi ayak oyunuydu: ağır sıklette dans eder gibi hareket etti, jab’i mesafe ölçüm aleti olarak kullandı. “Float like a butterfly, sting like a bee” sözü hareket ekonomisi ile isabet arasındaki dengeyi özetler.', tags: ['ayak oyunu', 'jab'] },
          { title: 'Sugar Ray Robinson', subtitle: '1940–1965 · orta sıklet', body: 'Birçok otoriteye göre pound-for-pound en büyük. Her yumruğu bir sonrakinin hazırlığıydı; sol hook’u ve kombinasyon akışı modern boksun şablonunu kurdu.', tags: ['kombinasyon', 'sol hook'] },
          { title: 'Mike Tyson', subtitle: '1985–2005 · ağır sıklet', body: 'Peek-a-boo gardı ve patlayıcı gövde hareketiyle kısa mesafede yıkıcıydı. Baş hareketi sürekli aktifti; hook ve uppercut kombinasyonları gövdeye açılan kapıyı zorlardı.', tags: ['peek-a-boo', 'güç'] },
        ],
      },
      { type: 'gallery', title: 'Ringden kareler', intro: 'Boksun atmosferi ve ekipmanı.', items: [
        { slug: 'boks-ring', caption: 'Boks maçı', note: 'Gard, mesafe ve yumruk değişimi.', wide: true },
        { slug: 'ali', caption: 'Muhammad Ali', note: 'Ayak oyunu ve jab.' },
        { slug: 'tyson', caption: 'Mike Tyson', note: 'Peek-a-boo ve patlayıcı güç.' },
      ] },
    ],
  },

  {
    id: 'kickboks-derin',
    title: 'Kickboks: Üç Ekol, Tek Omurga',
    kicker: 'Full contact · Low kick · K-1',
    intro:
      'Kickboksun kuralları stil belirler. Hangi ekolde çalıştığını bilmeden teknik seçmek, yanlış haritayla yol almak gibidir.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Kickboksun üç ana ekolü vardır: full contact, low kick ve K-1/oriental. Full contact’ta yumruk ve belden yukarı tekme serbesttir; düşük tekme yoktur, mesafe boks mesafesine yakındır. Low kick’te kaval ve uyluk tekmeleri serbesttir; düşük tekme ile mesafe yönetimi öne çıkar. K-1’de yumruk, tekme ve diz serbesttir; klinç süresi kısıtlıdır. Hollanda ekolü, bu kuralların en agresif yorumudur.',
          'Duruş, bokstan daha geniş ve daha yan duruştur; çünkü tekme için kalça hareket alanı gerekir. Ön ayak hafif dışa, arka ayak 45° dışa döner. Eller yüksek, dirsekler tekme bloklarına hazırdır. Ağırlık ön ayakta %60 olacak şekilde tekme atabilir hâlde tutulur.',
          'Tekmeler, kickboksun imzasıdır. Roundhouse kalça dönüşüyle kaval kemiğinden vurulur; destek ayağının topuğu dışa döner. Front kick (teep) dizden öne itilir, mesafe açar. Low kick uyluğun dış yüzüne, kaval ile atılır. Her tekmede hedefin arkasından geçilir, hedefte durulmaz.',
          'Savunmada üç temel vardır: check (kaval kaldırıp karşılama), kaçış (geriye/yan kayma) ve yakalama (tekmeyi koltuk altına alma). Check’te kaval açısı 45°, ayak parmakları aşağı bakar. Yakalanan tekmeye karşı tekme veya yumruk kontrası kurulur.',
          'Kickboks antrenmanı, tekme mekaniği ile üst gövde dayanıklılığını dengeler. Kaval sertleştirme aceleye gelmez; kemik ve deri adaptasyonu aylar alır. Ağrı ve şişlik varsa ara verilir. Bu, Keçe’nin “acele değil, süreç” ilkesinin bedensel karşılığıdır.',
        ],
      },
      {
        type: 'cards',
        title: 'Üç ekol',
        columns: 3,
        items: [
          { title: 'Full contact', subtitle: 'Belden yukarı tekme', body: 'Yumruk ve belden yukarı tekme serbest. Düşük tekme yoktur; mesafe boks mesafesine yakındır. Ayak oyunu ve el hızı belirleyicidir.' },
          { title: 'Low kick', subtitle: 'Bacağa tekme serbest', body: 'Kaval ve uyluk tekmeleri serbest. Düşük tekme ile mesafe yönetimi öne çıkar; tekme yakalama ve kontra önemlidir.' },
          { title: 'K-1 / Oriental', subtitle: 'Diz ve klinç sınırlı', body: 'Yumruk, tekme ve diz serbest; klinçte süre kısıtlıdır. Hollanda ekolü bu kuralların en agresif yorumudur.' },
        ],
      },
      {
        type: 'table',
        title: 'Kickboks kondisyon blokları',
        columns: [
          { key: 'blok', label: 'Blok' },
          { key: 'sure', label: 'Süre' },
          { key: 'icerik', label: 'İçerik' },
        ],
        rows: [
          { blok: 'Isınma', sure: '15 dk', icerik: 'İp, mobilite, gölge boks' },
          { blok: 'Teknik', sure: '25 dk', icerik: 'Tekme mekaniği, pad work' },
          { blok: 'Kondisyon', sure: '20 dk', icerik: 'Tekme tekrarı, ip, gövde dayanıklılığı' },
          { blok: 'Soğuma', sure: '10 dk', icerik: 'Statik esneme, nefes, kaval bakımı' },
        ],
        note: 'Kaval sertleştirme kademeli yapılır; ağrı varsa ara verilir.',
      },
      {
        type: 'cards',
        title: 'İkonik dövüşçüler',
        columns: 3,
        items: [
          { title: 'Ramon Dekkers', subtitle: 'Hollanda · 1985–2006', body: '“Diamond” lakaplı Dekkers, Hollanda agresif ekolünün simgesiydi. Sürekli baskı, düşük tekme ve yumruk kombinasyonuyla rakip ritmini kırardı. Ders: tempo bir silahtır.', tags: ['baskı', 'low kick'] },
          { title: 'Ernesto Hoost', subtitle: 'Hollanda · 4× K-1', body: '“Mr. Perfect” lakaplı Hoost, teknik temizliğin zirvesi kabul edilir. Low kick’i cerrahi isabetle atar, mesafeyi adım adım kısardı. Ders: gösterişsiz tekrar, öldürücü isabet.', tags: ['low kick', 'teknik'] },
          { title: 'Rico Verhoeven', subtitle: 'Hollanda · Glory ağır sıklet', body: 'Modern ağır sıkletin referansı. Uzun boyunu mesafe kontrolünde kullanır, klinçte dengeyi korur, kondisyonu son rauntlara taşır. Ders: fiziksel avantaj, iş disipliniyle silaha dönüşür.', tags: ['mesafe', 'kondisyon'] },
        ],
      },
      { type: 'gallery', title: 'Kickboks', items: [
        { slug: 'kickboks', caption: 'Kickboks', note: 'Yumruk ve tekme kombinasyonları.', wide: true },
      ] },
    ],
  },

  {
    id: 'muaythai-derin',
    title: 'Muay Thai: Sekiz Uzuv Sanatı',
    kicker: 'Tekme · Dirsek · Klinç',
    intro:
      'Muay Thai “sanatların sanatı” olarak anılır; yumruk, tekme, diz ve dirsek olmak üzere sekiz temas noktasını kullanır. Üst düzey Tay stili, sertlikten çok ritim ve ekonomiden oluşur.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Muay Thai’de duruş, bokstan daha dik ve rahattır. Ayaklar omuz genişliğinde, ön ayak hafif dışa, arka ayak 45°. Ağırlık arkada %60; çünkü tekme ve diz için arka bacak yüklenir. Eller yüksek, dirsekler göğsü korur. Tay stili dik ve rahat, Batı stili daha kapalıdır.',
          'Tekme, Muay Thai’nin ana silahıdır. Roundhouse kalça dönüşüyle kaval veya ayak üstüyle atılır; hedef bacak, gövde veya baştır. Teep (front kick) mesafe açar ve rakibi iter. Low kick uyluk dışına, body kick kaburgaya, high kick boyna gider. Tekme hızı, kalça hızıdır.',
          'Dirsek ve diz, kısa mesafenin silahlarıdır. Dirsek kısa yay çizer, kaş ve çene hattını hedefler. Diz, kalçadan yukarı itilir; klinçte ritmik ve dönüşlü atılır. Bu silahlar kesici olduğu için sparringde kontrollü çalışılır; dirsek genellikle sparringde yasaktır.',
          'Klinç, Muay Thai’nin imzasıdır: boyun güreşi. Bir el içten boyna, diğer el dıştan; dirsekler içe, alın rakibin alnına yakın. Dizler kalçadan yukarı itilir, rakibin dengesi bozulur. Klinç gücü, kavrama ve kalça kontrolüdür; kol gücü değildir.',
          'Savunma, branşın bütünüdür: tekmede check, kaçış, yakalama; yumrukta slip, parry, blok; klinçte pozisyon ve denge savaşı. Check’te kaval 45° kalkar, ayak parmakları aşağı bakar. Yakalanan tekmeye karşı tekme veya diz kontrası gelir.',
        ],
      },
      {
        type: 'steps',
        title: 'Sekiz uzuv: teknik omurga',
        intro: 'Her uzvun bir mesafesi ve bir mekaniği vardır. Aşağıdaki sıra, sekiz silahı katman katman kurar.',
        items: [
          {
            title: 'Yumruk',
            subtitle: 'Uzun mesafe',
            level: 'Temel',
            steps: ['Jab ile mesafe ölç.', 'Cross ile güç aktar.', 'Hook ve uppercut ile kısa yay kur.'],
            note: 'Yumruk, tekme ve diz için hazırlık ya da bitirici olarak kullanılır.',
          },
          {
            title: 'Tekme',
            subtitle: 'Orta–uzun mesafe',
            level: 'Temel',
            steps: ['Roundhouse’da destek topuğunu 90° döndür.', 'Teep’i dizden öne it, kalçadan değil.', 'Low kick’te kaval sert yüzü temas etsin.'],
          },
          {
            title: 'Diz',
            subtitle: 'Klinç mesafesi',
            level: 'Orta',
            steps: ['Rakibi boyun kontrolüyle çek.', 'Kalçadan yukarı it, diz içe kapansın.', 'Ritmik ve dönüşlü at; tekrar yerine ritim kur.'],
          },
          {
            title: 'Dirsek',
            subtitle: 'Kısa mesafe',
            level: 'İleri',
            steps: ['Mesafeyi kısalt, omuzdan yönlen.', 'Kısa yay çiz, kaş/çene hattını hedefle.', 'Diğer el gardı kapatsın.'],
            note: 'Kesici silah; sparringde kontrollü veya yasak.',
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
        note: 'Kaval sertleştirme aceleye gelmez; ağrı ve şişlik varsa ara verilir.',
      },
      {
        type: 'cards',
        title: 'İkonik dövüşçüler',
        columns: 3,
        items: [
          { title: 'Buakaw Banchamek', subtitle: 'Tayland · 2× K-1 Max', body: 'Muay Thai’yi dünyaya tanıtan isimlerden. Ağırlıklı olarak sert low kick ve body kick kullanır; basit ama tekrarlı kombinasyonlarla baskı kurar. Ders: temel teknikte ustalık, egzotik harekete galip gelir.', tags: ['low kick', 'baskı'] },
          { title: 'Saenchai', subtitle: 'Tayland · çok sıklet', body: 'Yaratıcılığın simgesi. Ayak değiştirme, sıçrayışlı tekmeler ve alışılmadık açılarla rakibi şaşırtır. Ders: ritim ve denge, hız kadar önemlidir; ama bu hareketler ancak yıllar süren temelden sonra gelir.', tags: ['yaratıcılık', 'ayak oyunu'] },
          { title: 'Dieselnoi', subtitle: 'Tayland · “diz kralı”', body: 'Uzun boyu ve ölümcül dizleriyle ünlü. Klinçte rakibi yukarı çekip diz yağmuru başlatırdı. Ders: bir silahı mükemmelleştirmek, on silahı yarım bilmekten iyidir.', tags: ['klinç', 'diz'] },
        ],
      },
      { type: 'gallery', title: 'Sekiz uzuv', items: [
        { slug: 'muay-thai', caption: 'Muay Thai', note: 'Klinç ve kaval tekmeleri.', wide: true },
        { slug: 'buakaw', caption: 'Buakaw', note: 'Low kick ve baskı.' },
        { slug: 'saenchai', caption: 'Saenchai', note: 'Yaratıcı ayak oyunu.' },
      ] },
    ],
  },

  {
    id: 'tekvando-derin',
    title: 'Tekvando: Hızın ve Denge Sanatı',
    kicker: 'WT · ITF · Tekme',
    intro:
      'Tekvando, tekme ağırlıklı bir dövüş sanatıdır. Hız, esneklik ve ayak oyunu; ama hepsinden önce denge.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Tekvandoda iki büyük organizasyon vardır: WT (olimpik stil) ve ITF (klasik stil). WT’de elektronik göğüs koruyucu, puan sistemi ve hızlı ayak oyunu öne çıkar; yumruk yalnızca gövdeye ve sınırlıdır. ITF’te yumruk ve tekme daha dengeli, kalıp (tul) ve kırma testleri vardır.',
          'WT duruşu hafif yan ve ön ayak hâkimiyeti üzerinedir; çünkü puanlar çoğunlukla ön ayak tekmeleriyle alınır. Dizler gevşek, ağırlık ön ayakta, eller göğüs hizasında dengede tutulur. ITF’te daha derin ve kapalı duruş kullanılır.',
          'Tekvando tekmeleri geniş bir ailedir: ap chagi (öne), dollyo chagi (dairesel), yeop chagi (yana), dwi chagi (geriye), naeryeo chagi (balta), hook kick ve tornado. Her tekmede destek ayağı pivot yapar, kalça hedefe yönelir. Elektronik sistemde temas yüzeyi ve basınç önemlidir.',
          'Savunma, mesafe ve blok üzerinedir: geri kayma, yan adım, diz kaldırma ve kol bloğu. WT’de rakibin tekmesini boşa çıkarmak puan kadar değerlidir. Kontra tekme, savunmanın bitişi değil başlangıcıdır.',
          'Kondisyon, patlayıcı bacak gücü, esneklik ve tekrarlı tekme dayanıklılığıdır. Plyometrik sıçrama, kalça mobilitesi ve core stabilizasyonu öne çıkar. Aşırı esneme zorlaması sakatlık riskini artırır; kademeli ilerleme esastır.',
        ],
      },
      {
        type: 'cards',
        title: 'İki organizasyon',
        columns: 2,
        items: [
          { title: 'WT (Dünya Tekvando)', subtitle: 'Olimpik stil', body: 'Elektronik göğüs koruyucu, puan sistemi ve hızlı ayak oyunu öne çıkar. Tekme ağırlıklıdır; yumruk yalnızca gövdeye ve sınırlıdır. Olimpiyat kuralları mesafe ve zamanlama üzerine kuruludur.' },
          { title: 'ITF', subtitle: 'Klasik stil', body: 'Yumruk ve tekme daha dengeli, kalıp (tul) ve kırma testleri vardır. Duruşlar daha derin, teknikler daha geniş açıklıdır. Rekabet kadar disiplin ve form odaklıdır.' },
        ],
      },
      {
        type: 'table',
        title: 'Tekvando tekmeleri',
        columns: [
          { key: 'tekme', label: 'Tekme' },
          { key: 'hedef', label: 'Hedef' },
          { key: 'mekanik', label: 'Mekanik' },
        ],
        rows: [
          { tekme: 'Ap chagi', hedef: 'Öne, gövde', mekanik: 'Dizden öne itiş' },
          { tekme: 'Dollyo chagi', hedef: 'Dairesel, gövde/baş', mekanik: 'Kalça tam döner, destek pivot' },
          { tekme: 'Yeop chagi', hedef: 'Yana', mekanik: 'Topuk temas eder' },
          { tekme: 'Dwi chagi', hedef: 'Geriye', mekanik: 'Sırt dönerek atılır' },
          { tekme: 'Naeryeo chagi', hedef: 'Yukarıdan aşağı', mekanik: 'Bacak yukarıdan iner' },
        ],
      },
      {
        type: 'cards',
        title: 'İkonik dövüşçüler',
        columns: 3,
        items: [
          { title: 'Servet Tazegül', subtitle: 'Türkiye · Londra 2012 altın', body: 'Türk tekvandosunun olimpik zirvesi. Uzun boyunu mesafe kontrolünde kullandı, kontra tekme zamanlaması ve ring zekâsıyla öne çıktı. Ders: mesafe ve zamanlama, ham gücü yener.', tags: ['olimpiyat', 'kontra'] },
          { title: 'Steven López', subtitle: 'ABD · 2× olimpiyat altını', body: 'Tekvando tarihinin en istikrarlı isimlerinden. Denge, mesafe ve tekme çeşitliliğini birleştirdi; kısa mesafe oyununu geliştirdi. Ders: çok yönlülük.', tags: ['denge', 'çeşitlilik'] },
          { title: 'Jade Jones', subtitle: 'Britanya · 2× olimpiyat altını', body: 'Ön ayak hızı ve agresif mesafe kapatmasıyla tanınır. Rakibin ritmini bozar, ani ön ayak tekmeleriyle puan toplar. Ders: hız kadar cesur mesafe yönetimi.', tags: ['ön ayak', 'hız'] },
        ],
      },
      { type: 'gallery', title: 'Tekvando', items: [
        { slug: 'tekvando', caption: 'Tekvando', note: 'Yüksek tekmeler ve hızlı ayak oyunu.', wide: true },
      ] },
    ],
  },

  {
    id: 'mma-derin',
    title: 'MMA: Üç Oyunun Birleşimi',
    kicker: 'Vuruş · Güreş · Yer',
    intro:
      'Karma dövüş sanatları, vuruş, güreş ve yer oyununu aynı kural setinde birleştirir. Üst düzey MMA’de soru “hangi sanat daha iyi?” değil, “hangi mesafede kim avantajlı?” sorusudur.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'MMA duruşu, boks duruşundan daha geniş, güreş duruşundan daha diktir. Ağırlık dengeli dağıtılır; çünkü tekme ve güreş tehdidi aynı anda vardır. Eller alçak olabilir; ancak bu sadece mesafe ve refleks güvencesi varsa geçerlidir.',
          'Vuruş entegrasyonu, boks ve Muay Thai temellidir: jab, cross, hook, low kick, body kick ve diz. Ancak MMA’de tekme sonrası düşme riski nedeniyle tekme yüksekliği ve dönüşü farklıdır. Her vuruş, güreş tehdidine karşı dengeli bitmelidir.',
          'Güreş, MMA’nin görünmez temelidir. Double leg, single leg, body lock, sprawl ve whizzer temel araçlardır. Double leg’de seviye değiştirilir, bacaklar kavranır, kalça öne sürülerek rakip yere alınır. Sprawl’da kalça geriye itilir, bacaklar geriye açılır, göğüs rakibin sırtına basar.',
          'Yer oyununda pozisyon hiyerarşisi vardır: guard → yarım guard → yan kontrol → mount → sırt. Sırt kontrolü ve rear naked choke en yüksek getirili bitiricilerdir. Armbar, triangle ve guillotine temel submission’lardır. Yerde amaç sadece bitirmek değil, pozisyonu korumaktır.',
          'MMA kondisyonu kuvvet, güç, dayanıklılık ve toparlanmanın karışımıdır. Kuvvet antrenmanı (squat, deadlift, çekiş), enerji sistemi çalışması (interval, kettlebell) ve sparring hacmi dengelenir. Aşırı sparring, sakatlık ve kronik yorgunluk getirir.',
        ],
      },
      {
        type: 'steps',
        title: 'Geçişler: MMA’nin gerçek becerisi',
        intro: 'Parçaları bilmek yetmez; parçaları birbirine bağlamak gerekir. Aşağıdaki sıra, geçiş mantığını kurar.',
        items: [
          {
            title: 'Tekme → klinç',
            subtitle: 'Vuruştan kısa mesafeye',
            level: 'Orta',
            steps: ['Tekmeyi atarken dengeyi koru.', 'Tekme sonrası ayak yere hızla dön.', 'Klinçe gir, boyun kontrolü al.'],
          },
          {
            title: 'Yumruk → double leg',
            subtitle: 'Vuruştan güreşe',
            level: 'Orta',
            steps: ['Jab ile rakibi meşgul et.', 'Seviye değiştir, bacaklara gir.', 'Kalça öne sür, rakip yere al.'],
          },
          {
            title: 'Sprawl → ayağa kalkma',
            subtitle: 'Savunmadan çıkış',
            level: 'İleri',
            steps: ['Sprawl’da ağırlık rakibe.', 'Whizzer ile kol kontrolü.', 'Kafes kenarında duvar yürüme.'],
          },
          {
            title: 'Yer → submission',
            subtitle: 'Pozisyondan bitirici',
            level: 'İleri',
            steps: ['Önce pozisyonu sağlamlaştır.', 'Kalça kaçışını kapat.', 'Submission’a geçişte kontrolü kaybetme.'],
          },
        ],
      },
      {
        type: 'table',
        title: 'Pozisyon hiyerarşisi',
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
        title: 'İkonik dövüşçüler',
        columns: 3,
        items: [
          { title: 'Fedör Emelianenko', subtitle: 'Rusya · PRIDE', body: 'Sambo temelli, sakin ve ekonomik dövüş. Ağır sıklette hız, denge ve submission geçişlerini birleştirdi. Ders: panik yok, pozisyon var.', tags: ['sambo', 'denge'] },
          { title: 'Georges St-Pierre', subtitle: 'Kanada · welterweight', body: 'Oyun planı disiplininin simgesi. Rakibin en güçlü yönünü nötralize eder, güreş ile maçı kontrol eder, kondisyonu son rauntlara taşırdı. Ders: analiz ve adaptasyon.', tags: ['oyun planı', 'güreş'] },
          { title: 'Khabib Nurmagomedov', subtitle: 'Rusya · hafif sıklet', body: 'Baskı güreşinin zirvesi. Kafes kenarında rakibi yorar, yer pozisyonunu sürekli korur, ground-and-pound ile irade kırar. Ders: tek bir alanda mutlak hâkimiyet maçı kazandırır.', tags: ['baskı', 'güreş'] },
        ],
      },
      { type: 'gallery', title: 'Kafes ve yer', items: [
        { slug: 'mma-kafes', caption: 'MMA kafesi', note: 'Vuruş, güreş ve yer oyununun birleştiği alan.', wide: true },
        { slug: 'gsp', caption: 'GSP', note: 'Oyun planı ve adaptasyon.' },
        { slug: 'khabib', caption: 'Khabib', note: 'Baskı güreşi.' },
      ] },
    ],
  },
]
