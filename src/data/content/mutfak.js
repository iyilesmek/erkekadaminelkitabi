const et = {
  label: 'Et & Ateş',
  icon: 'Beef',
  blocks: [
    {
      type: 'prose',
      title: 'Et, ısı ve zaman',
      paragraphs: [
        'İyi et pişirmek, pahalı kesim almaktan çok ısı yönetimiyle ilgilidir. Üç değişken vardır: yüzey sıcaklığı (mühürleme), iç sıcaklık (pişme derecesi) ve dinlendirme (suyun geri dağılması). Bu üçünü kontrol eden aşçı, orta kalite bir etten bile iyi sonuç alır.',
        'Mühürleme, etin suyunu “içeride kilitlediği” için değil, Maillard reaksiyonuyla lezzet kabuğu oluşturduğu için yapılır. Etin yüzeyi kuru olmalıdır; nem varsa yüzey 100 °C’yi geçemez ve kahverengileşme olmaz.',
      ],
    },
    {
      type: 'table',
      title: 'Dana kesim bölgeleri',
      intro: 'Aynı hayvanın farklı kasları farklı pişirme ister. Yanlış kesime yanlış yöntem, sert et demektir.',
      columns: [
        { key: 'bolge', label: 'Bölge' },
        { key: 'kesim', label: 'Kesimler' },
        { key: 'doku', label: 'Doku' },
        { key: 'yontem', label: 'En iyi yöntem' },
      ],
      rows: [
        { bolge: 'Sırt (loin)', kesim: 'Antrikot, bonfile, T-bone', doku: 'Yumuşak, az bağ doku', yontem: 'Izgara, döküm tava, az pişmiş' },
        { bolge: 'Kaburga (rib)', kesim: 'Kemikli ribeye, short rib', doku: 'Yağlı, yoğun', yontem: 'Fırın, yavaş pişirme, tütsüleme' },
        { bolge: 'But (round)', kesim: 'Rump, nuar', doku: 'Yağsız, sert', yontem: 'İnce dilim, sote, rostbif' },
        { bolge: 'Göğüs (brisket)', kesim: 'Brisket', doku: 'Bağ doku zengin', yontem: 'Uzun ve düşük ısı (12+ saat)' },
        { bolge: 'Karın (plate)', kesim: 'Flank, skirt', doku: 'Lifli, lezzetli', yontem: 'Yüksek ısı, kısa süre, liflere dik dilim' },
        { bolge: 'Boyun (chuck)', kesim: 'Kuşbaşı, chuck roll', doku: 'Yağlı, bağ doku', yontem: 'Haşlama, güveç, kıyma' },
      ],
      note: 'Etiketlerde “dana” ve “sığır” farkı yaş/kesim farkıdır. Kesim adları kasap ve bölgeye göre değişebilir; alırken hangi kastan geldiğini sor.',
    },
    {
      type: 'steps',
      title: 'Döküm tavada mühürleme',
      intro: 'Döküm tava, yüksek ısıyı depolar ve yüzeye eşit dağıtır. Kalın taban ve ağır gövde, sıcaklık düşüşünü azaltır.',
      items: [
        {
          title: 'Hazırlık ve mühürleme',
          subtitle: 'Kalın kesim · 2,5–3 cm',
          level: 'Temel',
          tools: ['Döküm tava', 'Et termometresi', 'Maşa', 'Tereyağı', 'Sarımsak', 'Biberiye'],
          safety: ['Tava sapı sıcaktır; eldiven kullan', 'Islak eti sıcak yağa atma', 'Davlumbazı aç'],
          steps: [
            'Eti buzdolabından 30–45 dakika önce çıkar, oda sıcaklığına yaklaştır. Yüzeyini kâğıt havluyla iyice kurula.',
            'Her iki yüzüne iri tuz ve karabiber uygula. Tuzu mühürlemeden hemen önce at; erken tuzlama yüzeyi nemlendirir.',
            'Tavayı yüksek ateşte 3–4 dakika ısıt; bir damla su anında buharlaşmalı. İnce bir yağ tabakası ekle.',
            'Eti tavaya koy, 2 dakika dokunma. Maşayla kaldırıp yağı kenarlara yay, ters çevir.',
            'Her yüzeyi 2–3 dakika mühürle. Kenar yağını da kısa süre tut. Tereyağı, sarımsak ve biberiyeyi son 1 dakikada ekleyip kaşıkla üzerine gezdir.',
            'Et termometresiyle iç sıcaklığı ölç: az pişmiş 52–55 °C, orta 60–63 °C, iyi 68–71 °C.',
          ],
          mistakes: ['Soğuk eti tavaya atmak; yüzey ısınmaz.', 'Tavayı aşırı doldurmak; buhar birikir, mühürleme olmaz.', 'Sürekli çevirmek; kabuk oluşmaz.', 'Termometre kullanmamak.'],
        },
        {
          title: 'Dinlendirme ve dilimleme',
          subtitle: 'Suyun dağılması',
          level: 'Temel',
          tools: ['Kesme tahtası', 'Folyo (gevşek)', 'Et termometresi', 'Keskin bıçak'],
          safety: ['Sıcak eti doğrudan folyoya sıkı sarmak; buharlaşma kabuğu yumuşatır', 'Bıçak keskin olsun'],
          steps: [
            'Eti tahtaya al, üzerine gevşek folyo ört. Kalın kesimde 5–10 dakika, büyük parçada 15–20 dakika dinlendir.',
            'Dinlenme sırasında iç sıcaklık 2–4 °C artar; hedef sıcaklığı biraz altında pişir.',
            'Liflere dik (enine) dilimle. Yanlış yönde kesilen et, yumuşak olsa bile çiğnenmez.',
            'Kalan eti soğuduktan sonra buzdolabında sakla; 3 gün içinde tüket.',
          ],
          mistakes: ['Dinlendirmeden kesmek; su tabakta kalır.', 'Çok erken dilimlemek.', 'Liflere paralel kesmek.'],
        },
      ],
    },
    {
      type: 'table',
      title: 'Mangal ısı bölgeleri',
      intro: 'Mangalda tek sıcaklık yoktur. Kömürü ikiye ayırarak doğrudan ve dolaylı pişirme bölgeleri kur.',
      columns: [
        { key: 'bolge', label: 'Bölge' },
        { key: 'isi', label: 'Isı' },
        { key: 'kullanim', label: 'Kullanım' },
      ],
      rows: [
        { bolge: 'Doğrudan (kömür üstü)', isi: 'Yüksek 230–290 °C', kullanim: 'Biftek, köfte, tavuk göğsü, sebze' },
        { bolge: 'Dolaylı (kömür yanda)', isi: 'Orta 150–180 °C', kullanim: 'Tavuk but, kaburga, kalın et' },
        { bolge: 'Soğuk bölge', isi: 'Düşük <120 °C', kullanim: 'Dinlendirme, yavaş pişirme' },
      ],
      note: 'Kömür tamamen gri kül kaplamadan et koyma. Alevli pişirme yanık yüzey ve çiğ iç üretir. Kapak kapalıyken havalandırmayı kontrol et.',
    },
    {
      type: 'table',
      title: 'Pişme dereceleri',
      columns: [
        { key: 'derece', label: 'Derece' },
        { key: 'ic', label: 'İç sıcaklık' },
        { key: 'not', label: 'Not' },
      ],
      rows: [
        { derece: 'Az pişmiş (rare)', ic: '52–55 °C', not: 'Kırmızı, serin merkez' },
        { derece: 'Orta az (medium rare)', ic: '56–59 °C', not: 'Pembe, sıcak merkez' },
        { derece: 'Orta (medium)', ic: '60–63 °C', not: 'Pembe, yumuşak' },
        { derece: 'Orta iyi (medium well)', ic: '64–67 °C', not: 'Hafif pembe' },
        { derece: 'İyi (well done)', ic: '68–71 °C', not: 'Tam pişmiş, daha sert' },
      ],
      note: 'Kıyma ette güvenlik için iç sıcaklık en az 71 °C olmalıdır. Kümes hayvanlarında 74 °C. Et termometresi, en güvenilir araçtır.',
    },
  ],
}

const mutfak = {
  label: 'Mutfak Becerileri',
  icon: 'Utensils',
  blocks: [
    {
      type: 'cards',
      title: 'Bıçak tutuşu ve doğrama',
      columns: 2,
      items: [
        { icon: 'Scissors', title: 'Bıçak tutuşu', subtitle: 'Pinch grip', body: 'Bıçağı sapın en önünden, başparmak ve işaret parmağıyla kıçın (bıçak ile sap birleşimi) üzerinden kavra. Bu tutuş kontrolü artırır ve bileği rahatlatır. Diğer el “pençe” pozisyonunda parmak uçlarını içe kıvırır.' },
        { icon: 'Ruler', title: 'Temel kesimler', subtitle: 'Julienne, brunoise, dice', body: 'Julienne 2–3 mm kalın çubuk; brunoise 2–3 mm küp; dice 1–2 cm küp; chiffonade ince şerit (yeşillik); paysanne ince dilim. Aynı yemekte aynı boyut, eşit pişme demektir.' },
        { icon: 'ShieldAlert', title: 'Güvenlik', body: 'Keskin bıçak, kör bıçaktan güvenlidir. Kesme tahtası kaymasın diye altına nemli bez koy. Bıçağı asla sabunlu suda bırakma; elde yıka, hemen kurula. Keserken parmakları bıçağın yolundan çek.' },
        { icon: 'Layers', title: 'Mise en place', body: 'Pişirmeye başlamadan tüm malzemeyi doğra, ölç ve hazırla. Bu disiplin, yanmayı ve panik eklemeyi önler. Küçük kaseler kullan; sırayla ekle.' },
      ],
    },
    {
      type: 'cards',
      title: '15 yüksek proteinli tarif',
      intro: 'Tek başına yaşayan erkek için pratik, az malzemeli ve yüksek proteinli tarifler. Porsiyonlar 1–2 kişilik; protein değerleri yaklaşıktır.',
      columns: 3,
      items: [
        { icon: 'Beef', title: '1 · Tavada antrikot', subtitle: '~45 g protein', body: 'Antrikotu tuzlayıp döküm tavada her yüzü 2–3 dk mühürle. Tereyağı-sarımsak ile yağla, 5 dk dinlendir, liflere dik dilimle.', bullets: ['200 g antrikot', 'Tuz, karabiber', 'Tereyağı, sarımsak'] },
        { icon: 'Beef', title: '2 · Köfte tava', subtitle: '~38 g protein', body: 'Kıymayı soğan rendesi, yumurta, baharatla yoğur. 2 cm köfteler yap, döküm tavada 4 dk çevir.', bullets: ['200 g dana kıyma', '1 yumurta', 'Soğan, kimyon'] },
        { icon: 'Beef', title: '3 · Bonfile madalyon', subtitle: '~42 g protein', body: 'Bonfileyi 2 cm dilimle, tuzla. Yüksek ısıda 2 dk her yüz, sonra 3 dk dinlendir. Hardal sosuyla servis et.', bullets: ['180 g bonfile', 'Hardal, krema', 'Tereyağı'] },
        { icon: 'Utensils', title: '4 · Tavuk göğsü ızgara', subtitle: '~40 g protein', body: 'Göğsü zeytinyağı, limon, kekikle marine et. Izgarada 5–6 dk her yüz; iç sıcaklık 74 °C.', bullets: ['200 g tavuk göğsü', 'Zeytinyağı, limon', 'Kekik, sarımsak'] },
        { icon: 'Utensils', title: '5 · Fırında tavuk but', subtitle: '~35 g protein', body: 'Butları yoğurt, salça ve baharatla marine et. 200 °C’de 35–40 dk pişir. Derisi çıtır kalır.', bullets: ['2 tavuk but', 'Yoğurt, salça', 'Pul biber, kekik'] },
        { icon: 'Utensils', title: '6 · Somon fırın', subtitle: '~34 g protein', body: 'Somonu limon, zeytinyağı ve dereotuyla 180 °C’de 15–18 dk pişir. Ortası hafif pembe kalsın.', bullets: ['180 g somon', 'Limon, dereotu', 'Zeytinyağı'] },
        { icon: 'Utensils', title: '7 · Ton balıklı salata', subtitle: '~30 g protein', body: 'Ton, haşlanmış yumurta, yeşillik, zeytin ve zeytinyağı-limon sosuyla karıştır. Ekmek yerine nohut ekle.', bullets: ['1 kutu ton', '2 haşlanmış yumurta', 'Yeşillik, zeytin'] },
        { icon: 'Utensils', title: '8 · Yumurtalı omlet', subtitle: '~24 g protein', body: '3 yumurta, süt, peynir ve sebzeyi çırp. Tereyağlı tavada düşük ısıda pişir, katla.', bullets: ['3 yumurta', '40 g beyaz peynir', 'Sebze'] },
        { icon: 'Utensils', title: '9 · Mercimek çorbası', subtitle: '~18 g protein', body: 'Kırmızı mercimek, soğan, havuç ve salçayı haşla, blenderdan geçir. Üzerine limon ve pul biber.', bullets: ['1 su bardağı mercimek', 'Soğan, havuç', 'Salça, limon'] },
        { icon: 'Utensils', title: '10 · Nohutlu tavuk sote', subtitle: '~32 g protein', body: 'Tavuk küpelerini sotele, haşlanmış nohut ve sebze ekle. Salça ve baharatla 10 dk pişir.', bullets: ['150 g tavuk', '1 kutu nohut', 'Sebze, salça'] },
        { icon: 'Utensils', title: '11 · Yoğurtlu tavuk', subtitle: '~36 g protein', body: 'Tavuk göğsünü yoğurt, sarımsak ve baharatla marine et; fırında 200 °C’de 25 dk pişir.', bullets: ['200 g tavuk', '200 g yoğurt', 'Sarımsak, kimyon'] },
        { icon: 'Utensils', title: '12 · Kıymalı yumurta', subtitle: '~30 g protein', body: 'Kıymayı soğanla kavur, üzerine yumurta kır. Kapak kapatıp 5 dk pişir. Kahvaltı veya akşam yemeği.', bullets: ['100 g kıyma', '2 yumurta', 'Soğan, biber'] },
        { icon: 'Utensils', title: '13 · Peynirli ıspanak', subtitle: '~20 g protein', body: 'Ispanağı sotele, beyaz peynir ve yumurta ekle. Fırında 10 dk graten yap.', bullets: ['300 g ıspanak', '80 g peynir', '2 yumurta'] },
        { icon: 'Utensils', title: '14 · Barbunya pilaki', subtitle: '~16 g protein', body: 'Haşlanmış barbunya, havuç, patates ve soğanı zeytinyağlı sotele. Salça ve su ekle, 20 dk pişir.', bullets: ['1 kutu barbunya', 'Havuç, patates', 'Salça, zeytinyağı'] },
        { icon: 'Utensils', title: '15 · Protein smoothie', subtitle: '~30 g protein', body: 'Süt, yoğurt, muz, yulaf ve protein tozunu blenderdan geçir. Antrenman sonrası pratik.', bullets: ['300 ml süt', '150 g yoğurt', 'Muz, yulaf, protein'] },
      ],
      note: 'Protein ihtiyacı kişiye göre değişir; genel yetişkin referansı günde 1,0–1,6 g/kg’dır. Böbrek hastalığı gibi özel durumlarda hekim/diyetisyen görüşü gerekir.',
    },
    {
      type: 'checklist',
      title: 'Mutfak temel malzeme listesi',
      storageKey: 'mutfak-temel',
      groups: [
        { label: 'Yağ & asit', items: ['Zeytinyağı', 'Tereyağı', 'Ayçiçek yağı', 'Limon', 'Sirke'] },
        { label: 'Baharat', items: ['Tuz', 'Karabiber', 'Pul biber', 'Kimyon', 'Kekik', 'Defne'] },
        { label: 'Temel gıda', items: ['Un', 'Pirinç', 'Mercimek', 'Nohut', 'Konserve domates', 'Makarna'] },
        { label: 'Ekipman', items: ['Şef bıçağı', 'Kesme tahtası', 'Döküm tava', 'Tencere', 'Maşa', 'Et termometresi'] },
      ],
    },
  ],
}

const kahve = {
  label: 'Kahve Kültürü',
  icon: 'Coffee',
  blocks: [
    {
      type: 'prose',
      title: 'Oran, öğütüm, sıcaklık',
      paragraphs: [
        'İyi kahve üç değişkene bağlıdır: kahve/su oranı, öğütüm kalınlığı ve su sıcaklığı. Oran bozulursa diğer değişkenleri düzeltmek zordur. Başlangıç referansı 1:16’dır (1 g kahve / 16 g su). Daha güçlü içim için 1:15, daha hafif için 1:17 denenebilir.',
        'Su sıcaklığı 90–96 °C arasında olmalıdır. Kaynar su (100 °C) acı ve yanık tatları çıkarır. Öğütüm inceldikçe temas süresi kısalır; kalınlaştıkça süre uzar. Aynı kahve, farklı demleme yönteminde farklı tat verir.',
      ],
    },
    {
      type: 'table',
      title: 'Üç yöntem, üç oran',
      intro: 'Aşağıdaki oranlar başlangıç referansıdır; kahvenin kavurma derecesi ve tazeliğine göre ayarla.',
      columns: [
        { key: 'yontem', label: 'Yöntem' },
        { key: 'oran', label: 'Oran' },
        { key: 'ogutum', label: 'Öğütüm' },
        { key: 'sure', label: 'Süre' },
        { key: 'not', label: 'Not' },
      ],
      rows: [
        { yontem: 'V60 (pour-over)', oran: '1:16 (15 g / 240 ml)', ogutum: 'Orta–ince', sure: '2:30–3:00', not: 'Döküş hızı ve sıcaklık kritik.' },
        { yontem: 'French Press', oran: '1:15 (15 g / 225 ml)', ogutum: 'Kalın', sure: '4:00', not: 'Demleme sonrası hemen süz.' },
        { yontem: 'Moka Pot', oran: '1:10 (18 g / 180 ml)', ogutum: 'İnce–orta', sure: '3–5 dk', not: 'Buhar basıncı; kaynatma değil.' },
        { yontem: 'Espresso', oran: '1:2 (18 g / 36 g)', ogutum: 'Çok ince', sure: '25–30 sn', not: 'Basınç ve tamp tutarlılığı.' },
        { yontem: 'Cold brew', oran: '1:8 (100 g / 800 ml)', ogutum: 'Kalın', sure: '12–18 saat', not: 'Buzdolabında; süzüp seyrelt.' },
      ],
    },
    {
      type: 'cards',
      title: 'Demleme teknikleri',
      columns: 2,
      items: [
        { icon: 'Droplets', title: 'V60', subtitle: 'Berrak ve aromatik', body: 'Filtreyi sıcak suyla ıslat, kahveyi ekle, 30 sn blooming (2 kat su) yap. Sonra dairesel hareketle 3–4 döküş. Yatak düz kalmalı; kenarlara kahve yapışmamalı. Toplam süre 2:30–3:00.' },
        { icon: 'Coffee', title: 'French Press', subtitle: 'Gövdeli ve yağlı', body: 'Kalın öğütüm, 4 dakika demleme. 4. dakikada köpüğü kaşıkla al, pistonu yavaşça indir. Fazla bekletirsen acılaşır. Hemen bardağa süz.' },
        { icon: 'Flame', title: 'Moka Pot', subtitle: 'Yoğun ve koyu', body: 'Alt hazneye sıcak su, sepete kahve (tamp etmeden). Ocağa koy, kapağı açık tut. Kahve üst hazneye çıkınca ateşi kıs, fokurdama başlayınca al. Soğuk suyla tabanı soğut.' },
        { icon: 'Timer', title: 'Tat ayarı', subtitle: 'Ekşi mi, acı mı?', body: 'Ekşi ve tuzlu tat: az demlenmiş veya iri öğütüm. Acı ve yanık tat: fazla demlenmiş veya ince öğütüm. Önce öğütümü, sonra süreyi, en son oranı değiştir.' },
      ],
    },
    {
      type: 'callout',
      tone: 'info',
      title: 'Kahve tazeliği',
      body: 'Kahve, öğütüldükten sonra hızla aromasını kaybeder. Öğütmeyi demlemeden hemen önce yap. Çekirdeği hava almayan kapta, serin ve karanlık yerde sakla; buzdolabı nem yüzünden önerilmez. Kavurma tarihi, son kullanma tarihinden daha önemlidir.',
    },
  ],
}

export default {
  lead:
    'Et kesim bölgelerinden döküm tavada mühürlemeye, mangal ısı bölgelerinden 15 yüksek proteinli tarife, bıçak tutuşundan V60/French Press/Moka oranlarına.',
  blocks: [
    {
      type: 'stats',
      items: [
        { value: '6', label: 'et kesim bölgesi' },
        { value: '15', label: 'yüksek proteinli tarif' },
        { value: '3', label: 'demleme yöntemi' },
        { value: '5', label: 'pişme derecesi' },
      ],
    },
    {
      type: 'callout',
      tone: 'info',
      title: 'Mutfakta üç prensip',
      body: '1) Mise en place: başlamadan hazırla. 2) Isı kontrolü: tarif değil, sıcaklık belirler. 3) Tat ve denge: tuz, asit, yağ ve acıyı birlikte düşün. Bu üçü, tarif ezberinden daha değerlidir.',
    },
    {
      type: 'tabs',
      title: 'Et · Mutfak · Kahve',
      tabs: [et, mutfak, kahve],
    },
    {
      type: 'callout',
      tone: 'warning',
      title: 'Gıda güvenliği',
      body: 'Çiğ et ve tavukla temas eden yüzeyleri ayrı tut; çapraz bulaşma önlenir. Kıyma ve kümes hayvanında iç sıcaklık en az 71–74 °C olmalı. Artan yemekleri 2 saat içinde buzdolabına kaldır, 3 gün içinde tüket.',
    },
    {
      type: 'gallery',
      title: 'Ateşten sofraya',
      intro: 'Et, döküm tava, mangal ve kahve ekipmanı.',
      items: [
        { slug: 'biftek', caption: 'Biftek', note: 'Mühürleme ve dinlendirme ile sonuç.', wide: true },
        { slug: 'dokum-tava', caption: 'Döküm tava', note: 'Yüksek ısıyı depolar, eşit dağıtır.' },
        { slug: 'mangal', caption: 'Mangal', note: 'Doğrudan ve dolaylı ısı bölgeleri.' },
        { slug: 'moka', caption: 'Moka pot', note: 'Buhar basıncıyla yoğun kahve.' },
      ],
    },
  ],
}
