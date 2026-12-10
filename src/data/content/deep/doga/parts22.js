export const dogaParts22 = [
  {
    id: 'dag-guvenligi-ileri',
    title: 'Dağ Güvenliği: Hava, Rota ve Dönüş',
    kicker: 'Rota · Hava · Dönüş',
    intro:
      'Dağda kaza, genellikle tırmanışta değil, dönüşte olur. Çünkü yorgunluk, hava ve karar aynı anda bozulur.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Dağ güvenliği, yüksek irtifa, değişken hava ve zorlu arazi koşullarında güvenli hareket etmektir. Dağ, deniz seviyesinden farklı bir fizik ve fizyoloji sunar. Oksijen azalır, sıcaklık düşer, hava hızla değişir. Bu yüzden dağ, hazırlıksız kişi için tehlikelidir. Hazırlık, hem ekipman hem bilgi meselesidir.',
          'İlk kural, rota planıdır. Rota, harita üzerinde önceden çizilmeli ve alternatifler belirlenmelidir. Dönüş saati, önceden kararlaştırılmalıdır. Bu saat, bir hedef değil, bir sınırdır. Ve bu sınır, hayat kurtarır.',
          'İkinci kural, hava tahminidir. Dağ havası, ovadan farklıdır ve hızla değişir. Bu yüzden tahmin, günlük ve saatlik takip edilmelidir. Ancak tahmin, bir garanti değildir. Bu yüzden gözlem, tahminden önemlidir.',
          'Üçüncü kural, ekipman listesidir. Katmanlı giysi, harita, pusula, fener, su, yiyecek, ilk yardım ve acil barınak; temel listedir. Ancak ekipman, taşınabilir olmalıdır. Aşırı ağırlık, yorgunluk yaratır. Denge, ekipmanın temelidir.',
          'Dördüncü kural, tempo yönetimidir. Dağda hız, bir maraton değil, bir dayanıklılık işidir. Sabit ve sürdürülebilir tempo, ani patlamalardan daha güvenlidir. Bu yüzden tempo, bir stratejidir.',
          'Beşinci kural, yükseklik hastalığıdır. Yükseklik arttıkça oksijen azalır ve vücut tepki verir. Baş ağrısı, bulantı, baş dönmesi ve nefes darlığı; belirtilerdir. Bu belirtiler ortaya çıktığında, irtifa artırılmamalı, gerekirse inilmelidir. Bu yüzden iniş, bir tedavidir.',
          'Altıncı kural, hava değişimidir. Bulutların hızla kalınlaşması, rüzgârın dönmesi ve sıcaklığın düşmesi, fırtına habercisidir. Bu belirtiler görüldüğünde, geri dönmek gerekir. Bu yüzden geri dönüş, bir başarısızlık değil, bir karardır.',
          'Yedinci kural, dönüş saatidir. Belirlenen dönüş saatinde, zirveye ulaşılmamış olsa bile dönülmelidir. Zirve, bir hedef değil, bir seçenektir. Bu yüzden dönüş, en zor karardır ve en önemlisidir.',
          'Sekizinci kural, iletişimdir. Nereye gidileceği ve ne zaman dönüleceği, birine bildirilmelidir. Bu, kurtarma ekipleri için kritik bilgidir. Bu yüzden iletişim, güvenliğin parçasıdır.',
          'Dokuzuncu kural, su ve besindir. Dağda su kaybı hızlıdır. Bu yüzden su, düzenli ve küçük yudumlarla içilmelidir. Enerji için karbonhidrat, yanınızda olmalıdır. Bu yüzden beslenme, dayanıklılığın temelidir.',
          'Onuncu kural, soğuktur. Rüzgâr ve nem, ısı kaybını hızlandırır. Bu yüzden katmanlı giysi ve rüzgâr kesici şarttır. Termos, battaniye ve kuru yedek giysi, hayat kurtarır. Bu yüzden ısı, güvenliğin temelidir.',
          'On birinci kural, arazi okumadır. Kaya, kar ve çamur, farklı riskler taşır. Kayada denge, karda iz, çamurda adım; hepsi teknik ister. Bu yüzden arazi, doğru okunmalıdır.',
          'On ikinci kural, kurtarma planıdır. Bir kaza durumunda nasıl yardım çağrılacağı, önceden bilinmelidir. Telefon sinyali her yerde yoktur. Bu yüzden düdük, ayna ve fener gibi işaret araçları taşınmalıdır.',
          'Sonuçta dağ güvenliği, rota, hava ve dönüşün birleşimidir. Kaza dönüşte olur; dönüş saati hayat kurtarır. Rotayı çiz, havayı izle ve zamanında dön. İyi dağcılık, iyi bir disiplinin ürünüdür.',
        ],
      },
      {
        type: 'table',
        title: 'Dağ kontrol listesi',
        columns: [
          { key: 'alan', label: 'Alan' },
          { key: 'kontrol', label: 'Kontrol' },
          { key: 'risk', label: 'Risk' },
        ],
        rows: [
          { alan: 'Rota', kontrol: 'Harita, alternatif', risk: 'Kaybolma' },
          { alan: 'Hava', kontrol: 'Tahmin, gözlem', risk: 'Fırtına' },
          { alan: 'Ekipman', kontrol: 'Katman, fener', risk: 'Hipotermi' },
          { alan: 'Yükseklik', kontrol: 'Belirti', risk: 'Hastalık' },
          { alan: 'Dönüş', kontrol: 'Saat', risk: 'Karanlık' },
        ],
        note: 'Dağda kaza dönüşte olur; dönüş saati bir hedef değil sınırdır.',
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'Dönüş saati',
        body: 'Belirlenen saatte zirveye ulaşılmamışsa dönün. Zirve bir seçenektir; dönüş ise hayat kurtaran bir karardır.',
      },
    ],
  },

  {
    id: 'kar-ve-cig-guvenligi',
    title: 'Kar ve Çığ: Sessiz Ölüm',
    kicker: 'Eğim · Kar · Karar',
    intro:
      'Çığ, bir gök gürültüsüyle gelir ve on beş saniyede biter. Ama onu hazırlayan süreç, günler önce başlar.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Çığ, bir kar tabakasının eğim boyunca hareket etmesidir. Bu hareket, saniyeler içinde büyük bir kütleye dönüşür. Çığ, bir insanı saniyeler içinde gömer. Ve gömülen kişi, genellikle on beş dakika içinde hayatını kaybeder. Bu yüzden çığ, en hızlı öldüren doğa olaylarından biridir.',
          'İlk faktör, eğimdir. Çığ için otuz ile kırk beş derece arası eğim en risklidir. Daha dik eğimde kar tutunamaz; daha yatık eğimde hareket başlamaz. Bu yüzden eğim, riskin temelidir.',
          'İkinci faktör, kar tabakasıdır. Kar, katman katman birikir. Farklı yoğunluk ve sıcaklıktaki katmanlar, zayıf bir bağ oluşturabilir. Bu zayıf katman, bir tetikleyiciyle kopar. Bu yüzden kar profili, riskin haritasıdır.',
          'Üçüncü faktör, havadır. Yoğun kar yağışı, rüzgâr ve ani ısınma, riski artırır. Rüzgâr, karı bir yere taşır ve yığar. Ani ısınma, bağları zayıflatır. Bu yüzden hava, riskin habercisidir.',
          'Dördüncü faktör, tetikleyicidir. Bir kayakçı, bir yürüyüşçü veya bir hayvan, zayıf katmanı tetikleyebilir. Bu yüzden insan, hem kurban hem tetikleyici olabilir. Bu yüzden dikkat, riskin parçasıdır.',
          'Beşinci faktör, arazidir. Çığ yolu, dik yamaçların altındaki oyuklardır. Bu alanlarda durmak, riski artırır. Bu yüzden konaklama ve mola, güvenli noktalarda yapılmalıdır.',
          'Altıncı faktör, ekipmandır. Çığ transceiveri, sondası ve küreği; üç temel araçtır. Ancak ekipman, tek başına kurtarmaz. Ekipman kullanmayı bilmek gerekir. Bu yüzden eğitim, ekipmandan önemlidir.',
          'Yedinci faktör, gruptur. Yalnız gitmek, riski artırır. Grup, kurtarma şansını yükseltir. Ancak grup, koordinasyon gerektirir. Bu yüzden ekip, bir güvenlik aracıdır.',
          'Sekizinci faktör, karardır. En zor karar, geri dönmektir. Riskli bir yamaçta, “belki bir şey olmaz” demek, tehlikelidir. Bu yüzden geri dönüş, bir zaferdir.',
          'Dokuzuncu faktör, eğitimdir. Çığ eğitimi, hem risk değerlendirmesi hem kurtarma becerisi kazandırır. Bu yüzden eğitim, bir zorunluluktur. Ve bu zorunluluk, hayat kurtarır.',
          'Onuncu faktör, gözlemdir. Kar birikimi, çatlaklar ve çökme sesleri, risk işaretleridir. Bu belirtiler, ciddiye alınmalıdır. Bu yüzden gözlem, riskin temelidir.',
          'On birinci faktör, iletişimdir. Plan, birine bildirilmelidir. Bu, kurtarma için kritik bilgidir. Bu yüzden iletişim, güvenliğin parçasıdır.',
          'Sonuçta kar ve çığ güvenliği, eğim, kar ve kararın birleşimidir. Çığ sessiz gelir ama iz bırakır. Eğimi oku, karı izle ve geri dönmeyi bil. İyi kış güvenliği, iyi bir disiplinin ürünüdür.',
        ],
      },
      {
        type: 'table',
        title: 'Çığ faktörleri',
        columns: [
          { key: 'faktor', label: 'Faktör' },
          { key: 'etki', label: 'Etki' },
          { key: 'onlem', label: 'Önlem' },
        ],
        rows: [
          { faktor: 'Eğim', etki: '30-45 derece', onlem: 'Rota seçimi' },
          { faktor: 'Kar tabakası', etki: 'Zayıf bağ', onlem: 'Profil' },
          { faktor: 'Hava', etki: 'Rüzgâr, ısınma', onlem: 'Tahmin' },
          { faktor: 'Tetik', etki: 'İnsan', onlem: 'Dikkat' },
          { faktor: 'Ekipman', etki: 'Kurtarma', onlem: 'Eğitim' },
        ],
        note: 'Çığ saniyeler içinde gömer; eğim, kar profili ve geri dönme kararı belirleyicidir.',
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'Yalnız gitme',
        body: 'Çığ riski olan arazide yalnız gitmek, kurtarma şansını neredeyse sıfırlar. Grup, transceiver ve eğitim; üçü birlikte anlam kazanır.',
      },
    ],
  },

  {
    id: 'doga-psikolojisi',
    title: 'Hayatta Kalma Psikolojisi: Panik ve Sakinlik',
    kicker: 'Panik · Odak · Umut',
    intro:
      'Hayatta kalanları kurtaran şey, çoğu zaman güç değil, sakin kalmaktır. Ve sakinlik, öğrenilebilir.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Hayatta kalma psikolojisi, kriz anında zihnin nasıl tepki verdiğini ve bu tepkinin nasıl yönetileceğini inceler. Kriz anında beden, savaş-kaç-don tepkisi verir. Kalp hızlanır, dikkat daralır, düşünme yavaşlar. Bu tepki, hayatta kalmak için evrimsel bir hazırlıktır. Ancak bazen, yanlış kararlara yol açar.',
          'İlk tepki, paniktir. Panik, düşünmeyi durdurur ve dürtüsel harekete yol açar. Koşmak, bağırmak veya donmak; hepsi panik tepkileridir. Panik, doğal bir tepkidir; ama yönetilmelidir. Çünkü panik, enerjiyi tüketir ve hata yaptırır.',
          'İkinci tepki, inkârdır. Kişi, durumun ciddiyetini kabul etmekte zorlanır. “Bir şey olmaz” düşüncesi, hazırlığı geciktirir. İnkâr, en tehlikeli tepkilerden biridir. Çünkü zaman kaybettirir. Ve krizde zaman, hayattır.',
          'Üçüncü tepki, öfkedir. Kişi, duruma veya kendine kızar. Öfke, enerji verir ama yönünü kaybettirir. Öfke, bir karar aracı değildir. Bu yüzden öfke, kontrol edilmelidir.',
          'Dördüncü tepki, suçluluktur. Kişi, “keşke” ile başlayan düşüncelere dalar. Suçluluk, geçmişe takılmaktır. Oysa kriz, şimdiye odaklanmayı gerektirir. Bu yüzden suçluluk, bir lüks değil, bir yüktür.',
          'Beşinci tepki, kabullenmedir. Kişi, durumu olduğu gibi kabul eder. Kabul, panik ve inkârın ötesinde bir hâldir. Kabul, eylemin başlangıcıdır. Bu yüzden kabul, hayatta kalmanın temelidir.',
          'Yönetim, nefestir. Yavaş ve derin nefes, sinir sistemini sakinleştirir. Nefes, en erişilebilir araçtır. Bu yüzden nefes, ilk müdahaledir.',
          'Yönetim, önceliktir. Kriz anında, her şey aynı anda yapılamaz. En kritik ihtiyaç belirlenmelidir: su, barınak veya yardım. Öncelik, kaosa düzen getirir. Bu yüzden öncelik, hayatta kalmanın temelidir.',
          'Yönetim, küçük adımdır. Büyük hedef, küçük adımlara bölünmelidir. Bir barınak, bir ateş veya bir işaret; her biri bir adımdır. Küçük başarılar, umut yaratır. Ve umut, dayanıklılığı besler.',
          'Yönetim, sosyalliktir. Bir grup, bireyden daha dayanıklıdır. Paylaşım, moral ve görev bölümü, krizi yönetir. Bu yüzden ekip, bir güçtür. Yalnızlık, krizi zorlaştırır.',
          'Yönetim, umuttur. Umut, gerçekçi olmalıdır. Sahte umut, hayal kırıklığı yaratır; umutsuzluk ise eylemi durdurur. Gerçekçi umut, eylemi besler. Ve eylem, hayatta kalmanın temelidir.',
          'Yönetim, ritüeldir. Küçük alışkanlıklar, krizde düzen sağlar. Su içmek, görev listesi ve günlük tutmak; hepsi bir ritüeldir. Ritüel, kontrol hissi verir. Ve kontrol, korkuyu azaltır.',
          'Sonuçta hayatta kalma psikolojisi, panik, odak ve umudun birleşimidir. Hayatta kalanları kurtaran şey çoğu zaman sakinliktir. Nefes al, öncelik belirle ve umut et. İyi dayanıklılık, iyi bir zihinsel hazırlığın ürünüdür.',
        ],
      },
      {
        type: 'table',
        title: 'Kriz tepkileri',
        columns: [
          { key: 'tepki', label: 'Tepki' },
          { key: 'etki', label: 'Etki' },
          { key: 'yonetim', label: 'Yönetim' },
        ],
        rows: [
          { tepki: 'Panik', etki: 'Dürtüsel hareket', yonetim: 'Nefes' },
          { tepki: 'İnkâr', etki: 'Zaman kaybı', yonetim: 'Kabul' },
          { tepki: 'Öfke', etki: 'Yön kaybı', yonetim: 'Öncelik' },
          { tepki: 'Suçluluk', etki: 'Geçmişe takılma', yonetim: 'Şimdi' },
          { tepki: 'Kabul', etki: 'Eylem', yonetim: 'Adım' },
        ],
        note: 'Hayatta kalanları çoğu zaman güç değil sakinlik kurtarır; nefes, öncelik ve umut belirleyicidir.',
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'Kutu nefesi',
        body: 'Dört saniye al, dört saniye tut, dört saniye ver, dört saniye bekle. Bu döngü, kalp atışını düşürür ve panik tepkisini yavaşlatır.',
      },
    ],
  },

  {
    id: 'dogada-cocuk-guvenligi',
    title: 'Çocukla Doğa: Güvenli Keşif',
    kicker: 'Gözlem · Sınır · Eğlence',
    intro:
      'Çocukla doğa, bir risk yönetimi değil, bir keşif ortaklığıdır. Ama ortaklık, sınırlarla güvenli olur.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Çocukla doğa etkinliği, hem eğlence hem öğrenme fırsatıdır. Ancak çocuk, riski yetişkin gibi değerlendiremez. Bu yüzden güvenlik, yetişkinin sorumluluğudur. Bu sorumluluk, korkutmak değil, sınırları öğretmektir. Ve sınır, keşfi engellemez; aksine güvenli kılar.',
          'İlk kural, göz temasıdır. Çocuk, her zaman görüş alanında olmalıdır. Küçük çocuklar, birkaç saniyede uzaklaşabilir. Bu yüzden göz, en iyi güvenlik aracıdır.',
          'İkinci kural, giysidir. Katmanlı giysi, sağlam ayakkabı ve şapka; temel korumadır. Ancak giysi, hava değişimine göre ayarlanmalıdır. Bu yüzden yedek giysi, çantada olmalıdır.',
          'Üçüncü kural, sudur. Çocuk, susuzluğu geç fark eder. Bu yüzden su, düzenli ve küçük aralıklarla verilmelidir. Bu, basit ama kritik bir alışkanlıktır.',
          'Dördüncü kural, besindir. Çocuk, enerjiyi hızla tüketir. Bu yüzden küçük ve sık atıştırmalık, yanınızda olmalıdır. Bu, hem enerji hem moral sağlar.',
          'Beşinci kural, güneştir. Çocuk cildi, güneşe duyarlıdır. Şapka, güneş kremi ve gölge, koruma sağlar. Bu yüzden güneş, ciddiye alınmalıdır.',
          'Altıncı kural, bitkidir. Çocuk, her şeyi ağzına götürebilir. Bu yüzden zehirli bitkiler ve mantarlar, önceden öğretilmelidir. Ve “bilmediğini yeme” kuralı, bir oyun gibi öğretilmelidir.',
          'Yedinci kural, hayvandır. Çocuk, hayvanlara yaklaşmak ister. Ancak yaban hayvanı, öngörülemezdir. Bu yüzden mesafe, bir kural olmalıdır. Bu, hem çocuk hem hayvan için güvenliktir.',
          'Sekizinci kural, ateştir. Ateş, çocuk için hem çekici hem tehlikelidir. Bu yüzden ateş, gözetim altında ve güvenli mesafede olmalıdır. Ve ateş güvenliği, bir ders olarak öğretilmelidir.',
          'Dokuzuncu kural, hava değişimidir. Çocuk, soğuğu ve ısıyı geç fark eder. Bu yüzden hava değişimi, sürekli gözlemlenmelidir. Bu, hipotermi ve sıcak çarpmasını önler.',
          'Onuncu kural, moladır. Çocuk, yorulduğunu söylemeyebilir. Bu yüzden düzenli mola, hem dinlenme hem kontrol sağlar. Mola, bir lüks değil, bir güvenliktir.',
          'On birinci kural, eğlencedir. Doğa, bir korku değil, bir keşif olmalıdır. Oyun, gözlem ve hikâye; hepsi öğrenmeyi kalıcı kılar. Bu yüzden eğlence, güvenliğin dostudur.',
          'Sonuçta çocukla doğa, gözlem, sınır ve eğlencenin birleşimidir. Bir risk yönetimi değil, bir keşif ortaklığıdır. Gözünü ayırma, sınırı öğret ve eğlen. İyi doğa deneyimi, iyi bir hazırlığın ürünüdür.',
        ],
      },
      {
        type: 'table',
        title: 'Çocukla doğa',
        columns: [
          { key: 'kural', label: 'Kural' },
          { key: 'uygulama', label: 'Uygulama' },
          { key: 'risk', label: 'Risk' },
        ],
        rows: [
          { kural: 'Göz teması', uygulama: 'Görüş alanı', risk: 'Kaybolma' },
          { kural: 'Giysi', uygulama: 'Katman, yedek', risk: 'Hipotermi' },
          { kural: 'Su', uygulama: 'Düzenli', risk: 'Dehidrasyon' },
          { kural: 'Bitki', uygulama: 'Yeme kuralı', risk: 'Zehirlenme' },
          { kural: 'Mola', uygulama: 'Düzenli', risk: 'Yorgunluk' },
        ],
        note: 'Çocukla doğa keşif ortaklığıdır; göz teması ve sınır öğretimi güvenliği sağlar.',
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'Oyunla öğret',
        body: '“Bilmediğini yeme”, “sudan uzak dur” ve “ateşe yaklaşma” kurallarını bir oyun gibi öğretin. Oyun, korkutmadan kalıcı öğrenme sağlar.',
      },
    ],
  },

  {
    id: 'iz-birakmama-etigi',
    title: 'İz Bırakmama: Doğanın Misafiri Olmak',
    kicker: 'Atık · Ateş · Saygı',
    intro:
      'Doğada bıraktığın iz, senden sonra gelenin deneyimini belirler. Ve iyi misafir, iz bırakmaz.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'İz bırakmama, doğada minimum etkiyle bulunma ilkesidir. Bu, bir kural değil, bir etiktir. Doğa, bir ev değil, bir misafirliktir. Ve iyi misafir, geldiğinden daha temiz bırakır. Bu yüzden iz bırakmama, bir sorumluluktur.',
          'İlk kural, çöpü geri götürmektir. “Çöpe atarım” yaklaşımı, doğada işlemez. Çünkü çöp kutuları her yerde yoktur. Bu yüzden çöp, çantada taşınmalı ve eve getirilmelidir.',
          'İkinci kural, organik atıktır. Meyve kabuğu bile, doğada aylarca kalabilir. Bu yüzden organik atık da geri götürülmelidir. “Doğal, çürür” inanışı, her zaman doğru değildir.',
          'Üçüncü kural, tuvalettir. İnsan atığı, su kaynaklarını kirletir. Bu yüzden tuvalet, su kaynağından en az altmış metre uzakta ve toprakla gömülerek yapılmalıdır. Bu, hijyen ve çevre meselesidir.',
          'Dördüncü kural, ateştir. Ateş, toprakta iz bırakır. Bu yüzden ateş, mevcut bir ocakta veya taş çember içinde yakılmalıdır. Kül, tamamen soğuduktan sonra dağıtılmalıdır. Bu yüzden ateş, dikkatli yönetilmelidir.',
          'Beşinci kural, yoldur. Patika dışına çıkmak, bitki örtüsüne zarar verir. Bu yüzden mevcut yol kullanılmalıdır. Bu, erozyonu ve tahribatı azaltır.',
          'Altıncı kural, vahşi yaşamdır. Hayvanları beslemek, onların davranışını değiştirir. Bu yüzden beslemek, iyi niyetli ama zararlı bir davranıştır. Ve bu, hayvanı insana bağımlı kılar.',
          'Yedinci kural, bitkidir. Çiçek toplamak, bitkinin üremesini engeller. Bu yüzden fotoğraf çekmek, toplamaktan iyidir. Bu, doğanın dengesini korur.',
          'Sekizinci kural, sestir. Yüksek ses, hayvanları rahatsız eder. Bu yüzden sessizlik, bir saygı biçimidir. Ve sessizlik, doğayı daha iyi gözlemeyi sağlar.',
          'Dokuzuncu kural, kalabalıktır. Kalabalık grup, doğayı daha çok yorar. Bu yüzden küçük grup, daha az etki yaratır. Bu, bir farkındalık meselesidir.',
          'Onuncu kural, öğretmektir. İz bırakmama, bir kültürdür. Bu kültür, çocuklara ve arkadaşlara aktarılmalıdır. Bu yüzden öğretmek, en büyük katkıdır.',
          'Sonuçta iz bırakmama, atık, ateş ve saygının birleşimidir. Doğanın misafiri olmak, iz bırakmamaktır. Çöpünü götür, ateşi söndür ve sessiz ol. İyi misafirlik, iyi bir saygının ürünüdür.',
        ],
      },
      {
        type: 'table',
        title: 'İz bırakmama ilkeleri',
        columns: [
          { key: 'ilke', label: 'İlke' },
          { key: 'uygulama', label: 'Uygulama' },
          { key: 'etki', label: 'Etki' },
        ],
        rows: [
          { ilke: 'Çöp', uygulama: 'Geri götür', etki: 'Temizlik' },
          { ilke: 'Tuvalet', uygulama: 'Uzak, göm', etki: 'Su koruma' },
          { ilke: 'Ateş', uygulama: 'Ocak, söndür', etki: 'Yangın önleme' },
          { ilke: 'Yol', uygulama: 'Patika', etki: 'Erozyon' },
          { ilke: 'Yaban', uygulama: 'Besleme', etki: 'Denge' },
        ],
        note: 'Doğa ev değil misafirliktir; iyi misafir geldiğinden temiz bırakır.',
      },
      {
        type: 'callout',
        tone: 'info',
        title: 'Organik atık',
        body: 'Meyve kabuğu gibi organik atıklar bile doğada aylarca kalabilir ve hayvan davranışını değiştirebilir. Bu yüzden onları da geri götürmek gerekir.',
      },
    ],
  },

  {
    id: 'doga-ilk-yardim',
    title: 'Doğada İlk Yardım: Uzakta Müdahale',
    kicker: 'Triyaj · Sabitleme · Tahliye',
    intro:
      'Doğada ilk yardım, hastaneye uzaklıkla başlar. Ve bu uzaklık, her müdahaleyi daha kritik kılar.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Doğada ilk yardım, profesyonel yardımın uzak olduğu koşullarda yapılan müdahaledir. Bu, bir şehirdeki ilk yardımdan farklıdır. Çünkü ambulans, dakikalar değil saatler uzakta olabilir. Bu yüzden doğada ilk yardım, hem müdahale hem tahliye planıdır.',
          'İlk adım, güvenliktir. Yardım eden kişi, kendini riske atmamalıdır. Çünkü yaralı bir yardımcı, iki yaralı demektir. Bu yüzden çevre güvenliği, ilk adımdır.',
          'İkinci adım, triyajdır. Birden fazla yaralı varsa, öncelik belirlenmelidir. Hayatı tehdit eden durumlar önce gelir. Bu yüzden triyaj, kaynak yönetimidir.',
          'Üçüncü adım, kanamadır. Kanama, en hızlı hayat kaybıdır. Bu yüzden kanayan bölgeye doğrudan baskı uygulanmalıdır. Temiz bez veya giysi kullanılabilir. Bu yüzden baskı, ilk müdahaledir.',
          'Dördüncü adım, solunumdur. Solunum yoksa, temel yaşam desteği gerekir. Ancak doğada, bu konuda eğitim şarttır. Bu yüzden eğitim, bir zorunluluktur.',
          'Beşinci adım, kırıktır. Kırık şüphesinde, bölge hareket ettirilmemeli ve sabitlenmelidir. Doğal malzeme (dal, bez) atel olarak kullanılabilir. Bu yüzden sabitleme, tahliyeyi kolaylaştırır.',
          'Altıncı adım, hipotermidir. Yaralı, sıcak tutulmalıdır. Islak giysi çıkarılmalı ve kuru katman eklenmelidir. Bu yüzden ısı, hayat kurtarır.',
          'Yedinci adım, sudur. Yaralı, bilinçliyse su verilebilir. Ancak bilinçsiz veya karın yaralanması varsa, su verilmemelidir. Bu yüzden su, duruma göre verilir.',
          'Sekizinci adım, tahliyedir. Yaralı, güvenli bir noktaya taşınmalıdır. Ancak omurga yaralanması şüphesinde, hareket ettirmemek gerekir. Bu yüzden tahliye, dikkatli planlanmalıdır.',
          'Dokuzuncu adım, işarettir. Kurtarma ekipleri için işaret bırakılmalıdır. Düdük, ayna ve fener; işaret araçlarıdır. Bu yüzden işaret, kurtarma şansını artırır.',
          'Onuncu adım, kayıttır. Yaralının durumu ve yapılan müdahaleler not edilmelidir. Bu, sağlık ekibine bilgi sağlar. Bu yüzden kayıt, tedavinin parçasıdır.',
          'On birinci adım, sakinliktir. Yaralı ve ekip, sakin tutulmalıdır. Panik, durumu kötüleştirir. Bu yüzden sakinlik, bir tedavidir.',
          'Sonuçta doğada ilk yardım, triyaj, sabitleme ve tahliyenin birleşimidir. Hastaneye uzaklık, her müdahaleyi kritik kılar. Güvenliği sağla, kanamayı durdur ve işaret bırak. İyi ilk yardım, iyi bir hazırlığın ürünüdür.',
        ],
      },
      {
        type: 'table',
        title: 'Doğada ilk yardım',
        columns: [
          { key: 'adim', label: 'Adım' },
          { key: 'eylem', label: 'Eylem' },
          { key: 'risk', label: 'Risk' },
        ],
        rows: [
          { adim: 'Güvenlik', eylem: 'Çevre kontrolü', risk: 'İkinci yaralı' },
          { adim: 'Triyaj', eylem: 'Öncelik', risk: 'Kaynak israfı' },
          { adim: 'Kanama', eylem: 'Baskı', risk: 'Şok' },
          { adim: 'Kırık', eylem: 'Sabitleme', risk: 'Damar hasarı' },
          { adim: 'Tahliye', eylem: 'Güvenli taşıma', risk: 'Omurga' },
        ],
        note: 'Doğada ilk yardım hem müdahale hem tahliye planıdır; güvenlik ve kanama kontrolü önce gelir.',
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'Yardımcı güvenliği',
        body: 'Kendini riske atan yardımcı, iki yaralı demektir. Çevre güvenliğini sağlamadan müdahaleye başlamayın.',
      },
    ],
  },
]
