export const stilParts2 = [
  {
    id: 'kumas-rehberi',
    title: 'Kumaş Rehberi: Elyaf, Dokuma, Gramaj',
    kicker: 'Yün · Pamuk · Gramaj',
    intro:
      'Kumaş, kıyafetin karakteridir. Elyaf türü, dokuma ve gramaj; mevsimi, dökümü ve ömrü belirler.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Yün, takım elbisenin temelidir. Serin tutar, nemi emer, şeklini korur. İnce yün (Super 100s–130s) yıl boyu; kalın yün kış için uygundur. Merinos, yumuşak ve nefes alır.',
          'Pamuk, gömlek ve günlük giyimin temelidir. Nefes alır, cilt dostudur, kolay kırışır. Gömlekte 2 kat iplik (two-ply) kalite göstergesidir. Oxford dokusu günlük, poplin resmî, twill dayanıklıdır.',
          'Keten, yazın serin tutar; kırışması doğaldır. Keten-pamuk karışımı daha az kırışır. Resmî akşam davetlerinde tek başına uygun değildir.',
          'Gramaj (g/m²), kumaşın ağırlığıdır. Hafif kumaş yaz için, ağır kumaş kış için uygundur. Takım elbiselerde 250–300 g/m² yıl boyu, 300–400 g/m² kış için uygundur.',
          'Dokuma türü, dökümü belirler. Plain weave düz ve sağlam; twill çapraz ve dayanıklı; satin parlak ve akıcı. Aynı elyaf, farklı dokumada farklı görünür.',
        ],
      },
      {
        type: 'table',
        title: 'Elyaf özellikleri',
        columns: [
          { key: 'elyaf', label: 'Elyaf' },
          { key: 'art', label: 'Artı' },
          { key: 'eksi', label: 'Eksi' },
        ],
        rows: [
          { elyaf: 'Yün', art: 'Nefes alır, şekil korur', eksi: 'Bakım ister, pahalı' },
          { elyaf: 'Pamuk', art: 'Nefes alır, cilt dostu', eksi: 'Kırışır' },
          { elyaf: 'Keten', art: 'Serin, doğal doku', eksi: 'Çok kırışır' },
          { elyaf: 'İpek', art: 'Parlak, hafif', eksi: 'Hassas, pahalı' },
          { elyaf: 'Polyester', art: 'Dayanıklı, ucuz', eksi: 'Terletir, doğal doku yok' },
        ],
      },
    ],
  },

  {
    id: 'ayakkabi-rehberi',
    title: 'Ayakkabı: Kalıp, Deri, Taban',
    kicker: 'Kalıp · Deri · Goodyear',
    intro:
      'Ayakkabı, bir erkeğin stilinin temelidir. Kalıp ve deri kalitesi, görünümden önce konforu belirler.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Kalıp (last), ayakkabının şeklidir. Dar kalıp, parmakları sıkar; geniş kalıp, ayağı kaydırır. Doğru kalıp, ayak parmaklarının rahatça hareket ettiği, topuk kemiğinin sabit kaldığı kalıptır.',
          'Deri kalitesi, ömrü belirler. Tam dane (full-grain) deri en dayanıklıdır; top-grain işlenmiş ama dayanıklı; bonded (yapıştırma) deri en düşük kalitedir. Vegan deri kısa ömürlüdür.',
          'Taban bağlantısı önemlidir. Goodyear dikiş, taban değişimine imkân verir ve uzun ömür sağlar. Yapıştırma (cemented) taban, ucuz ama tamir edilemez.',
          'Ayakkabı bakımı basittir: giydikten sonra fırçala, nemli bezle sil, kurumaya bırak, ayda bir kremle. Ayakkabı kalıbı (shoe tree) şeklini korur. Islak ayakkabıyı radyatörde kurutma.',
          'Renk uyumu, kemerle başlar. Siyah ayakkabı-siyah kemer; kahverengi-kahverengi. Gümüş aksesuar siyah, altın aksesuar kahverengi tonlarıyla uyumludur. Kemer tokası sade olmalıdır.',
        ],
      },
      {
        type: 'cards',
        title: 'Dört kontrol',
        columns: 2,
        items: [
          { icon: 'Ruler', title: 'Kalıp', body: 'Parmaklar rahat, topuk sabit. Dar kalıp ağrı üretir.' },
          { icon: 'Layers', title: 'Deri', body: 'Tam dane en dayanıklı. Bonded deriden kaçın.' },
          { icon: 'Wrench', title: 'Taban', body: 'Goodyear dikiş, tamir edilebilir. Yapıştırma tamir edilemez.' },
          { icon: 'RotateCcw', title: 'Bakım', body: 'Fırçala, kremle, kalıpla. Islak ayakkabıyı ısıtma.' },
        ],
      },
    ],
  },

  {
    id: 'saat-mekanizmasi',
    title: 'Saat Mekanizması: Otomatik, Kuvars, Elle',
    kicker: 'Rotor · Pil · Kurma',
    intro:
      'Saat seçimi, mekanizma bilgisiyle başlar. Her mekanizma farklı karakter ve bakım profili sunar.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Otomatik (mekanik) saat, kol hareketiyle kurulur. Saniye ibresi akıcı hareket eder. Bakım aralığı 4–7 yıldır; manyetik alan, darbe ve suya karşı dikkat ister. Zanaatı ve ruhu temsil eder.',
          'Kuvars saat, pil ve kristalle çalışır. Çok hassas, dayanıklı ve ucuzdur. Pil 2–3 yılda bir değişir. Günlük kullanım ve spor için pratiktir; koleksiyon değeri genellikle düşüktür.',
          'Elle kurmalı saat, her gün kurulur. İnce kasalı klasiklerde ve vintage parçalarda yaygındır. Kurma ritüeli, saati sahibine bağlar; ama disiplin ister.',
          'Saat türleri işleve göre seçilir: diver (su direnci, döner bezel), field (sadelik, okunabilirlik), chronograph (kronometre), dress (ince kasa), GMT (ikinci saat dilimi). Koleksiyon, bu işlevleri kapsayan az sayıda saatle kurulur.',
          'Saat bakımı: su direnci contaları 2–3 yılda bir kontrol ettir, manyetik alandan uzak tut, tarihi 21:00–03:00 arasında ayarlama. Bu basit kurallar, saatin ömrünü uzatır.',
        ],
      },
      {
        type: 'table',
        title: 'Mekanizma karşılaştırma',
        columns: [
          { key: 'mek', label: 'Mekanizma' },
          { key: 'bakim', label: 'Bakım' },
          { key: 'karakter', label: 'Karakter' },
        ],
        rows: [
          { mek: 'Otomatik', bakim: '4–7 yıl', karakter: 'Zanaat, akıcı saniye' },
          { mek: 'Kuvars', bakim: 'Pil 2–3 yıl', karakter: 'Hassas, pratik' },
          { mek: 'Elle kurma', bakim: 'Günlük kurma', karakter: 'Klasik, ritüel' },
        ],
      },
    ],
  },

  {
    id: 'parfum-kullanimi',
    title: 'Parfüm: Nota, Yoğunluk, Uygulama',
    kicker: 'Üst · Kalp · Dip',
    intro:
      'Parfüm üç katmandan oluşur. Doğru uygulama, kokunun doğru okunmasını sağlar.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Üst nota, ilk dakikalarda uçar; ferah ve canlıdır. Kalp nota, 20–60 dakikada ortaya çıkar; karakteri belirler. Dip nota, saatlerce kalır; kalıcılığı sağlar.',
          'Yoğunluk, konsantrasyona göre değişir: eau de cologne (en hafif), eau de toilette, eau de parfum, parfum (en yoğun). Günlük için EDT, akşam için EDP uygundur.',
          'Koku aileleri: fujer/aromatik (ferah, klasik), odunsu (sıcak, derin), oryantal/amber (yoğun, kalıcı), gurme (tatlı), ferah/sucul (yaz), yeşil/otlar (sade).',
          'Uygulama, temiz ve kokusuz cilde, nabız noktalarına 2–3 fıs. Ovalama; molekülleri kırar. Giysiye değil cilde sık. Aynı anda birden fazla koku kullanma.',
          'Saklama, serin ve karanlık yerde. Güneş ve ısı, kokuyu bozar. Parfümü banyoda tutmak, ömrünü kısaltır.',
        ],
      },
      {
        type: 'table',
        title: 'Koku aileleri',
        columns: [
          { key: 'aile', label: 'Aile' },
          { key: 'nota', label: 'Ana notalar' },
          { key: 'kullanim', label: 'Kullanım' },
        ],
        rows: [
          { aile: 'Fujer', nota: 'Lavanta, bergamot', kullanim: 'Günlük, ofis' },
          { aile: 'Odunsu', nota: 'Sandal, sedir', kullanim: 'Akşam, kış' },
          { aile: 'Oryantal', nota: 'Amber, vanilya', kullanim: 'Özel gün' },
          { aile: 'Ferah', nota: 'Narenciye, deniz', kullanim: 'Yaz, gündüz' },
        ],
      },
    ],
  },

  {
    id: 'beden-dili-stil',
    title: 'Beden Dili ve Duruş',
    kicker: 'Duruş · Bakış · Sadelik',
    intro:
      'Kıyafet, duruşun çerçevesidir. Doğru duruş olmadan en iyi takım bile zayıf görünür.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Duruş, ilk izlenimin temelidir. Omuzlar geri ve aşağı, göğüs açık, çene yere paralel. Kambur duruş, hem sağlığı hem görünümü bozar.',
          'Bakış, güvenin göstergesidir. Göz teması, konuşurken ve dinlerken dengeli olmalı. Aşırı kaçırma güvensizlik, aşırı sabitleme baskı olarak algılanır.',
          'El hareketleri, konuşmayı destekler ama abartılı olmamalı. Cebe sokulan eller, kapalı duruş üretir. Açık avuç, samimiyet sinyali verir.',
          'Sadelik, stilin en güçlü aracıdır. Aynı anda birden fazla iddialı parça kullanma. İyi stil, konuşulmayan stildir; göze batmadan doğru görünür.',
          'Bakım, stilin görünmez parçasıdır. Temiz tırnak, düzenli saç, bakımlı sakal ve temiz ayakkabı; pahalı kıyafetten daha büyük fark yaratır.',
        ],
      },
      {
        type: 'cards',
        title: 'Dört unsur',
        columns: 2,
        items: [
          { icon: 'Ruler', title: 'Duruş', body: 'Omuzlar geri, göğüs açık, çene paralel. Kamburdan kaçın.' },
          { icon: 'Eye', title: 'Bakış', body: 'Dengeli göz teması. Kaçırma güvensizlik, sabitleme baskı.' },
          { icon: 'Hand', title: 'Eller', body: 'Açık avuç samimiyet. Cepteki eller kapalı duruş.' },
          { icon: 'Minus', title: 'Sadelik', body: 'Tek iddialı parça. Göze batmayan doğruluk.' },
        ],
      },
    ],
  },
]
