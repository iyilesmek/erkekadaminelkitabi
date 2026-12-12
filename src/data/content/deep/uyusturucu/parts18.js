export const uyusturucuParts18 = [
  {
    id: 'alkol-standart',
    title: 'Alkol: Standart İçki ve Riskli Kullanım',
    kicker: 'Birim · Sınır · Risk',
    intro:
      '“Ne kadar içmek riskli?” sorusunun cevabı, miktar ve sıklıkta saklıdır. Ve standart birim, bu hesabın temelidir.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Alkol riskini anlamak için "standart içki birimi" kavramı kullanılır. Bir standart birim, yaklaşık 10 gram saf alkole denk gelir. Bu, yaklaşık bir kutu bira (330 ml, %5), bir küçük kadeh şarap (100 ml, %12) veya bir tek rakı (50 ml, %40) olabilir. Bu birim, içki türüne göre değişen miktarları karşılaştırmayı sağlar.',
          'Düşük riskli içme sınırları, cinsiyete ve sağlık durumuna göre değişir. Genel olarak haftada 14 birimin altında kalmak, düşük risk olarak kabul edilir; ancak bu, "güvenli" anlamına gelmez. Her miktar, bir miktar risk taşır. Ve bazı kişiler için (gebe, ilaç kullanan, karaciğer hastası) hiç alkol güvenli değildir.',
          'Riskli kullanım, zarar görme olasılığının arttığı kullanımdır. Aşırı içme (binge), kısa sürede çok miktarda içmektir; bu, kaza, şiddet ve zehirlenme riskini artırır. Düzenli ağır içme ise organ hasarı ve bağımlılık riskini yükseltir.',
          'Alkol toleransı, bağımlılığın erken işaretidir. Kişi, aynı etkiyi almak için daha fazla içer. Bu, riskli kullanımın bir göstergesidir. Ancak tolerans kişiden kişiye değişir; bazı kişiler daha hızlı tolerans geliştirir.',
          'Alkol ve ilaç etkileşimi, ciddi bir risktir. Alkol, birçok ilacın etkisini değiştirir; sedatiflerle birlikte solunum depresyonuna yol açabilir. Ağrı kesicilerle birlikte mide kanaması riski artar. Bu yüzden ilaç kullanan kişiler, alkolden kaçınmalıdır.',
          'Alkol ve araba, ölümcül bir kombinasyondur. Alkol, refleksleri ve karar vermeyi bozar. Türkiye’de alkollü araç kullanmanın yasal sınırı vardır; ancak herhangi bir miktar, riski artırır. "Bir kadeh bir şey olmaz" inancı, kazalara yol açar.',
          'Alkol ve ruh sağlığı, iç içedir. Alkol, kısa süreli rahatlama sağlar; ama uzun vadede kaygı ve depresyonu kötüleştirir. İntihar riski, alkol kullanımında belirgin biçimde yükselir. Bu yüzden ruh sağlığı değerlendirmesi önemlidir.',
          'Azaltma, bırakma kadar değerlidir. Herkes tamamen bırakmak istemeyebilir; ancak azaltmak da sağlığı iyileştirir. Ancak bağımlılık gelişmişse, kontrollü içme çoğu zaman mümkün olmaz. Bu durumda tam bırakma önerilir.',
          'Alkol kullanımını değerlendirmek için basit testler vardır (AUDIT gibi). Bu testler, riskli kullanımı taramaya yardımcı olur. Ancak tanı, uzman değerlendirmesiyle konur. Test, bir başlangıçtır.',
          'Sonuçta alkol riski, miktar ve sıklıkla ilişkilidir. Standart birim, bu hesabı kolaylaştırır. Düşük risk, "güvenli" demek değildir; her miktar risk taşır. Bazı kişiler için hiç alkol güvenli değildir. Ve azaltmak, iyileşmenin bir yoludur.',
        ],
      },
      {
        type: 'table',
        title: 'Standart birim',
        columns: [
          { key: 'icki', label: 'İçki' },
          { key: 'miktar', label: 'Miktar' },
          { key: 'birim', label: 'Birim' },
        ],
        rows: [
          { icki: 'Bira', miktar: '330 ml, %5', birim: '1' },
          { icki: 'Şarap', miktar: '100 ml, %12', birim: '1' },
          { icki: 'Rakı', miktar: '50 ml, %40', birim: '1' },
          { icki: 'Votka', miktar: '40 ml, %40', birim: '1' },
          { icki: 'Likör', miktar: '30 ml, %20', birim: '~0.6' },
        ],
        note: 'Bir standart birim yaklaşık 10 gram saf alkoldür; risk, miktar ve sıklıkla ilişkilidir.',
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'Gebe ve ilaç',
        body: 'Gebe kadınlar, ilaç kullananlar ve karaciğer hastaları için hiçbir alkol miktarı güvenli değildir. Bu gruplar alkolden tamamen kaçınmalıdır.',
      },
    ],
  },

  {
    id: 'nikotin-birakma',
    title: 'Nikotin Bırakma: Yöntem ve Destek',
    kicker: 'Replasman · İlaç · Davranış',
    intro:
      'Nikotin bağımlılığı güçlüdür; ama bırakmak mümkündür. Ve doğru yöntem, süreci kolaylaştırır.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Nikotin, en güçlü bağımlılıklardan biridir. Ancak bırakmak mümkündür ve sağlık açısından en değerli adımlardan biridir. Bırakma, hem fiziksel hem psikolojik bir süreçtir. Doğru yöntem ve destek, başarı şansını artırır.',
          'Nikotin replasman tedavisi (NRT), en yaygın yöntemlerden biridir. Sakız, bant, pastil veya sprey formunda nikotin verilir. Bu, yoksunluk belirtilerini azaltır ve yavaş yavaş nikotini bırakmayı sağlar. NRT, reçetesiz veya reçeteyle temin edilebilir.',
          'İlaç tedavisi de bir seçenektir. Bupropion ve vareniklin gibi ilaçlar, isteği azaltmaya yardımcı olur. Ancak bu ilaçlar, hekim kontrolünde kullanılmalıdır. Yan etkiler ve kontrendikasyonlar değerlendirilmelidir.',
          'Davranışsal destek, ilaç kadar önemlidir. Tetikleyicileri tanımak (kahve, mola, stres), yeni rutinler kurmak ve baş etme becerileri geliştirmek, bırakmayı kolaylaştırır. Danışmanlık ve destek grupları, bu süreci güçlendirir.',
          'Bırakma günü planlanmalıdır. Ani karar yerine, bir tarih belirlemek ve hazırlanmak daha etkilidir. Çevreye haber vermek, sigara ve kül tablası gibi eşyaları kaldırmak, süreci kolaylaştırır.',
          'Yoksunluk belirtileri, ilk günlerde yoğundur. Sinirlilik, kaygı, konsantrasyon güçlüğü, iştah artışı ve uyku sorunları görülebilir. Bu belirtiler, genellikle birkaç hafta içinde azalır. Sabır ve destek, bu dönemde kritiktir.',
          'Nüks, bırakma sürecinin parçasıdır. Bir sigara içmek, "bitti" demek değildir. Önemli olan, tekrar denemektir. Çoğu kişi, birkaç denemeden sonra başarılı olur. Her deneme, bir öğrenmedir.',
          'Sosyal destek, başarıyı artırır. Aile, arkadaş ve iş çevresi, süreci desteklemelidir. Sigara içmeyen ortamlar, bırakmayı kolaylaştırır. Ve destek, motivasyonu canlı tutar.',
          'Türkiye’de sigara bırakma poliklinikleri ve Alo 171 hattı, destek sağlar. Bu hizmetler, ücretsiz danışmanlık ve yönlendirme sunar. Profesyonel destek, başarı şansını artırır.',
          'Sonuçta nikotin bırakma, çok boyutlu bir süreçtir. Replasman, ilaç, davranışsal destek ve sosyal destek birlikte çalışır. Nüks, son değildir; her deneme bir adımdır. Ve bırakmak, sağlığa yapılan en değerli yatırımdır.',
        ],
      },
      {
        type: 'table',
        title: 'Bırakma yöntemleri',
        columns: [
          { key: 'yontem', label: 'Yöntem' },
          { key: 'icerik', label: 'İçerik' },
          { key: 'not', label: 'Not' },
        ],
        rows: [
          { yontem: 'NRT', icerik: 'Sakız, bant', not: 'Reçetesiz' },
          { yontem: 'İlaç', icerik: 'Bupropion', not: 'Hekim' },
          { yontem: 'Danışmanlık', icerik: 'Beceri', not: 'Etkili' },
          { yontem: 'Grup', icerik: 'Destek', not: 'Motivasyon' },
          { yontem: 'Alo 171', icerik: 'Danışma', not: 'Ücretsiz' },
        ],
        note: 'Nikotin bırakmada replasman, ilaç ve davranışsal destek birlikte kullanılmalıdır; nüks son değildir.',
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'Alo 171',
        body: 'Türkiye’de sigara bırakma danışma hattı Alo 171, ücretsiz destek ve yönlendirme sağlar. Profesyonel destek, başarı şansını artırır.',
      },
    ],
  },

  {
    id: 'enerji-icecekleri',
    title: 'Enerji İçecekleri: Gençler İçin Gizli Risk',
    kicker: 'Kafein · Şeker · Kalp',
    intro:
      'Enerji içecekleri “masum” görünür; ama yüksek kafein ve şeker, genç kalpler için ciddi risk taşır.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Enerji içecekleri, yüksek kafein, şeker ve uyarıcı bileşenler içeren içeceklerdir. Gençler arasında yaygındır; ancak "masum" görünümleri, riski gizler. Bu içecekler, özellikle aşırı tüketildiğinde veya alkolle karıştırıldığında ciddi sağlık sorunlarına yol açabilir.',
          'Kafein, merkezî sinir sistemini uyarır. Düşük dozda uyanıklık sağlar; yüksek dozda çarpıntı, kaygı, titreme, uykusuzluk ve mide sorunlarına yol açar. Gençlerde kafein toleransı daha düşüktür; bu yüzden risk daha yüksektir.',
          'Enerji içecekleri ve alkol karışımı, tehlikeli bir kombinasyondur. Kafein, alkolün sakinleştirici etkisini maskeler; kişi, sarhoş olduğunu fark etmez ve daha fazla içer. Bu, alkol zehirlenmesi ve kaza riskini artırır.',
          'Şeker içeriği, ayrı bir sorundur. Yüksek şeker, obezite, diş çürümesi ve metabolik sorunlarla ilişkilidir. Ayrıca enerji "çöküşü", yorgunluk ve sinirlilik yaratır. Uzun vadede sağlıklı değildir.',
          'Enerji içecekleri, kalp ritim bozuklukları ve nadir de olsa ani kalp durmasıyla ilişkilendirilmiştir. Özellikle altta yatan kalp sorunu olan gençlerde risk daha yüksektir. Bu yüzden aşırı tüketimden kaçınılmalıdır.',
          'Enerji içecekleri, spor ve sınav dönemlerinde "performans" için tercih edilir. Ancak bu, kısa vadeli bir yanılsamadır. Uyku, beslenme ve düzenli mola, gerçek performansı artırır. Enerji içeceği, bunun yerini tutmaz.',
          'Türkiye’de enerji içeceklerinin satışı ve reklamı, belirli düzenlemelere tabidir. Ancak erişim hâlâ kolaydır. Bu yüzden ebeveynler ve okullar, farkındalık geliştirmelidir. Gençler, riskler hakkında bilgilendirilmelidir.',
          'Kafein bağımlılığı, enerji içecekleriyle gelişebilir. Kişi, içmeden "enerjisiz" hisseder ve dozu artırır. Yoksunluk, baş ağrısı ve yorgunlukla seyreder. Kademeli azaltma, bu döngüyü kırar.',
          'Sağlıklı alternatifler vardır: su, bitki çayı, düzenli uyku ve beslenme. Bu, gerçek enerjiyi sağlar. Ve bu, uzun vadede sürdürülebilirdir.',
          'Sonuçta enerji içecekleri, gençler için gizli bir risktir. Yüksek kafein, şeker ve alkolle kombinasyon, ciddi sorunlara yol açabilir. Farkındalık, sınır ve sağlıklı alternatifler, bu riski azaltır.',
        ],
      },
      {
        type: 'table',
        title: 'Enerji içeceği riskleri',
        columns: [
          { key: 'bilesen', label: 'Bileşen' },
          { key: 'etki', label: 'Etki' },
          { key: 'risk', label: 'Risk' },
        ],
        rows: [
          { bilesen: 'Kafein', etki: 'Uyanıklık', risk: 'Çarpıntı' },
          { bilesen: 'Şeker', etki: 'Enerji', risk: 'Obezite' },
          { bilesen: 'Alkol', etki: 'Maskeleme', risk: 'Zehirlenme' },
          { bilesen: 'Aşırı doz', etki: 'Uyarıcı', risk: 'Kalp' },
          { bilesen: 'Yoksunluk', etki: 'Yorgunluk', risk: 'Bağımlılık' },
        ],
        note: 'Enerji içecekleri yüksek kafein ve şeker içerir; alkolle kombinasyonu özellikle gençler için tehlikelidir.',
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'Alkolle karıştırma',
        body: 'Enerji içeceğini alkolle karıştırmak, sarhoşluğu maskeler ve daha fazla içmeye yol açar. Bu, alkol zehirlenmesi riskini artırır.',
      },
    ],
  },

  {
    id: 'noroloji-etkiler',
    title: 'Beyin ve Sinir Sistemi: Uzun Vadeli Etkiler',
    kicker: 'Hafıza · Dürtü · Duygu',
    intro:
      'Madde, beyni geçici olarak değiştirir gibi görünür; ama uzun vadede kalıcı izler bırakabilir.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Madde kullanımı, beynin yapısını ve işlevini etkiler. Kısa vadede etki geçici olabilir; ancak uzun vadeli ve yoğun kullanımda kalıcı değişiklikler görülebilir. Bu değişiklikler, hafıza, dikkat, dürtü kontrolü ve duygu düzenlemesini etkiler.',
          'Hafıza ve öğrenme, en çok etkilenen alanlardır. Alkol, esrar ve benzodiazepinler, hipokampusu etkileyerek hafızayı bozar. "Karatahta" (blackout) denilen bellek kayıpları, özellikle alkol kullanımında görülür. Uzun vadede öğrenme güçlüğü ortaya çıkabilir.',
          'Dikkat ve konsantrasyon, bozulabilir. Uyarıcılar kısa vadede dikkati artırır gibi görünür; ama uzun vadede dikkat süresini kısaltır. Kişi, odaklanmakta zorlanır ve hatalar artar. Bu, iş ve okul performansını etkiler.',
          'Dürtü kontrolü, prefrontal kortekste zayıflar. Kişi, "dur" demekte zorlanır; riskli kararlar alır. Bu, bağımlılığın hem sonucu hem sürdürücüsüdür. Uzun vadede dürtüsellik kalıcı bir özellik hâline gelebilir.',
          'Duygu düzenlemesi bozulur. Kişi, duygularını yönetmekte zorlanır; ani öfke, kaygı ve depresyon görülebilir. Madde, bu duyguları geçici olarak dindirir; ama uzun vadede kötüleştirir. Döngü, kendini besler.',
          'Uyku, ciddi biçimde etkilenir. Uyarıcılar uykusuzluğa; depresanlar düzensiz uykuya yol açar. Uyku bozukluğu, beyin iyileşmesini engeller ve nüks riskini artırır. Uyku, tedavinin ihmal edilen parçasıdır.',
          'Nörolojik hasar, bazı maddelerde kalıcıdır. Alkol, Wernicke-Korsakoff sendromuna; metamfetamin, dopamin nöronlarına zarar verebilir. Bu hasar, bilişsel gerilemeye yol açar. Erken müdahale, hasarı azaltır.',
          'Beyin, iyileşebilir; ama zaman alır. Bıraktıktan sonra nöroplastisite devreye girer ve beyin yeniden düzenlenir. Bu süreç, haftalar, aylar hatta yıllar alabilir. Sabır ve sağlıklı yaşam, iyileşmeyi destekler.',
          'Bilişsel rehabilitasyon, bazı durumlarda gerekebilir. Hafıza, dikkat ve problem çözme becerilerini yeniden kazanmak için egzersizler kullanılır. Bu, iş ve sosyal hayata dönüşü kolaylaştırır.',
          'Sonuçta madde, beyni çok boyutlu etkiler. Hafıza, dikkat, dürtü ve duygu, uzun vadede bozulabilir. Ancak beyin esnektir; iyileşme mümkündür. Sabır, sağlıklı yaşam ve destek, bu sürecin temelidir.',
        ],
      },
      {
        type: 'table',
        title: 'Beyin etkileri',
        columns: [
          { key: 'alan', label: 'Alan' },
          { key: 'etki', label: 'Etki' },
          { key: 'madde', label: 'Madde' },
        ],
        rows: [
          { alan: 'Hafıza', etki: 'Blackout', madde: 'Alkol, esrar' },
          { alan: 'Dikkat', etki: 'Konsantrasyon', madde: 'Uyarıcı' },
          { alan: 'Dürtü', etki: 'Kontrol kaybı', madde: 'Uyarıcı, alkol' },
          { alan: 'Duygu', etki: 'Dalgalanma', madde: 'Alkol, esrar' },
          { alan: 'Uyku', etki: 'Bozulma', madde: 'Tümü' },
        ],
        note: 'Madde beyni çok boyutlu etkiler; hafıza, dikkat, dürtü ve duygu bozulabilir, ancak iyileşme mümkündür.',
      },
      {
        type: 'callout',
        tone: 'info',
        title: 'Beyin esnektir',
        body: 'Bıraktıktan sonra beyin yeniden düzenlenir. Bu süreç zaman alır; sabır, uyku ve sağlıklı yaşam iyileşmeyi destekler.',
      },
    ],
  },

  {
    id: 'kalp-ve-organ',
    title: 'Kalp, Karaciğer ve Organlar',
    kicker: 'Kalp · Karaciğer · Böbrek',
    intro:
      'Madde, sadece beyni değil, tüm bedeni etkiler. Ve bazı hasarlar, sessizce ilerler.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Madde kullanımı, kalp, karaciğer, böbrek, akciğer ve sindirim sistemi üzerinde ciddi etkiler yapar. Bu etkiler, kısa vadede fark edilmeyebilir; ama uzun vadede hayatı tehdit eder. Erken farkındalık, hasarı azaltır.',
          'Kalp, en çok etkilenen organlardan biridir. Uyarıcılar (kokain, metamfetamin) kalp hızını ve tansiyonu artırır; kalp krizi, ritim bozukluğu ve inme riskini yükseltir. Alkol, kardiyomiyopati ve yüksek tansiyona yol açabilir. Bu riskler, genç yaşta bile görülebilir.',
          'Karaciğer, alkol ve bazı maddelerin başlıca hedefidir. Alkol, yağlanma, hepatit ve siroza yol açar. Uzun vadeli ağır içme, karaciğer yetmezliğine neden olabilir. Karaciğer hasarı, genellikle sessizce ilerler; belirtiler geç ortaya çıkar.',
          'Böbrekler, madde ve dehidrasyon nedeniyle zarar görebilir. MDMA ve sentetik maddeler, böbrek yetmezliğine yol açabilir. Aşırı ısınma ve kas yıkımı, böbrekleri zorlar. Bu, özellikle yaz aylarında ve kalabalık ortamlarda risklidir.',
          'Akciğerler, solunan maddelerden etkilenir. Esrar ve sentetik kannabinoidler, solunum yolu tahrişine yol açar. Sigarayla birlikte kullanım, kanser riskini artırır. Uçucu maddeler, akciğer hasarına neden olabilir.',
          'Sindirim sistemi, alkol ve opioidlerden etkilenir. Alkol, mide iltihabı ve pankreatite yol açar. Opioidler, kabızlığa neden olur. Uzun vadede beslenme bozukluğu ve kilo kaybı görülebilir.',
          'Bağışıklık sistemi, madde kullanımında zayıflar. Enfeksiyonlara yatkınlık artar. Damar yoluyla kullanımda HIV, hepatit ve cilt enfeksiyonları riski yükselir. Bu, tedavi edilmezse ciddi sonuçlar doğurur.',
          'Organ hasarı, bazen geri dönüşsüzdür. Siroz, kalp yetmezliği ve böbrek yetmezliği, kalıcı olabilir. Bu yüzden erken müdahale kritiktir. Hasar ilerlemeden bırakmak, organları korur.',
          'Düzenli sağlık kontrolü, organ hasarını erken tespit eder. Kan testleri, görüntüleme ve muayene, bu sürecin parçasıdır. Tedavi, hem maddeyi hem organ hasarını ele almalıdır.',
          'Sonuçta madde, tüm bedeni etkiler. Kalp, karaciğer, böbrek ve akciğer, ciddi risk altındadır. Bazı hasarlar sessizce ilerler ve kalıcı olabilir. Erken müdahale ve düzenli kontrol, organları korur. Ve bu, hayat kurtarır.',
        ],
      },
      {
        type: 'table',
        title: 'Organ etkileri',
        columns: [
          { key: 'organ', label: 'Organ' },
          { key: 'etki', label: 'Etki' },
          { key: 'madde', label: 'Madde' },
        ],
        rows: [
          { organ: 'Kalp', etki: 'Kriz, ritim', madde: 'Uyarıcı, alkol' },
          { organ: 'Karaciğer', etki: 'Siroz', madde: 'Alkol' },
          { organ: 'Böbrek', etki: 'Yetmezlik', madde: 'MDMA, sentetik' },
          { organ: 'Akciğer', etki: 'Tahriş', madde: 'Soluma' },
          { organ: 'Bağışıklık', etki: 'Enfeksiyon', madde: 'Enjeksiyon' },
        ],
        note: 'Madde kalp, karaciğer, böbrek ve akciğeri etkiler; bazı hasarlar sessizce ilerler ve kalıcı olabilir.',
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'Sessiz hasar',
        body: 'Karaciğer ve kalp hasarı, genellikle belirti vermeden ilerler. Düzenli sağlık kontrolü, hasarı erken tespit eder ve hayat kurtarır.',
      },
    ],
  },

  {
    id: 'enfeksiyon-riskleri',
    title: 'Enfeksiyon Riskleri: HIV, Hepatit',
    kicker: 'Enjeksiyon · Bulaş · Test',
    intro:
      'Damar yoluyla kullanım, görünmez bir tehlike taşır: kan yoluyla bulaşan hastalıklar.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Damar yoluyla madde kullanımı, kan yoluyla bulaşan hastalıkların önemli bir yoludur. İğne ve enjektör paylaşımı, HIV, hepatit B ve hepatit C bulaş riskini artırır. Bu hastalıklar, sessizce ilerleyebilir ve ciddi sonuçlar doğurabilir. Erken test ve tedavi, hayat kurtarır.',
          'HIV, bağışıklık sistemini zayıflatan bir virüstür. Paylaşılan iğne, en etkili bulaş yollarından biridir. Erken tedavi, virüsü kontrol altına alır ve bulaşı azaltır. HIV, artık kronik bir hastalık olarak yönetilebilir; ama erken tanı kritiktir.',
          'Hepatit B ve C, karaciğeri etkileyen virüslerdir. Hepatit C, kronikleşme ve siroz riski taşır. Yeni ilaçlar, hepatit C’yi yüksek oranda tedavi edebilir. Ancak erken tanı gerekir. Hepatit B için aşı vardır; bu, koruyucu bir önlemdir.',
          'Enfeksiyon riski, sadece enjeksiyonla sınırlı değildir. Korunmasız cinsel ilişki, madde etkisi altında riskli davranış ve cilt yaraları da bulaş yoludur. Bu yüzden korunma, çok boyutludur.',
          'Temiz iğne programları, bulaş riskini azaltır. Bu programlar, steril ekipman sağlar ve kullanıcıları sağlık sistemine bağlar. Kanıtlar, bu programların bulaşı azalttığını gösterir. Ancak Türkiye’de erişim sınırlıdır.',
          'Test, enfeksiyonun erken tespiti için kritiktir. HIV ve hepatit testleri, ücretsiz veya düşük maliyetle yapılabilir. Erken tanı, tedaviyi ve sonucu iyileştirir. Test, damgalama değil, sağlık hakkıdır.',
          'Tedavi, enfeksiyonun yönetimini içerir. HIV için antiretroviral tedavi; hepatit C için antiviral ilaçlar kullanılır. Bu tedaviler, yaşam kalitesini artırır ve bulaşı azaltır. Madde tedavisiyle birlikte yürütülmelidir.',
          'Damgalama, test ve tedaviyi engeller. Kişi, "kimse bilmesin" diye test yaptırmaz veya tedaviye gitmez. Oysa erken tanı, hayat kurtarır. Gizlilik ve yargısız yaklaşım, bu engeli azaltır.',
          'Önleme, enjeksiyon ekipmanının paylaşılmaması, korunmasız ilişkiden kaçınma ve düzenli testtir. Ayrıca aşı (hepatit B) ve zarar azaltma hizmetleri koruyucudur. Önleme, tedaviden daha kolaydır.',
          'Sonuçta enfeksiyon riskleri, damar yoluyla kullanımın görünmez tehlikesidir. HIV ve hepatit, sessizce ilerleyebilir. Erken test, tedavi ve zarar azaltma, bu riski azaltır. Ve bu, hayat kurtarır.',
        ],
      },
      {
        type: 'table',
        title: 'Enfeksiyonlar',
        columns: [
          { key: 'hastalik', label: 'Hastalık' },
          { key: 'bulas', label: 'Bulaş' },
          { key: 'onlem', label: 'Önlem' },
        ],
        rows: [
          { hastalik: 'HIV', bulas: 'İğne, cinsel', onlem: 'Temiz iğne, test' },
          { hastalik: 'Hepatit B', bulas: 'Kan, cinsel', onlem: 'Aşı' },
          { hastalik: 'Hepatit C', bulas: 'Kan', onlem: 'Temiz iğne' },
          { hastalik: 'Cilt enfeksiyonu', bulas: 'Yara', onlem: 'Hijyen' },
          { hastalik: 'Test', bulas: '—', onlem: 'Erken tanı' },
        ],
        note: 'Damar yoluyla kullanım HIV ve hepatit riskini artırır; temiz iğne, aşı ve erken test korur.',
      },
      {
        type: 'callout',
        tone: 'info',
        title: 'Test sağlık hakkıdır',
        body: 'HIV ve hepatit testleri, erken tanı ve tedavi için kritiktir. Test, damgalama değil, sağlık hakkıdır; gizlilik esastır.',
      },
    ],
  },
]
