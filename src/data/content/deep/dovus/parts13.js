export const swordsParts13 = [
  {
    id: 'brans-atlasi',
    title: 'Branş Atlası: Beş Disiplinin Kimlik Kartı',
    kicker: 'Boks · Kickboks · Muay Thai · Tekvando · MMA',
    intro:
      'Aynı ringde gibi görünseler de beş branş farklı kurallar, farklı mesafeler ve farklı beden dilleri üzerine kuruludur. Bu atlas, her disiplini tek bakışta tanıman için hazırlandı.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Bir dövüş sporuna başlamadan önce sorulması gereken ilk soru “hangisi en iyi?” değil, “ben hangi mesafede ve hangi kurallarla dövüşmek istiyorum?” olmalıdır. Boks yumruk mesafesini, Muay Thai klinç ve sekiz uzuv mantığını, tekvando ayak hızını, kickboks yumruk-tekme bileşimini, MMA ise bunların tamamını ve yer oyununu bir araya getirir.',
          'Aşağıdaki sekmelerde her branşın kural özü, imza teknikleri, antrenman profili ve kime uygun olduğu özetlenir. Bu bir sıralama değildir; hiçbir branş diğerinden “üstün” değildir. Üstünlük, dövüşçünün kendi disiplininde ne kadar derinleştiği ve kuralları ne kadar iyi okuduğuyla ilgilidir.',
        ],
      },
      {
        type: 'tabs',
        title: 'Beş branş, beş dünya',
        tabs: [
          {
            label: 'Boks',
            icon: 'Hand',
            blocks: [
              {
                type: 'prose',
                paragraphs: [
                  'Boks, belden yukarıya ve yalnızca yumrukla yapılan vuruşun sanatıdır. Tekme, dirsek, diz, klinç ve yer oyunu yoktur; bu sınırlama, branşı ayak oyunu, mesafe ve üst gövde savunması konusunda son derece derinleştirir. Profesyonel boksta erkeklerde 12, kadınlarda 10 raunt; amatör boksta ise genellikle 3 raunt esastır.',
                  'Boksun gücü sadeliğindedir: jab, cross, hook ve uppercut. Bu dört yumruk, binlerce kombinasyon ve savunma varyasyonu üretir. Ringin dört köşesi, ipleri ve hakem yönetimi; mesafeyi ve ritmi belirleyen görünmez araçlardır.',
                ],
              },
              {
                type: 'cards',
                title: 'Boks kimlik kartı',
                columns: 2,
                items: [
                  { icon: 'Target', title: 'Kural özü', body: 'Yalnızca yumruk; bel altı vuruş yasak; klinç kısa süreli ve hakem kontrollü. Puanlama 10-point must sistemine dayanır.' },
                  { icon: 'Zap', title: 'İmza teknik', body: 'Jab ile mesafe kurma, cross ile güç aktarma, slip-roll ile savunma ve kontra. Ayak oyunu, yumruğun önündedir.' },
                  { icon: 'Timer', title: 'Antrenman profili', body: 'İp, gölge boks, ağır torba, pad work, sparring ve yol koşusu. Hacim yüksek, teknik tekrar sayısı fazladır.' },
                  { icon: 'Users', title: 'Kime uygun', body: 'El-göz koordinasyonu güçlü, sabırlı, mesafe ve ritimle oynamayı seven; tek bir alanda derinleşmek isteyenlere.' },
                ],
              },
              {
                type: 'callout',
                tone: 'info',
                title: 'Boksun görünmez dersi',
                body:
                  'Boks, “vurmak” değil “vurulmadan vurmak” üzerine kuruludur. İyi bir boksör, rakibin menziline girmeden önce onun ağırlığını, nefesini ve hazırlık hareketini okur. Bu okuma becerisi, bütün dövüş branşlarında işe yarar.',
              },
            ],
          },
          {
            label: 'Kickboks',
            icon: 'Footprints',
            blocks: [
              {
                type: 'prose',
                paragraphs: [
                  'Kickboks, boksun yumruk mekaniğine tekmeyi ekler. Kurallar organizasyona göre değişir: Amerikan kickboksta genellikle bel üstü vuruşlar, Japon K-1 kurallarında diz ve bazen klinç, Hollanda ekolünde ise yoğun baskı ve düşük tekme öne çıkar. Direk ve dirsek çoğu profesyonel kickboks kuralında yasaktır.',
                  'Branşın imzası, yumruk-tekme kombinasyonudur: jab-cross ile rakibi meşgul edip low kick veya high kick ile bitirmek. Ayak oyunu ve tekme savunması (check, kaçış, blok) boksunkinden daha geniştir.',
                ],
              },
              {
                type: 'cards',
                title: 'Kickboks kimlik kartı',
                columns: 2,
                items: [
                  { icon: 'Target', title: 'Kural özü', body: 'Yumruk ve tekme; dirsek çoğu kuralda yasak; klinç süresi sınırlı. Maçlar genellikle 3×3 dakika, bazı unvan maçlarında 5×3.' },
                  { icon: 'Zap', title: 'İmza teknik', body: 'Low kick, body kick, high kick, flying knee (K-1), Dutch guard içinde baskı ve kombinasyon.' },
                  { icon: 'Timer', title: 'Antrenman profili', body: 'Pad work, tekme tekrarı, kaval kondisyonu, kuvvet ve interval. Tekme hacmi boksa göre belirgin biçimde yüksektir.' },
                  { icon: 'Users', title: 'Kime uygun', body: 'Hem yumruk hem tekme kullanmak isteyen, agresif tempoyu ve kombinasyon oyununu sevenlere.' },
                ],
              },
              {
                type: 'table',
                title: 'Kickboks ekolleri',
                columns: [
                  { key: 'ekol', label: 'Ekol' },
                  { key: 'ozellik', label: 'Öne çıkan' },
                  { key: 'risk', label: 'Zayıf nokta' },
                ],
                rows: [
                  { ekol: 'Amerikan', ozellik: 'Yumruk ağırlıklı, kontrollü mesafe', risk: 'Düşük tekme ve klinç baskısı' },
                  { ekol: 'Japon / K-1', ozellik: 'Diz, uçan diz, yüksek tempo', risk: 'Klinç ve yer oyunu yok' },
                  { ekol: 'Hollanda', ozellik: 'Baskı, low kick, kombinasyon disiplini', risk: 'Aşırı öne yüklenme' },
                ],
                note: 'Kurallar organizasyona göre değişir; maç öncesi mutlaka o organizasyonun yönetmeliğini oku.',
              },
            ],
          },
          {
            label: 'Muay Thai',
            icon: 'Swords',
            blocks: [
              {
                type: 'prose',
                paragraphs: [
                  'Muay Thai, “sekiz uzvun sanatı” olarak anılır: iki yumruk, iki dirsek, iki diz ve iki tekme. Geleneksel Tayland boksu, rauntları yalnızca vuruş sayısıyla değil, dengeyi bozma, baskı ve hasar üzerinden değerlendirir. Klinç, branşın ayrılmaz parçasıdır; boyun kontrolü, denge kırma ve diz ritmi burada öğrenilir.',
                  'Muay Thai maçları geleneksel olarak 5×3 dakika, ONE Championship gibi modern organizasyonlarda ise 3×3 dakikadır. Wai Kru ve Ram Muay ritüelleri, maç öncesi saygı ve ısınma işlevi görür. Mongkol ve Pra Jiad gibi ekipmanlar kültürel anlam taşır.',
                ],
              },
              {
                type: 'cards',
                title: 'Muay Thai kimlik kartı',
                columns: 2,
                items: [
                  { icon: 'Target', title: 'Kural özü', body: 'Sekiz uzuv serbest; bel altı tekme yasak; klinç ve sweepler serbest. Geleneksel puanlama hasar ve dengeyi öne alır.' },
                  { icon: 'Zap', title: 'İmza teknik', body: 'Teep (itiş tekmesi), roundhouse, dirsek, diz, plum klinç ve denge kırma.' },
                  { icon: 'Timer', title: 'Antrenman profili', body: 'İp, gölge, pad, torba, klinç, sparring ve dayanıklılık. Klinç çalışması branşın kalbidir.' },
                  { icon: 'Users', title: 'Kime uygun', body: 'Yakın mesafeyi, fiziksel teması ve çok yönlü vuruşu seven; sabırla ritim kuranlara.' },
                ],
              },
              {
                type: 'callout',
                tone: 'warning',
                title: 'Klinç güvenliği',
                body:
                  'Klinçte boyun ve omurga zorlanabilir. Isınmadan klinç yapma; boyun köprüsü ve ani bükme hareketlerinden kaçın. Partnerinle çalışırken “bırak” sinyalini önceden belirle ve hakem/antrenör gözetimini ihmal etme.',
              },
            ],
          },
          {
            label: 'Tekvando',
            icon: 'Activity',
            blocks: [
              {
                type: 'prose',
                paragraphs: [
                  'Tekvando, ayak tekniklerini merkeze alan Kore kökenli bir dövüş sanatıdır. Olimpiyat tekvandosu (WT) ile geleneksel ITF tekvandosu arasında teknik, kural ve puanlama farkları vardır. WT müsabakalarında elektronik koruyucu (hogu) kullanılır; puanlar temas bölgesine ve tekme tipine göre verilir.',
                  'Tekvandonun ayırt edici özelliği, hız ve mesafe kontrolüdür. Dairesel tekme (dollyo chagi), yan tekme (yeop chagi), balta tekmesi (naeryo chagi) ve arka tekme (dwi chagi) temel araçlardır. Poomsae (form), kyorugi (müsabaka) ve kırma disiplinleri branşın farklı yüzleridir.',
                ],
              },
              {
                type: 'cards',
                title: 'Tekvando kimlik kartı',
                columns: 2,
                items: [
                  { icon: 'Target', title: 'Kural özü', body: 'Yumruk ve tekme; dirsek, diz ve klinç yasak. Olimpiyat formatı genellikle üç rauntluk en iyi sonuç sistemidir.' },
                  { icon: 'Zap', title: 'İmza teknik', body: 'Dollyo chagi, yeop chagi, naeryo chagi, dwi chagi ve hızlı ayak değiştirme.' },
                  { icon: 'Timer', title: 'Antrenman profili', body: 'Esneklik, tekme hızı, ayak oyunu, poomsae ve elektronik skor taktiği. Patlayıcılık ön plandadır.' },
                  { icon: 'Users', title: 'Kime uygun', body: 'Esnek, hızlı, mesafeyi ayakla yönetmeyi seven; düşük temaslı ve dinamik bir branş arayanlara.' },
                ],
              },
              {
                type: 'table',
                title: 'WT ve ITF arasındaki temel farklar',
                columns: [
                  { key: 'konu', label: 'Konu' },
                  { key: 'wt', label: 'WT / Olimpiyat' },
                  { key: 'itf', label: 'ITF' },
                ],
                rows: [
                  { konu: 'Odak', wt: 'Elektronik skorlu müsabaka', itf: 'Geleneksel teknik ve form' },
                  { konu: 'Koruyucu', wt: 'Hogu, kask, kolluk, kaval koruyucu', itf: 'Eldiven, ayak koruyucu, kask' },
                  { konu: 'Puanlama', wt: 'Elektronik sistem, bölgeye göre puan', itf: 'Hakem puanı, teknik doğruluk' },
                  { konu: 'Form', wt: 'Poomsae', itf: 'Tul' },
                ],
                note: 'İki çatı da tekvandonun parçasıdır; hangisinin size uygun olduğu salonunuzun bağlı olduğu federasyona göre belirlenir.',
              },
            ],
          },
          {
            label: 'MMA',
            icon: 'Shield',
            blocks: [
              {
                type: 'prose',
                paragraphs: [
                  'MMA (karma dövüş sanatları), vuruş, güreş, klinç ve yer oyununu tek bir kural setinde birleştirir. “Dövüş sporlarının ondalık sistemi” gibi çalışır: ayakta başlayan maç, bir takedown ile yere, bir submission denemesiyle yeni bir katmana geçebilir. Bu yüzden MMA, tek bir teknikten çok geçiş becerisi ister.',
                  'Profesyonel MMA’da standart maçlar 3×5 dakika, unvan maçları 5×5 dakikadır. Amatör MMA’da raunt süreleri ve koruyucu ekipman farklıdır. Yer oyununda dirsek, yumruk ve tekme sınırlamaları; ayakta ise diz ve klinç kuralları organizasyona göre değişebilir.',
                ],
              },
              {
                type: 'cards',
                title: 'MMA kimlik kartı',
                columns: 2,
                items: [
                  { icon: 'Target', title: 'Kural özü', body: 'Yumruk, tekme, diz, dirsek, güreş ve submission serbest; göz, kasık ve enseye vuruş yasak. 10-point must sistemi.' },
                  { icon: 'Zap', title: 'İmza teknik', body: 'Double leg, sprawl, klinç duvarı, guard geçişi, armbar, rear-naked choke ve ground-and-pound.' },
                  { icon: 'Timer', title: 'Antrenman profili', body: 'Striking, güreş, BJJ, kuvvet-kondisyon ve sparring. Haftalık yük, tek branştan daha karmaşıktır.' },
                  { icon: 'Users', title: 'Kime uygun', body: 'Çok yönlü gelişmek, farklı mesafelerde oyun kurmak ve problem çözmeyi sevenlere.' },
                ],
              },
              {
                type: 'callout',
                tone: 'info',
                title: 'MMA’nin gerçek sınavı',
                body:
                  'MMA’de en belirleyici beceri, geçiş anıdır: tekme atarken takedown yememek, yumruk atarken klinçe yakalanmamak, yerdeyken ayağa kalkma fırsatını görmek. Teknik listesi ezberlemek değil, katmanlar arasında karar vermek gerekir.',
              },
            ],
          },
        ],
      },
    ],
  },

  {
    id: 'siklet-rehberi',
    title: 'Sıklet Rehberi: Kilo, Limit ve Adalet',
    kicker: '17 boks sıkleti · MMA · Kickboks · Muay Thai · Tekvando',
    intro:
      'Sıklet, dövüş sporlarının en yanlış anlaşılan konusudur. Aynı isim her organizasyonda aynı kilogramı ifade etmez; bu bölüm tabloları ve tartı mantığını açıklar.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Dövüş sporlarında sıklet, güvenli ve adil eşleşmenin temelidir. Ancak her organizasyon kendi limitlerini belirler: bir boks sıkleti ile bir MMA sıkleti aynı ismi taşısa bile farklı kilogramlara denk gelebilir. Ayrıca tartı günü, tartı öncesi su kaybı ve maç günü yeniden hidrasyon kuralları performansı doğrudan etkiler.',
          'Aşağıdaki tablolar yaklaşık üst limitleri gösterir. Pound (lb) değerleri kilograma yuvarlanmıştır; kesin sınırlar için ilgili federasyonun güncel yönetmeliğine bakılmalıdır. Unutma: sıklet, “ideal kilo” değil, güvenli rekabet aralığıdır.',
        ],
      },
      {
        type: 'table',
        title: 'Profesyonel boks: 17 klasik sıklet',
        columns: [
          { key: 'siklet', label: 'Sıklet' },
          { key: 'lb', label: 'Üst limit (lb)' },
          { key: 'kg', label: 'Yaklaşık (kg)' },
        ],
        rows: [
          { siklet: 'Minimum', lb: '105', kg: '47,6' },
          { siklet: 'Light fly', lb: '108', kg: '49,0' },
          { siklet: 'Fly', lb: '112', kg: '50,8' },
          { siklet: 'Super fly', lb: '115', kg: '52,2' },
          { siklet: 'Bantam', lb: '118', kg: '53,5' },
          { siklet: 'Super bantam', lb: '122', kg: '55,3' },
          { siklet: 'Feather', lb: '126', kg: '57,2' },
          { siklet: 'Super feather', lb: '130', kg: '59,0' },
          { siklet: 'Lightweight', lb: '135', kg: '61,2' },
          { siklet: 'Super lightweight', lb: '140', kg: '63,5' },
          { siklet: 'Welterweight', lb: '147', kg: '66,7' },
          { siklet: 'Super welter', lb: '154', kg: '69,9' },
          { siklet: 'Middleweight', lb: '160', kg: '72,6' },
          { siklet: 'Super middle', lb: '168', kg: '76,2' },
          { siklet: 'Light heavyweight', lb: '175', kg: '79,4' },
          { siklet: 'Cruiserweight', lb: '200', kg: '90,7' },
          { siklet: 'Heavyweight', lb: 'Sınırsız', kg: '—' },
        ],
        note: 'WBC ayrıca 224 lb (yaklaşık 101,6 kg) üst limitli “bridgerweight” sıkletini kullanır. Heavyweight’te üst sınır yoktur; alt sınır ilgili komisyonun kurallarına göre değişir.',
      },
      {
        type: 'table',
        title: 'MMA (birleşik kurallar) ve kickboks (GLORY tipi)',
        columns: [
          { key: 'siklet', label: 'Sıklet' },
          { key: 'mma', label: 'MMA üst limiti' },
          { key: 'kick', label: 'Kickboks üst limiti' },
        ],
        rows: [
          { siklet: 'Flyweight', mma: '125 lb / 56,7 kg', kick: '125 lb / 56,7 kg' },
          { siklet: 'Bantamweight', mma: '135 lb / 61,2 kg', kick: '135 lb / 61,2 kg' },
          { siklet: 'Featherweight', mma: '145 lb / 65,8 kg', kick: '145 lb / 65,8 kg' },
          { siklet: 'Lightweight', mma: '155 lb / 70,3 kg', kick: '155 lb / 70,3 kg' },
          { siklet: 'Welterweight', mma: '170 lb / 77,1 kg', kick: '170 lb / 77,1 kg' },
          { siklet: 'Middleweight', mma: '185 lb / 83,9 kg', kick: '185 lb / 83,9 kg' },
          { siklet: 'Light heavyweight', mma: '205 lb / 93,0 kg', kick: '205 lb / 93,0 kg' },
          { siklet: 'Heavyweight', mma: '265 lb / 120,2 kg', kick: 'Sınırsız' },
        ],
        note: 'MMA’de kadın sıkletleri 115, 125 ve 135 lb’dir. Kickboksta K-1 ve WAKO gibi çatılar farklı limitler kullanabilir; tablo GLORY’nin yaygın sıkletlerini esas alır.',
      },
      {
        type: 'table',
        title: 'Muay Thai (ONE tipi) ve olimpiyat tekvandosu',
        columns: [
          { key: 'siklet', label: 'Sıklet' },
          { key: 'mt', label: 'Muay Thai üst limiti' },
          { key: 'tkd', label: 'Tekvando (Olimpiyat)' },
        ],
        rows: [
          { siklet: 'Atom / fly', mt: '115 lb / 52,2 kg · 135 lb / 61,2 kg', tkd: 'Erkek −58 kg · Kadın −49 kg' },
          { siklet: 'Straw / bantam', mt: '125 lb / 56,7 kg · 145 lb / 65,8 kg', tkd: 'Erkek −68 kg · Kadın −57 kg' },
          { siklet: 'Feather / light', mt: '155 lb / 70,3 kg · 170 lb / 77,1 kg', tkd: 'Erkek −80 kg · Kadın −67 kg' },
          { siklet: 'Welter / middle', mt: '185 lb / 83,9 kg · 205 lb / 93,0 kg', tkd: 'Erkek +80 kg · Kadın +67 kg' },
          { siklet: 'Heavy', mt: '265 lb / 120,2 kg', tkd: 'Dünya şampiyonasında ek sıkletler' },
        ],
        note: 'ONE, geleneksel tartı yerine hidrasyon ve kilo kontrolünü birlikte uygular. Tekvando olimpiyat sıkletleri dörter kategoridir; dünya şampiyonasında daha fazla sıklet vardır.',
      },
      {
        type: 'cards',
        title: 'Tartıyı doğru okumak',
        columns: 2,
        items: [
          { icon: 'Scale', title: 'Tartı günü ≠ maç günü', body: 'Birçok profesyonel organizasyonda tartı maçtan bir gün önce yapılır. Maç günü 5–8 kg geri almak yaygın görünse de her vücut bunu güvenle taşımaz.' },
          { icon: 'Droplets', title: 'Su kaybı bir strateji değil, risktir', body: 'Aşırı terletme, tuz banyosu ve sauna ile hızlı kilo kaybı böbrek, kalp ve beyin sağlığını tehdit eder. Özellikle gençlerde ve amatörlerde kullanılmamalıdır.' },
          { icon: 'Calendar', title: 'Kademeli kesim', body: 'Kamp boyunca yağ oranını kontrollü düşürmek, son haftaya küçük bir su manipülasyonu bırakmak en güvenli yaklaşımdır; yine de tıbbi gözetim gerekir.' },
          { icon: 'HeartPulse', title: 'Performans göstergesi', body: 'Tartı sonrası baş dönmesi, kramp, idrar renginde koyulaşma ve dinlenik nabız yüksekliği, kesimin fazla gittiğinin işaretidir. Maç ertelenmeli veya doktora danışılmalıdır.' },
        ],
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'Genç sporcularda sıklet',
        body:
          'Büyüme çağındaki sporcularda kilo kesimi önerilmez. Gençlerde sıklet, büyüme eğrisi ve sağlık kontrolüyle belirlenmeli; “üst sıklete çıkmak” başarısızlık değil, gelişimin parçasıdır.',
      },
    ],
  },

  {
    id: 'organizasyonlar-kemerler',
    title: 'Organizasyonlar, Kemerler ve Unvan Ekonomisi',
    kicker: 'WBC · UFC · GLORY · ONE · WT',
    intro:
      'Dövüş sporlarında “dünya şampiyonu” tek bir anlam taşımaz. Hangi çatı, hangi kemer, hangi sıralama? Bu bölüm unvan dünyasının haritasını çıkarır.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Boksta dört büyük kemer kurumu (WBA, WBC, IBF, WBO) ve The Ring dergisinin “lineal” unvanı vardır. Bir dövüşçü aynı anda birden fazla kemer taşıyabilir; “undisputed” (tartışmasız) unvan, genellikle dört büyük kemerin tamamına sahip olmak anlamına gelir. Bu yapı, boksun tarihsel olarak dağınık yönetiminden doğmuştur.',
          'MMA’de ise organizasyonlar lig mantığıyla çalışır: UFC, PFL, ONE ve bölgesel promosyonlar kendi şampiyonlarını belirler. Bir organizasyonun kemeri, o organizasyonun sözleşmeli sporcuları arasındaki en iyiyi gösterir; tüm dünyanın en iyisini otomatik olarak göstermez. Kickboksta GLORY ve K-1, Muay Thai’de ONE ve Tayland stadyumları, tekvandoda WT ve ITF farklı ekosistemlerdir.',
        ],
      },
      {
        type: 'table',
        title: 'Kim neyi yönetir?',
        columns: [
          { key: 'cati', label: 'Çatı' },
          { key: 'brans', label: 'Branş' },
          { key: 'rol', label: 'Rolü' },
        ],
        rows: [
          { cati: 'WBA', brans: 'Boks', rol: 'Dünya kemeri ve sıralama; 1921’e uzanan köklü yapı.' },
          { cati: 'WBC', brans: 'Boks', rol: 'Dünya kemeri, sıralama ve kemer politikaları; 1963.' },
          { cati: 'IBF', brans: 'Boks', rol: 'Dünya kemeri ve zorunlu savunma sistemi; 1983.' },
          { cati: 'WBO', brans: 'Boks', rol: 'Dünya kemeri ve sıralama; 1988.' },
          { cati: 'The Ring', brans: 'Boks', rol: 'Dergi kaynaklı lineal unvan ve bağımsız sıralama.' },
          { cati: 'UFC', brans: 'MMA', rol: 'En büyük profesyonel MMA organizasyonu; sıklet şampiyonları ve sıralamalar.' },
          { cati: 'PFL', brans: 'MMA', rol: 'Sezon-turnuva formatı; Bellator’ı bünyesine kattı.' },
          { cati: 'ONE Championship', brans: 'MMA / Muay Thai / kickboks', rol: 'Asya merkezli çok branşlı organizasyon.' },
          { cati: 'IMMAF', brans: 'MMA', rol: 'Amatör MMA’nin uluslararası çatısı; gençler ve amatörler için.' },
          { cati: 'GLORY', brans: 'Kickboks', rol: 'Modern kickboksun en görünür profesyonel organizasyonlarından.' },
          { cati: 'K-1', brans: 'Kickboks', rol: '1990’larda zirveye çıkan Japon kickboks markası.' },
          { cati: 'WAKO', brans: 'Kickboks', rol: 'Amatör kickboks ve tatami/ring disiplinlerinin çatısı.' },
          { cati: 'Rajadamnern / Lumpinee', brans: 'Muay Thai', rol: 'Tayland’ın tarihî stadyumları; geleneksel unvan ve sıralama.' },
          { cati: 'WBC Muaythai', brans: 'Muay Thai', rol: 'Muay Thai için ayrı kemer ve sıralama yapısı.' },
          { cati: 'IFMA', brans: 'Muay Thai', rol: 'Amatör Muay Thai’nin uluslararası federasyon çatısı.' },
          { cati: 'World Taekwondo', brans: 'Tekvando', rol: 'Olimpiyat tekvandosunun uluslararası federasyonu.' },
          { cati: 'ITF', brans: 'Tekvando', rol: 'Geleneksel tekvando çatısı; tul ve farklı müsabaka sistemi.' },
          { cati: 'Kukkiwon', brans: 'Tekvando', rol: 'WT sisteminde siyah kuşak ve teknik standart merkezi.' },
        ],
        note: 'Kurum adları, bağlılıklar ve sıralama kuralları zamanla değişir; güncel bilgi için resmî kaynaklara bak.',
      },
      {
        type: 'cards',
        title: 'Kemer ekonomisinin dört gerçeği',
        columns: 2,
        items: [
          { icon: 'Crown', title: 'Kemer sayısı ≠ seviye', body: 'Aynı dövüşçü farklı kurumlarda kemer taşıyabilir. Kemerin hangi organizasyonda, hangi rakiplere karşı kazanıldığı belirleyicidir.' },
          { icon: 'ListChecks', title: 'Zorunlu savunma', body: 'Boks kurumlarında sıralama ve zorunlu savunma kuralları, şampiyonun istediği maçı seçmesini sınırlar. Bu kurallar kurumdan kuruma değişir.' },
          { icon: 'HeartHandshake', title: 'Sözleşme belirler', body: 'MMA’de kemer, organizasyon sözleşmesinin parçasıdır. Şampiyon olmak, başka bir organizasyonda serbestçe dövüşme hakkı vermez.' },
          { icon: 'Star', title: 'Lineal ve tartışmasız', body: 'Lineal unvan, genellikle aynı sıkletin en iyilerinin birbirini yenmesiyle kurulan zinciri ifade eder. “Undisputed” ise dört büyük kemerin birleşimidir.' },
        ],
      },
      {
        type: 'callout',
        tone: 'info',
        title: 'Bir maç kartı nasıl okunur?',
        body:
          'Kartın alt kısmında genellikle genç/bölgesel sporcular, üst kısmında sıralama maçları ve ana etkinlik yer alır. “Prelim” maçlar keşif için, “main card” ise unvan ve sıralama için izlenir. Ana etkinlikte raunt sayısı ve unvan durumu maçın stratejisini değiştirir.',
      },
    ],
  },

  {
    id: 'puanlama-okuma',
    title: 'Puanlama ve Skor Kartı Okuma',
    kicker: '10-point must · Muay Thai · Tekvando · MMA',
    intro:
      'Skor kartı, dövüşün ikinci maçıdır. Hangi vuruşun puan getirdiğini bilmek, hem izlerken hem de kendi maçını planlarken avantaj sağlar.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Boks, kickboks ve MMA’de yaygın sistem “10-point must”tır: raundun galibi 10, kaybedeni genellikle 9 puan alır. Farklı bir raunt 10–8, ezici bir raunt 10–7 olabilir. Berabere rauntlar nadirdir ve bazı kurallarda hiç yoktur. Puanlama; temiz vuruş, ring/kafes kontrolü, agresiflik ve savunma üzerinden yapılır; ancak kriterlerin ağırlığı branşa göre değişir.',
          'Muay Thai’nin geleneksel puanlaması daha farklıdır: raunt galibi, hasar ve denge bozma üzerinden belirlenir; vuruş sayısı tek başına yeterli değildir. Tekvandoda ise puanlar elektronik sistemle bölgeye ve tekme tipine göre verilir. Bu yüzden “çok vuran” her zaman “kazanan” değildir; kuralları okumak şarttır.',
        ],
      },
      {
        type: 'table',
        title: 'Branşlara göre puanlama',
        columns: [
          { key: 'brans', label: 'Branş' },
          { key: 'sistem', label: 'Sistem' },
          { key: 'vurgu', label: 'Puan vurgusu' },
        ],
        rows: [
          { brans: 'Boks', sistem: '10-point must', vurgu: 'Temiz vuruş, ring kontrolü, agresiflik; knockdown 10–8.' },
          { brans: 'Kickboks', sistem: '10-point must', vurgu: 'Temiz vuruş ve kombinasyon; tekme sayısı tek başına belirleyici değil.' },
          { brans: 'Muay Thai', sistem: 'Geleneksel raunt değerlendirmesi', vurgu: 'Hasar, denge bozma, baskı; klinç ve tekme kontrolü öne çıkar.' },
          { brans: 'Tekvando', sistem: 'Elektronik puan', vurgu: 'Gövde 2, kafa 3; dönerek yapılan tekmelerde ek puan. Ceza puanı rakibe puan kazandırır.' },
          { brans: 'MMA', sistem: '10-point must', vurgu: 'Etkili vuruş, etkili güreş, kontrol; yakın rauntlarda hasar ve bitirici tehdit.' },
        ],
        note: 'Tekvando puan değerleri ve ceza kuralları teknik yönetmelikle güncellenebilir; maç öncesi güncel talimatı kontrol et.',
      },
      {
        type: 'cards',
        title: 'Skor kartı okuma araçları',
        columns: 2,
        items: [
          { icon: 'Eye', title: 'Temiz vuruş', body: 'Rakibin savunmasını aşan, hedefe oturan ve dengeyi bozan vuruş. Eldivene çarpan vuruş, temiz vuruş değildir.' },
          { icon: 'MapPin', title: 'Ring kontrolü', body: 'Rakibi iplere veya kafese götürmek, merkezi tutmak ve istediğin mesafede dövüşmek puanı etkiler.' },
          { icon: 'Activity', title: 'Denge ve tempo', body: 'Sürekli baskı tek başına puan getirmez; boşa atılan yumruk ve tekme, enerji kaybı olarak okunabilir.' },
          { icon: 'Clock', title: 'Raunt sonu', body: 'Rauntun son 30 saniyesi, hakemlerin hafızasında daha güçlü iz bırakır. Son saniyede atılan temiz kombinasyon, algıyı değiştirir.' },
        ],
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'Skor kartı hataları',
        body:
          'Hakemler de insandır; açı, gürültü ve önyargı puanlamayı etkileyebilir. Bu yüzden dövüşçüler “kesin puan” varsayımıyla değil, raundu açıkça kazanacak ve bitirici tehdit kuracak şekilde dövüşmelidir. Maç sonrası sonuç itirazı, yalnızca kural ihlali veya ciddi hata durumunda anlamlıdır.',
      },
    ],
  },

  {
    id: 'turkiye-dovus-sahasi',
    title: 'Türkiye’de Dövüş Sporları: Federasyon, Kulüp, Kariyer',
    kicker: 'Lisans · Milli takım · Olimpiyat · Profesyonel geçiş',
    intro:
      'Türkiye, özellikle boks ve tekvandoda olimpiyat madalyası üreten bir ülke. Bu bölüm, başlangıçtan milli takıma uzanan yapıyı ve pratik adımları anlatır.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Türkiye’de dövüş sporları büyük ölçüde Gençlik ve Spor Bakanlığına bağlı federasyonlar üzerinden yürütülür. Boks, kickboks, Muay Thai ve tekvando uzun süredir kendi federasyon yapılarına sahiptir; MMA ise daha genç bir alan olarak örgütlenme sürecini farklı aşamalarda tamamlamıştır. Bir salona başlarken hocanın hangi federasyona bağlı olduğunu ve sporcuların hangi lisansla müsabakalara girdiğini sormak, kariyer planı için ilk adımdır.',
          'Amatör lisans, sağlık raporu ve kulüp kaydı genellikle müsabaka öncesi zorunludur. Yaş grupları (minik, yıldız, genç, ümit, büyükler) federasyona göre değişir. Olimpiyat yolu; ulusal şampiyona, milli takım kampı, uluslararası sıralama ve kota süreçlerinden geçer. Profesyonel boksa geçiş ise amatör kariyerden sonra menajer, promotör ve lisans süreçlerini gerektirir.',
        ],
      },
      {
        type: 'cards',
        title: 'Türkiye’de beş branşın çatısı',
        columns: 2,
        items: [
          { icon: 'Shield', title: 'Boks', body: 'Türkiye Boks Federasyonu; amatör müsabaka, milli takım ve olimpiyat kotası süreçleri. Profesyonel boks ayrı lisans ve promotör yapısıyla yürür.' },
          { icon: 'Footprints', title: 'Kickboks', body: 'Türkiye Kickboks Federasyonu; ring ve tatami disiplinleri, yaş grupları ve uluslararası WAKO bağlantılı müsabakalar.' },
          { icon: 'Swords', title: 'Muay Thai', body: 'Türkiye Muaythai Federasyonu; amatör müsabaka, milli takım ve IFMA bağlantılı organizasyonlar. Profesyonel maçlar ayrı organizasyonlarda yapılır.' },
          { icon: 'Activity', title: 'Tekvando', body: 'Türkiye Tekvando Federasyonu; WT sistemi, poomsae ve kyorugi, olimpiyat kotası ve milli takım.' },
          { icon: 'Target', title: 'MMA', body: 'Türkiye’de MMA’nin federasyonlaşması diğer branşlara göre daha yenidir; amatör ve profesyonel yapılar ile uluslararası organizasyonlar birlikte faaliyet gösterir.' },
          { icon: 'GraduationCap', title: 'Antrenörlük', body: 'Federasyonların antrenörlük ve hakemlik eğitimleri, branşın teknik standartlarını belirler. Salon seçerken belgeli antrenörlük önemlidir.' },
        ],
      },
      {
        type: 'table',
        title: 'Türk dövüşçülerinden kilometre taşları',
        columns: [
          { key: 'sporcu', label: 'Sporcu' },
          { key: 'brans', label: 'Branş' },
          { key: 'basarim', label: 'Öne çıkan başarı' },
        ],
        rows: [
          { sporcu: 'Servet Tazegül', brans: 'Tekvando', basarim: '2012 Londra Olimpiyat altını; 2008 bronz; çoklu dünya ve Avrupa şampiyonluğu.' },
          { sporcu: 'Nur Tatar', brans: 'Tekvando', basarim: '2012 Londra Olimpiyat gümüşü; 2016 Rio bronzu.' },
          { sporcu: 'Bahri Tanrıkulu', brans: 'Tekvando', basarim: '2004 Atina Olimpiyat gümüşü; dünya şampiyonluğu.' },
          { sporcu: 'Hakan Reçber', brans: 'Tekvando', basarim: '2020 Tokyo Olimpiyat bronzu.' },
          { sporcu: 'Busenaz Sürmeneli', brans: 'Boks', basarim: '2020 Tokyo Olimpiyat altını.' },
          { sporcu: 'Buse Naz Çakıroğlu', brans: 'Boks', basarim: '2020 Tokyo ve 2024 Paris Olimpiyat gümüşü.' },
          { sporcu: 'Hatice Akbaş', brans: 'Boks', basarim: '2024 Paris Olimpiyat gümüşü.' },
          { sporcu: 'Esra Yıldız', brans: 'Boks', basarim: '2024 Paris Olimpiyat bronzu.' },
          { sporcu: 'Sinan Şamil Sam', brans: 'Boks', basarim: 'Avrupa şampiyonlukları ve profesyonel ağır sıklet kariyeri.' },
        ],
        note: 'Liste temsilîdir; Türkiye’nin bütün branşlardaki başarılarını kapsamaz. Güncel milli takım kadroları federasyon sitelerinde yayımlanır.',
      },
      {
        type: 'callout',
        tone: 'info',
        title: 'Salon seçerken sorulacak beş soru',
        body:
          '1) Hoca hangi federasyona bağlı ve belgeli mi? 2) Çocuk ve yetişkin grupları ayrı mı? 3) Sparring ne sıklıkta ve hangi koruyucu ekipmanla yapılıyor? 4) Salonun müsabaka geçmişi ve lisanslı sporcu sayısı nedir? 5) Sağlık, sigorta ve acil durum protokolü var mı? Bu sorulara net cevap alamıyorsan başka bir salon dene.',
      },
    ],
  },
]
