export const finansParts3 = [
  {
    id: 'reel-getiri',
    title: 'Reel Getiri: Enflasyonun Gizli Vergisi',
    kicker: 'Nominal · Reel · Satın alma gücü',
    intro:
      'Yüzde 40 getiri, yüzde 50 enflasyonda kayıptır. Finansal kararın ilk sorusu "ne kadar kazandım?" değil, "satın alma gücüm arttı mı?" olmalıdır.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Nominal getiri, paranın sayısal artışıdır. Reel getiri ise bu artıştan enflasyonun arındırılmasıdır. Yaklaşık hesap: reel getiri ≈ nominal getiri − enflasyon. Kesin hesap: (1 + nominal) / (1 + enflasyon) − 1. Yüksek enflasyonda bu fark küçümsenmeyecek kadar büyür.',
          'Örnek: yıllık %45 nominal getiri, %50 enflasyon ortamında reel olarak yaklaşık −%3,3 demektir. Yani banka hesabındaki sayı artmış ama satın alma gücü azalmıştır. Bu, "param erimedi" hissinin matematiksel açıklamasıdır.',
          'Vergi, reel getiriyi daha da düşürür. Mevduat faizinden stopaj, hisse temettüsünden stopaj ve kira gelirinden gelir vergisi; nominal getiri üzerinden alınır. Yüksek enflasyonda nominal kazanç vergilendirilirken reel kayıp yaşanabilir. Bu yüzden vergi sonrası reel getiri hesabı yapılmalıdır.',
          'Enflasyon sepeti, kişisel enflasyondan farklıdır. Resmî TÜFE, ortalama bir tüketim sepetini ölçer; senin harcama sepetin (kira, eğitim, sağlık, gıda) farklı ağırlıklara sahip olabilir. Kendi reel getirini değerlendirirken, kendi harcama kalemlerindeki fiyat artışına bakmak daha dürüsttür.',
          'Reel getiri, uzun vadede bileşik etki yaratır. Yıllık %2 reel getiri, 20 yılda satın alma gücünü yaklaşık 1,5 katına çıkarır; yıllık −%2 reel getiri ise yaklaşık üçte ikiye düşürür. Küçük görünen farklar, uzun vadede büyük sonuçlar doğurur.',
        ],
      },
      {
        type: 'table',
        title: 'Nominal vs reel',
        columns: [
          { key: 'durum', label: 'Durum' },
          { key: 'nominal', label: 'Nominal' },
          { key: 'enflasyon', label: 'Enflasyon' },
          { key: 'reel', label: 'Yaklaşık reel' },
        ],
        rows: [
          { durum: 'Mevduat', nominal: '%45', enflasyon: '%50', reel: '−%3' },
          { durum: 'Hisse', nominal: '%60', enflasyon: '%50', reel: '+%7' },
          { durum: 'Altın', nominal: '%55', enflasyon: '%50', reel: '+%3' },
          { durum: 'Nakit', nominal: '%0', enflasyon: '%50', reel: '−%33' },
        ],
        note: 'Vergi ve işlem maliyeti hariçtir; gerçek reel getiri daha düşük olabilir.',
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'Nakit de bir pozisyondur',
        body:
          'Yastık altı nakit "güvenli" görünür ama yüksek enflasyonda en hızlı eriyen varlıktır. Acil durum fonu dışındaki nakit, bir yatırım değil, bir karardır: enflasyona karşı bilinçli bir kayıp. Bu kaybı bilerek taşımak ile farkında olmadan taşımak arasında büyük fark vardır.',
      },
    ],
  },

  {
    id: 'vergi-cerceve',
    title: 'Vergi ve Yasal Çerçeve',
    kicker: 'Stopaj · Beyan · İstisna',
    intro:
      'Vergi, getirinin sessiz ortağıdır. Vergi sonrası düşünmeyen bir plan, kâğıt üzerinde kârlı, gerçekte eksik olabilir.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Türkiye\'de yatırım araçlarının vergilendirmesi araçtan araca değişir. Mevduat faizinde stopaj banka tarafından kesilir; hisse senedi temettüsünde stopaj uygulanır; kira gelirinde yıllık beyan gerekebilir. Bu farklar, aynı nominal getirinin farklı net getiri üretmesine yol açar.',
          'Hisse senedi alım-satım kazancı, belirli koşullarda vergiden istisna olabilir; ancak istisna, elde tutma süresi ve aracı kurum türüne göre değişir. Bu tür detaylar sık değiştiği için, karar öncesinde güncel mevzuat ve uzman görüşü kontrol edilmelidir. Genel kural: "duyduğum kadarıyla" ile vergi planlaması yapılmaz.',
          'Kira geliri, gayrimenkul yatırımının görünmez maliyetidir. Brüt kira ile net kira arasındaki fark; vergi, aidat, bakım, boş kalma ve emlak vergisinden oluşur. Net kira getirisi (net kira / konut değeri) genellikle sanıldığından düşüktür. Bu yüzden gayrimenkul, "kira getirisi" değil, "toplam getiri" (kira + değer artışı) üzerinden değerlendirilmelidir.',
          'Vergi avantajlı araçlar (bireysel emeklilik, bazı devlet destekli hesaplar) uzun vadeli birikim için cazip olabilir; ancak erken çıkış cezaları ve fon seçeneklerinin sınırlılığı dikkate alınmalıdır. Avantaj, ancak vade sonuna kadar sabredilirse gerçekleşir.',
          'Kayıt ve belge düzeni, vergi planlamasının temelidir. İşlem makbuzları, kira kontratları, banka ekstreleri ve gider belgeleri saklanmalıdır. Denetimde ispat yükü mükellefte olabilir. Düzenli kayıt, hem yasal koruma hem de doğru hesaplama sağlar.',
        ],
      },
      {
        type: 'table',
        title: 'Araç bazında vergi notları',
        columns: [
          { key: 'arac', label: 'Araç' },
          { key: 'vergi', label: 'Tipik vergi noktası' },
          { key: 'not', label: 'Dikkat' },
        ],
        rows: [
          { arac: 'Mevduat', vergi: 'Stopaj (faiz)', not: 'Banka keser, net yansır.' },
          { arac: 'Hisse temettü', vergi: 'Stopaj', not: 'Net temettü hesabı.' },
          { arac: 'Hisse alım-satım', vergi: 'Koşullu istisna', not: 'Mevzuat değişebilir.' },
          { arac: 'Kira', vergi: 'Gelir vergisi', not: 'Beyan ve gider belgesi.' },
          { arac: 'Fon', vergi: 'Stopaj', not: 'Fon türüne göre değişir.' },
        ],
        note: 'Bu tablo genel bilgilendirmedir; güncel mevzuat ve kişisel durum için uzman görüşü gerekir.',
      },
    ],
  },

  {
    id: 'emeklilik-uzun-vade',
    title: 'Emeklilik ve Uzun Vade',
    kicker: 'Bileşik · Katkı · Sabır',
    intro:
      'Emeklilik, son 10 yılda değil, ilk 10 yılda kazanılır. Erken başlamanın gücü, yüksek getiriden daha belirleyicidir.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Bileşik getiri, zamanın getiriye eklenmesidir. 25 yaşında başlayan biri, 35 yaşında başlayana göre çok daha az aylık katkıyla benzer sonuca ulaşabilir. Bu fark, yüksek getiri arayışından daha güvenilir bir avantajdır. Zaman, en demokratik yatırım aracıdır.',
          'Bireysel emeklilik sistemi (BES), düzenli katkı ve devlet desteğiyle uzun vadeli birikim sağlar. Ancak fon seçimi kritiktir: muhafazakâr fonlar enflasyon karşısında eriyebilir; agresif fonlar kısa vadede dalgalanabilir. Vade uzunsa, hisse ağırlıklı fonlar tarihsel olarak daha yüksek reel getiri potansiyeli sunmuştur; ancak bu garanti değildir.',
          'Emeklilik hesabında üç hata sık görülür: çok geç başlamak, katkıyı yıllarca artırmamak ve panikle fon değiştirmek. İlk ikisi planlama, üçüncüsü davranış sorunudur. Otomatik katkı artışı ve yıllık gözden geçirme, bu hataları azaltır.',
          'Emeklilik yalnızca para birikimi değildir; sağlık, barınma ve sosyal çevre de emeklilik planının parçasıdır. Sağlık giderleri, emeklilikte en büyük belirsizliktir. Bu yüzden özel sağlık sigortası ve düzenli sağlık kontrolü, finansal planın ayrılmaz parçasıdır.',
          'Uzun vadeli yatırımda "sıkıcılık" bir avantajdır. Heyecan verici yatırımlar genellikle yüksek risk taşır. Düzenli katkı, düşük maliyetli fon ve sabır; emeklilik birikiminin en güvenilir formülüdür. Bu formül, televizyonda anlatılmaz çünkü satılacak bir hikâye değildir.',
        ],
      },
      {
        type: 'cards',
        title: 'Dört ilke',
        columns: 2,
        items: [
          { icon: 'Clock', title: 'Erken başla', body: 'Zaman, yüksek getiriden daha güvenilir bir avantajdır.' },
          { icon: 'TrendingUp', title: 'Katkıyı artır', body: 'Her yıl enflasyon kadar artır. Otomatikleştir.' },
          { icon: 'Layers', title: 'Fon seç', body: 'Vadeye uygun dağılım. Panikle değiştirme.' },
          { icon: 'HeartPulse', title: 'Sağlık', body: 'Emeklilik planının görünmez parçası. Sigorta ve kontrol.' },
        ],
      },
    ],
  },

  {
    id: 'sigorta',
    title: 'Sigorta: Koruma Katmanı',
    kicker: 'Olasılık · Hasar · Teminat',
    intro:
      'Sigorta, getiri aracı değil, felaket korumasıdır. Yanlış sigorta, gereksiz gider; sigortasızlık ise tek olayla birikimi siler.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Sigorta, düşük olasılıklı ama yüksek maliyetli olayların riskini havuzlamaktır. Günlük küçük giderleri sigortalamak (örneğin telefon ekranı) genellikle mantıksızdır; çünkü prim, beklenen hasardan yüksektir. Asıl korunması gereken, birikimi silebilecek büyük olaylardır: ciddi hastalık, ev yangını, ölüm.',
          'Hayat sigortası, aileye bağımlı gelir varsa kritiktir. Genç ve bekar biri için öncelik olmayabilir; ama çocuklu ve kredi borçlu biri için zorunludur. Teminat tutarı, mevcut borçlar ve gelecekteki gelir ihtiyacı üzerinden hesaplanır. "Bir sigorta yaptırdım" demek, yeterli teminat demek değildir.',
          'Sağlık sigortası, özel hastane maliyetlerine karşı koruma sağlar; ancak poliçe kapsamı, bekleme süreleri, istisnalar ve yenileme koşulları dikkatle okunmalıdır. Ucuz poliçe, düşük teminat veya dar kapsam demek olabilir. Büyük bir ameliyat, kapsam dışıysa tüm birikimi tüketebilir.',
          'Konut sigortası, yalnızca yangın değil; hırsızlık, su baskını, deprem ve komşuluk risklerini kapsayabilir. Deprem teminatı, Türkiye için ayrıca kritiktir; ancak Zorunlu Deprem Sigortası (DASK) sınırlı teminat sunar. Ek teminat ile konutun gerçek değeri arasındaki fark kapatılmalıdır.',
          'Sigorta poliçeleri yılda bir gözden geçirilmelidir. Ev değişikliği, yeni araç, çocuk sahibi olmak veya gelir artışı; teminat ihtiyacını değiştirir. Güncellenmeyen poliçe, ihtiyaç duyulan anda yetersiz kalabilir. Sigorta, bir kez yapılıp unutulacak bir işlem değildir.',
        ],
      },
      {
        type: 'table',
        title: 'Sigorta öncelikleri',
        columns: [
          { key: 'sigorta', label: 'Sigorta' },
          { key: 'kime', label: 'Kime gerekli' },
          { key: 'temel', label: 'Temel teminat' },
        ],
        rows: [
          { sigorta: 'Hayat', kime: 'Gelir bağımlısı aile', temel: 'Borç + gelir açığı' },
          { sigorta: 'Sağlık', kime: 'Herkese', temel: 'Yatarak tedavi, büyük ameliyat' },
          { sigorta: 'Konut', kime: 'Mülk sahibi/kiracı', temel: 'Yangın, su, deprem' },
          { sigorta: 'Kasko', kime: 'Araç sahibi', temel: 'Çarpışma, hırsızlık' },
          { sigorta: 'Ferdi kaza', kime: 'Riskli iş/aktif yaşam', temel: 'Sakatlık, ölüm' },
        ],
        note: 'Prim, beklenen hasarın çok altında kalıyorsa yetersiz; çok üstündeyse gereksiz olabilir.',
      },
    ],
  },

  {
    id: 'kredi-borc',
    title: 'Kredi ve Borç Yönetimi',
    kicker: 'Faiz · Vade · Erken kapama',
    intro:
      'Borç, gelecekteki gelirin bugünden harcanmasıdır. Doğru kullanılırsa kaldıraç, yanlış kullanılırsa pranga olur.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Kredi maliyeti, yalnızca faiz oranı değildir. Dosya masrafı, sigorta, vergi ve erken kapama cezası; toplam maliyeti değiştirir. Yıllık maliyet oranı (YMK) veya efektif faiz, karşılaştırma için daha doğru bir ölçüdür. "Aylık %2" gibi ifadeler, yıllık bileşik etkiyle çok daha yüksek bir maliyete dönüşebilir.',
          'Vade uzadıkça aylık taksit düşer ama toplam faiz artar. Kısa vade, toplam maliyeti azaltır ama nakit akışını zorlar. Doğru vade, borcun gelirle oranına ve acil durum fonuna göre seçilir. Aylık taksit, gelirin belirli bir yüzdesini (örneğin %30-35) geçmemelidir.',
          'Erken kapama, borcun kalan anaparasını ödeyerek faiz yükünü azaltmaktır. Bazı kredilerde erken kapama cezası vardır; bu ceza, tasarruf edilen faizden küçükse mantıklıdır. Hesaplama yapılmadan "erken kapatayım" kararı verilmemelidir.',
          'Yüksek faizli borç (kredi kartı, ihtiyaç kredisi) ile düşük faizli borç (konut kredisi) aynı öncelikte değildir. Önce yüksek faizli borç kapatılır; çünkü bu, garantili bir getiridir. %50 faizli borcu kapatmak, %50 getirili bir yatırımdan daha güvenilirdir.',
          'Borç psikolojisi, matematik kadar önemlidir. Borç stresi, karar kalitesini düşürür ve panik harcamaya yol açabilir. Borçları listelemek, önceliklendirmek ve otomatik ödeme kurmak; belirsizliği azaltır. Borç yönetimi, bir ayıplama değil, bir planlama meselesidir.',
        ],
      },
      {
        type: 'cards',
        title: 'Dört borç kuralı',
        columns: 2,
        items: [
          { icon: 'Percent', title: 'Toplam maliyet', body: 'Faiz + masraf + sigorta. Efektif faize bak.' },
          { icon: 'Calendar', title: 'Vade', body: 'Uzun vade düşük taksit, yüksek toplam faiz. Nakit akışına göre.' },
          { icon: 'Scissors', title: 'Erken kapama', body: 'Ceza < tasarruf ise mantıklı. Hesapla.' },
          { icon: 'Flame', title: 'Yüksek faiz önce', body: 'Kredi kartı > ihtiyaç > konut. Garantili getiri.' },
        ],
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'Kredi kartı tuzağı',
        body:
          'Asgari ödeme, borcun ana parasını neredeyse hiç azaltmaz; faiz işlemeye devam eder. Aylık yüksek faiz, yıllık bileşikte çok daha büyük bir yüke dönüşür. Kredi kartı bir ödeme aracıdır, borçlanma aracı değil. Limitini gelirinle değil, ödeyebileceğin tutarla sınırla.',
      },
    ],
  },

  {
    id: 'davranissal-finans',
    title: 'Davranışsal Finans: Kendi Düşmanın',
    kicker: 'Önyargı · Panik · Disiplin',
    intro:
      'Piyasayı yenmek zor, kendini yenmek daha zordur. Yatırım hatalarının çoğu matematik değil, psikoloji kaynaklıdır.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Kayıptan kaçınma (loss aversion), aynı tutardaki kaybın, kazançtan daha güçlü hissedilmesidir. Bu yüzden yatırımcı, zarardaki pozisyonu satmakta gecikir; "nasılsa düzelir" diye bekler. Oysa zararı kabul etmek, sermayeyi korumanın parçasıdır.',
          'Sürü psikolojisi (herding), herkesin aldığını alma eğilimidir. Fiyat yükselirken giriş, düşerken panik satışı; tipik bir döngüdür. Kalabalık, her zaman doğru değildir. Yatırım kararı, başkalarının davranışına değil, kendi planına dayanmalıdır.',
          'Aşırı güven (overconfidence), özellikle birkaç başarılı işlemden sonra ortaya çıkar. Kişi, "piyasayı çözdüm" hissine kapılır ve riski artırır. Oysa kısa vadeli başarı, beceriden çok şans olabilir. Doğru tepki, riski artırmak değil, süreci gözden geçirmektir.',
          'Doğrulama önyargısı (confirmation bias), yalnızca kendi görüşünü destekleyen bilgiyi arama eğilimidir. Bu, yatırım tezini körleştirir. Karşıt görüşleri okumak, tezi çürütmeye çalışmak; daha sağlıklı karar üretir. "Haklı çıkmak" değil, "doğru karar vermek" hedef olmalıdır.',
          'Disiplin, bu önyargılara karşı en iyi savunmadır. Önceden yazılmış bir yatırım planı, otomatik katkı, yeniden dengeleme takvimi ve "panik satışı yapmayacağım" kuralı; duygusal kararları azaltır. Sistem, iradeyi destekler. İrade tükendiğinde sistem devreye girer.',
        ],
      },
      {
        type: 'table',
        title: 'Yaygın önyargılar',
        columns: [
          { key: 'onyargi', label: 'Önyargı' },
          { key: 'belirti', label: 'Belirti' },
          { key: 'cozum', label: 'Çözüm' },
        ],
        rows: [
          { onyargi: 'Kayıptan kaçınma', belirti: 'Zararı kesememek', cozum: 'Önceden stop-loss planı' },
          { onyargi: 'Sürü psikolojisi', belirti: 'Popüler olana atlamak', cozum: 'Kendi planına bağlı kal' },
          { onyargi: 'Aşırı güven', belirti: 'Risk artırma', cozum: 'Süreç ve olasılık gözden geçir' },
          { onyargi: 'Doğrulama', belirti: 'Karşıt görüş okumamak', cozum: 'Tezi çürütmeye çalış' },
          { onyargi: 'Anlık tatmin', belirti: 'Sık işlem', cozum: 'Otomatik ve uzun vade' },
        ],
        note: 'Önyargıları yok etmek mümkün değil; ama sistemle etkisini azaltmak mümkün.',
      },
    ],
  },

  {
    id: 'alternatif-yatirim',
    title: 'Alternatif Yatırımlar ve Riskleri',
    kicker: 'Girişim · Kripto · Koleksiyon',
    intro:
      'Alternatif yatırım, ana akımın dışındaki araçlardır. Yüksek getiri vaadi, çoğu zaman yüksek belirsizlik ve düşük likiditeyle birlikte gelir.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Girişim (startup) yatırımı, yüksek riskli ve düşük likiditeli bir alandır. Melek yatırımcılık veya girişim sermayesi fonları, portföyün küçük bir diliminde (örneğin %5) tutulmalıdır. Çoğu girişim başarısız olur; getiri, az sayıda büyük kazançtan gelir. Bu, tek bir şirkete yatırım yapmakla aynı şey değildir.',
          'Kripto varlıklar, yüksek oynaklık ve düzenleme belirsizliği taşır. Teknoloji ve benimseme potansiyeli gerçek olabilir; ancak fiyat hareketleri, spekülasyon ve likidite krizleriyle sertleşebilir. Portföyün tamamını kriptoya yüklemek, yatırım değil bahis olur. Cüzdan güvenliği (özel anahtar, soğuk cüzdan) ayrı bir uzmanlık gerektirir.',
          'Koleksiyon (saat, sanat, kart, araba), "tutku yatırımı" olarak görülür. Ancak likidite düşüktür, işlem maliyeti yüksektir ve değerleme özneldir. Koleksiyon, önce keyif, sonra yatırım olmalıdır. Değer artışı garanti değildir; saklama, sigorta ve bakım maliyeti hesaba katılmalıdır.',
          'Özel borç (private debt) ve gayrimenkul fonları, kurumsal yatırımcılar için yaygındır; bireysel yatırımcı için erişim ve şeffaflık sınırlı olabilir. Yüksek getiri, genellikle yüksek kaldıraç veya düşük likiditeyle açıklanır. Bu riskler, tanıtım materyalinde her zaman öne çıkmaz.',
          'Alternatif yatırımın doğru kullanımı, çeşitlendirmenin küçük bir parçası olarak ve kaybetmeyi göze alabileceğin tutarla sınırlıdır. Ana birikim, likit ve şeffaf araçlarda kalmalıdır. "Bu sefer farklı" cümlesi, finans tarihinin en pahalı cümlelerinden biridir.',
        ],
      },
      {
        type: 'cards',
        title: 'Dört soru',
        columns: 2,
        items: [
          { icon: 'HelpCircle', title: 'Anlıyor muyum?', body: 'Getiri nereden geliyor? Açıklayamıyorsan, yatırım değil spekülasyon.' },
          { icon: 'Droplets', title: 'Likidite?', body: 'Ne zaman nakde çevirebilirim? Acil durumda satabilir miyim?' },
          { icon: 'Scale', title: 'Risk?', body: 'Kaybetmeyi göze alabileceğim tutar mı? Portföyün yüzde kaçı?' },
          { icon: 'Shield', title: 'Saklama?', body: 'Cüzdan, sigorta, vergi, dolandırıcılık. Güvenlik ayrı uzmanlık.' },
        ],
      },
    ],
  },

  {
    id: 'finansal-bagimsizlik',
    title: 'Finansal Bağımsızlık: Gerçek ve Efsane',
    kicker: 'Özgürlük · Yeterlilik · Denge',
    intro:
      'Finansal bağımsızlık, çalışmamak değil, çalışmayı seçebilmektir. Ancak "erken emeklilik" anlatısı, çoğu zaman eksik bir hesaptır.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Finansal bağımsızlık, pasif gelirin zorunlu giderleri karşılamasıdır. Klasik kural: yıllık giderin 25 katı birikim (yüzde 4 çekim kuralı). Bu kural, uzun vadeli getiri ve enflasyon varsayımlarına dayanır; yüksek enflasyon ve düşük getiri ortamında daha muhafazakâr bir oran (yüzde 3 veya daha az) gerekebilir.',
          'Yüzde 4 kuralı, ABD verilerine dayanan tarihsel bir gözlemdir; her ülke ve dönem için geçerli değildir. Yüksek enflasyon, vergi ve sağlık maliyetleri, gerçek çekim oranını düşürür. Bu yüzden kural, bir başlangıç noktası olarak alınmalı, kişisel koşullarla uyarlanmalıdır.',
          'Erken emeklilik (FIRE), yüksek tasarruf oranı ve düşük giderle mümkün olabilir; ancak sosyal izolasyon, sağlık güvencesi ve anlam kaybı gibi psikolojik boyutlar sıklıkla göz ardı edilir. Çalışmamak, herkes için mutluluk getirmez. Amaç, "çalışmama" değil, "seçme özgürlüğü" olmalıdır.',
          'Finansal özgürlük, gider kontrolüyle başlar. Gelir artışı, gider artışıyla birlikte gidiyorsa, tasarruf oranı değişmez. Yaşam tarzı enflasyonu (lifestyle inflation), en yaygın tuzaktır. Her zam, harcamaya değil, birikime yönlendirilirse, özgürlük hızlanır.',
          'Son ilke, denge ve anlamdır. Finans, hayatın amacı değil, aracıdır. Sağlık, ilişkiler, öğrenme ve üretkenlik olmadan birikim, boş bir sayıdır. Finansal plan, "kaç para?" sorusundan çok, "nasıl bir hayat?" sorusuna hizmet etmelidir.',
        ],
      },
      {
        type: 'table',
        title: 'Özgürlük merdiveni',
        columns: [
          { key: 'asama', label: 'Aşama' },
          { key: 'tanim', label: 'Tanım' },
          { key: 'odak', label: 'Odak' },
        ],
        rows: [
          { asama: '1 · Güvence', tanim: 'Acil fon + borç kontrolü', odak: 'Nakit akışı' },
          { asama: '2 · Esneklik', tanim: '6-12 ay gideri birikim', odak: 'İş seçme özgürlüğü' },
          { asama: '3 · Yarı bağımsızlık', tanim: 'Pasif gelir giderin yarısı', odak: 'Risk azaltma' },
          { asama: '4 · Bağımsızlık', tanim: 'Pasif gelir gideri karşılar', odak: 'Seçim özgürlüğü' },
        ],
        note: 'Her aşama, bir öncekinin üzerine kurulur; atlamak kırılganlık yaratır.',
      },
      {
        type: 'callout',
        tone: 'info',
        title: 'Sayı değil, sistem',
        body:
          'Finansal bağımsızlık, tek bir büyük hedef değil, günlük kararların toplamıdır. Tasarruf oranı, gider disiplini, otomatik yatırım ve düşük maliyet; sihirli bir formülden daha güvenilirdir. Zenginlik, sessizce birikir.',
      },
    ],
  },
]
