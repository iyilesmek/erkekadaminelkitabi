export const marketPeriods = [
  {
    id: '2025',
    label: '2025 tam yıl',
    short: '2025',
    badge: 'Rekor yıl',
    asOf: 'Ocak–Aralık 2025',
    totalMarket: 1368400,
    marketGrowth: 10.5,
    passengerCars: 1084496,
    carGrowth: 10.6,
    lcv: 283904,
    lcvGrowth: 10.0,
    top10Share: 31.8,
    brandNote: 'Otomobil + hafif ticari toplamı · ilk 10 marka',
    modelNote: 'Binek otomobil satışları · ilk 10 model',
    brands: [
      { key: 'renault', name: 'Renault', sales: 144331, share: 10.5 },
      { key: 'fiat', name: 'Fiat', sales: 118641, share: 8.7 },
      { key: 'volkswagen', name: 'Volkswagen', sales: 112287, share: 8.2 },
      { key: 'ford', name: 'Ford', sales: 109585, share: 8.0 },
      { key: 'toyota', name: 'Toyota', sales: 92381, share: 6.8 },
      { key: 'peugeot', name: 'Peugeot', sales: 86459, share: 6.3 },
      { key: 'opel', name: 'Opel', sales: 75487, share: 5.5 },
      { key: 'citroen', name: 'Citroën', sales: 71440, share: 5.2 },
      { key: 'hyundai', name: 'Hyundai', sales: 67120, share: 4.9 },
      { key: 'byd', name: 'BYD', sales: 45537, share: 3.3 },
    ],
    models: [
      { rank: 1, key: 'clio', name: 'Renault Clio', brand: 'Renault', sales: 51717, body: 'Hatchback', segment: 'B', fuel: 'Benzin / Hibrit', modelId: 'renault-clio' },
      { rank: 2, key: 'megane', name: 'Renault Megane Sedan', brand: 'Renault', sales: 49099, body: 'Sedan', segment: 'C', fuel: 'Benzin / Dizel', modelId: 'renault-megane-sedan' },
      { rank: 3, key: 'egea-sedan', name: 'Fiat Egea Sedan', brand: 'Fiat', sales: 42838, body: 'Sedan', segment: 'C', fuel: 'Benzin / Dizel', modelId: 'fiat-egea-sedan' },
      { rank: 4, key: 'corolla', name: 'Toyota Corolla', brand: 'Toyota', sales: 35907, body: 'Sedan / Hatchback', segment: 'C', fuel: 'Benzin / Hibrit', modelId: 'toyota-corolla-sedan' },
      { rank: 5, key: 'model-y', name: 'Tesla Model Y', brand: 'Tesla', sales: 31509, body: 'SUV', segment: 'D-SUV', fuel: 'Elektrik', modelId: 'tesla-model-y' },
      { rank: 6, key: 'seal-u', name: 'BYD Seal U', brand: 'BYD', sales: 30380, body: 'SUV', segment: 'D-SUV', fuel: 'Elektrik / PHEV', modelId: 'byd-seal-u' },
      { rank: 7, key: 't10x', name: 'Togg T10X', brand: 'Togg', sales: 27583, body: 'SUV', segment: 'C-SUV', fuel: 'Elektrik', modelId: 'togg-t10x' },
      { rank: 8, key: 'egea-cross', name: 'Fiat Egea Cross', brand: 'Fiat', sales: 26820, body: 'Crossover', segment: 'C', fuel: 'Benzin / Dizel', modelId: 'fiat-egea-cross' },
      { rank: 9, key: 'chr', name: 'Toyota C-HR', brand: 'Toyota', sales: 25215, body: 'SUV', segment: 'C-SUV', fuel: 'Hibrit', modelId: 'toyota-c-hr' },
      { rank: 10, key: 'sandero', name: 'Dacia Sandero Stepway', brand: 'Dacia', sales: 23699, body: 'Hatchback', segment: 'B', fuel: 'Benzin', modelId: 'dacia-sandero-stepway' },
    ],
    featuredModels: ['clio', 'corolla', 'model-y', 't10x'],
    fuelMix: [
      { label: 'Benzin', value: 46.9, sales: 509144, color: '#ff8a3d' },
      { label: 'Hibrit', value: 27.3, sales: 295960, color: '#34d399' },
      { label: 'Elektrik', value: 17.7, sales: 191763, color: '#60a5fa' },
      { label: 'Dizel', value: 7.4, sales: 80407, color: '#a78bfa' },
      { label: 'Otogaz', value: 0.7, sales: 7222, color: '#fbbf24' },
    ],
  },
  {
    id: '2026',
    label: '2026 Ocak–Ekim',
    short: '2026',
    badge: 'Devam eden yıl',
    asOf: 'Ocak–Ekim 2026',
    totalMarket: 883799,
    marketGrowth: -15.3,
    passengerCars: 692916,
    carGrowth: -16.9,
    lcv: 190883,
    lcvGrowth: -9.3,
    top10Share: 32.8,
    brandNote: 'Otomobil + hafif ticari toplamı · ilk 10 marka',
    modelNote: 'Binek otomobil satışları · ilk 10 model',
    brands: [
      { key: 'renault', name: 'Renault', sales: 113504, share: 12.8 },
      { key: 'volkswagen', name: 'Volkswagen', sales: 74546, share: 8.4 },
      { key: 'fiat', name: 'Fiat', sales: 69777, share: 7.9 },
      { key: 'toyota', name: 'Toyota', sales: 61774, share: 7.0 },
      { key: 'peugeot', name: 'Peugeot', sales: 54850, share: 6.2 },
      { key: 'hyundai', name: 'Hyundai', sales: 52792, share: 6.0 },
      { key: 'ford', name: 'Ford', sales: 52353, share: 5.9 },
      { key: 'togg', name: 'Togg', sales: 44187, share: 5.0 },
      { key: 'citroen', name: 'Citroën', sales: 43704, share: 4.9 },
      { key: 'opel', name: 'Opel', sales: 40468, share: 4.6 },
    ],
    models: [
      { rank: 1, key: 'clio', name: 'Renault Clio', brand: 'Renault', sales: 35844, body: 'Hatchback', segment: 'B', fuel: 'Benzin / Hibrit', modelId: 'renault-clio' },
      { rank: 2, key: 'corolla', name: 'Toyota Corolla', brand: 'Toyota', sales: 26455, body: 'Sedan / Hatchback', segment: 'C', fuel: 'Benzin / Hibrit', modelId: 'toyota-corolla-sedan' },
      { rank: 3, key: 't10x', name: 'Togg T10X', brand: 'Togg', sales: 26079, body: 'SUV', segment: 'C-SUV', fuel: 'Elektrik', modelId: 'togg-t10x' },
      { rank: 4, key: 'megane', name: 'Renault Megane Sedan', brand: 'Renault', sales: 25136, body: 'Sedan', segment: 'C', fuel: 'Benzin / Dizel', modelId: 'renault-megane-sedan' },
      { rank: 5, key: 'duster', name: 'Renault Duster', brand: 'Renault', sales: 22023, body: 'SUV', segment: 'B-SUV', fuel: 'Benzin / Hibrit', modelId: 'dacia-duster' },
      { rank: 6, key: 'chr', name: 'Toyota C-HR', brand: 'Toyota', sales: 19185, body: 'SUV', segment: 'C-SUV', fuel: 'Hibrit', modelId: 'toyota-c-hr' },
      { rank: 7, key: 'i20', name: 'Hyundai i20', brand: 'Hyundai', sales: 19079, body: 'Hatchback', segment: 'B', fuel: 'Benzin', modelId: 'hyundai-i20' },
      { rank: 8, key: 'taigo', name: 'Volkswagen Taigo', brand: 'Volkswagen', sales: 18507, body: 'SUV', segment: 'B-SUV', fuel: 'Benzin', modelId: 'volkswagen-taigo' },
      { rank: 9, key: 't10f', name: 'Togg T10F', brand: 'Togg', sales: 18108, body: 'Fastback', segment: 'C', fuel: 'Elektrik', modelId: 'togg-t10f' },
      { rank: 10, key: 'egea-sedan', name: 'Fiat Egea Sedan', brand: 'Fiat', sales: 17067, body: 'Sedan', segment: 'C', fuel: 'Benzin / Dizel', modelId: 'fiat-egea-sedan' },
    ],
    featuredModels: ['clio', 'corolla', 't10x', 't10f'],
    fuelMix: [
      { label: 'Benzin', value: 41.6, sales: 288353, color: '#ff8a3d' },
      { label: 'Hibrit', value: 32.5, sales: 225086, color: '#34d399' },
      { label: 'Elektrik', value: 19.6, sales: 135572, color: '#60a5fa' },
      { label: 'Dizel', value: 5.1, sales: 35304, color: '#a78bfa' },
      { label: 'Otogaz', value: 1.2, sales: 8601, color: '#fbbf24' },
    ],
  },
]

export const brandProfiles = {
  renault: {
    name: 'Renault',
    origin: 'Fransa · Bursa üretimi',
    accent: '#ffb020',
    tagline: 'Türkiye pazarının son yıllardaki tartışmasız lideri.',
    story:
      'Renault, Bursa’daki Oyak Renault fabrikasında Clio ve Megane Sedan gibi hacim modellerini üretiyor. Uygun fiyat, düşük yakıt tüketimi, geniş servis ağı ve güçlü ikinci el değeri markayı hem bireysel hem filo alıcısı için cazip kılıyor. 2026’da Boreal ve Duster ile SUV tarafını da güçlendirdi.',
    models: ['Clio', 'Megane Sedan', 'Duster', 'Boreal'],
    reasons: ['Yerli üretim ve yaygın servis ağı', 'Düşük kullanım ve yedek parça maliyeti', 'Güçlü ikinci el talebi'],
    watch: '2026’nın ilk 10 ayında 113.504 adet ve %12,8 payla liderliğini sürdürdü. Clio, yılın en çok satan modeli.',
  },
  volkswagen: {
    name: 'Volkswagen',
    origin: 'Almanya',
    accent: '#60a5fa',
    tagline: 'Avrupa mühendislik algısı ile erişilebilir SUV’ların buluşması.',
    story:
      'Volkswagen, Türkiye’de özellikle Taigo, T-Roc ve T-Cross gibi B-SUV modelleriyle güçlü. Golf ve Passat’ın kurduğu kalite algısı, markanın daha uygun fiyatlı modellerine de talep yaratıyor. TSI motorlar ve DSG şanzıman, sürüş karakterini belirleyen unsurlar.',
    models: ['Taigo', 'T-Roc', 'T-Cross', 'Golf', 'Passat'],
    reasons: ['Güçlü marka ve ikinci el algısı', 'Geniş SUV ve kompakt model yelpazesi', 'TSI motorların performans/ekonomi dengesi'],
    watch: '2025’te 112.287 adetle üçüncü sıradaydı; 2026’nın ilk 10 ayında 74.546 adetle ikinci sırada.',
  },
  fiat: {
    name: 'Fiat',
    origin: 'İtalya · Bursa üretimi',
    accent: '#ff8a3d',
    tagline: 'Egea ailesiyle bütçe odaklı pazarın merkezinde.',
    story:
      'Fiat, Bursa’da üretilen Egea ailesiyle sedan, hatchback, station wagon ve crossover seçenekleri sunuyor. Düşük bakım maliyeti, geniş servis ağı ve 520 litrelik bagajıyla aileler, taksiciler ve filo şirketleri için pratik bir tercih. Hafif ticari araçların da etkisiyle toplam pazarda her zaman üst sıralarda.',
    models: ['Egea Sedan', 'Egea Cross', 'Egea SW', 'Doblo'],
    reasons: ['Düşük satın alma ve bakım maliyeti', 'Geniş iç hacim ve bagaj', 'Filo/taksi pazarında güçlü ağ'],
    watch: '2025’te 118.641 adetle ikinci sıradaydı. 2026’nın ilk 10 ayında Egea Sedan 17.067 adetle ilk 10’da kaldı.',
  },
  ford: {
    name: 'Ford',
    origin: 'ABD · Türkiye üretimi',
    accent: '#38bdf8',
    tagline: 'Hafif ticari ve SUV’da güçlü, binek otomobilde geri planda.',
    story:
      'Ford, Türkiye’de özellikle Transit ve Tourneo ailesiyle hafif ticari pazarın liderlerinden. Binek tarafta Puma ve Kuga ile SUV’lara odaklanıyor. Toplam marka sıralamasında hafif ticari satışlar sayesinde üst sıralarda yer alıyor.',
    models: ['Puma', 'Kuga', 'Transit', 'Tourneo'],
    reasons: ['Hafif ticari araçlarda pazar liderliği', 'Güçlü filo ve kurumsal ağı', 'Puma ile kompakt SUV başarısı'],
    watch: '2025’te 109.585 adetle dördüncü, 2026’nın ilk 10 ayında 52.353 adetle yedinci sırada.',
  },
  toyota: {
    name: 'Toyota',
    origin: 'Japonya · Sakarya üretimi',
    accent: '#f87171',
    tagline: 'Hibrit teknolojisi ve sorunsuzluk algısının adresi.',
    story:
      'Toyota, Sakarya’da ürettiği Corolla ve C-HR ile Türkiye’nin en güçlü hibrit oyuncusu. “Sanayi yüzü göstermeyen araba” algısı, yüksek ikinci el değeri ve düşük yakıt tüketimi markayı özellikle aileler için güvenli tercih haline getiriyor.',
    models: ['Corolla', 'C-HR', 'Yaris', 'RAV4'],
    reasons: ['Hibrit modellerde düşük tüketim', 'Yüksek güvenilirlik ve ikinci el değeri', 'Yerli üretim Corolla ve C-HR'],
    watch: 'Corolla 2026’nın ilk 10 ayında 26.455 adetle ikinci, C-HR 19.185 adetle altıncı sırada.',
  },
  peugeot: {
    name: 'Peugeot',
    origin: 'Fransa',
    accent: '#a78bfa',
    tagline: 'SUV ağırlıklı ürün planı ve cesur tasarım.',
    story:
      'Peugeot, 2008 ve 3008 modelleriyle Türkiye’de SUV talebinden ciddi pay alıyor. i-Cockpit kokpiti, agresif tasarım dili ve Stellantis grubunun ortak motor/şanzıman altyapısı markanın karakterini oluşturuyor.',
    models: ['2008', '3008', '408', '5008'],
    reasons: ['Güçlü SUV yelpazesi', 'Dikkat çekici tasarım ve kokpit', 'Filo kanalında güçlü satış'],
    watch: '2025’te 86.459 adetle altıncı, 2026’nın ilk 10 ayında 54.850 adetle beşinci sırada.',
  },
  hyundai: {
    name: 'Hyundai',
    origin: 'Güney Kore · İzmit üretimi',
    accent: '#22d3ee',
    tagline: 'Donanım/fiyat dengesi ve yerli i20 ile güçlü.',
    story:
      'Hyundai, İzmit’te ürettiği i20 ve Bayon ile B segmentinde iddialı. Tucson ve Santa Fe ile SUV tarafında da var. Uzun garanti, zengin donanım ve modern tasarım, özellikle genç ve ilk araba alıcılarına hitap ediyor.',
    models: ['i20', 'Bayon', 'Tucson', 'Elantra'],
    reasons: ['Zengin standart donanım', 'Uzun garanti ve servis güvencesi', 'Yerli üretim i20/Bayon'],
    watch: 'i20, 2026’nın ilk 10 ayında 19.079 adetle yedinci sırada yer aldı.',
  },
  citroen: {
    name: 'Citroën',
    origin: 'Fransa',
    accent: '#2dd4bf',
    tagline: 'Konfor odaklı süspansiyon ve uygun fiyatlı Avrupa alternatifi.',
    story:
      'Citroën, C3 ve C4 modelleriyle konforlu süspansiyon ve yumuşak sürüş karakterini öne çıkarıyor. Türkiye’de özellikle C3 Aircross ve C4 X gibi modellerle filo pazarında güçlü. Fiyat/konfor dengesi markanın ana argümanı.',
    models: ['C3', 'C4', 'C3 Aircross', 'C5 Aircross'],
    reasons: ['Konfor odaklı sürüş', 'Uygun fiyatlı Avrupa alternatifi', 'Filo kanalında agresif fiyatlama'],
    watch: '2025’te 71.440 adetle sekizinci, 2026’nın ilk 10 ayında 43.704 adetle dokuzuncu sırada.',
  },
  opel: {
    name: 'Opel',
    origin: 'Almanya',
    accent: '#fbbf24',
    tagline: 'Avrupa tasarımını uygun fiyatla sunan klasik marka.',
    story:
      'Opel, Corsa ve Astra ile tanınan köklü bir Avrupa markası. Türkiye’de özellikle Corsa, Mokka ve Astra Sedan modelleriyle görünür. Stellantis çatısı altında ortak platformları kullanarak maliyetleri düşürüyor.',
    models: ['Corsa', 'Astra', 'Mokka', 'Frontera'],
    reasons: ['Tanıdık Avrupa marka algısı', 'Kompakt sınıfta geniş model seçeneği', 'Filo ve kurumsal satış gücü'],
    watch: '2025’te 75.487 adetle yedinci, 2026’nın ilk 10 ayında 40.468 adetle onuncu sırada.',
  },
  byd: {
    name: 'BYD',
    origin: 'Çin',
    accent: '#34d399',
    tagline: 'Elektrikli ve şarj edilebilir hibritte fiyat/teknoloji dengesi.',
    story:
      'BYD, Türkiye pazarına Seal U ve Atto 3 ile hızlı girdi. Blade batarya teknolojisi, DM-i şarj edilebilir hibrit sistemi ve yüksek donanım seviyesi markanın öne çıkan unsurları. 2025’te 45 binden fazla satışla ilk 10 marka arasına girdi.',
    models: ['Seal U', 'Atto 3', 'Dolphin', 'Seal'],
    reasons: ['Elektrikli/PHEV teknolojisi', 'Yüksek donanım, rekabetçi fiyat', 'Hızlı bayi ve şarj ağı yatırımı'],
    watch: 'Seal U 2025’te 30.380 adetle altıncı sıradaydı. 2026’da ek gümrük vergileri ve artan rekabet satışları belirgin biçimde düşürdü.',
  },
  togg: {
    name: 'Togg',
    origin: 'Türkiye',
    accent: '#a78bfa',
    tagline: 'Yerli elektrikli otomobilin zirve yürüyüşü.',
    story:
      'Togg, T10X ve T10F ile Türkiye’nin ilk yerli elektrikli otomobil markası. Vergi avantajı, güçlü finansman kampanyaları ve yerli üretim algısı satışları hızla artırdı. 2026’da T10X bazı aylarda Türkiye’nin en çok satan otomobili oldu.',
    models: ['T10X', 'T10F'],
    reasons: ['Yerli üretim ve vergi avantajı', 'Uygun finansman seçenekleri', 'Yazılım ve şarj ekosistemi'],
    watch: 'T10X + T10F, 2026’nın ilk 10 ayında toplam 44.187 adetle markayı beşinci sıraya taşıdı. T10X Ekim 2026’da aylık lider oldu.',
  },
  tesla: {
    name: 'Tesla',
    origin: 'ABD',
    accent: '#ef4444',
    tagline: 'Elektrikli otomobilin küresel teknoloji lideri.',
    story:
      'Tesla, Model Y ve Model 3 ile elektrikli otomobili ana akıma taşıdı. Supercharger ağı, yazılım güncellemeleri ve minimalist kokpit markanın imzası. Türkiye’de 2025’te Model Y ile rekor kırdı; 2026’da vergi düzenlemeleri ve artan rekabet satışları sert biçimde etkiledi.',
    models: ['Model Y', 'Model 3'],
    reasons: ['Güçlü şarj ağı ve yazılım', 'Yüksek performans/menzil', 'Güçlü marka teknoloji algısı'],
    watch: 'Model Y 2025’te 31.509 adetle beşinci sıradaydı. 2026’nın ilk 10 ayında Tesla’nın toplam satışı 6.118 adede geriledi.',
  },
}

export const modelProfiles = {
  clio: {
    modelId: 'renault-clio',
    tag: 'Zirvenin sahibi',
    accent: '#ffb020',
    why:
      'Bursa’da üretilen Clio, uygun fiyatı, düşük yakıt tüketimi ve geniş servis ağıyla Türkiye’nin en çok satan otomobili. 2025’te 51.717, 2026’nın ilk 10 ayında 35.844 adet satıldı. B segmentinde geniş bagaj ve hibrit seçeneği sunması aileler için cazip.',
  },
  megane: {
    modelId: 'renault-megane-sedan',
    tag: 'Filonun klasiği',
    accent: '#ff8a3d',
    why:
      'Karsan tarafından Bursa’da üretilen Megane Sedan, geniş bagajı ve dizel/benzinli motor seçenekleriyle uzun yıllar filo ve ailelerin favorisi oldu. 2025’te 49.099 adetle ikinci, 2026’nın ilk 10 ayında 25.136 adetle dördüncü sırada.',
  },
  'egea-sedan': {
    modelId: 'fiat-egea-sedan',
    tag: 'Bütçe şampiyonu',
    accent: '#ff8a3d',
    why:
      'Bursa üretimi Egea Sedan, 520 litrelik bagajı ve düşük bakım maliyetiyle Türkiye şartlarına göre tasarlanmış bir otomobil. Taksi, filo ve ilk araba alıcılarının ortak tercihi. 2025’te 42.838 adet satıldı; 2026’da yerini yavaş yavaş yeni modellere bırakıyor.',
  },
  corolla: {
    modelId: 'toyota-corolla-sedan',
    tag: 'Hibrit güvenilirlik',
    accent: '#f87171',
    why:
      'Sakarya’da üretilen Corolla, hibrit motoru ve Toyota’nın sorunsuzluk algısıyla öne çıkıyor. Düşük yakıt tüketimi, yüksek ikinci el değeri ve geniş servis ağı, onu aileler için güvenli bir tercih yapıyor. 2025’te 35.907, 2026’nın ilk 10 ayında 26.455 adet satıldı.',
  },
  'model-y': {
    modelId: 'tesla-model-y',
    tag: 'Elektrikli atılım',
    accent: '#ef4444',
    why:
      '2025’te 31.509 adetle Türkiye’nin en çok satan elektrikli otomobili oldu. Geniş iç hacim, güçlü şarj ağı ve yazılım deneyimi öne çıkıyor. 2026’da vergi düzenlemeleri ve artan rekabetle satışları sert biçimde geriledi.',
  },
  'seal-u': {
    modelId: 'byd-seal-u',
    tag: 'Fiyat/teknoloji',
    accent: '#34d399',
    why:
      'BYD Seal U, DM-i şarj edilebilir hibrit ve tam elektrikli versiyonlarıyla 2025’in en çok satan ikinci elektrikli modeli oldu. D segment SUV boyutu, yüksek donanım ve rekabetçi fiyat, markanın Türkiye’deki en güçlü kozu.',
  },
  t10x: {
    modelId: 'togg-t10x',
    tag: 'Yerli yükseliş',
    accent: '#a78bfa',
    why:
      'Togg T10X, 2026’da bazı aylarda Türkiye’nin en çok satan otomobili oldu; Ekim 2026’da 4.059 adetle aylık zirvede yer aldı. İlk 10 ayda 26.079 adetle üçüncü sırada. Yerli üretim, vergi avantajı ve güçlü finansman kampanyaları talebi artırıyor.',
  },
  'egea-cross': {
    modelId: 'fiat-egea-cross',
    tag: 'SUV görünümlü Egea',
    accent: '#fb923c',
    why:
      'Egea Cross, sedanın ekonomik altyapısını yüksek oturma pozisyonu ve SUV görünümüyle birleştiriyor. Bütçesini zorlamadan SUV tarzı arayanlar için pratik bir seçenek; 2025’te 26.820 adet satıldı.',
  },
  chr: {
    modelId: 'toyota-c-hr',
    tag: 'Coupe-SUV hibrit',
    accent: '#22d3ee',
    why:
      'Sakarya üretimi C-HR, eğimli tavan çizgisi ve tam hibrit motoruyla genç tasarımı düşük tüketimle birleştiriyor. 2025’te 25.215, 2026’nın ilk 10 ayında 19.185 adet satıldı.',
  },
  sandero: {
    modelId: 'dacia-sandero-stepway',
    tag: 'Erişilebilir pratiklik',
    accent: '#fbbf24',
    why:
      'Sandero Stepway, düşük fiyatına rağmen yüksek gövdesi, geniş bagajı ve Avrupa güvenlik standartlarıyla öne çıkıyor. İlk yeni arabasını alanlar ve ikinci araç arayanlar için mantıklı bir tercih.',
  },
  duster: {
    modelId: 'dacia-duster',
    tag: 'Uygun SUV',
    accent: '#fbbf24',
    why:
      'Duster, uygun fiyatlı SUV dalgasının öncüsü. 2026’da Renault markası altında satılan yeni nesil, hibrit seçeneği ve dayanıklı yapısıyla ilk 10 ayda 22.023 adetle beşinci sırada.',
  },
  i20: {
    modelId: 'hyundai-i20',
    tag: 'Şehir içi favorisi',
    accent: '#22d3ee',
    why:
      'İzmit’te üretilen i20, genç tasarımı, zengin donanımı ve uygun fiyatıyla B segmentinde güçlü. 2026’nın ilk 10 ayında 19.079 adetle yedinci sırada. Şehir içi kullanım ve ilk araba alıcıları için pratik bir seçenek.',
  },
  taigo: {
    modelId: 'volkswagen-taigo',
    tag: 'Uygun Volkswagen SUV',
    accent: '#60a5fa',
    why:
      'Polo altyapısını coupe-SUV silüetiyle birleştiren Taigo, Volkswagen kalitesini daha erişilebilir fiyatla sunuyor. 2025’te 21.367, 2026’nın ilk 10 ayında 18.507 adet satıldı.',
  },
  t10f: {
    modelId: 'togg-t10f',
    tag: 'Yerli fastback',
    accent: '#a78bfa',
    why:
      'Togg’un fastback elektrikli modeli T10F, 2026’nın ilk 10 ayında 18.108 adetle dokuzuncu sıraya girdi; Ekim’de 2.702 adetle aylık üçüncü oldu. SUV istemeyen ama elektrikli ve yerli araç arayanlar için güçlü bir alternatif.',
  },
}

export const marketInsights = [
  {
    icon: 'MapPin',
    accent: '#ff8a3d',
    title: 'Yerli üretim ilk sıralarda',
    body:
      '2025’in ilk dört modeli Clio, Megane Sedan, Egea Sedan ve Corolla’nın ortak noktası Türkiye’de üretilmeleri. Yerli üretim; fiyat, servis ağı ve yedek parça maliyeti açısından alıcıya doğrudan avantaj sağlıyor. 2026’da Togg’un iki modeli de ilk 10’a girdi.',
  },
  {
    icon: 'CarFront',
    accent: '#22d3ee',
    title: 'SUV artık ana akım',
    body:
      'Ekim 2026’da en çok satan ilk 10 otomobilin yedisi SUV veya crossover’dı. Yüksek oturma pozisyonu, geniş iç hacim ve yol koşullarına dayanıklılık algısı, sedan ve hatchback talebini geride bıraktı. B-SUV ve C-SUV segmentleri pazarın motoru haline geldi.',
  },
  {
    icon: 'Zap',
    accent: '#34d399',
    title: 'Hibrit ve elektrik büyüyor',
    body:
      '2025’te otomobil satışlarının %27,3’ü hibrit, %17,7’si elektrikliydi. 2026’nın ilk 10 ayında hibrit %32,5’e, elektrik %19,6’ya yükseldi. Togg T10X’in Ekim 2026’da aylık lider olması, elektrikli araçların artık ana akım listelerde yarıştığını gösteriyor.',
  },
  {
    icon: 'TrendingUp',
    accent: '#fbbf24',
    title: 'Fiyat/performans kazanıyor',
    body:
      'İlk 10 modelin neredeyse tamamı, segmentine göre uygun fiyat ve düşük kullanım maliyeti sunan modellerden oluşuyor. Lüks markalar hacimde geride kalırken, bütçe bilincinin satın alma kararındaki ağırlığı açıkça görülüyor.',
  },
]

export const fuelNotes = [
  'Hibrit toplamı; tam hibrit, mild hibrit ve plug-in hibrit araçları kapsar.',
  'Elektrikli toplamına uzatılmış menzilli araçlar dahildir.',
  'Oranlar otomobil satışları üzerinden hesaplanır; hafif ticari araçlar dahil değildir.',
]

export const parcStats = [
  { value: '17,4 mn', label: 'Trafiğe kayıtlı otomobil', note: '2025 sonu · TÜİK' },
  { value: '370.591', label: 'Elektrikli otomobil', note: '2025 sonu · trafiğe kayıtlı' },
  { value: '%61,9', label: 'SUV gövde payı', note: '2025 otomobil satışlarında' },
  { value: '%32,8', label: 'İlk 10 modelin payı', note: '2026 Ocak–Ekim otomobil satışlarında' },
]

export const marketSources = [
  {
    label: 'ODMD 2025 yıllık pazar verileri',
    detail: '1.368.400 toplam araç, 1.084.496 binek otomobil; marka, model ve motor türü dağılımı.',
    href: 'https://www.odmd.org.tr/',
  },
  {
    label: 'ODMD Ocak–Ekim 2026 bülteni',
    detail: '883.799 toplam araç, 692.916 binek otomobil; marka, model ve motor türü dağılımı.',
    href: 'https://www.odmd.org.tr/',
  },
  {
    label: 'Otomotiv Radar dönem raporları',
    detail: 'ODMD verilerinden derlenen marka, model ve elektrifikasyon tabloları.',
    href: 'https://otomotivradar.com/raporlar',
  },
  {
    label: 'TÜİK Motorlu Kara Taşıtları, Aralık 2025',
    detail: 'Trafikteki taşıt sayısı, gövde tipi ve yakıt türü dağılımı.',
    href: 'https://data.tuik.gov.tr/',
  },
]
