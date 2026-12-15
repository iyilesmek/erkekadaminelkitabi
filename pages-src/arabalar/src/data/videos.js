export const videos = [
  {
    id: 'anatomisi',
    number: '01',
    title: 'Arabanın Anatomisi',
    file: 'Arabanın Anatomisi.mp4',
    size: '36 MB',
    category: 'Temeller',
    description:
      'Kaputun altındaki ana parçaları tanı: motor, şanzıman, süspansiyon, fren ve elektrik sistemi. Neyin nerede olduğunu ve ne işe yaradığını görsel olarak öğren.',
    related: '/ogren/temel-mekanik',
    accent: '#ff8a3d',
  },
  {
    id: 'nasil-calisir',
    number: '02',
    title: 'Otomobil Nasıl Çalışır?',
    file: 'Otomobil Nasıl Çalışır.mp4',
    size: '42 MB',
    category: 'Temeller',
    description:
      'Dört zamanlı çevrimden tekerleğe güç aktarımına kadar tüm zinciri adım adım izle. Motor, yakıt, ateşleme ve egzoz sistemlerinin birlikte nasıl çalıştığını anla.',
    related: '/ogren/nasil-calisir',
    accent: '#22d3ee',
  },
  {
    id: 'parcalar',
    number: '03',
    title: 'Otomobil Parçaları',
    file: 'Otomobil Parçaları.mp4',
    size: '38 MB',
    category: 'Temeller',
    description:
      'Aracı oluşturan parçaları tek tek tanı. Sanayide duyduğun parça isimlerini görselleştirerek aklında kalıcı hale getir.',
    related: '/sozluk',
    accent: '#a78bfa',
  },
  {
    id: 'gucun-yolculugu',
    number: '04',
    title: 'Gücün Yolculuğu',
    file: 'Gücün Yolculuğu.mp4',
    size: '44 MB',
    category: 'Motor',
    description:
      'Motorun ürettiği güç tekerleğe nasıl ulaşır? Debriyaj, şanzıman, diferansiyel ve aksların görevini bir bütün olarak keşfet.',
    related: '/ogren/nasil-calisir',
    accent: '#fbbf24',
  },
  {
    id: 'segmentler',
    number: '05',
    title: 'Otomobil Segmentleri',
    file: 'Otomobil Segmentleri (Açıklamalı ve Örnekli).mp4',
    size: '108 MB',
    category: 'Tasarım',
    description:
      'A’dan F’ye segmentleri örnek modellerle öğren. Hangi segmentin hangi ihtiyaca uyduğunu ve Türkiye pazarındaki yerini anla.',
    related: '/segmentler',
    accent: '#f472b6',
  },
  {
    id: 'araba-tipleri',
    number: '06',
    title: 'Tüm Araba Tipleri',
    file: 'Tüm Araba Tipleri Açıklandı! - Sedan, SUV, Hatchback ve Daha Fazlası.mp4',
    size: '14 MB',
    category: 'Tasarım',
    description:
      'Sedan, hatchback, SUV, station wagon, coupe ve daha fazlası. Gövde tiplerinin günlük kullanımdaki farklarını örneklerle karşılaştır.',
    related: '/kasa-tipleri',
    accent: '#34d399',
  },
  {
    id: 'motor-bilgisi',
    number: '07',
    title: 'Tek Videoda Tüm Motor Bilgisi',
    file: 'TEK VİDEODA TÜM MOTOR BİLGİSİ! 🛠️ (9 Konu Bir Arada - Özet Kartlı) 2026.mp4',
    size: '29 MB',
    category: 'Motor',
    description:
      'Benzinli, dizel, turbo, hibrit ve elektrikli motorları tek bir özet videoda kıyasla. 9 konu bir arada; hızlı tekrar için ideal.',
    related: '/motorlar',
    accent: '#fb923c',
  },
  {
    id: 'trafik',
    number: '08',
    title: 'Trafik ve Çevre Bilgisi',
    file: 'Ehliyet Sınavından Kalmayı Unut! Trafik ve Çevre Bilgisi 25 Dakikada (2026).mp4',
    size: '73 MB',
    category: 'Ehliyet',
    description:
      'Ehliyet sınavına hazırlık için trafik kuralları, çevre bilinci, hız sınırları ve güvenli sürüş özeti. Sınavda çıkan temel konuları 25 dakikada tekrar et.',
    related: '/ogren/trafik-ilk-yardim',
    accent: '#60a5fa',
  },
  {
    id: 'ilk-yardim',
    number: '09',
    title: 'İlk Yardım Özeti',
    file: 'İlk Yardımdan Soru Kaçırma! 🎯 Sadece 19 Dakikada Full Özet (2026).mp4',
    size: '91 MB',
    category: 'Ehliyet',
    description:
      'Kaza anında yapılması ve yapılmaması gerekenler, temel ilk yardım adımları ve sınavda çıkan püf noktaları. 19 dakikalık full özet.',
    related: '/ogren/trafik-ilk-yardim',
    accent: '#fb7185',
  },
]

export const videoCategories = ['Tümü', ...Array.from(new Set(videos.map((v) => v.category)))]
