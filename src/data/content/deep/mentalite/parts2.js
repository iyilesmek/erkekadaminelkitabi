export const mentaliteParts2 = [
  {
    id: 'stoa-ustalari',
    title: 'Stoa Ustaları: Üç Hayat, Üç Ders',
    kicker: 'Marcus · Seneca · Epiktetos',
    intro:
      'Üç usta, aynı soruya farklı hayatlardan cevap verdi: Elimde olanla ne yapabilirim?',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Marcus Aurelius, gücün zirvesinde bir imparatordu. Savaş, veba ve ihanetle uğraşırken kendine notlar yazdı. Ders: güç, öz disiplinle anlamlıdır. Kibir, en büyük düşmandır.',
          'Seneca, zenginlik ve siyasi güç içinde yaşadı; sürgün ve ölümle yüzleşti. Zamanın kısalığı, öfkenin zararı ve iç huzur üzerine yazdı. Ders: dış koşullar değişse de iç denge mümkündür.',
          'Epiktetos, köle olarak doğdu ve bedensel engeli vardı. Özgürlüğün dış koşullarda değil, irade ve yargıda olduğunu öğretti. Ders: kontrol edemediğin şeye üzülmek, kendi elindeki gücü harcamaktır.',
          'Üçünün ortak noktası, kontrol ayrımıdır. Kontrolümüzde olan (düşünce, niyet, davranış) ile olmayan (sonuç, başkalarının görüşü, geçmiş) ayrılır. Bu ayrım, öfke ve kaygının panzehiridir.',
          'Stoa, pasiflik değildir. Aksine, harekete geçmeyi ve sorumluluk almayı gerektirir. Sadece sonucu kontrol etmeye çalışmaz; süreci ve tutumu kontrol eder.',
        ],
      },
      {
        type: 'table',
        title: 'Üç usta',
        columns: [
          { key: 'usta', label: 'Usta' },
          { key: 'hayat', label: 'Hayat' },
          { key: 'ders', label: 'Ders' },
        ],
        rows: [
          { usta: 'Marcus Aurelius', hayat: 'İmparator', ders: 'Güç, öz disiplinle anlamlı' },
          { usta: 'Seneca', hayat: 'Devlet adamı', ders: 'İç denge mümkün' },
          { usta: 'Epiktetos', hayat: 'Köle', ders: 'Özgürlük iradededir' },
        ],
      },
    ],
  },

  {
    id: 'ofke-yonetimi',
    title: 'Öfke Yönetimi: Seneca’nın Yöntemi',
    kicker: 'Öfke · Ara · Nefes',
    intro:
      'Öfke anında verilen karar, çoğu zaman sonradan onarılması pahalı bir karardır.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Seneca, öfkenin en güçlü olduğu anda susmayı önerir. Öfke, bir yargıdır: “Bana haksızlık yapıldı.” Bu yargı sorgulanmadan verilen tepki, çoğu zaman orantısızdır.',
          'İlk adım, fiziksel sinyalleri tanımaktır: çene sıkışması, omuz gerginliği, nefes hızlanması. Beden, öfkeyi zihinden önce gösterir. Bu sinyalleri fark etmek, müdahale fırsatı verir.',
          'İkinci adım, 20 saniye nefes molasıdır. Fizyolojik uyarılma düşmeden konuşmak, çatışmayı büyütür. Nefes, en hızlı sakinleşme aracıdır.',
          'Üçüncü adım, yargıyı sorgulamaktır. “Bu kişi gerçekten bana mı saldırdı, yoksa ben mi öyle yorumladım?” Çoğu öfke, yorumdan kaynaklanır.',
          'Dördüncü adım, ihtiyacı ifade etmektir. “Sen hep böylesin” suçlamadır; “o an yalnız hissettim” ihtiyaç dilidir. Suçlama savunma üretir, ihtiyaç diyalog açar.',
        ],
      },
      {
        type: 'cards',
        title: 'Dört adım',
        columns: 2,
        items: [
          { icon: 'Eye', title: 'Fark et', body: 'Çene, omuz, nefes. Beden öfkeyi önce gösterir.' },
          { icon: 'Wind', title: 'Ara ver', body: '20 saniye nefes. Uyarılma düşmeden konuşma.' },
          { icon: 'Scale', title: 'Sorgula', body: 'Yargıyı test et. Çoğu öfke yorumdan kaynaklanır.' },
          { icon: 'Quote', title: 'İfade et', body: 'Suçlama değil, ihtiyaç dili. “Yalnız hissettim”.' },
        ],
      },
    ],
  },

  {
    id: 'karar-cercevesi',
    title: 'Kriz Kararı: Yedi Adım',
    kicker: 'Dur · Ayrıştır · Karar',
    intro:
      'Kriz anında mükemmel karar yoktur; zamanında ve açıklanabilir karar vardır.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Birinci adım: dur ve gerçekten ne olduğunu yaz. Doğrulanmış durum özeti, panik varsayımlarını ayıklar.',
          'İkinci adım: kontrolümde olan ve olmayanı ayır. Enerji, yalnızca ilk listeye gider.',
          'Üçüncü adım: hedefi netleştir. Başarı, 24 saat ve 1 ay sonra neye benzer? Net hedef, karar kalitesini artırır.',
          'Dördüncü adım: en az üç seçenek üret. Tek seçenek, çoğu zaman çıkmaz sokaktır. Alternatifler, riskleriyle listelenir.',
          'Beşinci adım: danış. Kimin bilgisi eksik? Hızlı danışma, kör noktaları azaltır. Altıncı adım: karar ver ve gerekçesini yaz. Yedinci adım: iletişim kur — tek mesaj, tek kanal.',
        ],
      },
      {
        type: 'table',
        title: 'Yedi adım',
        columns: [
          { key: 'adim', label: 'Adım' },
          { key: 'cikti', label: 'Çıktı' },
        ],
        rows: [
          { adim: '1 · Dur', cikti: 'Doğrulanmış durum' },
          { adim: '2 · Ayrıştır', cikti: 'Kontrol listesi' },
          { adim: '3 · Hedef', cikti: 'Net hedef' },
          { adim: '4 · Seçenek', cikti: 'Üç alternatif' },
          { adim: '5 · Danış', cikti: 'Eksik bilgi' },
          { adim: '6 · Karar', cikti: 'Gerekçe' },
          { adim: '7 · İletişim', cikti: 'Tek mesaj' },
        ],
      },
    ],
  },

  {
    id: 'aliskanlik-kurma',
    title: 'Alışkanlık Kurma: İrade Değil Sistem',
    kicker: 'Tetik · Rutin · Ödül',
    intro:
      'İrade tükenir; sistem kalır. İyi alışkanlıklar, doğru tetik ve ortamla kurulur.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Alışkanlık döngüsü üç parçadan oluşur: tetik, rutin, ödül. Tetik, davranışı başlatan işarettir; rutin, davranışın kendisi; ödül, beynin tekrar etmesini sağlayan tatmindir.',
          'Ortam tasarımı, iradeden daha güçlüdür. İyi alışkanlığı kolaylaştır, kötü alışkanlığı zorlaştır. Kitabı masaya koy, telefonu başka odaya bırak.',
          'Küçük başla. “Her gün 1 saat” yerine “her gün 5 dakika”. Küçük başlangıç, sürekliliği sağlar; süreklilik, büyümeyi getirir.',
          'Alışkanlığı mevcut bir rutine bağla. “Kahveden sonra 5 dakika kitap”. Mevcut rutin, yeni alışkanlığın tetikleyicisi olur.',
          'Takip et ve kutla. Görünür ilerleme, motivasyonu artırır. Zinciri kırma; bir gün kaçırırsan, ertesi gün devam et. Mükemmellik değil, süreklilik önemlidir.',
        ],
      },
      {
        type: 'cards',
        title: 'Dört ilke',
        columns: 2,
        items: [
          { icon: 'Target', title: 'Tetik', body: 'Mevcut rutine bağla. “Kahveden sonra…”' },
          { icon: 'Layers', title: 'Ortam', body: 'İyiyi kolaylaştır, kötüyü zorlaştır. İrade değil, tasarım.' },
          { icon: 'Timer', title: 'Küçük başla', body: '5 dakika, 1 saatten sürdürülebilir.' },
          { icon: 'RotateCcw', title: 'Süreklilik', body: 'Zinciri kırma. Kaçırırsan ertesi gün devam.' },
        ],
      },
    ],
  },

  {
    id: 'liderlik-vakalari-genis',
    title: 'Liderlik Vakaları: Karar Anları',
    kicker: 'Atatürk · Hannibal · Mandela',
    intro:
      'Tarih, unvanı değil, kriz anındaki davranışı hatırlar. Vakalar, karar mekanizmasını gösterir.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Atatürk, imparatorluğun çöktüğü, kaynakların tükendiği bir ortamda “tam bağımsızlık” hedefini netleştirdi. Dağınık direnişi merkezî bir stratejiye bağladı. Ders: net hedef, moral ve meşruiyet birlikte yönetilir.',
          'Hannibal, Alpleri fillerle aşarak Roma’nın beklemediği yönden saldırdı. Cannae’de kuşatma taktiğiyle sayıca üstün rakibi yendi. Ancak lojistiği sürdüremedi. Ders: taktik deha, lojistik olmadan stratejik zafere dönüşmez.',
          'Napoleon, topçuyu piyade ile koordine etti; kolordu sistemini mükemmelleştirdi. Ancak Rusya seferinde lojistik ve iklim hesabını hafife aldı. Ders: geçmiş başarı, yeni koşulların analizini ikame etmez.',
          'Eisenhower, Normandiya’da farklı ülke ve kişilikleri tek plan altında yönetti. Sorumluluğu üstlendi, başarıyı paylaştırdı. Ders: büyük ölçekli işlerde teknik deha değil, koalisyon ve lojistik yönetimi kazanır.',
          'Mandela, 27 yıl hapisten sonra intikam değil uzlaşma stratejisini seçti. Kurumsal geçişi ve toplumsal morali yönetti. Ders: kriz sonrası liderlik, kazanmak kadar birleştirmeyi de gerektirir.',
        ],
      },
      {
        type: 'table',
        title: 'Vaka ve ders',
        columns: [
          { key: 'lider', label: 'Lider' },
          { key: 'karar', label: 'Karar' },
          { key: 'ders', label: 'Ders' },
        ],
        rows: [
          { lider: 'Atatürk', karar: 'Tam bağımsızlık hedefi', ders: 'Net hedef + meşruiyet' },
          { lider: 'Hannibal', karar: 'Alpler + Cannae', ders: 'Lojistik olmadan zafer olmaz' },
          { lider: 'Napoleon', karar: 'Kolordu sistemi', ders: 'Geçmiş başarı yeni koşulu çözmez' },
          { lider: 'Eisenhower', karar: 'Normandiya koalisyonu', ders: 'Koalisyon ve lojistik' },
          { lider: 'Mandela', karar: 'Uzlaşma', ders: 'Birleştirmek de liderliktir' },
        ],
      },
      {
        type: 'callout',
        tone: 'info',
        title: 'Liderlik bir unvan değildir',
        body:
          'Liderlik, bulunduğun yerde sorumluluk almaktır. Bir ekibi, bir aileyi veya yalnızca kendini yönetmek aynı çekirdeğe dayanır: net hedef, doğru bilgi, sakin karar, tutarlı iletişim ve sonuçtan sorumluluk.',
      },
    ],
  },
]
