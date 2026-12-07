export const kondisyonParts3 = [
  {
    id: 'kuvvet-fizyolojisi',
    title: 'Kuvvet Fizyolojisi: Kas Neden Büyür?',
    kicker: 'Hipertrofi · Sinir adaptasyonu · Uyaran',
    intro:
      'Kas, "çalıştığı için" değil, "toparlanabildiği için" büyür. Bu ayrım, programın tamamını belirler.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Kuvvet artışı iki yoldan gelir: sinir adaptasyonu ve kas büyümesi. İlk 4–8 haftada kazanılan gücün büyük kısmı sinir sisteminden gelir; kas daha verimli kasılmayı öğrenir. Bu yüzden ilk aylarda ağırlık hızla artar, aynaya yansıması gecikir.',
          'Hipertrofi (kas büyümesi) üç mekanizmayla açıklanır: mekanik gerilim, metabolik stres ve kas hasarı. En belirleyicisi mekanik gerilimdir: kas, yüksek kuvvet üretirken gerilir. Bu yüzden "kası hissetmek" değil, yükü zamanla artırmak esastır.',
          'Kas lifleri iki ana tiptir: tip I (yavaş, dayanıklı) ve tip II (hızlı, güçlü). Ağır ve patlayıcı çalışma tip II lifleri; uzun süreli düşük yoğunluk tip I lifleri devreye alır. İyi program ikisini de çalıştırır.',
          'Kas protein sentezi, antrenmandan sonra 24–48 saat yükselir. Bu pencere, toparlanma ve beslenmeyle desteklenir. Aynı kası 48 saat içinde tekrar ağır çalıştırmak, sentezi değil yıkımı artırır.',
          'Yaşla birlikte kas kütlesi azalır (sarkopeni). Direnç antrenmanı, bu kaybı yavaşlatan en etkili araçtır. 60 yaşında başlayan biri bile belirgin güç kazanabilir; kas, yaştan bağımsız olarak uyarana yanıt verir.',
        ],
      },
      {
        type: 'table',
        title: 'Uyaran türleri',
        columns: [
          { key: 'uyaran', label: 'Uyaran' },
          { key: 'hedef', label: 'Hedef' },
          { key: 'tipik', label: 'Tipik çalışma' },
        ],
        rows: [
          { uyaran: 'Maksimal kuvvet', hedef: 'Sinir adaptasyonu', tipik: '1–5 tekrar, %85–95' },
          { uyaran: 'Hipertrofi', hedef: 'Kas hacmi', tipik: '6–12 tekrar, %65–80' },
          { uyaran: 'Kuvvet-dayanıklılık', hedef: 'Tekrar kapasitesi', tipik: '15–25 tekrar, %50–65' },
          { uyaran: 'Güç (power)', hedef: 'Hız × kuvvet', tipik: 'Patlayıcı, hafif-orta yük' },
        ],
        note: 'Aynı hareket, farklı yük ve tekrarla farklı adaptasyon üretir.',
      },
    ],
  },

  {
    id: 'programlama-modelleri',
    title: 'Programlama Modelleri',
    kicker: 'Lineer · Dalgalı · Blok',
    intro:
      'Program, hareket listesi değil, yükün zaman içinde nasıl değişeceğinin planıdır.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Lineer programlama, yükü her hafta kademeli artırır. Yeni başlayanlar için en basit ve etkili modeldir: her hafta 2,5 kg ekle, tekrar aralığını koru. İlerleme durduğunda model değişir.',
          'Dalgalı (undulating) programlama, yükü hafta içinde değiştirir. Bir gün ağır (3–5 tekrar), bir gün orta (8–10), bir gün hafif-yoğun (12–15). Bu, hem kuvvet hem hipertrofi hedefleyenler için verimlidir ve monotonluğu kırar.',
          'Blok programlama, dönemleri ayırır: 4–6 hafta hipertrofi, sonra 3–4 hafta kuvvet, sonra 2–3 hafta güç/patlama. Her blok bir sonrakine zemin hazırlar. Bu model, ileri seviye ve müsabık sporcular için uygundur.',
          'Hacim ve yoğunluk ters orantılıdır: hacim artarsa yoğunluk düşer, yoğunluk artarsa hacim düşer. İkisini aynı anda artırmak, toparlanmayı aşar. Program, bu dengeyi korumalıdır.',
          'Deload (azaltma) haftası, her 4–8 haftada bir yapılır. Hacim %40–50 düşürülür, yoğunluk korunur. Amaç, birikmiş yorgunluğu atmak ve süper telafiye zemin hazırlamaktır. Deload, gerileme değil, yatırımdır.',
        ],
      },
      {
        type: 'cards',
        title: 'Dört model',
        columns: 2,
        items: [
          { icon: 'TrendingUp', title: 'Lineer', body: 'Her hafta +2,5 kg. Yeni başlayan için ideal.' },
          { icon: 'Waves', title: 'Dalgalı', body: 'Hafta içi yük değişir. Kuvvet + hacim.' },
          { icon: 'Layers', title: 'Blok', body: 'Dönemler: hipertrofi → kuvvet → güç.' },
          { icon: 'RotateCcw', title: 'Deload', body: '4–8 haftada bir. Hacim yarıya, yoğunluk sabit.' },
        ],
      },
    ],
  },

  {
    id: 'hareket-patternleri',
    title: 'Yedi Temel Hareket Modeli',
    kicker: 'İtiş · Çekiş · Hinge · Squat',
    intro:
      'Kas değil, hareket modeli düşün. Yedi model, tüm vücudu dengeli çalıştırır.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Squat (çömelme): diz dominant itiş. Quadriceps, kalça ve core. Örnek: back squat, front squat, lunge, leg press. Hayatın her yerinde çömelip kalkarız; bu model, günlük yaşamın temelidir.',
          'Hinge (kalça menteşesi): kalça dominant çekiş. Hamstring, kalça, sırt. Örnek: deadlift, Romanian deadlift, hip thrust, kettlebell swing. Yerden bir şey kaldırmak bu modeldir.',
          'Dikey itiş: omuz. Örnek: overhead press, pike push-up. Yatay itiş: göğüs, ön omuz, triceps. Örnek: bench press, şınav, dips.',
          'Dikey çekiş: sırt, biceps. Örnek: barfiks, lat pulldown. Yatay çekiş: sırt, arka omuz, biceps. Örnek: barbell row, cable row, face pull. Çekiş, itişten en az eşit hacimde olmalıdır; aksi hâlde omuz dengesi bozulur.',
          'Taşıma (carry) ve rotation: core ve kavrama. Örnek: farmer’s walk, suitcase carry, Pallof press. Bu modeller, günlük hayatta en çok ihmal edilen ama en işlevsel olanlardır.',
        ],
      },
      {
        type: 'table',
        title: 'Hareket modeli haritası',
        columns: [
          { key: 'model', label: 'Model' },
          { key: 'kas', label: 'Ana kaslar' },
          { key: 'ornek', label: 'Örnek' },
        ],
        rows: [
          { model: 'Squat', kas: 'Quad, kalça, core', ornek: 'Back squat, lunge' },
          { model: 'Hinge', kas: 'Hamstring, kalça, sırt', ornek: 'Deadlift, RDL' },
          { model: 'Dikey itiş', kas: 'Omuz, triceps', ornek: 'Overhead press' },
          { model: 'Yatay itiş', kas: 'Göğüs, omuz, triceps', ornek: 'Bench, şınav' },
          { model: 'Dikey çekiş', kas: 'Lat, biceps', ornek: 'Barfiks' },
          { model: 'Yatay çekiş', kas: 'Sırt, arka omuz', ornek: 'Row, face pull' },
          { model: 'Taşıma/rotasyon', kas: 'Core, kavrama', ornek: 'Farmer walk' },
        ],
        note: 'Haftada her modeli en az bir kez çalıştır.',
      },
    ],
  },

  {
    id: 'kardiyo-bilimi',
    title: 'Kardiyo: Bölge 2 ve HIIT',
    kicker: 'Aerobik · Anaerobik · VO2max',
    intro:
      'Kardiyo, "yağ yakma" değil, kalp ve mitokondri eğitimidir. Doğru doz, hem sağlık hem performans getirir.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Bölge 2 (zone 2), konuşabildiğin ama şarkı söyleyemediğin tempodur. Kalp hızı maksimumun %60–70’i. Bu tempoda vücut, yağ ve oksijeni verimli kullanır; mitokondri yoğunluğu artar. Haftada 120–180 dakika, temel aerobik kapasite için yeterlidir.',
          'HIIT (yüksek yoğunluklu interval), kısa patlamalar ve dinlenme döngüsüdür. Örnek: 30 saniye sprint / 90 saniye yürüyüş, 8 tur. HIIT, VO2max’ı hızlı artırır ama toparlanma maliyeti yüksektir. Haftada 2 seansı geçmemelidir.',
          'Kardiyo, kuvvet antrenmanını bozar mı? Aynı seansta ağır kuvvet sonrası uzun kardiyo, toparlanmayı zorlar. Mümkünse ayır: kuvvet günleri ağırlık, ayrı günler kardiyo. Aynı gün yapılacaksa, önce kuvvet sonra kardiyo.',
          'VO2max, aerobik kapasitenin en güçlü göstergesidir ve tüm nedenlere bağlı ölüm riskiyle ters ilişkilidir. Düzenli interval ve bölge 2 çalışması, VO2max’ı artırır. Bu, uzun vadeli sağlık yatırımıdır.',
          'Adım sayısı, en basit kardiyo ölçüsüdür. Günde 7.000–10.000 adım, hareketsizliğin risklerini azaltır. Adım, antrenmanın yerini tutmaz ama temel hareket zeminidir. Asansör yerine merdiven, en ucuz kardiyodur.',
        ],
      },
      {
        type: 'table',
        title: 'Kardiyo dozları',
        columns: [
          { key: 'tur', label: 'Tür' },
          { key: 'sure', label: 'Süre' },
          { key: 'frekans', label: 'Frekans' },
          { key: 'etki', label: 'Etki' },
        ],
        rows: [
          { tur: 'Bölge 2', sure: '30–60 dk', frekans: '3–4×/hafta', etki: 'Aerobik taban' },
          { tur: 'HIIT', sure: '12–20 dk', frekans: '2×/hafta', etki: 'VO2max' },
          { tur: 'Tempolu yürüyüş', sure: '20–40 dk', frekans: 'Günlük', etki: 'Aktif toparlanma' },
          { tur: 'Adım hedefi', sure: '—', frekans: 'Günlük', etki: 'Hareket zemini' },
        ],
        note: 'HIIT toparlanma ister; haftada 2 seansı geçirme.',
      },
    ],
  },

  {
    id: 'beslenme-makro',
    title: 'Makrolar: Protein, Karbonhidrat, Yağ',
    kicker: 'Kalori · Dağılım · Zamanlama',
    intro:
      'Kalori miktarı kiloyu, makro dağılımı vücut kompozisyonunu ve performansı belirler.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Protein, kas onarımının temelidir. Genel referans 1,6 g/kg; yoğun antrenmanda 2,0 g/kg’a kadar çıkabilir. Protein, öğünlere dağıtılmalıdır: her öğünde 25–40 g. Tek öğünde yığmak, sentezi artırmaz.',
          'Karbonhidrat, antrenman yakıtıdır. Yoğun antrenman günlerinde daha fazla, dinlenme günlerinde daha az. Tamamen kesmek, güç ve dayanıklılığı düşürür. Kaynak seçimi önemlidir: tam tahıl, meyve, sebze, baklagil.',
          'Yağ, hormon sağlığı için gereklidir. Toplam kalorinin %20–35’i. Çok düşük yağ, testosteron ve enerji düzeyini düşürür. Zeytinyağı, kuruyemiş, avokado, yağlı balık iyi kaynaklardır.',
          'Kalori açığı (kilo vermek için) ve fazlası (kilo almak için) kademeli olmalıdır. Haftada %0,5–1 vücut ağırlığı değişimi sürdürülebilir. Aşırı açık, kas kaybı ve performans düşüşü getirir.',
          'Öğün zamanlaması, toplamdan daha az önemlidir; ancak antrenman öncesi/sonrası beslenme performansı etkiler. Antrenmandan 2–3 saat önce kompleks karbonhidrat; sonrasında protein + karbonhidrat. "Anabolik pencere" sanıldığı kadar dar değildir; günlük toplam önemlidir.',
        ],
      },
      {
        type: 'cards',
        title: 'Dört makro kuralı',
        columns: 2,
        items: [
          { icon: 'Beef', title: 'Protein', body: '1,6–2,0 g/kg. Öğünlere dağıt, tek öğünde yığma.' },
          { icon: 'Utensils', title: 'Karbonhidrat', body: 'Antrenman yakıtı. Tamamen kesme.' },
          { icon: 'Droplets', title: 'Yağ', body: 'Kalorinin %20–35’i. Hormon sağlığı.' },
          { icon: 'Scale', title: 'Kalori', body: 'Haftada %0,5–1 değişim. Sürdürülebilir.' },
        ],
      },
      {
        type: 'callout',
        tone: 'info',
        title: 'Takviye gerçeği',
        body:
          'Takviyeler, beslenmenin yerini tutmaz. En kanıtlı takviyeler: kreatin monohidrat (güç/hacim), protein tozu (pratiklik), kafein (performans), D vitamini (eksikse). Geri kalanı çoğunlukla pazarlamadır. Önce yemek, sonra takviye.',
      },
    ],
  },

  {
    id: 'uyku-performans',
    title: 'Uyku ve Performans',
    kicker: 'Derin uyku · Hormon · Hafıza',
    intro:
      'Uyku, antrenmanın görünmeyen üçte biridir. Uykusuz sporcu, antrenmanı boşa harcar.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Derin uyku (yavaş dalga) sırasında büyüme hormonu salgılanır ve kas onarımı gerçekleşir. REM uykusu ise motor öğrenme ve hafıza konsolidasyonu sağlar. Teknik öğrenmek istiyorsan, REM uykusu pazarlık konusu değildir.',
          'Uyku eksikliği, reaksiyon süresini ve karar kalitesini bozar. Bu, dövüş sporlarında ve trafikte doğrudan risktir. 24 saat uykusuzluk, alkolün yasal sınırına benzer bilişsel bozulma yaratır.',
          'Uyku hijyeni: aynı saatte yat/kalk, karanlık ve serin oda (18–20 °C), yatmadan 1 saat önce ekransız zaman, kafeini öğleden sonra kesmek. Alkol, uykuya dalmayı kolaylaştırır ama uykuyu böler; kaliteyi düşürür.',
          'Öğle uykusu (nap), 20 dakikayı geçmemelidir. Uzun öğle uykusu, gece uykusunu bozar ve uyku ataleti (grogginess) yaratır. Kısa nap, öğleden sonra performansını artırır.',
          'Uyku takibi, basit bir günlükle yapılabilir. Yatış-kalkış saati, uyku kalitesi (1–5) ve sabah enerjisi not edilir. Paternler, sorunun kaynağını gösterir. Kronik uykusuzlukta hekime başvur; horlama ve apne, performansı bozar.',
        ],
      },
      {
        type: 'table',
        title: 'Uyku kontrol listesi',
        columns: [
          { key: 'madde', label: 'Madde' },
          { key: 'hedef', label: 'Hedef' },
        ],
        rows: [
          { madde: 'Süre', hedef: '7–9 saat' },
          { madde: 'Düzen', hedef: 'Aynı saat ±30 dk' },
          { madde: 'Oda', hedef: 'Karanlık, 18–20 °C' },
          { madde: 'Kafein', hedef: '14:00 sonrası yok' },
          { madde: 'Ekran', hedef: 'Yatmadan 1 saat önce bırak' },
        ],
      },
    ],
  },

  {
    id: 'evde-antrenman',
    title: 'Evde Antrenman',
    kicker: 'Vücut ağırlığı · Direnç bandı',
    intro:
      'Spor salonu olmadan da kuvvet kazanılır; sadece yüklenme biçimi değişir.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Vücut ağırlığı, kaldıraç değiştirilerek zorlaştırılır. Şınavda ayakları yükseltmek, göğse daha çok yük bindirir. Squat’ta tek bacak (pistol squat) veya tempo (3 saniye in, 3 saniye kalk) zorluğu artırır.',
          'Direnç bandı, ev antrenmanının en verimli aracıdır. Ucuz, hafif ve eklem dostudur. Band ile row, press, squat, glute bridge yapılabilir. Band direnci, gerginlikle artar; hareketin sonunda en zor noktadadır.',
          'Evde program: haftada 3 gün, tüm vücut. Her gün 5 hareket: squat, şınav, row (band), hinge (band/tek bacak), core (plank). 3–4 set, 8–15 tekrar. İlerleme, tempo ve kaldıraçla sağlanır.',
          'Isınma, evde de şarttır. 5 dakika yerinde hareket, kol-omuz çevirme, kalça açma ve boş hareket provası. Isınmadan yapılan şınav, omuz sakatlığı üretir.',
          'Ev antrenmanının sınırı, alt vücut yüklenmesidir. Ağır squat için vücut ağırlığı yetersiz kalabilir. Çözüm: tek bacak varyantları, tempo, band, sırt çantasına kitap/ağırlık koymak. Yük, hayal gücüyle artar.',
        ],
      },
      {
        type: 'cards',
        title: 'Ev programı',
        columns: 2,
        items: [
          { icon: 'Dumbbell', title: 'Squat', body: 'Tek bacak / tempo / band.' },
          { icon: 'Activity', title: 'Şınav', body: 'Ayak yükselt, dirsek açısı değiştir.' },
          { icon: 'Layers', title: 'Band row', body: 'Kapıya bağla, sırtı çek.' },
          { icon: 'Timer', title: 'Plank', body: 'Core stabilizasyonu. Süre artır.' },
        ],
      },
    ],
  },

  {
    id: 'sakatlik-rehab',
    title: 'Sakatlıktan Dönüş',
    kicker: 'Ağrı · Kademe · Güven',
    intro:
      'Sakatlıktan dönüş, cesaret değil sabır işidir. Erken dönüş, nüksü getirir.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'İlk hedef, ağrısız hareket açıklığıdır. Sakat bölge, tam hareket aralığında ağrısız çalışana kadar yüklenmez. Bu aşamada mobilite ve hafif izometrik çalışma yapılır.',
          'İkinci hedef, kuvvetin yeniden inşasıdır. Düşük yükle başlanır, kademeli artırılır. Sakat bölge kadar, çevre kaslar ve zincir de çalıştırılır. Örneğin diz sakatlığında kalça ve ayak bileği güçlendirilir.',
          'Üçüncü hedef, spora özgü harekettir. Teknik driller, hafif yük ve kontrollü tempo. Ağrı artarsa bir adım geri gidilir. Bu, gerileme değil, ayarlamadır.',
          'Ağrı kuralı: 24 saat kuralı. Antrenmandan sonraki gün ağrı, antrenman öncesinden fazlaysa yük fazla demektir. Ağrı 2/10’u geçmiyorsa devam; geçiyorsa azalt.',
          'Psikolojik bariyer, fiziksel kadar gerçektir. Sakatlık sonrası kişi, aynı hareketten korkar. Kademeli maruz bırakma ve güven inşası gerekir. Bu, dövüşte de sporda da aynıdır.',
        ],
      },
      {
        type: 'table',
        title: 'Dönüş aşamaları',
        columns: [
          { key: 'asama', label: 'Aşama' },
          { key: 'odak', label: 'Odak' },
          { key: 'kriter', label: 'Geçiş kriteri' },
        ],
        rows: [
          { asama: '1 · Hareket', odak: 'Ağrısız açıklık', kriter: 'Tam aralık, ağrısız' },
          { asama: '2 · Kuvvet', odak: 'İzometrik → dinamik', kriter: 'Simetrik güç' },
          { asama: '3 · Spor', odak: 'Teknik drill', kriter: 'Ağrısız tam yük' },
          { asama: '4 · Tam dönüş', odak: 'Müsabaka', kriter: 'Hekim onayı' },
        ],
        note: 'Her aşama, bir öncekinin kriteri sağlanmadan geçilmez.',
      },
    ],
  },
]
