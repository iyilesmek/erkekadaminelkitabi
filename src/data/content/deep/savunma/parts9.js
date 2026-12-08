export const savunmaParts9 = [
  {
    id: 'yarı-iletken',
    title: 'Savunma Elektroniği ve Yarı İletken Bağımlılığı',
    kicker: 'Çip · Radar · Tedarik',
    intro:
      'Modern silahın beyni çiptir. Ve çip, çoğu zaman sınırın ötesinde üretilir.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Savunma elektroniği, modern silah sistemlerinin görünmez beynidir. Radar, atış kontrol, haberleşme, seyrüsefer ve elektronik harp; hepsi yarı iletkenlere dayanır. Bir savaş uçağının yeteneği, gövdesinden çok, içindeki çiplerle ölçülür. Ve bu çipler, savunmanın en kritik bağımlılığıdır.',
          'Yarı iletken üretimi, küresel bir tedarik zinciridir. Tasarım, üretim, paketleme ve test; çoğu zaman farklı ülkelerde yapılır. Bu dağıtık yapı, verimlilik sağlar; ama aynı zamanda kırılganlık yaratır. Bir ülkenin çip üretimini kesmesi, tüm bir silah programını durdurabilir. Tedarik zinciri, bir stratejik silahtır.',
          'Askeri çipler, ticari çiplerden farklıdır. Askeri çip, geniş sıcaklık aralığında, radyasyona dayanıklı ve uzun ömürlü olmalıdır. Bu, daha pahalı ve daha yavaş üretim demektir. Ancak güvenilirlik, bedeli hak eder. Bir çipin arızası, bir uçağın kaybı olabilir.',
          'FPGA ve ASIC, askeri elektroniğin temel taşlarıdır. FPGA (field-programmable gate array), programlanabilir bir çiptir; esneklik sağlar. ASIC (application-specific integrated circuit), belirli bir iş için tasarlanmıştır; performans ve verimlilik sağlar. Her ikisi de radar ve sinyal işlemede kullanılır. Ve her ikisi de tasarım uzmanlığı gerektirir.',
          'GaN (galyum nitrür), radar teknolojisinin yeni motorudur. GaN, yüksek güçte ve yüksek frekansta çalışabilir. Bu, daha güçlü ve daha kompakt radarlar demektir. AESA radarlarının performansı, büyük ölçüde GaN teknolojisine bağlıdır. Ve GaN, tedarik zincirinde kritik bir düğümdür.',
          'Çip bağımlılığı, savunma planlamasının merkezindedir. Bir ülke, kendi çipini üretemiyorsa, tedarik kesintisine açıktır. Bu yüzden yerlileştirme ve çoklu tedarikçi stratejisi kritiktir. Ancak yarı iletken yatırımı, on yıllar ve milyarlar gerektirir. Sabır, bu yatırımın anahtarıdır.',
          'Yazılım, çipin ruhudur. Bir radar, donanım kadar yazılıma da bağlıdır. Sinyal işleme, hedef tespiti ve karar destek; hepsi yazılımla çalışır. Ve yazılım, güncellenebilir; bu da bir avantajdır. Ancak yazılım, siber saldırıya açıktır. Ve siber saldırı, donanım arızasından daha sinsi olabilir.',
          'Radyasyona dayanıklılık (rad-hard), uzay ve nükleer ortamlar için kritiktir. Radyasyon, çiplerde hata üretebilir. Bu yüzden rad-hard çipler, özel tasarım ve test gerektirir. Ve bu çipler, çok daha pahalıdır. Ancak uzaydaki bir uydu, rad-hard olmadan çalışamaz.',
          'Çip üretim kapasitesi, stratejik bir kaynaktır. Dünyadaki ileri çip üretimi, birkaç fabrikada yoğunlaşmıştır. Bu yoğunlaşma, jeopolitik bir kırılganlık yaratır. Bir bölgedeki kriz, tüm dünyanın çip tedarikini etkileyebilir. Bu yüzden çip, artık bir ulusal güvenlik meselesidir.',
          'Sonuçta savunma elektroniği ve yarı iletken, modern savunmanın görünmez temelidir. Çip, radar ve tedarik; bu üç unsur, elektroniğin temelidir. Silahın gücü, çipin gücüyle sınırlıdır. Ve çip, çoğu zaman sınırın ötesinde üretilir. Bu bağımlılık, savunmanın en sessiz ama en kritik sorunudur.',
        ],
      },
      {
        type: 'table',
        title: 'Kritik bileşenler',
        columns: [
          { key: 'bilesen', label: 'Bileşen' },
          { key: 'islev', label: 'İşlev' },
          { key: 'bagimlilik', label: 'Bağımlılık' },
        ],
        rows: [
          { bilesen: 'GaN', islev: 'Radar gücü', bagimlilik: 'Tedarik zinciri' },
          { bilesen: 'FPGA', islev: 'Esnek işleme', bagimlilik: 'Tasarım' },
          { bilesen: 'Rad-hard çip', islev: 'Uzay, nükleer', bagimlilik: 'Özel üretim' },
          { bilesen: 'Yazılım', islev: 'Sinyal, karar', bagimlilik: 'Siber güvenlik' },
        ],
        note: 'Silahın gücü, çipin gücüyle sınırlıdır; çip ise çoğu zaman sınırın ötesinde üretilir.',
      },
    ],
  },

  {
    id: 'malzeme',
    title: 'Savunmada Malzeme Bilimi: Zırh ve Kompozit',
    kicker: 'Çelik · Seramik · Kompozit',
    intro:
      'Zırh, kalınlık değil, malzeme bilimidir. Ve her malzeme, bir tehdide cevap verir.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Savunmada malzeme bilimi, silah ve korumanın temelidir. Bir tankın zırhı, bir uçağın gövdesi ve bir merminin çekirdeği; hepsi malzeme özelliklerine dayanır. Ve bu özellikler, muharebe performansını belirler. Malzeme, savunmanın görünmez mimarisidir.',
          'Çelik, klasik zırh malzemesidir. Yüksek sertlik ve dayanıklılık sunar. Ancak çelik, ağırdır; hareket kabiliyetini kısıtlar. Bu yüzden modern zırh, çelik yerine daha hafif ve daha etkili malzemeler kullanır. Çelik, hâlâ temeldir; ama artık tek başına yeterli değildir.',
          'Seramik, zırhın sert yüzüdür. Seramik, yüksek sertliğiyle mermiyi kırar veya yavaşlatır. Ancak seramik, kırılgandır; çoklu vuruşta etkisini kaybeder. Bu yüzden seramik, genellikle bir arka plaka (backing) ile birlikte kullanılır. Ve bu kombinasyon, hem sertlik hem dayanıklılık sağlar.',
          'Kompozit malzeme, hafiflik ve dayanıklılığı birleştirir. Karbon fiber, cam fiber ve aramid (Kevlar); hepsi kompozit takviyedir. Bu malzemeler, uçak gövdesi, kask ve balistik yelekte kullanılır. Kompozit, çelikten hafif ama güçlüdür. Ancak kompozit, onarımı zor ve maliyetlidir.',
          'Reaktif zırh, patlayıcıyla gelen tehdidi dağıtır. Reaktif zırh, bir patlayıcı katman içerir; tehdit çarptığında patlar ve tehdidi saptırır. Bu, tanksavar füzelerine karşı etkilidir. Ancak reaktif zırh, yanındaki piyadeye zarar verebilir. Ve bu, kullanımını sınırlar.',
          'Nükleer, biyolojik ve kimyasal (NBC) koruma, özel malzeme gerektirir. Aktif karbon, filtre ve sızdırmaz kumaş; hepsi NBC korumasının parçasıdır. Bu malzemeler, tehlikeli maddeleri tutar ve vücudu korur. Ancak NBC koruması, hareketi ve iletişimi kısıtlar. Ve bu kısıtlama, muharebe etkinliğini etkiler.',
          'Balistik yelek, korumanın kişisel biçimidir. Yelek, bir dizi katmandan oluşur: kumaş, kompozit ve bazen seramik plaka. Katmanlar, mermiyi yavaşlatır ve enerjisini dağıtır. Ancak yelek, her tehdide karşı korumaz; seviyesi, tehdide göre seçilir. Ve daha yüksek koruma, daha fazla ağırlık demektir.',
          'Malzeme testi, güvenilirliğin temelidir. Bir zırh, laboratuvarda ve sahada test edilmelidir. Test, belirli bir tehdide karşı korumayı ölçer. Ancak test, gerçek muharebeyi tam yansıtmaz. Bu yüzden test ve saha geri bildirimi, birlikte değerlendirilmelidir. Ve değerlendirme, malzemenin gerçek değerini gösterir.',
          'Nanoteknoloji, malzeme biliminin geleceğidir. Nano ölçekte tasarlanan malzemeler, daha hafif ve daha güçlü olabilir. Karbon nanotüp, grafen ve nano seramik; hepsi potansiyel zırh malzemeleridir. Ancak nanoteknoloji, henüz olgunlaşmadı. Ve olgunlaşmamış teknoloji, umut ve belirsizlik taşır.',
          'Sonuçta savunmada malzeme bilimi, zırh ve kompozitin bilimidir. Çelik, seramik ve kompozit; bu üç unsur, malzemenin temelidir. Her malzeme, bir tehdide cevap verir; ama hiçbiri tek başına kusursuz değildir. Doğru kombinasyon, doğru korumayı sağlar. Ve koruma, hayatta kalmanın temelidir.',
        ],
      },
      {
        type: 'table',
        title: 'Zırh malzemeleri',
        columns: [
          { key: 'malzeme', label: 'Malzeme' },
          { key: 'guclu', label: 'Güçlü' },
          { key: 'zayif', label: 'Zayıf' },
        ],
        rows: [
          { malzeme: 'Çelik', guclu: 'Dayanıklı', zayif: 'Ağır' },
          { malzeme: 'Seramik', guclu: 'Sert', zayif: 'Kırılgan' },
          { malzeme: 'Kompozit', guclu: 'Hafif', zayif: 'Onarım zor' },
          { malzeme: 'Reaktif', guclu: 'Füze savunması', zayif: 'Yan etki' },
        ],
        note: 'Her malzeme bir tehdide cevap verir; doğru kombinasyon doğru korumayı sağlar.',
      },
    ],
  },

  {
    id: 'insansiz-gelecek',
    title: 'İnsansız Sistemlerin Geleceği',
    kicker: 'Otonomi · Sürü · Etik',
    intro:
      'İnsansız sistem, pilotu ortadan kaldırır; ama sorumluluğu ortadan kaldırmaz.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'İnsansız sistemler, savunmanın en hızlı gelişen alanıdır. İHA, İDA (insansız deniz aracı) ve İKA (insansız kara aracı); hepsi insan olmadan görev yapar. Bu, maliyet, risk ve süreklilik avantajı sağlar. Ancak insansız sistem, insansız sorumluluk demek değildir. Kararı veren, hâlâ insandır.',
          'Otonomi seviyeleri, insansız sistemlerin sınıflandırmasıdır. Uzaktan kumanda, yarı otonomi ve tam otonomi; her seviye, farklı bir insan katılımı gerektirir. Uzaktan kumanda, bir pilotun sürekli kontrolünü gerektirir. Tam otonomi, sistemin kendi karar vermesini sağlar. Ancak tam otonomi, etik ve hukuki soruları beraberinde getirir.',
          'Sürü (swarm), insansız sistemlerin yeni paradigmasıdır. Onlarca veya yüzlerce İHA, koordineli biçimde hareket eder. Sürü, tek bir sistemin yapamayacağı görevleri yapabilir. Ancak sürü, iletişim ve koordinasyon gerektirir. Ve iletişim kesildiğinde, sürü dağılır. Dağılan sürü, etkisiz bir kalabalıktır.',
          'İnsansız sistemler, maliyet asimetrisi yaratır. Ucuz bir İHA, pahalı bir sistemi tehdit edebilir. Bu asimetri, savunma ekonomisini değiştirir. Bir İHA’yı düşürmek için pahalı bir füze kullanmak, sürdürülemez. Bu yüzden karşı-İHA, uygun maliyetli çözümler gerektirir. Ve maliyet, yeni bir muharebe boyutudur.',
          'İnsansız sistemler, risk algısını değiştirir. Pilot kaybı riski olmadığında, komutan daha cesur kararlar alabilir. Bu, caydırıcılığı etkiler; ama aynı zamanda tırmanma riskini artırır. Riskin azalması, çatışmanın eşiğini düşürebilir. Ve düşen eşik, daha fazla çatışma demektir. Bu, insansız sistemlerin görünmez paradoksudur.',
          'Yapay zekâ, insansız sistemlerin beynidir. Yapay zekâ, hedef tespiti, rota planlaması ve karar destek sağlar. Ancak yapay zekâ, eğitim verisine bağlıdır. Ve hatalı veya eksik veri, yanlış karar üretir. Bu yüzden yapay zekâ, insan denetimiyle çalışmalıdır. Ve denetim, güvenilirliğin temelidir.',
          'Otonom silah sistemleri, en tartışmalı alandır. Bir makinenin ölüm-kalım kararı vermesi, hukuki ve ahlaki sorunlar doğurur. "Anlamlı insan kontrolü" ilkesi, birçok ülke tarafından savunulur. Bu ilke, kararın insanda kalmasını gerektirir. Ancak teknoloji ilerledikçe, bu ilkeyi korumak zorlaşır. Ve zorlaşan koruma, yeni düzenlemeler gerektirir.',
          'İnsansız sistemler ve hukuk, birlikte evrilmelidir. Bir İHA’nın yanlış hedefi vurması, kimin sorumluluğudur? Operatör, komutan, tasarımcı veya devlet? Bu soru, henüz net bir cevaba sahip değil. Ancak cevapsız soru, sorumsuzluk değildir. Ve sorumsuzluk, en büyük tehlikedir.',
          'İnsansız sistemler, savunmanın demokratikleşmesini de getirir. Ucuz İHA’lar, küçük aktörlerin bile güçlü sistemleri tehdit etmesini sağlar. Bu, güç dengesini değiştirir. Ancak bu demokratikleşme, istikrarsızlık da yaratabilir. Çünkü daha fazla aktör, daha fazla risk demektir.',
          'Sonuçta insansız sistemler, savunmanın geleceğidir. Otonomi, sürü ve etik; bu üç unsur, insansız sistemlerin temelidir. Pilot ortadan kalkar; ama sorumluluk kalkmaz. Ve sorumluluk, insanın en temel görevidir. Teknoloji ilerler; ama insan, merkezde kalmalıdır.',
        ],
      },
      {
        type: 'table',
        title: 'Otonomi seviyeleri',
        columns: [
          { key: 'seviye', label: 'Seviye' },
          { key: 'kontrol', label: 'Kontrol' },
          { key: 'risk', label: 'Risk' },
        ],
        rows: [
          { seviye: 'Uzaktan kumanda', kontrol: 'Sürekli insan', risk: 'İletişim' },
          { seviye: 'Yarı otonom', kontrol: 'İnsan denetimi', risk: 'Karışıklık' },
          { seviye: 'Tam otonom', kontrol: 'Sistem', risk: 'Etik, hukuk' },
          { seviye: 'Sürü', kontrol: 'Dağıtık', risk: 'Koordinasyon' },
        ],
        note: 'Pilot ortadan kalkar; ama sorumluluk kalkmaz.',
      },
    ],
  },

  {
    id: 'yapay-zeka-karar',
    title: 'Yapay Zekâ ve Askeri Karar Desteği',
    kicker: 'Veri · Hız · Denetim',
    intro:
      'Yapay zekâ, kararı hızlandırır; ama kararın sorumluluğunu taşımaz. Hız ve sorumluluk, aynı şey değildir.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Yapay zekâ, askeri karar sürecinin her aşamasına giriyor. İstihbarat analizi, hedef tespiti, lojistik planlama ve taktik öneri; hepsi yapay zekâdan yararlanabilir. Bu, karar hızını ve kalitesini artırabilir. Ancak yapay zekâ, bir araçtır; karar verici değil. Ve aracı amaç sanmak, tehlikeli bir hatadır.',
          'Veri, yapay zekânın yakıtıdır. Yapay zekâ, ne kadar veriyle eğitildiyse, o kadar iyi çalışır. Ancak askeri veri, genellikle sınırlı, gizli ve dengesizdir. Bu, yapay zekânın yanlı olmasına yol açabilir. Ve yanlı yapay zekâ, yanlış karar üretir. Veri kalitesi, yapay zekânın temelidir.',
          'Hız, yapay zekânın en büyük avantajıdır. Yapay zekâ, insanın saatlerde yapacağı analizi saniyelerde yapabilir. Bu, karar döngüsünü hızlandırır. Ve hızlı karar, muharebede avantajdır. Ancak hız, doğruluk pahasına olmamalıdır. Yanlış ve hızlı karar, doğru ve yavaş karardan daha kötüdür.',
          'Açıklanabilirlik (explainability), yapay zekânın görünmez sorunudur. Bir yapay zekâ, bir öneri sunduğunda, neden sunduğunu açıklayamayabilir. Bu, güveni zayıflatır. Bir komutan, nedenini anlamadığı bir öneriyi kabul etmekte zorlanır. Ve açıklanamayan karar, sorumluluk taşımaz. Bu yüzden açıklanabilirlik, güvenin temelidir.',
          'İnsan-makine takımı (human-machine teaming), doğru yaklaşımdır. İnsan, bağlamı ve etiği bilir; makine, hızı ve ölçeği bilir. İkisi birlikte, tek başına olduklarından daha iyi karar verir. Ancak bu takım, iyi tasarlanmalıdır. Yanlış tasarım, insanın makineye körü körüne güvenmesine veya makineyi görmezden gelmesine yol açar.',
          'Otonom hedef tespiti, yapay zekânın en hassas alanıdır. Yapay zekâ, bir görüntüde hedef tespit edebilir; ama sivil ve askeri ayırt etmekte hata yapabilir. Bu hata, sivil kayba yol açabilir. Bu yüzden hedef tespiti, insan doğrulaması gerektirir. Ve doğrulama, hukuki ve ahlaki bir zorunluluktur.',
          'Yapay zekâ ve siber güvenlik, iç içedir. Yapay zekâ, siber savunmayı güçlendirebilir; ama aynı zamanda siber saldırı aracı olabilir. Bir yapay zekâ modeli, zehirli veriyle (data poisoning) yanıltılabilir. Ve yanıltılan model, yanlış karar üretir. Bu yüzden yapay zekâ güvenliği, savunmanın parçasıdır.',
          'Yapay zekâ, lojistiği dönüştürür. Talep tahmini, stok yönetimi ve rota optimizasyonu; hepsi yapay zekâyla iyileştirilebilir. Bu, kaynak verimliliğini artırır. Ve verimlilik, sürdürülebilirliğin temelidir. Ancak lojistik yapay zekâsı, tedarik kesintisine karşı dayanıklı olmalıdır. Dayanıklılık, planlamanın temelidir.',
          'Yapay zekâ ve etik, birlikte düşünülmelidir. Bir yapay zekâ, insan önyargısını taşıyabilir; çünkü insan verisiyle eğitilir. Bu önyargı, ayrımcılığa yol açabilir. Bu yüzden yapay zekâ, etik denetim gerektirir. Ve denetim, teknolojinin sorumluluğudur.',
          'Sonuçta yapay zekâ, askeri kararın güçlü bir aracıdır. Veri, hız ve denetim; bu üç unsur, yapay zekânın temelidir. Yapay zekâ, kararı hızlandırır; ama sorumluluğu taşımaz. Ve sorumluluk, insanın görevidir. Teknoloji, insanı güçlendirmeli; insanın yerini almamalıdır.',
        ],
      },
      {
        type: 'table',
        title: 'Yapay zekâ riskleri',
        columns: [
          { key: 'risk', label: 'Risk' },
          { key: 'neden', label: 'Neden' },
          { key: 'onlem', label: 'Önlem' },
        ],
        rows: [
          { risk: 'Yanlılık', neden: 'Dengesiz veri', onlem: 'Veri denetimi' },
          { risk: 'Açıklanamama', neden: 'Kara kutu', onlem: 'XAI, insan onayı' },
          { risk: 'Zehirli veri', neden: 'Siber saldırı', onlem: 'Model güvenliği' },
          { risk: 'Sivil kayıp', neden: 'Hatalı tespit', onlem: 'İnsan doğrulaması' },
        ],
        note: 'Yapay zekâ kararı hızlandırır; sorumluluğu taşımaz.',
      },
    ],
  },

  {
    id: 'test-sertifikasyon',
    title: 'Test ve Sertifikasyon: Güvenilirliğin Belgesi',
    kicker: 'Test · Doğrulama · Sertifika',
    intro:
      'Bir silah sistemi, test edilmeden güvenilir değildir. Ve güvenilirlik, sertifikayla belgelenir.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Test ve sertifikasyon, savunma sistemlerinin güvenilirliğini kanıtlar. Bir uçak, bir füze veya bir radar; kullanılmadan önce kapsamlı testlerden geçer. Bu testler, performansı, güvenliği ve dayanıklılığı ölçer. Ve ölçüm, güvenin temelidir. Test edilmeyen sistem, bir varsayımdır; test edilen sistem, bir gerçektir.',
          'Test piramidi, test sürecinin yapısıdır. Birim testi, bileşen testi, sistem testi ve saha testi; her seviye, farklı bir kapsamı ölçer. Birim testi, küçük parçaları test eder. Saha testi, gerçek koşulları test eder. Ve her seviye, bir sonrakinin temelidir. Atlanan seviye, gizli hata demektir.',
          'Statik test, yapının yük altındaki davranışını ölçer. Kanat, gövde ve iniş takımı; belirli yüklere maruz bırakılır. Kırılma noktası, güvenlik marjını gösterir. Statik test, uçuştan önce yapılır. Ve hata burada yakalanırsa, tasarım değiştirilir. Değişim, sahada kayıptan çok daha ucuzdur.',
          'Çevresel test, sistemin zorlu koşullarda çalışmasını ölçer. Sıcaklık, nem, titreşim, tuzlu sis ve elektromanyetik uyumluluk (EMC); hepsi test edilir. Bir sistem, çölde ve kutupta çalışmalıdır. Ve EMC, elektronik sistemlerin birbirini bozmamasını sağlar. Çevresel test, saha güvenilirliğinin temelidir.',
          'Yazılım testi, sistemin görünmez parçasıdır. Yazılım, bir silah sisteminin beynidir; ve yazılım hatası, ölümcül olabilir. Bu yüzden yazılım, kapsamlı test ve doğrulama gerektirir. Kod incelemesi, otomatik test ve bağımsız doğrulama; hepsi yazılım güvenilirliğinin parçasıdır. Ve güvenilirlik, yazılımın temelidir.',
          'Doğrulama ve validasyon (V&V), iki farklı soruyu yanıtlar. Doğrulama: "doğru şeyi mi yapıyoruz?" Validasyon: "doğru mu yapıyoruz?" İlki gereksinimleri, ikincisi kullanıcı ihtiyacını ölçer. İkisi birbirini tamamlar. Ve ikisi de gerekli değildir; ikisi de gereklidir.',
          'Sertifikasyon, bir sistemin belirli bir standardı karşıladığını belgeler. Sivil havacılıkta sertifikasyon, zorunludur; askeri sistemlerde ise kurumsal standartlara göre yapılır. Sertifika, güvenin bir belgesidir. Ancak sertifika, kusursuzluk garantisi değildir. Sertifika, bir eşiktir; sürekli bakım ve güncelleme gerektirir.',
          'Test altyapısı, sertifikasyonun görünmez maliyetidir. Rüzgâr tüneli, simülatör, menzil ve laboratuvar; hepsi büyük yatırım gerektirir. Ancak bu altyapı olmadan, test yapılamaz. Ve test yapılamadan, güvenilirlik kanıtlanamaz. Altyapı, güvenilirliğin temelidir.',
          'Test ve maliyet, bir dengedir. Her test, zaman ve para harcar. Ancak yetersiz test, sahada kayıp ve itibar kaybı demektir. Bu yüzden test, bir yatırımdır. Ve yatırım, uzun vadede kendini öder. Kısa vadeli tasarruf, uzun vadeli felaket olabilir.',
          'Sonuçta test ve sertifikasyon, güvenilirliğin belgesidir. Test, doğrulama ve sertifika; bu üç unsur, güvenilirliğin temelidir. Test edilmeyen sistem, bir varsayımdır; test edilen sistem, bir gerçektir. Ve gerçek, güvenin temelidir. Silahın gücü, testin derinliğiyle ölçülür.',
        ],
      },
      {
        type: 'table',
        title: 'Test seviyeleri',
        columns: [
          { key: 'seviye', label: 'Seviye' },
          { key: 'kapsam', label: 'Kapsam' },
          { key: 'amac', label: 'Amaç' },
        ],
        rows: [
          { seviye: 'Birim', kapsam: 'Parça', amac: 'Fonksiyon' },
          { seviye: 'Bileşen', kapsam: 'Alt sistem', amac: 'Entegrasyon' },
          { seviye: 'Sistem', kapsam: 'Tüm sistem', amac: 'Performans' },
          { seviye: 'Saha', kapsam: 'Gerçek koşul', amac: 'Güvenilirlik' },
        ],
        note: 'Atlanan seviye, gizli hata demektir; ve gizli hata, sahada ortaya çıkar.',
      },
    ],
  },
]
