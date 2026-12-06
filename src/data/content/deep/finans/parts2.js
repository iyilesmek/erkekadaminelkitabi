export const finansParts2 = [
  {
    id: 'risk-ve-getiri',
    title: 'Risk ve Getiri: Aynı Madalyonun İki Yüzü',
    kicker: 'Oynaklık · Vade · Çeşitlendirme',
    intro:
      'Getiri, riskin karşılığıdır. Risksiz getiri diye bir şey yoktur; sadece görünmeyen risk vardır.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Oynaklık, bir varlığın fiyatının ne kadar dalgalandığıdır. Yüksek oynaklık, kısa vadede büyük kazanç ve büyük kayıp demektir. Uzun vadeli yatırımcı için oynaklık fırsat, kısa vadeli için tehdittir.',
          'Vade, riskin en belirleyici değişkenidir. Kısa vadeli para (3 yıl altı) likit ve düşük riskli olmalıdır; uzun vadeli para (7 yıl üstü) oynaklığa dayanabilir. Vadeye uymayan yatırım, zorunlu satışta zarar üretir.',
          'Çeşitlendirme, farklı varlık sınıfları, sektörler ve coğrafyalar arasında dağıtmaktır. Ancak korelasyonu yüksek varlıklar gerçek çeşitlendirme sağlamaz. Aynı anda düşen varlıklar, portföyü korumaz.',
          'Likidite, varlığı ne kadar hızlı nakde çevirebileceğindir. Gayrimenkul likit değildir; borsa likittir. Acil ihtiyaç için likit varlık, uzun vadeli hedef için likit olmayan varlık uygun olabilir.',
          'Reel getiri, nominal getiriden enflasyonun çıkarılmasıdır. %40 nominal getiri, %45 enflasyonda reel kayıptır. Yatırım kararı verirken her zaman reel getiriye bak.',
        ],
      },
      {
        type: 'table',
        title: 'Risk-getiri-likidite',
        columns: [
          { key: 'varlik', label: 'Varlık' },
          { key: 'risk', label: 'Risk' },
          { key: 'likidite', label: 'Likidite' },
        ],
        rows: [
          { varlik: 'Mevduat', risk: 'Düşük', likidite: 'Yüksek' },
          { varlik: 'Hisse', risk: 'Yüksek', likidite: 'Yüksek' },
          { varlik: 'Altın', risk: 'Orta', likidite: 'Orta-yüksek' },
          { varlik: 'Gayrimenkul', risk: 'Orta', likidite: 'Düşük' },
          { varlik: 'Girişim', risk: 'Çok yüksek', likidite: 'Çok düşük' },
        ],
      },
    ],
  },

  {
    id: 'temettu-ve-fon',
    title: 'Temettü, Fon ve Endeks Mantığı',
    kicker: 'Temettü · Gider oranı · Endeks',
    intro:
      'Uzun vadeli getirinin büyük kısmı, seçimden çok maliyet ve sabırdan gelir. Endeks fonu, bu gerçeğin ürünüdür.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Temettü, şirketin kârının bir kısmını ortaklara dağıtmasıdır. Düzenli temettü, nakit akışı sağlar; ancak yüksek temettü her zaman iyi değildir. Şirket, büyüme için ayırması gereken parayı dağıtıyorsa, uzun vadeli büyüme zayıflar.',
          'Fonlar, profesyonel yönetim ve çeşitlendirme sunar. Ancak yönetim ücreti ve toplam gider oranı, uzun vadede getiriyi aşındırır. Yıllık %1 ek maliyet, 20 yılda ciddi bir fark yaratır.',
          'Endeks fonları, bir endeksi (ör. BIST 100) taklit eder. Düşük maliyet, şeffaflık ve çeşitlendirme avantajı sunar. Aktif fonların çoğu, uzun vadede endeksi geçemez; bu yüzden endeks fonu, pasif ama güçlü bir başlangıçtır.',
          'Fon seçerken geçmiş performansa değil, maliyete, yönetici istikrarına ve stratejiye bak. Geçmiş getiri, geleceği garanti etmez. Düşük maliyet, en güvenilir avantajdır.',
          'Otomatik yatırım (düzenli alım), piyasa zamanlamasını ortadan kaldırır. Her ay aynı tutarı yatırmak, dalgalanmayı avantaja çevirir. Zamanlama yapmaya çalışmak, çoğu zaman kayıp üretir.',
        ],
      },
      {
        type: 'cards',
        title: 'Dört ilke',
        columns: 2,
        items: [
          { icon: 'Percent', title: 'Maliyet', body: 'Yönetim ücreti ve gider oranı, uzun vadede getiriyi aşındırır.' },
          { icon: 'LineChart', title: 'Endeks', body: 'Düşük maliyet, şeffaflık, çeşitlendirme. Pasif ama güçlü.' },
          { icon: 'Calendar', title: 'Otomatik alım', body: 'Piyasa zamanlaması yerine düzenli yatırım. Dalgalanma avantaja döner.' },
          { icon: 'Timer', title: 'Sabır', body: 'Uzun vade, en güvenilir avantajdır. Kısa vadeli gürültüyü yok say.' },
        ],
      },
    ],
  },

  {
    id: 'borc-yonetimi',
    title: 'Borç Yönetimi: Faiz ve Öncelik',
    kicker: 'Faiz · Öncelik · Acil fon',
    intro:
      'Borç, bir araçtır; yanlış kullanıldığında zincir olur. Faiz maliyetini bilmek, borcun gerçek fiyatını görmektir.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Borç türleri maliyete göre sıralanır: kredi kartı (en yüksek), ihtiyaç kredisi, taşıt kredisi, konut kredisi (en düşük). Yüksek faizli borç, aynı tutardaki yatırımdan daha önceliklidir.',
          'Kredi kartı faizi, yıllık bileşik olarak çok yüksektir. Asgari ödeme yapmak, borcu yıllarca sürdürür. Kart borcunu ödemek, %50+ garantili getiri demektir.',
          'Borç önceliği basittir: önce en yüksek faizli borç. Psikolojik olarak küçük borçları kapatmak motive eder; ancak matematiksel olarak yüksek faizli borç önceliklidir. İkisini dengeleyebilirsin.',
          'Acil durum fonu, borçtan önce kurulmalıdır. 3–6 aylık zorunlu gideri karşılayan likit fon, kriz anında yeni borçlanmayı önler. Fon yoksa, küçük bir aksilik borcu büyütür.',
          'Borçlanma kararı verirken toplam borç/gelir oranına bak. Aylık borç ödemeleri, net gelirin %35–40’ını geçiyorsa, riskli bölgedesin. Bu oranı düşürmek, finansal esneklik kazandırır.',
        ],
      },
      {
        type: 'table',
        title: 'Borç önceliği',
        columns: [
          { key: 'borc', label: 'Borç' },
          { key: 'faiz', label: 'Göreli faiz' },
          { key: 'oncelik', label: 'Öncelik' },
        ],
        rows: [
          { borc: 'Kredi kartı', faiz: 'Çok yüksek', oncelik: '1' },
          { borc: 'İhtiyaç kredisi', faiz: 'Yüksek', oncelik: '2' },
          { borc: 'Taşıt kredisi', faiz: 'Orta', oncelik: '3' },
          { borc: 'Konut kredisi', faiz: 'Düşük', oncelik: '4' },
        ],
      },
    ],
  },

  {
    id: 'kariyer-stratejisi',
    title: 'Kariyer Stratejisi: Değer ve Konum',
    kicker: 'Değer · Ağ · Görünürlük',
    intro:
      'Kariyer, maaşla değil, değer üretme kapasitesiyle yönetilir. Değer görünmezse, maaş da artmaz.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Kariyerin temeli, çözülen problemdir. İşveren, saat değil sonuç satın alır. Ölçülebilir sonuç üreten kişi, pazarlık masasında güçlüdür. “Çok çalıştım” değil, “şu sonucu ürettim” cümlesi değer taşır.',
          'Görünürlük, değerin yarısıdır. İyi iş yapmak yetmez; yaptığın işin görülmesi gerekir. Düzenli raporlama, ekip içi paylaşım ve net iletişim, değeri görünür kılar.',
          'Ağ (network), kariyerin görünmez sermayesidir. İş fırsatları, çoğu zaman ilanlardan değil, tanıdıklardan gelir. Ağı korumak, sadece iş aramak değil, karşılıklı değer üretmektir.',
          'Beceri portföyü, tek bir işe bağımlılığı azaltır. Yan beceriler (iletişim, veri, yabancı dil, yönetim) ana beceriyi çarpan etkisiyle büyütür. T-shaped beceri profili, hem derinlik hem genişlik sağlar.',
          'Maaş pazarlığı, kariyerin en yüksek getirili görüşmesidir. İlk teklifi kabul etmeden önce piyasa aralığını bil, sonuçlarını belgele ve aralık aç. Sessizlik, pazarlığın en güçlü aracıdır.',
        ],
      },
      {
        type: 'cards',
        title: 'Dört kaldıraç',
        columns: 2,
        items: [
          { icon: 'Target', title: 'Sonuç', body: 'Ölçülebilir sonuç, en güçlü pazarlık aracıdır.' },
          { icon: 'Eye', title: 'Görünürlük', body: 'İyi iş yetmez; görülmesi gerekir. Raporla, paylaş.' },
          { icon: 'Users', title: 'Ağ', body: 'Fırsatlar çoğu zaman tanıdıklardan gelir. Karşılıklı değer üret.' },
          { icon: 'Layers', title: 'Beceri', body: 'Yan beceriler, ana beceriyi çarpar. T-shaped profil.' },
        ],
      },
    ],
  },

  {
    id: 'girisim-finans',
    title: 'Girişim Finansı: Nakit, Birim Ekonomi',
    kicker: 'Nakit akışı · Birim ekonomi',
    intro:
      'Kâr muhasebe, nakit hayattır. Kârlı görünen bir işletme, nakit tükendiği için batabilir.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Nakit akışı, işletmenin kan dolaşımıdır. Tahsilat süresi, stok ve sabit giderler nakit akışını belirler. Aylık nakit projeksiyonu olmayan işletme, kârlı olsa bile kırılgandır.',
          'Birim ekonomi, bir müşteriden elde edilen gelirin, o müşteriyi kazanma ve hizmet verme maliyetinden büyük olmasıdır. Negatif birim ekonomiyle büyüme, finansman yakarak hızlanır; sürdürülemez.',
          'Müşteri kazanma maliyeti (CAC) ve yaşam boyu değer (LTV) oranı, sağlıklı büyümenin göstergesidir. LTV/CAC oranı 3’ün altındaysa, büyüme pahalıdır.',
          'Fiyatlandırma, en hızlı kâr kaldıracıdır. Küçük bir fiyat artışı, marjı orantısız büyütür. Ancak fiyat, değerle uyumlu olmalıdır; değerden kopuk fiyat, müşteri kaybettirir.',
          'Finansman stratejisi, büyüme hızına uymalıdır. Öz sermaye, borç ve gelir finansmanı; her birinin maliyeti ve kontrol etkisi farklıdır. Yanlış finansman, iyi bir işi bile boğabilir.',
        ],
      },
      {
        type: 'table',
        title: 'Sağlık göstergeleri',
        columns: [
          { key: 'gosterge', label: 'Gösterge' },
          { key: 'saglikli', label: 'Sağlıklı' },
          { key: 'riskli', label: 'Riskli' },
        ],
        rows: [
          { gosterge: 'LTV/CAC', saglikli: '> 3', riskli: '< 2' },
          { gosterge: 'Nakit tampon', saglikli: '6+ ay', riskli: '< 3 ay' },
          { gosterge: 'Brüt marj', saglikli: 'Yüksek ve istikrarlı', riskli: 'Düşük ve dalgalı' },
          { gosterge: 'Tahsilat süresi', saglikli: 'Kısa', riskli: 'Uzun' },
        ],
      },
    ],
  },
]
