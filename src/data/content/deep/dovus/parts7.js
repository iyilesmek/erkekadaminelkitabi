export const swordsParts7 = [
  {
    id: 'bjj-guard',
    title: 'BJJ: Guard Oyunu',
    kicker: 'Kapalı · Açık · Yarım',
    intro:
      'Guard, alttaki dövüşçünün bacaklarını kalkan olarak kullandığı pozisyondur. Doğru oynanan guard, üstteki rakibi kilitler.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Guard, BJJ’nin kalbidir. Alt pozisyonda olmak dezavantaj gibi görünse de, guard doğru oynandığında üstteki rakibi kontrol eder ve bitirici fırsatlar yaratır. Guard’ı kaybeden dövüşçü, savunmaya geçer.',
          'Kapalı guard, bacakların rakibin beline kilitlendiği pozisyondur. Rakip baskı yapamaz, ancak sen de hareket edemezsin. Kapalı guard’dan açma (open), sweep ve submission aranır. Bacak kilidi çok sıkı olmamalı; rakibin nefesini kesmemeli.',
          'Açık guard, bacakların rakibin gövdesine baskı yaptığı, ayakların yerde olduğu pozisyondur. Daha hareketlidir; sweep, triangle ve omoplata için fırsat verir. Ancak rakip geçiş (pass) yapmaya çalışır.',
          'Yarım guard, bir bacağın rakibin bacağı arasında kaldığı pozisyondur. Geçişi durdurmak ve tam guard’a dönmek için kullanılır. Derin yarım guard (deep half), sweep için güçlü bir pozisyondur.',
          'Guard oyunu, kalça hareketi ve çerçeve (frame) üzerine kuruludur. Kalça kaçışı, rakibin ağırlığını dağıtır; çerçeve, mesafe açar. Guard’ı korumak, sürekli küçük ayarlamalar gerektirir.',
        ],
      },
      {
        type: 'table',
        title: 'Guard türleri',
        columns: [
          { key: 'guard', label: 'Guard' },
          { key: 'avantaj', label: 'Avantaj' },
          { key: 'risk', label: 'Risk' },
        ],
        rows: [
          { guard: 'Kapalı guard', avantaj: 'Kontrol', risk: 'Geçiş (pass)' },
          { guard: 'Açık guard', avantaj: 'Hareket, sweep', risk: 'Bacak geçişi' },
          { guard: 'Yarım guard', avantaj: 'Geçişi durdur', risk: 'Sıkışma' },
          { guard: 'Deep half', avantaj: 'Sweep', risk: 'Yan kontrol' },
        ],
        note: 'Her guard’ın bir geçişi vardır; guard oyunu, sürekli denge.',
      },
      {
        type: 'cards',
        title: 'Guard ilkeleri',
        columns: 2,
        items: [
          { icon: 'RotateCcw', title: 'Kalça', body: 'Kalça hareketi, guard’ın motoru. Kaçış ve sweep buradan gelir.' },
          { icon: 'Shield', title: 'Çerçeve', body: 'Kollar ve dizlerle mesafe aç. Çerçeve olmadan baskı ezici olur.' },
          { icon: 'Layers', title: 'Sürekli ayar', body: 'Guard statik değil. Küçük ayarlamalarla korunur.' },
          { icon: 'Timer', title: 'Sabır', body: 'Sweep ve submission için doğru anı bekle. Panik, pozisyon kaybettirir.' },
        ],
      },
    ],
  },

  {
    id: 'bjj-guard-gecisi',
    title: 'BJJ: Guard Geçişi',
    kicker: 'Toreando · Knee slice · Leg drag',
    intro:
      'Guard geçişi, üstteki dövüşçünün alt pozisyonu kırıp yan kontrol veya mount’a ulaşmasıdır.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Toreando (bullfighter) geçişi, rakibin bacaklarını yana süpürüp gövdeye geçmektir. Bacaklar kontrol edilir, kalça yana kaydırılır, yan kontrole geçilir. Hızlı ve etkilidir; ancak bacak kontrolü kaybedilirse guard geri gelir.',
          'Knee slice, bir dizin rakibin bacağının üzerinden geçirilerek yan kontrole ulaşılmasıdır. Diz yere yakın geçer, gövde baskı yapar. Rakip yarım guard’a çekmeye çalışırsa, diz ile engellenir.',
          'Leg drag, rakibin bacağını yana çekip kalçayı sabitlemektir. Bu, açık guard’a karşı etkilidir. Bacak çekilince, rakip döner ve sırt açılır; yan kontrol veya sırt kontrolüne geçilir.',
          'Geçiş savunması, guard’ı geri kazanmaktır. Kalça kaçışı, çerçeve ve bacak kontrolü; geçişi durdurmanın üç aracıdır. Rakip geçmeye çalışırken, bacak ile çerçeve kurup kalçayı geri almak gerekir.',
          'Geçiş, sabır ve baskı işidir. Acele eden dövüşçü, guard’ı kaybeder. Yavaş ve kontrollü geçiş, pozisyonu kalıcı kılar. Bu, BJJ’nin “pozisyon önce” ilkesinin bir yansımasıdır.',
        ],
      },
      {
        type: 'table',
        title: 'Geçiş teknikleri',
        columns: [
          { key: 'gecis', label: 'Geçiş' },
          { key: 'hedef', label: 'Hedef' },
          { key: 'risk', label: 'Risk' },
        ],
        rows: [
          { gecis: 'Toreando', hedef: 'Yan kontrol', risk: 'Bacak kontrolü kaybı' },
          { gecis: 'Knee slice', hedef: 'Yan kontrol', risk: 'Yarım guard' },
          { gecis: 'Leg drag', hedef: 'Yan / sırt', risk: 'Dönüş' },
          { gecis: 'Over-under', hedef: 'Yan kontrol', risk: 'Sıkışma' },
        ],
        note: 'Geçiş, hız değil baskı ve kontrol işidir.',
      },
    ],
  },

  {
    id: 'guc-gelistirme',
    title: 'Dövüşçü İçin Güç Geliştirme',
    kicker: 'Kuvvet · Güç · Patlama',
    intro:
      'Dövüşçü gücü, vücut geliştirme gücünden farklıdır. Amaç büyümek değil, kullanılabilir güç üretmektir.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Dövüşçü için güç antrenmanı, fonksiyonel olmalıdır. Amaç, kası büyütmek değil, hareket sırasında güç üretmektir. Squat, deadlift, bench press ve barfiks; temel kuvvet hareketleridir. Ancak dövüşçü, bu hareketleri patlayıcılıkla birleştirir.',
          'Patlayıcı güç (power), kuvvet ile hızın çarpımıdır. Bir yumruk veya tekme, patlayıcı gücün ürünüdür. Plyometrik sıçrama, medicine ball atışı ve patlayıcı squat; patlayıcı gücü geliştirir.',
          'Kuvvet antrenmanı, dövüş antrenmanıyla dengelenmelidir. Haftada 2 seans kuvvet, 3–4 seans teknik/kondisyon yeterlidir. Aşırı kuvvet antrenmanı, teknik antrenmanı yorar ve toparlanmayı bozar.',
          'Core (gövde) gücü, tüm vuruşların temelidir. Yumruk ve tekme, gövde rotasyonundan güç alır. Plank, Russian twist, medicine ball rotasyonu; core gücünü geliştirir. Ancak core, sadece karın değil, sırt ve kalça zinciridir.',
          'Boyun gücü, dövüşçü için kritiktir. Boyun kasları, baş darbelerine karşı bir miktar koruma sağlar. Boyun köprüsü, boyun fleksiyonu ve ekstansiyonu; boyun gücünü geliştirir. Ancak aşırı zorlama, boyun sakatlığına yol açar.',
        ],
      },
      {
        type: 'table',
        title: 'Güç antrenmanı planı',
        columns: [
          { key: 'gun', label: 'Gün' },
          { key: 'odak', label: 'Odak' },
          { key: 'hareketler', label: 'Hareketler' },
        ],
        rows: [
          { gun: 'Pazartesi', odak: 'Alt vücut kuvveti', hareketler: 'Squat, deadlift, lunge' },
          { gun: 'Çarşamba', odak: 'Üst vücut kuvveti', hareketler: 'Bench, barfiks, row' },
          { gun: 'Cuma', odak: 'Patlayıcı güç', hareketler: 'Plyometri, medicine ball' },
        ],
        note: 'Kuvvet antrenmanı, teknik antrenmanın yerini almaz; onu destekler.',
      },
    ],
  },

  {
    id: 'esneklik-programi',
    title: 'Esneklik ve Mobilite Programı',
    kicker: 'Kalça · Omuz · Hamstring',
    intro:
      'Yüksek tekme, esneklikten çok mobilite ister. Doğru program, sakatlık riskini azaltır ve tekme menzilini artırır.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Esneklik, kasın uzayabilme kapasitesidir. Mobilite ise eklemin hareket açıklığıdır. Tekme için ikisi de gerekir. Ancak zorla esnetmek, sakatlık üretir. Kademeli ve düzenli çalışma, kalıcı esneklik sağlar.',
          'Kalça mobilitesi, tekme menzilinin temelidir. Kalça fleksörleri, iç rotasyon ve dış rotasyon; tekme mekaniğini belirler. 90/90 kalça germe, butterfly stretch ve pigeon pose; kalça mobilitesini geliştirir.',
          'Hamstring esnekliği, yüksek tekme için kritiktir. Ancak hamstringi zorla germek, yırtık riski taşır. Dinamik hamstring germe ve kademeli statik germe daha güvenlidir. Isınmadan statik germe yapılmaz.',
          'Omuz mobilitesi, yumruk ve klinç için önemlidir. Omuz sıkışması, yumruk gücünü ve klinç kontrolünü azaltır. Omuz çemberi, band dislokasyonu ve duvar kaydırma; omuz mobilitesini geliştirir.',
          'Mobilite rutini, antrenman öncesi dinamik, sonrası statik olmalıdır. Dinamik mobilite, kası ısıtır; statik germe, kası gevşetir. Antrenman öncesi uzun statik germe, performansı düşürebilir.',
        ],
      },
      {
        type: 'table',
        title: 'Mobilite rutini',
        columns: [
          { key: 'bolge', label: 'Bölge' },
          { key: 'hareket', label: 'Hareket' },
          { key: 'sure', label: 'Süre' },
        ],
        rows: [
          { bolge: 'Kalça', hareket: '90/90, butterfly', sure: '2×30 sn' },
          { bolge: 'Hamstring', hareket: 'Dinamik germe', sure: '2×10 tekrar' },
          { bolge: 'Omuz', hareket: 'Band dislokasyonu', sure: '2×12' },
          { bolge: 'Ayak bileği', hareket: 'Duvar kaydırma', sure: '2×10' },
          { bolge: 'Torasik', hareket: 'Rotasyon', sure: '2×8' },
        ],
        note: 'Antrenman öncesi dinamik, sonrası statik. Zorlama yok.',
      },
    ],
  },

  {
    id: 'boyun-govde-dayaniklilik',
    title: 'Boyun ve Gövde Dayanıklılığı',
    kicker: 'Koruma · Core · Nefes',
    intro:
      'Boyun ve gövde, dövüşçünün zırhıdır. Güçlü boyun, baş darbelerine karşı bir miktar koruma sağlar; güçlü gövde, vuruş gücünün temelidir.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Boyun kasları, baş darbelerine karşı bir tampon görevi görür. Ancak bu koruma sınırlıdır; sarsıntıyı tamamen önlemez. Boyun güçlendirme, yine de riski azaltır ve boyun ağrısını önler.',
          'Boyun köprüsü, boyun güçlendirmenin temel hareketidir. Sırtüstü yatıp kalçayı kaldırarak boyun üzerinde köprü kurulur. Bu hareket, boyun ekstansörlerini güçlendirir. Ancak boyun ağrısı varsa yapılmaz.',
          'Core dayanıklılığı, vuruş gücünün ve denge kontrolünün temelidir. Plank, side plank, hollow hold ve dead bug; core dayanıklılığını geliştirir. Core, sadece karın değil, sırt ve kalça zinciridir.',
          'Gövde dayanıklılığı, gövde vuruşlarına karşı da önemlidir. Güçlü karın kasları, gövde vuruşlarının etkisini bir miktar azaltır. Ancak iç organları korumaz; bu yüzden sparringde gövdeye güç kontrolü şarttır.',
          'Nefes kontrolü, gövde dayanıklılığının görünmez parçasıdır. Diyafram nefesi, gövdeyi stabilize eder ve toparlanmayı hızlandırır. Nefesi tutmak, gerginlik ve erken yorulma üretir.',
        ],
      },
      {
        type: 'cards',
        title: 'Dört egzersiz',
        columns: 2,
        items: [
          { icon: 'Shield', title: 'Boyun köprüsü', body: 'Boyun ekstansörlerini güçlendirir. Ağrı varsa yapma.' },
          { icon: 'Layers', title: 'Plank', body: 'Core stabilizasyonu. Gövde zincirini çalıştırır.' },
          { icon: 'Activity', title: 'Hollow hold', body: 'Derin core. Vuruş gücünün temeli.' },
          { icon: 'Wind', title: 'Diyafram nefesi', body: 'Gövde stabilizasyonu ve toparlanma.' },
        ],
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'Boyun güvenliği',
        body:
          'Boyun güçlendirme, kademeli yapılmalıdır. Ağrı, uyuşma veya baş dönmesi varsa derhal bırakılmalı ve sağlık kuruluşuna başvurulmalıdır. Boyun, en hassas bölgelerden biridir; zorlama ciddi sonuçlar doğurabilir.',
      },
    ],
  },

  {
    id: 'plyometrik',
    title: 'Plyometrik ve Patlayıcılık',
    kicker: 'Sıçrama · Yön değiştirme · Reaksiyon',
    intro:
      'Patlayıcılık, dövüşün görünmez motorudur. Bir yumruk veya tekme, saniyenin onda birinde patlar; bu, plyometrik eğitimin ürünüdür.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Plyometrik, kasın hızlı bir şekilde gerilip kısalmasıdır (stretch-shortening cycle). Sıçrama, yön değiştirme ve ani hızlanma bu mekanizmaya dayanır. Dövüşte her patlayıcı hareket, bu döngüyü kullanır.',
          'Kutu sıçraması (box jump), alt vücut patlayıcılığını geliştirir. Alçak kutudan başlanır, kademeli yükseltilir. İniş yumuşak olmalı; sert iniş, diz sakatlığı üretir. Kutu yüksekliği, form bozulmadan atlanabilen en yüksek seviye olmalıdır.',
          'Medicine ball atışı, üst vücut patlayıcılığını geliştirir. Rotasyonel atış, yumruk gücüne benzer bir hareket zinciri kullanır. Duvar veya partnerle yapılır. Amaç, hız ve gücü birleştirmektir.',
          'Yön değiştirme (agility), ring içinde mesafe yönetiminin temelidir. Konik drilleri, merdiven çalışması ve reaksiyon topları; yön değiştirme becerisini geliştirir. Ancak bu çalışmalar, dövüşe özgü hareketlerle birleştirilmelidir.',
          'Plyometrik, yorgunken yapılmaz. Yorgun kas, patlayıcı hareketi yanlış yapar ve sakatlanır. Plyometrik, antrenmanın başında ve taze kasla yapılır. Haftada 2 seans yeterlidir.',
        ],
      },
      {
        type: 'table',
        title: 'Plyometrik program',
        columns: [
          { key: 'hareket', label: 'Hareket' },
          { key: 'hedef', label: 'Hedef' },
          { key: 'set', label: 'Set × tekrar' },
        ],
        rows: [
          { hareket: 'Box jump', hedef: 'Alt vücut', set: '3×5' },
          { hareket: 'Medicine ball atış', hedef: 'Üst vücut', set: '3×6' },
          { hareket: 'Lateral bound', hedef: 'Yön değiştirme', set: '3×6' },
          { hareket: 'Depth jump', hedef: 'Reaktif güç', set: '3×4' },
        ],
        note: 'Taze kasla, antrenman başında. Yorgunken plyometrik yapılmaz.',
      },
    ],
  },

  {
    id: 'sparring-protokolu',
    title: 'Sparring Protokolü',
    kicker: 'Güç · Koruma · Amaç',
    intro:
      'Sparring, öğrenmenin laboratuvarıdır; ama yanlış yönetilirse sakatlık fabrikasına dönüşür.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Sparring, gerçek dövüşün kontrollü provasıdır. Amaç, kazanmak değil öğrenmektir. Bu yüzden sparring, kontrollü güçle (%20–30) ve net bir hedefle yapılır. Her sparring seansının bir odağı olmalıdır: mesafe, savunma, klinç veya belirli bir teknik.',
          'Koruyucu ekipman, sparringin ön koşuludur. Dişlik, kask, 16 oz eldiven, kaval koruyucu ve kasık koruyucu eksik olmamalıdır. Ekipman, riski azaltır ama sıfırlamaz; bu yüzden güç kontrolü her zaman önceliklidir.',
          'Sparring sıklığı, toparlanmayla dengelenmelidir. Haftada 2 seans yeterlidir; aşırı sparring, kronik yorgunluk ve sakatlık üretir. Sparring sonrası en az 48 saat toparlanma gerekir.',
          'Sparring partneri seçimi, gelişimi doğrudan etkiler. Kendinden çok güçlü partner, sürekli savunmada kalmaya yol açar; çok zayıf partner, gerçekçi olmayan bir güven verir. İdeal partner, benzer seviyede ve kontrollü çalışandır.',
          'Sparring sonrası değerlendirme, öğrenmenin anahtarıdır. Ne iyi gitti, ne kötü gitti, ne çalışılmalı? Video kaydı, bu değerlendirmeyi somutlaştırır. Antrenör geri bildirimi, kör noktaları açar.',
        ],
      },
      {
        type: 'table',
        title: 'Sparring kuralları',
        columns: [
          { key: 'kural', label: 'Kural' },
          { key: 'neden', label: 'Neden' },
        ],
        rows: [
          { kural: 'Güç %20–30', neden: 'Sakatlık riskini azaltır' },
          { kural: 'Tam ekipman', neden: 'Koruma sağlar' },
          { kural: 'Net hedef', neden: 'Öğrenmeyi odaklar' },
          { kural: 'Haftada max 2', neden: 'Toparlanma' },
          { kural: 'Video + geri bildirim', neden: 'Gelişim' },
        ],
        note: 'Sparring kazanmak için değil, öğrenmek içindir.',
      },
    ],
  },

  {
    id: 'antrenor-iliskisi',
    title: 'Antrenör Seçimi ve İlişkisi',
    kicker: 'Güven · Geri bildirim · Sınır',
    intro:
      'İyi antrenör, tekniği öğretir; büyük antrenör, dövüşçüyü inşa eder. Doğru antrenör, gelişimin en büyük kaldıracıdır.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Antrenör seçimi, branşa ve hedefe göre yapılır. Müsabaka hedefi varsa, müsabaka deneyimi olan antrenör gerekir. Sağlık ve hobi hedefi varsa, teknik ve güvenliği önceleyen antrenör uygundur. Antrenörün geçmişi, sertifikası ve öğrenci sonuçları araştırılmalıdır.',
          'İyi antrenör, tek bir stil dayatmaz. Dövüşçünün fiziksel özelliklerine ve hedefine göre stil uyarlar. Uzun boylu dövüşçüye mesafe oyunu, kısa boylu dövüşçüye iç mesafe oyunu öğretir. Kişiye özel yaklaşım, gelişimi hızlandırır.',
          'Geri bildirim, antrenörün en değerli aracıdır. İyi geri bildirim, spesifik ve yapıcıdır: “jab’de omzunu daha çok kaldır” gibi. Kötü geri bildirim, genel ve yıkıcıdır: “yetenek yok” gibi. Dövüşçü, hangi geri bildirimi aldığını fark etmelidir.',
          'Antrenör-dövüşçü ilişkisi, güven üzerine kuruludur. Dövüşçü, antrenörüne güvenmezse, söylediklerini uygulamaz. Güven, tutarlılık, dürüstlük ve karşılıklı saygıyla inşa edilir. Bu ilişki, bir mentorluk ilişkisidir.',
          'Sınırlar, sağlıklı ilişkinin parçasıdır. Antrenör, dövüşçünün sağlığını performanstan önce tutmalıdır. Aşırı antrenman, sakatlıkla dönüş veya kilo düşürme baskısı; sağlıksız ilişkinin işaretleridir. Dövüşçü, bu sınırları korumalıdır.',
        ],
      },
      {
        type: 'cards',
        title: 'İyi antrenör',
        columns: 2,
        items: [
          { icon: 'Target', title: 'Kişiye özel', body: 'Stil dayatmaz, dövüşçüye uyarlar.' },
          { icon: 'Quote', title: 'Spesifik geri bildirim', body: '“Şunu düzelt” der, “yetenek yok” demez.' },
          { icon: 'HeartHandshake', title: 'Güven', body: 'Tutarlılık ve dürüstlük. Mentorluk ilişkisi.' },
          { icon: 'Shield', title: 'Sağlık önce', body: 'Performans değil, sağlık önceliklidir.' },
        ],
      },
    ],
  },

  {
    id: 'korku-yonetimi-dovus',
    title: 'Dövüşte Korku Yönetimi',
    kicker: 'Kaygı · Adrenalin · Odak',
    intro:
      'Ring korkusu, zayıflık değil, hazırlık sinyalidir. Korkuyu yöneten dövüşçü, ondan güç alır.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Maç öncesi korku, evrenseldir. Kalp hızlanır, avuç terler, düşünceler hızlanır. Bu, bedenin savaş moduna geçişidir. Korkuyu bastırmak değil, yönetmek gerekir. Korku, dikkat ve enerji sağlar.',
          'Adrenalin, kısa vadede güç ve hız verir; uzun vadede enerji tüketir. Maç öncesi adrenalin patlaması, ilk rauntta hızlı tükenmeye yol açabilir. Bu yüzden deneyimli dövüşçü, ilk rauntta tempoyu kontrol eder.',
          'Nefes, korkunun en hızlı panzehiri. 4 saniye al, 6 saniye ver; 2–3 dakika. Bu, parasempatik sistemi devreye sokar ve kalp hızını düşürür. Nefes kontrolü, ring içinde de kullanılır: her yumrukta nefes ver.',
          'Görselleştirme, korkuyu tanıdık hâle getirir. Maçın zihinde provası, beklenmeyeni azaltır. Duruş, ilk hamle, savunma, kontra; zihinde canlandırılır. Ancak görselleştirme, gerçek antrenmanın yerini tutmaz; onu tamamlar.',
          'Odak, korkuyu yönetmenin zirvesidir. Dikkat, geçmiş hataya veya gelecek sonuca kayarsa, korku büyür. Şimdiki ana odaklanmak, korkuyu küçültür. Ring içinde tek hedef, bir sonraki hamledir.',
        ],
      },
      {
        type: 'table',
        title: 'Korku yönetimi araçları',
        columns: [
          { key: 'arac', label: 'Araç' },
          { key: 'ne_zaman', label: 'Ne zaman' },
          { key: 'etki', label: 'Etki' },
        ],
        rows: [
          { arac: 'Nefes', ne_zaman: 'Maç öncesi / içi', etki: 'Kalp hızı düşer' },
          { arac: 'Görselleştirme', ne_zaman: 'Maç öncesi', etki: 'Beklenmeyen azalır' },
          { arac: 'Rutin', ne_zaman: 'Maç öncesi', etki: 'Kontrol hissi' },
          { arac: 'Odak', ne_zaman: 'Maç içi', etki: 'Korku küçülür' },
        ],
        note: 'Korku bastırılmaz, yönetilir. Yönetilen korku, güce dönüşür.',
      },
    ],
  },

  {
    id: 'musabaka-gunu',
    title: 'Müsabaka Günü Protokolü',
    kicker: 'Zamanlama · Isınma · Toparlanma',
    intro:
      'Maç günü, kampın sınavıdır. Doğru protokol, formu zirveye taşır; yanlış protokol, haftaların emeğini boşa çıkarır.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Maç günü, rutin gün değildir. Uyku, beslenme ve ısınma, antrenmandakinden farklı planlanır. Amaç, zirve performansı yakalamaktır. Rutin, antrenmanda denenmeli; maç günü yeni bir şey denenmemelidir.',
          'Uyku, maç öncesi gece kritiktir. Ancak heyecan nedeniyle uyku bozulabilir. Bir önceki gece iyi uyumak, maç gecesi uykusuzluğun etkisini azaltır. Yatakta telefon ve ekran, uyku kalitesini düşürür.',
          'Beslenme, maç günü enerjiyi belirler. Maçtan 3–4 saat önce kompleks karbonhidrat ve orta protein; 1–2 saat önce hafif ara öğün. Tartı sonrası aşırı yemek, sindirim yükü yaratır ve performansı düşürür.',
          'Isınma, maçtan 30–45 dakika önce başlar. Dinamik mobilite, gölge boks, pad ve hafif sparring; bedeni maç moduna sokar. Isınma çok erken veya çok geç yapılırsa, form düşer. Zamanlama, deneyimle oturur.',
          'Maç sonrası toparlanma, bir sonraki maçın temelidir. Soğuma, hidrasyon, protein ve uyku; kas onarımını hızlandırır. Maç sonrası kutlama veya aşırı yemek, toparlanmayı geciktirir.',
        ],
      },
      {
        type: 'table',
        title: 'Maç günü zaman çizelgesi',
        columns: [
          { key: 'zaman', label: 'Zaman' },
          { key: 'eylem', label: 'Eylem' },
        ],
        rows: [
          { zaman: '4 saat önce', eylem: 'Ana öğün (karbonhidrat + protein)' },
          { zaman: '2 saat önce', eylem: 'Hafif ara öğün, sıvı' },
          { zaman: '45 dk önce', eylem: 'Isınma başlar' },
          { zaman: '15 dk önce', eylem: 'Eldiven, son hazırlık' },
          { zaman: 'Maç sonrası', eylem: 'Soğuma, sıvı, protein' },
        ],
        note: 'Rutin antrenmanda denenir; maç günü yeni bir şey yapılmaz.',
      },
    ],
  },
]
