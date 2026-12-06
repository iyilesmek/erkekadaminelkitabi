const stoa = {
  label: 'Uygulamalı Stoa',
  icon: 'Brain',
  blocks: [
    {
      type: 'prose',
      title: 'Stoacılık bir duygu bastırma değildir',
      paragraphs: [
        'Stoacılık, duyguları yok saymak veya taş gibi davranmak değildir. Temel iddiası şudur: olaylar değil, olaylar hakkındaki yargılarımız bizi rahatsız eder. Kontrolümüzde olanı (düşünce, niyet, davranış) kontrolümüzde olmayandan (sonuç, başkalarının görüşü, geçmiş) ayırmak, özgürlüğün başlangıcıdır.',
        'Marcus Aurelius bir imparator olarak savaş, veba ve ihanetle uğraşırken kendine notlar yazdı. Seneca, güç ve zenginlik içinde yaşarken ölümü ve zamanı düşündü. Epiktetos ise köle olarak doğdu ve bedeni üzerinde hiçbir kontrolü olmadığını bilerek özgürlüğü içselleştirdi. Üçü de aynı soruya farklı hayatlardan cevap verdi: “Elimde olanla ne yapabilirim?”',
      ],
      quote: {
        text: 'Bizi rahatsız eden şeyler değil, onlar hakkındaki düşüncelerimizdir.',
        by: 'Epiktetos',
      },
    },
    {
      type: 'cards',
      title: 'Yedi stoacı pratik',
      intro: 'Stoacılık okunacak bir felsefe değil, her gün uygulanacak bir disiplindir. Aşağıdaki pratikler modern iş ve stres yönetimine uyarlanmıştır.',
      columns: 2,
      items: [
        {
          icon: 'Scale',
          title: '1 · Kontrol ayrımı',
          subtitle: 'Dichotomy of control',
          body: 'Bir durumda iki liste yap: kontrolümde olanlar ve olmayanlar. Toplantı sonucu, başkasının tepkisi, piyasa kontrolünde değildir; hazırlığın, söylemin ve tutumun kontrolündedir. Enerjini yalnızca ilk listeye yönlendir.',
          meta: 'Epiktetos · Enchiridion',
        },
        {
          icon: 'Eye',
          title: '2 · Kötülüğü önceden düşün',
          subtitle: 'Premeditatio malorum',
          body: 'Büyük bir iş, seyahat veya karar öncesi en kötü senaryoyu yaz. Amaç korkmak değil, hazırlanmak. Beklenmeyen aksilik, önceden düşünülmüşse panik değil plan üretir.',
          meta: 'Seneca · De Tranquillitate Animi',
        },
        {
          icon: 'Clock',
          title: '3 · Zamanı sahiplen',
          subtitle: 'Memento mori',
          body: 'Ölümü hatırlamak depresyon değil, öncelik disiplinidir. Bugün yapılması gerekeni ertelemek, yarının garantisi varmış gibi davranmaktır. Sabah “bugün gerçekten ne önemli?” sorusunu sor.',
          meta: 'Seneca · De Brevitate Vitae',
        },
        {
          icon: 'Flame',
          title: '4 · Öfkeye ara ver',
          subtitle: 'Nefes ve gecikme',
          body: 'Öfke anında verilen karar, çoğu zaman sonradan onarılması pahalı bir karardır. Seneca, öfkenin en güçlü olduğu anda susmayı önerir. Fiziksel olarak 20 saniye nefesini yavaşlat, sonra cevap ver.',
          meta: 'Seneca · De Ira',
        },
        {
          icon: 'Mountain',
          title: '5 · Üstten bakış',
          subtitle: 'View from above',
          body: 'Sorunu uzaydan bakıyormuş gibi düşün: şehir, ülke, gezegen ölçeğinde ne kadar büyük? Bu, sorunu küçümsemek değil, orantısını görmektir. Panik çoğu zaman ölçek hatasıdır.',
          meta: 'Marcus Aurelius · Düşünceler',
        },
        {
          icon: 'Dumbbell',
          title: '6 · Gönüllü zorluk',
          subtitle: 'Voluntary discomfort',
          body: 'Ara sıra soğuk duş, açlık, sessizlik veya konfordan vazgeçme pratiği yap. Amaç kendine eziyet değil, konforun garantili olmadığını hatırlamak ve dayanıklılığı artırmaktır.',
          meta: 'Seneca · Epistulae',
        },
        {
          icon: 'BookOpen',
          title: '7 · Akşam muhasebesi',
          subtitle: 'Journaling',
          body: 'Gün sonunda üç soru: Ne iyi yaptım? Nerede kontrolümü kaybettim? Yarın neyi farklı yapacağım? Marcus’un Düşünceler’i bu tür bir öz muhasebenin ürünüdür.',
          meta: 'Marcus Aurelius · Düşünceler',
        },
      ],
    },
    {
      type: 'cards',
      title: 'Üç Stoa ustası',
      columns: 3,
      items: [
        {
          icon: 'Crown',
          title: 'Marcus Aurelius',
          subtitle: '121–180 · Roma imparatoru',
          body: '16 yıl boyunca sınır savaşları, veba ve aile ihanetleriyle uğraştı. Gücün zirvesindeyken kendine “kibirlenme, öfkelenme, bugünü boşa harcama” diye yazdı. Ders: güç, öz disiplinle anlamlıdır.',
          bullets: ['Düşünceler', 'Kendine yönelik notlar', 'Görev bilinci'],
        },
        {
          icon: 'Scale',
          title: 'Seneca',
          subtitle: 'MÖ 4–MS 65 · devlet adamı',
          body: 'Zenginlik ve siyasi güç içinde yaşadı; sürgün ve ölümle yüzleşti. Zamanın kısalığı, öfkenin zararı ve iç huzur üzerine yazdı. Ders: dış koşullar değişse de iç denge mümkündür.',
          bullets: ['De Brevitate Vitae', 'De Ira', 'Epistulae'],
        },
        {
          icon: 'Lock',
          title: 'Epiktetos',
          subtitle: 'MS 50–135 · köle ve öğretmen',
          body: 'Köle olarak doğdu, bedensel engeli vardı. Özgürlüğün dış koşullarda değil, irade ve yargıda olduğunu öğretti. Ders: kontrol edemediğin şeye üzülmek, kendi elindeki gücü harcamaktır.',
          bullets: ['Enchiridion', 'Diatribai', 'Kontrol ayrımı'],
        },
      ],
    },
    {
      type: 'table',
      title: 'Modern iş ve stres uyarlaması',
      intro: 'Stoacı ilkeleri günlük iş hayatına çeviren somut uygulamalar.',
      columns: [
        { key: 'durum', label: 'Durum' },
        { key: 'stoa', label: 'Stoacı ilke' },
        { key: 'uygulama', label: 'Somut uygulama' },
      ],
      rows: [
        { durum: 'Toplantıda eleştiri', stoa: 'Kontrol ayrımı', uygulama: 'Eleştirinin içeriğini değerlendir, tonunu değil. Savunmaya geçmeden önce 10 saniye bekle.' },
        { durum: 'İş kaybı korkusu', stoa: 'Premeditatio malorum', uygulama: 'En kötü senaryoyu ve B planını yaz. Korku, planı olmayan zihinde büyür.' },
        { durum: 'Öfke patlaması', stoa: 'De Ira', uygulama: 'Fiziksel sinyalleri tanı (çene, omuz, nefes). 20 saniye nefes, sonra konuş.' },
        { durum: 'Erteleme', stoa: 'Memento mori', uygulama: 'Günün üç önceliğini sabah yaz. Akşam yalnızca bunları kontrol et.' },
        { durum: 'Başarı sonrası kibir', stoa: 'Memento mori / alçakgönüllülük', uygulama: 'Başarıyı şansa ve ekibe paylaştır; öğrenilecek bir hata bul.' },
        { durum: 'Kontrolsüz haber akışı', stoa: 'View from above', uygulama: 'Haberi 24 saat sonra değerlendir; tepkinin ölçeğini yeniden ayarla.' },
      ],
    },
    {
      type: 'callout',
      tone: 'info',
      title: 'Stoacılık ve duygusal sağlık',
      body:
        'Stoacılık, duyguları bastırmayı değil, onları yargılamadan gözlemeyi ve kontrol edilebilir alana yönelmeyi öğretir. Kronik kaygı, depresyon veya travma söz konusuysa felsefi pratik tek başına yeterli değildir; profesyonel destek gerekir. Stoa bir araçtır, tedavi değildir.',
    },
  ],
}

const liderlik = {
  label: 'Liderlik Analizleri',
  icon: 'Crown',
  blocks: [
    {
      type: 'prose',
      title: 'Kriz, liderin gerçek sınavıdır',
      paragraphs: [
        'Liderlik, sakin günlerde verilen nutuklarda değil, belirsizlik ve baskı altında verilen kararlarda görülür. Tarihteki büyük komutanlar ve devlet adamları, çoğu zaman daha güçlü rakiplere karşı kazandı; çünkü bilgiyi hızlı işlediler, sorumluluğu üstlendiler ve moral yönetimini ihmal etmediler.',
        'Aşağıdaki analizler birer hayranlık hikâyesi değil, karar mekanizması incelemesidir. Her liderin hataları da vardır; ders, hatasızlık değil, hatadan öğrenme ve koşullara uyumdur.',
      ],
    },
    {
      type: 'cards',
      title: 'Sekiz lider, sekiz karar',
      columns: 2,
      items: [
        {
          icon: 'Target',
          title: 'Mustafa Kemal Atatürk',
          subtitle: 'Kurtuluş Savaşı · 1919–1923',
          body: 'İmparatorluğun çöktüğü, kaynakların tükendiği bir ortamda “tam bağımsızlık” hedefini netleştirdi. Samsun’a çıkış, kongreler ve Büyük Taarruz; dağınık direnişi merkezî bir stratejiye bağladı. Ders: net hedef, moral ve meşruiyet birlikte yönetilir.',
          bullets: ['Net hedef', 'Meşruiyet inşası', 'Kaynak yönetimi'],
        },
        {
          icon: 'Mountain',
          title: 'Hannibal Barca',
          subtitle: 'Kartaca · MÖ 218–201',
          body: 'Alpleri fillerle aşarak Roma’nın beklemediği yönden saldırdı. Cannae’de kuşatma taktiğiyle sayıca üstün rakibi yok etti. Ancak lojistiği sürdüremedi ve Roma’yı sonuna kadar zorlayamadı. Ders: taktik deha, lojistik olmadan stratejik zafere dönüşmez.',
          bullets: ['Beklenmedik yön', 'Kuşatma taktiği', 'Lojistik zafiyeti'],
        },
        {
          icon: 'Swords',
          title: 'Alexander',
          subtitle: 'Makedonya · MÖ 336–323',
          body: 'Pers İmparatorluğu’nu Gaugamela’da yendi; ordusunun hızını ve yerel müttefikleri kullandı. Ancak fetih hızı, yönetim kapasitesini aştı. Ders: büyüme, yönetişim altyapısıyla birlikte planlanmalıdır.',
          bullets: ['Hız', 'Yerel ittifaklar', 'Yönetim açığı'],
        },
        {
          icon: 'Crown',
          title: 'Julius Caesar',
          subtitle: 'Roma · MÖ 60–44',
          body: 'Rubicon’u geçerek belirsizliği kendi lehine çevirdi; hızlı karar ve propaganda gücüyle senato direncini kırdı. Ancak gücü kişiselleştirmesi, cumhuriyetin direncini tetikledi. Ders: hız ve iletişim güçlüdür; kurumları yok saymak kalıcı değildir.',
          bullets: ['Hızlı karar', 'Propaganda', 'Kurumsal direnç'],
        },
        {
          icon: 'Shield',
          title: 'Cengiz Han',
          subtitle: 'Moğol İmparatorluğu · 1206–1227',
          body: 'Dağınık boyları ortak bir disiplin ve liyakat sistemi altında birleştirdi. Haberleşme (yam), istihbarat ve hareketlilik üstünlüğü sağladı. Ders: organizasyon ve bilgi akışı, at sayısından daha belirleyici olabilir.',
          bullets: ['Liyakat', 'Haberleşme ağı', 'Hareketlilik'],
        },
        {
          icon: 'Rocket',
          title: 'Napoleon Bonaparte',
          subtitle: 'Fransa · 1799–1815',
          body: 'Topçuyu piyade ile koordine ederek savaş alanını parçaladı; kolordu sistemini mükemmelleştirdi. Ancak Rusya seferi’nde lojistik ve iklim hesabını hafife aldı. Ders: geçmiş başarı, yeni koşulların analizini ikame etmez.',
          bullets: ['Kolordu sistemi', 'Topçu koordinasyonu', 'Aşırı güven'],
        },
        {
          icon: 'Globe2',
          title: 'Dwight D. Eisenhower',
          subtitle: 'ABD · 1942–1961',
          body: 'Normandiya çıkarmasında farklı ülke ve kişilikleri tek plan altında yönetti. Sorumluluğu üstlendi, başarıyı paylaştırdı. Ders: büyük ölçekli işlerde teknik deha değil, koalisyon ve lojistik yönetimi kazanır.',
          bullets: ['Koalisyon yönetimi', 'Lojistik', 'Sorumluluk'],
        },
        {
          icon: 'HeartHandshake',
          title: 'Nelson Mandela',
          subtitle: 'Güney Afrika · 1994–1999',
          body: '27 yıl hapisten sonra intikam değil, uzlaşma stratejisini seçti. Kurumsal geçişi ve toplumsal morali yönetti. Ders: kriz sonrası liderlik, kazanmak kadar birleştirmeyi de gerektirir.',
          bullets: ['Uzlaşma', 'Kurumsal geçiş', 'Moral liderliği'],
        },
      ],
    },
    {
      type: 'table',
      title: 'Kriz karar çerçevesi',
      intro: 'Tarihsel analizlerden çıkarılan yedi adımlı karar çerçevesi. Her adımı yazılı yap; baskı altında yazı, panikten korur.',
      columns: [
        { key: 'adim', label: 'Adım' },
        { key: 'soru', label: 'Soru' },
        { key: 'cikti', label: 'Çıktı' },
      ],
      rows: [
        { adim: '1 · Dur', soru: 'Şu an gerçekten ne oluyor?', cikti: 'Doğrulanmış durum özeti' },
        { adim: '2 · Ayrıştır', soru: 'Kontrolümde olan / olmayan ne?', cikti: 'İki liste' },
        { adim: '3 · Hedef', soru: 'Başarı 24 saat ve 1 ay sonra neye benzer?', cikti: 'Net hedef cümlesi' },
        { adim: '4 · Seçenek', soru: 'En az üç seçenek nedir?', cikti: 'Alternatifler ve riskleri' },
        { adim: '5 · Danış', soru: 'Kimin bilgisi eksik?', cikti: 'Hızlı danışma listesi' },
        { adim: '6 · Karar', soru: 'Hangi seçenek, hedefe en düşük maliyetle götürür?', cikti: 'Karar ve gerekçe' },
        { adim: '7 · İletişim', soru: 'Kimi, ne zaman, nasıl bilgilendireceğim?', cikti: 'Tek mesaj, tek kanal' },
      ],
      note: 'Kriz anında mükemmel karar yoktur; zamanında ve açıklanabilir karar vardır. Kararı ver, sonucu izle, gerekirse düzelt.',
    },
    {
      type: 'callout',
      tone: 'info',
      title: 'Liderlik bir unvan değildir',
      body:
        'Liderlik, bulunduğun yerde sorumluluk almaktır. Bir ekibi, bir aileyi veya yalnızca kendini yönetmek aynı çekirdeğe dayanır: net hedef, doğru bilgi, sakin karar, tutarlı iletişim ve sonuçtan sorumluluk. Tarih, unvanı değil, kriz anındaki davranışı hatırlar.',
    },
  ],
}

export default {
  lead:
    'Marcus Aurelius, Seneca ve Epiktetos’un öğretilerini modern iş, stres ve öfke yönetimine uyarla; Atatürk’ten Hannibal’e, Eisenhower’dan Mandela’ya liderlerin kriz anındaki karar mekanizmalarını incele.',
  blocks: [
    {
      type: 'stats',
      items: [
        { value: '3', label: 'Stoa ustası' },
        { value: '8', label: 'lider analizi' },
        { value: '7', label: 'karar ilkesi' },
        { value: '1', label: 'günlük pratik' },
      ],
    },
    {
      type: 'prose',
      title: 'Neden Stoa, neden şimdi?',
      paragraphs: [
        'Belirsizlik, dikkat ekonomisi ve sürekli bağlantı çağında zihni yönetmek, bedeni yönetmek kadar önemli. Stoa; reklamı yapılan bir “soğukkanlılık” değil, acı veren bir gerçeği kabul etme pratiğidir: her şeyi kontrol edemezsin, ama tepkini ve hazırlığını kontrol edebilirsin.',
        'Bu modül, felsefeyi slogan olarak değil, sabah rutini, toplantı davranışı, öfke yönetimi ve kriz kararı olarak ele alır. Liderlik bölümü ise tarihin laboratuvarından vakalar sunar.',
      ],
    },
    {
      type: 'tabs',
      title: 'Stoa · Liderlik',
      tabs: [stoa, liderlik],
    },
    {
      type: 'gallery',
      title: 'Düşünce ve komuta',
      intro: 'Stoa ustaları ve tarihin kriz anlarında karar veren liderleri.',
      items: [
        { slug: 'seneca', caption: 'Seneca', note: 'Zaman, öfke ve iç huzur üzerine yazdı.' },
        { slug: 'epiktetos', caption: 'Epiktetos', note: 'Kontrol ayrımının öğretmeni.' },
        { slug: 'marcus', caption: 'Marcus Aurelius', note: 'İmparatorun kendine yazdığı notlar.' },
        { slug: 'ataturk', caption: 'Mustafa Kemal Atatürk', note: 'Bağımsızlık mücadelesinin komutanı.', wide: true },
        { slug: 'hannibal', caption: 'Hannibal Barca', note: 'Alpleri aşan Kartaca komutanı.' },
        { slug: 'mandela', caption: 'Nelson Mandela', note: 'Uzlaşma ve kurumsal geçiş lideri.' },
      ],
    },
    {
      type: 'checklist',
      title: 'Günlük Stoacı rutin',
      intro: 'Sabah 5 dakika, akşam 5 dakika. İşaretlemeler tarayıcında saklanır.',
      storageKey: 'stoa-rutin',
      groups: [
        { label: 'Sabah', items: ['Bugünün üç önceliğini yazdım', 'Kontrolümde olmayanı listeledim', 'En kötü senaryoyu düşündüm', 'Nefes egzersizi yaptım'] },
        { label: 'Gün içi', items: ['Öfke anında 20 saniye bekledim', 'Bir eleştiriyi savunmaya geçmeden dinledim', 'Kontrolsüz haber akışını sınırladım'] },
        { label: 'Akşam', items: ['Ne iyi yaptım?', 'Nerede kontrolümü kaybettim?', 'Yarın neyi farklı yapacağım?'] },
      ],
      note: 'Rutini mükemmel yapmak zorunda değilsin; kesintisiz sürdürmek değil, tekrar başlayabilmek önemlidir.',
    },
  ],
}
