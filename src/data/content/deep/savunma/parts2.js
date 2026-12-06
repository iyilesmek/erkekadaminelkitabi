export const savunmaParts2 = [
  {
    id: 'siha-ekosistemi',
    title: 'SİHA Ekosistemi: Sensörden Mühimmata',
    kicker: 'Baykar · TUSAŞ · Mühimmat',
    intro:
      'Bir SİHA’nın gücü, taşıdığı mühimmattan çok, sensör-veri-mühimmat zincirinin bütünlüğünden gelir.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'SİHA’lar, üç katmanlı bir zincirle çalışır: keşif-gözetleme (EO/IR, SAR, SIGINT), komuta-kontrol (yer istasyonu, veri bağı) ve vuruş (mühimmat). Bu zincirin en zayıf halkası, sistemin gerçek sınırını belirler.',
          'Baykar tarafında TB2 taktik sınıfı, Akıncı ağır sınıfı, TB3 gemiden kalkan sınıfı ve Kızılelma jet sınıfını temsil eder. TUSAŞ tarafında ANKA, modüler görev yükü ve uzun dayanıklılıkla öne çıkar. Her platform, farklı bir görev profilini karşılar.',
          'Mühimmat tarafında MAM-L (mini akıllı mühimmat), MAM-C, KEMANKEŞ ve TOLUN gibi seçenekler; lazer, GPS/INS ve görüntü güdümlü varyantlarla gelir. Aynı platformun gücü, mühimmat çeşitliliğiyle ölçülür.',
          'Veri bağı, SİHA’nın görünmez omurgasıdır. Menzil, bant genişliği ve karıştırmaya dayanıklılık; platformun ne kadar uzakta ve ne kadar güvenli çalışacağını belirler. Elektronik harp ortamında veri bağı kopan SİHA, kör ve sağır kalır.',
          'İhracat, ekosistemin sürdürülebilirliğini belirler. Bir SİHA satışı; eğitim, bakım, yedek parça ve mühimmat tedarikiyle on yıllara yayılan bir ilişki kurar. Bu yüzden SİHA ihracatı, diplomasinin bir aracıdır.',
        ],
      },
      {
        type: 'table',
        title: 'SİHA sınıfları',
        columns: [
          { key: 'sinif', label: 'Sınıf' },
          { key: 'ornek', label: 'Örnek' },
          { key: 'gorev', label: 'Tipik görev' },
        ],
        rows: [
          { sinif: 'Taktik', ornek: 'TB2', gorev: 'Keşif, hafif vuruş' },
          { sinif: 'Ağır MALE', ornek: 'Akıncı, ANKA', gorev: 'Uzun süreli gözetleme, ağır mühimmat' },
          { sinif: 'Gemiden kalkan', ornek: 'TB3', gorev: 'Deniz havacılığı' },
          { sinif: 'Jet İHA', ornek: 'Kızılelma', gorev: 'Hava-hava, yüksek hız' },
        ],
      },
      {
        type: 'callout',
        tone: 'info',
        title: 'Mühimmat kadar sensör',
        body:
          'Bir SİHA’yı değerlendirirken yalnızca taşıdığı yükü değil, sensör kalitesini, veri bağını ve elektronik harp dayanıklılığını da hesaba kat. Görmeden vuran sistem yoktur; gören ama vuramayan sistem ise yalnızca izler.',
      },
    ],
  },

  {
    id: 'hava-savunma-mimarisi',
    title: 'Hava Savunma Mimarisi: Katman ve Ağ',
    kicker: 'SİPER · HİSAR · KORKUT',
    intro:
      'Hava savunma, tek sistemle değil, katmanlar ve ağlarla kurulur. Boşluk, katmanlar arasındaki koordinasyonda oluşur.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'KORKUT, çok kısa menzilli nokta savunmasıdır. 35 mm ikiz namlu, parçacıklı mühimmat ve atış kontrol radarıyla İHA, helikopter ve seyir füzesine karşı kullanılır. Yakın savunma, son savunma hattıdır.',
          'HİSAR ailesi, alçak ve orta irtifa katmanını doldurur. HİSAR-A kısa menzil, HİSAR-O orta menzil; her ikisi de kızılötesi ve radar güdümlü füze seçenekleriyle gelir. HİSAR-U ile uzun menzile doğru genişleme hedeflenir.',
          'SİPER, uzun menzilli bölge savunmasının omurgası olarak konumlanır. Katmanlı yapının en üst halkasıdır; uçak ve seyir füzelerine karşı geniş alan koruması sağlar. Blok geliştirmeleriyle menzil ve irtifa artırılır.',
          'Radar ve komuta-kontrol, katmanları birbirine bağlar. Erken uyarı radarı hedefi ne kadar erken görürse, katmanlar o kadar erken devreye girer. Ortak harekât resmi olmadan katmanlar birbirini göremez.',
          'Dünya örneklerinde Patriot (ABD), S-400 (Rusya), THAAD (ABD) ve Aster (Avrupa) farklı doktrinleri temsil eder. Karşılaştırma, yalnızca menzil üzerinden değil; sensör, füze çeşitliliği ve ağ entegrasyonu üzerinden yapılmalıdır.',
        ],
      },
      {
        type: 'table',
        title: 'Katman ve görev',
        columns: [
          { key: 'sistem', label: 'Sistem' },
          { key: 'katman', label: 'Katman' },
          { key: 'hedef', label: 'Hedef' },
        ],
        rows: [
          { sistem: 'KORKUT', katman: 'Çok kısa', hedef: 'İHA, helikopter, seyir füzesi' },
          { sistem: 'HİSAR-A', katman: 'Kısa', hedef: 'Uçak, İHA' },
          { sistem: 'HİSAR-O', katman: 'Orta', hedef: 'Uçak, seyir füzesi' },
          { sistem: 'SİPER', katman: 'Uzun', hedef: 'Uçak, balistik füze' },
        ],
      },
    ],
  },

  {
    id: 'deniz-stratejisi',
    title: 'Deniz Stratejisi: Mavi Vatan ve SİDA',
    kicker: 'MİLGEM · Anadolu · Sürü',
    intro:
      'Deniz savunması, platform sayısından çok, deniz yetki alanlarını koruma kapasitesiyle ölçülür. İnsansız sistemler bu denklemi değiştiriyor.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'MİLGEM, millî gemi projesinin temelidir. Ada sınıfı korvetler; ASELSAN savaş yönetim sistemi, sensörler ve yerli silah sistemleriyle donatılır. Amaç, dışa bağımlılığı azaltarak sürdürülebilir bir deniz gücü kurmaktır.',
          'İ sınıfı fırkateynler, MİLGEM deneyiminin geliştirilmiş hâlidir. Daha büyük deplasman, daha fazla silah ve daha uzun menzil; açık deniz görevlerine uygunluk sağlar. ATMACA gemisavar füzesi, bu platformların ana silahıdır.',
          'TCG Anadolu, dünyanın ilk SİHA gemisi olarak konumlanır. TB3 ve Kızılelma ile insansız deniz havacılığının test platformudur. Bu, klasik uçak gemisi mantığından farklı bir doktrin denemesidir.',
          'SİDA’lar (ULAQ, Marlin) sürü harekâtının temsilcisidir. Maliyet etkin kitle, dağıtık tehdit ve kayıp toleransı; insansız platformların avantajıdır. Bir SİDA kaybolsa bile görev sürer.',
          'Deniz stratejisi, yalnızca savaş gemisiyle değil; denizaltı, mayın, kıyı savunma ve istihbaratla bütünleşir. Katmanlı deniz savunması, tek platformun üstünlüğüne değil, sistemler arası işbirliğine dayanır.',
        ],
      },
      {
        type: 'cards',
        title: 'Deniz katmanları',
        columns: 2,
        items: [
          { icon: 'Ship', title: 'Su üstü', body: 'Korvet, fırkateyn, muhrip. MİLGEM ve İ sınıfı bu katmanın omurgası.' },
          { icon: 'Waves', title: 'Su altı', body: 'Denizaltı ve mayın. Sessizlik ve sürpriz, bu katmanın silahı.' },
          { icon: 'Plane', title: 'Hava', body: 'TCG Anadolu ve SİHA. Deniz havacılığının insansız geleceği.' },
          { icon: 'Radar', title: 'Sürü', body: 'ULAQ, Marlin. Maliyet etkin kitle ve dağıtık tehdit.' },
        ],
      },
    ],
  },

  {
    id: 'muhimmat-teknolojisi',
    title: 'Mühimmat Teknolojisi: Güdüm ve Menzil',
    kicker: 'SOM · ATMACA · MAM',
    intro:
      'Mühimmat, platformun uzanan elidir. Güdüm türü, menzil ve savaş başlığı; vuruşun niteliğini belirler.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'MAM-L, SİHA’ların keskin dişidir. Yaklaşık 22 kg ağırlığında, lazer/GPS/IIR güdümlü mini mühimmattır. Hafif olması, aynı platformda birden fazla mühimmat taşınmasını sağlar.',
          'SOM, havadan karaya seyir füzesidir. Uzun menzil, düşük görünürlük ve terminal güdüm ile derin vuruş yapar. INS/GPS, TERPROM ve kızılötesi arayıcı kombinasyonu, hassas vuruşu mümkün kılar.',
          'ATMACA, gemisavar füzedir. INS/GPS ve aktif radar arayıcı ile deniz hedeflerine yönelir. Deniz savunmasında, platformun menzilini denizin ötesine taşır.',
          'Tayfun, kara konuşlu balistik füzedir. Uzun menzil ve yüksek hız; stratejik derinliği hedefler. Menzil ve hassasiyet değerleri, konfigürasyona göre değişir.',
          'Güdüm teknolojisi, mühimmatın beynidir. Lazer güdüm hassas ama hava koşullarına duyarlıdır; GPS güdüm her havada çalışır ama karıştırılabilir; IIR güdüm pasif ve hassastır ama menzili sınırlıdır. Doğru güdüm, hedefe ve ortama göre seçilir.',
        ],
      },
      {
        type: 'table',
        title: 'Mühimmat ve güdüm',
        columns: [
          { key: 'muhimmat', label: 'Mühimmat' },
          { key: 'gudum', label: 'Güdüm' },
          { key: 'hedef', label: 'Hedef' },
        ],
        rows: [
          { muhimmat: 'MAM-L', gudum: 'Lazer/GPS/IIR', hedef: 'Kara hedefi' },
          { muhimmat: 'SOM', gudum: 'INS/GPS + terminal', hedef: 'Derin kara hedefi' },
          { muhimmat: 'ATMACA', gudum: 'INS/GPS + radar', hedef: 'Deniz hedefi' },
          { muhimmat: 'Tayfun', gudum: 'INS/GPS', hedef: 'Stratejik kara hedefi' },
        ],
      },
      {
        type: 'callout',
        tone: 'info',
        title: 'Karşılaştırma uyarısı',
        body:
          'Menzil ve ağırlık değerleri açık kaynak yaklaşık değerlerdir; versiyon ve konfigürasyona göre değişir. Karşılaştırma yaparken yalnızca menzile değil, güdüm çeşitliliği, savaş başlığı ve platform uyumuna bak.',
      },
    ],
  },

  {
    id: 'sanayi-ekonomisi',
    title: 'Savunma Ekonomisi ve Teknoloji Bağımsızlığı',
    kicker: 'Ar-Ge · İhracat · Bağımlılık',
    intro:
      'Savunma sanayii, bir ülkenin teknoloji tabanının en zorlu sınavıdır. Bağımsızlık, yalnızca üretimle değil, alt sistemle ölçülür.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Savunma Ar-Ge’si, uzun vadeli ve yüksek riskli bir yatırımdır. Bir motor, bir radar veya bir yazılım, yıllar süren geliştirme ve test gerektirir. Bu yüzden savunma sanayii, sabır ve süreklilik ister.',
          'İhracat, programın sürdürülebilirliğini belirler. Yerli ihtiyaç sınırlıdır; ihracat olmadan üretim hattı ayakta kalmaz. İhracat aynı zamanda siyasi bir araçtır: eğitim, bakım ve mühimmat tedarikiyle on yıllara yayılan bir ilişki kurar.',
          'Teknoloji bağımsızlığı, alt sistemlerde ölçülür. Motor, yarı iletken, sensör ve özel alaşımlar; kritik bağımlılık noktalarıdır. Bir platform “millî” sayılsa bile, kritik alt sistem dışa bağımlıysa, tedarik kesintisi operasyonu durdurabilir.',
          'İnsan kaynağı, en kritik yatırımdır. Mühendis, teknisyen ve analist yetiştirmeden hiçbir platform kalıcı üstünlük sağlamaz. Savunma teknolojileri enstitüleri ve sanayi-üniversite iş birlikleri bu açığı kapatmaya yöneliktir.',
          'Savunma harcamaları, ekonomik büyüklükle orantılı olmalıdır. Aşırı harcama ekonomiyi zorlar; yetersiz harcama güvenliği riske atar. Denge, tehdit algısı ve teknoloji hedefleriyle kurulur.',
        ],
      },
      {
        type: 'cards',
        title: 'Dört sütun',
        columns: 2,
        items: [
          { icon: 'Rocket', title: 'Ar-Ge', body: 'Uzun vadeli, yüksek riskli. Motor, radar ve yazılım yıllar ister.' },
          { icon: 'Globe2', title: 'İhracat', body: 'Üretim hattını ayakta tutar; siyasi bir araçtır.' },
          { icon: 'ShieldAlert', title: 'Bağımlılık', body: 'Motor, yarı iletken, sensör. Kritik alt sistem, gerçek sınırdır.' },
          { icon: 'GraduationCap', title: 'İnsan', body: 'Mühendis ve teknisyen. Kalıcı üstünlüğün kaynağı.' },
        ],
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'Veri güvenilirliği',
        body:
          'Bu modüldeki tüm teknik değerler açık kaynaklardan derlenmiştir; gizli veya sınıflandırılmış bilgi içermez. Platform performansı; konfigürasyon, mühimmat ve görev profiline göre değişir. Kesin hüküm için resmî ve güncel kaynaklara başvur.',
      },
    ],
  },
]
