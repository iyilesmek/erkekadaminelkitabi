const giyim = {
  label: 'Giyim & Kumaş',
  icon: 'Shirt',
  blocks: [
    {
      type: 'prose',
      title: 'Stil, pahalı olmak değildir',
      paragraphs: [
        'Klasik erkek stili; bedene uyan kesim, doğru oran ve bakımlı malzemeden oluşur. Logolu, pahalı ama bedene uymayan bir ceket, sade ama doğru kesilmiş bir takımın yanında zayıf kalır. Önce silüet, sonra kumaş, en son marka gelir.',
        'Bir erkeğin gardırobunda çok sayıda parça değil, birbiriyle uyumlu az sayıda kaliteli parça olmalıdır. Lacivert bir takım, beyaz bir gömlek, iyi bir deri ayakkabı ve doğru bir kemer; onlarca kombinasyon üretir.',
      ],
    },
    {
      type: 'table',
      title: 'Takım elbise kesimleri',
      intro: 'Kesim, vücut tipine ve kullanım amacına göre seçilir. Aynı beden farklı kesimlerde tamamen farklı görünür.',
      columns: [
        { key: 'kesim', label: 'Kesim' },
        { key: 'siluet', label: 'Silüet' },
        { key: 'uygun', label: 'Kime uygun' },
        { key: 'kullanim', label: 'Kullanım' },
      ],
      rows: [
        { kesim: 'İngiliz (British)', siluet: 'Yapılı omuz, bel çizgisi belirgin', uygun: 'Geniş omuz, ince bel', kullanim: 'Resmî, düğün, iş' },
        { kesim: 'İtalyan (Italian)', siluet: 'Yumuşak omuz, kısa ceket', uygun: 'İnce–orta yapı', kullanim: 'Yaz, davet, smart casual' },
        { kesim: 'Amerikan (Sack)', siluet: 'Düz, bol, doğal omuz', uygun: 'Geniş yapı, rahat kullanım', kullanim: 'Günlük ofis' },
        { kesim: 'Slim fit', siluet: 'Vücuda yakın', uygun: 'İnce yapı', kullanim: 'Modern iş, davet' },
        { kesim: 'Regular fit', siluet: 'Klasik, hafif bol', uygun: 'Çoğu vücut tipi', kullanim: 'Günlük, seyahat' },
        { kesim: 'Double-breasted', siluet: 'Çift sıra düğme, geniş', uygun: 'Uzun boy, geniş omuz', kullanim: 'Resmî, güçlü duruş' },
      ],
      note: 'Ceket omuz dikişi omzun bittiği yerde olmalı; kol boyu bilek kemiğini hafifçe geçmeli. Pantolon paçası ayakkabıya hafifçe değmeli (slight break).',
    },
    {
      type: 'cards',
      title: 'Kumaş bilgisi',
      columns: 2,
      items: [
        { icon: 'Layers', title: 'Yün', subtitle: 'Takımın temeli', body: 'Serin tutar, nemi emer, şeklini korur. İnce yün (Super 100s–130s) yıl boyu; kalın yün kış için. Merinos yumuşak ve nefes alır. Yün-polyester karışım dayanıklıdır ama doğal doku ve terleme konforu azalır.' },
        { icon: 'Wind', title: 'Pamuk', subtitle: 'Gömlek ve günlük', body: 'Nefes alır, cilt dostudur, kolay kırışır. Gömlekte 2 kat iplik (two-ply) kalite göstergesidir. Oxford dokusu günlük, poplin resmî, twill dayanıklıdır.' },
        { icon: 'Sparkles', title: 'İpek', subtitle: 'Kravat ve astar', body: 'Parlak, hafif ve sıcak tutar. Kravatta ipek, düğümün düzgün durmasını sağlar. Sentetik ipek görünümlü kravatlar düğümde kayar ve ışıkta plastik parlar.' },
        { icon: 'Droplets', title: 'Keten', subtitle: 'Yaz', body: 'Serin tutar, kırışması doğaldır. Keten-pamuk karışımı daha az kırışır. Yazlık ceket ve gömlekte tercih edilir; resmî akşam davetlerinde uygun değildir.' },
        { icon: 'Shield', title: 'Deri', subtitle: 'Ayakkabı ve kemer', body: 'Tam dane (full-grain) deri en dayanıklıdır. Vegan deri kısa ömürlüdür. Deri ayakkabıda Goodyear dikiş, taban değişimine imkân verir.' },
        { icon: 'Thermometer', title: 'Kaşmir & yün karışım', subtitle: 'Katman', body: 'Kaşmir hafif ve sıcaktır; yünle karışım dayanıklılığı artırır. Triko ve atkıda tercih edilir. %100 kaşmir yumuşaktır ama çabuk yıpranır.' },
      ],
    },
    {
      type: 'cards',
      title: 'Uyum ve katman',
      columns: 2,
      items: [
        { icon: 'Footprints', title: 'Ayakkabı–kemer uyumu', body: 'Klasik kural: kemer rengi ayakkabı rengiyle uyumlu olmalı. Siyah ayakkabı–siyah kemer; kahverengi ayakkabı–kahverengi kemer. Gümüş aksesuar–siyah, altın aksesuar–kahverengi tonlarıyla daha uyumludur. Kemer tokası sade olmalı.' },
        { icon: 'Layers', title: 'Katmanlı giyim', body: 'Katman üç seviyeden oluşur: iç (gömlek/tişört), orta (triko/yelek), dış (ceket/palto). Her katman bir sonrakinden farklı doku ve tonda olursa derinlik oluşur. En dış katman en koyu, iç katman en açık ton olabilir.' },
        { icon: 'Ruler', title: 'Oran ve proporsiyon', body: 'Vücut uzunsa daha uzun ceket ve geniş pantolon; kısa boyda daha kısa ceket ve yüksek bel tercih edilir. Desenli parçayı tek tut: çizgili gömlek + düz takım. Çizgili takım + düz gömlek.' },
        { icon: 'Watch', title: 'Aksesuar dengesi', body: 'Aynı anda birden fazla iddialı parça kullanma. Saat, kemer ve ayakkabı metal tonları uyumlu olsun. Yüzük ve kolye gibi parçalar sade tutulmalı; iş ortamında dikkat dağıtmamalı.' },
      ],
    },
    {
      type: 'cards',
      title: 'Bakım',
      columns: 2,
      items: [
        { icon: 'Shirt', title: 'Kumaş bakımı', body: 'Yün takımı her giyimden sonra 24 saat dinlendir; nemi atsın. Kuru temizlemeyi seyrek kullan, çünkü solvent elyafı yorar. Gömleği ılık ve ters yıkayın, düşük ısıda ütüleyin. Keteni nemli ütüle.' },
        { icon: 'Footprints', title: 'Deri bakımı', body: 'Deri ayakkabıyı giydikten sonra fırçala, nemli bezle sil, kurumaya bırak. Ayda bir deri kremi, sezon başında su itici sprey. Ayakkabı kalıbı (shoe tree) şeklini korur. Islak ayakkabıyı radyatörde kurutma.' },
        { icon: 'Scissors', title: 'Küçük tamir', body: 'Düğme, paça ve astar tamirini erteleme. Terziye verilecek küçük işler, parçanın ömrünü uzatır. Ceket düğmesi gevşediyse, düşmeden önce sık.' },
        { icon: 'Bookmark', title: 'Saklama', body: 'Takımı askıya as, omuz genişliği uygun olsun. Trikoyu katla, asma. Ayakkabıları serin ve kuru yerde sakla. Güve için sedir ağacı veya lavanta kullan.' },
      ],
    },
  ],
}

const saat = {
  label: 'Saat Kültürü',
  icon: 'Watch',
  blocks: [
    {
      type: 'cards',
      title: 'Mekanizma türleri',
      intro: 'Saat seçimi, mekanizma bilgisiyle başlar. Her mekanizma farklı bir karakter ve bakım profili sunar.',
      columns: 2,
      items: [
        {
          icon: 'RotateCcw',
          title: 'Mekanik (otomatik)',
          subtitle: 'Zemberek + rotor',
          body: 'Kol hareketiyle kurulan yay, enerjiyi dişlilere aktarır. Saniye ibresi akıcı hareket eder (tick yok). Bakım aralığı genellikle 4–7 yıldır. Hassastır; manyetik alan, darbe ve suya karşı dikkat ister. Ruhu ve zanaatı temsil eder.',
          bullets: ['Akıcı saniye', '4–7 yıl bakım', 'Manyetik alana dikkat'],
        },
        {
          icon: 'Zap',
          title: 'Kuvars (quartz)',
          subtitle: 'Pil + kristal',
          body: 'Kuvars kristalinin titreşimiyle çalışır. Çok hassas, dayanıklı ve ucuzdur. Pili 2–3 yılda bir değişir. Saniye ibresi tik atar. Günlük kullanım ve spor saatlerinde pratiktir; koleksiyon değeri genellikle düşüktür.',
          bullets: ['Yüksek hassasiyet', 'Pil 2–3 yıl', 'Az bakım'],
        },
        {
          icon: 'Sparkles',
          title: 'Elle kurmalı',
          subtitle: 'Klasik mekanik',
          body: 'Her gün kurulması gerekir. İnce kasalı klasik saatlerde ve vintage parçalarda yaygındır. Kurma ritüeli, saati sahibine bağlar; ancak düzenli disiplin ister.',
          bullets: ['Günlük kurma', 'İnce kasa', 'Vintage karakter'],
        },
        {
          icon: 'Activity',
          title: 'Bahar (spring drive)',
          subtitle: 'Hibrit',
          body: 'Yay enerjisiyle çalışır, kuvarsla düzenlenir. Saniye ibresi neredeyse akıcıdır. Yüksek hassasiyet ile mekanik ruhu birleştirir; bakım maliyeti yüksektir.',
          bullets: ['Hibrit', 'Akıcı saniye', 'Yüksek maliyet'],
        },
      ],
    },
    {
      type: 'table',
      title: 'Saat türleri ve kullanım',
      columns: [
        { key: 'tur', label: 'Tür' },
        { key: 'ozellik', label: 'Ayırt edici özellik' },
        { key: 'kullanim', label: 'Kullanım' },
        { key: 'not', label: 'Not' },
      ],
      rows: [
        { tur: 'Diver', ozellik: 'Döner bezel, 200 m+ su direnci, gece okunabilirlik', kullanim: 'Günlük, spor, deniz', not: 'Bezel dalış süresini takip eder; tek yönlü olması güvenlik içindir.' },
        { tur: 'Field', ozellik: 'Sade kadran, 24 saat göstergesi, kayış', kullanim: 'Günlük, doğa, askerî esin', not: 'Okunabilirlik ön plandadır; gösterişsizdir.' },
        { tur: 'Chronograph', ozellik: 'Kronometre, alt kadranlar, pusher', kullanim: 'Spor, yarış, klasik', not: 'Saniye ölçer; otomatik chronograph bakımı pahalıdır.' },
        { tur: 'Dress', ozellik: 'İnce kasa, sade kadran, deri kayış', kullanim: 'Takım elbise, resmî', not: '36–40 mm idealdir; kalın spor saat takımla uyumsuzdur.' },
        { tur: 'GMT', ozellik: 'İkinci saat dilimi', kullanim: 'Seyahat, iş', not: '24 saat ibresi veya bezel ile ikinci dilim izlenir.' },
        { tur: 'Pilot', ozellik: 'Büyük kadran, manyetik koruma', kullanim: 'Günlük, havacılık esin', not: 'Büyük kasa küçük bilekte orantısız durabilir.' },
      ],
    },
    {
      type: 'table',
      title: 'Bütçeye göre koleksiyon rehberi',
      intro: 'Koleksiyon, pahalı olmak zorunda değildir; üç işlevi kapsayan az sayıda saat yeterlidir.',
      columns: [
        { key: 'butce', label: 'Bütçe bandı' },
        { key: 'ilk', label: 'İlk saat' },
        { key: 'ikinci', label: 'İkinci saat' },
        { key: 'ucuncu', label: 'Üçüncü saat' },
      ],
      rows: [
        { butce: 'Giriş', ilk: 'Kuvars field veya diver', ikinci: 'Sade dress kuvars', ucuncu: 'Günlük spor' },
        { butce: 'Orta', ilk: 'Otomatik diver', ikinci: 'İnce dress otomatik', ucuncu: 'Chronograph veya GMT' },
        { butce: 'Üst', ilk: 'İsviçre otomatik diver', ikinci: 'Prestij dress', ucuncu: 'Koleksiyon parçası' },
        { butce: 'Koleksiyon', ilk: 'İkonik diver', ikinci: 'Vintage veya sınırlı üretim', ucuncu: 'Komplikasyonlu parça' },
      ],
      note: 'İlk saatini alırken servis ağı, yedek parça ve garanti süresini araştır. Moda markalarının saatleri yerine saat markalarını tercih et.',
    },
    {
      type: 'cards',
      title: 'Saat bakımı',
      columns: 3,
      items: [
        { icon: 'Droplets', title: 'Su direnci', body: '30 m günlük sıçramaya, 100 m yüzmeye, 200 m+ dalışa uygundur. Contalar yaşlandıkça su geçirir; 2–3 yılda bir kontrol ettir. Sıcak duş ve saunada çıkarma.' },
        { icon: 'RotateCcw', title: 'Kurma ve ayar', body: 'Otomatik saati 8 saatten fazla kullanmıyorsan kur. Tarih ayarını saat 21:00–03:00 arasında yapma; dişliye zarar verebilir.' },
        { icon: 'Shield', title: 'Manyetik alan', body: 'Hoparlör, mıknatıs, bazı telefon kılıfları ve MRI cihazları mekanik saati etkiler. Hassasiyet bozulursa demagnetizasyon gerekir.' },
      ],
    },
  ],
}

const bakim = {
  label: 'Kişisel Bakım',
  icon: 'Scissors',
  blocks: [
    {
      type: 'table',
      title: 'Yüz tipine göre saç ve sakal',
      intro: 'Ayna karşısında denge: yüzün en geniş bölgesini dengelemek için saç ve sakal hacmi kullanılır.',
      columns: [
        { key: 'yuz', label: 'Yüz tipi' },
        { key: 'sac', label: 'Saç' },
        { key: 'sakal', label: 'Sakal' },
        { key: 'kacin', label: 'Kaçın' },
      ],
      rows: [
        { yuz: 'Oval', sac: 'Çoğu kesim uyar', sakal: 'Kısa–orta sakal dengeli', kacin: 'Aşırı hacimli, yüzü kapatan stiller' },
        { yuz: 'Yuvarlak', sac: 'Üstte hacim, yanlarda kısa', sakal: 'Çene hattını uzatan kısa sakal', kacin: 'Yanları hacimli, yuvarlak kesim' },
        { yuz: 'Kare', sac: 'Yumuşak geçişli kesim', sakal: 'Kısa, bakımlı sakal', kacin: 'Sert geometrik çizgiler' },
        { yuz: 'Uzun', sac: 'Yanlarda hacim, üstte kontrollü', sakal: 'Orta–uzun sakal yüzü kısaltır', kacin: 'Tepede aşırı yükseklik' },
        { yuz: 'Kalp', sac: 'Alın bölgesinde denge', sakal: 'Çene bölgesinde dolgunluk', kacin: 'Alnı daha da açan kesimler' },
        { yuz: 'Üçgen', sac: 'Üstte hacim, yanlarda kısa', sakal: 'Seyrek/uzun sakal dengeleyebilir', kacin: 'Çeneyi genişleten sakal' },
      ],
      note: 'Bu tablo bir başlangıçtır; saç yoğunluğu, sakal çıkış yönü ve kulak şekli de belirleyicidir. İyi bir berber, yüzüne göre kesim önerir.',
    },
    {
      type: 'cards',
      title: 'Cilt ve sakal bakımı',
      columns: 2,
      items: [
        { icon: 'Droplets', title: 'Temel cilt rutini', body: 'Sabah: nazik temizleyici, nemlendirici, güneş koruyucu. Akşam: temizleyici, nemlendirici. Haftada 1–2 kez peeling. Cilt tipine uygun ürün seç; sabun ve sıcak su cildi kurutur.' },
        { icon: 'Scissors', title: 'Sakal bakımı', body: 'Sakalı nemli kes; kuru sakal elektrikli makinede çekilir. Uzun sakalda tarak ve sakal yağı kullan. Boyun çizgisini iki parmak üstte tut. Her kesimden sonra makineyi temizle.' },
        { icon: 'Shield', title: 'Tıraş', body: 'Sıcak havlu ile sakalı yumuşat, tıraş köpüğü kullan. Jilet yönünü sakal çıkış yönüne göre uygula. Tıraş sonrası alkolsüz balsam kullan. Kesiklerde temiz bir bezle baskı uygula.' },
        { icon: 'Sparkles', title: 'Tırnak ve genel bakım', body: 'Tırnakları düzenli kes, törpüle. Kulak ve burun kıllarını hijyenik biçimde temizle. Ter kokusu için günlük duş ve pamuklu iç çamaşırı. Parfümü temiz cilde uygula.' },
      ],
    },
    {
      type: 'cards',
      title: 'Parfüm notaları',
      intro: 'Koku üç katmandan oluşur: üst, kalp ve dip notalar. Üst nota ilk dakikalarda uçar; dip nota saatlerce kalır.',
      columns: 2,
      items: [
        { icon: 'Wind', title: 'Fujer / aromatik', subtitle: 'Ferah ve klasik', body: 'Lavanta, adaçayı, bergamot ve meşe yosunu. Geleneksel erkek parfümlerinin temeli. Günlük ve ofis için güvenli. Örnek karakter: temiz, sabunsu, maskülen.' },
        { icon: 'Flame', title: 'Odunsu', subtitle: 'Sıcak ve derin', body: 'Sandal ağacı, sedir, vetiver, paçuli. Sonbahar-kış ve akşam kullanımına uygun. Yaşla ve olgunlukla ilişkilendirilir; ağır dozda bunaltıcı olabilir.' },
        { icon: 'Sparkles', title: 'Oryantal / amber', subtitle: 'Yoğun ve kalıcı', body: 'Amber, vanilya, tütsü, baharat. Kalıcılığı yüksektir; az miktar yeterlidir. Akşam ve özel günler için. Sıcak havada ağır kaçabilir.' },
        { icon: 'Coffee', title: 'Gurme', subtitle: 'Tatlı ve yenilebilir', body: 'Vanilya, tonka, kakao, kahve. Son yıllarda popüler. Günlük kullanımda doz önemlidir; fazlası yapay algılanabilir.' },
        { icon: 'Droplets', title: 'Ferah / sucul', subtitle: 'Yaz ve spor', body: 'Deniz notaları, narenciye, yeşil yapraklar. Yaz ve gündüz için ideal. Kalıcılığı genellikle düşüktür; yenilemek gerekir.' },
        { icon: 'Mountain', title: 'Yeşil / otlar', subtitle: 'Doğal ve sade', body: 'Çim, vetiver, adaçayı, galbanum. Doğa temasını sevenler için. Ofiste rahatsız etmeyen, temiz bir profil.' },
      ],
    },
    {
      type: 'callout',
      tone: 'info',
      title: 'Parfüm kullanma',
      body: 'Kokusuz, temiz cilde nabız noktalarına (boyun, bilek) 2–3 fıs uygula. Ovalama; koku moleküllerini kırar. Parfümü giysiye değil cilde sık. Aynı anda birden fazla koku kullanma. Güneşe maruz kalan cilde parfüm sıkma.',
    },
  ],
}

export default {
  lead:
    'Takım elbise kesimlerinden kumaş bilgisine, ayakkabı-kemer uyumundan mekanik saat kültürüne, yüz tipine göre saç-sakaldan parfüm notalarına kadar klasik erkek stilinin temelleri.',
  blocks: [
    {
      type: 'stats',
      items: [
        { value: '6', label: 'takım kesimi' },
        { value: '6', label: 'saat türü' },
        { value: '6', label: 'koku ailesi' },
        { value: '3', label: 'ana bölüm' },
      ],
    },
    {
      type: 'callout',
      tone: 'info',
      title: 'Silüet önce gelir',
      body: 'Bir parça bedene uymuyorsa markası ne olursa olsun iyi görünmez. Terziye 20 dakikada yaptıracağın küçük düzeltmeler, yüzlerce liralık yeni kıyafetten daha büyük fark yaratır.',
    },
    {
      type: 'tabs',
      title: 'Stil · Saat · Bakım',
      tabs: [giyim, saat, bakim],
    },
    {
      type: 'gallery',
      title: 'Klasik detaylar',
      intro: 'Kesim, mekanizma ve bakımın gerçek örnekleri.',
      items: [
        { slug: 'takim-elbise', caption: 'Takım elbise', note: 'Omuz dikişi ve kol boyu belirleyicidir.', wide: true },
        { slug: 'saat', caption: 'Mekanik saat', note: 'Zemberek, rotor ve dişliler.' },
        { slug: 'parfum', caption: 'Parfüm', note: 'Üst, kalp ve dip notalar.' },
        { slug: 'berber', caption: 'Berber', note: 'Yüz tipine göre kesim ve sakal.' },
      ],
    },
    {
      type: 'checklist',
      title: 'Temel gardırop',
      intro: 'Az parçayla çok kombinasyon. İşaretlemeler tarayıcında saklanır.',
      storageKey: 'gardirob',
      groups: [
        { label: 'Üst', items: ['Lacivert takım', 'Beyaz gömlek (2)', 'Açık mavi gömlek', 'Gri pantolon', 'Koyu kot', 'Nötr triko'] },
        { label: 'Dış', items: ['Klasik trençkot', 'Deri ceket veya bomber', 'Kışlık palto'] },
        { label: 'Ayakkabı', items: ['Siyah deri oxford', 'Kahverengi deri loafer', 'Günlük beyaz sneaker'] },
        { label: 'Aksesuar', items: ['Siyah kemer', 'Kahverengi kemer', 'Sade saat', 'Kravat (2)', 'Atkı'] },
      ],
    },
  ],
}
