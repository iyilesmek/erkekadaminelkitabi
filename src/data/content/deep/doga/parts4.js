export const dogaParts4 = [
  {
    id: 'barinak-yapimi',
    title: 'Barınak Yapımı',
    kicker: 'Isı · Rüzgâr · Yalıtım',
    intro:
      'Barınak, ısıyı tutan bir kabuktur. Amaç konfor değil, hipotermiyi önlemektir.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Barınak seçimi, arazi ve havaya bağlıdır. Kuru, düz ve rüzgârdan korunaklı bir yer; dere yatağından uzak (ani sel riski) ve ölü dal düşme riski olmayan bir alan. Yüksek noktadan çok, yamaç ortası; soğuk hava çukurda birikir.',
          'Doğal malzeme barınağı: yaprak, dal, kuru ot. Yalıtım, kalınlıkla sağlanır; ince barınak, ısı tutmaz. "Debris hut" (moloz kulübe), omurga dalı üzerine yaprak yığarak yapılır. İç hacim küçük olmalı; büyük barınak, vücut ısısıyla ısıtılamaz.',
          'Kar barınağı (kar mağarası, iglo), kar yalıtımı sayesinde ısı tutar. Kar mağarası, rüzgârdan korunaklı yamaçta kazılır; iç sıcaklık dışarıdan daha yüksek olabilir. Ancak çökme riski ve havalandırma deliği kritiktir. Kapalı alanda karbondioksit birikebilir.',
          'Yalıtım katmanları: yer (soğuk toprak), vücut, barınak. Yere doğrudan yatmak, ısı kaybının büyük kısmına yol açar. Kuru yaprak, dal veya mat; yer ile vücut arasında yalıtım sağlar. Giysi ıslaksa, yalıtım kaybolur; kuru katman şarttır.',
          'Barınak, havalandırma ile denge kurmalıdır. Tamamen kapalı barınak, nem ve karbondioksit biriktirir. Küçük bir havalandırma deliği, hava akışı sağlar. Ateş yakılacaksa, barınakla mesafe ve duman tahliyesi planlanmalıdır. Barınak, hayatta kalma zincirinin bir halkasıdır.',
        ],
      },
      {
        type: 'table',
        title: 'Barınak türleri',
        columns: [
          { key: 'tur', label: 'Tür' },
          { key: 'malzeme', label: 'Malzeme' },
          { key: 'uygun', label: 'Uygun koşul' },
        ],
        rows: [
          { tur: 'Debris hut', malzeme: 'Dal, yaprak', uygun: 'Orman, ılıman' },
          { tur: 'Kar mağarası', malzeme: 'Kar', uygun: 'Kar, soğuk' },
          { tur: 'Lean-to', malzeme: 'Dal, branda', uygun: 'Hafif yağış' },
          { tur: 'Tarp', malzeme: 'Branda, ip', uygun: 'Hızlı, hafif' },
        ],
        note: 'Küçük barınak daha sıcak; yer yalıtımı kritik.',
      },
    ],
  },

  {
    id: 'isaret-kurtarma',
    title: 'İşaret ve Kurtarma',
    kicker: 'Sinyal · Düdük · Ateş',
    intro:
      'Kurtarma, bulunmaya bağlıdır. Doğru sinyal, saatler kazandırır; yanlış sinyal, kaynak israfı.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Uluslararası tehlike sinyali: üç tekrar. Üç düdük, üç ateş, üç ışık; yardım çağrısı. Bu düzen, evrensel olarak tanınır. Sinyali düzenli aralıklarla tekrarlamak, enerjiyi korur ve fark edilme olasılığını artırır.',
          'Düdük, en verimli sinyal aracıdır. Ses, ışıktan daha uzağa gidebilir ve enerji harcamaz. Düdük yoksa, ıslık veya bağırma; ancak ses kısılır. Metal kap ve sopa ile vurma, düdük alternatifidir. Sinyal, kurtarma ekibinin duyabileceği yöne verilir.',
          'Ateş ve duman, gündüz ve gece farklı işlev görür. Gece ateş, ışık kaynağı; gündüz duman, görünürlük sağlar. Duman için yeşil dal ve ıslak yaprak; beyaz/koyu duman, arka planla kontrast oluşturur. Ateş, güvenli ve kontrol edilebilir olmalı; orman yangını riski unutulmamalı.',
          'Yer işaretleri: büyük "SOS" yazısı, renkli kıyafet, ayna yansıması. Ayna, güneş ışığını uçağa/helikoptere yansıtır; uzun mesafede etkilidir. Zemin işaretleri, havadan görülebilecek boyutta olmalı. Kıyafet ve branda, renk kontrastıyla dikkat çeker.',
          'Kurtarma davranışı: panik yapmadan, enerjiyi koruyarak, düzenli sinyal vermek. Sürekli bağırmak, sesi ve enerjiyi tüketir. Sinyal aralıkları planlanır; dinlenme ve sinyal dengesi kurulur. Kurtarma ekibi geldiğinde, sakin ve koordineli olmak; panik, kazaya yol açabilir.',
        ],
      },
      {
        type: 'cards',
        title: 'Dört sinyal',
        columns: 2,
        items: [
          { icon: 'Mic', title: 'Düdük', body: 'Üç tekrar. Enerji harcamaz, uzağa gider.' },
          { icon: 'Flame', title: 'Ateş', body: 'Gece ışık, gündüz duman.' },
          { icon: 'Sun', title: 'Ayna', body: 'Güneş yansıması. Uzun mesafe.' },
          { icon: 'MapPin', title: 'Zemin', body: 'SOS, renk, havadan görünür.' },
        ],
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'Orman yangını',
        body:
          'Sinyal ateşi, kontrolden çıkarsa hayatta kalma aracı ölüm tuzağına dönüşür. Ateş, açık alanda, yanıcı maddeden uzakta ve rüzgâr yönüne göre yakılır. Söndürme malzemesi (su, toprak) hazır olmalıdır. Kuru ve rüzgârlı havada ateş yakmaktan kaçın.',
      },
    ],
  },

  {
    id: 'bitki-bilgisi',
    title: 'Yenilebilir Bitkiler ve Tehlikeler',
    kicker: 'Tanıma · Test · Risk',
    intro:
      'Doğada yiyecek bulmak cazip görünür; ama yanlış bitki, açlıktan hızlı öldürür.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Altın kural: yüzde yüz tanımadığın bitkiyi yeme. "Bu galiba yenilebilir" demek, riskli bir kumardır. Zehirli ve yenilebilir bitkiler birbirine benzeyebilir. Tanıma, kitap ve deneyimli rehberle öğrenilir; internetteki tek fotoğrafla değil.',
          'Evrensel yenilebilirlik testi (universal edibility test) tartışmalıdır ve zaman alır. Bazı kaynaklar önerir, bazıları riskli bulur. Test: bitkiyi cilde sür, dudakta bekle, küçük miktar çiğne, yut, birkaç saat bekle. Ancak bu test, bazı toksinlere karşı korumaz ve önerilmez.',
          'Güvenli bilinen bitkiler: karahindiba (yaprak, kök), kuzukulağı (sınırlı), ısırgan (pişirilerek), bazı yabani meyveler (tanınıyorsa). Ancak bölgeye göre değişir; yerel bilgi şarttır. Mantar, en riskli gruptur; çoğu zehirli, birkaçı ölümcül.',
          'Pişirme, bazı bitkilerdeki toksinleri azaltır ama hepsini gidermez. Isırgan, pişirilince yakmaz; ancak bazı yabani bitkiler, pişirilse bile zehirli kalır. Pişirme, güvenlik garantisi değildir. Tanımadığın bitkiyi pişirip yemek, riski azaltmaz.',
          'Açlık, ilk günlerde ölümcül değildir; su ve ısı daha kritiktir. Panikle bilinmeyen bitki yemek, ishal ve zehirlenme riski taşır. Enerji ve sıvı kaybı, açlıktan daha hızlı zarar verir. Yiyecek arayışı, su ve barınaktan sonra gelir.',
        ],
      },
      {
        type: 'table',
        title: 'Risk düzeyi',
        columns: [
          { key: 'grup', label: 'Grup' },
          { key: 'risk', label: 'Risk' },
          { key: 'kural', label: 'Kural' },
        ],
        rows: [
          { grup: 'Mantar', risk: 'Çok yüksek', kural: 'Tanımıyorsan yeme' },
          { grup: 'Yabani meyve', risk: 'Orta', kural: 'Yerel bilgi şart' },
          { grup: 'Yeşil yaprak', risk: 'Orta', kural: 'Yüzde yüz tanı' },
          { grup: 'Kök', risk: 'Orta', kural: 'Bölgeye göre' },
        ],
        note: 'Açlık günler içinde; zehirlenme saatler içinde öldürür.',
      },
    ],
  },

  {
    id: 'hava-durumlari',
    title: 'Aşırı Hava Koşulları',
    kicker: 'Sıcak · Soğuk · Fırtına',
    intro:
      'Doğada en çok ölüm, hava koşullarından gelir. Doğru tepki, doğru hazırlıkla başlar.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Hipotermi, vücut sıcaklığının 35 °C altına düşmesidir. Belirtiler: titreme, uyuşukluk, konuşma bozukluğu, bilinç bulanıklığı. Islak + rüzgâr + soğuk, en tehlikeli üçlüdür. Tedavi: ıslak giysiyi çıkar, kuru ve sıcak katman, rüzgârdan korun, ılık içecek (bilinç açıksa).',
          'Isı çarpması, vücut sıcaklığının 40 °C üzerine çıkmasıdır. Belirtiler: sıcak ve kuru cilt, bilinç bulanıklığı, hızlı nabız. Acil durumdur; hemen soğutma (gölge, ıslak bez, fan) ve tıbbi yardım. Isı bitkinliği (aşırı terleme, halsizlik) daha hafiftir ama ısı çarpmasına dönüşebilir.',
          'Yıldırım, açık alanda ciddi risktir. Fırtınada yüksek yer, tek ağaç, su kenarı ve metal eşyadan uzak dur. Çömel, ayaklarını birleştir, başını eğ; yere yatma. Araç içi, güvenli bir barınaktır. Gök gürültüsü duyduğunda, açık alandan uzaklaş.',
          'Sel, ani ve hızlıdır. Dere yatağı ve çukur alan, sel riski taşır. Yükselen su, birkaç dakikada tehlikeli hâle gelir. Yüksek yere çık, su geçmeye çalışma. 30 cm akan su, bir aracı sürükleyebilir. Sel sonrası su, kirli ve hastalık riski taşır.',
          'Fırtına ve rüzgâr, barınak ve ateş planını bozar. Rüzgâr siperi, sağlam barınak ve ateş koruması gerekir. Ağaç altında kamp yapma; ölü dal düşebilir. Hava tahmini, sabah ve akşam kontrol edilmeli. Koşullar kötüleşmeden önce plan değiştirmek, en akıllı karardır.',
        ],
      },
      {
        type: 'cards',
        title: 'Dört tehlike',
        columns: 2,
        items: [
          { icon: 'Snowflake', title: 'Hipotermi', body: 'Islak + rüzgâr + soğuk. Kuru katman.' },
          { icon: 'Sun', title: 'Isı çarpması', body: '40 °C+. Hemen soğut, acil.' },
          { icon: 'Zap', title: 'Yıldırım', body: 'Çömel, birleştir. Araç güvenli.' },
          { icon: 'Waves', title: 'Sel', body: 'Yükseğe çık. Su geçme.' },
        ],
      },
    ],
  },

  {
    id: 'ekipman-secimi',
    title: 'Ekipman Seçimi',
    kicker: 'Bıçak · Çadır · Uyku',
    intro:
      'Ekipman, yeteneğin yerini tutmaz. Ancak doğru ekipman, yeteneği güçlendirir.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Bıçak, en temel araçtır. Sabit bıçak (fixed blade), kamp ve bushcraft için dayanıklıdır; katlanır bıçak, günlük taşıma için pratiktir. Çelik türü, kullanım amacına göre; paslanmaz, bakım kolaylığı; karbon, keskinlik. Bıçak, kesme, oyma ve hazırlık için yeterli olmalı.',
          'Çadır ve tarp: çadır, böcek ve yağış koruması; tarp, hafiflik ve esneklik. Mevsim ve arazi, seçimi belirler. Çadır ağırlığı, taşıma mesafesiyle dengelenir. Tek kişilik çadır, hafif ama dar; iki kişilik, konfor ama ağır. Tarp, deneyimli kullanıcı için hafif ve çok yönlüdür.',
          'Uyku sistemi: mat + uyku tulumu. Mat, yerden gelen soğuğu keser (R-değeri önemli); tulum, vücut ısısını tutar (comfort rating). Sıcaklık derecesi, mevsimle uyumlu olmalı; çok soğuk tulum, yazın terletir. Şişme mat, konfor; köpük mat, dayanıklılık.',
          'Giysi sistemi: katmanlama. Taban (ter yönetimi), orta (ısı), dış (rüzgâr/su). Pamuk, ıslanınca ısı tutmaz; yün ve sentetik tercih edilir. Yedek kuru giysi, hayat kurtarır. Ayakkabı, arazi ve hava koşuluna uygun; su geçirmez ve kaymaz taban.',
          'Ekipman bakımı ve kontrolü: her kullanımdan sonra temizlik, kuruma, onarım. Yıpranmış ekipman, kritik anda arıza yapar. Yedek pil, yedek çakmak, tamir seti; küçük ama hayati. Ekipman, bir yatırımdır; bakım, ömrünü uzatır.',
        ],
      },
      {
        type: 'table',
        title: 'Temel ekipman',
        columns: [
          { key: 'kategori', label: 'Kategori' },
          { key: 'ornek', label: 'Örnek' },
          { key: 'kriter', label: 'Kriter' },
        ],
        rows: [
          { kategori: 'Kesici', ornek: 'Sabit/katlanır bıçak', kriter: 'Dayanıklılık' },
          { kategori: 'Barınak', ornek: 'Çadır/tarp', kriter: 'Ağırlık, mevsim' },
          { kategori: 'Uyku', ornek: 'Mat + tulum', kriter: 'R-değeri, comfort' },
          { kategori: 'Giysi', ornek: 'Katmanlar', kriter: 'Yün/sentetik' },
          { kategori: 'Ateş', ornek: 'Çakmak, kav', kriter: 'Yedekli' },
        ],
        note: 'Doğru ekipman yeteneği güçlendirir; yerini tutmaz.',
      },
    ],
  },

  {
    id: 'rota-planlama',
    title: 'Rota Planlama',
    kicker: 'Mesafe · Yükseklik · Dönüş',
    intro:
      'İyi rota, macera değil, hesaplı bir plandır. Dönüş saati, gidişten önce belirlenir.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Mesafe ve süre, araziye göre hesaplanır. Düz yolda saatte 4-5 km; yükseklik ve engebe arttıkça süre uzar. Naismith kuralı: her 300 m tırmanış için ek 30 dakika. Molalar, fotoğraf, hava ve dinlenme; toplam süreye eklenir. İyimser tahmin, geç kalma riski taşır.',
          'Yükseklik, rota zorluğunu belirler. Ani yükseliş, nefes ve kas yükünü artırır. Yüksek irtifa, oksijen azlığı ve dağ tutması riski taşır. Yavaş yükselmek, aklimatizasyon sağlar. Baş ağrısı ve bulantı, yükselişin fazla hızlı olduğunun işaretidir.',
          'Dönüş saati (turnaround time), en kritik plandır. Hava kararmadan, yorgunluk artmadan dönüş noktası belirlenir. Zirve veya hedef, dönüş saatini değiştirmez. "Biraz daha" demek, karanlıkta inişe yol açar. Disiplin, zirveden daha değerlidir.',
          'Su ve yiyecek noktaları, rotada planlanır. Kaynak güvenilirliği, mevsime göre değişir; yazın kuruyabilir. Yiyecek, enerji yoğun ve hafif olmalı. Acil durum için ekstra su ve bar, yedek planın parçasıdır. Plan, esnek ama net olmalı.',
          'İletişim planı: nereye, ne zaman, kiminle; birine bildir. Dönüşte haber verme, gecikmede arama. Acil durumda 112, koordinat ve durum bilgisi. Plan, kâğıda yazılır; telefon şarjı bitebilir. Rota planı, hayatta kalma zincirinin ilk halkasıdır.',
        ],
      },
      {
        type: 'cards',
        title: 'Dört plan',
        columns: 2,
        items: [
          { icon: 'MapPin', title: 'Rota', body: 'Harita, alternatif, su noktaları.' },
          { icon: 'Clock', title: 'Dönüş', body: 'Dönüş saati, zirveden önce.' },
          { icon: 'Cloud', title: 'Hava', body: 'Tahmin, yedek plan.' },
          { icon: 'Phone', title: 'İletişim', body: 'Birine bildir. 112, koordinat.' },
        ],
      },
    ],
  },

  {
    id: 'kamp-adabi',
    title: 'Kamp Adabı ve Doğa Koruma',
    kicker: 'İz · Ateş · Atık',
    intro:
      'Doğada iz bırakmamak, orada kalmayı sürdürmenin tek yoludur. Kamp adabı, saygının dilidir.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Leave No Trace (iz bırakma) ilkeleri: planla, dayanıklı yüzeyde kamp yap, atığını taşı, doğal olanı bırak, ateşi minimize et, yaban hayatına saygı göster, başkalarını düşün. Bu ilkeler, doğanın taşıma kapasitesini korur. Kalabalık ve ihmal, doğayı hızla yıpratır.',
          'Kamp yeri seçimi: kurulu patika, kayalık veya çıplak zemin; bakir bitki örtüsünden kaçın. Su kaynağından en az 60 metre uzakta kamp yap; kirlilik riskini azalt. Aynı yeri tekrar kullanmak, yeni iz oluşumunu önler. Kamp, doğanın misafiri olduğunu hatırlatır.',
          'Ateş: mevcut ateş çukuru kullan, yeni çukur açma. Ateş, sadece ölü ve devrilmiş odunla; canlı ağaç kesme. Ateşi tamamen söndür, külü dağıt. Orman yangını riski yüksekse, ateş yakma. Ateş, ihtiyaç varsa; keyif için değil.',
          'Atık: çöpünü taşı, gömme. Organik atık bile doğada yavaş çürür; meyve kabuğu, yaban hayvanını çeker ve davranışını değiştirir. Tuvalet ihtiyacı, su kaynağından uzak, 15-20 cm çukur; gömülür. Hijyen, hem kendi sağlığın hem doğa için.',
          'Yaban hayatı: besleme, yaklaşma, takip etme. Beslenen hayvan, insana bağımlı hâle gelir ve saldırganlaşabilir. Yiyecek, hayvan erişiminden uzak, kapalı saklanır. Yaban hayvanı, vahşi kalmalıdır. Doğa, bir sahne değil, evdir; evi korumak, orada kalmanın koşuludur.',
        ],
      },
      {
        type: 'table',
        title: 'Kamp kuralları',
        columns: [
          { key: 'konu', label: 'Konu' },
          { key: 'kural', label: 'Kural' },
          { key: 'neden', label: 'Neden' },
        ],
        rows: [
          { konu: 'Kamp yeri', kural: 'Dayanıklı yüzey', neden: 'Bitki koruma' },
          { konu: 'Su', kural: '60 m uzak', neden: 'Kirlilik' },
          { konu: 'Ateş', kural: 'Mevcut çukur, ölü odun', neden: 'Yangın, tahribat' },
          { konu: 'Atık', kural: 'Taşı veya göm', neden: 'Kirlilik, yaban hayatı' },
          { konu: 'Hayvan', kural: 'Besleme, yaklaşma', neden: 'Davranış bozulması' },
        ],
        note: 'İz bırakmamak, orada kalmayı sürdürmenin tek yoludur.',
      },
      {
        type: 'callout',
        tone: 'info',
        title: 'Doğa bir evdir',
        body:
          'Kamp yaptığın yeri, geldiğinden daha iyi bırak. Çöpünü taşı, ateşini söndür, canlı ağacı kesme. Doğa, bir tüketim sahnesi değil, paylaşılan bir evdir. Bu bilinç, hem etik hem de pratik bir zorunluluktur: kirletilen doğa, bir daha aynı deneyimi sunmaz.',
      },
    ],
  },
]
