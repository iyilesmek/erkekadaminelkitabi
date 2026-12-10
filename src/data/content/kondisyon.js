const antrenman = {
  label: 'Kuvvet & Hipertrofi',
  icon: 'Dumbbell',
  blocks: [
    {
      type: 'prose',
      title: 'Form, ağırlıktan önce gelir',
      paragraphs: [
        'Kuvvet antrenmanında ilerleme, doğru hareket modeli üzerine kurulur. Yanlış formla kaldırılan ağırlık, kası değil eklemi ve sinir sistemini yorar. İlk hedef, hareketi her tekrarda aynı hatta ve aynı kontrolle tekrarlayabilmektir.',
        'Hipertrofi (kas büyümesi) için temel değişkenler: mekanik gerilim, yeterli hacim, progresif yüklenme ve toparlanma. “Kası hissetmek” tek başına ölçüt değildir; yükün zamanla artması ve toparlanmanın yeterli olması gerekir.',
      ],
    },
    {
      type: 'steps',
      title: 'Dört temel lift · form analizi',
      intro: 'Her lift için kurulum, iniş, çıkış ve sık hatalar. Ağırlık seçimi, form bozulmadan tamamlanabilen en yüksek tekrar sayısına göre yapılır.',
      items: [
        {
          title: 'Squat (çömelme)',
          subtitle: 'Bacak · kalça · core',
          level: 'Temel',
          tools: ['Squat rack', 'Bar', 'Plaka', 'Ayna veya kamera'],
          safety: ['Güvenlik kollarını ayarla', 'Dizleri içe çökertme', 'Bel nötr kalsın'],
          steps: [
            'Barı trapez üzerine yerleştir, ayakları omuz genişliğinde ve hafif dışa aç. Göğsü yukarıda tut.',
            'Nefes al, karnı sık (valsalva). Kalçayı geriye ve aşağıya bırak; dizler ayak parmak yönünde açılır.',
            'Uyluk yere paralel veya biraz altına in. Topuklar yerden kalkmasın.',
            'Topuk ve orta ayaktan iterek yukarı çık. Kalça ve omuz aynı anda yükselir.',
            'Nefesi tepe noktada ver. Her tekrarda aynı derinliği koru.',
          ],
          mistakes: ['Topukların kalkması', 'Dizlerin içe kapanması', 'Belin aşırı çökmesi (butt wink)', 'Yarım tekrar'],
        },
        {
          title: 'Deadlift (yerden kaldırma)',
          subtitle: 'Arka zincir · kavrama',
          level: 'Temel',
          tools: ['Bar', 'Plaka', 'Kemer (opsiyonel)', 'Kamera'],
          safety: ['Sırt nötr, yuvarlanma yok', 'Barı vücuda yakın tut', 'Ağırlığı sırtla değil bacakla kaldır'],
          steps: [
            'Barı ayak ortasına hizala. Ayaklar kalça genişliğinde. Barı omuz genişliğinde kavra.',
            'Kalçayı geriye it, dizleri bük. Göğsü aç, sırtı nötr tut. Barı kaval kemiğine yakın al.',
            'Nefes al, karnı sık. Bacaklardan iterek barı kaldır; bar bacak boyunca yukarı kayar.',
            'Kalça ve omuz aynı anda yükselir. Tepe noktada kalça sıkılır, bel geriye yatırılmaz.',
            'Barı kontrollü indir: önce kalça geriye, sonra dizler bükülür.',
          ],
          mistakes: ['Barı vücuttan uzak tutmak', 'Sırtı yuvarlamak', 'Kalkışta kalçayı çok erken kaldırmak', 'Tepe noktada beli geriye bükmek'],
        },
        {
          title: 'Bench Press (göğüs)',
          subtitle: 'Göğüs · omuz · triceps',
          level: 'Temel',
          tools: ['Bench', 'Bar', 'Plaka', 'Güvenlik kolları', 'Spotter'],
          safety: ['Spotter kullan', 'Güvenlik kollarını ayarla', 'Başparmak kilidi (thumb grip)'],
          steps: [
            'Sırtüstü yat, gözler barın altında. Ayaklar yere sağlam basar. Kürek kemiklerini geriye ve aşağıya sık.',
            'Barı omuz genişliğinden biraz açık kavra. Başparmakla kilitle.',
            'Barı raydan çıkar, göğüs üzerine kontrollü indir. Dirsekler 45–75° açıyla, gövdeye yakın.',
            'Bar göğse hafifçe değince, ayak ve sırttan destek alarak yukarı it. Bar hafif geriye doğru hareket eder.',
            'Tepe noktada dirsekleri tam kilitleme; kontrolü koru.',
          ],
          mistakes: ['Kalçayı bench’ten kaldırmak', 'Dirsekleri 90° açmak', 'Barı boyna indirmek', 'Spotter olmadan ağır denemek'],
        },
        {
          title: 'Barfiks (pull-up)',
          subtitle: 'Sırt · biceps',
          level: 'Orta',
          tools: ['Barfiks barı', 'Direnç lastiği (başlangıç)', 'Kamera'],
          safety: ['Omuzları kulaklara çekme', 'Sallanarak momentum kullanma', 'Ağrı varsa zorlama'],
          steps: [
            'Barı omuz genişliğinden biraz açık, avuç içleri dışa bakacak şekilde kavra.',
            'Omuzları geriye ve aşağıya çek (scapular pull). Göğsü hafifçe yukarı kaldır.',
            'Kürek kemiklerini birbirine yaklaştırarak vücudu yukarı çek. Çene barı geçmeli.',
            'Kontrollü indir; kollar tam açılana kadar. Sallanma yok.',
            'Başlangıçta lastik veya negatif tekrar kullan; 8–10 tekrar hedefle.',
          ],
          mistakes: ['Sallanma ile yukarı çıkmak', 'Yarım hareket', 'Omuzları yukarı kaldırmak', 'Boyun öne uzanmak'],
        },
      ],
    },
    {
      type: 'table',
      title: 'Haftalık program örneği',
      intro: 'Doğal bir başlangıç–orta seviye için 4 günlük üst/alt bölünmesi. Her seans 10 dk ısınma ve 5 dk soğuma içerir.',
      columns: [
        { key: 'gun', label: 'Gün' },
        { key: 'odak', label: 'Odak' },
        { key: 'hareketler', label: 'Ana hareketler' },
        { key: 'set', label: 'Set × tekrar' },
      ],
      rows: [
        { gun: 'Pazartesi', odak: 'Üst · itiş', hareketler: 'Bench, omuz press, dips, triceps', set: '3–4 × 6–10' },
        { gun: 'Salı', odak: 'Alt · squat', hareketler: 'Squat, Romanian deadlift, leg press, calf', set: '3–4 × 6–10' },
        { gun: 'Perşembe', odak: 'Üst · çekiş', hareketler: 'Barfiks, row, face pull, biceps', set: '3–4 × 6–12' },
        { gun: 'Cuma', odak: 'Alt · hinge', hareketler: 'Deadlift, lunge, leg curl, core', set: '3–4 × 5–8' },
      ],
      note: 'Her hafta bir hareketten 1–2 tekrar veya küçük ağırlık artışı hedefle. İki seans arasında en az 48 saat bırak. Uyku 7–9 saat, protein 1,6 g/kg civarı toparlanmayı destekler.',
    },
    {
      type: 'cards',
      title: 'Sakatlıktan korunma',
      columns: 2,
      items: [
        { icon: 'Activity', title: 'Isınma', body: '5–10 dk hafif kardiyo + dinamik mobilite + boş bar ile hareket provası. Statik esnemeyi antrenman öncesi uzun tutma; performansı düşürebilir.' },
        { icon: 'RotateCcw', title: 'Progresif yüklenme', body: 'Haftada %5–10’dan fazla yük artışı eklemleri zorlar. Ağrı 48 saatten uzun sürüyorsa yükü azalt veya hareketi değiştir.' },
        { icon: 'Timer', title: 'Toparlanma', body: 'Uyku, beslenme ve dinlenme günleri antrenmanın parçasıdır. Aynı kas grubunu 48 saat içinde tekrar ağır çalıştırma.' },
        { icon: 'ShieldAlert', title: 'Ağrı sinyali', body: 'Keskin, eklem içinde veya uyuşma ile gelen ağrı normal değildir. Devam etme; değerlendirme al. “No pain no gain” yaralanma üretir.' },
      ],
    },
  ],
}

const ilkyardim = {
  label: 'İlk Yardım',
  icon: 'HeartPulse',
  blocks: [
    {
      type: 'callout',
      tone: 'warning',
      title: 'Önce 112',
      body:
        'Her acil durumda önce 112’yi ara veya arat. Bilinci kapalı kişide solunum ve nabız kontrolü yap; solunum yoksa hemen göğüs kompresyonuna başla. Bu modül temel bilgilendirme amaçlıdır; sertifikalı ilk yardım eğitimi ve güncel protokol esastır.',
    },
    {
      type: 'steps',
      title: 'Heimlich manevrası',
      intro: 'Tam tıkanıklıkta kişi konuşamaz, öksüremez ve nefes alamaz. Bu durumda hemen müdahale gerekir.',
      items: [
        {
          title: 'Yetişkinde Heimlich',
          subtitle: 'Karın basısı',
          level: 'Acil',
          steps: [
            'Kişiye “Boğazın tıkalı mı?” diye sor. Konuşamıyorsa tam tıkanıklık vardır.',
            'Kişinin arkasına geç, kollarını beline dola. Bir elini yumruk yap, göbek deliğinin üstüne, kaburga altına yerleştir.',
            'Diğer elinle yumruğu kavra. İçe ve yukarı doğru hızlı, sert bası uygula.',
            'Tıkanıklık açılana veya kişi bilincini kaybedene kadar tekrarla.',
            'Bilinç kaybı olursa yere yatır, 112’yi ara ve CPR’a başla.',
          ],
          note: 'Bebeklerde karın basısı uygulanmaz; sırt vuruşu ve göğüs basısı kullanılır. Hamilelerde göğüs basısı tercih edilir.',
        },
      ],
    },
    {
      type: 'steps',
      title: 'Turnike uygulama',
      intro: 'Kontrol edilemeyen, hayatı tehdit eden kol/bacak kanamasında turnike kullanılır. Doğru uygulanmazsa doku hasarına yol açar.',
      items: [
        {
          title: 'Turnike',
          subtitle: 'Ciddi uzuv kanaması',
          level: 'Acil',
          tools: ['Turnike bandı veya geniş kumaş', 'Sert çubuk', 'Saat', 'Eldiven'],
          safety: ['Yara üzerine değil, yaranın 5–7 cm yukarısına uygula', 'Saati not et', 'Turnikeyi gevşetme'],
          steps: [
            'Kanamayı doğrudan baskıyla durdurmayı dene. Başarısızsa turnikeye geç.',
            'Turnikeyi yaranın 5–7 cm yukarısına, eklem üzerine gelmeyecek şekilde yerleştir.',
            'Bandı sıkıca sar, çubuğu yerleştir ve kanama durana kadar çevir.',
            'Çubuğu sabitle. Uygulama saatini (saat:dakika) yara üzerine yaz.',
            'Kişiyi sıcak tut, şok belirtilerini izle, 112’yi bekle. Turnikeyi kendin gevşetme.',
          ],
          note: 'Turnike yalnızca hayatı tehdit eden kanamada kullanılır; burun kanaması, küçük kesik gibi durumlarda kullanılmaz.',
        },
      ],
    },
    {
      type: 'cards',
      title: 'Kesik ve yanık müdahalesi',
      columns: 2,
      items: [
        {
          icon: 'Droplets',
          title: 'Kesik ve sıyrık',
          body: 'Elleri yıka, eldiven giy. Kanamayı temiz bezle 5–10 dk doğrudan baskıyla durdur. Yara kenarlarını suyla temizle, antiseptik uygula, steril gazlı bezle kapat. Derin, kenarları açık veya kirli yaralarda tetanos ve dikiş için sağlık kuruluşuna git.',
          bullets: ['Doğrudan baskı', 'Temiz su ile yıka', 'Steril kapat', 'Derin yarada 112/acil'],
        },
        {
          icon: 'Flame',
          title: 'Yanık',
          body: 'Yanığı 10–20 dakika serin (15–20 °C) akan su altında tut. Yüzük ve saat gibi sıkı eşyaları çıkar. Kabarcıkları patlatma. Diş macunu, yoğurt, yağ sürme. Geniş, derin, yüz, el, ayak ve eklem yanıklarında acil servise git.',
          bullets: ['Serin su 10–20 dk', 'Kabarcığı patlatma', 'Sarımsak/yoğurt sürme', 'Geniş yanıkta acil'],
        },
        {
          icon: 'Activity',
          title: 'Şok belirtileri',
          body: 'Soluk ve soğuk cilt, hızlı zayıf nabız, hızlı sığ solunum, huzursuzluk, susuzluk. Kişiyi sırtüstü yatır, bacakları hafif kaldır, sıcak tut, ağızdan yiyecek/içecek verme. 112’yi ara.',
          bullets: ['Yatır, bacakları kaldır', 'Sıcak tut', 'Yiyecek verme', '112'],
        },
        {
          icon: 'Brain',
          title: 'Bilinç kontrolü',
          body: 'Kişiye seslen, omuzlarından hafifçe sars. Yanıt yoksa solunumu kontrol et. Solunum yoksa göğüs kompresyonu (100–120/dk) uygula ve 112’yi ara. AED varsa kullan.',
          bullets: ['Seslen + sars', 'Solunum kontrolü', 'Kompresyon 100–120/dk', 'AED'],
        },
      ],
    },
    {
      type: 'checklist',
      title: 'Acil tıbbi kit',
      intro: 'Ev, araç ve iş yerinde ayrı kit bulundur. İşaretlemeler tarayıcında saklanır.',
      storageKey: 'acil-kit',
      groups: [
        { label: 'Kanama & yara', items: ['Steril gazlı bez', 'Elastik sargı', 'Yara bandı (farklı boy)', 'Turnike bandı', 'Antiseptik solüsyon', 'Eldiven (nitril)'] },
        { label: 'Yanık & travma', items: ['Yanık örtüsü', 'Steril su jel', 'Makas', 'Cımbız', 'Soğuk kompres'] },
        { label: 'İlaç & ölçüm', items: ['Ağrı kesici', 'Alerji ilacı (kişiye özel)', 'Termometre', 'Tansiyon ölçer (opsiyonel)', 'Makas'] },
        { label: 'Araç & iletişim', items: ['El feneri', 'Islık', 'Acil numaralar listesi', 'Not defteri + kalem', 'Battaniye'] },
      ],
      note: 'Kit içeriğini altı ayda bir kontrol et; son kullanma tarihi geçen ilaçları değiştir. İlaçları çocukların erişemeyeceği yerde sakla.',
    },
  ],
}

export default {
  lead:
    'Squat, deadlift, bench press ve barfiks form analizleri; sakatlıktan korunma; Heimlich, turnike, kesik-yanık müdahalesi ve acil tıbbi kit. Bedeni güçlendir, krizde doğru davran.',
  blocks: [
    {
      type: 'stats',
      items: [
        { value: '4', label: 'temel lift' },
        { value: '4', label: 'acil protokol' },
        { value: '1', label: 'acil kit listesi' },
        { value: '112', label: 'ilk arama' },
      ],
    },
    {
      type: 'callout',
      tone: 'info',
      title: 'İki disiplin, tek ilke',
      body: 'Antrenman ve ilk yardım aynı ilkeye dayanır: doğru form ve sakinlik. Ağırlık altında formu bozan acele, kriz anında panik; ikisi de sonucu kötüleştirir.',
    },
    {
      type: 'tabs',
      title: 'Antrenman · İlk yardım',
      tabs: [antrenman, ilkyardim],
    },
    {
      type: 'gallery',
      title: 'Salondan ve sahada',
      intro: 'Temel liftler ve acil müdahale ekipmanı.',
      items: [
        { slug: 'squat', caption: 'Squat', note: 'Bacak ve kalça zincirinin temel hareketi.' },
        { slug: 'deadlift', caption: 'Deadlift', note: 'Arka zincir ve kavrama gücü.' },
        { slug: 'turnike', caption: 'Turnike', note: 'Kontrol edilemeyen kanamada hayat kurtarır.', wide: true },
      ],
    },
  ],
}
