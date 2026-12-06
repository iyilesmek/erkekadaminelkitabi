const dataNote = {
  type: 'callout',
  tone: 'info',
  title: 'Veri notu',
  body:
    'Aşağıdaki parametreler açık kaynaklardan derlenmiş yaklaşık değerlerdir; gizli veya sınıflandırılmış bilgi içermez. Aynı sistemin blok/versiyon ve konfigürasyonuna göre menzil, yük ve hız değerleri değişebilir. Karşılaştırmalar doktrin ve görev profili bağlamında okunmalıdır.',
}

const uavSpecs = [
  { key: 'rol', label: 'Sınıf / rol' },
  { key: 'uzunluk', label: 'Uzunluk' },
  { key: 'kanat', label: 'Kanat açıklığı' },
  { key: 'mtow', label: 'Azami kalkış ağırlığı' },
  { key: 'faydali', label: 'Faydalı yük' },
  { key: 'dayanma', label: 'Havada kalış' },
  { key: 'tavan', label: 'Servis tavanı' },
  { key: 'hiz', label: 'Azami hız' },
]

const hava = {
  label: 'Hava & Havacılık',
  icon: 'Plane',
  blocks: [
    {
      type: 'compare',
      title: 'İnsansız hava sistemleri',
      intro: 'Türk SİHA ailesi ile küresel muadilleri; görev yükü ve dayanıklılık ekseninde.',
      specs: uavSpecs,
      options: [
        {
          id: 'tb2', name: 'Bayraktar TB2', country: 'Türkiye', category: 'SİHA', role: 'Taktik SİHA',
          headline: 'MALE sınıfı · 27 saat', uzunluk: '6,5 m', kanat: '12 m', mtow: '650 kg', faydali: '150 kg', dayanma: '27 saat', tavan: '27.000 ft', hiz: '220 km/s',
          note: 'Düşük maliyet, yüksek operasyonel esneklik. 2010’lardan itibaren ihracatın sembolü.',
        },
        {
          id: 'akinci', name: 'Bayraktar Akıncı', country: 'Türkiye', category: 'SİHA', role: 'Ağır MALE SİHA',
          headline: '1.500 kg+ yük · 24 saat', uzunluk: '12,5 m', kanat: '20 m', mtow: '6.000 kg', faydali: '1.500+ kg', dayanma: '24 saat', tavan: '40.000 ft', hiz: '360 km/s',
          note: 'Hava-hava füzesi, seyir füzesi ve çoklu mühimmat taşıyabilen ağır sınıf.',
        },
        {
          id: 'kizilelma', name: 'Bayraktar Kızılelma', country: 'Türkiye', category: 'SİHA', role: 'Jet motorlu insansız savaş uçağı',
          headline: 'Mach 0,9 · düşük görünürlük', uzunluk: '14,7 m', kanat: '10 m', mtow: '6.000 kg', faydali: '1.500 kg', dayanma: '5 saat', tavan: '35.000 ft', hiz: 'Mach 0,9',
          note: 'TCG Anadolu ile uyumlu, hava-hava görevine aday jet İHA.',
        },
        {
          id: 'anka', name: 'TUSAŞ ANKA', country: 'Türkiye', category: 'SİHA', role: 'MALE SİHA',
          headline: 'Modüler görev yükü', uzunluk: '8 m', kanat: '17,5 m', mtow: '1.700 kg', faydali: '350 kg', dayanma: '24 saat', tavan: '30.000 ft', hiz: '217 km/s',
          note: 'SIGINT/ELINT ve keşif-gözetleme varyantlarıyla geniş görev yelpazesi.',
        },
        {
          id: 'mq9', name: 'MQ-9 Reaper', country: 'ABD', category: 'SİHA', role: 'MALE SİHA',
          headline: '1.700 kg yük · 27 saat', uzunluk: '11 m', kanat: '20 m', mtow: '4.760 kg', faydali: '1.700 kg', dayanma: '27 saat', tavan: '50.000 ft', hiz: '482 km/s',
          note: 'Küresel referans MALE SİHA; yüksek irtifa ve silah çeşitliliği.',
        },
        {
          id: 'tb3', name: 'Bayraktar TB3', country: 'Türkiye', category: 'SİHA', role: 'Gemiden kalkan SİHA',
          headline: 'Katlanır kanat · kısa pist', uzunluk: '8,35 m', kanat: '14 m', mtow: '1.450 kg', faydali: '280 kg', dayanma: '24 saat', tavan: '30.000 ft', hiz: '300 km/s',
          note: 'TCG Anadolu’dan kalkış-iniş için tasarlanan ilk SİHA.',
        },
      ],
      note: 'Menzil ve yük değerleri konfigürasyona göre değişir; hava-hava yetenekleri programa göre gelişmektedir.',
    },
    {
      type: 'compare',
      title: 'Savaş uçakları',
      intro: 'KAAN’ın hedeflediği sınıf ile olgun platformlar; motor, sensör ve düşük görünürlük farkları.',
      specs: [
        { key: 'rol', label: 'Nesil / rol' },
        { key: 'uzunluk', label: 'Uzunluk' },
        { key: 'kanat', label: 'Kanat açıklığı' },
        { key: 'hiz', label: 'Azami hız' },
        { key: 'tavan', label: 'Servis tavanı' },
        { key: 'faydali', label: 'Faydalı yük' },
        { key: 'motor', label: 'Motor' },
      ],
      options: [
        { id: 'kaan', name: 'TUSAŞ KAAN', country: 'Türkiye', category: 'Savaş uçağı', role: '5. nesil çok amaçlı', headline: 'Millî 5. nesil', uzunluk: '21 m', kanat: '14 m', hiz: 'Mach 1,8', tavan: '55.000 ft', faydali: '10.000 kg (hedef)', motor: '2 × yerli turbofan (geliştirme)', note: 'İlk uçuş 2024. Düşük görünürlük, dahili silah yuvası ve AESA radar hedefleniyor.' },
        { id: 'f35', name: 'F-35A Lightning II', country: 'ABD', category: 'Savaş uçağı', role: '5. nesil çok amaçlı', headline: 'Stealth · sensör füzyonu', uzunluk: '15,7 m', kanat: '10,7 m', hiz: 'Mach 1,6', tavan: '50.000 ft', faydali: '8.160 kg', motor: '1 × F135', note: 'AESA radar, EO/IR ve veri füzyonuyla ağ merkezli harekât.' },
        { id: 'f16', name: 'F-16 Block 70', country: 'ABD', category: 'Savaş uçağı', role: '4,5. nesil çok amaçlı', headline: 'Olgun ve yaygın', uzunluk: '15 m', kanat: '10 m', hiz: 'Mach 2,0', tavan: '50.000 ft', faydali: '7.700 kg', motor: '1 × F110', note: 'Düşük maliyet, yüksek hareket kabiliyeti; 25+ ülkede standart.' },
        { id: 'su57', name: 'Su-57', country: 'Rusya', category: 'Savaş uçağı', role: '5. nesil çok amaçlı', headline: 'Süper manevra', uzunluk: '20,1 m', kanat: '14,1 m', hiz: 'Mach 2,0', tavan: '66.000 ft', faydali: '10.000 kg', motor: '2 × AL-41F1', note: '3D thrust vectoring; düşük görünürlük iddiası tartışmalı.' },
        { id: 'rafale', name: 'Dassault Rafale', country: 'Fransa', category: 'Savaş uçağı', role: '4,5. nesil çok amaçlı', headline: 'Çok rollü', uzunluk: '15,3 m', kanat: '10,9 m', hiz: 'Mach 1,8', tavan: '50.000 ft', faydali: '9.500 kg', motor: '2 × M88', note: 'SPECTRA elektronik harp ve geniş mühimmat yelpazesi.' },
      ],
      note: 'KAAN için verilenler hedef performans değerleridir; seri üretim konfigürasyonuyla netleşir.',
    },
    {
      type: 'compare',
      title: 'Hava savunma sistemleri',
      intro: 'Katmanlı savunma mantığı: kısa menzilli nokta savunmasından uzun menzilli bölge savunmasına.',
      specs: [
        { key: 'rol', label: 'Katman' },
        { key: 'menzil', label: 'Azami menzil' },
        { key: 'irtifa', label: 'Azami irtifa' },
        { key: 'hedef', label: 'Hedef sınıfı' },
        { key: 'platform', label: 'Platform' },
      ],
      options: [
        { id: 'siper', name: 'SİPER', country: 'Türkiye', category: 'Hava savunma', role: 'Uzun menzilli bölge', headline: 'Katmanlı millî sistem', menzil: '100+ km', irtifa: '20+ km', hedef: 'Uçak, seyir füzesi', platform: 'Kara konuşlu', note: 'HİSAR ailesinin üzerine kurulu; menzil bloklarla artırılıyor.' },
        { id: 'hisar', name: 'HİSAR-A/O/U', country: 'Türkiye', category: 'Hava savunma', role: 'Kısa–orta menzil', headline: 'Alçak–orta irtifa', menzil: '15–70 km', irtifa: '5–20 km', hedef: 'Uçak, İHA, füze', platform: 'Kara konuşlu', note: 'HİSAR-A alçak, HİSAR-O orta, HİSAR-U uzun menzile doğru genişler.' },
        { id: 'korkut', name: 'KORKUT', country: 'Türkiye', category: 'Hava savunma', role: 'Yakın hava savunma', headline: '35 mm ikiz namlu', menzil: '4 km', irtifa: '3 km', hedef: 'İHA, helikopter, seyir füzesi', platform: 'Paletli zırhlı', note: 'Atış kontrol radarı ve 35 mm parçacıklı mühimmat.' },
        { id: 'patriot', name: 'Patriot PAC-3', country: 'ABD', category: 'Hava savunma', role: 'Orta–uzun menzil', headline: 'Balistik füze savunması', menzil: '60+ km (PAC-3 MSE)', irtifa: '25+ km', hedef: 'Uçak, balistik füze', platform: 'Kara konuşlu', note: 'PAC-3 MSE ile terminal balistik savunma.' },
        { id: 's400', name: 'S-400 Triumf', country: 'Rusya', category: 'Hava savunma', role: 'Uzun menzilli bölge', headline: '400 km sınıfı', menzil: '400 km', irtifa: '30 km', hedef: 'Uçak, füze, İHA', platform: 'Kara konuşlu', note: 'Farklı menzilli dört füze tipi; NATO uyumu tartışmalı.' },
        { id: 'thaad', name: 'THAAD', country: 'ABD', category: 'Hava savunma', role: 'Terminal balistik savunma', headline: 'Yüksek irtifa', menzil: '200 km', irtifa: '150 km', hedef: 'Balistik füze', platform: 'Kara konuşlu', note: 'Exo-atmosferik/terminal faz balistik füze savunması.' },
      ],
      note: 'Menzil değerleri hedef tipi ve atış profiline göre değişir; hava savunma tek sistemle değil katmanlarla kurulur.',
    },
  ],
}

const kara = {
  label: 'Kara Savunma',
  icon: 'Shield',
  blocks: [
    {
      type: 'compare',
      title: 'Ana muharebe tankları',
      intro: 'Altay ve dünya muadilleri; ateş gücü, hareket ve koruma dengesi.',
      specs: [
        { key: 'agirlik', label: 'Ağırlık' },
        { key: 'top', label: 'Ana silah' },
        { key: 'motor', label: 'Motor' },
        { key: 'hiz', label: 'Azami hız' },
        { key: 'menzil', label: 'Hareket menzili' },
        { key: 'murettebat', label: 'Mürettebat' },
      ],
      options: [
        { id: 'altay', name: 'Altay', country: 'Türkiye', category: 'Tank', role: 'Ana muharebe tankı', headline: 'Millî MBT', agirlik: '55 t', top: '120 mm L/55', motor: '1.500 hp dizel', hiz: '70 km/s', menzil: '500 km', murettebat: '4', note: 'Modüler zırh, aktif koruma ve yerli atış kontrol sistemi hedefleniyor.' },
        { id: 'leo2', name: 'Leopard 2A7', country: 'Almanya', category: 'Tank', role: 'Ana muharebe tankı', headline: 'Avrupa referansı', agirlik: '63 t', top: '120 mm L/55', motor: '1.500 hp dizel', hiz: '72 km/s', menzil: '450 km', murettebat: '4', note: 'Gelişmiş zırh, dijital atış kontrolü ve yüksek hareket kabiliyeti.' },
        { id: 'abrams', name: 'M1A2 Abrams', country: 'ABD', category: 'Tank', role: 'Ana muharebe tankı', headline: 'Ağır ve zırhlı', agirlik: '66 t', top: '120 mm', motor: '1.500 hp gaz türbini', hiz: '67 km/s', menzil: '425 km', murettebat: '4', note: 'Yüksek yakıt tüketimi; güçlü zırh ve sensör paketi.' },
        { id: 't90', name: 'T-90M', country: 'Rusya', category: 'Tank', role: 'Ana muharebe tankı', headline: 'Modernize T-90', agirlik: '46 t', top: '125 mm', motor: '1.130 hp dizel', hiz: '60 km/s', menzil: '550 km', murettebat: '3', note: 'Otomatik doldurucu, düşük siluet; aktif koruma sistemi.' },
      ],
    },
    {
      type: 'compare',
      title: 'Zırhlı araçlar',
      intro: '4×4’ten paletli muharebe araçlarına; koruma, taşıma kapasitesi ve hareketlilik.',
      specs: [
        { key: 'tip', label: 'Tip' },
        { key: 'agirlik', label: 'Ağırlık' },
        { key: 'kapasite', label: 'Personel' },
        { key: 'motor', label: 'Motor' },
        { key: 'hiz', label: 'Azami hız' },
        { key: 'menzil', label: 'Menzil' },
      ],
      options: [
        { id: 'ejder', name: 'Ejder Yalçın', country: 'Türkiye', category: 'Zırhlı araç', role: '4×4 zırhlı', headline: 'Modüler 4×4', tip: '4×4', agirlik: '14 t', kapasite: '9', motor: '400 hp dizel', hiz: '120 km/s', menzil: '700 km', note: 'MRAP sınıfı koruma, farklı görev modülleri.' },
        { id: 'kirpi', name: 'Kirpi', country: 'Türkiye', category: 'Zırhlı araç', role: '4×4 MRAP', headline: 'Mayın korumalı', tip: '4×4 MRAP', agirlik: '19 t', kapasite: '12', motor: '350–400 hp dizel', hiz: '100 km/s', menzil: '800 km', note: 'V şekilli gövde, mayın ve EYP koruması.' },
        { id: 'tulpar', name: 'Tulpar', country: 'Türkiye', category: 'Zırhlı araç', role: 'Paletli ZMA', headline: 'Paletli muharebe', tip: 'Paletli ZMA', agirlik: '32–42 t', kapasite: '3+8', motor: '700+ hp dizel', hiz: '70 km/s', menzil: '500 km', note: '30 mm kule ve farklı görev varyantları.' },
        { id: 'bradley', name: 'M2A4 Bradley', country: 'ABD', category: 'Zırhlı araç', role: 'Paletli ZMA', headline: 'Piyade savaş aracı', tip: 'Paletli ZMA', agirlik: '30 t', kapasite: '3+6', motor: '675 hp dizel', hiz: '66 km/s', menzil: '400 km', note: '25 mm otomatik top ve TOW füzesi.' },
        { id: 'cv90', name: 'CV90', country: 'İsveç', category: 'Zırhlı araç', role: 'Paletli ZMA', headline: 'Kuzey ekolü', tip: 'Paletli ZMA', agirlik: '23–37 t', kapasite: '3+8', motor: '600–800 hp dizel', hiz: '70 km/s', menzil: '600 km', note: 'Modüler zırh ve farklı kule seçenekleri.' },
      ],
    },
    {
      type: 'compare',
      title: 'Topçu sistemleri',
      intro: 'Namlulu top ve füze topçusu; menzil ve ateş hızı.',
      specs: [
        { key: 'tip', label: 'Tip' },
        { key: 'kalibre', label: 'Kalibre' },
        { key: 'menzil', label: 'Azami menzil' },
        { key: 'atishizi', label: 'Ateş hızı' },
        { key: 'hareket', label: 'Hareket' },
      ],
      options: [
        { id: 'firtina', name: 'T-155 Fırtına', country: 'Türkiye', category: 'Topçu', role: 'Kundağı motorlu obüs', headline: '155 mm · 40+ km', tip: 'Paletli KMO', kalibre: '155 mm L/52', menzil: '40+ km', atishizi: '8 atış/dk (kısa süre)', hareket: 'Paletli, 65 km/s' },
        { id: 'pzh', name: 'PzH 2000', country: 'Almanya', category: 'Topçu', role: 'Kundağı motorlu obüs', headline: '155 mm · yüksek atış hızı', tip: 'Paletli KMO', kalibre: '155 mm L/52', menzil: '40+ km', atishizi: '9 atış/dk', hareket: 'Paletli, 60 km/s' },
        { id: 'm777', name: 'M777', country: 'ABD', category: 'Topçu', role: 'Çekili obüs', headline: 'Hafif ve hava taşınır', tip: 'Çekili', kalibre: '155 mm', menzil: '30 km', atishizi: '5 atış/dk', hareket: 'Tekerlekli, 4 t' },
        { id: 'himars', name: 'HIMARS', country: 'ABD', category: 'Topçu', role: 'Füze topçusu', headline: 'GMLRS · 80 km', tip: 'Tekerlekli lançer', kalibre: '227 mm roket', menzil: '80 km (GMLRS)', atishizi: '6 roket / 1 dakika', hareket: 'Tekerlekli, 85 km/s' },
      ],
      note: 'HIMARS bir obüs değil, füze topçusu sistemidir; menzil mühimmata göre değişir.',
    },
  ],
}

const deniz = {
  label: 'Deniz Savunma',
  icon: 'Ship',
  blocks: [
    {
      type: 'compare',
      title: 'Deniz platformları',
      intro: 'MİLGEM’den uçak gemisine; su üstü savaş ve insansız deniz sistemleri.',
      specs: [
        { key: 'tip', label: 'Tip' },
        { key: 'deplasman', label: 'Deplasman' },
        { key: 'uzunluk', label: 'Uzunluk' },
        { key: 'hiz', label: 'Azami hız' },
        { key: 'menzil', label: 'Menzil' },
        { key: 'silah', label: 'Ana silah' },
      ],
      options: [
        { id: 'milgem', name: 'MİLGEM Ada sınıfı', country: 'Türkiye', category: 'Deniz', role: 'Korvet', headline: 'Millî korvet', tip: 'Korvet', deplasman: '2.400 t', uzunluk: '99 m', hiz: '29 knot', menzil: '3.500 mil', silah: '76 mm top, 8 × Harpoon', note: 'Millî gemi projesinin ilk ayağı; ASELSAN sensör ve savaş yönetim sistemi.' },
        { id: 'anadolu', name: 'TCG Anadolu', country: 'Türkiye', category: 'Deniz', role: 'Uçak gemisi / LHD', headline: 'İnsansız hava aracı gemisi', tip: 'LHD', deplasman: '27.000 t', uzunluk: '232 m', hiz: '21 knot', menzil: '9.000 mil', silah: 'Silah: 5 × 25 mm, CIWS', note: 'SİHA ve helikopter harekâtı için tasarlandı; dünyanın ilk SİHA gemisi olarak sunuldu.' },
        { id: 'istif', name: 'İstif sınıfı fırkateyn', country: 'Türkiye', category: 'Deniz', role: 'Fırkateyn', headline: 'İ sınıfı', tip: 'Fırkateyn', deplasman: '3.000 t', uzunluk: '113 m', hiz: '29 knot', menzil: '5.000 mil', silah: '76 mm, 16 × ATMACA', note: 'MİLGEM deneyiminin geliştirilmiş fırkateyn versiyonu.' },
        { id: 'ulaq', name: 'ULAQ SİDA', country: 'Türkiye', category: 'Deniz', role: 'İnsansız deniz aracı', headline: 'Silahlı USV', tip: 'USV', deplasman: '7,5 t', uzunluk: '11 m', hiz: '65 km/s', menzil: '400 km', silah: '4 × Cirit / lazer güdümlü', note: 'Kıyı savunması ve sürü harekâtı için insansız platform.' },
        { id: 'marlin', name: 'Marlin SİDA', country: 'Türkiye', category: 'Deniz', role: 'İnsansız deniz aracı', headline: 'Elektronik harp USV', tip: 'USV', deplasman: '—', uzunluk: '15 m', hiz: '40+ knot', menzil: '400+ km', silah: 'EW / keşif', note: 'ASELSAN ve Sefine iş birliği; elektronik harp ve keşif görevleri.' },
        { id: 'burke', name: 'Arleigh Burke', country: 'ABD', category: 'Deniz', role: 'Muhrip', headline: 'Aegis muhrip', tip: 'Muhrip', deplasman: '9.700 t', uzunluk: '155 m', hiz: '30 knot', menzil: '4.400 mil', silah: '96 × VLS, 127 mm top', note: 'Aegis savaş sistemi ve geniş füze yelpazesi.' },
        { id: 'fremm', name: 'FREMM', country: 'Fransa/İtalya', category: 'Deniz', role: 'Fırkateyn', headline: 'Çok amaçlı fırkateyn', tip: 'Fırkateyn', deplasman: '6.000 t', uzunluk: '142 m', hiz: '27 knot', menzil: '6.000 mil', silah: '16–32 × VLS, 76 mm', note: 'ASW ve hava savunma odaklı Avrupa fırkateyni.' },
      ],
    },
    {
      type: 'cards',
      title: 'Deniz stratejisi notları',
      columns: 3,
      items: [
        { icon: 'Waves', title: 'Mavi Vatan', body: 'Türkiye’nin deniz yetki alanları ve açık deniz güvenliği; MİLGEM ve SİDA ailesi bu doktrinin araçları olarak konumlanır.' },
        { icon: 'Radar', title: 'Sürü harekâtı', body: 'ULAQ ve Marlin gibi insansız platformlar, maliyet etkin kitle ve dağıtık tehdit mantığını temsil eder.' },
        { icon: 'Anchor', title: 'Gemi-entegrasyon', body: 'TCG Anadolu, SİHA-KIZILELMA-TB3 ekosistemiyle deniz havacılığının insansız geleceğini test ediyor.' },
      ],
    },
  ],
}

const muhimmat = {
  label: 'Silah & Mühimmat',
  icon: 'Crosshair',
  blocks: [
    {
      type: 'compare',
      title: 'Piyade silahları',
      intro: 'MPT ailesi ve dünya muadilleri; kalibre, ağırlık ve etkili menzil.',
      specs: [
        { key: 'kalibre', label: 'Kalibre' },
        { key: 'agirlik', label: 'Ağırlık (boş)' },
        { key: 'sarjor', label: 'Şarjör' },
        { key: 'menzil', label: 'Etkili menzil' },
        { key: 'atis', label: 'Atış modu' },
      ],
      options: [
        { id: 'mpt76', name: 'MPT-76', country: 'Türkiye', category: 'Piyade', role: 'Muharebe tüfeği', headline: '7,62 mm millî tüfek', kalibre: '7,62 × 51 mm', agirlik: '4,2 kg', sarjor: '20', menzil: '800 m', atis: 'Yarı / tam otomatik' },
        { id: 'mpt55', name: 'MPT-55', country: 'Türkiye', category: 'Piyade', role: 'Piyade tüfeği', headline: '5,56 mm millî tüfek', kalibre: '5,56 × 45 mm', agirlik: '3,3 kg', sarjor: '30', menzil: '600 m', atis: 'Yarı / tam otomatik' },
        { id: 'm4', name: 'M4A1', country: 'ABD', category: 'Piyade', role: 'Karabina', headline: 'Küresel standart', kalibre: '5,56 × 45 mm', agirlik: '3,4 kg', sarjor: '30', menzil: '500 m', atis: 'Yarı / tam otomatik' },
        { id: 'ak12', name: 'AK-12', country: 'Rusya', category: 'Piyade', role: 'Muharebe tüfeği', headline: 'AK platformu', kalibre: '5,45 × 39 mm', agirlik: '3,5 kg', sarjor: '30', menzil: '500 m', atis: 'Yarı / tam otomatik' },
      ],
    },
    {
      type: 'compare',
      title: 'Füzeler ve mühimmat',
      intro: 'MAM-L’den Tayfun’a; güdüm, menzil ve savaş başlığı.',
      specs: [
        { key: 'tip', label: 'Tip' },
        { key: 'menzil', label: 'Menzil' },
        { key: 'agirlik', label: 'Ağırlık' },
        { key: 'baslik', label: 'Savaş başlığı' },
        { key: 'gudum', label: 'Güdüm' },
      ],
      options: [
        { id: 'maml', name: 'MAM-L', country: 'Türkiye', category: 'Mühimmat', role: 'Mini akıllı mühimmat', headline: 'SİHA’nın keskin dişi', tip: 'Havadan karaya', menzil: '14+ km', agirlik: '22 kg', baslik: '~10 kg', gudum: 'Lazer / GPS / IIR' },
        { id: 'som', name: 'SOM', country: 'Türkiye', category: 'Mühimmat', role: 'Seyir füzesi', headline: 'Uzun menzilli seyir', tip: 'Havadan karaya', menzil: '250+ km', agirlik: '1.300 kg (SOM-A)', baslik: '230 kg', gudum: 'INS/GPS + terminal' },
        { id: 'atmaca', name: 'ATMACA', country: 'Türkiye', category: 'Mühimmat', role: 'Gemisavar füze', headline: 'Deniz hedeflerine', tip: 'Gemiden gemiye', menzil: '350+ km', agirlik: '~800 kg', baslik: '220 kg', gudum: 'INS/GPS + radar arayıcı' },
        { id: 'tayfun', name: 'Tayfun', country: 'Türkiye', category: 'Mühimmat', role: 'Balistik füze', headline: 'Kara konuşlu', tip: 'Karadan karaya', menzil: '300+ km', agirlik: '—', baslik: '—', gudum: 'INS/GPS' },
        { id: 'harpoon', name: 'Harpoon', country: 'ABD', category: 'Mühimmat', role: 'Gemisavar füze', headline: 'Klasik deniz füzesi', tip: 'Gemiden gemiye', menzil: '240+ km', agirlik: '690 kg', baslik: '220 kg', gudum: 'INS + aktif radar' },
        { id: 'stormshadow', name: 'Storm Shadow', country: 'İngiltere/Fransa', category: 'Mühimmat', role: 'Seyir füzesi', headline: 'Derin vuruş', tip: 'Havadan karaya', menzil: '250+ km', agirlik: '1.300 kg', baslik: '450 kg', gudum: 'INS/GPS + TERPROM + IIR' },
      ],
      note: 'Menzil değerleri ihracat/konfigürasyon sınırlarına göre değişebilir; hassas değerler açık kaynak değildir.',
    },
  ],
}

export default {
  lead:
    'TB2’den KAAN’a, Altay’dan MİLGEM’e, MPT-76’dan Tayfun’a… Türk savunma sanayii projeleri ve dünya muadilleri; açık kaynak teknik parametrelerle yan yana.',
  blocks: [
    {
      type: 'prose',
      title: 'Bir sanayiinin kısa hikâyesi',
      paragraphs: [
        'Türk savunma sanayii, 1974 Kıbrıs Harekâtı sonrası uygulanan silah ambargosunun tetiklediği bir zorunluluktan doğdu. 1975’te ASELSAN’ın kurulması, 1984’te TUSAŞ’ın temeli, 1985’te Savunma Sanayii Müsteşarlığı’nın (bugün SSB) kurulması bu yolculuğun dönüm noktalarıdır.',
        '2000’lerden itibaren özgün tasarım ve millî sistem entegrasyonuna geçildi: MİLGEM, Altay, ANKA, TB2, HİSAR, ATMACA, SOM ve nihayet KAAN. Bugün Türkiye, insansız hava sistemlerinden deniz platformlarına uzanan geniş bir ürün ailesine sahip; ancak motor, yarı iletken ve bazı kritik alt sistemlerde dışa bağımlılık hâlâ önemli bir gündem maddesidir.',
      ],
      bullets: [
        '1974–1985: Ambargo ve kurumsallaşma',
        '1985–2000: Lisans üretimi ve altyapı',
        '2000–2015: Özgün tasarım ve millî projeler',
        '2015–2026: İnsansız sistemler, jet İHA ve 5. nesil uçak',
      ],
    },
    {
      type: 'timeline',
      title: 'Kilometre taşları',
      items: [
        { year: '1974', title: 'Ambargo', body: 'Kıbrıs Harekâtı sonrası ABD ambargosu; millî sanayi ihtiyacı siyasi gündeme oturdu.' },
        { year: '1975', title: 'ASELSAN', body: 'Elektronik harp, haberleşme ve sensör alanında millî kuruluş.' },
        { year: '1984', title: 'TUSAŞ', body: 'Türk Havacılık ve Uzay Sanayii kuruldu; lisans altında F-16 üretimi başladı.' },
        { year: '2004', title: 'MİLGEM', body: 'Millî gemi projesi başlatıldı; Ada sınıfı korvetler doğdu.' },
        { year: '2014', title: 'TB2', body: 'Bayraktar TB2 envantere girdi; taktik SİHA dönemi açıldı.' },
        { year: '2021', title: 'Akıncı', body: 'Ağır SİHA envantere girdi; görev yükü ve menzil arttı.' },
        { year: '2023', title: 'TCG Anadolu', body: 'Dünyanın ilk SİHA gemisi olarak hizmete girdi.' },
        { year: '2024', title: 'KAAN', body: 'Millî muharip uçak ilk uçuşunu gerçekleştirdi.' },
      ],
    },
    dataNote,
    {
      type: 'tabs',
      title: 'Dört ana sınıf',
      tabs: [hava, kara, deniz, muhimmat],
    },
    {
      type: 'callout',
      tone: 'warning',
      title: 'Karşılaştırma nasıl okunur?',
      body:
        'Kağıt üzerindeki menzil veya hız, tek başına üstünlük anlamına gelmez. Sensör kalitesi, veri bağı, elektronik harp dayanıklılığı, bakım lojistiği, mühimmat çeşitliliği ve mürettebat eğitimi sonucu belirler. Bu tablolar bir başlangıç noktasıdır, kesin hüküm değildir.',
    },
    {
      type: 'gallery',
      title: 'Platform galerisi',
      intro: 'Açık kaynak fotoğraflarla Türk ve küresel savunma platformları.',
      items: [
        { slug: 'tb2', caption: 'Bayraktar TB2', note: 'Taktik SİHA; ihracatın sembolü.', wide: true },
        { slug: 'kaan', caption: 'KAAN', note: 'Millî 5. nesil savaş uçağı.' },
        { slug: 'altay', caption: 'Altay', note: 'Ana muharebe tankı.' },
        { slug: 'anadolu', caption: 'TCG Anadolu', note: 'SİHA gemisi.' },
        { slug: 'milgem', caption: 'MİLGEM', note: 'Millî korvet programı.' },
        { slug: 'akinci', caption: 'Akıncı', note: 'Ağır MALE SİHA.' },
        { slug: 'anka', caption: 'ANKA', note: 'Modüler görev yükü.' },
        { slug: 'f35', caption: 'F-35', note: '5. nesil çok amaçlı uçak.' },
        { slug: 's400', caption: 'S-400', note: 'Uzun menzilli hava savunma.' },
      ],
    },
  ],
}
