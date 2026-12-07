export const kondisyonParts5 = [
  {
    id: 'donemleme',
    title: 'Dönemleme: Yıllık Plan',
    kicker: 'Makro · Mezo · Mikro',
    intro:
      'Antrenman bir yığın değil, bir takvimdir. Yıl, hedefe göre bloklara ayrılır.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Dönemleme, antrenmanı zaman içinde planlamaktır. Üç katmanı vardır: makro döngü (yıl veya sezon), mezo döngü (4-8 hafta) ve mikro döngü (hafta). Her katman, bir üstteki hedefe hizmet eder. Plansız antrenman, rastgele birikim üretir; dönemleme, birikimi zirveye yönlendirir.',
          'Hazırlık dönemi, genel fiziksel kapasiteyi kurar. Hacim yüksek, yoğunluk düşüktür. Bu dönemde hareket kalitesi, kardiyo tabanı ve kas dayanıklılığı geliştirilir. Acele edip yoğunluğa erken geçmek, sakatlık riskini artırır. Temel ne kadar sağlamsa, zirve o kadar yüksek olur.',
          'Yarışma dönemi, yoğunluğu artırıp hacmi düşürür. Amaç, performansı maç gününe taşımaktır. Bu dönemde teknik ve taktik ağırlık kazanır, kondisyon korunur. Yeni beceri öğrenmek için yanlış zamandır; öğrenilen pekiştirilir.',
          'Geçiş dönemi, aktif dinlenmedir. Hacim ve yoğunluk düşer, farklı aktiviteler denenir. Amaç, fiziksel ve zihinsel tazelenmedir. Tamamen hareketsiz kalmak da yanlıştır; hafif hareket, toparlanmayı hızlandırır.',
          'Aşırı yüklenme (overreaching) ile aşırı antrenman (overtraining) farklıdır. İlki kısa süreli ve planlıdır, süper telafi getirir. İkincisi kronik ve plansızdır, performansı aylarca düşürür. Belirtiler: uyku bozukluğu, iştah kaybı, dinlenme nabzında artış, motivasyon çöküşü. Bu işaretler, planı gevşetmek için davettir.',
        ],
      },
      {
        type: 'table',
        title: 'Yıllık döngü',
        columns: [
          { key: 'donem', label: 'Dönem' },
          { key: 'hacim', label: 'Hacim' },
          { key: 'yogunluk', label: 'Yoğunluk' },
          { key: 'odak', label: 'Odak' },
        ],
        rows: [
          { donem: 'Hazırlık', hacim: 'Yüksek', yogunluk: 'Düşük-orta', odak: 'Temel kapasite' },
          { donem: 'Özel hazırlık', hacim: 'Orta', yogunluk: 'Yüksek', odak: 'Spesifik güç' },
          { donem: 'Yarışma', hacim: 'Düşük', yogunluk: 'Çok yüksek', odak: 'Performans' },
          { donem: 'Geçiş', hacim: 'Çok düşük', yogunluk: 'Çok düşük', odak: 'Toparlanma' },
        ],
        note: 'Hacim ve yoğunluk aynı anda artmaz; biri artarken diğeri düşer.',
      },
    ],
  },

  {
    id: 'mobilite',
    title: 'Mobilite ve Hareket Açıklığı',
    kicker: 'Eklem · Doku · Kontrol',
    intro:
      'Esneklik pasif, mobilite aktiftir. Amaç, ulaşılabilen açıklığı kuvvetle kullanabilmektir.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Hareket açıklığı üç bileşenden oluşur: eklem yapısı, doku esnekliği ve sinir sistemi kontrolü. Eklem yapısı değiştirilemez; doku ve kontrol geliştirilebilir. Bu yüzden mobilite çalışması, germe kadar kuvvet ve kontrol de içerir.',
          'Statik germe, belirli bir açıklıkta beklemektir. Kas gevşer ama kuvvet üretmez. Antrenman öncesi uzun statik germe, gücü geçici olarak düşürebilir. Antrenman sonrası veya ayrı seansta yapılması daha uygundur.',
          'Dinamik mobilite, hareket hâlinde açıklık kazanmadır. Bacak salınımı, kalça çevirme, omuz rotasyonu. Isınmanın parçasıdır ve performansı düşürmez. Kontrollü ve artan genlikte yapılır; savurgan hareket sakatlık üretir.',
          'Aktif mobilite, açıklığı kas kuvvetiyle tutmaktır. Örnek: bacağı yukarı kaldırıp beklemek, kolları arkada birleştirmek. Bu, sinir sistemine yeni açıklığın güvenli olduğunu öğretir. Pasif açıklık, aktif kontrol olmadan işe yaramaz.',
          'Mobilite rutini kısa ve düzenli olmalıdır. Günde 10 dakika, haftada bir 60 dakikadan daha etkilidir. Hedef eklemler: kalça, ayak bileği, göğüs omurgası ve omuz. Bu dört bölge, çoğu hareket kısıtının kaynağıdır. Ağrı varsa, germe değil değerlendirme gerekir.',
        ],
      },
      {
        type: 'cards',
        title: 'Dört tür',
        columns: 2,
        items: [
          { icon: 'RotateCcw', title: 'Statik', body: 'Bekleme. Gevşetir, kuvvet üretmez. Antrenman sonrası.' },
          { icon: 'Activity', title: 'Dinamik', body: 'Hareket hâlinde. Isınma için ideal.' },
          { icon: 'Target', title: 'Aktif', body: 'Kuvvetle tut. Sinir sistemi güveni.' },
          { icon: 'Shield', title: 'Kontrol', body: 'Açıklığı kullanabilmek. Asıl hedef.' },
        ],
      },
    ],
  },

  {
    id: 'core-ve-rotasyon',
    title: 'Core ve Rotasyon Kuvveti',
    kicker: 'Anti-rotasyon · Transfer · Denge',
    intro:
      'Core, karın kası değil, gövde kontrolüdür. Görev, kuvveti bacaktan kola aktarmaktır.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Core, gövdeyi çevreleyen kas sistemidir: karın, oblik, sırt ekstansörleri, kalça ve diyafram. Görevi hareket üretmek değil, omurgayı korumak ve kuvvet aktarmaktır. Karın kası görünümü, core işlevinin göstergesi değildir.',
          'Anti-ekstansiyon, gövdenin geriye bükülmesini engellemektir. Plank ve ab wheel bu kategoridedir. Anti-rotasyon, gövdenin dönmesini engellemektir. Pallof press ve tek kollu taşıma bu gruptadır. Anti-lateral fleksiyon, yana eğilmeyi engeller; suitcase carry örnektir.',
          'Rotasyon kuvveti, gövdenin kontrollü dönüşüdür. Yumruk, tekme ve atışta güç, kalçadan gövdeye ve kola aktarılır. Bu zincir kopuksa, kol tek başına güç üretmeye çalışır ve sakatlanır. Rotasyon, kuvvetin iletim hattıdır.',
          'Nefes ve basınç, core kontrolünün temelidir. Ağır kaldırmada karın içi basınç, omurgayı stabilize eder. Nefesi tutmak değil, basıncı kurup kontrollü vermek gerekir. Yanlış nefes, bel sakatlığının sık nedenidir.',
          'Core antrenmanı, hareketlere entegre edilmelidir. İzole mekik yerine, squat ve deadlift sırasında gövde kontrolü; tek kollu taşıma; tek bacak çalışmaları. Core, salonda 10 dakika değil, her harekette çalışan bir sistemdir.',
        ],
      },
      {
        type: 'table',
        title: 'Core kategorileri',
        columns: [
          { key: 'kategori', label: 'Kategori' },
          { key: 'amac', label: 'Amaç' },
          { key: 'ornek', label: 'Örnek' },
        ],
        rows: [
          { kategori: 'Anti-ekstansiyon', amac: 'Geriye bükülmeyi engelle', ornek: 'Plank, ab wheel' },
          { kategori: 'Anti-rotasyon', amac: 'Dönmeyi engelle', ornek: 'Pallof press' },
          { kategori: 'Anti-lateral', amac: 'Yana eğilmeyi engelle', ornek: 'Suitcase carry' },
          { kategori: 'Rotasyon', amac: 'Kontrollü dönüş', ornek: 'Wood chop, atış' },
        ],
        note: 'Core, güç aktarım hattıdır; görünüm değil işlev ölçülür.',
      },
    ],
  },

  {
    id: 'pliometrik',
    title: 'Pliometrik ve Sıçrama',
    kicker: 'SSC · Temas · Zemin',
    intro:
      'Pliometrik, kasın hızlı gerilip kısalmasıdır. Güç üretir ama yüksek sinir ve eklem yükü ister.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Gerilme-kısalma döngüsü (SSC), kasın önce eksantrik (uzayarak) yüklenip sonra hızla konsantrik (kısalarak) kasılmasıdır. Sıçrama, bu döngünün en saf örneğidir. Döngü ne kadar kısa ve sertse, üretilen güç o kadar yüksektir.',
          'Pliometrik, yüksek sinir sistemi yükü taşır. Haftada 2 seans, 60-80 temas yeterlidir. Yeni başlayan biri için önce temel kuvvet gerekir: squat ve deadlift olmadan pliometrik, eklemleri zorlar. Kuvvet, pliometriğin ön koşuludur.',
          'Zemin sertliği önemlidir. Beton, eklem yükünü artırır; çim veya minder daha güvenlidir. Ayakkabı, darbe emilimini etkiler. Yumuşak zemin, kuvvet kaybettirir; çok sert zemin, sakatlık üretir. Denge, zemin seçiminde de geçerlidir.',
          'Teknik: inişte dizler ayak parmakları yönünde, gövde hafif öne, ses çıkarmadan iniş. Sessiz iniş, iyi darbe emiliminin göstergesidir. Gürültülü iniş, sert eklem ve zayıf kontrol demektir. İniş kalitesi, sıçrama yüksekliğinden önce gelir.',
          'Pliometrik türleri: yerinde sıçrama, kutu sıçraması, derinlik sıçraması, tek bacak sıçrama, yatay sıçrama. Derinlik sıçraması, ileri seviye içindir. Her tür, farklı bir hedefe hizmet eder. Program, hedefe göre seçilir; rastgele eklenmez.',
        ],
      },
      {
        type: 'cards',
        title: 'Dört kural',
        columns: 2,
        items: [
          { icon: 'Zap', title: 'SSC', body: 'Geril, kısal. Kısa temas, yüksek güç.' },
          { icon: 'Dumbbell', title: 'Temel', body: 'Önce kuvvet. Squat/deadlift olmadan zorlama.' },
          { icon: 'Activity', title: 'Temas', body: '60-80 temas/hafta. Fazlası yük.' },
          { icon: 'Wind', title: 'Sessiz iniş', body: 'Darbe emilimi. Gürültü = zayıf kontrol.' },
        ],
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'Aşil ve diz',
        body:
          'Pliometrik, Aşil tendonu ve diz eklemi üzerinde yüksek yük oluşturur. Tendon ağrısı başladığında hacim düşürülmeli, zemin yumuşatılmalıdır. Ağrıyı görmezden gelmek, tendinopati ve uzun süreli ara verilere yol açar. Yük, kademeli artırılır.',
      },
    ],
  },

  {
    id: 'sicak-soguk',
    title: 'Sıcak ve Soğuk Ortamda Antrenman',
    kicker: 'Isı · Nem · Sıvı',
    intro:
      'Vücut, ısıyı yönetmek zorundadır. Sıcak ve soğuk, performansı doğrudan etkiler.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Sıcak ortamda vücut, terleme ve kan akışıyla ısıyı atar. Nem yükseldikçe terleme etkisizleşir; ısı çarpması riski artar. Antrenman, sabah erken veya akşam serinliğinde yapılmalıdır. Öğle güneşi, en riskli zamandır.',
          'Sıvı ve elektrolit, sıcakta kritiktir. Sadece su içmek, sodyum kaybını karşılamaz; hiponatremi riski doğar. Uzun ve yoğun seanslarda elektrolitli içecek gerekir. İdrar rengi, pratik bir gösterge olmaya devam eder.',
          'Isı adaptasyonu 10-14 gün sürer. Kademeli maruz kalma, terleme eşiğini düşürür ve kan hacmini artırır. Ani yoğun seans, adaptasyon değil risk üretir. Adaptasyon, sabırlı tekrarlarla kazanılır.',
          'Soğuk ortamda kas, daha yavaş ısınır ve esneklik azalır. Isınma süresi uzatılmalı, katmanlı giysi kullanılmalıdır. Aşırı giyinmek, terleme ve ıslanma yoluyla ısı kaybına yol açar. Nemli giysi, soğukta en büyük düşmandır.',
          'Soğuk su daldırması, toparlanma aracı olarak popülerdir. Ancak hipertrofi hedefliyorsan, antrenman sonrası hemen soğuk daldırma iltihabı bastırıp adaptasyonu azaltabilir. Kuvvet ve hipertrofi için ılık duş; yarışma toparlanması için soğuk tercih edilebilir.',
        ],
      },
      {
        type: 'table',
        title: 'Ortam yönetimi',
        columns: [
          { key: 'ortam', label: 'Ortam' },
          { key: 'risk', label: 'Risk' },
          { key: 'onlem', label: 'Önlem' },
        ],
        rows: [
          { ortam: 'Sıcak + nem', risk: 'Isı çarpması', onlem: 'Saat seç, elektrolit' },
          { ortam: 'Soğuk', risk: 'Kas yırtığı', onlem: 'Uzun ısınma, katman' },
          { ortam: 'Rüzgâr', risk: 'Hipotermi', onlem: 'Rüzgâr kesici' },
          { ortam: 'Yükseklik', risk: 'Dağ tutması', onlem: 'Kademeli çıkış' },
        ],
        note: 'Adaptasyon 10-14 gün; ani yoğunluk risk üretir.',
      },
    ],
  },

  {
    id: 'kadin-sporcu',
    title: 'Kadın Sporcu Fizyolojisi',
    kicker: 'Döngü · Kemik · Performans',
    intro:
      'Kadın sporcu, küçük erkek değildir. Hormonal döngü, antrenmanı ve beslenmeyi etkiler.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Menstrüel döngü, performansı bireysel olarak etkiler. Bazı sporcular foliküler fazda daha güçlü, bazıları luteal fazda daha dayanıklı hisseder. Genel bir kural yoktur; kişisel takip gerekir. Döngüyü bahane değil, veri olarak kullanmak doğrudur.',
          'Demir eksikliği, kadın sporcularda yaygındır ve performansı düşürür. Yorgunluk, nefes darlığı ve soğuk intoleransı belirtilerdir. Düzenli kan değerleri kontrolü, özellikle yoğun dayanıklılık sporcularında önemlidir. Takviye, hekim önerisiyle alınır.',
          'Kemik sağlığı, östrojenle yakından ilişkilidir. Düşük enerji mevcudiyeti (RED-S), adet düzensizliği ve kemik kaybına yol açar. Aşırı kilo kesimi, uzun vadede stres kırıkları ve osteoporoz riskini artırır. Enerji yeterliliği, performans kadar sağlık meselesidir.',
          'Kuvvet antrenmanı, kadınlarda da aynı prensiplerle çalışır. Kas, uyarana aynı şekilde yanıt verir; korkulan "aşırı kaslanma" hormonal olarak zordur. Kuvvet, kemik yoğunluğunu korur ve sakatlığı azaltır. Ağırlık, kadın sporcu için de temeldir.',
          'Gebelik ve doğum sonrası dönüş, hekim gözetiminde planlanır. Pelvik taban egzersizleri, karın ayrışması (diastasis recti) değerlendirmesi ve kademeli yüklenme gerekir. Acele dönüş, uzun vadeli sorun üretir. Bu dönem, sabır ve uzmanlık ister.',
        ],
      },
      {
        type: 'cards',
        title: 'Dört odak',
        columns: 2,
        items: [
          { icon: 'Calendar', title: 'Döngü', body: 'Kişisel takip. Genel kural yok.' },
          { icon: 'Droplets', title: 'Demir', body: 'Yorgunlukta kontrol. Hekim önerisi.' },
          { icon: 'Dumbbell', title: 'Kemik', body: 'Kuvvet + enerji yeterliliği. RED-S riski.' },
          { icon: 'HeartPulse', title: 'Pelvik taban', body: 'Doğum sonrası kademeli dönüş.' },
        ],
      },
    ],
  },

  {
    id: 'master-sporcu',
    title: '40 Yaş Sonrası Antrenman',
    kicker: 'Sarkopeni · Eklem · Toparlanma',
    intro:
      'Yaş, antrenmanı bitirmez; kurallarını değiştirir. Toparlanma yavaşlar, kalite öne çıkar.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Sarkopeni, yaşla kas kütlesi kaybıdır. 30 yaşından sonra yılda yaklaşık yüzde 3-8 azalma görülebilir. Direnç antrenmanı, bu kaybı yavaşlatan en etkili araçtır. 60 yaşında başlayan biri bile belirgin güç kazanabilir. Kas, yaştan bağımsız olarak uyarana yanıt verir.',
          'Toparlanma süresi uzar. Genç bir sporcunun 48 saatte toparlandığı seansa, 50 yaşındaki sporcu 72 saat ihtiyaç duyabilir. Aynı hacmi zorlamak, kronik yorgunluk ve sakatlık üretir. Hacim değil, kalite ve sıklık ayarlanır.',
          'Eklem sağlığı, öncelik kazanır. Ağırlık kadar hareket açıklığı ve kontrol önemlidir. Isınma süresi uzatılır, egzoz hareketleri (izole) eklenir. Ağrılı hareketler yerine alternatifleri seçilir. Mükemmel hareket, ağrılı hareketten iyidir.',
          'Protein ihtiyacı artar. Yaşlı kas, proteine daha az duyarlıdır (anabolik direnç). Öğün başına 30-40 g protein ve günlük 1,6-2,0 g/kg hedeflenir. D vitamini ve kalsiyum, kemik sağlığı için kritiktir. Beslenme, antrenmanın ayrılmaz parçasıdır.',
          'Kardiyo, kalp sağlığı için vazgeçilmezdir. Bölge 2 çalışması, mitokondri ve damar sağlığını korur. Denge ve mobilite çalışmaları, düşme riskini azaltır. Yaşlılıkta en büyük risk, düşme ve kırıktır; denge antrenmanı bunu doğrudan azaltır.',
        ],
      },
      {
        type: 'table',
        title: 'Yaşla değişen',
        columns: [
          { key: 'parametre', label: 'Parametre' },
          { key: 'degisim', label: 'Değişim' },
          { key: 'uyarlama', label: 'Uyarlama' },
        ],
        rows: [
          { parametre: 'Kas kütlesi', degisim: 'Azalır', uyarlama: 'Direnç antrenmanı' },
          { parametre: 'Toparlanma', degisim: 'Yavaşlar', uyarlama: 'Daha az hacim, daha çok gün' },
          { parametre: 'Protein yanıtı', degisim: 'Düşer', uyarlama: 'Öğün başına 30-40 g' },
          { parametre: 'Denge', degisim: 'Bozulur', uyarlama: 'Tek bacak, mobilite' },
        ],
        note: 'Kas yaştan bağımsız yanıt verir; kural, yükü ve toparlanmayı ayarlamaktır.',
      },
    ],
  },
]
