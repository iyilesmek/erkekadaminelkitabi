const risk = {
  type: 'callout',
  tone: 'warning',
  title: 'Yatırım uyarısı',
  body:
    'Bu içerik eğitim amaçlıdır, yatırım tavsiyesi değildir. Getiri geçmişi geleceği garanti etmez; her yatırım aracı risk taşır. Karar vermeden önce kendi risk profilinizi, vadenizi ve likidite ihtiyacınızı değerlendirin; gerektiğinde yetkili bir finansal danışmana başvurun.',
}

const yatirim = {
  label: 'Yatırım & Varlık',
  icon: 'LineChart',
  blocks: [
    {
      type: 'cards',
      title: 'Yatırım araçları',
      intro: 'Her araç farklı bir risk-getiri-likidite üçgeni sunar. Amaç “en iyi” aracı bulmak değil, hedefe uygun portföy kurmaktır.',
      columns: 2,
      items: [
        {
          icon: 'TrendingUp',
          title: 'Borsa (hisse senedi)',
          subtitle: 'Uzun vade · yüksek oynaklık',
          body: 'Şirket ortaklığı. Getiri; kâr büyümesi ve temettüden gelir. Kısa vadede sert dalgalanır; uzun vadede enflasyon üstü getiri potansiyeli taşır. Tek hisse yerine sektör ve coğrafya çeşitlendirmesi riski azaltır. Temettü, şirketin kârının bir kısmını ortaklara dağıtmasıdır.',
          bullets: ['Uzun vade (5+ yıl)', 'Çeşitlendirme şart', 'Oynaklığa hazır ol'],
          meta: 'Risk: Yüksek · Likidite: Yüksek',
        },
        {
          icon: 'Landmark',
          title: 'Altın',
          subtitle: 'Güvenli liman · reel koruma',
          body: 'Altın, belirsizlik dönemlerinde değer saklama aracı olarak görülür. Fiziki altın, banka altın hesabı ve borsa yatırım fonu farklı maliyet ve likidite sunar. Fiziki altında saklama ve ayar (24 ayar / gram) önemlidir; işçilikli takı yatırım için uygun değildir.',
          bullets: ['Enflasyona karşı kısmi koruma', 'Fiziki vs. hesap', 'İşçilik maliyeti'],
          meta: 'Risk: Orta · Likidite: Orta–Yüksek',
        },
        {
          icon: 'Globe2',
          title: 'Döviz',
          subtitle: 'Kur riski · çeşitlendirme',
          body: 'Döviz, yerel para biriminin değer kaybına karşı bir denge unsuru olabilir; ancak kur tahmini zordur. Gelir ve gider para birimlerinizle uyumlu bir denge kurmak, spekülasyondan daha sağlıklıdır. Mevduat faizi ve swap gibi araçlar ek getiri sağlayabilir.',
          bullets: ['Kur tahmini zor', 'Gelir-gider uyumu', 'Spekülasyon değil denge'],
          meta: 'Risk: Orta–Yüksek · Likidite: Yüksek',
        },
        {
          icon: 'Layers',
          title: 'Yatırım fonları',
          subtitle: 'Profesyonel yönetim',
          body: 'Fonlar, birikimlerin profesyonel yöneticiler tarafından çeşitlendirilmiş portföylerde değerlendirilmesini sağlar. Hisse, borçlanma, altın, endeks ve serbest fonlar farklı risk düzeylerindedir. Fon seçerken yönetim ücreti, toplam gider oranı ve geçmiş performansın sürdürülebilirliği incelenir.',
          bullets: ['Çeşitlendirme', 'Yönetim ücreti', 'Endeks fonları düşük maliyet'],
          meta: 'Risk: Değişken · Likidite: Yüksek',
        },
        {
          icon: 'Building2',
          title: 'Gayrimenkul',
          subtitle: 'Kaldıraç · nakit akışı',
          body: 'Gayrimenkul; kira geliri, değer artışı ve kaldıraç (kredi) avantajı sunar. Ancak likiditesi düşüktür, işlem maliyetleri yüksektir ve lokasyon riski taşır. Kira getirisi (brüt/net), boş kalma oranı ve bakım giderleri hesaba katılmalıdır.',
          bullets: ['Düşük likidite', 'Kira getirisi', 'Lokasyon ve bakım'],
          meta: 'Risk: Orta · Likidite: Düşük',
        },
        {
          icon: 'PiggyBank',
          title: 'Mevduat & borçlanma',
          subtitle: 'Düşük risk · sabit getiri',
          body: 'Mevduat ve devlet iç borçlanma senetleri (DİBS) görece düşük risklidir; getirisi önceden bilinir. Ancak reel getiri, enflasyonun altında kalabilir. Acil durum fonu ve kısa vadeli hedefler için uygundur; uzun vadeli büyüme için tek başına yeterli değildir.',
          bullets: ['Acil durum fonu', 'Reel getiri riski', 'Kısa vade'],
          meta: 'Risk: Düşük · Likidite: Yüksek',
        },
      ],
    },
    {
      type: 'table',
      title: 'Enflasyona karşı korunma',
      intro: 'Enflasyon, nominal getiriyi değil satın alma gücünü eritir. Aşağıdaki araçlar farklı mekanizmalarla koruma sağlar; hiçbiri tek başına garanti değildir.',
      columns: [
        { key: 'arac', label: 'Araç' },
        { key: 'mantik', label: 'Koruma mantığı' },
        { key: 'risk', label: 'Ana risk' },
      ],
      rows: [
        { arac: 'Hisse senedi', mantik: 'Şirketler fiyatları enflasyona yansıtabilir', risk: 'Oynaklık, seçim hatası' },
        { arac: 'Altın', mantik: 'Değer saklama, belirsizlikte talep', risk: 'Getirisizlik, kur farkı' },
        { arac: 'Gayrimenkul', mantik: 'Kira ve değer artışı', risk: 'Likidite, bakım, lokasyon' },
        { arac: 'Döviz', mantik: 'Yerel para kaybına karşı denge', risk: 'Kur oynaklığı' },
        { arac: 'Enflasyona endeksli tahvil', mantik: 'Anapara ve kupon enflasyona endeksli', risk: 'Reel faiz, vade' },
        { arac: 'Emtia / enerji', mantik: 'Arz-talep ve enflasyonla ilişki', risk: 'Yüksek oynaklık' },
      ],
      note: 'Portföyün tamamını tek bir koruma aracına yüklemek, korumayı yeni bir risk hâline getirir. Vade ve risk toleransına göre dağıtım yapılmalıdır.',
    },
    {
      type: 'cards',
      title: 'Portföy kurma ilkeleri',
      columns: 3,
      items: [
        { icon: 'Scale', title: 'Risk profili', body: 'Yaş, gelir, borç, vade ve psikolojik dayanıklılık belirler. Anket değil, gerçek nakit akışı ve uyku testi önemlidir: %30 düşüşte panik satışı yapar mısın?' },
        { icon: 'Layers', title: 'Çeşitlendirme', body: 'Farklı varlık sınıfları, sektörler ve coğrafyalar arasında dağıtım. Korelasyonu yüksek varlıklar gerçek çeşitlendirme sağlamaz.' },
        { icon: 'Timer', title: 'Maliyet disiplini', body: 'Düşük komisyon, düşük fon gideri ve gereksiz işlem yapmama, uzun vadede getirinin en güvenilir bileşenidir.' },
      ],
    },
    {
      type: 'calculator',
      title: 'Bileşik getiri hesaplayıcı',
      intro: 'Aylık ek yatırım ve yıllık getiri varsayımıyla vade sonu tahminini hesapla. Sonuç nominaldir; enflasyon ve vergi hariçtir.',
      kind: 'compound',
    },
    risk,
  ],
}

const pazarlik = {
  label: 'Pazarlık & Müzakere',
  icon: 'Scale',
  blocks: [
    {
      type: 'prose',
      title: 'Müzakere bir yetenek değil, hazırlıktır',
      paragraphs: [
        'İyi pazarlık, masada başlamaz. Önce kendi BATNA’nı (anlaşma olmazsa en iyi alternatifini) belirle. Bu, senin psikolojik tabanını oluşturur. Sonra karşı tarafın çıkarını ve baskısını anla: çoğu pazarlıkta para tek boyut değildir; zaman, esneklik, unvan, eğitim ve gelecek vaadi de masadadır.',
        'Müzakerede ilk teklifin çapası önemlidir; ancak gerçek dışı bir çapa güveni yok eder. Aralık aç, gerekçeyi ver, sessizliği kullan. “Hayır” demekten korkmamak, pazarlığın en güçlü aracıdır.',
      ],
    },
    {
      type: 'cards',
      title: 'Maaş pazarlığı',
      columns: 2,
      items: [
        { icon: 'Briefcase', title: 'Önce araştır', body: 'Aynı pozisyon, sektör ve şehir için piyasa aralığını öğren. Kendi performansını ölçülebilir sonuçlarla belgele. Beklentini tek bir sayı değil, aralık olarak belirle.' },
        { icon: 'Target', title: 'Çıpa ve gerekçe', body: 'Aralığın üst ucundan başla, gerekçeni somut verilerle açıkla. “Şu işi şu sonuçla bitirdim” cümlesi, “ihtiyacım var” cümlesinden daha güçlüdür.' },
        { icon: 'Timer', title: 'Zamanı kullan', body: 'Teklifi hemen kabul etme; düşünmek için süre iste. Sessizlik bir baskı aracıdır, doldurmak zorunda değilsin. İkinci görüşme talebi, ciddiyetini gösterir.' },
        { icon: 'Layers', title: 'Paket bak', body: 'Maaş dışı kalemleri de masaya koy: prim, yan hak, uzaktan çalışma, eğitim bütçesi, izin. Bazen maaşta esnemeyen şirket, yan haklarda esner.' },
      ],
    },
    {
      type: 'cards',
      title: 'Araç ve ev pazarlığı',
      columns: 2,
      items: [
        { icon: 'CarFront', title: 'Araç alımı', body: 'Piyasa fiyatını, hasar kaydını, servis geçmişini ve benzer ilanları önceden incele. Satıcının motivasyonunu öğren (acil satış, takas, borç). Ekspertiz raporunu pazarlık aracı olarak kullan; kusurları fiyata yansıt.' },
        { icon: 'Building2', title: 'Ev alımı', body: 'Bölge fiyatlarını, emsal satışları, tapu ve imar durumunu kontrol et. Ekspertiz değeri ile istenen fiyat arasındaki farkı masaya koy. Satıcının süresi ve alternatif alıcı baskısı, pazarlık gücünü belirler.' },
        { icon: 'AlertTriangle', title: 'Duygusal tuzaklar', body: '“Bu fiyata bir daha bulamam” korkusu, en pahalı kararları verdirir. Aracı veya evi beğenmek ayrı, fiyatı hak etmek ayrıdır. Pazarlıktan çekilebileceğini bilmek, en güçlü pozisyondur.' },
        { icon: 'ListChecks', title: 'Yazılı teklif', body: 'Sözlü anlaşma değil, yazılı teklif ver ve al. Teslim tarihi, ödeme planı, cezai şart ve kapsam net olsun. “Sonra konuşuruz” maddeleri, sonradan pahalı sürprizlere dönüşür.' },
      ],
    },
    {
      type: 'table',
      title: 'Dokuz pazarlık taktiği',
      columns: [
        { key: 'taktik', label: 'Taktik' },
        { key: 'nasil', label: 'Nasıl uygulanır' },
        { key: 'risk', label: 'Risk' },
      ],
      rows: [
        { taktik: 'Çapa', nasil: 'Aralığın üst ucundan gerekçeli aç', risk: 'Gerçek dışıysa güven kaybı' },
        { taktik: 'Sessizlik', nasil: 'Teklif sonrası sus, karşı tarafı doldurmaya bırak', risk: 'Aşırı kullanımda gerginlik' },
        { taktik: 'BATNA', nasil: 'Alternatifini bil ve gerektiğinde masadan kalk', risk: 'Blöf yaparsan itibar kaybı' },
        { taktik: 'Paketleme', nasil: 'Birden fazla kalemi birlikte müzakere et', risk: 'Karmaşıklık, odak kaybı' },
        { taktik: 'Küçük evetler', nasil: 'Önce küçük anlaşmalarla güven kur', risk: 'Zaman kaybı' },
        { taktik: 'Neden sorusu', nasil: 'Fiyatın gerekçesini sor, ihtiyacı anla', risk: 'Sorgulama gibi algılanabilir' },
        { taktik: 'Son teklif', nasil: 'Net ve gerekçeli bir nihai teklif ver', risk: 'Yanlış zamanda kullanılırsa kilitlenme' },
        { taktik: 'Karşılıklı taviz', nasil: 'Her tavize karşılık bir taviz iste', risk: 'Taviz enflasyonu' },
        { taktik: 'Yazılı özet', nasil: 'Anlaşmayı hemen yazıya dök', risk: 'Yok' },
      ],
    },
  ],
}

const kariyer = {
  label: 'Girişim & Bütçe',
  icon: 'Briefcase',
  blocks: [
    {
      type: 'calculator',
      title: 'Bütçe planlayıcı',
      intro: 'Gelir ve gider kalemlerini gir; kalan tutarı ve gider oranını gör. 50/30/20 referansı bir başlangıçtır, kişisel duruma göre uyarlanır.',
      kind: 'budget',
    },
    {
      type: 'cards',
      title: 'Bütçenin dört kuralı',
      columns: 2,
      items: [
        { icon: 'Wallet', title: 'Önce kendine öde', body: 'Gelir gelir gelmez birikim ve yatırım payını ayır; kalanla yaşa. “Ay sonunda kalanı biriktiririm” yaklaşımı neredeyse hiç işlemez.' },
        { icon: 'Percent', title: 'Borç maliyetini bil', body: 'Kredi kartı ve ihtiyaç kredisi faizini yıllık maliyete çevir. Yüksek faizli borç, aynı tutardaki yatırımdan daha önceliklidir.' },
        { icon: 'PiggyBank', title: 'Acil durum fonu', body: '3–6 aylık zorunlu gideri karşılayacak likit fon, yatırımdan önce kurulmalıdır. Bu fon, kriz anında borçlanmayı ve panik satışını önler.' },
        { icon: 'Calendar', title: 'Otomatikleştir', body: 'Ödemeleri ve birikimi otomatik talimata bağla. İrade yerine sistem kur. Aylık bütçe kontrolünü 30 dakikaya indir.' },
      ],
    },
    {
      type: 'cards',
      title: 'Girişimcilik',
      columns: 2,
      items: [
        { icon: 'Target', title: 'Problem seçimi', body: 'İyi girişim, büyük bir fikirden değil, gerçek ve ödenebilir bir problemden doğar. Problemi yaşayan insanlarla konuş; çözümü onların diliyle tanımla.' },
        { icon: 'Users', title: 'Müşteri doğrulama', body: 'Ürünü yapmadan önce talep doğrula. Ön satış, bekleme listesi veya küçük pilot, en dürüst geri bildirimdir. “Herkes sever” cümlesi bir varsayımdır, veri değildir.' },
        { icon: 'Scale', title: 'Birim ekonomi', body: 'Bir müşteriden elde edilen gelir, o müşteriyi kazanma ve hizmet verme maliyetinden büyük olmalı. Büyüme, negatif birim ekonomiyle finansman yakarak hızlanır ama sürdürülemez.' },
        { icon: 'Timer', title: 'Nakit akışı', body: 'Kâr muhasebe, nakit hayattır. Tahsilat süresi, stok ve sabit giderler nakit akışını belirler. Aylık nakit projeksiyonu olmayan işletme, kârlı olsa bile batabilir.' },
      ],
    },
    {
      type: 'checklist',
      title: 'Aylık finansal kontrol',
      intro: 'Her ayın sonunda 15 dakikada yapılacak kontrol. İşaretlemeler tarayıcında saklanır.',
      storageKey: 'finans-aylik',
      groups: [
        { label: 'Nakit akışı', items: ['Gelir ve giderleri kategorilere ayırdım', 'Kredi kartı ekstresini kontrol ettim', 'Abonelikleri gözden geçirdim', 'Kalan tutarı birikime aktardım'] },
        { label: 'Varlık & borç', items: ['Portföy dağılımını kontrol ettim', 'Yüksek faizli borcu azalttım', 'Acil durum fonunu güncelledim', 'Beklenen büyük harcamayı planladım'] },
        { label: 'Hedefler', items: ['Kısa vadeli hedefi gözden geçirdim', 'Uzun vadeli hedefe katkı yaptım', 'Sigorta poliçelerini kontrol ettim'] },
      ],
      note: 'Finansal kontrol bir kısıtlama değil, özgürlük aracıdır. Amaç her kuruşu harcamamak değil, parayı nereye yönlendirdiğini bilmektir.',
    },
  ],
}

export default {
  lead:
    'Yatırım araçlarını, enflasyondan korunmayı, maaş/araç/ev pazarlığını, girişimciliği ve bütçe yönetimini; interaktif bileşik getiri ve bütçe hesaplayıcılarıyla birlikte işle.',
  blocks: [
    {
      type: 'stats',
      items: [
        { value: '6', label: 'yatırım aracı' },
        { value: '9', label: 'pazarlık taktiği' },
        { value: '2', label: 'hesaplayıcı' },
        { value: '3–6', label: 'ay acil fon' },
      ],
    },
    {
      type: 'callout',
      tone: 'info',
      title: 'Önce temel, sonra getiri',
      body:
        'Yatırıma başlamadan önce üç şey netleşmeli: acil durum fonu, yüksek faizli borç ve düzenli nakit akışı. Bu üçlü kurulmadan yapılan yatırım, getiri değil kumar olur.',
    },
    {
      type: 'tabs',
      title: 'Üç ana bölüm',
      tabs: [yatirim, pazarlik, kariyer],
    },
    {
      type: 'gallery',
      title: 'Piyasa ve masa',
      intro: 'Yatırım araçları ve müzakere ortamı.',
      items: [
        { slug: 'borsa', caption: 'Borsa', note: 'Fiyat, hacim ve beklenti.', wide: true },
        { slug: 'altin', caption: 'Altın', note: 'Değer saklama aracı.' },
        { slug: 'pazarlik', caption: 'Pazarlık', note: 'Hazırlık, çıpa ve BATNA.' },
      ],
    },
    {
      type: 'callout',
      tone: 'warning',
      title: 'Sorumlu karar',
      body: 'Bu modüldeki hesaplayıcılar varsayımsal projeksiyonlardır. Vergi, enflasyon, komisyon ve piyasa koşulları sonucu değiştirir. Yatırım kararlarını tek bir kaynağa dayandırma.',
    },
  ],
}