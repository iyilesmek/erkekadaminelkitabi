export const part3 = [
  {
    id: 'fizyoloji',
    group: 'Bilim',
    title: "Futbolcunun fizyolojisi: neden 90 dakika bu kadar zor",
    kicker: "Aerobik · Anaerobik · Yorgunluk",
    intro:
      "Bir futbolcu, maç başına on kilometreden fazla koşar; bunun yalnızca küçük bir kısmı sprinttir. Oyun, iki enerji sisteminin sürekli dansıdır.",
    paragraphs: [
      "Futbol, düşük yoğunluklu koşunun içine serpiştirilmiş yüksek yoğunluklu patlamalardan oluşur. Bir orta saha oyuncusu, maç boyunca on bir ila on üç kilometre koşar. Bu mesafenin yaklaşık yüzde onu yüksek hızlı koşudur; geri kalanı yürüme, jogging ve düşük tempolu koşudur. Bu profil, futbolu bir maraton veya bir sprintten ayırır. Futbol, aralıklı bir dayanıklılık sporudur.",
      "Vücut, iki enerji sistemiyle çalışır. Aerobik sistem, oksijenle uzun süreli enerji üretir; düşük ve orta yoğunlukta baskındır. Anaerobik sistem, oksijensiz kısa süreli enerji üretir; sprint ve patlamalarda devreye girer. Futbolcu, maç boyunca bu iki sistemi sürekli değiştirir. Bu yüzden futbolcu, hem dayanıklı hem patlayıcı olmalıdır.",
      "Aerobik kapasite, maçın temelidir. Yüksek aerobik kapasite, toparlanmayı hızlandırır; böylece oyuncu, sprintler arasında daha hızlı dinlenir. Bu yüzden bölge 2 antrenmanı, futbolcunun gizli silahıdır. Yüksek VO2max, maçın sonunda hâlâ koşabilen oyuncunun sırrıdır.",
      "Anaerobik kapasite, patlamaların kaynağıdır. Sprint, şut ve sıçrama, anaerobik sistemle çalışır. Ancak bu sistem sınırlıdır; laktik asit birikimi, kasları yorar. Bu yüzden futbolda tekrarlı sprint yeteneği, tek seferlik sprintten daha önemlidir. Maç, onlarca sprintin toplamıdır.",
      "Yorgunluk, maçın sonunda belirginleşir. İkinci yarının son on beş dakikasında, sprint sayısı ve yoğunluk düşer; hata oranı artar. Gollerin önemli bir kısmı, bu dönemde atılır. Bu yüzden kondisyon, sadece fiziksel değil, taktiksel bir silahtır. Yorgun rakip, hata yapar.",
      "Kas lifleri, iki tiptir. Yavaş kasılan lifler, dayanıklılık sağlar; hızlı kasılan lifler, güç ve hız sağlar. Futbolcu, her iki lif tipini de geliştirmelidir. Bu yüzden antrenman, hem uzun koşu hem sprint içermelidir. Tek yönlü antrenman, tek yönlü futbolcu üretir.",
      "Toparlanma, fizyolojinin görünmez parçasıdır. Maç sonrası kas hasarı, 48 ila 72 saat sürer. Bu sürede uyku, beslenme ve hafif hareket, toparlanmayı hızlandırır. Yetersiz toparlanma, sakatlık ve performans düşüşü getirir. En iyi antrenman, iyi toparlanmadır.",
      "Sıcaklık ve nem, fizyolojiyi doğrudan etkiler. Sıcak havada vücut, ısıyı atmak için kanı cilde yönlendirir; bu, kaslara giden kanı azaltır ve performansı düşürür. Bu yüzden sıcak iklimde oynanan maçlar, daha düşük tempoda geçer. İklim, taktiğin sessiz belirleyicisidir.",
      "Sonuçta futbol fizyolojisi, bir denge bilimidir. Ne saf dayanıklılık ne saf patlama; ikisinin doğru karışımı. En iyi futbolcu, en hızlı değil, en hızlı toparlanan oyuncudur. Çünkü maç, toparlanmaların toplamıdır.",
    ],
    table: {
      title: "Maç içi fiziksel yük",
      columns: [
        { key: "metrik", label: "Metrik" },
        { key: "deger", label: "Tipik değer" },
        { key: "onem", label: "Önemi" },
      ],
      rows: [
        { metrik: "Toplam mesafe", deger: "10-13 km", onem: "Genel dayanıklılık" },
        { metrik: "Yüksek hızlı koşu", deger: "1-2 km", onem: "Patlayıcılık" },
        { metrik: "Sprint sayısı", deger: "20-40", onem: "Tekrarlı sprint" },
        { metrik: "VO2max", deger: "55-65 ml/kg", onem: "Toparlanma" },
      ],
    },
    note: "Futbol, aralıklı dayanıklılık sporudur; ne maraton ne sprint.",
  },

  {
    id: 'antrenman-periodizasyon',
    group: 'Bilim',
    title: "Antrenman periodizasyonu: sezonu planlamak",
    kicker: "Hacim · Yoğunluk · Zirve",
    intro:
      "Bir sezon, rastgele antrenmanların toplamı değildir. Hazırlık, yarışma ve toparlanma dönemleri, birbirine bağlı bir takvimdir.",
    paragraphs: [
      "Periodizasyon, antrenmanın zaman içinde planlanmasıdır. Sezon, üç ana döneme ayrılır: hazırlık, yarışma ve geçiş. Her dönem, farklı bir hedefe hizmet eder. Plansız antrenman, rastgele birikim; periodizasyon, hedefli birikim üretir.",
      "Hazırlık dönemi, genel fiziksel kapasiteyi kurar. Hacim yüksek, yoğunluk düşüktür. Bu dönemde aerobik taban, kas dayanıklılığı ve hareket kalitesi geliştirilir. Acele edip yoğunluğa erken geçmek, sakatlık riskini artırır. Temel ne kadar sağlamsa, zirve o kadar yüksek olur.",
      "Yarışma dönemi, yoğunluğu artırıp hacmi düşürür. Amaç, performansı maç gününe taşımaktır. Bu dönemde teknik ve taktik ağırlık kazanır; kondisyon korunur. Yeni beceri öğrenmek için yanlış zamandır; öğrenilen pekiştirilir.",
      "Geçiş dönemi, aktif dinlenmedir. Hacim ve yoğunluk düşer; farklı aktiviteler denenir. Amaç, fiziksel ve zihinsel tazelenmedir. Tamamen hareketsiz kalmak da yanlıştır; hafif hareket, toparlanmayı hızlandırır.",
      "Haftalık döngü (mikro döngü), maç gününe göre planlanır. Maçtan sonraki gün toparlanma; maçtan üç gün önce yüklenme; maçtan bir gün önce hafifletme (tapering). Bu ritim, oyuncuyu maç gününe en hazır hâlde getirir. Maç günü, antrenmanın değil, planın sonucudur.",
      "Yük yönetimi, sakatlığı önlemenin anahtarıdır. Haftalık yük artışı yüzde onu geçmemelidir. Ani artış, kas ve tendonu zorlar. Yük, sadece mesafe değil; sprint sayısı, yön değişimi ve çarpışma da içerir. Toplam yük, tüm bileşenlerin toplamıdır.",
      "Deload (azaltma) haftası, her dört ila altı haftada bir yapılır. Hacim yüzde kırk ila elli düşürülür; yoğunluk korunur. Amaç, birikmiş yorgunluğu atmak ve süper telafiye zemin hazırlamaktır. Deload, gerileme değil, yatırımdır.",
      "Bireyselleştirme, modern periodizasyonun temelidir. Her oyuncunun toparlanma hızı, yaşı ve geçmişi farklıdır. Aynı program, herkese uymaz. GPS ve yük takibi, bireysel planlamayı mümkün kılar. Tek beden, tek program yanlıştır.",
      "Sonuçta periodizasyon, bir sabır sanatıdır. En hızlı sonuç değil, en sürdürülebilir sonuç hedeflenir. Sezon, bir maratondur; her hafta bir adımdır. Doğru plan, oyuncuyu mayısta da taze tutar.",
    ],
    table: {
      title: "Sezon dönemleri",
      columns: [
        { key: "donem", label: "Dönem" },
        { key: "hacim", label: "Hacim" },
        { key: "odak", label: "Odak" },
      ],
      rows: [
        { donem: "Hazırlık", hacim: "Yüksek", odak: "Temel kapasite" },
        { donem: "Yarışma", hacim: "Orta", odak: "Performans" },
        { donem: "Deload", hacim: "Düşük", odak: "Toparlanma" },
        { donem: "Geçiş", hacim: "Çok düşük", odak: "Tazelenme" },
      ],
    },
    note: "En iyi antrenman, oyuncuyu mayısta da taze tutan antrenmandır.",
  },

  {
    id: 'beslenme',
    group: 'Bilim',
    title: "Futbolcunun beslenmesi: yakıt ve onarım",
    kicker: "Karbonhidrat · Protein · Sıvı",
    intro:
      "Futbolcu, bir motor gibidir: yakıtı karbonhidrat, onarımı protein, soğutması sudur. Yanlış yakıt, en iyi motoru bile durdurur.",
    paragraphs: [
      "Karbonhidrat, futbolcunun ana yakıtıdır. Yüksek yoğunluklu koşu ve sprint, kas glikojeniyle çalışır. Glikojen depoları boşalırsa, performans düşer ve yorgunluk artar. Bu yüzden maç öncesi karbonhidrat yüklemesi, futbolcunun temel stratejisidir.",
      "Maç öncesi öğün, üç ila dört saat önce yenir. Kompleks karbonhidrat, orta protein ve düşük yağ tercih edilir. Ağır ve yağlı yemek, sindirimi yavaşlatır ve maç sırasında rahatsızlık yapar. Tanıdık yiyecek, yeni denemeden daha güvenlidir. Maç günü, mutfak deneyi günü değildir.",
      "Maç sırasında, özellikle ikinci yarıda, karbonhidrat takviyesi performansı korur. Spor içeceği veya jel, kas glikojenini destekler. Ancak aşırı tüketim, mide sorunlarına yol açar. Doz, bireysel olarak ayarlanmalıdır.",
      "Maç sonrası, ilk otuz dakika kritiktir. Kas glikojeni hızla yenilenmelidir; bu yüzden karbonhidrat ve protein birlikte alınır. Protein, kas onarımını başlatır; karbonhidrat, depoları doldurur. Bu «pencere», sanıldığı kadar dar değildir ama erken başlamak avantajdır.",
      "Protein, kas onarımının temelidir. Futbolcu için günlük protein ihtiyacı, vücut ağırlığının kilogramı başına 1,4 ila 2,0 gramdır. Protein, öğünlere dağıtılmalıdır. Tek öğünde yığmak, sentezi artırmaz. Yumurta, tavuk, balık, süt ürünleri ve baklagil, iyi kaynaklardır.",
      "Sıvı ve elektrolit, performansın görünmez parçasıdır. Yüzde iki sıvı kaybı, güç ve dayanıklılığı düşürür. İdrar rengi, pratik bir göstergedir. Maç öncesi, sırasında ve sonrasında su alınmalıdır. Uzun ve yoğun maçlarda, elektrolitli içecek gerekir.",
      "Takviyeler, beslenmenin yerini tutmaz. En kanıtlı takviyeler: kreatin (güç), kafein (performans), D vitamini (eksikse) ve omega-3. Geri kalanı çoğunlukla pazarlamadır. Takviye, iyi beslenmeyi tamamlar; kötü beslenmeyi düzeltmez.",
      "Alkol, toparlanmayı bozar. Kas onarımını yavaşlatır, uykuyu böler ve sıvı kaybını artırır. Maç sonrası kutlama, performansın bedelini sonraki gün ödetir. Profesyonel futbolcu, alkolü sınırlar.",
      "Sonuçta beslenme, bir disiplin işidir. Yetenek maçı kazandırır; beslenme, yeteneğin sürdürülebilirliğini sağlar. En iyi futbolcu, en iyi yemek yiyen değil, en tutarlı beslenen oyuncudur.",
    ],
    table: {
      title: "Günlük beslenme çerçevesi",
      columns: [
        { key: "ogun", label: "Öğün" },
        { key: "icerik", label: "İçerik" },
        { key: "amac", label: "Amaç" },
      ],
      rows: [
        { ogun: "Kahvaltı", icerik: "Yulaf, yumurta, meyve", amac: "Günlük yakıt" },
        { ogun: "Öğle", icerik: "Tahıl, protein, sebze", amac: "Denge" },
        { ogun: "Maç öncesi", icerik: "Makarna, tavuk", amac: "Glikojen" },
        { ogun: "Maç sonrası", icerik: "Protein + karbonhidrat", amac: "Onarım" },
        { ogun: "Akşam", icerik: "Balık, sebze", amac: "Toparlanma" },
      ],
    },
    note: "Yetenek maçı kazandırır; beslenme yeteneğin sürekliliğini sağlar.",
  },

  {
    id: 'sakatlik',
    group: 'Bilim',
    title: "Sakatlıklar: neden olur, nasıl önlenir",
    kicker: "Kas · Bağ · Yük",
    intro:
      "Futbolda sakatlıkların çoğu kötü şanstan değil, yönetilemeyen yükten doğar. Önleme, tedaviden ucuzdur.",
    paragraphs: [
      "Futbolda en sık görülen sakatlıklar kas zorlanmaları, bağ yaralanmaları ve ayak bileği burkulmalarıdır. Uyluk arkası (hamstring) zorlanması, en yaygın sakatlıktır. Bu sakatlıklar, genellikle ani hızlanma veya yavaşlama sırasında oluşur. Kas, yüklenmeye hazır değilse yırtılır.",
      "Hamstring sakatlıkları, tekrarlama eğilimindedir. Yanlış veya eksik rehabilitasyon, nüksü artırır. Bu yüzden dönüş, ağrısız günle değil, güç ve hız testleriyle yapılmalıdır. Erken dönüş, ikinci sakatlığın davetiyesidir.",
      "Ön çapraz bağ (ACL) yaralanması, en ciddi sakatlıklardan biridir. Genellikle ani yön değişimi veya yanlış iniş sırasında oluşur. Kadın futbolcularda daha sık görülür; hormonal ve biyomekanik faktörler rol oynar. Önleme programları (denge, kuvvet, iniş tekniği), riski azaltır.",
      "Ayak bileği burkulması, en yaygın sakatlıktır. Yanlış basma veya çarpışma sonucu oluşur. Erken müdahale (buz, sıkıştırma, yükseltme) ve kademeli yüklenme, iyileşmeyi hızlandırır. Tekrarlayan burkulma, kronik instabiliteye yol açar.",
      "Yük yönetimi, önlemenin temelidir. Ani yük artışı, kas ve tendonu zorlar. Haftalık yük artışı, yüzde onu geçmemelidir. Yük, sadece mesafe değil; sprint, yön değişimi ve çarpışma da içerir. Toplam yük, tüm bileşenlerin toplamıdır.",
      "Isınma, sakatlığı önlemenin en basit yoludur. Dinamik ısınma, kas sıcaklığını ve esnekliğini artırır. Statik germe, antrenman öncesi kuvveti geçici düşürebilir. Bu yüzden ısınmada dinamik, soğumada statik tercih edilir.",
      "Kuvvet dengesi, sakatlığı önler. Sağ ve sol bacak arasındaki güç farkı, sakatlık riskini artırır. Bu yüzden tek bacak çalışmaları, denge antrenmanının parçasıdır. Simetri, sağlığın göstergesidir.",
      "Rehabilitasyon, kademeli olmalıdır. Ağrısız hareket açıklığı, sonra düşük yükle kuvvet, sonra tam yük ve spora özgü hareket. Her aşama, bir öncekinin kriteri sağlanmadan geçilmez. Sabır, sakatlığın en iyi ilacıdır.",
      "Sonuçta sakatlık, futbolun kaçınılmaz riskidir; ama yönetilebilir. Doğru yük, doğru ısınma ve doğru toparlanma, riski büyük ölçüde azaltır. En iyi tedavi, sakatlanmamaktır.",
    ],
    table: {
      title: "Yaygın sakatlıklar",
      columns: [
        { key: "sakatlik", label: "Sakatlık" },
        { key: "neden", label: "Neden" },
        { key: "onlem", label: "Önlem" },
      ],
      rows: [
        { sakatlik: "Hamstring", neden: "Ani hızlanma", onlem: "Eksantrik kuvvet" },
        { sakatlik: "ACL", neden: "Yön değişimi", onlem: "İniş tekniği" },
        { sakatlik: "Ayak bileği", neden: "Yanlış basma", onlem: "Denge, bant" },
        { sakatlik: "Kasık", neden: "Aşırı yük", onlem: "Kalça kuvveti" },
      ],
    },
    note: "En iyi tedavi, sakatlanmamaktır.",
  },

  {
    id: 'zihinsel-oyun',
    group: 'Bilim',
    title: "Zihinsel oyun: baskı altında karar vermek",
    kicker: "Odak · Özgüven · Dayanıklılık",
    intro:
      "Futbol, bedenle oynanır ama zihinle kazanılır. Penaltı noktasındaki bir oyuncunun en büyük rakibi, karşısındaki kaleci değil, kendi düşünceleridir.",
    paragraphs: [
      "Futbolda zihinsel beceri, teknik kadar belirleyicidir. Bir oyuncu, antrenmanda mükemmel penaltı atabilir; ancak seksen bin kişi önünde aynı penaltıyı kaçırabilir. Fark, teknik değil, zihinsel baskıdır. Bu yüzden zihinsel antrenman, fiziksel antrenman kadar gereklidir.",
      "Odaklanma, zihinsel becerinin temelidir. Futbol, sürekli dikkat gerektirir; ancak dikkat, sürekli aynı yoğunlukta tutulamaz. İyi oyuncular, dikkati kritik anlarda yoğunlaştırır, diğer anlarda dinlendirir. Bu, bilinçli bir enerji yönetimidir.",
      "Özgüven, performansın motorudur. Aşırı özgüven, rehavete; düşük özgüven, çekingenliğe yol açar. Doğru özgüven, gerçekçi bir öz değerlendirmedir. Özgüven, sonuçlardan değil, hazırlıktan gelir. İyi hazırlanan oyuncu, kendine güvenir.",
      "Baskı, kaçınılmazdır. Ancak baskı, yorumlanan bir duygudur. Aynı durum, bir oyuncu için tehdit, diğeri için fırsat olabilir. Baskıyı «heyecan» olarak yeniden çerçevelemek, performansı artırır. Bu, bilişsel yeniden çerçeveleme becerisidir.",
      "Hata yönetimi, dayanıklılığın anahtarıdır. Her oyuncu hata yapar; önemli olan, hatadan sonraki tepkidir. Hatayı takıntı hâline getiren oyuncu, sonraki pozisyonlarda dikkatini kaybeder. Hatayı kabul edip devam eden oyuncu, oyunda kalır. Kısa hafıza, bir erdemdir.",
      "Liderlik, zihinsel bir beceridir. Kaptan, sahadaki duygusal iklimi yönetir. Sakin kaptan, takımı sakinleştirir; panik kaptan, panik yayar. Liderlik, bağırmak değil, örnek olmaktır. En iyi lider, kriz anında en sakin olandır.",
      "Rutinler, zihinsel hazırlığı destekler. Penaltı öncesi nefes, serbest vuruş öncesi odaklanma, maç öncesi görselleştirme. Rutinler, belirsizliği azaltır ve kontrol hissi verir. Kontrol hissi, baskıyı düşürür.",
      "Zihinsel yorgunluk, fiziksel yorgunluk kadar gerçektir. Uzun sezon, sürekli seyahat ve medya baskısı, zihni tüketir. Bu yüzden dinlenme, sadece beden için değil, zihin için de gereklidir. Zihinsel toparlanma, performansın parçasıdır.",
      "Sonuçta zihinsel oyun, görünmez bir sahadır. Teknik ve fizik, bu sahada birleşir. En iyi oyuncu, en güçlü zihinle oynayan oyuncudur. Çünkü son dakikada karar veren, beden değil, zihindir.",
    ],
    table: {
      title: "Zihinsel beceriler",
      columns: [
        { key: "beceri", label: "Beceri" },
        { key: "tanim", label: "Tanım" },
        { key: "fayda", label: "Fayda" },
      ],
      rows: [
        { beceri: "Odak", tanim: "Dikkat yönetimi", fayda: "Kritik an performansı" },
        { beceri: "Özgüven", tanim: "Gerçekçi öz değer", fayda: "Kararlılık" },
        { beceri: "Dayanıklılık", tanim: "Hata sonrası devam", fayda: "İstikrar" },
        { beceri: "Liderlik", tanim: "Duygu yönetimi", fayda: "Takım iklimi" },
      ],
    },
    note: "Son dakikada karar veren beden değil, zihindir.",
  },
]
