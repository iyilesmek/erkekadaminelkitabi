export const glossaryCategories = [
  { id: 'all', label: 'Tümü' },
  { id: 'Kural', label: 'Kural' },
  { id: 'Taktik', label: 'Taktik' },
  { id: 'Pozisyon', label: 'Pozisyon' },
  { id: 'Turnuva', label: 'Turnuva' },
  { id: 'Kültür', label: 'Kültür' },
  { id: 'İstatistik', label: 'İstatistik' },
  { id: 'Transfer', label: 'Transfer' },
]

export const glossary = [
  {
    term: 'Ofsayt',
    category: 'Kural',
    short: 'Hücumcunun, pas atıldığı anda rakip savunmanın son iki oyuncusunun ilerisinde bulunması.',
    detail:
      'Ofsayt pozisyonu tek başına ihlal değildir; oyuncunun oyuna müdahale etmesi, rakibini engellemesi veya avantaj sağlaması gerekir. Topun çıktığı an dondurulur; el ve kollar değerlendirmeye katılmaz.',
  },
  {
    term: 'VAR',
    category: 'Kural',
    short: 'Video Yardımcı Hakem: gol, penaltı, kırmızı kart ve yanlış oyuncu kimliği kararlarını inceleyen teknoloji.',
    detail:
      'VAR yalnızca "açık ve bariz hata" veya "ciddi kaçırılmış olay" durumlarında devreye girer. Son kararı saha hakemi verir; VAR hakemi yalnızca öneri sunar.',
  },
  {
    term: 'Yarı otomatik ofsayt',
    category: 'Kural',
    short: 'Oyuncuların iskelet noktalarını izleyerek ofsayt çizgisini saniyeler içinde oluşturan teknoloji.',
    detail:
      'SAOT, kameralar ve giyilebilir sensörlerle ofsayt pozisyonunu otomatik hesaplar. 2022 Dünya Kupası’nda kullanıldı; karar süresini kısaltmayı amaçlar.',
  },
  {
    term: 'Gol çizgisi teknolojisi',
    category: 'Kural',
    short: 'Topun tamamının kale çizgisini geçip geçmediğini milimetrik olarak ölçen sistem.',
    detail:
      'Kale direklerine yerleştirilen kameralar ve topun içindeki sensörle çalışır. Hakemin saati titreşerek gol kararını bildirir. 2014 Dünya Kupası’ndan beri Dünya Kupası’nda kullanılıyor.',
  },
  {
    term: 'Tiki-taka',
    category: 'Taktik',
    short: 'Kısa paslar ve sürekli hareketle topa sahip olmayı amaçlayan İspanyol oyun kültürü.',
    detail:
      'Barcelona ve İspanya millî takımıyla zirveye çıkan tiki-taka; pas üçgenleri, pozisyon değişimi ve top kaybını en aza indirme üzerine kuruludur. 2008-2012 arasında üç büyük turnuva kazandı.',
  },
  {
    term: 'Gegenpressing',
    category: 'Taktik',
    short: 'Top kaybından hemen sonra rakibe yüksek baskı yaparak topu geri kazanma stratejisi.',
    detail:
      'Almanca "karşı baskı" anlamına gelir. Jürgen Klopp’un Dortmund ve Liverpool takımlarıyla özdeşleşti. Amaç, rakibin oyun kurmasına izin vermeden topu hücum bölgesinde geri kazanmaktır.',
  },
  {
    term: 'Catenaccio',
    category: 'Taktik',
    short: 'İtalyan savunma sanatı: sıkı adam adama savunma ve hızlı kontra atak.',
    detail:
      '1960’larda Helenio Herrera’nın Inter’iyle simgeleşti. "Kapı sürgüsü" anlamına gelen sistem, libero ve sert savunma bloğuyla rakibi kilitler; top kazanınca hızlı hücuma çıkar.',
  },
  {
    term: 'Total Football',
    category: 'Taktik',
    short: 'Her oyuncunun her pozisyonu oynayabildiği, sürekli pozisyon değiştiren Hollanda ekolü.',
    detail:
      'Johan Cruyff ve Rinus Michels’in geliştirdiği sistemde oyuncular sabit rollerde kalmaz; alan ve pozisyon sürekli değişir. 1974 Hollanda’sı bu anlayışın simgesidir.',
  },
  {
    term: 'Libero',
    category: 'Pozisyon',
    short: 'Savunma hattının arkasında serbest oynayan, oyun kuran stoper.',
    detail:
      'Franz Beckenbauer ile zirveye çıktı. Savunmanın arkasını süpürür, topu alınca oyun kurar ve gerektiğinde hücuma katılır. Modern futbolca "sweeper" olarak da anılır.',
  },
  {
    term: 'Regista',
    category: 'Pozisyon',
    short: 'Savunmanın önünde oyunu yönlendiren, derin pasör.',
    detail:
      'İtalyanca "yöneten" anlamına gelir. Andrea Pirlo bu rolün modern simgesidir. Topu sürekli alarak tempoyu belirler, uzun paslarla hücumu başlatır.',
  },
  {
    term: 'Trequartista',
    category: 'Pozisyon',
    short: 'Forvet ile orta saha arasında oynayan yaratıcı 10 numara.',
    detail:
      'İtalyan futbolunun "çeyrek" oyuncusu. Savunma hattı ile hücum arasındaki boşlukta konumlanır; son pas ve bireysel yaratıcılıkla takımın hücum beyni olur.',
  },
  {
    term: 'Mezzala',
    category: 'Pozisyon',
    short: 'Üçlü orta sahanın yanında, yarım alanda oynayan dinamik orta saha.',
    detail:
      'İtalyanca "yarım kanat" anlamına gelir. Hem merkezde hem kanatta etkili olur; hücuma koşu yapar, savunmada içe kapanır. Nicolò Barella bu rolün modern örneklerinden.',
  },
  {
    term: 'Sahte dokuz',
    category: 'Pozisyon',
    short: 'Santrfor gibi başlayıp orta sahaya düşerek savunmayı bozan hücumcu.',
    detail:
      'İngilizce "false 9". Lionel Messi’nin Barcelona’da oynadığı rol; stoperleri dışarı çekerek kanatlar ve orta saha için alan açar. Pep Guardiola’nın taktiğiyle popülerleşti.',
  },
  {
    term: 'Box-to-box',
    category: 'Pozisyon',
    short: 'Ceza sahasından ceza sahasına koşan, iki yönlü orta saha.',
    detail:
      'Steven Gerrard ve Frank Lampard gibi oyuncularla özdeşleşti. Hem savunmada top kazanır hem hücumda gol bölgesine girer; yüksek kondisyon ve oyun zekâsı gerektirir.',
  },
  {
    term: 'Sweeper keeper',
    category: 'Pozisyon',
    short: 'Ceza sahası dışına çıkarak savunmanın arkasını süpüren kaleci.',
    detail:
      'Manuel Neuer ile modern futbolun standardı haline geldi. Ayak tekniği ve hızlı karar verme yeteneği gerektirir; savunma hattını yüksek tutan takımlar için kritiktir.',
  },
  {
    term: 'Inverted full-back',
    category: 'Pozisyon',
    short: 'Bek oyuncusunun topa sahipken orta sahaya içe kat etmesi.',
    detail:
      'Pep Guardiola’nın Manchester City’de sık kullandığı rol. Bek, kanatta kalmak yerine merkeze girerek orta sahada sayısal üstünlük yaratır; savunma geçişinde kanat boşluklarını kapatmak gerekir.',
  },
  {
    term: 'Yarım alan',
    category: 'Taktik',
    short: 'Sahanın merkez ile kanat arasındaki bölgesi.',
    detail:
      'İngilizce "half-space". Modern hücumlarda en verimli alanlardan biri kabul edilir; içe kat eden kanatlar ve ofansif orta sahalar burada topla buluşur.',
  },
  {
    term: 'xG (Beklenen gol)',
    category: 'İstatistik',
    short: 'Bir şutun gol olma olasılığını, konum ve koşullara göre tahmin eden istatistik.',
    detail:
      'Her şutun 0 ile 1 arasında bir xG değeri vardır. 0,1 xG "yüzde 10 gol olur" anlamına gelir. Takımın performansını skordan bağımsız değerlendirmek için kullanılır.',
  },
  {
    term: 'xA (Beklenen asist)',
    category: 'İstatistik',
    short: 'Bir pasın gol pasına dönüşme olasılığını ölçen istatistik.',
    detail:
      'Pasın alıcısının şut kalitesini ve konumunu hesaba katar. Yaratıcı oyuncuların skor katkısını, şans faktöründen arındırarak değerlendirmeye yardımcı olur.',
  },
  {
    term: 'Opta',
    category: 'İstatistik',
    short: 'Futbol maçlarının ayrıntılı verilerini toplayan küresel istatistik şirketi.',
    detail:
      'Şut, pas, koşu mesafesi ve xG gibi verileri sağlar. Kulüpler, medya ve bahis sektörü tarafından yaygın olarak kullanılır. Stats Perform bünyesindedir.',
  },
  {
    term: 'Hat-trick',
    category: 'İstatistik',
    short: 'Bir oyuncunun aynı maçta üç gol atması.',
    detail:
      'Türkçede "üçleme" veya "hat-trick" olarak kullanılır. İlk kez 19. yüzyılda kriketten futbola geçtiği düşünülüyor. Resmî tanım için üç golün aynı maçta atılması yeterlidir.',
  },
  {
    term: 'Brace',
    category: 'İstatistik',
    short: 'Bir oyuncunun aynı maçta iki gol atması.',
    detail:
      'İngilizce futbol terminolojisinde "double" veya "brace" olarak geçer. Türkçede genellikle "iki gol" veya "double" denir.',
  },
  {
    term: 'Gol averajı',
    category: 'İstatistik',
    short: 'Atılan gollerden yenilen gollerin çıkarılmasıyla bulunan eşitlik bozma ölçütü.',
    detail:
      'Lig sıralamasında eşit puandaki takımlar; turnuva talimatına göre ikili averaj, gol averajı ve atılan gol sayısı gibi ölçütlerle sıralanır. Türkiye’de üçlü eşitlikte farklı averaj hesapları uygulanabilir.',
  },
  {
    term: 'Deplasman golü kuralı',
    category: 'Kural',
    short: 'İki maçlı elemede deplasmanda atılan golün iki sayıldığı eski kural.',
    detail:
      'UEFA, 2021-22 sezonundan itibaren tüm kulüp turnuvalarında bu kuralı kaldırdı. Artık toplam skor eşitse uzatma ve penaltı oynanıyor.',
  },
  {
    term: 'Uzatma',
    category: 'Kural',
    short: 'Eleme maçlarında eşitlik bozulmazsa oynanan 15’er dakikalık iki devre.',
    detail:
      'Toplam 30 dakika sürer. Uzatmada da eşitlik bozulmazsa penaltı atışlarına geçilir. Lig maçlarında uzatma oynanmaz.',
  },
  {
    term: 'Endirekt serbest vuruş',
    category: 'Kural',
    short: 'Topa başka bir oyuncu dokunmadan doğrudan gol olmayan serbest vuruş.',
    detail:
      'Hakem kolunu havaya kaldırarak işaret eder. Kaleci kural ihlalleri, tehlikeli oyun ve ofsayt gibi durumlarda verilir. Topa ikinci bir oyuncu dokunduktan sonra gol geçerlidir.',
  },
  {
    term: 'Baraj',
    category: 'Kural',
    short: 'Serbest vuruşlarda savunma oyuncularının topun önünde oluşturduğu duvar.',
    detail:
      'Rakip oyuncular topun en az 9,15 metre uzağında durmalıdır. 2019’dan beri hücum eden takımın oyuncuları baraja 1 metreden fazla yaklaşamaz.',
  },
  {
    term: 'Kontra atak',
    category: 'Taktik',
    short: 'Top kazanıldıktan sonra rakibin dengesiz yakalanmasıyla hızlı hücuma çıkmak.',
    detail:
      'Az pasla, hızlı ve doğrudan oynanır. José Mourinho’nun Real Madrid’i ve Leicester’ın 2016 şampiyonluğu kontra atak futbolunun modern örneklerindendir.',
  },
  {
    term: 'Topa sahiplik',
    category: 'İstatistik',
    short: 'Bir takımın maç boyunca topu kontrol ettiği süre oranı.',
    detail:
      'Yüzde olarak ifade edilir. Yüksek topa sahiplik her zaman galibiyet getirmez; etkili alan kullanımı ve geçiş oyunu daha belirleyici olabilir.',
  },
  {
    term: 'Derbi',
    category: 'Kültür',
    short: 'Aynı şehir veya bölgeden iki takımın rekabet maçı.',
    detail:
      'Türkiye’de Galatasaray-Fenerbahçe, İngiltere’de Arsenal-Tottenham, İspanya’da Real Madrid-Barcelona gibi karşılaşmalar futbolun en büyük rekabetlerini oluşturur.',
  },
  {
    term: 'El Clásico',
    category: 'Kültür',
    short: 'Real Madrid ile Barcelona arasındaki dünya çapındaki rekabet.',
    detail:
      'İspanya’nın en büyük iki kulübünü karşı karşıya getirir. Siyasi, kültürel ve sportif katmanları olan bu rekabet, dünyanın en çok izlenen kulüp maçlarından biridir.',
  },
  {
    term: 'Der Klassiker',
    category: 'Kültür',
    short: 'Bayern Münih ile Borussia Dortmund arasındaki Alman derbisi.',
    detail:
      '2010’larda iki takımın Bundesliga ve Şampiyonlar Ligi’nde sık sık karşılaşmasıyla küresel bir marka haline geldi. Almanya’nın en büyük futbol rekabetlerinden biri.',
  },
  {
    term: 'Tifo',
    category: 'Kültür',
    short: 'Tribünde koreografiyle yapılan görsel destek gösterisi.',
    detail:
      'İtalyanca "tifosi" kelimesinden gelir. Pankart, bayrak, dev bez afiş ve sesli tezahüratlarla yapılır. Türkiye’de üç büyüklerin tribünleri tifo kültürünün önemli merkezleridir.',
  },
  {
    term: 'Ultra',
    category: 'Kültür',
    short: 'Tribünün en organize ve tutkulu taraftar grubu.',
    detail:
      'Genellikle koreografi, sürekli tezahürat ve deplasman organizasyonlarıyla öne çıkar. Futbol kültürünün görsel ve duygusal gücünü temsil eder; şiddetle karışmaması için sorumlu davranış beklenir.',
  },
  {
    term: 'Fair play',
    category: 'Kültür',
    short: 'Rakibe, hakeme ve oyunun ruhuna saygı gösteren davranış.',
    detail:
      'Topu taçtan rakibe iade etmek, sakatlanan oyuncuya saygı göstermek gibi davranışlar fair play örnekleridir. UEFA ve FIFA fair play ödülleri düzenler.',
  },
  {
    term: 'Relegasyon',
    category: 'Turnuva',
    short: 'Ligi belirli sıralamada bitiren takımların alt lige düşmesi.',
    detail:
      'Türkçede "küme düşme" olarak da bilinir. Süper Lig’de genellikle son 3 takım küme düşer; sayı sezona ve ligin takım sayısına göre değişebilir.',
  },
  {
    term: 'Play-off',
    category: 'Turnuva',
    short: 'Lig sıralamasına göre oynanan ek eleme maçları.',
    detail:
      'Yükselme, küme düşme veya Avrupa kupalarına katılım için oynanır. TFF 1. Lig’de 3-6 arası takımlar play-off ile Süper Lig’e çıkan son takımı belirler.',
  },
  {
    term: 'Treble',
    category: 'Turnuva',
    short: 'Bir kulübün aynı sezonda lig, ulusal kupa ve Şampiyonlar Ligi’ni kazanması.',
    detail:
      'Avrupa’da bunu başaran kulüpler Celtic (1967), Ajax (1972), PSV (1988), Manchester United (1999), Barcelona (2009, 2015), Inter (2010), Bayern Münih (2013, 2020) ve Manchester City (2023).',
  },
  {
    term: 'Sextuple',
    category: 'Turnuva',
    short: 'Bir kulübün aynı yıl içinde altı farklı kupayı kazanması.',
    detail:
      'Barcelona 2009’da La Liga, Copa del Rey, Şampiyonlar Ligi, İspanya Süper Kupası, UEFA Süper Kupası ve FIFA Kulüpler Dünya Kupası’nı kazanarak bunu başardı.',
  },
  {
    term: 'Invincibles',
    category: 'Turnuva',
    short: 'Bir lig sezonunu yenilgisiz tamamlayan takım.',
    detail:
      'Arsenal, 2003-04 Premier League sezonunu 26 galibiyet ve 12 beraberlikle yenilgisiz tamamladı ve "The Invincibles" adını aldı. Celtic ve Bayer Leverkusen de benzer başarılar yaşadı.',
  },
  {
    term: 'Ballon d’Or',
    category: 'Kültür',
    short: 'France Football dergisinin yılın en iyi futbolcusuna verdiği ödül.',
    detail:
      '1956’dan beri veriliyor. Lionel Messi 8 kezle en çok kazanan oyuncudur. 2010-2015 arasında FIFA ile ortak verildi; 2016’dan beri yeniden France Football tarafından düzenleniyor.',
  },
  {
    term: 'Altın Krampon',
    category: 'Kültür',
    short: 'Avrupa liglerinde en çok gol atan oyuncuya verilen ödül.',
    detail:
      'Goller, liglerin zorluk katsayısıyla çarpılarak puanlanır. Cristiano Ronaldo ve Lionel Messi ödülü en çok kazanan isimlerdir.',
  },
  {
    term: 'Altın Eldiven',
    category: 'Kültür',
    short: 'Turnuvanın en iyi kalecisine verilen ödül.',
    detail:
      'Dünya Kupası ve büyük turnuvalarda en az gol yiyen veya en iyi performansı gösteren kalecilere verilir. 2022 Dünya Kupası’nda Emiliano Martínez kazandı.',
  },
  {
    term: 'Bosman kuralı',
    category: 'Transfer',
    short: 'Sözleşmesi biten oyuncunun bonservis ödemeden kulüp değiştirebilmesi.',
    detail:
      '1995’te Jean-Marc Bosman’ın açtığı dava sonucu Avrupa Adalet Divanı’nın verdiği kararla yürürlüğe girdi. Futbolcu hareketliliğini ve ücretleri kökten değiştirdi.',
  },
  {
    term: 'Kiralık',
    category: 'Transfer',
    short: 'Bir oyuncunun belirli süre için başka kulüpte oynaması.',
    detail:
      'Kulüpler oyuncunun maaşının bir kısmını veya tamamını ödeyebilir. Genç oyuncuların gelişimi ve kadro maliyetlerinin yönetimi için yaygın bir yöntemdir.',
  },
  {
    term: 'Scout',
    category: 'Transfer',
    short: 'Oyuncuları izleyip kulübe transfer önerisi sunan gözlemci.',
    detail:
      'Modern scoutluk yalnızca maç izlemek değil; veri analizi, karakter değerlendirmesi ve fiziksel profil çıkarımını da kapsar. Kulüplerin transfer stratejisinin temel parçasıdır.',
  },
  {
    term: 'Altyapı',
    category: 'Kültür',
    short: 'Kulübün genç oyuncularını yetiştirdiği akademi sistemi.',
    detail:
      'La Masia (Barcelona), Ajax Academy ve Clairefontaine (Fransa) dünyanın en ünlü futbol akademileridir. Sürdürülebilir başarının temel taşı kabul edilir.',
  },
  {
    term: 'Kanat bek',
    category: 'Pozisyon',
    short: 'Beşli savunmada hem bek hem kanat gibi oynayan oyuncu.',
    detail:
      'İngilizce "wing-back". 3-5-2 ve 5-3-2 sistemlerinde kanatların tamamını kullanır; yüksek kondisyon ve iki yönlü oyun gerektirir.',
  },
  {
    term: 'Pivot',
    category: 'Pozisyon',
    short: 'Orta sahanın merkezinde, savunmanın önünde oynayan denge oyuncusu.',
    detail:
      'Genellikle 6 numara olarak anılır. Top kazanma, pas dağıtma ve savunma dengesini koruma görevleri vardır. Sergio Busquets ve Rodri bu rolün modern ustalarıdır.',
  },
  {
    term: '10 numara',
    category: 'Pozisyon',
    short: 'Takımın yaratıcı oyun kurucusu, ofansif orta saha.',
    detail:
      'Klasik anlamda forvetin arkasında oynar; son pas, asist ve bireysel yaratıcılıkla hücumu yönetir. Zidane, Maradona ve Alex de Souza bu rolün simgeleridir.',
  },
  {
    term: 'Klasik 9',
    category: 'Pozisyon',
    short: 'Ceza sahasında bekleyen, bitiriciliğiyle öne çıkan santrfor.',
    detail:
      'Hava topu, sırtı dönük oyun ve ceza sahası sezgisi güçlüdür. Erling Haaland ve Robert Lewandowski modern klasik 9 örnekleridir.',
  },
  {
    term: 'Dördüncü hakem',
    category: 'Kural',
    short: 'Saha hakemine teknik alan, değişiklikler ve ilave süre konusunda yardım eden hakem.',
    detail:
      'Yedek kulübelerinin disiplinini sağlar, oyuncu değişikliklerini yönetir ve gerektiğinde saha hakeminin yerine geçer. VAR ile iletişimde de rol alır.',
  },
  {
    term: 'AVAR',
    category: 'Kural',
    short: 'VAR ekibinde yardımcı video hakem.',
    detail:
      'Assistant VAR. VAR hakemine olayları izleme, kamera açısı seçme ve karar sürecini kontrol etme konusunda yardım eder.',
  },
  {
    term: 'Altın gol',
    category: 'Kural',
    short: 'Uzatmada atılan ilk golün maçı anında bitirdiği eski kural.',
    detail:
      '2004’te UEFA tarafından kaldırıldı. Yerine iki uzatma devresinin tamamlanması ve ardından penaltı atışları uygulaması geldi.',
  },
  {
    term: 'Gümüş gol',
    category: 'Kural',
    short: 'Uzatmanın ilk devresinde öne geçen takımın maçı kazandığı eski kural.',
    detail:
      'Altın golden daha az bilinir; uzatmanın ilk 15 dakikası sonunda bir takım öndeyse maç biterdi. 2004’te altın golle birlikte kaldırıldı.',
  },
  {
    term: 'Çift sarı',
    category: 'Kural',
    short: 'Aynı maçta iki sarı kart gören oyuncunun kırmızı kartla atılması.',
    detail:
      'İkinci sarı kartın ardından oyuncu kırmızı kart görür ve takımı 10 kişi kalır. Sarı kartlar maç içinde birikmez; ancak turnuvalarda maçlar arası ceza doğurabilir.',
  },
  {
    term: 'Santra',
    category: 'Kural',
    short: 'Sahanın ortasındaki başlama noktası ve buradan yapılan vuruş.',
    detail:
      'Her yarı ve gol sonrası oyun santra noktasından başlar. 2016’dan beri top her yöne oynanabilir; rakip oyuncular santra yapılırken kendi yarı sahasında olmalıdır.',
  },
  {
    term: 'FIFA',
    category: 'Turnuva',
    short: 'Dünya futbolunun en üst yönetim organı.',
    detail:
      '1904’te kuruldu. Dünya Kupası, Kulüpler Dünya Kupası ve uluslararası transfer kuralları gibi konularda yetkilidir. Merkezi Zürih’tedir.',
  },
  {
    term: 'UEFA',
    category: 'Turnuva',
    short: 'Avrupa futbolunun yönetim organı.',
    detail:
      '1954’te kuruldu. Şampiyonlar Ligi, Avrupa Ligi, Konferans Ligi ve EURO gibi turnuvaları düzenler. Merkezi Nyon, İsviçre’dedir.',
  },
  {
    term: 'IFAB',
    category: 'Kural',
    short: 'Futbol Oyun Kuralları Kurulu; kuralların resmî koruyucusu.',
    detail:
      '1886’da kuruldu. Futbolun dört İngiliz federasyonu ve FIFA’dan oluşur. Kural değişiklikleri yılda bir kez, genellikle mart ayında onaylanır.',
  },
  {
    term: 'TFF',
    category: 'Turnuva',
    short: 'Türkiye Futbol Federasyonu.',
    detail:
      '1923’te kuruldu. Süper Lig, TFF 1. Lig, Türkiye Kupası ve millî takımların organizasyonundan sorumludur. Merkezi İstanbul’dadır.',
  },
  {
    term: 'Premier Lig',
    category: 'Turnuva',
    short: 'İngiltere’nin en üst futbol ligi.',
    detail:
      '1992’de kuruldu. 20 takımla çift devreli lig usulü oynanır. Dünyanın en çok izlenen ve en yüksek gelirli ligidir.',
  },
  {
    term: 'Süper Lig',
    category: 'Turnuva',
    short: 'Türkiye’nin en üst profesyonel futbol ligi.',
    detail:
      '1959’da kuruldu. Galatasaray, Fenerbahçe, Beşiktaş ve Trabzonspor lig tarihinin en başarılı kulüpleridir. 2025-26 sezonunda 18 takımla oynanıyor.',
  },
  {
    term: 'Konferans Ligi',
    category: 'Turnuva',
    short: 'UEFA’nın üçüncü kulüp turnuvası.',
    detail:
      '2021’de kuruldu. Avrupa’nın daha küçük liglerinden kulüplere kıta sahnesinde mücadele imkânı sunar. İlk şampiyon Roma’dır.',
  },
  {
    term: 'Uluslar Ligi',
    category: 'Turnuva',
    short: 'UEFA’nın millî takımlar için lig formatındaki turnuvası.',
    detail:
      '2018’de başladı. A, B, C ve D liglerinde oynanır; A Ligi final four’u şampiyonu belirler. Dostluk maçlarının yerini alan rekabetçi bir yapıdır.',
  },
  {
    term: 'Bonservis',
    category: 'Transfer',
    short: 'Bir oyuncunun kulüp değiştirmesi için ödenen transfer ücreti.',
    detail:
      'Oyuncunun sözleşmesi devam ediyorsa yeni kulüp, eski kulübe bonservis öder. Sözleşme bitince Bosman kuralı gereği bonservis ödenmez.',
  },
  {
    term: 'Serbest oyuncu',
    category: 'Transfer',
    short: 'Sözleşmesi sona ermiş ve bonservissiz transfer olabilen oyuncu.',
    detail:
      'Bosman kuralı sayesinde kulüpler sözleşmesi biten oyuncularla görüşme hakkına sahiptir. Transfer dönemleri dışında da imza atılabilir.',
  },
  {
    term: 'Transfer dönemi',
    category: 'Transfer',
    short: 'Kulüplerin oyuncu tescil edebildiği belirli zaman aralıkları.',
    detail:
      'Avrupa’da genellikle yaz ve kış olmak üzere iki dönem vardır. Sezon ortasında yapılan kış transferleri kadro planlamasında kritik rol oynar.',
  },
  {
    term: 'FFP',
    category: 'Transfer',
    short: 'Finansal Fair Play: kulüplerin gelirinden fazla harcamasını sınırlayan UEFA kuralları.',
    detail:
      '2010’da yürürlüğe girdi. Kulüplerin futbol harcamalarının gelirleriyle orantılı olmasını amaçlar. 2022’den itibaren yerini "Finansal Sürdürülebilirlik" kurallarına bıraktı.',
  },
  {
    term: 'Röveşata',
    category: 'Kültür',
    short: 'Top havadayken sırtüstü yatarak veya ters takla atarak yapılan vuruş.',
    detail:
      'İngilizce "bicycle kick" olarak bilinir. Pele, Ronaldo Nazário ve Zlatan Ibrahimović’in unutulmaz röveşataları futbol tarihine geçti. Estetik ve zorluk derecesi yüksek bir vuruştur.',
  },
]
