export const finansParts23 = [
  {
    id: 'nakit-akisi-yonetimi',
    title: 'Nakit Akışı: Paranın Zaman Çizelgesi',
    kicker: 'Akış · Zamanlama · Tampon',
    intro:
      'Kâr, bir muhasebe kavramıdır; nakit ise hayatta kalmaktır. İflas eden işletmelerin çoğu kârsız değil, nakit sıkıntısındadır. Bu bölüm, akışı yönetmeyi anlatır.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Nakit akışı, belirli bir dönemde giren ve çıkan paranın zaman çizelgesidir. Gelir bir tutardır; nakit akışı ise o tutarın ne zaman elde olduğudur. Bu ayrım, bireysel bütçede de kritiktir. Aylık gelir düzenli, giderler ise dalgalı olabilir. Bu yüzden akış, bir zamanlama meselesidir. Zamanlama, konfordan önce gelir.',
          'İlk kavram, giriş ve çıkışın eşleşmesidir. Gelir, giderden önce mi sonra mı geliyor? Bir kira ödemesi, maaştan önce geliyorsa, bir tampon gerekir. Bu yüzden zaman çizelgesi, bir takvim gibi okunmalıdır. Takvim, akışın haritasıdır.',
          'İkinci kavram, düzenli ve düzensiz gelirdir. Maaş düzenlidir; serbest çalışma geliri dalgalıdır. Dalgalı gelirde, ortalama değil, en düşük ay esas alınmalıdır. Muhafazakâr plan, sürprizi önler. Bu yüzden plan, kötü senaryoya göre yapılmalıdır.',
          'Üçüncü kavram, mevsimselliktir. Bazı giderler mevsimseldir: kışın ısınma, yazın tatil, eylülde okul. Bu yüzden yıllık akış, mevsimsel olarak planlanmalıdır. Mevsimsel plan, ani yükü dengeler. Denge, akışın temelidir.',
          'Dördüncü kavram, tampondur. Bir nakit tamponu, zamanlama bozukluklarını yumuşatır. Bu tampon, acil fondan farklıdır; daha küçük ve daha likittir. Bu yüzden tampon, köprü işlevi görür. Köprü, akışın sürekliliğini sağlar.',
          'Beşinci kavram, ödeme önceliğidir. Zorunlu ödemeler — kira, fatura, kredi — önce gelir. İsteğe bağlı giderler, sonra planlanır. Bu yüzden öncelik, akışı disipline eder. Disiplin, gecikmeyi önler.',
          'Altıncı kavram, otomatik transferdir. Gelir geldiğinde, belirli bir tutar otomatik olarak tasarrufa veya borca aktarılmalıdır. Bu, iradeye bırakılmamalıdır. Bu yüzden otomasyon, disiplini kolaylaştırır. Kolaylık, sürekliliği getirir.',
          'Yedinci kavram, borç takvimidir. Kredi taksitleri, farklı günlerde ödeniyorsa, akış karmaşıklaşır. Bu yüzden ödeme günleri, gelirle uyumlu hâle getirilmelidir. Uyum, gecikme riskini azaltır. Takvim, borcun dostudur.',
          'Sekizinci kavram, öngörüdür. Gelecek üç ay, altı ay ve bir yıl için akış tahmini yapılmalıdır. Tahmin, sürprizi azaltır. Bu yüzden öngörü, akışın görünmez parçasıdır. Görünmeyen, yönetilemez.',
          'Dokuzuncu kavram, esnekliktir. Akış planı, katı değildir. Beklenmeyen gelir veya gider, planı değiştirir. Bu yüzden plan, bir miktar esneklik içermelidir. Esneklik, krizlere dayanıklılık sağlar.',
          'Onuncu kavram, ölçümdür. Akış, düzenli olarak izlenmelidir. Aylık bir kontrol, sapmayı gösterir. Ölçülmeyen akış, kaybolur. Bu yüzden takip, akışın temelidir.',
          'Sonuçta nakit akışı, akış, zamanlama ve tamponun birleşimidir. Kâr değil, nakit hayatta tutar. Takvimi kur, tamponu koru ve otomatikleştir. İyi akış, iyi bir zamanlamanın ürünüdür.',
        ],
      },
      {
        type: 'table',
        title: 'Akış kavramları',
        columns: [
          { key: 'kavram', label: 'Kavram' },
          { key: 'islev', label: 'İşlev' },
          { key: 'risk', label: 'Risk' },
        ],
        rows: [
          { kavram: 'Zamanlama', islev: 'Giriş-çıkış eşleşmesi', risk: 'Boşluk' },
          { kavram: 'Düzensiz gelir', islev: 'En düşük ay', risk: 'İyimserlik' },
          { kavram: 'Mevsimsellik', islev: 'Yıllık denge', risk: 'Ani yük' },
          { kavram: 'Tampon', islev: 'Köprü', risk: 'Sıkışma' },
          { kavram: 'Otomasyon', islev: 'Disiplin', risk: 'Unutma' },
        ],
        note: 'Kâr bir muhasebe kavramıdır, nakit ise hayatta kalmak; zamanlama ve tampon belirleyicidir.',
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'En düşük ay',
        body: 'Dalgalı gelirde planı ortalama değil, en düşük aya göre yapın. Muhafazakâr plan, iyi ayda birikim, kötü ayda rahatlık sağlar.',
      },
    ],
  },

  {
    id: 'emeklilik-planlama-ileri',
    title: 'Emeklilik Planlaması: Bileşik Faizin Sabrı',
    kicker: 'Süre · Katkı · Bileşik',
    intro:
      'Emeklilik, bir yaş değil, bir birikim hedefidir. Ve birikim, zamana duyarlıdır. Erken başlayan, geç başlayandan çok daha az ödeyerek aynı sonuca ulaşır.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Emeklilik planlaması, çalışma hayatı boyunca bir gelir güvencesi oluşturmaktır. Ancak bu, sadece emeklilik yaşına yaklaşınca düşünülecek bir konu değildir. Ne kadar erken başlanırsa, bileşik faizin etkisi o kadar büyür. Bu yüzden emeklilik, bir zaman meselesidir. Ve zaman, en güçlü yatırım aracıdır.',
          'İlk kavram, bileşik faizdir. Kazanç, anaparaya eklenir ve sonraki dönemde birlikte büyür. Bu, kar topu etkisi yaratır. Kısa vadede fark küçük görünür; uzun vadede fark devasa olur. Bu yüzden zaman, getiriden daha önemli olabilir. Erken başlangıç, en büyük avantajdır.',
          'İkinci kavram, düzenli katkıdır. Aylık küçük bir tutar, yıllar içinde büyük bir birikime dönüşür. Düzenli katkı, piyasa zamanlamasından daha güvenilirdir. Bu yüzden otomatik katkı, disiplini sağlar. Küçük ve düzenli, büyük ve seyrekten iyidir.',
          'Üçüncü kavram, risk dengesidir. Genç yaşta daha yüksek risk alınabilir; çünkü toparlanma süresi uzundur. Emekliliğe yaklaştıkça risk azaltılmalıdır. Bu yüzden portföy, yaşa göre kaymalıdır. Kayma, güvenliğin temelidir.',
          'Dördüncü kavram, enflasyondur. Emeklilik birikimi, enflasyonla erimemelidir. Bu yüzden reel getiri hedeflenmelidir. Nominal getiri yanıltıcıdır. Reel getiri, gerçek satın alma gücünü gösterir. Bu yüzden hesap, reel yapılmalıdır.',
          'Beşinci kavram, yaşam süresidir. İnsanlar daha uzun yaşıyor. Bu yüzden emeklilik birikimi, daha uzun bir dönemi kapsamalıdır. Kısa hesap, yetersiz birikim demektir. Uzun vadeli hesap, gerçekçi bir plandır.',
          'Altıncı kavram, gelir kaynaklarıdır. Emeklilik geliri, tek bir kaynağa bağlı olmamalıdır. Emekli maaşı, bireysel birikim ve diğer gelirler; hepsi bir bütün oluşturur. Bu yüzden çeşitlilik, emeklilik güvencesidir.',
          'Yedinci kavram, sağlık giderleridir. Emeklilikte sağlık giderleri artabilir. Bu yüzden sağlık sigortası ve bir sağlık fonu, planın parçası olmalıdır. Sağlık, en büyük belirsizliktir. Plan, belirsizliği azaltır.',
          'Sekizinci kavram, vergi avantajıdır. Bazı emeklilik araçları, vergi avantajı sunar. Bu, uzun vadede ciddi bir fark yaratır. Bu yüzden araç seçimi, vergiyle birlikte değerlendirilmelidir. Avantaj, getiriyi büyütür.',
          'Dokuzuncu kavram, esnekliktir. Emeklilik planı, katı değildir. İş değişikliği, gelir değişimi ve hayat koşulları planı etkiler. Bu yüzden plan, düzenli gözden geçirilmelidir. Esneklik, sürdürülebilirliğin temelidir.',
          'Onuncu kavram, sabırdır. Emeklilik, kısa vadeli bir yarış değildir. Piyasa dalgalanmaları, uzun vadede önemsizleşir. Bu yüzden sabır, en önemli yatırımcı özelliğidir. Sabır, bileşik faizin yakıtıdır.',
          'Sonuçta emeklilik planlaması, süre, katkı ve bileşiğin birleşimidir. Bir yaş değil, bir birikim hedefidir. Erken başla, düzenli katkı yap ve sabırlı ol. İyi emeklilik, iyi bir sabrın ürünüdür.',
        ],
      },
      {
        type: 'table',
        title: 'Emeklilik ilkeleri',
        columns: [
          { key: 'ilke', label: 'İlke' },
          { key: 'uygulama', label: 'Uygulama' },
          { key: 'risk', label: 'İhmal' },
        ],
        rows: [
          { ilke: 'Bileşik faiz', uygulama: 'Erken başla', risk: 'Geç kalma' },
          { ilke: 'Düzenli katkı', uygulama: 'Otomatik', risk: 'Düzensizlik' },
          { ilke: 'Risk dengesi', uygulama: 'Yaşa göre', risk: 'Aşırı risk' },
          { ilke: 'Reel getiri', uygulama: 'Enflasyon', risk: 'Erime' },
          { ilke: 'Çeşitlilik', uygulama: 'Çok kaynak', risk: 'Tek bağımlılık' },
        ],
        note: 'Emeklilik bir yaş değil birikim hedefidir; zaman ve bileşik faiz en güçlü araçtır.',
      },
      {
        type: 'callout',
        tone: 'info',
        title: 'Erken başlangıç',
        body: 'On yıl erken başlamak, aynı sonuca çok daha az katkıyla ulaşmayı sağlayabilir. Bileşik faiz, zamanla birlikte en güçlü yatırım aracına dönüşür.',
      },
    ],
  },

  {
    id: 'maas-pazarligi',
    title: 'Maaş Pazarlığı: Değeri Konuşmak',
    kicker: 'Araştırma · Aralık · Çerçeve',
    intro:
      'Maaş pazarlığı, bir talep değil, bir değer konuşmasıdır. Ve değer, veriyle konuşulur.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Maaş pazarlığı, iş teklifi veya performans değerlendirmesi sırasında ücreti müzakere etmektir. Ancak bu, bir çatışma değil, bir anlaşmadır. İki taraf da bir değer alışverişi yapar. Bu yüzden pazarlık, saygı ve veriyle yapılmalıdır. Duygusal pazarlık, genellikle kaybettirir.',
          'İlk adım, piyasa araştırmasıdır. Aynı rol, sektör ve deneyim için piyasa aralığı bilinmelidir. Bu bilgi, pazarlığın temelidir. Verisiz talep, ikna edici değildir. Bu yüzden araştırma, ilk yatırımdır.',
          'İkinci adım, kendi değerinizi kanıtlamaktır. Ölçülebilir katkılar, pazarlık gücüdür. Bir proje, bir sonuç veya bir tasarruf; hepsi somut değerdir. Bu yüzden kanıt, talebi güçlendirir. Kanıtsız talep, zayıf kalır.',
          'Üçüncü adım, aralık belirlemektir. Tek bir sayı yerine bir aralık söylemek, müzakere alanı bırakır. Aralığın alt sınırı, kabul edilebilir minimumdur. Bu yüzden aralık, stratejik bir araçtır. Aralık, esneklik sağlar.',
          'Dördüncü adım, toplam paketi görmektir. Maaş, tek unsur değildir. Prim, yan haklar, izin ve esneklik; hepsi paketin parçasıdır. Bu yüzden pazarlık, toplam değer üzerinden yapılmalıdır. Paket, maaştan daha geniş olabilir.',
          'Beşinci adım, çerçeve kurmaktır. Talebi, bir değer ifadesiyle çerçevelemek gerekir. “Bu rakamı istiyorum” yerine “piyasa ve katkım bu aralığı gösteriyor” demek daha etkilidir. Bu yüzden çerçeve, ikna edicidir. Çerçeve, talebi meşrulaştırır.',
          'Altıncı adım, dinlemektir. Pazarlık, bir monolog değildir. Karşı tarafın kısıtlarını ve önceliklerini dinlemek, ortak çözüm yaratır. Bu yüzden dinleme, pazarlığın temelidir. İyi dinleyici, iyi anlaşma yapar.',
          'Yedinci adım, sessizliği kullanmaktır. Bir teklif sunulduğunda, hemen cevap vermek gerekmez. Kısa bir sessizlik, düşünme ve karşı tarafı konuşma alanı açar. Bu yüzden sessizlik, bir araçtır. Acele, değeri düşürür.',
          'Sekizinci adım, alternatifi bilmektir. Bir B planı, pazarlık gücünü artırır. Alternatifi olan kişi, daha sakin müzakere eder. Bu yüzden alternatif, güvenin kaynağıdır. Güven, pazarlığın temelidir.',
          'Dokuzuncu adım, yazılı hâle getirmektir. Sözlü anlaşma, unutulabilir. Bu yüzden anlaşma, yazılı olmalıdır. Yazılı kayıt, güven sağlar. Ve güven, uzun vadeli ilişkinin temelidir.',
          'Onuncu adım, ilişkiyi korumaktır. Pazarlık, bir kerelik bir oyun değildir. Aynı kişilerle tekrar çalışılabilir. Bu yüzden ilişki, kısa vadeli kazançtan önemlidir. Saygılı pazarlık, uzun vadeli kazanç sağlar.',
          'Sonuçta maaş pazarlığı, araştırma, aralık ve çerçevenin birleşimidir. Talep değil, değer konuşmasıdır. Veriyi topla, kanıtı göster ve saygılı ol. İyi pazarlık, iyi bir değer ifadesidir.',
        ],
      },
      {
        type: 'table',
        title: 'Pazarlık adımları',
        columns: [
          { key: 'adim', label: 'Adım' },
          { key: 'eylem', label: 'Eylem' },
          { key: 'etki', label: 'Etki' },
        ],
        rows: [
          { adim: 'Araştırma', eylem: 'Piyasa aralığı', etki: 'Temel' },
          { adim: 'Kanıt', eylem: 'Ölçülebilir katkı', etki: 'Güç' },
          { adim: 'Aralık', eylem: 'Alt-üst sınır', etki: 'Esneklik' },
          { adim: 'Paket', eylem: 'Yan haklar', etki: 'Değer' },
          { adim: 'Çerçeve', eylem: 'Değer ifadesi', etki: 'İkna' },
        ],
        note: 'Maaş pazarlığı talep değil değer konuşmasıdır; araştırma ve kanıt belirleyicidir.',
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'Toplam paket',
        body: 'Sadece maaşı değil, prim, izin, esneklik ve yan hakları da değerlendirin. Toplam paket, bazen daha yüksek maaştan daha değerli olabilir.',
      },
    ],
  },

  {
    id: 'isten-cikarilma',
    title: 'İşten Çıkarılma: Kriz Planı',
    kicker: 'Hazırlık · Hak · Yeniden',
    intro:
      'İşten çıkarılma, bir başarısızlık değil, bir geçiştir. Ancak geçiş, hazırlıklı olana daha kolay gelir.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'İşten çıkarılma, bir iş ilişkisinin işveren tarafından sona erdirilmesidir. Bu, genellikle ekonomik, yapısal veya performans nedenleriyle olur. Ancak neden ne olursa olsun, duygusal bir sarsıntı yaratır. Bu yüzden süreç, hem duygusal hem pratik bir yönetim gerektirir. Hazırlıklı olan, daha hızlı toparlanır.',
          'İlk adım, sakinliktir. İlk tepki genellikle öfke veya panik olur. Ancak karar, sakin bir zihinle verilmelidir. Bu yüzden kısa bir mola, iyi bir başlangıçtır. Sakinlik, doğru adımın temelidir.',
          'İkinci adım, hakların bilinmesidir. Kıdem, ihbar ve izin gibi yasal haklar vardır. Bu yüzden sözleşme ve mevzuat incelenmelidir. Haklar bilinmezse, kaybedilir. Bu yüzden bilgi, korumanın temelidir.',
          'Üçüncü adım, mali hazırlıktır. İşsizlik dönemi, gelir kaybı demektir. Bu yüzden acil fon, bu sürecin en büyük kalkanıdır. Fon yoksa, panik kararlar alınır. Bu yüzden acil fon, kariyer güvencesidir.',
          'Dördüncü adım, gider kısıtlamasıdır. Gelir azalınca, gider de ayarlanmalıdır. İsteğe bağlı giderler geçici olarak kısılabilir. Bu yüzden esnek bütçe, krizin yönetim aracıdır. Esneklik, dayanıklılık sağlar.',
          'Beşinci adım, ağın harekete geçirilmesidir. İş fırsatları, çoğu zaman tanıdıklardan gelir. Bu yüzden ağ, kriz anında aktive edilmelidir. Ancak ağ, krizde değil, önceden kurulur. Bu yüzden sürekli ağ, kriz sigortasıdır.',
          'Altıncı adım, beceri güncellemesidir. İşsizlik dönemi, öğrenme için bir fırsattır. Bir kurs, bir sertifika veya bir proje; hepsi değer katar. Bu yüzden öğrenme, boşluğu fırsata çevirir. Fırsat, hazırlıklıya gelir.',
          'Yedinci adım, hikâyedir. İşten çıkarılma, mülakatta açıklanmalıdır. Ancak suçlama değil, öğrenme ve ilerleme çerçevesinde. Bu yüzden hikâye, güven yaratmalıdır. İyi hikâye, geçmişi güçlü kılar.',
          'Sekizinci adım, yasal destektir. Haklar konusunda bir avukat veya danışman, gerekli olabilir. Bu yüzden uzman desteği, bir yatırımdır. Destek, hakkı korur.',
          'Dokuzuncu adım, psikolojik destektir. İş kaybı, kimlik ve öz değer üzerinde etki yaratabilir. Bu yüzden destek almak, bir zayıflık değildir. Destek, toparlanmayı hızlandırır.',
          'Onuncu adım, yeniden başlamadır. İşsizlik, bir son değil, bir geçiştir. Yeni bir rol, yeni bir başlangıç olabilir. Bu yüzden umut, stratejik bir tutumdur. Umut, eylemi besler.',
          'Sonuçta işten çıkarılma, hazırlık, hak ve yeniden başlamanın birleşimidir. Bir başarısızlık değil, bir geçiştir. Sakin ol, hakkını bil ve yeniden başla. İyi geçiş, iyi bir hazırlığın ürünüdür.',
        ],
      },
      {
        type: 'table',
        title: 'Kriz planı',
        columns: [
          { key: 'adim', label: 'Adım' },
          { key: 'eylem', label: 'Eylem' },
          { key: 'risk', label: 'Risk' },
        ],
        rows: [
          { adim: 'Sakinlik', eylem: 'Mola', risk: 'Panik' },
          { adim: 'Haklar', eylem: 'Sözleşme', risk: 'Kayıp' },
          { adim: 'Mali', eylem: 'Acil fon', risk: 'Gelir şoku' },
          { adim: 'Ağ', eylem: 'Harekete geçir', risk: 'İzolasyon' },
          { adim: 'Hikâye', eylem: 'Öğrenme çerçevesi', risk: 'Suçlama' },
        ],
        note: 'İşten çıkarılma bir başarısızlık değil bir geçiştir; acil fon ve ağ en güçlü kalkandır.',
      },
      {
        type: 'callout',
        tone: 'info',
        title: 'Acil fon',
        body: 'Üç-altı aylık gideri karşılayan bir acil fon, iş kaybı döneminde panik kararları önler. Fon, kariyerin görünmez sigortasıdır.',
      },
    ],
  },

  {
    id: 'yan-gelir-modelleri',
    title: 'Yan Gelir: Risk ve Zaman Dengesi',
    kicker: 'Gelir · Zaman · Sürdürülebilirlik',
    intro:
      'Yan gelir, bir güvence ve bir fırsattır. Ancak yanlış kurulursa, ana işi ve sağlığı tüketir. Denge, yan gelirin temelidir.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Yan gelir, ana gelirin yanında ek gelir üretmektir. Amaç, finansal güvence, beceri gelişimi veya bir tutkunun gelire dönüşmesi olabilir. Ancak yan gelir, bedava değildir; zaman ve enerji ister. Bu yüzden yan gelir, bir denge meselesidir. Dengesiz yan gelir, ana geliri de tehdit eder.',
          'İlk model, beceri temellidir. Mevcut bir beceri, freelance veya danışmanlıkla gelire dönüşebilir. Bu model, düşük başlangıç maliyeti sunar. Ancak zaman, doğrudan harcanır. Bu yüzden beceri modeli, zaman-emek ilişkisine dayanır.',
          'İkinci model, içerik temellidir. Yazı, video veya kurs; bir kez üretilip defalarca satılabilir. Bu model, ölçeklenebilir. Ancak başlangıçta ciddi emek ister. Bu yüzden içerik modeli, sabır ister.',
          'Üçüncü model, yatırım temellidir. Sermaye, pasif gelir üretir. Bu model, zaman gerektirmez; ama sermaye gerektirir. Bu yüzden yatırım modeli, birikimle başlar.',
          'Dördüncü model, ticaret temellidir. Bir ürün alıp satmak, gelir üretir. Bu model, operasyonel emek ister. Bu yüzden ticaret modeli, süreç yönetimi gerektirir.',
          'Beşinci model, kiralama temellidir. Bir varlık — ev, araç veya ekipman — kiraya verilir. Bu model, sermaye ve yönetim ister. Bu yüzden kiralama modeli, varlık yönetimidir.',
          'Yan gelir ve zaman, ilişkilidir. Yan gelir, genellikle ana iş dışındaki saatlerde yapılır. Bu yüzden zaman yönetimi kritiktir. Aşırı yüklenme, tükenmişlik yaratır. Bu yüzden sınır, yan gelirin temelidir.',
          'Yan gelir ve enerji, ilişkilidir. Ana iş, enerjinin büyük kısmını tüketir. Yan gelir, kalan enerjiyle yapılır. Bu yüzden yan gelir, sürdürülebilir olmalıdır. Sürdürülemez yan gelir, kısa ömürlüdür.',
          'Yan gelir ve hukuk, ilişkilidir. Ana iş sözleşmesi, rekabet yasağı içerebilir. Yan gelir, bu sözleşmeyle çelişmemelidir. Bu yüzden sözleşme, dikkatle okunmalıdır. Yasal uyum, korumanın temelidir.',
          'Yan gelir ve vergi, ilişkilidir. Ek gelir, vergi beyanı gerektirebilir. Bu yüzden kayıt ve beyan, düzenli yapılmalıdır. Vergi, sürpriz olmamalıdır.',
          'Yan gelir ve ölçek, ilişkilidir. Bazı modeller zamanla büyür; bazıları sınırlıdır. Bu yüzden hedef, modele uygun olmalıdır. Ölçek, stratejik bir tercihtir.',
          'Sonuçta yan gelir, gelir, zaman ve sürdürülebilirliğin birleşimidir. Bir güvence ve bir fırsattır. Zamanı yönet, sınırı koru ve yasal ol. İyi yan gelir, iyi bir dengenin ürünüdür.',
        ],
      },
      {
        type: 'table',
        title: 'Yan gelir modelleri',
        columns: [
          { key: 'model', label: 'Model' },
          { key: 'gereksinim', label: 'Gereksinim' },
          { key: 'risk', label: 'Risk' },
        ],
        rows: [
          { model: 'Beceri', gereksinim: 'Zaman', risk: 'Tükenme' },
          { model: 'İçerik', gereksinim: 'Emek, sabır', risk: 'Yavaş başlangıç' },
          { model: 'Yatırım', gereksinim: 'Sermaye', risk: 'Piyasa' },
          { model: 'Ticaret', gereksinim: 'Operasyon', risk: 'Stok' },
          { model: 'Kiralama', gereksinim: 'Varlık', risk: 'Yönetim' },
        ],
        note: 'Yan gelir bedava değildir; zaman ve enerji dengesi sürdürülebilirliğin şartıdır.',
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'Rekabet yasağı',
        body: 'Ana iş sözleşmesi rekabet yasağı içerebilir. Yan gelir, bu sözleşmeyle çelişmemelidir; yasal uyum, uzun vadeli korumanın temelidir.',
      },
    ],
  },

  {
    id: 'finansal-okuryazarlik-plani',
    title: 'Finansal Okuryazarlık: Öğrenme Yolu',
    kicker: 'Bilgi · Pratik · Alışkanlık',
    intro:
      'Finansal okuryazarlık, bir ders değil, bir alışkanlıktır. Ve alışkanlık, küçük ve düzenli adımlarla kurulur.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Finansal okuryazarlık, para ile ilgili temel kavramları anlama ve karar verme becerisidir. Bütçe, faiz, risk ve getiri; bu kavramların temelidir. Ancak okuryazarlık, sadece bilgi değildir; davranıştır. Bilen ama uygulamayan kişi, okuryazar değildir. Bu yüzden okuryazarlık, bir eylem meselesidir.',
          'İlk adım, temel kavramlardır. Faiz, enflasyon, risk ve getiri; bu dört kavram, finansın temelidir. Bu kavramlar anlaşılmadan, ileri konular anlaşılmaz. Bu yüzden temel, sağlam olmalıdır. Temel, binanın zeminidir.',
          'İkinci adım, bütçe pratiğidir. Bütçe, okuryazarlığın ilk uygulamasıdır. Gelir ve gideri görmek, paranın nereye gittiğini gösterir. Bu yüzden bütçe, farkındalığın aracıdır. Farkındalık, değişimin başlangıcıdır.',
          'Üçüncü adım, borç bilgisidir. Borç, faiz ve geri ödeme; bir borcun üç bileşenidir. Borcun maliyeti, sadece anapara değildir. Bu yüzden borç, toplam maliyetle değerlendirilmelidir. Maliyet, kararın temelidir.',
          'Dördüncü adım, yatırım temelidir. Yatırım, risk ve getiri dengesidir. Yüksek getiri, yüksek risk demektir. Bu yüzden yatırım, beklentiyle değil, bilgiyle yapılmalıdır. Bilgi, riskin panzehiridir.',
          'Beşinci adım, sigorta bilgisidir. Sigorta, bir risk transferidir. Hangi riskler transfer edilmeli, hangileri taşınmalı? Bu soru, sigortanın temelidir. Bu yüzden sigorta, bilinçli bir seçimdir.',
          'Altıncı adım, vergi bilgisidir. Vergi, bir yükümlülüktür. Temel vergi bilgisi, sürprizi önler. Bu yüzden vergi, planlamanın parçasıdır. Planlama, cezadan korur.',
          'Yedinci adım, kaynak seçimidir. Bilgi, her yerden gelir; ama kalite değişir. Güvenilir kaynak, doğru bilgi sağlar. Bu yüzden kaynak, eleştirel seçilmelidir. Eleştiri, bilgi kirliliğinden korur.',
          'Sekizinci adım, pratik ve denemedir. Küçük tutarlarla deneme, öğrenmeyi hızlandırır. Gerçek deneyim, teoriden daha kalıcıdır. Bu yüzden pratik, okuryazarlığın kalbidir. Pratiksiz bilgi, kırılgandır.',
          'Dokuzuncu adım, alışkanlıktır. Aylık bütçe, düzenli tasarruf ve yıllık gözden geçirme; üç alışkanlık. Bu alışkanlıklar, zamanla otomatikleşir. Otomatikleşen alışkanlık, kalıcı değişim demektir.',
          'Onuncu adım, paylaşımdır. Öğrenilen bilgi, aile veya çevreyle paylaşıldığında pekişir. Paylaşım, anlamayı test eder. Bu yüzden öğretmek, en iyi öğrenme yöntemidir. Öğret, öğren.',
          'Sonuçta finansal okuryazarlık, bilgi, pratik ve alışkanlığın birleşimidir. Bir ders değil, bir yaşam becerisidir. Temelden başla, pratik yap ve alışkanlık kur. İyi okuryazarlık, iyi bir alışkanlığın ürünüdür.',
        ],
      },
      {
        type: 'table',
        title: 'Okuryazarlık yolu',
        columns: [
          { key: 'asama', label: 'Aşama' },
          { key: 'konu', label: 'Konu' },
          { key: 'cikti', label: 'Çıktı' },
        ],
        rows: [
          { asama: 'Temel', konu: 'Faiz, enflasyon', cikti: 'Kavrayış' },
          { asama: 'Bütçe', konu: 'Gelir-gider', cikti: 'Farkındalık' },
          { asama: 'Borç', konu: 'Maliyet', cikti: 'Kontrol' },
          { asama: 'Yatırım', konu: 'Risk-getiri', cikti: 'Karar' },
          { asama: 'Alışkanlık', konu: 'Düzenli pratik', cikti: 'Kalıcılık' },
        ],
        note: 'Finansal okuryazarlık bir ders değil alışkanlıktır; bilgi, pratik ve tekrar birlikte çalışır.',
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'Öğreterek öğren',
        body: 'Öğrendiğiniz bir kavramı birine anlatın. Anlatmak, anlamayı test eder ve boşlukları ortaya çıkarır. Öğretmek, en etkili öğrenme yöntemidir.',
      },
    ],
  },
]
