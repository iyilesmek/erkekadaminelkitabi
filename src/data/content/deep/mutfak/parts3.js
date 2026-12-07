export const mutfakParts3 = [
  {
    id: 'bicak-bilgisi',
    title: 'Bıçak Bilgisi: Çelik, Kesim, Bileme',
    kicker: 'Açı · Taş · Koruma',
    intro:
      'İyi bir bıçak, mutfağın en temel aletidir. Keskin bıçak hızlı, güvenli ve keyiflidir.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Bıçak çeliği, sertlik ve dayanıklılık dengesidir. Yüksek karbonlu çelik, keskinliği uzun tutar ama paslanabilir; paslanmaz çelik, bakımı kolaydır ama keskinliği daha çabuk kaybeder. Alman çeliği (X50CrMoV15) dayanıklı ve dengeli; Japon çeliği (VG-10, SG2) daha sert ve ince kesimlidir.',
          'Bıçak türleri işlevlere göre ayrılır: şef bıçağı (chef knife) çoğu işi görür; ekmek bıçağı dişli kenarıyla kabuğu keser; soyma bıçağı (paring) küçük işler için; fileto bıçağı et ve balık için. Tek bir iyi şef bıçağı, çoğu ev mutfağı için yeterlidir.',
          'Bileme (sharpening) ve düzeltme (honing) farklıdır. Honing, bıçağın kenarını düzeltir; düzenli kullanılır. Bileme, yeni bir kenar oluşturur; ayda bir veya ihtiyaçta yapılır. Honing çubuğu, körelmiş bıçağı keskinleştirmez; sadece geçici olarak düzeltir.',
          'Bileme açısı, çeliğe ve kullanıma göre değişir. Alman bıçaklar 15-20 derece, Japon bıçaklar 10-15 derece. Açıyı sabit tutmak, keskinliğin sırrıdır. Taş bileme (water stone) en iyi sonucu verir; elektrikli bileme, çok malzeme kaldırabilir. Acele eden, bıçağı bozar.',
          'Bakım: bıçağı bulaşık makinesine koyma; deterjan ve ısı çeliğe zarar verir. Kullandıktan sonra elde yıka ve hemen kurula. Kesme tahtası ahşap veya plastik olmalı; cam veya mermer, kenarı kör eder. Bıçağı çekmecede serbest bırakma; manyetik şerit veya kılıf kullan.',
        ],
      },
      {
        type: 'table',
        title: 'Bıçak ve işlev',
        columns: [
          { key: 'bicak', label: 'Bıçak' },
          { key: 'islev', label: 'İşlev' },
          { key: 'not', label: 'Not' },
        ],
        rows: [
          { bicak: 'Şef bıçağı', islev: 'Doğrama, dilimleme', not: 'Çoğu iş için yeterli' },
          { bicak: 'Ekmek bıçağı', islev: 'Kabuk, domates', not: 'Dişli kenar' },
          { bicak: 'Soyma bıçağı', islev: 'Küçük işler', not: 'Meyve, sebze' },
          { bicak: 'Fileto', islev: 'Et, balık', not: 'Esnek, ince' },
        ],
        note: 'Keskin bıçak güvenlidir; kör bıçak kayar ve keser.',
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'Bıçak güvenliği',
        body:
          'Bıçağı asla su dolu lavaboya bırakma; görünmez tehlike yaratır. Keserken parmaklarını içe kıvır (pençe pozisyonu), bıçağı kendinden uzağa sür. Bıçağı birine uzatırken sapı öne ver. Keskin bıçak, dikkatli kullanıldığında en güvenli alettir.',
      },
    ],
  },

  {
    id: 'stok-sos',
    title: 'Stok ve Sos Temelleri',
    kicker: 'Kemik · Sebze · Redüksiyon',
    intro:
      'İyi mutfak, iyi stokla başlar. Stok, yemeğin görünmez temelidir; sos ise karakteridir.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Stok, kemik, sebze ve aromatiklerin uzun süre kaynatılmasıyla elde edilen sıvıdır. Tavuk, dana ve balık stoğu en yaygındır. Kemik stoğu, kolajen sayesinde jelatinli ve dolgun olur. Sebze stoğu daha hafiftir; vejetaryen mutfak için temeldir.',
          'Stok yapımında sıcaklık ve süre önemlidir. Kaynama değil, hafif fokurdama (simmer) gerekir; hızlı kaynama, stoğu bulanıklaştırır. Tavuk stoğu 2-4 saat, dana stoğu 6-8 saat kaynatılır. Süre uzadıkça tat derinleşir ama fazla kaynatma acılık verebilir.',
          'Aromatikler (soğan, havuç, kereviz) stoğun temelidir. Soğan kabuğu, renk ve tat katar; ancak fazlası acılık yapabilir. Defne, karabiber ve kekik, aromayı tamamlar. Tuz, stokta az kullanılır; çünkü redüksiyonla yoğunlaşır.',
          'Sos temelleri: beyaz sos (beşamel), kahverengi sos (demi-glace), domates sosu ve emülsiyon soslar (mayonez, hollandaise). Her biri farklı bir teknik gerektirir. Beşamel, tereyağı + un + süt; kahverengi sos, kavrulmuş kemik + stok + redüksiyon.',
          'Redüksiyon, sıvının kaynatılarak yoğunlaştırılmasıdır. Tat yoğunlaşır, hacim azalır. Tuz dengesi, redüksiyon sonrası ayarlanmalıdır; erken tuzlama, aşırı tuzlu sos üretir. Redüksiyon, sabır işidir; acele, yanma ve acılık getirir.',
        ],
      },
      {
        type: 'cards',
        title: 'Dört temel',
        columns: 2,
        items: [
          { icon: 'Soup', title: 'Stok', body: 'Kemik + sebze + aromatik. Hafif fokurdama, uzun süre.' },
          { icon: 'Droplets', title: 'Beşamel', body: 'Tereyağı + un + süt. Beyaz sos temeli.' },
          { icon: 'Flame', title: 'Demi-glace', body: 'Kavrulmuş kemik + stok + redüksiyon. Kahverengi temel.' },
          { icon: 'Timer', title: 'Redüksiyon', body: 'Yoğunlaştır, tuzu sonra ayarla. Sabır işi.' },
        ],
      },
    ],
  },

  {
    id: 'baharat-haritasi',
    title: 'Baharat Haritası',
    kicker: 'Sıcak · Tatlı · Toprak',
    intro:
      'Baharat, yemeğin aksanıdır. Doğru baharat, malzemeyi değiştirmeden karakteri değiştirir.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Baharatlar üç ana gruba ayrılır: sıcak (karabiber, pul biber, zencefil), tatlı (tarçın, karanfil, vanilya) ve toprak (kimyon, kişniş, zerdeçal). Her grup, farklı yemeklerle uyumludur. Sıcak baharatlar et ve çorba; tatlı baharatlar tatlı ve içecek; toprak baharatlar baklagil ve kök sebze ile iyi gider.',
          'Kavurma (blooming), baharatın aromasını açar. Baharatı yağda kısa süre kavurmak, uçucu yağları serbest bırakır. Ancak yüksek ateşte yanar ve acılaşır. Kavurma, düşük-orta ateşte ve kısa süre yapılmalıdır.',
          'Tazelik, baharatın en önemli özelliğidir. Öğütülmüş baharat, bütün baharata göre daha hızlı aroma kaybeder. Bütün baharatı kullanmadan önce öğütmek, en iyi sonucu verir. Baharatları serin, karanlık ve kuru yerde sakla; buzdolabı nem yapabilir.',
          'Denge, baharatın sırrıdır. Tuz, acı, ekşi ve tatlı arasında denge kurulur. Fazla baharat, yemeğin ana malzemesini bastırır. Az baharat, yemeği sıradan bırakır. Tadarak ayarlamak, tarife körü körüne uymaktan daha güvenilirdir.',
          'Kültürel eşleşmeler: kimyon + kişniş (Orta Doğu), zencefil + sarımsak (Asya), kekik + biberiye (Akdeniz), tarçın + karanfil (tatlı ve sıcak içecek). Bu eşleşmeler, yeni tariflerde güvenli bir başlangıç noktasıdır. Ancak kuralları kırmak, yeni lezzetler üretir.',
        ],
      },
      {
        type: 'table',
        title: 'Baharat eşleşmeleri',
        columns: [
          { key: 'baharat', label: 'Baharat' },
          { key: 'uyum', label: 'Uyumlu malzeme' },
          { key: 'not', label: 'Not' },
        ],
        rows: [
          { baharat: 'Kimyon', uyum: 'Baklagil, kıyma', not: 'Toprak, sıcak' },
          { baharat: 'Kekik', uyum: 'Et, sebze, zeytinyağı', not: 'Akdeniz' },
          { baharat: 'Zencefil', uyum: 'Tavuk, balık, çay', not: 'Sıcak, taze' },
          { baharat: 'Tarçın', uyum: 'Tatlı, kahve, elma', not: 'Tatlı, sıcak' },
          { baharat: 'Zerdeçal', uyum: 'Pirinç, kök sebze', not: 'Toprak, renk' },
        ],
        note: 'Baharatı yağda kısa kavur; yüksek ateşte yakma.',
      },
    ],
  },

  {
    id: 'ekmek-bilimi',
    title: 'Ekmek Bilimi: Gluten, Maya, Fermantasyon',
    kicker: 'Un · Su · Tuz · Maya',
    intro:
      'Ekmek dört malzemedir; ustalık, zaman ve sıcaklık yönetimidir. Tarif değil, süreç öğrenilir.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Ekmek dört temel malzemeden oluşur: un, su, tuz ve maya. Un, gluten proteinini sağlar; su, gluten ağını oluşturur; tuz, gluteni güçlendirir ve tadı dengeler; maya, fermantasyonla gaz üretir. Oranlar ve süre, ekmeğin karakterini belirler.',
          'Gluten gelişimi, yoğurma ve dinlendirmeyle olur. Yoğurma, gluten ağını kurar; ancak aşırı yoğurma, ağı yıpratır. Otoliz (un + su dinlendirme) ve katlama (stretch and fold), gluteni yoğurmadan geliştirir. Bu teknikler, özellikle yüksek hidrasyonlu hamurlarda kullanılır.',
          'Fermantasyon, mayanın şekerleri tüketip gaz ve aroma üretmesidir. Sıcaklık, fermantasyon hızını belirler: sıcak ortam hızlı, soğuk ortam yavaş. Soğuk fermantasyon (buzdolabında 12-24 saat), daha derin aroma ve daha iyi gluten gelişimi sağlar. Acele ekmek, sığ tat verir.',
          'Pişirme, buhar ve ısı yönetimidir. İlk aşamada buhar, kabuğun oluşmasını geciktirir ve ekmeğin yükselmesini sağlar. Sonra yüksek ısı, kabuğu karamelize eder. Dutch oven veya taş, homojen ısı dağılımı sağlar. Fırın sıcaklığı, ekmek türüne göre ayarlanır.',
          'Soğutma, pişirmenin son adımıdır. Ekmek fırından çıkınca iç nemi dengelenir; hemen kesmek, iç dokuyu bozar. En az 1 saat soğutmak gerekir. Ekmek, doğru saklandığında (kâğıt torba, oda sıcaklığı) birkaç gün taze kalır. Buzdolabı, bayatlamayı hızlandırır.',
        ],
      },
      {
        type: 'cards',
        title: 'Dört değişken',
        columns: 2,
        items: [
          { icon: 'Wheat', title: 'Un', body: 'Protein oranı gluteni belirler. Ekmeklik un, yüksek protein.' },
          { icon: 'Droplets', title: 'Su', body: 'Hidrasyon, doku ve kabuğu belirler. Yüksek hidrasyon zor.' },
          { icon: 'Timer', title: 'Zaman', body: 'Soğuk fermantasyon aroma ve gluten geliştirir.' },
          { icon: 'Flame', title: 'Isı', body: 'Buhar yükseltir, yüksek ısı kabuk yapar.' },
        ],
      },
      {
        type: 'callout',
        tone: 'info',
        title: 'Tartı, kaşık değil',
        body:
          'Ekmekte hacim ölçüsü güvenilmez; un sıkışmasına göre değişir. Mutfak terazisi kullan, oranları yüzde olarak düşün (fırıncı yüzdesi). Su oranı un ağırlığına göre hesaplanır: 500 g una 350 g su = yüzde 70 hidrasyon. Tartı, tutarlılığın anahtarıdır.',
      },
    ],
  },

  {
    id: 'meal-prep',
    title: 'Meal Prep: Haftalık Hazırlık',
    kicker: 'Plan · Pişir · Sakla',
    intro:
      'Haftalık hazırlık, iradeyi değil sistemi devreye sokar. Doğru planlama, hem zaman hem para kazandırır.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Meal prep, haftanın belirli bir gününde yemekleri önceden hazırlamaktır. Amaç, her gün ne yiyeceğini düşünme yükünü azaltmak ve dışarıdan yemeyi önlemektir. Hazırlık, birkaç saatlik bir yatırımla hafta boyunca zaman kazandırır.',
          'Planlama, menüyle başlar. Haftalık 5-7 öğün planla; aynı malzemeleri farklı yemeklerde kullan. Örneğin bir tavuk, hem salatada hem wrap içinde hem de pilav üstünde kullanılabilir. Malzeme çeşitliliği, tekrar hissini azaltır.',
          'Toplu pişirme, verimliliğin anahtarıdır. Fırında sebze, tencerede baklagil, tavada protein; aynı anda birden fazla iş yapılır. Pişirme sırası, süreye göre planlanır: uzun süren önce başlar. Temizlik, pişirme sırasında yapılırsa, sonrası hafifler.',
          'Saklama, gıda güvenliğinin parçasıdır. Pişen yemek, 2 saat içinde soğutulup buzdolabına konmalıdır. Cam kaplar, plastikten daha iyi saklama sağlar. 3-4 günlük porsiyonlar buzdolabında; daha uzun süre için dondurucu. Her kabı etiketle: içerik ve tarih.',
          'Çeşitlilik ve denge: protein, karbonhidrat, sebze ve yağ her öğünde dengelenir. Sadece tavuk-pilav tekrarı, sıkıcı olur ve besin eksikliği yaratır. Soslar ve baharatlar, aynı malzemeyi farklı tatlara dönüştürür. Hazırlık, monotonluk değil, özgürlüktür.',
        ],
      },
      {
        type: 'table',
        title: 'Haftalık plan',
        columns: [
          { key: 'gun', label: 'Gün' },
          { key: 'is', label: 'İş' },
          { key: 'sure', label: 'Süre' },
        ],
        rows: [
          { gun: 'Cumartesi', is: 'Plan + alışveriş', sure: '1-2 saat' },
          { gun: 'Pazar', is: 'Toplu pişirme', sure: '2-3 saat' },
          { gun: 'Pazar', is: 'Porsiyonlama + saklama', sure: '30 dk' },
          { gun: 'Hafta içi', is: 'Isıtma + taze ekleme', sure: '10 dk' },
        ],
        note: '3-4 günlük porsiyon buzdolabı; fazlası dondurucu. Etiketle.',
      },
    ],
  },

  {
    id: 'gida-guvenligi',
    title: 'Gıda Güvenliği',
    kicker: 'Sıcaklık · Çapraz bulaşma · Saklama',
    intro:
      'Gıda zehirlenmesi, çoğu zaman görünmez bir hatadan kaynaklanır. Birkaç basit kural, riski büyük ölçüde azaltır.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Tehlikeli sıcaklık aralığı 4-60 °C arasıdır. Bu aralıkta bakteriler hızla çoğalır. Pişmiş yemek, 2 saatten fazla bu aralıkta bırakılmamalıdır. Soğutma hızlı, ısıtma merkeze kadar olmalıdır. Yavaş soğutma, bakteri üremesine davetiye çıkarır.',
          'Çapraz bulaşma, çiğ et suyunun pişmiş yemeğe veya salataya temas etmesidir. Ayrı kesme tahtası, ayrı bıçak ve ayrı kap kullanılmalıdır. Çiğ etle temas eden yüzey, sıcak sabunlu suyla temizlenir. Buzdolabında çiğ et, alt rafa konur; damlaması diğer gıdalara bulaşmasın.',
          'Pişirme sıcaklıkları: tavuk 74 °C, kıyma 71 °C, balık 63 °C, domuz 63 °C (dinlendirme ile). Et termometresi, en güvenilir ölçümdür. Renk veya süre, güvenlik garantisi değildir. Özellikle kalın etlerde merkez sıcaklığı kontrol edilmelidir.',
          'Saklama: buzdolabı 0-4 °C, dondurucu -18 °C veya altı olmalıdır. Buzdolabını aşırı doldurmak, soğuk hava dolaşımını engeller. Artan yemekler, kapalı kapta ve etiketli saklanır. Son kullanma tarihi geçmiş ürünler, görünüşü iyi olsa bile risk taşır.',
          'El hijyeni, en temel kuraldır. Yemek öncesi, tuvalet sonrası, çiğ et teması sonrası eller yıkanır. Hastalık belirtisi varsa (ishal, ateş), yemek hazırlamaktan kaçınılmalıdır. Gıda güvenliği, pahalı ekipman değil, tutarlı alışkanlık meselesidir.',
        ],
      },
      {
        type: 'cards',
        title: 'Dört kural',
        columns: 2,
        items: [
          { icon: 'Thermometer', title: 'Sıcaklık', body: '4-60 °C tehlikeli. 2 saatten fazla bırakma.' },
          { icon: 'Scissors', title: 'Ayrı yüzey', body: 'Çiğ et için ayrı tahta, bıçak, kap.' },
          { icon: 'Timer', title: 'Pişir', body: 'Tavuk 74, kıyma 71. Termometre kullan.' },
          { icon: 'Snowflake', title: 'Sakla', body: 'Buzdolabı 0-4, dondurucu -18. Etiketle.' },
        ],
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'Tekrar ısıtma',
        body:
          'Aynı yemeği birden fazla kez ısıtıp soğutmak, bakteri üremesi için tekrar tekrar fırsat yaratır. Bir kez pişir, porsiyonla, bir kez ısıt. Artan yemeği 2 gün içinde tüket; şüphe varsa at. "Bozuk değil gibi" demek, güvenlik kanıtı değildir.',
      },
    ],
  },

  {
    id: 'on-tarif',
    title: 'On Temel Tarif',
    kicker: 'Teknik · Oran · Tekrar',
    intro:
      'On tarif, bir mutfağın temelini kurar. Her tarif bir teknik öğretir; teknik öğrenilince tarif özgürleşir.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Bir: omlet. Yumurta, tereyağı, tuz. Düşük ateş, sürekli karıştırma, yumuşak kıvam. Teknik: yumurta proteini ve ısı kontrolü. İki: makarna. Tuzlu su, al dente, sosla birleştirme. Teknik: nişasta ve emülsiyon.',
          'Üç: tavuk göğsü. Kuru tuzlama (brine), yüksek ateş, dinlendirme. Teknik: Maillard ve iç sıcaklık. Dört: pilav. Yıkama, kavurma, ölçülü su, dinlendirme. Teknik: nişasta ve buhar. Beş: mercimek çorbası. Soğan-tereyağı, salça, mercimek, blender. Teknik: tat katmanları.',
          'Altı: sebze soté. Yüksek ateş, az yağ, karıştırmama. Teknik: karamelizasyon ve nem kontrolü. Yedi: fırında sebze. 200 °C, zeytinyağı, tuz, tek kat. Teknik: kuru ısı ve renk. Sekiz: sos (domates veya beşamel). Teknik: redüksiyon ve kıvam.',
          'Dokuz: ekmek. Un, su, tuz, maya; yoğurma, fermantasyon, pişirme. Teknik: gluten ve maya. On: et (dana veya tavuk). Mühürleme, fırın veya tava, dinlendirme. Teknik: ısı transferi ve dinlenme.',
          'Bu on tarif, on farklı teknik öğretir. Teknikler öğrenildikçe, tarif ezberi gereksizleşir. Mutfakta özgürlük, malzemeyi tanımak ve ısıyı yönetmekten gelir. Tarif bir haritadır; asıl yolculuk, haritanın ötesindedir.',
        ],
      },
      {
        type: 'table',
        title: 'On tarif, on teknik',
        columns: [
          { key: 'tarif', label: 'Tarif' },
          { key: 'teknik', label: 'Teknik' },
        ],
        rows: [
          { tarif: 'Omlet', teknik: 'Yumurta proteini, ısı' },
          { tarif: 'Makarna', teknik: 'Nişasta, emülsiyon' },
          { tarif: 'Tavuk', teknik: 'Maillard, iç sıcaklık' },
          { tarif: 'Pilav', teknik: 'Nişasta, buhar' },
          { tarif: 'Çorba', teknik: 'Tat katmanları' },
          { tarif: 'Soté', teknik: 'Karamelizasyon' },
          { tarif: 'Fırın sebze', teknik: 'Kuru ısı' },
          { tarif: 'Sos', teknik: 'Redüksiyon, kıvam' },
          { tarif: 'Ekmek', teknik: 'Gluten, fermantasyon' },
          { tarif: 'Et', teknik: 'Isı transferi, dinlenme' },
        ],
        note: 'Tarif ezberi değil, teknik öğren. Teknik, tarifin ötesine taşır.',
      },
    ],
  },
]
