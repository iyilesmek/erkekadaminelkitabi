export const quizQuestions = [
  {
    id: 1,
    category: 'Güvenlik',
    question: 'ABS’nin panik frende en önemli faydası nedir?',
    options: [
      'Fren mesafesini her koşulda kısaltır',
      'Tekerleklerin kilitlenmesini önleyerek direksiyon hakimiyetini korur',
      'Motoru otomatik olarak durdurur',
      'Lastik basıncını dengeler',
    ],
    answer: 1,
    explanation:
      'ABS tekerleklerin kilitlenmesini önler; böylece panik frende bile direksiyonla engelden kaçabilirsin. Fren mesafesini kısaltmayı garanti etmez.',
  },
  {
    id: 2,
    category: 'Gösterge Paneli',
    question: 'Kırmızı yağ basıncı lambası yanarsa ne yapmalısın?',
    options: [
      'Bir sonraki servise kadar devam etmelisin',
      'Klimayı kapatıp yola devam etmelisin',
      'Hemen güvenli bir yerde durup motoru kapatmalısın',
      'Sadece yağ ekleyip aynı hızda devam etmelisin',
    ],
    answer: 2,
    explanation:
      'Yağ basıncı düştüğünde motor parçaları yağsız kalır. Kısa süre devam etmek bile yatak sarmasına ve büyük masrafa yol açabilir.',
  },
  {
    id: 3,
    category: 'Temel Mekanik',
    question: 'Beygir gücü (HP) neyi ifade eder?',
    options: [
      'Motorun döndürme kuvvetini',
      'Motorun birim zamanda yaptığı işi',
      'Motorun toplam silindir hacmini',
      'Şanzımanın vites oranını',
    ],
    answer: 1,
    explanation:
      'Beygir gücü, motorun birim zamanda ne kadar iş yapabildiğini gösterir. Tork ise döndürme kuvvetidir.',
  },
  {
    id: 4,
    category: 'Temel Mekanik',
    question: 'Tork hangi durumda daha çok hissedilir?',
    options: [
      'Yüksek hızda düz yolda',
      'Yokuşta ve tam yüklü kalkışta',
      'Motor kapalıyken',
      'Sadece otoyolda',
    ],
    answer: 1,
    explanation:
      'Tork döndürme kuvvetidir. Kalkışta, yokuşta ve ağır yükte motorun ne kadar rahat çektiğini belirler.',
  },
  {
    id: 5,
    category: 'Temel Mekanik',
    question: 'FWD hangi anlama gelir?',
    options: [
      'Dört tekerlekten çekiş',
      'Arkadan itiş',
      'Önden çekiş',
      'Sürekli dört çeker',
    ],
    answer: 2,
    explanation:
      'FWD (Front-Wheel Drive) önden çekiştir. Motor gücü ön tekerleklere iletilir.',
  },
  {
    id: 6,
    category: 'Sürüş Dinamiği',
    question: 'Arkadan itişli (RWD) bir araçta kaygan zeminde hangi risk daha yüksektir?',
    options: [
      'Önden kayma (understeer)',
      'Arkadan kayma (oversteer)',
      'Frenlerin tamamen devre dışı kalması',
      'Direksiyonun kilitlenmesi',
    ],
    answer: 1,
    explanation:
      'RWD araçlarda gaz fazla açıldığında arka tekerlekler tutunmayı kaybedebilir ve araç savrulabilir. Buna oversteer denir.',
  },
  {
    id: 7,
    category: 'Temel Mekanik',
    question: 'AWD ile 4WD arasındaki temel fark nedir?',
    options: [
      'AWD sadece elektrikli araçlarda bulunur',
      '4WD her zaman daha hızlıdır',
      'AWD gücü otomatik dağıtır; 4WD genellikle arazi için kilitlenebilir sistem sunar',
      'İkisi tamamen aynıdır',
    ],
    answer: 2,
    explanation:
      'AWD yol odaklı, otomatik güç dağıtan bir sistemdir. 4WD ise genellikle arazi için düşük vites ve kilitli diferansiyel gibi ek yetenekler sunar.',
  },
  {
    id: 8,
    category: 'Temel Mekanik',
    question: 'DSG ne tür bir şanzımandır?',
    options: [
      'Kademesiz CVT',
      'Çift kavramalı otomatik',
      'Tamamen manuel',
      'Hidrolik direksiyon',
    ],
    answer: 1,
    explanation:
      'DSG, çift kavramalı şanzımandır. Bir kavrama aktif vitesi taşırken diğeri sıradaki vitesi hazırlar; bu sayede hızlı geçiş sağlar.',
  },
  {
    id: 9,
    category: 'Tasarım',
    question: 'Sedan kasa tipinin en belirgin özelliği nedir?',
    options: [
      'Bagaj kapağı açılınca arka cam da kalkar',
      'Yolcu kabini ile bagaj ayrı bir bölmedir',
      'Tavanı tamamen açılır',
      'Arkasında açık yük kasası vardır',
    ],
    answer: 1,
    explanation:
      'Sedan üç kutulu bir gövdedir: motor bölmesi, yolcu kabini ve ayrı bagaj. Bagaj kapağı açıldığında arka cam sabit kalır.',
  },
  {
    id: 10,
    category: 'Tasarım',
    question: 'Hatchback’in sedan karşısındaki en büyük pratik avantajı nedir?',
    options: [
      'Daha uzun bagaj',
      'Arka koltuklar yatırıldığında esnek yükleme hacmi',
      'Her zaman daha yüksek hız',
      'Daha büyük motor',
    ],
    answer: 1,
    explanation:
      'Hatchback’te bagaj kabinle bağlantılıdır. Arka koltuklar yatırılınca hacimli eşyalar sedanlara göre çok daha kolay taşınır.',
  },
  {
    id: 11,
    category: 'Tasarım',
    question: 'SUV’ların virajlarda sedanlara göre genel dezavantajı nedir?',
    options: [
      'Daha az bagaj',
      'Daha yüksek ağırlık merkezi ve daha fazla gövde salınımı',
      'Daha küçük tekerlekler',
      'Daha düşük oturma pozisyonu',
    ],
    answer: 1,
    explanation:
      'SUV’ların ağırlık merkezi daha yüksektir. Bu, virajlarda gövde salınımını ve savrulma eğilimini artırabilir.',
  },
  {
    id: 12,
    category: 'Tasarım',
    question: 'Station wagon’u en iyi tanımlayan ifade hangisidir?',
    options: [
      'Tavanı bagajın sonuna kadar uzatılmış sedan',
      'İki kapılı spor araç',
      'Açık yük kasalı arazi aracı',
      'Üstü açılan iki kişilik araç',
    ],
    answer: 0,
    explanation:
      'Station wagon, sedanın tavanını bagajın sonuna kadar uzatır. Sedan konforu ile SUV’a yakın bagaj hacmini birleştirir.',
  },
  {
    id: 13,
    category: 'Tasarım',
    question: 'Coupe gövde tipinin tipik özelliği nedir?',
    options: [
      'Dört kapı ve dik tavan',
      'İki kapı ve arkaya doğru sert eğimli tavan',
      'Açık yük kasası',
      'Yedi koltuklu aile gövdesi',
    ],
    answer: 1,
    explanation:
      'Coupe genellikle iki kapılıdır ve tavanı arkaya doğru keskin bir eğimle iner. Pratiklikten çok tasarım ve sürüş keyfi ön plandadır.',
  },
  {
    id: 14,
    category: 'Tasarım',
    question: 'Pick-up’ı diğer binek araçlardan ayıran temel özellik nedir?',
    options: [
      'Cam tavan',
      'Açık yük kasası ve genellikle 4x4 şasi',
      'Sadece iki koltuk',
      'Elektrikli motor',
    ],
    answer: 1,
    explanation:
      'Pick-up’ın arkasında açık bir yük kasası bulunur. Gövde genellikle kamyonet tipi şasi ve güçlü dört çeker sistemiyle tasarlanır.',
  },
  {
    id: 15,
    category: 'Segmentler',
    question: 'A segmenti araçlar hangi kullanım için tasarlanmıştır?',
    options: [
      'Uzun yol ve lüks konfor',
      'Şehir içi dar sokaklar ve kolay park',
      'Ağır arazi ve yük taşıma',
      'Yarış pisti',
    ],
    answer: 1,
    explanation:
      'A segmenti, şehir içi kullanım için tasarlanmış en küçük araç sınıfıdır. Kolay park ve düşük yakıt tüketimi öne çıkar.',
  },
  {
    id: 16,
    category: 'Segmentler',
    question: 'Türkiye’de ve dünyada en çok satan otomobillerin yoğunlaştığı segment hangisidir?',
    options: ['A', 'B', 'C', 'F'],
    answer: 2,
    explanation:
      'C segmenti, konfor-performans-maliyet dengesi nedeniyle “altın oran” kabul edilir. Egea, Corolla ve Golf gibi modeller bu sınıftadır.',
  },
  {
    id: 17,
    category: 'Lastik',
    question: '205/55 R16 lastik ölçüsünde “205” neyi ifade eder?',
    options: [
      'Jantın inç cinsinden çapını',
      'Lastiğin milimetre cinsinden taban genişliğini',
      'Yanak yüksekliğinin yüzdesini',
      'Lastiğin yük endeksini',
    ],
    answer: 1,
    explanation:
      '205, lastiğin yere basan yüzeyinin milimetre cinsinden genişliğidir. Taban genişledikçe yol tutuş artar, yakıt tüketimi de yükselebilir.',
  },
  {
    id: 18,
    category: 'Lastik',
    question: '205/55 R16 ölçüsünde “55” neyi ifade eder?',
    options: [
      'Lastiğin 55 cm çapında olduğunu',
      'Yanak yüksekliğinin taban genişliğine oranını',
      'Jantın 55 inç olduğunu',
      'Lastiğin 55 km/s hız limitini',
    ],
    answer: 1,
    explanation:
      '55, yanak yüksekliğinin taban genişliğine yüzde oranıdır. 205 mm tabanda yanak yaklaşık 112,75 mm olur.',
  },
  {
    id: 19,
    category: 'Lastik',
    question: 'Türkiye’de lastik diş derinliği için genel yasal alt sınır nedir?',
    options: ['0,8 mm', '1,6 mm', '3,0 mm', '5,0 mm'],
    answer: 1,
    explanation:
      'Genel yasal sınır 1,6 mm’dir. Ancak ıslak zeminde güvenli sürüş için 3 mm’nin altına düşmemesi önerilir.',
  },
  {
    id: 20,
    category: 'Acil Durum',
    question: 'Akü takviyesinde doğru bağlantı sırası hangisidir?',
    options: [
      'Önce siyah (−), sonra kırmızı (+)',
      'Önce kırmızı (+) kutup, sonra siyah (−) ve motor bloğu',
      'İki kabloyu aynı anda bağla',
      'Sadece kırmızı kabloyu bağla',
    ],
    answer: 1,
    explanation:
      'Kırmızı kablo önce (+) kutuplara, siyah kablo dolu akünün (−) kutbuna ve boş aracın motor bloğundaki boyasız metale bağlanır. Sökümde önce siyah çıkarılır.',
  },
  {
    id: 21,
    category: 'Acil Durum',
    question: 'Motor sıcakken radyatör kapağını açmak neden tehlikelidir?',
    options: [
      'Motor otomatik olarak çalışır',
      'Basınçlı kaynar su yüzüne fışkırabilir',
      'Lastikler patlar',
      'Akü boşalır',
    ],
    answer: 1,
    explanation:
      'Soğutma sistemi basınç altındadır. Sıcakken kapak açılırsa kaynar su ve buhar ciddi yanıklara yol açabilir. Motor soğuyana kadar beklenmelidir.',
  },
  {
    id: 22,
    category: 'Sürüş Dinamiği',
    question: 'Understeer (önden kayma) sırasında ne yapılmalıdır?',
    options: [
      'Gazı artırmak',
      'Gazdan çekip hafif frenle ön aksa yük vermek',
      'El frenini çekmek',
      'Direksiyonu tam tur çevirmek',
    ],
    answer: 1,
    explanation:
      'Önden kaymada ön tekerlekler tutunmayı kaybeder. Gazdan çekmek ve nazik fren yük transferiyle ön aksın yeniden tutunmasına yardımcı olur.',
  },
  {
    id: 23,
    category: 'Sürüş Dinamiği',
    question: 'Oversteer (arkadan kayma) hangi araçlarda daha sık görülür?',
    options: ['Önden çekişli', 'Arkadan itişli', 'Önden çekişli dizel', 'Sadece elektrikli'],
    answer: 1,
    explanation:
      'Arkadan itişli araçlarda gaz fazla açıldığında arka tekerleklerin tutunmayı kaybetmesi oversteer’a yol açar.',
  },
  {
    id: 24,
    category: 'Motor',
    question: 'Turbo motorlu bir araçla zorlu sürüş sonrası ne yapılmalıdır?',
    options: [
      'Motor hemen stop edilmeli',
      '30-40 saniye rölantide çalıştırılmalı',
      'Gaz sonuna kadar açılmalı',
      'Kaput açılıp motor üzerine su dökülmeli',
    ],
    answer: 1,
    explanation:
      'Kısa rölanti, turbonun içindeki yağın soğumasını ve sistemin normal devrine dönmesini sağlar. Ani stop turbo ömrünü kısaltabilir.',
  },
  {
    id: 25,
    category: 'Güvenlik',
    question: 'Modern araçlarda darbe emici bölgeler (crumple zone) neden bilinçli olarak ezilir?',
    options: [
      'Üretim maliyetini düşürmek için',
      'Çarpışma enerjisini emerek kabine iletmeyi azaltmak için',
      'Aracı daha hafif göstermek için',
      'Motoru soğutmak için',
    ],
    answer: 1,
    explanation:
      'Crumple zone, çarpışma enerjisini deformasyonla emer. Böylece enerji doğrudan yolcuların vücuduna iletilmez; kabin şeklini korur.',
  },
  {
    id: 26,
    category: 'Güvenlik',
    question: 'Euro NCAP yıldızları neyi değerlendirir?',
    options: [
      'Sadece motor gücünü',
      'Çarpışma testleri ve güvenlik yardımcılarını',
      'Sadece yakıt tüketimini',
      'Aracın ikinci el fiyatını',
    ],
    answer: 1,
    explanation:
      'Euro NCAP; yetişkin, çocuk ve yaya koruması ile güvenlik yardımcılarını bağımsız çarpışma testleriyle puanlar.',
  },
  {
    id: 27,
    category: 'Satın Alma',
    question: '“Tramer temiz” ifadesi ne anlama gelir?',
    options: [
      'Araç hiç kaza yapmamıştır',
      'Sigorta kayıtlarında hasar ödemesi görünmüyordur',
      'Motoru sıfırlanmıştır',
      'Araç yeni lastiklerle satılıyordur',
    ],
    answer: 1,
    explanation:
      'Tramer, sigorta kayıtlarını gösterir. Kaskosuz yapılan onarımlar veya kayıt dışı hasarlar görünmeyebilir; bu yüzden ekspertiz şarttır.',
  },
  {
    id: 28,
    category: 'Motor',
    question: 'Hibrit araçların çoğu neden şarj istasyonuna ihtiyaç duymaz?',
    options: [
      'Motor hiç çalışmaz',
      'Fren enerjisini geri kazanarak bataryayı kendi şarj eder',
      'Batarya hiç bitmez',
      'Sadece güneşle çalışır',
    ],
    answer: 1,
    explanation:
      'Klasik hibritlerde benzinli motor ve fren enerjisi geri kazanımı bataryayı şarj eder. Plug-in hibritlerde ise dışarıdan şarj da mümkündür.',
  },
  {
    id: 29,
    category: 'Motor',
    question: 'Dizel motorlarda ateşleme nasıl gerçekleşir?',
    options: [
      'Buji kıvılcımıyla',
      'Yüksek sıkıştırma ile ısınan havaya mazot püskürtülerek',
      'Elektrik motoruyla',
      'Sadece aküyle',
    ],
    answer: 1,
    explanation:
      'Dizel motorda hava yüksek oranda sıkıştırılıp ısıtılır. Mazot püskürtüldüğünde kendiliğinden tutuşur; buji kullanılmaz.',
  },
  {
    id: 30,
    category: 'Trafik',
    question: 'Güvenli takip mesafesi için önerilen “2 saniye kuralı” neyi ifade eder?',
    options: [
      'Öndeki araçla en az 2 metre mesafe',
      'Öndeki aracın geçtiği noktaya en az 2 saniye sonra ulaşmak',
      'Her 2 saatte bir mola vermek',
      '2 saniye içinde şerit değiştirmek',
    ],
    answer: 1,
    explanation:
      'Öndeki araç bir sabit noktayı geçtiğinde saymaya başlarsın. Sen aynı noktaya 2 saniyeden kısa sürede ulaşıyorsan çok yakınsın. Kötü havada bu süre 4 saniye olmalıdır.',
  },
  {
    id: 31,
    category: 'Trafik',
    question: 'Yerleşim yeri içinde otomobiller için genel hız sınırı kaçtır?',
    options: ['30 km/s', '40 km/s', '50 km/s', '70 km/s'],
    answer: 2,
    explanation:
      'Türkiye’de yerleşim yeri içinde genel sınır 50 km/s’dir. Okul, hastane ve yoğun bölgelerde daha düşük olabilir.',
  },
  {
    id: 32,
    category: 'Motor',
    question: 'LPG dönüşümü hangi motor tipine uygulanabilir?',
    options: ['Dizel', 'Benzinli', 'Elektrikli', 'Hibrit'],
    answer: 1,
    explanation:
      'LPG sistemi benzinli motorlara uygulanır. Dizel motorlarda buji ve benzin yakıt sistemi olmadığı için LPG dönüşümü yapılmaz.',
  },
]

export const quizCategories = ['Tümü', ...Array.from(new Set(quizQuestions.map((q) => q.category)))]
