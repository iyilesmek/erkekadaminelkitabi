export const savunmaParts3 = [
  {
    id: 'hava-gucu',
    title: 'Hava Gücü: Doktrin ve Sınırlar',
    kicker: 'Üstünlük · Bastırma · Kalıcılık',
    intro:
      'Hava gücü, savaşın en hızlı ama en kırılgan boyutudur. Üstünlük kazanmak ayrı, onu korumak ayrı bir iştir.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Hava üstünlüğü, bir hava sahasında düşmanın etkili hava harekâtı yürütmesini engelleme durumudur. Bu, tek bir muharebeyle kazanılmaz; radar, hava savunma, elektronik harp, yakıt ikmali ve komuta kontrol ağı birlikte çalıştığında sürdürülebilir. Bir uçak filosunun varlığı, hava üstünlüğü anlamına gelmez.',
          'Hava gücünün dört temel görevi vardır: hava üstünlüğü, hava savunması bastırma (SEAD), stratejik vuruş ve yakın hava desteği. Her görev farklı platform, mühimmat ve sensör gerektirir. Aynı uçağa dört görevi yüklemek, her birinde ortalama performans üretir.',
          'SEAD (Suppression of Enemy Air Defenses), hava savunma sistemlerini baskılama görevidir. Radarları tespit etmek, yanıltmak veya yok etmek için anti-radyasyon füzeleri, elektronik harp uçakları ve insansız sistemler kullanılır. SEAD olmadan hava harekâtı, kabul edilemez kayıplarla karşılaşır.',
          'Hava gücünün en büyük sınırı, kalıcılıktır. Bir uçak saatlerce havada kalamaz; yakıt ikmali olmadan menzil sınırlıdır; pilot yorgunluğu ve bakım ihtiyacı sortie sayısını belirler. Bu yüzden hava gücü, kara ve deniz unsurlarıyla desteklenmeden tek başına sonuç üretemez.',
          'Türkiye özelinde hava gücü, coğrafi derinlik ve çok yönlü tehdit ile şekillenir. F-16 filosunun modernizasyonu, KAAN programı, HİK (hava ikmal uçağı) kapasitesi ve hava savunma katmanları birlikte okunmalıdır. Tek bir platformun üstünlüğü değil, ağın bütünlüğü belirleyicidir.',
        ],
      },
      {
        type: 'table',
        title: 'Hava gücü görevleri',
        columns: [
          { key: 'gorev', label: 'Görev' },
          { key: 'amac', label: 'Amaç' },
          { key: 'gereksinim', label: 'Temel gereksinim' },
        ],
        rows: [
          { gorev: 'Hava üstünlüğü', amac: 'Düşman hava gücünü etkisiz kılmak', gereksinim: 'Avcı uçağı + AESA radar + füze' },
          { gorev: 'SEAD', amac: 'Hava savunmayı baskılamak', gereksinim: 'Anti-radyasyon füzesi, EH' },
          { gorev: 'Stratejik vuruş', amac: 'Derin hedefleri vurmak', gereksinim: 'Seyir füzesi, yakıt ikmali' },
          { gorev: 'Yakın hava desteği', amac: 'Kara unsurlarını desteklemek', gereksinim: 'Hassas mühimmat, veri bağı' },
        ],
        note: 'Hava üstünlüğü bir durum değil, sürdürülmesi gereken bir süreçtir.',
      },
      {
        type: 'cards',
        title: 'Dört kısıt',
        columns: 2,
        items: [
          { icon: 'Fuel', title: 'Yakıt', body: 'Menzil ve havada kalma süresi. Yakıt ikmali olmadan derinlik sınırlı.' },
          { icon: 'Wrench', title: 'Bakım', body: 'Sortie oranı, bakım kapasitesiyle sınırlı. Arıza, filoyu yerde tutar.' },
          { icon: 'Users', title: 'Pilot', body: 'Eğitimli pilot sayısı, uçak sayısından kritik olabilir.' },
          { icon: 'Radar', title: 'Ağ', body: 'Sensör ve komuta kontrol olmadan üstünlük kırılgan.' },
        ],
      },
    ],
  },

  {
    id: 'elektronik-harp',
    title: 'Elektronik Harp ve Spektrum',
    kicker: 'Tespit · Karıştırma · Koruma',
    intro:
      'Modern savaşta ilk atılan kurşun görünmez: elektromanyetik spektrum. Spektrumu kaybeden, silahını da kaybeder.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Elektronik harp üç bileşenden oluşur: elektronik destek (ED), elektronik taarruz (ET) ve elektronik korunma (EK). ED, düşman yayınlarını dinleyip tanımlar; ET, bu yayınları karıştırır veya yanıltır; EK, kendi sistemlerini aynı tehditlerden korur. Üçü birlikte çalışmadan EH etkili olmaz.',
          'Karıştırma (jamming), düşman radar veya haberleşmesini gürültüyle bozmaktır. Baraj karıştırma geniş bantta yayın yapar; nokta karıştırma belirli frekansa odaklanır. Karıştırma güçlü olabilir ama kendi sistemlerini de etkileyebilir; bu yüzden frekans yönetimi kritiktir.',
          'Aldatma (deception), karıştırmadan daha incedir. Sahte hedef, sahte konum veya sahte sinyal üreterek düşmanın kararını yanıltır. İyi aldatma, düşmanın fark etmeyeceği kadar gerçekçi olmalıdır. Bu, yazılım ve sinyal işleme becerisi gerektirir.',
          'Anti-radyasyon füzeleri, düşman radarını yayın yaptığı için vurur. Radar operatörü, füzeyi fark edince yayını keser; bu, radarın kör kalması demektir. SEAD\'in mantığı budur: radarı yok etmek değil, susmaya zorlamak da yeterlidir.',
          'Spektrum bağımlılığı, yeni bir kırılganlık yaratır. GPS, veri bağı, İHA kontrolü ve akıllı mühimmat; hepsi elektromanyetik ortama bağlıdır. Bu yüzden GPS bağımsız seyrüsefer (INS, terrain matching), yedek haberleşme ve frekans atlama (frequency hopping) kabiliyetleri kritik alt sistemlerdir.',
        ],
      },
      {
        type: 'table',
        title: 'EH bileşenleri',
        columns: [
          { key: 'bilesen', label: 'Bileşen' },
          { key: 'islev', label: 'İşlev' },
          { key: 'ornek', label: 'Örnek' },
        ],
        rows: [
          { bilesen: 'ED', islev: 'Dinleme, tanımlama, konum bulma', ornek: 'SIGINT, ELINT' },
          { bilesen: 'ET', islev: 'Karıştırma, aldatma, köreltme', ornek: 'Jammer, chaff, decoy' },
          { bilesen: 'EK', islev: 'Kendi sistemini koruma', ornek: 'Frekans atlama, ECCM' },
          { bilesen: 'Spektrum yönetimi', islev: 'Çakışmayı önleme, koordinasyon', ornek: 'Frekans planı, zamanlama' },
        ],
        note: 'EH tek başına zafer getirmez; komuta kontrol ve istihbaratla birleşmelidir.',
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'Sivil spektrum',
        body:
          'Askeri EH, sivil haberleşme, havacılık ve acil servis frekanslarını etkileyebilir. Bu yüzden spektrum kullanımı ulusal ve uluslararası koordinasyona tabidir. Kontrolsüz karıştırma, kendi halkına ve ittifakına zarar verir.',
      },
    ],
  },

  {
    id: 'fuze-savunmasi',
    title: 'Füze Savunması ve Hipersonik Tehdit',
    kicker: 'İhbar · Angajman · Katman',
    intro:
      'Balistik ve seyir füzelerine karşı savunma, bir "kalkan" değil, zaman kazanma yarışıdır. Her katman saniyeler kazandırır.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Balistik füze savunması üç fazda yapılır: boost (yükselme), midcourse (orta uçuş) ve terminal (son yaklaşma). Boost fazında vurmak en etkilidir ama en zordur; terminal fazında vurmak daha kolaydır ama menzil ve manevra payı dardır. Her faz, farklı sensör ve interceptor gerektirir.',
          'Seyir füzeleri, balistik füzelerden farklıdır: alçak irtifada, yer takibiyle uçar ve radar ufkunun altında kalır. Bu yüzden erken tespit zordur; savunma daha çok nokta savunması ve kısa menzilli sistemlerle yapılır. Seyir füzesine karşı en iyi savunma, onu henüz havadayken tespit eden sensör ağıdır.',
          'Hipersonik füzeler (Mach 5+), manevra kabiliyeti ve yüksek hızıyla mevcut savunma mimarisini zorlar. Terminal fazda manevra yapabilen bir füze, interceptor\'un öngörü hesabını bozar. Bu tehdit, daha hızlı sensör, daha çevik interceptor ve yapay zekâ destekli angajman planlaması gerektirir.',
          'Katmanlı savunmada "atış-atış" (shoot-shoot) doktrini önemlidir: aynı hedefe iki interceptor atmak, tek atışın kaçırma riskini azaltır. Ancak bu, mühimmat tüketimini artırır. Savunma ekonomiği, saldırı ekonomisinden farklıdır; ucuz İHA\'ya pahalı füze atmak sürdürülemez.',
          'Türkiye\'nin hava savunma mimarisi, HİSAR ailesi ve SİPER ile katmanlaşma yolunda ilerliyor. Ancak uzun menzilli katman, sensör kapsama ve komuta kontrol entegrasyonu ile birlikte gelişmelidir. Tek bir sistemin menzili değil, katmanlar arası veri akışı belirleyicidir.',
        ],
      },
      {
        type: 'table',
        title: 'Savunma fazları',
        columns: [
          { key: 'faz', label: 'Faz' },
          { key: 'zorluk', label: 'Zorluk' },
          { key: 'gereksinim', label: 'Gereksinim' },
        ],
        rows: [
          { faz: 'Boost', zorluk: 'Çok yüksek', gereksinim: 'Erken uyarı, hızlı tepki' },
          { faz: 'Midcourse', zorluk: 'Yüksek', gereksinim: 'Uzun menzilli radar, interceptor' },
          { faz: 'Terminal', zorluk: 'Orta', gereksinim: 'Nokta savunma, hızlı angajman' },
          { faz: 'Seyir füzesi', zorluk: 'Yüksek (tespit)', gereksinim: 'Alçak irtifa radar, ağ' },
        ],
        note: 'Hipersonik tehdit, tüm fazlarda daha kısa karar süresi demektir.',
      },
    ],
  },

  {
    id: 'counter-uas',
    title: 'İHA Tehdidi ve Karşı Tedbirler',
    kicker: 'Tespit · Yumuşak öldürme · Sert öldürme',
    intro:
      'Ucuz bir İHA, pahalı bir sistemi kör edebilir. Karşı-İHA, maliyet etkinliğin ve katmanlı savunmanın yeni sınavıdır.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Karşı-İHA (C-UAS) savunması, tespitten etkisizleştirmeye uzanan bir zincirdir. Tespit; radar, akustik sensör, RF dinleme ve optik sistemlerle yapılır. Küçük İHA\'lar düşük radar kesiti ve yavaş hızlarıyla klasik hava savunma radarlarına görünmeyebilir; bu yüzden özel sensörler gerekir.',
          'Yumuşak öldürme (soft kill), İHA\'yı fiziksel olarak düşürmeden etkisizleştirmektir: RF karıştırma, GPS aldatma, kontrol bağını koparma. Avantajı, düşük maliyet ve enkaz riskinin azlığıdır. Dezavantajı, otonom çalışan İHA\'lara karşı etkisiz kalabilmesidir.',
          'Sert öldürme (hard kill), İHA\'yı fiziksel olarak düşürür: top, lazer, mikro-dalga veya interceptor. Lazer silahları, düşük maliyetli atış başına maliyet sunar ama hava koşullarına duyarlıdır. Top ve mühimmat, kısa menzilde etkilidir ama mühimmat tüketimi sorun olabilir.',
          'Sürü (swarm) tehdidi, tek tek İHA\'lardan daha zordur. Onlarca İHA aynı anda farklı yönlerden saldırırsa, savunma sisteminin angajman kapasitesi aşılır. Çözüm, ağ merkezli savunma, otomatik angajman ve yönlendirilmiş enerji silahlarıdır. Ancak otomatik angajman, sivil hedeflere karşı hukuki ve etik sorunlar doğurur.',
          'Kritik altyapı (enerji santrali, havalimanı, liman) korumasında C-UAS, yasal düzenleme ile iç içedir. RF karıştırma, sivil haberleşmeyi bozabilir; bu yüzden yetki, koordinasyon ve kayıt zorunludur. Teknoloji kadar hukuk ve prosedür de savunmanın parçasıdır.',
        ],
      },
      {
        type: 'cards',
        title: 'C-UAS katmanları',
        columns: 2,
        items: [
          { icon: 'Radar', title: 'Tespit', body: 'Radar + RF + akustik + optik. Küçük İHA için özel sensör.' },
          { icon: 'Wifi', title: 'Yumuşak öldürme', body: 'RF karıştırma, GPS aldatma. Otonom İHA\'ya karşı zayıf.' },
          { icon: 'Crosshair', title: 'Sert öldürme', body: 'Top, lazer, interceptor. Atış başına maliyet kritik.' },
          { icon: 'Network', title: 'Ağ savunması', body: 'Sürü tehdidine karşı otomatik angajman ve koordinasyon.' },
        ],
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'Maliyet tuzağı',
        body:
          'Bir İHA\'yı düşürmek için ondan yüz kat pahalı bir füze kullanmak, savunmayı ekonomik olarak sürdürülemez kılar. Doğru strateji, tehdit seviyesine göre uygun maliyetli araç seçmektir: küçük İHA\'ya karıştırma, büyük İHA\'ya interceptor.',
      },
    ],
  },

  {
    id: 'uzay-uydu',
    title: 'Uzay ve Uydu Bağımlılığı',
    kicker: 'Haberleşme · Seyrüsefer · İstihbarat',
    intro:
      'Modern ordunun sinir sistemi uzaydadır. Uydu kaybı, silah kaybından daha sessiz ama daha yıkıcı olabilir.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Askeri uydular üç ana işlev görür: haberleşme, seyrüsefer (GPS/GNSS) ve istihbarat-gözetleme. Haberleşme uyduları, uzak bölgelerdeki birliklerin komuta kontrolünü sağlar. Seyrüsefer uyduları, hassas mühimmatın hedefe ulaşmasını mümkün kılar. Gözetleme uyduları, stratejik istihbarat üretir.',
          'GNSS bağımlılığı, en görünmez kırılganlıktır. Hassas güdümlü mühimmat, İHA seyrüseferi, birlik koordinasyonu ve zaman senkronizasyonu GPS\'e bağlıdır. GPS karıştırma veya aldatma, silahları "kör" bırakabilir. Bu yüzden INS, terrain matching, yıldız seyrüseferi ve yedek sistemler geliştirilir.',
          'Uydu karşı tedbirleri (ASAT) üç grupta toplanır: fiziksel (kinetik vuruş), yönlendirilmiş enerji (lazer) ve elektronik (karıştırma, spoofing). Kinetik vuruş, enkaz yaratır ve yörüngeyi kirletir; bu yüzden siyasi ve çevresel maliyeti yüksektir. Elektronik saldırı ise daha gizli ve geri dönüşlüdür.',
          'Alçak yörünge (LEO) takımyıldızları (Starlink benzeri), haberleşmede yeni bir kapasite ve yeni bir kırılganlık yaratır. Yüzlerce uydu, tek bir vuruşla tüm ağı devre dışı bırakmayı zorlaştırır; ama ağ bağımlılığı ve spektrum çakışması yeni sorunlar doğurur. Dağıtık mimari, dayanıklılık kadar yönetim karmaşıklığı getirir.',
          'Türkiye\'nin uzay programı, haberleşme uyduları (TÜRKSAT) ve gözetleme kabiliyetleriyle ilerliyor. Ancak fırlatma bağımsızlığı, yer istasyonu güvenliği ve spektrum hakları, uydu sahibi olmaktan daha az önemli değildir. Uzay, yalnızca teknoloji değil, hukuk ve diplomasi alanıdır.',
        ],
      },
      {
        type: 'table',
        title: 'Uydu işlevleri ve riskler',
        columns: [
          { key: 'islev', label: 'İşlev' },
          { key: 'bagimlilik', label: 'Bağımlılık' },
          { key: 'risk', label: 'Risk' },
        ],
        rows: [
          { islev: 'Haberleşme', bagimlilik: 'Komuta kontrol', risk: 'Karıştırma, yer istasyonu' },
          { islev: 'Seyrüsefer', bagimlilik: 'Hassas mühimmat', risk: 'Spoofing, karıştırma' },
          { islev: 'Gözetleme', bagimlilik: 'İstihbarat', risk: 'Bulut, yörünge, ASAT' },
          { islev: 'Erken uyarı', bagimlilik: 'Füze savunması', risk: 'Gecikme, yanlış alarm' },
        ],
        note: 'Yedeklilik (redundancy) ve bağımsız seyrüsefer, uzay bağımlılığının panzehiridir.',
      },
    ],
  },

  {
    id: 'siber-savunma',
    title: 'Siber Savunma ve Kritik Altyapı',
    kicker: 'Saldırı yüzeyi · Zero trust · Tatbikat',
    intro:
      'Bir ülkenin en zayıf savunma hattı, füzeleri değil, yamalanmamış bir sunucu olabilir.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Siber alan, savunma sanayiinin görünmez cephesidir. Bir savaş uçağının yazılımı, bir radarın işletim sistemi veya bir tedarikçinin e-posta sunucusu; hepsi saldırı yüzeyidir. Saldırgan, en zayıf halkayı bulur ve oradan içeri girer.',
          'Zero trust (sıfır güven) mimarisi, "içerideyse güvenilirdir" varsayımını reddeder. Her erişim, her istek doğrulanır; yetki en az ayrıcalık ilkesine göre verilir. Bu, işletme kolaylığını azaltır ama ihlal durumunda yayılmayı sınırlar.',
          'Tedarik zinciri saldırısı, en sinsi tehdittir. Bir yazılım güncellemesi veya bir donanım bileşeni, fark edilmeden arka kapı taşıyabilir. Bu yüzden kaynak doğrulama, imzalı güncelleme ve tedarikçi denetimi kritiktir. Silah sistemlerinde "güvenilir tedarikçi" kavramı, fiyat kadar önemlidir.',
          'Kritik altyapı (enerji, su, ulaşım, sağlık, finans), siber saldırının en yüksek etki yaratacağı alandır. Bir enerji santralinin kontrol sistemi ele geçirilirse, fiziksel sonuç doğar. Bu yüzden IT (bilgi teknolojisi) ve OT (operasyonel teknoloji) güvenliği ayrı disiplinlerdir; OT\'de güncelleme ve kesinti toleransı çok daha düşüktür.',
          'Savunmada siber tatbikat, teoriden daha değerlidir. Kırmızı takım (red team) saldırısı, mavi takım savunması ve olay müdahale planı; gerçek bir ihlalde ne yapılacağını gösterir. Tatbikatsız plan, kâğıt üzerinde kalır. İnsan faktörü (oltalama farkındalığı) teknik kadar belirleyicidir.',
        ],
      },
      {
        type: 'cards',
        title: 'Dört savunma ilkesi',
        columns: 2,
        items: [
          { icon: 'Shield', title: 'Zero trust', body: 'İçerideyse güvenilir varsayımı yok. Her erişim doğrulanır.' },
          { icon: 'Lock', title: 'En az yetki', body: 'Kullanıcıya ihtiyacı kadar erişim. Yayılmayı sınırlar.' },
          { icon: 'Package', title: 'Tedarik zinciri', body: 'İmzalı güncelleme, kaynak doğrulama, tedarikçi denetimi.' },
          { icon: 'Activity', title: 'Tatbikat', body: 'Kırmızı/mavi takım, olay müdahale planı. Plansız savunma kâğıttadır.' },
        ],
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'İnsan halkası',
        body:
          'En gelişmiş güvenlik duvarı, bir tıklamayla aşılabilir. Oltalama e-postası, zayıf parola ve güncellenmemiş cihaz; saldırganın en sevdiği giriş noktalarıdır. Teknoloji kadar eğitim ve farkındalık da savunmanın parçasıdır.',
      },
    ],
  },

  {
    id: 'savunma-ekonomisi',
    title: 'Savunma Ekonomisi: Ar-Ge, Offset, İhracat',
    kicker: 'Maliyet · Sanayi katkısı · Sürdürülebilirlik',
    intro:
      'Savunma harcaması bir gider kalemi değil, teknoloji ve sanayi kapasitesi yatırımıdır. Ancak yanlış yönetilirse, pahalı bir bağımlılığa dönüşür.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Savunma bütçesinin büyük kısmı, personel ve işletme giderlerine gider; Ar-Ge ve tedarik ise daha küçük ama stratejik paydır. Bir ülkenin savunma sanayiini büyütmesi için Ar-Ge\'ye ayrılan pay, kısa vadeli alımlardan daha belirleyicidir. Ancak Ar-Ge\'nin ticari karşılığı uzun vadede gelir.',
          'Offset (denkleştirme), yabancı tedarikçinin alım karşılığında yerel sanayiye iş, teknoloji veya ihracat taahhüdü vermesidir. Doğru kurgulanırsa, teknoloji transferi ve yerel tedarikçi gelişimi sağlar. Yanlış kurgulanırsa, kâğıt üzerinde kalan taahhütler olur. Offset, bir "hediye" değil, müzakere aracıdır.',
          'İhracat, savunma sanayiinin sürdürülebilirliğini belirler. Yerli alımlar dalgalıdır; ihracat, üretim hattını düzenli tutar ve Ar-Ge maliyetini yayar. Ancak ihracat, siyasi koşullara ve ihracat izinlerine bağlıdır. Tek müşteriye bağımlılık, tek platforma bağımlılık kadar risklidir.',
          'Yaşam döngüsü maliyeti (LCC), satın alma fiyatından çok daha büyüktür. Bir uçağın 30 yıllık bakım, yakıt, eğitim ve modernizasyon maliyeti, satın alma fiyatının birkaç katı olabilir. Bu yüzden tedarik kararlarında "ne kadar?" sorusu, "30 yıl boyunca ne kadar?" sorusuna dönüşmelidir.',
          'Savunma sanayiinin ekonomiye katkısı, doğrudan istihdam ve ihracatla sınırlı değildir. Yan sanayi, yazılım, test altyapısı ve mühendislik kültürü; sivil teknolojiye de yayılan bir yetenek birikimi yaratır. Ancak bu birikim, şeffaflık ve rekabet olmadan verimsizleşebilir. Savunma ekonomisi, hesap verebilirlik ile birlikte yürümelidir.',
        ],
      },
      {
        type: 'table',
        title: 'Maliyet kalemleri',
        columns: [
          { key: 'kalem', label: 'Kalem' },
          { key: 'pay', label: 'Tipik pay' },
          { key: 'not', label: 'Not' },
        ],
        rows: [
          { kalem: 'Personel', pay: 'Yüksek', not: 'Eğitim ve maaş süreklidir.' },
          { kalem: 'İşletme/bakım', pay: 'Yüksek', not: 'Yaşam döngüsünün en büyük parçası.' },
          { kalem: 'Tedarik', pay: 'Orta', not: 'Dalgalı, siyasi kararlara bağlı.' },
          { kalem: 'Ar-Ge', pay: 'Düşük-orta', not: 'Uzun vadeli kapasite yatırımı.' },
        ],
        note: 'Satın alma fiyatı, toplam maliyetin yalnızca bir parçasıdır.',
      },
    ],
  },

  {
    id: 'savunma-insan',
    title: 'İnsan Kaynağı ve Mühendislik Kültürü',
    kicker: 'Eğitim · Deneyim · Kurum kültürü',
    intro:
      'En iyi platform, onu tasarlayan, üreten ve kullanan insanların kalitesiyle sınırlıdır. Savunma, insan sermayesi işidir.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Savunma sanayiinde mühendislik kültürü, hata toleransının düşük olduğu bir kültürdür. Bir yazılım hatası, bir test atlanması veya bir tedarikçi denetimi eksikliği; sahada telafisi zor sonuçlar doğurur. Bu yüzden "önce doğru yap, sonra hızlı yap" ilkesi geçerlidir.',
          'Deneyim birikimi, tek bir projeyle oluşmaz. Bir mühendisin ilk projesi genellikle alt sistem düzeyindedir; sistem entegrasyonu ve program yönetimi deneyimi yıllar alır. Kurumsal hafıza, dokümantasyon ve mentorluk ile korunur. İnsan ayrıldığında bilgi de gidiyorsa, kurum kırılgandır.',
          'Eğitim, yalnızca teknik değildir. Program yönetimi, sistem mühendisliği, test ve doğrulama, tedarik yönetimi ve güvenlik kültürü; teknik beceri kadar kritiktir. Bir platformun gecikmesi, çoğu zaman teknoloji değil, program yönetimi sorunudur.',
          'Kadınların ve gençlerin savunma sanayiine katılımı, yetenek havuzunu genişletir. Ancak güvenlik soruşturması, uzun eğitim süreleri ve proje sürekliliği; insan kaynağı planlamasını zorlaştırır. Doğru planlama, yalnızca işe alım değil, kariyer yolu ve elde tutma meselesidir.',
          'Savunma sanayiinde etik ve şeffaflık, güvenin temelidir. Kamu kaynaklarının kullanımı, ihale süreçleri ve ihracat kararları; hesap verebilirlik gerektirir. Etik kültür olmadan, teknik başarı sürdürülemez. Bu, en az motor teknolojisi kadar stratejik bir konudur.',
        ],
      },
      {
        type: 'cards',
        title: 'Dört yatırım',
        columns: 2,
        items: [
          { icon: 'GraduationCap', title: 'Eğitim', body: 'Teknik + program yönetimi + güvenlik kültürü.' },
          { icon: 'BookOpen', title: 'Kurumsal hafıza', body: 'Dokümantasyon ve mentorluk. Bilgi insanla gitmesin.' },
          { icon: 'Users', title: 'Yetenek havuzu', body: 'Gençler ve kadınlar. Uzun vadeli planlama.' },
          { icon: 'Scale', title: 'Etik', body: 'Şeffaflık ve hesap verebilirlik. Güven olmadan sürdürülemez.' },
        ],
      },
    ],
  },
]
