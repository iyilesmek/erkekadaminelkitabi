export const swordsParts12 = [
  {
    id: 'kose-yonetimi',
    title: 'Köşe Yönetimi: Antrenör ve Dövüşçü',
    kicker: 'Raunt arası · Talimat · Sakinlik',
    intro:
      'Raunt arası 60 saniye, maçın görünmez raundudur. Doğru köşe, dövüşçüyü yeniden kurar.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Köşe, maç sırasında dövüşçünün tek bilgi kaynağıdır. Antrenör, dışarıdan görür; dövüşçü içeriden hisseder. İkisinin bilgisi birleştiğinde doğru karar çıkar. Köşe, bağıran değil, gözlemleyen ve yönlendiren olmalıdır.',
          'Raunt arası kısa ve nettir. Üç mesaj kuralı: bir düzeltme, bir taktik, bir motivasyon. Uzun konuşma, nefes ve dinlenme zamanını çalar. Dövüşçü, yorgun ve odaklanmıştır; sadece kısa cümleleri alır. Az ve net, çok ve dağınıktan iyidir.',
          'Talimat, gözleme dayanmalıdır. "Daha çok vur" bir talimat değil, temennidir. "Sağ elini indiriyor, sol hook ile aç" ise gözlem ve çözümdür. Somut talimat, uygulanabilir. Genel tavsiye, kafa karıştırır.',
          'Sakinlik, köşenin en güçlü aracıdır. Panikleyen antrenör, dövüşçüye panik geçirir. Ses tonu, nefes ve jestler; dövüşçünün sinir sistemini etkiler. Köşe sakinse, dövüşçü sakinleşir. Duygu yönetimi, teknik kadar önemlidir.',
          'Maç sonrası, köşenin ikinci sınavıdır. Kaybedilen maçta suçlama değil, analiz gerekir. Kazanılan maçta da hatalar konuşulur. Dövüşçü, köşesine güvenmeli; güven, dürüstlükle kurulur. Köşe, kariyerin sessiz ortağıdır.',
        ],
      },
      {
        type: 'cards',
        title: 'Üç mesaj',
        columns: 2,
        items: [
          { icon: 'Target', title: 'Düzeltme', body: 'Teknik hata. Somut ve kısa.' },
          { icon: 'Crosshair', title: 'Taktik', body: 'Gözleme dayalı çözüm.' },
          { icon: 'Heart', title: 'Motivasyon', body: 'Kısa, samimi, abartısız.' },
          { icon: 'Wind', title: 'Sakinlik', body: 'Ses tonu ve nefes. Duygu bulaşır.' },
        ],
      },
    ],
  },

  {
    id: 'hakem-puan',
    title: 'Puanlama Sistemleri',
    kicker: '10-9 · Puan · Beraberlik',
    intro:
      'Her branşın puanlaması farklıdır. Dövüşçü, puanı nasıl kazandığını bilmelidir.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Boksta 10-9 sistemi kullanılır. Raundu kazanan 10, kaybeden 9 alır. Nakavt veya ağır baskı, 10-8 getirebilir. Puanlama, temiz vuruş, ring generallığı ve savunma üzerinden yapılır. Rakip, güçlü olduğu alanda değil, jürinin gördüğü alanda puan kaybeder.',
          'Kickboksta puan, temiz ve etkili vuruşla alınır. Tekme ve yumruk eşit değerde olabilir; kural setine göre değişir. Klinç ve güreş, genellikle puan getirmez. Dövüşçü, kuralları önceden bilmeli ve stratejiyi ona göre kurmalıdır. Kural, oyunun sınırıdır.',
          'Muay Thai, geleneksel puanlamada kontrol ve dengeyi ödüllendirir. Sert tekme, denge bozma ve net vuruş; puanı belirler. Yumruk, genellikle tekme kadar değerli değildir. Bu yüzden Tay stili, tekme ve klinç üzerine kurulmuştur. Puanlama, stili şekillendirir.',
          'Tekvando, elektronik sistemle puanlanır. Gövde, kafa ve dönerek yapılan tekmeler farklı puanlar alır. Basınç eşiği, hafif dokunuşu geçersiz kılar. Dövüşçü, puanı nereden ve nasıl alacağını bilerek çalışır. Sistem, tekniği ve taktiği birlikte yönlendirir.',
          'MMA, 10-9 sistemiyle puanlanır: etkili vuruş, güreş kontrolü, yakınlık (octagon control) ve tehdit. Yere indirme, tek başına puan getirmez; kontrol ve hasar gerekir. Dövüşçü, raundu nerede kazandığını bilmelidir. Puanlama bilinci, maç planının parçasıdır.',
        ],
      },
      {
        type: 'table',
        title: 'Branş ve puan',
        columns: [
          { key: 'brans', label: 'Branş' },
          { key: 'sistem', label: 'Sistem' },
          { key: 'kritik', label: 'Kritik' },
        ],
        rows: [
          { brans: 'Boks', sistem: '10-9', kritik: 'Temiz vuruş, ring kontrolü' },
          { brans: 'Kickboks', sistem: '10-9 / puan', kritik: 'Etkili vuruş' },
          { brans: 'Muay Thai', sistem: 'Geleneksel', kritik: 'Kontrol, tekme, denge' },
          { brans: 'Tekvando', sistem: 'Elektronik', kritik: 'Basınç, bölge, dönüş' },
          { brans: 'MMA', sistem: '10-9', kritik: 'Vuruş + kontrol + tehdit' },
        ],
        note: 'Kural, stili şekillendirir; dövüşçü puanı bilerek çalışır.',
      },
    ],
  },

  {
    id: 'maç-planlama',
    title: 'Maç Planı Kurma',
    kicker: 'Analiz · Senaryo · Uyum',
    intro:
      'Maç, ringde başlamaz; rakibin videoları izlendiğinde başlar. Plan, kazanmanın yarısıdır.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Rakip analizi, üç soruyla başlar: en güçlü silahı ne? En zayıf noktası ne? Alışkanlığı ne? Bu üç cevap, planın temelidir. Video, yavaş izlenir; tekrar eden hareketler not edilir. Alışkanlık, öngörülebilirlik yaratır.',
          'Kendi güçlü yönünü rakibin zayıflığıyla eşleştir. Uzun boylu rakibe karşı mesafe; kısa boylu rakibe karşı klinç veya açı. Eşleştirme, rastgele değil, analizle yapılır. Plan, kendi stilini zorlamaz; onu rakibe uyarlar.',
          'Senaryo planlama: maçın ilk raundu, orta raundu ve son raundu farklı olabilir. İlk raundda gözlem, ortada baskı, sonda enerji yönetimi. Hangi raundda ne yapılacağı önceden düşünülür. Plan, esnek ama hazır olmalıdır.',
          'Plan B, zorunluluktur. Plan A işlemezse ne olacak? Rakip beklenmedik bir şey yaparsa? Alternatif senaryo, panik anında yol gösterir. Tek planlı dövüşçü, ilk engelde çöker. Esneklik, planın parçasıdır.',
          'Uygulama, antrenmanda test edilir. Sparring, planın provasıdır. Plan işlemiyorsa, antrenmanda değiştirilir; maçta değil. Maç günü yeni bir şey denenmez. Denenmiş plan, güven verir. Plan, kâğıtta değil, kas hafızasında olmalıdır.',
        ],
      },
      {
        type: 'cards',
        title: 'Dört adım',
        columns: 2,
        items: [
          { icon: 'Eye', title: 'Analiz', body: 'Silah, zayıflık, alışkanlık.' },
          { icon: 'Target', title: 'Eşleştir', body: 'Gücünü rakibin zayıflığına.' },
          { icon: 'Layers', title: 'Senaryo', body: 'Raunt raunt plan.' },
          { icon: 'RotateCcw', title: 'Plan B', body: 'İşlemezse ne? Esneklik.' },
        ],
      },
    ],
  },

  {
    id: 'genclik-spor',
    title: 'Gençlerde Dövüş Sporları',
    kicker: 'Güvenlik · Teknik · Karakter',
    intro:
      'Genç yaşta dövüş, disiplin ve özgüven kazandırır; yanlış yönetilirse sakatlık ve travma.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Gençlerde öncelik, teknik ve oyunun sevgisidir. Erken yaşta sert sparring, sakatlık ve korku üretir. Beyin gelişimi sürerken kafa darbeleri risklidir. Bu yüzden gençlerde temas sınırlı, teknik odaklı olmalıdır.',
          'Ekipman: kask, dişlik, eldiven ve koruyucu yelek. Ekipman, riski azaltır ama sıfırlamaz. Doğru ekipman, doğru beden ölçüsünde olmalıdır. Büyük eldiven, küçük ele uymaz. Ekipman, güvenliğin ilk katmanıdır.',
          'Antrenör, rol modeldir. Saygı, disiplin ve sınır; ringde öğrenilir. Antrenörün öfkesi, genç dövüşçüye bulaşır. Güvenli ve destekleyici ortam, performanstan önce gelir. Çocuk, kendini güvende hissetmezse öğrenmez.',
          'Yarışma, yaşa ve seviyeye uygun olmalıdır. Ağırlık kesimi, gençlerde önerilmez; büyüme ve gelişimi bozar. Kategori, sağlıklı aralıkta seçilir. Kazanmak değil, gelişmek hedeftir. Erken zafer, uzun vadeli gelişimi gölgeleyebilir.',
          'Karakter eğitimi, teknik kadar önemlidir. Kaybetmeyi öğrenmek, kazanmaktan değerlidir. Rakibe saygı, antrenöre saygı, kurallara saygı. Dövüş sporu, öfke boşaltma değil, öz kontrol okuludur. Bu ders, hayat boyu kalır.',
        ],
      },
      {
        type: 'table',
        title: 'Yaş ve yaklaşım',
        columns: [
          { key: 'yas', label: 'Yaş' },
          { key: 'odak', label: 'Odak' },
          { key: 'sinir', label: 'Sınır' },
        ],
        rows: [
          { yas: '6-9', odak: 'Oyun, koordinasyon', sinir: 'Temassız' },
          { yas: '10-13', odak: 'Teknik, denge', sinir: 'Hafif temas' },
          { yas: '14-16', odak: 'Teknik, kondisyon', sinir: 'Kontrollü sparring' },
          { yas: '17+', odak: 'Yarışma', sinir: 'Kurala uygun' },
        ],
        note: 'Erken yaşta kafa darbesi riski; teknik ve güvenlik önce gelir.',
      },
    ],
  },

  {
    id: 'kadin-dovus',
    title: 'Kadınlar ve Dövüş Sporları',
    kicker: 'Fizyoloji · Fırsat · Temsil',
    intro:
      'Kadın dövüşçüler, aynı ringde farklı bir gerçeklikle dövüşür: daha az fırsat, daha çok önyargı.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Fizyolojik farklar, antrenmanı etkiler ama yeteneği belirlemez. Kas kütlesi ve güç ortalaması farklı olabilir; teknik, hız ve zekâ bu farkı dengeler. Sıklet sistemi, adil rekabeti sağlar. Dövüş, cinsiyet değil, beceri meselesidir.',
          'Fırsat eşitsizliği, en büyük engeldir. Sponsorluk, medya ve ücret; kadın dövüşçüler için tarihsel olarak düşük olmuştur. Bu, kademeli olarak değişiyor. Temsil, genç kızlar için görünür rol modeller yaratır. Görünürlük, fırsatın kapısıdır.',
          'Antrenman uyarlamaları: döngü takibi, demir kontrolü ve kemik sağlığı. Düşük enerji mevcudiyeti, sakatlık ve hormonal sorun üretir. Beslenme, performans kadar sağlık meselesidir. Kişisel takip, genel tavsiyeden üstündür.',
          'Güvenlik ve ortam: saygılı, tacizsiz antrenman ortamı temel haktır. Uygunsuz davranış, performansı ve katılımı düşürür. Kulüp kültürü, antrenörden başlar. Güvenli ortam, sürdürülebilir kariyerin ön koşuludur.',
          'Temsil, sadece sporcuyla sınırlı değildir. Antrenör, hakem, doktor ve yönetici kadınlar; sistemin tamamını güçlendirir. Çeşitlilik, karar kalitesini artırır. Dövüş sporları, herkesin alanıdır. Kapı açıksa, yetenek gelir.',
        ],
      },
      {
        type: 'cards',
        title: 'Dört başlık',
        columns: 2,
        items: [
          { icon: 'Users', title: 'Fırsat', body: 'Sponsorluk, ücret, medya.' },
          { icon: 'HeartPulse', title: 'Sağlık', body: 'Döngü, demir, kemik.' },
          { icon: 'Shield', title: 'Ortam', body: 'Saygılı, tacizsiz kulüp.' },
          { icon: 'Star', title: 'Temsil', body: 'Rol model, görünürlük.' },
        ],
      },
    ],
  },

  {
    id: 'antrenman-hatasi',
    title: 'Antrenmandaki Yaygın Hatalar',
    kicker: 'Aşırı yük · Teknik · Toparlanma',
    intro:
      'İlerlemeyi durduran şey az çalışmak değil, yanlış çalışmaktır. Hatalar tekrar ederse kalıcılaşır.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Aşırı sert sparring, en yaygın hatadır. Her seans maç gibi geçerse, teknik öğrenilmez ve sakatlık birikir. Sparring, öğrenme aracıdır; yarışma değil. Haftada bir sert, diğerleri teknik olmalıdır. Yoğunluk, dozunda kalmalıdır.',
          'Teknik olmadan kondisyon, boş yorgunluktur. Yorulan dövüşçü, yanlış teknikle daha çok yorulur. Önce teknik, sonra kondisyon. Yorgunluk altında teknik çalışması, doğru yapıldığında değerlidir; ama temel oturmadan erken başlanırsa hatalı refleks üretir.',
          'Isınmayı atlamak, sakatlığın davetiyesidir. Soğuk kas, esnek değildir ve yırtılır. 10-15 dakika dinamik ısınma, performansı artırır. Isınma, zaman kaybı değil, yatırımdır. Sabırsızlık, sakatlık üretir.',
          'Toparlanmayı ihmal etmek, ilerlemeyi durdurur. Uyku, beslenme ve dinlenme günleri; antrenmanın parçasıdır. Her gün ağır çalışmak, gelişim değil tükenmişlik getirir. Kas, dinlenirken büyür. Toparlanma, antrenmanın görünmez yarısıdır.',
          'Geri bildirim almamak, hatayı kalıcılaştırır. Video, antrenör ve antrenman partneri; üç geri bildirim kaynağıdır. Aynada kendini izlemek, yanıltıcıdır. Dışarıdan bakış, gerçeği gösterir. Ölçülmeyen teknik, gelişmez.',
        ],
      },
      {
        type: 'cards',
        title: 'Dört hata',
        columns: 2,
        items: [
          { icon: 'Flame', title: 'Aşırı sparring', body: 'Her seans maç olmaz. Öğrenme.' },
          { icon: 'Target', title: 'Tekniksiz kondisyon', body: 'Önce teknik, sonra yük.' },
          { icon: 'Activity', title: 'Isınma atlama', body: 'Soğuk kas yırtılır.' },
          { icon: 'Moon', title: 'Toparlanma yok', body: 'Kas dinlenirken büyür.' },
        ],
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'Kronik sakatlık',
        body:
          'Tekrarlayan küçük sakatlıklar, kariyeri sessizce bitirir. Ağrıyı bastırmak, sorunu çözmez. Erken değerlendirme, dinlenme ve kademeli dönüş gerekir. "Dayanıklıyım" demek, sakatlığı gizler; iyileşmeyi hızlandırmaz.',
      },
    ],
  },
]
