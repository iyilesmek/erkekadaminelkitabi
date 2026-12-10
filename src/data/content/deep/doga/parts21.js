export const dogaParts21 = [
  {
    id: 'yabanci-bitki-tanima',
    title: 'Yabani Bitki Tanıma: Bilmediğini Yeme',
    kicker: 'Tanı · Doğrulama · Risk',
    intro:
      'Doğada yemek bulmak, bir bilgi işidir; cesaret işi değil. Ve yanlış bitki, tek öğünde hayatı bitirebilir.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Yabani bitki tanıma, doğada yenilebilir ve zehirli bitkileri ayırt etme becerisidir. Ancak bu beceri, bir uygulama veya bir video ile kazanılmaz. Bitki tanıma, yıllar süren bir gözlem ve doğrulama sürecidir. Çünkü birçok zehirli bitki, yenilebilir bir bitkiye şaşırtıcı derecede benzer. Ve bu benzerlik, deneyimsiz kişi için ölümcül olabilir. Bu yüzden ilk kural nettir: yüzde yüz emin olmadığın hiçbir bitkiyi yeme.',
          'Zehirlenme belirtileri, bitkiye ve miktara göre değişir. Bulantı, kusma, karın ağrısı, baş dönmesi, ağızda uyuşma, çarpıntı ve bilinç değişikliği; hepsi olası belirtilerdir. Ancak belirtiler, bazen saatler sonra ortaya çıkar. Bu gecikme, kişinin bitkiyi güvenli sandığı bir anda fenalaşmasına yol açar. Bu yüzden yeni bir bitki denenirken, en kötü senaryo düşünülmelidir.',
          'Tanımanın ilk kuralı, bitkinin tamamını görmektir. Sadece yaprak veya sadece çiçek, yeterli değildir. Yaprak dizilimi, gövde yapısı, çiçek formu, kök tipi ve kokusu; hepsi birlikte değerlendirilmelidir. Örneğin maydanozgiller familyasında hem yenilebilir hem çok zehirli türler vardır; ve bu türler, çiçek ve gövde detayı olmadan ayrılamaz. Bu yüzden tanıma, bir bütünlük işidir.',
          'İkinci kural, ortamı bilmektir. Bir bitki, yetiştiği ortama göre farklı görünebilir. Gölge, toprak ve nem, yaprak boyutunu ve rengini değiştirir. Bu yüzden aynı tür, iki farklı yerde farklı görünebilir. Bu, tanımayı zorlaştırır. Ve zorluk, dikkat gerektirir.',
          'Üçüncü kural, mevsimi bilmektir. Bir bitki, ilkbaharda genç ve yumuşak, yazın sert ve lifli, sonbaharda ise tohumlu olabilir. Bazı bitkiler, belirli bir evrede zehirli hâle gelir. Örneğin bazı yabani bitkiler, çiçek açtıktan sonra toksik bileşikler üretir. Bu yüzden mevsim, tanımanın parçasıdır.',
          'Dördüncü kural, yerel bilgiyi kullanmaktır. Bir bölgenin yerel halkı, o bölgenin bitkilerini nesiller boyu öğrenmiştir. Ancak yerel bilgi, dikkatle değerlendirilmelidir; çünkü bazen yanlış aktarılır. Bu yüzden yerel bilgi, bir başlangıç noktasıdır, bir garanti değil. Doğrulama, her zaman gerekir.',
          'Beşinci kural, kaynak kitaplardır. İyi bir bitki rehberi, fotoğraf, tanım ve benzer türleri birlikte sunar. Ancak bir rehber, bölgeye özgü olmalıdır. Dünya çapında bir rehber, yerel türleri kaçırabilir. Bu yüzden kaynak, bölgeyle eşleşmelidir.',
          'Altıncı kural, zehirli benzerleri bilmektir. Yenilebilir bir bitkiyi öğrenmek yetmez; onun zehirli ikizini de öğrenmek gerekir. Örneğin yabani havuç ile zehirli baldıran, birbirine benzer. Bu ikizi bilmeyen kişi, kolayca yanılır. Ve yanılgı, ölümcüldür.',
          'Yedinci kural, miktardır. Bir bitki, küçük miktarda zararsızken, büyük miktarda zararlı olabilir. Bu yüzden yeni bir bitki, çok küçük miktarla denenir. Ancak bu, zehirli bitkiler için koruma sağlamaz. Bu yüzden miktar, bir güvence değildir.',
          'Sekizinci kural, hazırlıktır. Bazı bitkiler, çiğken zehirli ama pişirilince güvenlidir. Ancak bu, her bitki için geçerli değildir. Ve yanlış pişirme, zehri gidermez. Bu yüzden hazırlık, bilgiyle yapılmalıdır.',
          'Dokuzuncu kural, alerjidir. Bir bitki, güvenli olsa bile, kişide alerjik reaksiyon yaratabilir. Bu yüzden ilk deneme, küçük ve gözlem altında yapılmalıdır. Alerji, öngörülemez.',
          'Onuncu kural, acil plandır. Zehirlenme durumunda ne yapılacağı önceden bilinmelidir. Kusmayı zorlamak, her zaman doğru değildir. Bu yüzden acil plan, tanımanın parçasıdır.',
          'Sonuçta yabani bitki tanıma, tanı, doğrulama ve riskin birleşimidir. Bilmediğini yeme kuralı, hayat kurtarır. Bütünü gör, ikizini bil ve emin olmadan yeme. İyi tanıma, iyi bir sabrın ürünüdür.',
        ],
      },
      {
        type: 'table',
        title: 'Tanıma kuralları',
        columns: [
          { key: 'kural', label: 'Kural' },
          { key: 'uygulama', label: 'Uygulama' },
          { key: 'risk', label: 'Risk' },
        ],
        rows: [
          { kural: 'Bütünlük', uygulama: 'Yaprak, çiçek, kök', risk: 'Eksik tanı' },
          { kural: 'Ortam', uygulama: 'Yetişme yeri', risk: 'Yanlış tür' },
          { kural: 'Mevsim', uygulama: 'Evre bilgisi', risk: 'Toksik evre' },
          { kural: 'İkiz', uygulama: 'Zehirli benzer', risk: 'Karıştırma' },
          { kural: 'Eminlik', uygulama: 'Yüzde yüz', risk: 'Zehirlenme' },
        ],
        note: 'Bilmediğini yeme kuralı hayat kurtarır; bütünü gör, zehirli ikizini bil, emin değilsen yeme.',
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'Zehirli ikiz',
        body: 'Yenilebilir bir bitkiyi öğrenmek yetmez; zehirli benzerini de öğrenmek gerekir. Yabani havuç ile baldıran gibi ikizler, deneyimsiz kişiyi kolayca yanıltır.',
      },
    ],
  },

  {
    id: 'mantar-guvenligi-ileri',
    title: 'Mantar Toplama: En Riskli Gıda',
    kicker: 'Familya · Spor · Kesinlik',
    intro:
      'Mantar, doğanın en lezzetli ve en öldürücü hediyesidir. Ve ikisi arasındaki fark, bazen birkaç milimetredir.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Mantar toplama, doğada en yüksek riskli gıda faaliyetidir. Çünkü zehirli bir mantar, birkaç gramla ölümcül olabilir. Ve zehirlenme belirtileri, bazen on iki saat sonra ortaya çıkar; bu gecikme, tedaviyi geciktirir. Bu yüzden mantar, deneyimsiz kişi için bir kumar değil, bir tehlikedir. İlk kural nettir: yüzde yüz tanımadığın mantarı toplama ve yeme.',
          'Türkiye, mantar çeşitliliği açısından zengin bir ülkedir. Ancak bu zenginlik, aynı zamanda bir risk demektir. Çünkü birçok yenilebilir türün zehirli benzeri vardır. Örneğin bazı çayır mantarları, ölümcül Amanita türleriyle karıştırılabilir. Ve bu karıştırma, sadece deneyimli kişilerin ayırt edebileceği detaylarla ilgilidir. Bu yüzden mantar, bir uzmanlık alanıdır.',
          'Tanımanın birinci kuralı, familyayı bilmektir. Mantarın şapka, lameller, sap, yüzük ve dip (volva) yapısı birlikte incelenmelidir. Örneğin Amanita cinsinde dip kısmında bir kılıf (volva) ve sapta bir yüzük bulunur. Bu iki özellik, ölümcül türlerin önemli işaretleridir. Ancak bu, tek başına yeterli değildir; çünkü bazı yenilebilir türlerde de benzer yapılar olabilir.',
          'İkinci kural, spor izidir. Mantarın spor rengi, tür tanımada kritik bir bilgidir. Spor izi, şapka kesilip beyaz kâğıt üzerine konarak alınır. Spor rengi, familya hakkında önemli ipucu verir. Ancak spor izi, tek başına tanı koymaz; diğer özelliklerle birleştirilmelidir.',
          'Üçüncü kural, kokudur. Bazı mantarlar, karakteristik bir kokuya sahiptir. Ancak koku, öznel bir kriterdir ve zehirli türlerde de hoş koku olabilir. Bu yüzden koku, bir yardımcıdır, bir garanti değil.',
          'Dördüncü kural, yaşam ortamıdır. Her mantar, belirli bir ağaç veya toprakla ilişkilidir. Örneğin bazı türler sadece çam altında, bazıları sadece meşe altında yetişir. Bu yüzden ortam, tanımayı destekler. Ancak ortam, tek başına bir tanı değildir.',
          'Beşinci kural, renk değişimidir. Bazı mantarlar, kesildiğinde veya ezildiğinde renk değiştirir. Bu, bazı türler için tanı özelliğidir. Ancak renk değişimi, her zaman güvenilir değildir.',
          'Altıncı kural, yanlış inanışlardır. “Gümüş kaşık kararırsa zehirlidir” veya “böcek yiyorsa güvenlidir” gibi inanışlar yanlıştır. Bu tür testler, bilimsel değildir ve hayat kaybına yol açmıştır. Bu yüzden halk inanışları, güvenlik aracı değildir.',
          'Yedinci kural, uzman desteğidir. Mantar tanıma, bir uzmanlık alanıdır. Yerel bir mikolog veya deneyimli toplayıcı, tanımada yardımcı olabilir. Bu yüzden ilk toplamalarda, uzman görüşü alınmalıdır. Uzman görüşü, riske karşı en güçlü kalkandır.',
          'Sekizinci kural, miktardır. Zehirli bir mantarın küçük bir parçası bile ölümcül olabilir. Bu yüzden “azı zarar vermez” inanışı yanlıştır. Miktar, zehirli mantarlar için bir güvence değildir.',
          'Dokuzuncu kural, saklamadır. Toplanan mantarlar, ayrı ayrı ve kâğıt torbalarda saklanmalıdır. Plastik torba, nemi tutar ve mantarı bozar. Ayrıca karışık torba, yanlış tanıya yol açar. Bu yüzden saklama, güvenliğin parçasıdır.',
          'Onuncu kural, acil plandır. Mantar zehirlenmesi şüphesinde, hemen sağlık kuruluşuna başvurulmalıdır. Kusmayı zorlamak, bazen zararlı olabilir. Bu yüzden acil plan, önceden bilinmelidir.',
          'Sonuçta mantar toplama, familya, spor ve kesinliğin birleşimidir. En riskli gıdadır. Bütün yapıyı incele, halk inanışlarına güvenme ve uzmana danış. İyi mantarcılık, iyi bir sabrın ürünüdür.',
        ],
      },
      {
        type: 'table',
        title: 'Mantar tanı özellikleri',
        columns: [
          { key: 'ozellik', label: 'Özellik' },
          { key: 'onem', label: 'Önem' },
          { key: 'sinir', label: 'Sınır' },
        ],
        rows: [
          { ozellik: 'Dip (volva)', onem: 'Amanita işareti', sinir: 'Tek başına yetmez' },
          { ozellik: 'Spor izi', onem: 'Familya', sinir: 'Yardımcı' },
          { ozellik: 'Lameller', onem: 'Yapı', sinir: 'Karışabilir' },
          { ozellik: 'Ortam', onem: 'Destek', sinir: 'Garanti değil' },
          { ozellik: 'Koku', onem: 'İpucu', sinir: 'Öznel' },
        ],
        note: 'Mantar en riskli gıdadır; yüzde yüz tanımadığını yeme ve halk inanışlarına güvenme.',
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'Halk inanışları',
        body: '“Gümüş kararır”, “böcek yiyorsa güvenli” gibi inanışlar bilimsel değildir ve ölüme yol açmıştır. Mantar tanımada tek güvenilir yol, uzman bilgisidir.',
      },
    ],
  },

  {
    id: 'yilan-guvenligi-ileri',
    title: 'Yılan Güvenliği: Isırık ve Önlem',
    kicker: 'Görme · Mesafe · İlk yardım',
    intro:
      'Yılan, saldırmak için değil, korktuğu için ısırır. Ve çoğu ısırık, yanlış yaklaşımın sonucudur.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Yılanlar, doğada karşılaşabileceğiniz en yaygın ve en yanlış anlaşılmış hayvanlardan biridir. Çoğu yılan zehirsizdir ve insandan kaçar. Ancak zehirli türlerde bir ısırık, ciddi sonuçlar doğurabilir. Bu yüzden yılan güvenliği, korku değil, bilgi meselesidir. Bilgi, panikten daha koruyucudur.',
          'İlk önlem, görünür olmaktır. Yılan, titreşim ve hareketle insanı fark eder. Bu yüzden yürürken ağır adımlarla yürümek, çalılığa sopayla dokunmak ve gürültü yapmak, yılanın kaçmasını sağlar. Bu yüzden gürültü, bir koruma aracıdır.',
          'İkinci önlem, giysidir. Kalın bot, uzun pantolon ve kapalı ayakkabı, ısırık riskini azaltır. Ancak hiçbir giysi tam koruma sağlamaz. Bu yüzden giysi, bir katman korumadır, bir garanti değil.',
          'Üçüncü önlem, mesafedir. Yılanı fark ettiğinizde, durun ve geri çekilin. Çoğu ısırık, yılanı yakalamaya veya öldürmeye çalışırken olur. Bu yüzden mesafe, en etkili korumadır. Yılan, tehdit görmediğinde saldırmaz.',
          'Dördüncü önlem, taş ve kütük altıdır. Yılanlar, taş, kütük ve çalı altında saklanır. Bu yüzden bu tür yerlere el sokmadan önce dikkatli olmak gerekir. Bu, basit ama hayat kurtaran bir alışkanlıktır.',
          'Beşinci önlem, gecedir. Bazı yılanlar gece aktiftir. Bu yüzden gece yürüyüşünde el feneri ve kalın ayakkabı önemlidir. Bu yüzden gece, ek dikkat gerektirir.',
          'Isırık durumunda ilk kural, sakinliktir. Panik, kalp atışını hızlandırır ve zehrin yayılmasını artırır. Bu yüzden sakin kalmak, ilk müdahaledir. Sakinlik, bir tedavi değil, bir yavaşlatmadır.',
          'İkinci kural, hareketsizliktir. Isırılan bölge, kalp seviyesinin altında tutulmalıdır. Bu, zehrin yayılmasını yavaşlatır. Bu yüzden pozisyon, önemlidir.',
          'Üçüncü kural, yanlış müdahalelerden kaçınmaktır. Isırığı kesmek, emmek veya turnike uygulamak, genellikle zararlıdır. Bu yöntemler, doku hasarını artırır. Bu yüzden bu müdahalelerden kaçınılmalıdır.',
          'Dördüncü kural, sağlık kuruluşudur. En kısa sürede hastaneye gidilmelidir. Yılanın özellikleri (renk, desen, boy) not edilmelidir. Ancak yılanı yakalamaya çalışmak, ikinci bir ısırık riski taşır. Bu yüzden not etmek yeterlidir.',
          'Beşinci kural, takiptir. Isırık sonrası belirtiler, saatler içinde ortaya çıkabilir. Bu yüzden kişi, gözlem altında tutulmalıdır. Bu yüzden takip, tedavinin parçasıdır.',
          'Sonuçta yılan güvenliği, görme, mesafe ve ilk yardımın birleşimidir. Saldırmak için değil, korktuğu için ısırır. Gürültü yap, mesafeyi koru ve sakin ol. İyi yılan güvenliği, iyi bir bilginin ürünüdür.',
        ],
      },
      {
        type: 'table',
        title: 'Yılan önlemleri',
        columns: [
          { key: 'onlem', label: 'Önlem' },
          { key: 'uygulama', label: 'Uygulama' },
          { key: 'etki', label: 'Etki' },
        ],
        rows: [
          { onlem: 'Görünürlük', uygulama: 'Gürültü, sopa', etki: 'Kaçış' },
          { onlem: 'Giysi', uygulama: 'Bot, uzun pantolon', etki: 'Koruma' },
          { onlem: 'Mesafe', uygulama: 'Geri çekil', etki: 'Isırık önleme' },
          { onlem: 'Dikkat', uygulama: 'Taş, kütük', etki: 'Saklanma' },
          { onlem: 'Gece', uygulama: 'Fener, bot', etki: 'Görüş' },
        ],
        note: 'Yılan saldırmak için değil korktuğu için ısırır; mesafe ve sakinlik en iyi korumadır.',
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'Yanlış ilk yardım',
        body: 'Isırığı kesmek, emmek veya turnike uygulamak doku hasarını artırır. Doğru yaklaşım; sakin kalmak, bölgeyi hareketsiz tutmak ve en kısa sürede hastaneye gitmektir.',
      },
    ],
  },

  {
    id: 'sel-ve-su-baskini-doga',
    title: 'Sel: Suyun Gücünü Okumak',
    kicker: 'Önsezi · Yükseklik · Kaçış',
    intro:
      'Sel, en hızlı öldüren doğa olayıdır. Ve en tehlikeli yanı, sessizce gelmesidir.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Sel, kısa sürede büyük su kütlesinin bir alanı kaplamasıdır. Bu, şiddetli yağış, ani kar erimesi veya baraj taşmasıyla olabilir. Sel, dakikalar içinde yükselir ve akıntı, bir aracı bile sürükleyecek güce ulaşır. Bu yüzden sel, en hızlı ve en öldürücü doğa olaylarından biridir. Ve en tehlikeli özelliği, sessizce gelmesidir.',
          'İlk belirti, suyun rengi ve sesidir. Ani sel, genellikle bulanık ve hızlı bir suyla gelir. Yukarıdan gelen bir gürültü, sel habercisi olabilir. Bu yüzden ses, bir uyarıdır. Ancak her sel, ses çıkarmaz; bu yüzden ses tek gösterge değildir.',
          'İkinci belirti, hava durumudur. Yoğun yağış, özellikle yukarı havzada, aşağıda sel yaratabilir. Bu yüzden bulunduğunuz yer yağışsız olsa bile, yukarı havzadaki yağış önemlidir. Bu yüzden hava, yerel değil, bölgesel okunmalıdır.',
          'Üçüncü belirti, su seviyesidir. Dere, nehir veya göl seviyesindeki hızlı yükselme, sel işaretidir. Su, normalden bulanık veya hızlıysa, uzaklaşmak gerekir. Bu yüzden seviye, bir alarmdır.',
          'Önlem, yüksekliktir. Sel riski olan bölgede, yüksek bir noktaya çıkmak gerekir. Ancak yükseklik, dik yamaçta heyelan riski taşır. Bu yüzden yükseklik, dengeli seçilmelidir.',
          'Önlem, sudan uzaktır. Sel sırasında suya girmek, ölümcüldür. Akıntı, bir insanı sürükleyebilir; su, altındaki zemini oyabilir. Bu yüzden su, geçilmez bir engeldir.',
          'Önlem, araçtır. Sel sırasında araç, bir tuzaktır. Su, aracı sürükleyebilir veya motoru durdurabilir. Bu yüzden sel suyuna araçla girmek, ölümcül bir hatadır.',
          'Kaçış, erken olmalıdır. Sel, hızla yükselir; geç kaçış, yolu kapatır. Bu yüzden uyarı alındığında, hemen harekete geçmek gerekir. Bu yüzden erken kaçış, hayat kurtarır.',
          'Kaçış, yukarı ve yana olmalıdır. Sel akıntısına karşı değil, akıntıdan yana ve yükseğe hareket edilmelidir. Bu yüzden yön, akıntının tersi değil, yanıdır.',
          'Kaçış, işaretli olmalıdır. Kaçış yolu, önceden bilinmeli ve işaretlenmelidir. Bu yüzden hazırlık, kaçışın temelidir.',
          'Sel sonrası, su kirlidir. Sel suyu, kanalizasyon ve kimyasal taşır. Bu yüzden sel sonrası su, içilmemeli ve temas edilmemelidir. Bu yüzden hijyen, sel sonrası kritiktir.',
          'Sonuçta sel, önsezi, yükseklik ve kaçışın birleşimidir. En hızlı öldüren doğa olayıdır. Sesi dinle, yükseğe çık ve erken kaç. İyi sel güvenliği, iyi bir hazırlığın ürünüdür.',
        ],
      },
      {
        type: 'table',
        title: 'Sel belirtileri',
        columns: [
          { key: 'belirti', label: 'Belirti' },
          { key: 'anlam', label: 'Anlam' },
          { key: 'davranis', label: 'Davranış' },
        ],
        rows: [
          { belirti: 'Bulanık su', anlam: 'Ani sel', davranis: 'Uzaklaş' },
          { belirti: 'Gürültü', anlam: 'Yukarı akış', davranis: 'Yükseğe' },
          { belirti: 'Seviye artışı', anlam: 'Yükselme', davranis: 'Kaç' },
          { belirti: 'Yoğun yağış', anlam: 'Risk', davranis: 'Hazır ol' },
          { belirti: 'Sel sonrası', anlam: 'Kirlilik', davranis: 'Temastan kaçın' },
        ],
        note: 'Sel en hızlı öldüren doğa olayıdır; erken kaçış, yükseklik ve sudan uzak durmak hayat kurtarır.',
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'Araçla sel geçişi',
        body: 'Sel suyuna araçla girmek ölümcül olabilir. Yarım metre akıntılı su bir aracı sürükleyebilir; motor durduğunda araç bir tuzağa dönüşür.',
      },
    ],
  },

  {
    id: 'yildirim-guvenligi',
    title: 'Yıldırım: Gökyüzünün Sessiz Tehdidi',
    kicker: 'Mesafe · Konum · Bekleme',
    intro:
      'Yıldırım, en çok açık arazide ve en çok insanların kaçmaya çalıştığı anda çarpar. Doğru konum, hayat kurtarır.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Yıldırım, bulut ile yer arasındaki elektrik boşalmasıdır. Sıcaklığı, güneş yüzeyinden birkaç kat fazladır. Bir yıldırım, bir ağacı parçalayabilir ve bir insanı öldürebilir. Bu yüzden yıldırım, ciddiye alınması gereken bir tehdittir. Ve en büyük tehlike, farkındalık eksikliğidir.',
          'İlk belirti, gök gürültüsüdür. Gök gürültüsü, yıldırımın sesidir. Ses ile ışık arasındaki süre, mesafeyi gösterir. Üç saniye, yaklaşık bir kilometre demektir. Bu yüzden sayma, bir mesafe ölçüsüdür.',
          'İkinci belirti, otuz saniye kuralıdır. Gök gürültüsü ile şimşek arasındaki süre otuz saniyeden azsa, yıldırım riski yüksektir. Bu yüzden otuz saniye, bir alarm eşiğidir.',
          'Üçüncü belirti, saç dikenleşmesidir. Saçın dikenleşmesi veya ciltte karıncalanma, yıldırımın yakın olduğunu gösterebilir. Bu, son uyarıdır. Bu yüzden bu belirti, acil harekete geçmeyi gerektirir.',
          'Önlem, kapalı alandır. Yıldırım sırasında en güvenli yer, sağlam bir bina veya araçtır. Ancak çadır, güvenli değildir. Bu yüzden barınak seçimi, kritiktir.',
          'Önlem, açık araziden kaçınmaktır. Tepeler, açık alanlar, su kenarları ve tek ağaçlar, yıldırım için hedeftir. Bu yüzden bu yerlerden uzaklaşmak gerekir.',
          'Önlem, çömelmektir. Açık arazide kalındıysa, çömelmek ve ayakları birleştirmek gerekir. Ancak yere uzanmak, yanlıştır; çünkü yer akımı tehlikelidir. Bu yüzden çömelme, yere yatmaktan farklıdır.',
          'Önlem, metalden uzaktır. Metal, yıldırımı çeker. Bu yüzden metal çubuk, çit ve ekipmandan uzak durmak gerekir. Bu, basit ama etkili bir önlemdir.',
          'Önlem, sudan uzaktır. Su, elektriği iletir. Bu yüzden yıldırım sırasında suda olmak, ölümcüldür. Bu yüzden su, kaçınılması gereken bir alandır.',
          'Önlem, beklemektir. Yıldırım riski, son gök gürültüsünden sonra otuz dakika devam eder. Bu yüzden erken çıkmak, riski artırır. Bu yüzden bekleme, güvenliğin parçasıdır.',
          'Yıldırım çarpması durumunda, ilk yardım gerekir. Kişi, elektrik yüklü değildir; dokunmak güvenlidir. Ancak solunum ve kalp kontrolü yapılmalıdır. Bu yüzden ilk yardım, hayat kurtarır.',
          'Sonuçta yıldırım, mesafe, konum ve beklemenin birleşimidir. Gökyüzünün sessiz tehdididir. Say, kapalı alana geç ve bekle. İyi yıldırım güvenliği, iyi bir farkındalığın ürünüdür.',
        ],
      },
      {
        type: 'table',
        title: 'Yıldırım kuralları',
        columns: [
          { key: 'kural', label: 'Kural' },
          { key: 'uygulama', label: 'Uygulama' },
          { key: 'risk', label: 'Risk' },
        ],
        rows: [
          { kural: 'Otuz saniye', uygulama: 'Ses-ışık arası', risk: 'Yakın yıldırım' },
          { kural: 'Kapalı alan', uygulama: 'Bina, araç', risk: 'Açık arazi' },
          { kural: 'Çömelme', uygulama: 'Ayaklar birleşik', risk: 'Yere yatma' },
          { kural: 'Metal', uygulama: 'Uzak dur', risk: 'İletim' },
          { kural: 'Bekleme', uygulama: 'Otuz dakika', risk: 'Erken çıkış' },
        ],
        note: 'Yıldırım en çok açık arazide çarpar; kapalı alan, çömelme ve otuz dakika bekleme hayat kurtarır.',
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'Otuz saniye',
        body: 'Gök gürültüsü ile şimşek arasındaki süre otuz saniyeden azsa, hemen kapalı bir alana geçin. Son gök gürültüsünden sonra en az otuz dakika bekleyin.',
      },
    ],
  },
]
