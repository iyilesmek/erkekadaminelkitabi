export const mentaliteParts4 = [
  {
    id: 'sabah-rutini',
    title: 'Sabah Rutini',
    kicker: 'Uyanış · Hareket · Odak',
    intro:
      'Günün ilk saati, geri kalanını şekillendirir. Mükemmel rutin değil, tutarlı rutin işe yarar.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Uyanış, alarmdan sonraki ilk kararla başlar. Telefonu eline almak, beyni dış uyaranlara açar; dikkat dağılır. Alternatif: 5 dakika sessizlik, su içmek, pencereyi açmak. Bu küçük adım, günün kontrolünü eline almanın ilk işaretidir.',
          'Hareket, sabahın en güçlü aracıdır. 10-15 dakika yürüyüş, esneme veya kısa antrenman; kan dolaşımını ve zihni canlandırır. Açık havada yürüyüş, doğal ışıkla sirkadiyen ritmi de düzenler. Hareket, kafeinden daha sürdürülebilir bir enerji verir.',
          'Odak, sabahın sessizliğinde kurulur. Günün en önemli işini, ilk 1-2 saatte yapmak; derin çalışma için idealdir. E-posta ve mesajları ertelemek, dikkati korur. "Önce en zor iş" (eat the frog) kuralı, erteleme zincirini kırar.',
          'Beslenme ve hidrasyon, sabahın görünmez parçasıdır. Uyanınca su içmek, gece kaybını yerine koyar. Proteinli kahvaltı, kan şekerini dengeler ve açlığı geciktirir. Şekerli kahvaltı, kısa süreli enerji ve ardından düşüş getirir.',
          'Rutin, esnek olmalıdır. Her gün aynı olmasa da, çekirdek üç adım korunur: hareket, odak, su. Rutin, bir hapishane değil, bir çerçevedir. Kötü bir günde bile küçük bir adım, zinciri korur. Tutarlılık, mükemmellikten daha değerlidir.',
        ],
      },
      {
        type: 'table',
        title: 'Sabah çekirdeği',
        columns: [
          { key: 'adim', label: 'Adım' },
          { key: 'sure', label: 'Süre' },
          { key: 'amac', label: 'Amaç' },
        ],
        rows: [
          { adim: 'Su', sure: '1 dk', amac: 'Hidrasyon' },
          { adim: 'Hareket', sure: '10-15 dk', amac: 'Enerji, ritim' },
          { adim: 'Odak işi', sure: '60-90 dk', amac: 'Derin çalışma' },
          { adim: 'Protein', sure: '15 dk', amac: 'Kan şekeri' },
        ],
        note: 'Mükemmel değil, tutarlı rutin işe yarar.',
      },
    ],
  },

  {
    id: 'akşam-kapanış',
    title: 'Akşam Kapanışı',
    kicker: 'Gözden geçirme · Hazırlık · Uyku',
    intro:
      'Günü kapatmak, yarını açmaktır. İyi bir akşam rutini, zihni boşaltır ve uykuyu hazırlar.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Gözden geçirme, günün muhasebesidir. Üç soru: Ne iyi gitti? Ne zordu? Yarın neyi farklı yapacağım? Bu, kısa bir yazma pratiğidir; 5 dakika yeterlidir. Yazmak, zihindeki döngüleri somutlaştırır ve kapatır.',
          'Hazırlık, yarının sürtünmesini azaltır. Kıyafet, çanta, yemek, yapılacaklar listesi; akşamdan hazırlanır. Sabah karar yükü azalır, gün daha akıcı başlar. Bu, küçük ama birikimli bir avantajdır.',
          'Ekran, akşamın en büyük rakibidir. Yatmadan 1 saat önce ekranı bırakmak, melatonin salgısını korur. Sosyal medya ve haber, zihni uyarır; uykuya geçişi zorlaştırır. Kitap, hafif müzik veya sohbet, daha iyi bir geçiştir.',
          'Uyku hijyeni: aynı saat, karanlık ve serin oda, kafeini erken kesmek. Akşam ağır yemek ve alkol, uyku kalitesini düşürür. Rahatlama teknikleri (derin nefes, progresif gevşeme) uykuya geçişi kolaylaştırır. Uyku, pasif değil, aktif bir onarım sürecidir.',
          'Kapanış, minnetle bitebilir. Günün iyi anlarını not etmek, olumsuzluk önyargısını dengeler. Bu, polyannacılık değil, dikkat yönlendirmesidir. İyi akşam, iyi yarın demektir. Günü kapatmayı bilmek, zihni özgürleştirir.',
        ],
      },
      {
        type: 'cards',
        title: 'Dört adım',
        columns: 2,
        items: [
          { icon: 'BookOpen', title: 'Gözden geçir', body: 'Üç soru, 5 dk yazma.' },
          { icon: 'ListChecks', title: 'Hazırla', body: 'Kıyafet, çanta, liste. Sabahı kolaylaştır.' },
          { icon: 'Moon', title: 'Ekranı kes', body: '1 saat önce bırak. Melatonin.' },
          { icon: 'Heart', title: 'Minnet', body: 'İyi anları not et. Denge.' },
        ],
      },
    ],
  },

  {
    id: 'stres-yonetimi',
    title: 'Stres Yönetimi',
    kicker: 'Kaynak · Tepki · Toparlanma',
    intro:
      'Stres, kaçınılacak bir düşman değil, yönetilecek bir enerjidir. Amaç sıfır stres değil, doğru doz.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Akut stres, kısa süreli ve işlevseldir: tehlike karşısında bedeni harekete geçirir. Kronik stres, sürekli ve yıkıcıdır: uykuyu, bağışıklığı ve karar kalitesini bozar. Sorun stresin varlığı değil, süresi ve yönetimidir.',
          'Stres kaynakları üç grupta toplanır: biyolojik (uykusuzluk, kötü beslenme), psikolojik (belirsizlik, kaygı) ve sosyal (çatışma, yalnızlık). Çoğu zaman kaynak, görünen sorundan farklıdır. Uykuyu düzeltmek, birçok stresi hafifletir.',
          'Tepki yönetimi: nefes, hareket, bilişsel yeniden çerçeveleme. Derin nefes (4 saniye al, 6 saniye ver) sinir sistemini yatıştırır. Yürüyüş, kortizolü düşürür. "Bu durum beni öldürmeyecek, sadece zorlayacak" gibi bir çerçeve, tepkiyi yumuşatır.',
          'Toparlanma, stresin panzehiridir. Stres sonrası dinlenme, toparlanma olmadan birikir. Mikro molalar (gün içinde 5 dakika), günlük uyku ve haftalık dinlenme; stresi dengeler. Sürekli "açık" kalan bir sistem, eninde sonunda çöker.',
          'Profesyonel destek, zayıflık değildir. Kronik kaygı, depresyon ve travma; tek başına çözülmeyebilir. Terapi, ilaç ve destek grupları; etkili araçlardır. Yardım istemek, sorunu büyütmemek için atılan en akıllı adımdır.',
        ],
      },
      {
        type: 'table',
        title: 'Stres araçları',
        columns: [
          { key: 'arac', label: 'Araç' },
          { key: 'etki', label: 'Etki' },
          { key: 'sure', label: 'Süre' },
        ],
        rows: [
          { arac: 'Nefes', etki: 'Sinir sistemi', sure: '2-5 dk' },
          { arac: 'Yürüyüş', etki: 'Kortizol', sure: '10-30 dk' },
          { arac: 'Yazma', etki: 'Zihin boşaltma', sure: '5-10 dk' },
          { arac: 'Uyku', etki: 'Toparlanma', sure: '7-9 saat' },
          { arac: 'Terapi', etki: 'Kronik durum', sure: 'Haftalık' },
        ],
        note: 'Amaç sıfır stres değil, doğru doz ve toparlanma.',
      },
    ],
  },

  {
    id: 'iliski-sinir',
    title: 'İlişkilerde Sınır Koymak',
    kicker: 'Netlik · Saygı · Tutarlılık',
    intro:
      'Sınır, ilişkiyi bitiren duvar değil, sağlıklı mesafeyi koruyan çizgidir.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Sınır, neyi kabul edip neyi etmeyeceğini netleştirmektir. Fiziksel, duygusal, zaman ve maddi sınırlar vardır. Sınır, başkasını kontrol etmek değil, kendi alanını tanımlamaktır. "Sen şunu yapma" değil, "ben buna izin vermem".',
          'Sınır koymak, suçluluk hissi yaratabilir. Bu normaldir; özellikle alışkın olmayan kişilerde. Ancak sınır, bencillik değil, sürdürülebilirlik için gereklidir. Sürekli "evet" diyen biri, eninde sonunda tükenir ve ilişki zarar görür.',
          'Netlik, sınırın temelidir. Belirsiz ifadeler ("belki", "bakalım") sınır değil, ertelemedir. "Bu konuda rahat değilim, bunu konuşmak istemiyorum" gibi net bir cümle, karşı tarafa saygı gösterir. Netlik, kaba değildir; belirsizlik daha çok hayal kırıklığı yaratır.',
          'Tutarlılık, sınırın gücüdür. Bir gün evet, bir gün hayır demek, sınırı anlamsız kılar. Sınır, eylemle desteklenir: "Hayır" dedikten sonra geri adım atmamak. Tutarlılık, karşı tarafın sınırı ciddiye almasını sağlar.',
          'Sınır ihlali, ilişkinin testidir. Karşı taraf sınırı kabul etmiyorsa, bu bir bilgi parçasıdır. Sağlıklı ilişki, sınırlara saygı gösterir. Sınır koymak, ilişkiyi zayıflatmaz; aksine, güveni ve saygıyı güçlendirir. Sınır, sevginin ön koşuludur.',
        ],
      },
      {
        type: 'cards',
        title: 'Dört sınır türü',
        columns: 2,
        items: [
          { icon: 'User', title: 'Fiziksel', body: 'Kişisel alan, dokunma, mesafe.' },
          { icon: 'Heart', title: 'Duygusal', body: 'Hangi konuşmalar, hangi ton.' },
          { icon: 'Clock', title: 'Zaman', body: 'Uygunluk, müsaitlik, öncelik.' },
          { icon: 'Wallet', title: 'Maddi', body: 'Bütçe, borç, paylaşım.' },
        ],
      },
      {
        type: 'callout',
        tone: 'info',
        title: 'Hayır demek',
        body:
          'Nazik ama net bir "hayır", belirsiz bir "evet"ten daha dürüsttür. "Şu an buna yerim yok" demek, "seni sevmiyorum" demek değildir. Sınır, ilişkiyi reddetmek değil, sürdürülebilir kılmaktır.',
      },
    ],
  },

  {
    id: 'para-psikoloji',
    title: 'Para Psikolojisi',
    kicker: 'Değer · Korku · Bolluk',
    intro:
      'Para, matematik kadar duygudur. Para ile ilişkin, çocuklukta kurulur ve yetişkinlikte yönetilir.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Para inançları, çocuklukta şekillenir. "Para zor kazanılır", "para mutluluk getirmez", "zenginler açgözlüdür" gibi inançlar, yetişkinlikteki kararları etkiler. Bu inançlar fark edilmeden, davranışı sessizce yönetir.',
          'Kıtlık zihniyeti (scarcity mindset), sürekli "yetersizlik" hissidir. Bu zihin, risk almaktan kaçınır, fırsatları kaçırır ve cimriliğe yol açar. Bolluk zihniyeti ise, fırsatları görür ama savurganlığa dönüşmemelidir. Denge, gerçeklikle temas hâlinde kalmaktır.',
          'Para ve değer, sıklıkla karıştırılır. Kendi değerini, banka hesabıyla ölçmek, kaygı ve kıyas yaratır. Para, bir araçtır; değerin ölçüsü değil. Bu ayrım, hem finansal hem psikolojik sağlık için kritiktir.',
          'Harcama, duygusal bir eylemdir. Stres, can sıkıntısı, yalnızlık; dürtüsel harcamayı tetikler. "Neden alıyorum?" sorusunu sormak, otomatik harcamayı yavaşlatır. Alışveriş listesi, bekleme süresi (24 saat kuralı) ve nakit kullanımı; dürtüyü azaltır.',
          'Para ile barışmak, mükemmel olmak değil, dürüst olmaktır. Gelir-gider gerçeğini kabul etmek, hedefleri netleştirmek ve küçük adımlarla ilerlemek. Para, bir ilişkidir; saygı ve dikkat ister. Farkındalık, ilk adımdır.',
        ],
      },
      {
        type: 'table',
        title: 'İnanç ve davranış',
        columns: [
          { key: 'inanc', label: 'İnanç' },
          { key: 'davranis', label: 'Davranış' },
          { key: 'cozum', label: 'Çözüm' },
        ],
        rows: [
          { inanc: 'Para zor kazanılır', davranis: 'Fırsat kaçırma', cozum: 'Farkındalık' },
          { inanc: 'Yetersizlik', davranis: 'Cimrilik, kaygı', cozum: 'Bolluk + gerçeklik' },
          { inanc: 'Değer = para', davranis: 'Kıyas, kaygı', cozum: 'Araç-değer ayrımı' },
          { inanc: 'Harcama = rahatlama', davranis: 'Dürtüsel alışveriş', cozum: '24 saat kuralı' },
        ],
        note: 'Para bir ilişkidir; farkındalık ilk adımdır.',
      },
    ],
  },

  {
    id: 'ogrenme-bilimi',
    title: 'Öğrenme Bilimi',
    kicker: 'Tekrar · Aralık · Uygulama',
    intro:
      'Öğrenmek, okumak değil, hatırlamayı inşa etmektir. Beyin, unutmayla öğrenir.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Aralıklı tekrar (spaced repetition), bilgiyi unutmadan önce tekrar etmektir. Aynı bilgiyi bir gecede 10 kez tekrarlamak yerine, günlere yaymak; kalıcılığı artırır. Unutma eğrisi, tekrarın zamanlamasını belirler. Bu, en kanıtlı öğrenme tekniklerinden biridir.',
          'Aktif hatırlama (active recall), bilgiyi hatırlamaya çalışmaktır. Notları tekrar okumak pasif; soru sormak ve cevaplamak aktif. Kendini test etmek, öğrenmeyi güçlendirir. "Okudum, anladım" hissi, gerçek öğrenme değildir; test, gerçeği gösterir.',
          'Araya girme (interleaving), farklı konuları karıştırarak çalışmaktır. Aynı konuyu blok hâlinde çalışmak daha kolay hissettirir ama kalıcılığı düşürür. Karışık çalışma, ayırt etme becerisini geliştirir. Zor hissettirmesi, etkisiz olduğu anlamına gelmez.',
          'Uygulama, öğrenmenin en güçlü aracıdır. Teori, pratikle birleşmediğinde unutulur. Bir beceriyi öğrenmek, onu yapmakla olur. Projeler, simülasyonlar ve gerçek görevler; bilgiyi beceriye dönüştürür. "Yaparak öğrenme", en eski ve en etkili yöntemdir.',
          'Uyku ve öğrenme, ayrılmazdır. Uyku sırasında hafıza konsolidasyonu gerçekleşir; öğrenilen bilgi pekişir. Uykusuz çalışmak, verimsizdir. Molalar da öğrenmenin parçasıdır; beyin, mola sırasında bilgiyi işler. Öğrenme, sadece çalışma saatlerinde değil, dinlenmede de olur.',
        ],
      },
      {
        type: 'cards',
        title: 'Dört teknik',
        columns: 2,
        items: [
          { icon: 'Repeat', title: 'Aralıklı', body: 'Günlere yay. Unutmadan tekrar.' },
          { icon: 'HelpCircle', title: 'Aktif hatırlama', body: 'Test et. Okumak pasif.' },
          { icon: 'Shuffle', title: 'Araya girme', body: 'Konuları karıştır. Ayırt etmeyi öğren.' },
          { icon: 'Hammer', title: 'Uygulama', body: 'Yaparak öğren. Teori + pratik.' },
        ],
      },
      {
        type: 'callout',
        tone: 'info',
        title: 'Zor hissetmek iyidir',
        body:
          'Kolay öğrenme, kalıcı öğrenme değildir. Kendini test etmek, hata yapmak ve zorlanmak; öğrenmenin işaretidir. "Akıcılık yanılsaması" (akıcı okuma, kolay anlama) gerçek öğrenmeyi gizleyebilir. Zorluk, öğrenmenin dostudur.',
      },
    ],
  },

  {
    id: 'cesaret-korku',
    title: 'Cesaret ve Korku',
    kicker: 'Risk · Eylem · Alışma',
    intro:
      'Cesaret, korkunun yokluğu değil, korkuya rağmen eylemdir. Korku, bilginin davetidir.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Korku, tehdit algısına verilen doğal bir tepkidir. Kaçmak veya donmak, hayatta kalmak için evrimsel bir mekanizmadır. Ancak modern hayatta, çoğu korku fiziksel değil, sosyal ve psikolojiktir: reddedilme, başarısızlık, yargılanma.',
          'Cesaret, korkusuzluk değildir. Korkusuzluk, çoğu zaman düşüncesizliktir. Cesaret, korkuyu hissetmek ama yine de harekete geçmektir. "Korkmuyorum" demek yerine, "korkuyorum ama yapıyorum" demek, gerçek cesarettir.',
          'Maruz bırakma (exposure), korkunun en etkili tedavisidir. Korkulan duruma kademeli olarak yaklaşmak, beynin tehdit algısını yeniden kalibre eder. Kaçınma, korkuyu büyütür; yüzleşme, küçültür. Küçük adımlar, büyük atılımlardan daha sürdürülebilirdir.',
          'Başarısızlık, cesaretin bedelidir. Denemeyen, başarısız olmaz ama öğrenmez de. Başarısızlık, bir veri noktasıdır; kimlik değil. "Başarısız oldum" ile "ben başarısızım" arasındaki fark, büyüme zihniyetinin temelidir.',
          'Cesaret, alışkanlıkla büyür. Her küçük risk, cesaret kasını güçlendirir. Konfor alanı, konfor mezarlığıdır; büyüme, kenarda olur. Ancak pervasız risk değil, hesaplanmış risk. Cesaret, aptallık değil, bilinçli bir seçimdir.',
        ],
      },
      {
        type: 'table',
        title: 'Korku ve eylem',
        columns: [
          { key: 'korku', label: 'Korku' },
          { key: 'kacinma', label: 'Kaçınma' },
          { key: 'cesaret', label: 'Cesaret adımı' },
        ],
        rows: [
          { korku: 'Reddedilme', kacinma: 'Teklif etmemek', cesaret: 'Küçük bir istek' },
          { korku: 'Başarısızlık', kacinma: 'Denememek', cesaret: 'Küçük pilot' },
          { korku: 'Yargılanma', kacinma: 'Konuşmamak', cesaret: 'Tek cümle' },
          { korku: 'Belirsizlik', kacinma: 'Ertelemek', cesaret: 'İlk adım' },
        ],
        note: 'Cesaret, korkusuzluk değil; korkuya rağmen eylemdir.',
      },
    ],
  },

  {
    id: 'miras-kimlik',
    title: 'Miras ve Kimlik',
    kicker: 'Değer · Örnek · Sorumluluk',
    intro:
      'Miras, geride bıraktığın şeyler değil, bıraktığın izdir. Kimlik, seçimlerle inşa edilir.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Miras, maddi birikimden çok daha geniştir. Yetiştirdiğin insanlar, öğrettiğin bilgi, kurduğun sistem, bıraktığın etki. Bir baba, çocuğuna para değil, karakter bırakabilir. Miras, ölümden sonra yaşayan değerlerdir.',
          'Kimlik, "ben kimim?" sorusuna verilen cevaptır. Bu cevap, rollerden (baba, eş, iş insanı) ve değerlerden oluşur. Roller değişir; değerler kalır. Kimliği yalnızca role bağlamak, rol kaybında çöküşe yol açar.',
          'Değerler, kararların pusulasıdır. Dürüstlük, sadakat, cesaret, adalet; hangileri senin için pazarlık konusu değil? Değerleri netleştirmek, zor kararlarda yol gösterir. Değersiz karar, rüzgârda savrulan yaprak gibidir.',
          'Örnek olmak, öğüt vermekten güçlüdür. Çocuklar, söyleneni değil, yapılanı öğrenir. Tutarlılık, en güçlü eğitimdir. "Söylediğini yap" ilkesi, hem aile hem liderlik için geçerlidir. Miras, sözle değil, eylemle yazılır.',
          'Sorumluluk, kimliğin olgunluk katmanıdır. Kendinden büyük bir şeye hizmet etmek, anlam ve yön verir. Aile, topluluk, ülke, insanlık; farklı ölçeklerde sorumluluk. Sorumluluk almak, özgürlüğü kısıtlamaz; aksine, ona yön verir. Miras, sorumluluğun uzantısıdır.',
        ],
      },
      {
        type: 'cards',
        title: 'Dört miras',
        columns: 2,
        items: [
          { icon: 'Users', title: 'İnsan', body: 'Yetiştirdiğin kişiler. En kalıcı miras.' },
          { icon: 'BookOpen', title: 'Bilgi', body: 'Öğrettiğin, aktardığın. Çoğalan miras.' },
          { icon: 'Hammer', title: 'Sistem', body: 'Kurduğun yapı. Senden sonra yaşar.' },
          { icon: 'Heart', title: 'Değer', body: 'Bıraktığın karakter. Söz değil, eylem.' },
        ],
      },
      {
        type: 'callout',
        tone: 'info',
        title: 'Bugün başlar',
        body:
          'Miras, yaşlılıkta düşünülecek bir konu değil, bugünkü seçimlerin toplamıdır. Bugün nasıl davrandığın, yarın hatırlanacak olandır. Büyük bir miras için büyük bir an gerekmez; küçük, tutarlı eylemler yeterlidir.',
      },
    ],
  },
]
