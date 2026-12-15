export const engines = [
  {
    id: 'benzin',
    name: 'Benzinli',
    subtitle: 'Geleneksel içten yanmalı',
    icon: 'Flame',
    accent: '#ff8a3d',
    how:
      'Benzin ve hava karışımı silindire alınır, buji kıvılcımıyla ateşlenir. Yanma sonucu oluşan basınç pistonu iter ve motor döner.',
    pros: ['Sessiz ve titreşimsiz çalışma', 'Yüksek devirde canlı performans', 'Düşük satın alma maliyeti', 'Geniş servis ağı'],
    cons: ['Dizelden yüksek yakıt maliyeti', 'Düşük devirde tork sınırlı', 'Turbo modellerde hassas bakım'],
    bestFor: 'Şehir içi ve karışık kullanım, düşük-orta yıllık km',
    metrics: { economy: 70, torque: 65, quiet: 82, range: 78, maintenance: 85 },
    note: 'Türkiye’de en yaygın motor tipi. LPG dönüşümüne en uygun temel.',
  },
  {
    id: 'dizel',
    name: 'Dizel',
    subtitle: 'Tork canavarı',
    icon: 'Gauge',
    accent: '#22d3ee',
    how:
      'Silindire yalnızca hava alınır ve yüksek sıkıştırma ile ısıtılır. Mazot yüksek basınçla püskürtülür; sıcak hava onu kendiliğinden ateşler. Buji yoktur.',
    pros: ['Düşük devirde yüksek tork', 'Uzun yolda çok düşük tüketim', 'Yük ve römork çekişinde güçlü', 'Motor ömrü uzun'],
    cons: ['Daha gürültülü ve titreşimli', 'Enjeksiyon/turbo/DPF bakımı pahalı', 'Şehir içi kısa mesafede DPF tıkanabilir', 'Emisyon nedeniyle yeni modeller azalıyor'],
    bestFor: 'Yılda 20.000 km üzeri, uzun yol ve yük taşıma',
    metrics: { economy: 88, torque: 96, quiet: 45, range: 96, maintenance: 62 },
    note: 'Kısa mesafe ve dur-kalk kullanımda dizel, avantaj yerine masrafa dönüşebilir.',
  },
  {
    id: 'elektrik',
    name: 'Elektrikli',
    subtitle: 'Sessiz ve anlık tork',
    icon: 'Zap',
    accent: '#34d399',
    how:
      'Bataryadaki elektrik, inverter üzerinden elektrik motoruna gider. Motor doğrudan tekerlekleri döndürür; şanzıman, egzoz ve yakıt sistemi yoktur.',
    pros: ['Anlık ve çok güçlü tork', 'Neredeyse sessiz', 'Evde şarjda çok düşük km maliyeti', 'Az sayıda hareketli parça'],
    cons: ['Şarj süresi ve istasyon bağımlılığı', 'Soğuk havada menzil düşüşü', 'Batarya değişim maliyeti', 'Yüksek satın alma fiyatı'],
    bestFor: 'Evinde/işinde şarj imkânı olan, şehir içi ağırlıklı kullanıcı',
    metrics: { economy: 95, torque: 100, quiet: 98, range: 55, maintenance: 88 },
    note: 'Menzil korkusu, uzun yol planlaması ve şarj altyapısıyla yönetilebilir.',
  },
  {
    id: 'hibrit',
    name: 'Hibrit',
    subtitle: 'Benzin + elektrik dengesi',
    icon: 'Recycle',
    accent: '#a78bfa',
    how:
      'Benzinli motor ile elektrik motoru birlikte çalışır. Fren enerjisi geri kazanılarak batarya şarj edilir; düşük hızda elektrikle, hızlanmada benzinle ilerler.',
    pros: ['Şehir içinde çok düşük tüketim', 'Şarj istasyonu gerektirmez', 'Sessiz ve yumuşak sürüş', 'Benzinliye göre düşük emisyon'],
    cons: ['Otoyolda avantaj azalır', 'Batarya ek ağırlık', 'Karmaşık sistem, yetkili servis önemli', 'Sportif his sınırlı'],
    bestFor: 'Şehir içi ağırlıklı, şarj imkânı olmayan ama ekonomi isteyenler',
    metrics: { economy: 90, torque: 78, quiet: 88, range: 92, maintenance: 76 },
    note: 'Türkiye’de özellikle Corolla Hybrid gibi modellerle hızla yaygınlaşıyor.',
  },
  {
    id: 'lpg',
    name: 'LPG',
    subtitle: 'Ekonomik dönüşüm',
    icon: 'Fuel',
    accent: '#fbbf24',
    how:
      'Benzinli motora sıvılaştırılmış petrol gazı sistemi eklenir. Araç, bir düğmeyle benzin veya LPG ile çalışabilir. Dizele uygulanamaz.',
    pros: ['Litre fiyatı benzinden düşük', 'Benzinliye göre ciddi km tasarrufu', 'Menfezli otopark dışında yaygın kullanım', 'Motor ömrüne etkisi doğru montajla sınırlı'],
    cons: ['Bagajda tank yeri kaybı', 'Kapalı otopark kısıtlamaları', 'Montaj ve muayene gerekliliği', 'Performansta hafif düşüş'],
    bestFor: 'Yılda yüksek km yapan benzinli araç sahipleri',
    metrics: { economy: 92, torque: 62, quiet: 70, range: 68, maintenance: 60 },
    note: 'Doğru montaj, kaliteli kit ve düzenli bakım LPG’de güvenliğin anahtarıdır.',
  },
]

export const engineById = Object.fromEntries(engines.map((e) => [e.id, e]))
