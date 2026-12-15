export const segments = [
  {
    id: 'a',
    code: 'A',
    name: 'Şehir Minikleri',
    length: '3,0 – 3,7 m',
    width: 30,
    accent: '#f472b6',
    summary:
      'Dar sokaklar ve yoğun şehir trafiği için tasarlanmış en küçük sınıf. Genellikle 2-4 kişilik, düşük bagaj hacimli ve çok ekonomiktir.',
    examples: ['Fiat 500', 'Kia Picanto', 'Hyundai i10', 'Toyota Aygo'],
    traits: ['Kolay park', 'Düşük yakıt', 'Sınırlı bagaj', 'Şehir dışında zayıf'],
  },
  {
    id: 'b',
    code: 'B',
    name: 'Küçük Sınıf',
    length: '3,8 – 4,2 m',
    width: 45,
    accent: '#22d3ee',
    summary:
      'Gençlerin ve çekirdek ailelerin en çok tercih ettiği sınıf. Hatchback ağırlıklıdır; park kolaylığı ile günlük kullanım maliyeti dengelidir.',
    examples: ['Renault Clio', 'Volkswagen Polo', 'Hyundai i20', 'Peugeot 208'],
    traits: ['Ekonomik', 'Pratik', 'Şehir içi ideal', 'Uzun yolda sınırlı konfor'],
  },
  {
    id: 'c',
    code: 'C',
    name: 'Kompakt Sınıf',
    length: '4,2 – 4,6 m',
    width: 60,
    accent: '#ff8a3d',
    summary:
      'Otomotiv dünyasının “altın oranı”. Türkiye’de ve dünyada en çok satan otomobiller bu sınıftadır. Konfor, performans ve maliyet dengesi en iyidir.',
    examples: ['Fiat Egea', 'Toyota Corolla', 'Volkswagen Golf', 'Ford Focus'],
    traits: ['Dengeli', 'Aile için yeterli', 'Geniş servis ağı', 'İkinci eli güçlü'],
  },
  {
    id: 'd',
    code: 'D',
    name: 'Orta-Üst Sınıf',
    length: '4,6 – 4,9 m',
    width: 75,
    accent: '#a78bfa',
    summary:
      'Konfor, prestij ve genişlik odaklı sınıf. Uzun yolculuklar, makam araçları ve premium markaların giriş seviyesi burada yoğunlaşır.',
    examples: ['Volkswagen Passat', 'Skoda Superb', 'BMW 3 Serisi', 'Mercedes C-Serisi'],
    traits: ['Yüksek konfor', 'Prestij', 'Geniş iç hacim', 'Daha yüksek maliyet'],
  },
  {
    id: 'e',
    code: 'E',
    name: 'Üst Sınıf',
    length: '4,9 – 5,1 m',
    width: 88,
    accent: '#fbbf24',
    summary:
      'Lüks, teknoloji ve performansın bir üst basamağı. Genellikle yönetici araçları ve premium markaların amiral gemileridir.',
    examples: ['BMW 5 Serisi', 'Mercedes E-Serisi', 'Audi A6', 'Volvo S90'],
    traits: ['Üst düzey konfor', 'İleri teknoloji', 'Yüksek bakım', 'Prestij sembolü'],
  },
  {
    id: 'f',
    code: 'F',
    name: 'Ultra Lüks',
    length: '5,1 m +',
    width: 100,
    accent: '#e879f9',
    summary:
      'Zenginliğin, el işçiliğinin ve teknolojinin zirvesi. Sınırlı üretim, özel donanım ve çok yüksek maliyetlerle karakterizedir.',
    examples: ['Mercedes S-Serisi', 'BMW 7 Serisi', 'Audi A8', 'Porsche Panamera'],
    traits: ['Ultra lüks', 'Özel donanım', 'Çok yüksek maliyet', 'Statü göstergesi'],
  },
]

export const crossoverSegments = [
  {
    id: 'b-suv',
    code: 'B-SUV',
    name: 'Küçük SUV',
    length: '4,1 – 4,4 m',
    width: 52,
    accent: '#34d399',
    summary:
      'B segmenti hatchback altyapısına yüksek gövde ve SUV görünümü eklenmiş sınıf. Son yılların en hızlı büyüyen segmenti.',
    examples: ['Dacia Duster', 'Fiat Egea Cross', 'Peugeot 2008', 'Hyundai Bayon'],
    traits: ['Yüksek oturma', 'Uygun fiyat', 'Şehir içi pratik', 'Sınırlı arazi kabiliyeti'],
  },
  {
    id: 'c-suv',
    code: 'C-SUV',
    name: 'Kompakt SUV',
    length: '4,4 – 4,7 m',
    width: 68,
    accent: '#60a5fa',
    summary:
      'C segmenti sedan/hatchback ile SUV arasındaki denge. Aileler için geniş hacim, yüksek sürüş pozisyonu ve çoğu modelde AWD seçeneği.',
    examples: ['Nissan Qashqai', 'Togg T10X', 'Volkswagen Tiguan', 'Kia Sportage'],
    traits: ['Aile odaklı', 'Geniş bagaj', 'AWD seçeneği', 'Yüksek tüketim'],
  },
]
