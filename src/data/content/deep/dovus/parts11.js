export const swordsParts11 = [
  {
    id: 'boks-jab',
    title: 'Boks: Jab Çeşitleri ve Mesafe Yönetimi',
    kicker: 'Ölçü · Baskı · Zamanlama',
    intro:
      'Jab, boksun en basit ama en belirleyici yumruğudur. Mesafeyi o ölçer, ritmi o kurar, maçı o açar.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Jab, ön elden atılan düz yumruktur. Omuzdan değil, sırttan ve bacaktan güç alır; ancak güç değil, hız ve zamanlama önceliklidir. İyi bir jab, rakibin görüşünü kapatır, mesafeyi ölçer ve saldırı için zemin hazırlar. Jab atmayan boksör, kapısı açık bir ev gibidir.',
          'Ölçü jabı (measuring jab), rakibe değil, mesafeye atılır. Amaç vurmak değil, rakibin ne kadar uzakta olduğunu hissetmektir. Bu jab, hafif ve hızlıdır; geri çekilmesi de hızlı olmalıdır. Ölçü jabı, kombinasyonun ilk harfidir.',
          'Baskı jabı (power jab), kalçadan ve bacaktan güç alarak atılır. Rakibi geri iter, gardını açar ve psikolojik baskı kurar. Ancak yavaştır ve karşı yumruğa açık kapı bırakabilir. Doğru zamanda, doğru mesafede kullanılmalıdır.',
          'Çift jab (double jab), ritmi bozmak için kullanılır. İki jab üst üste, farklı yüksekliklerde atılır: biri başa, biri gövdeye. Rakibin zamanlamasını şaşırtır ve arkadan gelen sağ yumruğa yol açar. Çift jabdan sonra cross, klasik bir kombinasyondur.',
          'Jab çeşitleri, mesafe yönetiminin araçlarıdır. Uzun mesafede ölçü jabı, orta mesafede baskı jabı, yakın mesafede kısa jab (short jab) kullanılır. Jab, aynı zamanda savunmadır: rakibin saldırısını böler, ritmini keser. Jab, boksun dilbilgisidir; onu bilmeyen, cümle kuramaz.',
        ],
      },
      {
        type: 'table',
        title: 'Jab çeşitleri',
        columns: [
          { key: 'tur', label: 'Tür' },
          { key: 'amac', label: 'Amaç' },
          { key: 'risk', label: 'Risk' },
        ],
        rows: [
          { tur: 'Ölçü', amac: 'Mesafe ölçmek', risk: 'Düşük' },
          { tur: 'Baskı', amac: 'İtmek, açmak', risk: 'Karşı yumruk' },
          { tur: 'Çift', amac: 'Ritim bozmak', risk: 'Açık gard' },
          { tur: 'Kısa', amac: 'Yakın mesafe', risk: 'Klinç' },
        ],
        note: 'Jab güçle değil, zamanlama ve mesafeyle atılır.',
      },
      {
        type: 'callout',
        tone: 'info',
        title: 'Jab ve ritim',
        body:
          'Jab, sadece bir yumruk değil, bir ritim aracıdır. Düzenli jab, rakibi savunmaya alıştırır; ani bir jab, gardı açar. Jab atmayı bırakmak, rakibin rahatlamasına ve saldırıya geçmesine izin verir. Maç boyunca jab, nabız gibi atmalıdır.',
      },
    ],
  },

  {
    id: 'boks-infight',
    title: 'Boks: İnfight ve Klinç Yönetimi',
    kicker: 'Mesafe · Denge · Pozisyon',
    intro:
      'Yakın mesafe, en tehlikeli ve en verimli alandır. İnfight, güç değil, pozisyon ve denge savaşıdır.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'İnfight, rakibin göğsüne yakın mesafede dövüşmektir. Bu mesafede uzun yumruklar işe yaramaz; kısa hook, uppercut ve gövde yumrukları devreye girer. Dizler hafif bükülü, gövde alçak, çene göğse gömülü olmalıdır. Denge, her şeyden önce gelir.',
          'Klinç (clinch), rakibi tutarak kontrol etmektir. Amaç, rakibin yumruk atmasını engellemek ve kendi pozisyonunu korumaktır. Klinçte dirsekler içeride, baş rakibin omzuna yakın; boşluk bırakmamak gerekir. Klinç, pasif değil, aktif bir kontrol aracıdır.',
          'Klinçten çıkış, üç yolla olur: itme (push off), dönme (pivot) ve ayrılma (break). İtme, rakibi geri iter ve mesafe açar; dönme, açı yaratır; ayrılma, hakemin müdahalesiyle olur. Her çıkış, bir sonraki saldırı için fırsat yaratmalıdır.',
          'Gövde yumrukları, infightın ana silahıdır. Karaciğer ve kaburga, en verimli hedeflerdir. Gövdeye atılan yumruk, rakibin nefesini keser ve gardını düşürür. Ancak gövde yumruğu, baş açık bırakır; bu yüzden kombinasyon hâlinde atılmalıdır.',
          'İnfightta savunma: baş hareketi, omuz rulosu ve gövde eğme. Rakibin yumrukları, baş hareketiyle kaydırılır; omuz, çeneyi korur. Gövde eğme, hook ve uppercut\'tan kaçınmak için kullanılır. İnfight, cesaret kadar teknik ister; panik, açık gard ve yenilgi getirir.',
        ],
      },
      {
        type: 'cards',
        title: 'Dört kural',
        columns: 2,
        items: [
          { icon: 'Users', title: 'Temas', body: 'Göğüs yakın, dirsek içeride. Boşluk bırakma.' },
          { icon: 'Target', title: 'Gövde', body: 'Karaciğer, kaburga. Nefes kes.' },
          { icon: 'RotateCcw', title: 'Çıkış', body: 'İt, dön veya ayrıl. Fırsat yarat.' },
          { icon: 'Shield', title: 'Savunma', body: 'Baş hareketi, omuz, gövde eğme.' },
        ],
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'Klinçte enerji',
        body:
          'Klinçte sürekli itmek ve çekmek, enerjiyi hızla tüketir. Doğru yaklaşım, minimal güçle maksimum kontrol: ağırlığı rakibe yaslamak, nefes ritmini korumak. Klinç, bir güç yarışı değil, bir denge oyunudur. Yorgun klinç, son rauntlarda maçı kaybettirir.',
      },
    ],
  },

  {
    id: 'kickboks-lowkick',
    title: 'Kickboks: Low Kick Mekaniği',
    kicker: 'Kalça · Dönüş · Hedef',
    intro:
      'Low kick, kickboksun imzasıdır. Doğru mekanik, bir tekme ile maçı bitirebilir; yanlış mekanik, bacağı sakatlar.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Low kick, uyluğun dış veya iç kısmına atılan tekmedir. Güç, kalçadan ve gövde dönüşünden gelir; bacak, bir kamçı gibi savrulur. Destek ayağı, parmak ucunda döner; bu, kalçanın açılmasını sağlar. Tekme, dizden değil, kalçadan başlar.',
          'Hedef seçimi: dış uyluk (peroneal sinir bölgesi), iç uyluk (adduktor kaslar) ve baldır. Dış uyluk, en yaygın hedeftir; sinir hasarı ve bacak zayıflığı yaratır. İç uyluk, dengeyi bozar. Baldır, nadir ama etkili bir hedeftir.',
          'Tekme yüksekliği, mesafeye göre ayarlanır. Uzun mesafede yüksek low kick, orta mesafede diz altı, yakın mesafede kısa low kick. Tekme, rakibin ağırlık merkezine değil, destek bacağına yönelmelidir. Destek bacağı zayıflayan rakip, hareket kabiliyetini kaybeder.',
          'Savunma: bacak kaldırma (check), geri çekilme ve karşı tekme. Check, diz kaldırıp tekme yolunu kapatmaktır; ancak yanlış check, diz ve baldır sakatlığına yol açar. Geri çekilme, mesafe açar; karşı tekme, rakibi cezalandırır. Her savunma, bir karşı saldırı fırsatı yaratmalıdır.',
          'Low kick, birikimli bir silahtır. Tek tekme maç bitirmez; ancak tekrarlanan tekmeler, bacağı zayıflatır ve hareketi kısıtlar. Bu yüzden sabır ve tekrar gerekir. Buakaw tarzı, aynı bacağa üst üste tekmelerle bu birikimi kullanır. Low kick, bir maraton, sprint değildir.',
        ],
      },
      {
        type: 'table',
        title: 'Low kick hedefleri',
        columns: [
          { key: 'hedef', label: 'Hedef' },
          { key: 'etki', label: 'Etki' },
          { key: 'risk', label: 'Risk' },
        ],
        rows: [
          { hedef: 'Dış uyluk', etki: 'Sinir, zayıflık', risk: 'Check' },
          { hedef: 'İç uyluk', etki: 'Denge bozma', risk: 'Karşı tekme' },
          { hedef: 'Baldır', etki: 'Hareket kısıtı', risk: 'Diz sakatlığı' },
        ],
        note: 'Güç kalçadan gelir; destek ayağı döner.',
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'Check riski',
        body:
          'Yanlış check, tekme ile dizin çarpışmasına ve sakatlığa yol açar. Check yaparken diz, tekme yönüne göre açılmalı; baldır, tekme yolunu kapatmalıdır. Acemi bir check, sakatlık davetiyesidir. Check, antrenmanda tekrar tekrar çalışılmalıdır.',
      },
    ],
  },

  {
    id: 'muaythai-klinch',
    title: 'Muay Thai: Klinç Teknikleri',
    kicker: 'Boyun · Denge · Diz',
    intro:
      'Muay Thai kliniği, bir güreş değil, bir kontrol sanatıdır. Boyun ve denge, her şeydir.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Muay Thai kliniği, rakibin boynunu ve üst gövdesini kontrol etmektir. Amaç, rakibin dengesini bozmak ve diz için boşluk yaratmaktır. Eller, rakibin ense ve omuzlarında; dirsekler içeride. Boyun kontrolü, rakibin başını aşağı çeker ve dengesini bozar.',
          'Klinç pozisyonları: iç klinç (double collar tie), dış klinç (single collar tie) ve gövde kliniği (body lock). İç klinç, iki elle boyun kontrolü; dış klinç, tek elle; gövde kliniği, belden kavrama. Her pozisyon, farklı diz ve dönüş fırsatı sunar.',
          'Diz (knee), kliniğin ana silahıdır. Diz, kalçadan ve gövde dönüşünden güç alır; rakibin gövdesine veya bacağına yönelir. Diz atarken, rakibin boynu aşağı çekilir; bu, dizin mesafesini kısaltır. Diz, tek başına değil, dönüş ve çekmeyle birlikte etkilidir.',
          'Denge ve dönüş: klinçte sürekli ayak değiştirmek ve dönmek, rakibin dengesini bozar. Ağırlık, destek ayağında; dönüş, kalçadan yapılır. Rakibin ağırlığını bir bacağa yüklemek, dengesini kırar. Klinç, bir satranç oyunudur; pozisyon, güçten önce gelir.',
          'Klinçten çıkış ve savunma: dirsek kaldırma, boyun kontrolünü kırma ve dönme. Rakibin kliniğini kırmak için dirsekler yukarı kaldırılır; bu, boyun kontrolünü zayıflatır. Dönme, rakibin sırtını açığa çıkarır. Klinç savunması, pasif değil, aktif bir mücadeledir.',
        ],
      },
      {
        type: 'table',
        title: 'Klinç pozisyonları',
        columns: [
          { key: 'pozisyon', label: 'Pozisyon' },
          { key: 'kontrol', label: 'Kontrol' },
          { key: 'silah', label: 'Silah' },
        ],
        rows: [
          { pozisyon: 'İç klinç', kontrol: 'İki el boyun', silah: 'Diz, dönüş' },
          { pozisyon: 'Dış klinç', kontrol: 'Tek el boyun', silah: 'Diz, dirsek' },
          { pozisyon: 'Gövde', kontrol: 'Bel kavrama', silah: 'Diz, sarsma' },
        ],
        note: 'Klinç, güç değil, pozisyon ve denge oyunudur.',
      },
    ],
  },

  {
    id: 'taekwondo-puan',
    title: 'Tekvando: Elektronik Skor ve Puan Stratejisi',
    kicker: 'Sensör · Puan · Taktik',
    intro:
      'Modern tekvando, elektronik yelek ve sensörlerle puanlanır. Bu, tekniği olduğu kadar stratejiyi de değiştirdi.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Elektronik yelek (hogu), geçerli tekme temasını algılar ve puanı otomatik verir. Bu sistem, hakem hatasını azaltır ama tekme kalitesini ve basıncı önemli kılar. Hafif dokunuş puan getirmez; belirli bir kuvvet eşiği gerekir. Bu yüzden tekme, sadece isabet değil, basınç da taşımalıdır.',
          'Puanlama: gövdeye tekme 2, dönerek gövdeye 4, kafaya 3, dönerek kafaya 5 puan (kurallar dönemsel değişebilir). Dönerek yapılan tekmeler, yüksek puan avantajı sağlar. Ancak dönerek tekme, denge ve zamanlama riski taşır. Risk-getiri dengesi, taktiğin temelidir.',
          'Ön ayak (front leg) hâkimiyeti, modern tekvandonun anahtarıdır. Ön ayakla hızlı ve mesafeli tekmeler, rakibi uzakta tutar ve puan toplar. Arka ayak, güçlü ve bitirici tekmeler için kullanılır. Ön ayak, aynı zamanda savunma aracıdır: rakibin girişini keser.',
          'Mesafe ve ritim: tekvando, hızlı mesafe değişimleriyle oynanır. Rakibi yanıltmak için ayak oyunu, feint ve tempo değişimi kullanılır. Sabır, gereksiz tekmeden daha değerlidir. Puan farkı ve süre, taktiği belirler: öndeyken savunma, gerideyken baskı.',
          'Savunma: blok, geri çekilme ve karşı tekme. Blok, tekme yolunu kapatır; ancak yanlış blok, puan kaybına yol açar. Geri çekilme, mesafe açar; karşı tekme, rakibi cezalandırır. Tekvando, sadece tekme değil, mesafe ve zamanlama oyunudur. Servet Tazegül\'ün sakinliği, bu oyunun zirvesidir.',
        ],
      },
      {
        type: 'cards',
        title: 'Dört taktik',
        columns: 2,
        items: [
          { icon: 'Target', title: 'Basınç', body: 'Elektronik yelek, kuvvet eşiği ister.' },
          { icon: 'RotateCcw', title: 'Dönerek', body: 'Yüksek puan, yüksek risk.' },
          { icon: 'Footprints', title: 'Ön ayak', body: 'Mesafe ve hız. Savunma aracı.' },
          { icon: 'Timer', title: 'Süre', body: 'Puan farkına göre taktik.' },
        ],
      },
    ],
  },

  {
    id: 'mma-kafes',
    title: 'MMA: Kafes Duvarı Güreşi',
    kicker: 'Duvar · Kontrol · Çıkış',
    intro:
      'Kafes, bir engel değil, bir silahtır. Duvarı kullanan, rakibin enerjisini ve iradesini tüketir.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Kafes duvarı (cage wrestling), rakibi kafese yaslayıp kontrol etmektir. Amaç, yere indirme (takedown) veya yorgunluk yaratmaktır. Duvar, rakibin kaçış alanını daraltır ve ağırlık aktarımını kolaylaştırır. Kafes, bir üçüncü kişi gibi, dengeyi etkiler.',
          'Duvar pozisyonları: rakibin sırtı duvarda, göğüs göğse; veya rakibin yüzü duvarda, arkadan kontrol. İlk pozisyon, diz ve dirsek için; ikinci pozisyon, sırt alma (back take) için uygundur. Pozisyon seçimi, rakibin duruşuna ve enerjisine bağlıdır.',
          'Kontrol teknikleri: underhook, overhook, whizzer ve body lock. Underhook, rakibin kolunun altından geçerek kontrol; overhook, üstten; whizzer, kolun üzerinden baskı. Body lock, belden kavrama. Her teknik, farklı bir kaldıraç ve denge avantajı sağlar.',
          'Takedown: duvarda, tek bacak (single leg) veya çift bacak (double leg) yere indirme. Duvar, rakibin kaçışını engeller; ancak denge değişimi zordur. Takedown sonrası, üst pozisyon (mount, side control) veya sırt alma fırsatı doğar. Yere indirme, maçın dönüm noktası olabilir.',
          'Çıkış (wall walk): sırtı duvarda olan, duvarı kullanarak ayağa kalkar. Ayakları duvara basıp yükselmek, rakibin ağırlığını kaydırır. Çıkış, enerji ve teknik ister; panik, daha kötü pozisyona yol açar. Kafes, hem hapishane hem merdiven olabilir; kullanan bilir.',
        ],
      },
      {
        type: 'table',
        title: 'Duvar teknikleri',
        columns: [
          { key: 'teknik', label: 'Teknik' },
          { key: 'amac', label: 'Amaç' },
          { key: 'risk', label: 'Risk' },
        ],
        rows: [
          { teknik: 'Underhook', amac: 'Kol kontrolü', risk: 'Whizzer' },
          { teknik: 'Body lock', amac: 'Bel kontrolü', risk: 'Denge kaybı' },
          { teknik: 'Single leg', amac: 'Yere indirme', risk: 'Guillotine' },
          { teknik: 'Wall walk', amac: 'Ayağa kalkma', risk: 'Sırt açma' },
        ],
        note: 'Kafes, kaçış alanını daraltır; kontrolü kolaylaştırır.',
      },
    ],
  },

  {
    id: 'mma-submission',
    title: 'MMA: Submission Zincirleri',
    kicker: 'Sırt · Boyun · Kol',
    intro:
      'Submission, tek bir hareket değil, bir zincirdir. Bir hareket savuşturulunca, diğeri açılır.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Submission zinciri, bir hareketin savunmasının, başka bir hareketin fırsatını yaratmasıdır. Örneğin armbar savunması, triangle fırsatı doğurur; triangle savunması, omoplata açar. Zincir, rakibin her savunmasına bir cevap içerir. Bu, bir satranç dizisidir.',
          'Sırt alma (back take), en güvenli ve en verimli pozisyondur. Rakibin sırtına geçmek, boyun ve kolları kontrol etmeyi sağlar. Rear naked choke (RNC), sırt pozisyonunun ana silahıdır. Sırt kontrolü, bacaklar (hooks) ve üst gövde ile kurulur.',
          'Boyun submission\'ları: RNC, guillotine, arm triangle ve darce. Her biri farklı pozisyondan gelir. RNC, sırt; guillotine, önden; arm triangle, yan; darce, yan/arkadan. Boyun submission\'ları, hızlı ve gizli olduğu için tehlikelidir; savunma, çene ve el kontrolüyle yapılır.',
          'Kol submission\'ları: armbar, kimura, americana ve omoplata. Armbar, dirsek eklemini; kimura, omuz rotasyonunu; omoplata, omuz ve dirseği hedefler. Kol submission\'ları, pozisyon ve kaldıraç gerektirir. Yanlış açı, submission yerine sakatlık üretir.',
          'Zincir kurma: her submission, bir sonrakinin başlangıcıdır. Rakibin savunmasını okumak, doğru zinciri seçmeyi sağlar. Antrenmanda zincirleri tekrar etmek, refleks hâline getirir. Submission, güç değil, akış ve zamanlama işidir. En iyi submission, rakibin fark etmediği olandır.',
        ],
      },
      {
        type: 'cards',
        title: 'Submission aileleri',
        columns: 2,
        items: [
          { icon: 'Lock', title: 'Boyun', body: 'RNC, guillotine, triangle. Hızlı, gizli.' },
          { icon: 'RotateCcw', title: 'Kol', body: 'Armbar, kimura, omoplata. Kaldıraç.' },
          { icon: 'Layers', title: 'Bacak', body: 'Heel hook, kneebar. Riskli, kural bağımlı.' },
          { icon: 'Repeat', title: 'Zincir', body: 'Savunma = yeni fırsat. Akış.' },
        ],
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'Submission güvenliği',
        body:
          'Submission antrenmanında tap, geciktirilmez. Eklem ve boyun, geri dönüşü olmayan hasar alabilir. Antrenman partnerine saygı, teknik kadar önemlidir. "Biraz daha zorlayayım" demek, sakatlık ve güven kaybı üretir. Submission, kontrolün göstergesidir; kontrolsüzlük değil.',
      },
    ],
  },

  {
    id: 'antrenman-drill',
    title: 'Antrenman: Pad Work ve Drill Tasarımı',
    kicker: 'Tekrar · Kalite · Simülasyon',
    intro:
      'Drill, tekniği refleks hâline getirir. Ancak yanlış drill, yanlış refleks üretir.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Pad work (pençe çalışması), teknik ve kondisyonu birleştirir. Pençe tutan antrenör, hedef sunar ve tempo belirler. Doğru pad work, mesafe, zamanlama ve kombinasyonu geliştirir. Ancak sabit hedef, gerçek dövüşü tam yansıtmaz; hareketli hedef ve rastgele kombinasyon gerekir.',
          'Drill tasarımı: basitten karmaşığa, yavaştan hıza. Tek hareket, sonra kombinasyon, sonra savunma-karşılık. Her drill, belirli bir beceriyi hedefler. Rastgele drill, rastgele gelişim üretir. Amaç net olmalı: mesafe mi, savunma mı, kondisyon mu?',
          'Sparring, öğrenmenin gerçek testidir. Ancak sparring, sert dövüş değil, kontrollü uygulamadır. Teknik sparring (light), güç sparring (hard) ve senaryo sparring (belirli durum) farklı amaçlar taşır. Her hafta sert sparring, sakatlık ve tükenmişlik üretir.',
          'Kondisyon ve teknik dengesi: yorgunluk, formu bozar. Kondisyon çalışması, teknik çalışmasından ayrı yapılmalı; yorgunken teknik öğrenilmez. Ancak maç, yorgunlukta kazanılır. Bu yüzden yorgunluk altında teknik çalışması (fatigue drills) da gereklidir. Denge, programın anahtarıdır.',
          'Geri bildirim ve video: antrenman kaydı, en dürüst öğretmendir. Tekniği izlemek, hataları görünür kılar. Antrenör geri bildirimi, video ile birleştiğinde en etkilidir. Ölçülemeyen, geliştirilemez. Ancak video, takıntıya dönüşmemelidir; amaç, ilerleme, mükemmellik değil.',
        ],
      },
      {
        type: 'table',
        title: 'Drill türleri',
        columns: [
          { key: 'tur', label: 'Tür' },
          { key: 'amac', label: 'Amaç' },
          { key: 'siklik', label: 'Sıklık' },
        ],
        rows: [
          { tur: 'Pad work', amac: 'Kombinasyon, tempo', siklik: 'Her antrenman' },
          { tur: 'Teknik sparring', amac: 'Uygulama', siklik: 'Haftada 2-3' },
          { tur: 'Sert sparring', amac: 'Maç simülasyonu', siklik: 'Haftada 1' },
          { tur: 'Fatigue drill', amac: 'Yorgunlukta teknik', siklik: 'Haftada 1' },
        ],
        note: 'Yanlış drill, yanlış refleks üretir. Amaç net olmalı.',
      },
    ],
  },

  {
    id: 'kilo-kesimi',
    title: 'Kilo Kesimi ve Maç Öncesi',
    kicker: 'Su · Elektrolit · Toparlanma',
    intro:
      'Kilo kesimi, bir bilim ve risk yönetimidir. Yanlış kesim, performansı ve sağlığı bozar.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Kilo kesimi, iki aşamalıdır: uzun vadeli yağ kaybı ve kısa vadeli su kaybı. Uzun vadeli kesim, haftalar/aylar içinde, kalori açığıyla yapılır. Kısa vadeli kesim (su), tartıdan günler önce, sınırlı ve kontrollü yapılır. İkisini karıştırmak, performansı çökertir.',
          'Su kaybı, terleme, sıvı kısıtlaması ve tuz yönetimiyle yapılır. Ancak aşırı su kaybı, böbrek, kalp ve beyin sağlığını tehdit eder. Yüzde 5\'ten fazla su kaybı, güç ve dayanıklılığı belirgin düşürür. Profesyonel gözetim, bu süreçte kritiktir.',
          'Tartı sonrası toparlanma (rehydration), en az kesim kadar önemlidir. Su, elektrolit ve karbonhidrat, tartıdan sonra hızla yerine konmalıdır. Ancak aşırı hızlı yemek, mide sorunlarına yol açar. Toparlanma, kademeli ve planlı olmalıdır. Tartı, maç değildir; maç, ringde kazanılır.',
          'Elektrolit dengesi: sodyum, potasyum, magnezyum. Aşırı su içmek (hiponatremi), düşük sodyum ve bilinç bulanıklığına yol açabilir. Sadece su değil, elektrolit de gerekir. Denge, sağlık ve performansın temelidir. Herkesin ihtiyacı farklıdır; kişisel plan gerekir.',
          'Maç öncesi: uyku, beslenme, zihinsel hazırlık. Son 24 saat, ağır antrenman ve yeni yiyecek denenmez. Tanıdık rutin, güven verir. Isınma, maç saatine göre planlanır. Zihinsel hazırlık, görselleştirme ve nefes çalışmasıyla desteklenir. Maç, tartıdan önce zihinde başlar.',
        ],
      },
      {
        type: 'table',
        title: 'Kesim aşamaları',
        columns: [
          { key: 'asama', label: 'Aşama' },
          { key: 'sure', label: 'Süre' },
          { key: 'risk', label: 'Risk' },
        ],
        rows: [
          { asama: 'Yağ kaybı', sure: 'Haftalar', risk: 'Kas kaybı' },
          { asama: 'Su kesimi', sure: 'Günler', risk: 'Dehidrasyon' },
          { asama: 'Tartı', sure: 'Saatler', risk: 'Aşırı kayıp' },
          { asama: 'Toparlanma', sure: '24 saat', risk: 'Mide, elektrolit' },
        ],
        note: 'Yüzde 5 üzeri su kaybı performansı belirgin düşürür.',
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'Sağlık önce',
        body:
          'Kilo kesimi, sağlığı riske atacak kadar agresif yapılmamalıdır. Bayılma, kas krampları, kalp çarpıntısı ve bilinç bulanıklığı; acil uyarı işaretleridir. Profesyonel destek (doktor, diyetisyen) olmadan aşırı kesim yapmak, kariyeri ve hayatı tehlikeye atar. Tartı bir sayıdır; sağlık, her şeydir.',
      },
    ],
  },
]
