export const savunmaParts4 = [
  {
    id: 'deniz-doktrini',
    title: 'Deniz Hakimiyeti ve Deniz Yolları',
    kicker: 'Boğaz · Açık deniz · Lojistik',
    intro:
      'Deniz, ticaretin ve enerjinin taşındığı yoldur. Deniz yollarını kontrol eden, ekonominin anahtarını tutar.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Deniz hakimiyeti (sea control), bir bölgede deniz yollarının kullanımını sağlama veya engelleme yeteneğidir. Bu, tüm denizi kontrol etmek değil, kritik zaman ve yerlerde üstünlük kurmaktır. Deniz hakimiyeti, sürekli değil; geçici ve yerel olabilir.',
          'Deniz yolları, dünya ticaretinin büyük kısmını taşır. Boğazlar (İstanbul, Çanakkale, Cebelitarık, Malakka, Hürmüz) stratejik darboğazlardır. Bu noktaların güvenliği, enerji ve gıda arzını doğrudan etkiler. Deniz güvenliği, ekonomik güvenlikle iç içedir.',
          'Denizaltı savaşı (ASW), deniz hakimiyetinin görünmez boyutudur. Denizaltı, tespit edilmesi zor, vurucu gücü yüksek bir tehdittir. Sonar, manyetik anomali dedektörü, helikopter ve deniz devriye uçakları; ASW araçlarıdır. Sessizlik, denizaltının hayatta kalma stratejisidir.',
          'Deniz mayını, ucuz ve etkili bir tehdittir. Liman ve boğazları kapatabilir, ticareti durdurabilir. Mayın temizleme (MCM), yavaş ve pahalı bir iştir. Bu asimetri, savunma planlamasında önemli yer tutar. Deniz mayını, deniz hakimiyetini tek başına engelleyebilir.',
          'Türkiye\'nin deniz stratejisi, üç deniz (Karadeniz, Ege, Akdeniz) ve iki boğazın yönetimiyle şekillenir. MİLGEM, İstif sınıfı, TCG Anadolu ve SİDA ailesi; bu coğrafyanın ihtiyaçlarına yanıt verir. Deniz hakimiyeti, platform sayısından çok, sürdürülebilir lojistik ve sensör ağı meselesidir.',
        ],
      },
      {
        type: 'table',
        title: 'Deniz tehditleri',
        columns: [
          { key: 'tehdit', label: 'Tehdit' },
          { key: 'etki', label: 'Etki' },
          { key: 'karsi', label: 'Karşı tedbir' },
        ],
        rows: [
          { tehdit: 'Denizaltı', etki: 'Gizli vuruş', karsi: 'ASW, sonar, helikopter' },
          { tehdit: 'Mayın', etki: 'Yol kapatma', karsi: 'MCM, mayın avcısı' },
          { tehdit: 'Füze', etki: 'Gemi vuruşu', karsi: 'Hava savunma, CIWS' },
          { tehdit: 'SİDA sürüsü', etki: 'Kitle, maliyet', karsi: 'Katmanlı savunma' },
        ],
        note: 'Deniz hakimiyeti yerel ve geçicidir; sürdürülebilirlik lojistiğe bağlıdır.',
      },
    ],
  },

  {
    id: 'zirhli-arac',
    title: 'Zırhlı Araç ve Tank Tasarımı',
    kicker: 'Koruma · Hareket · Ateş gücü',
    intro:
      'Zırhlı araç, koruma-hareket-ateş üçgeninde bir denge kurar. Üçü aynı anda maksimize edilemez.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Zırh, korumanın temelidir. Çelik, seramik, kompozit ve reaktif zırh; farklı tehditlere karşı farklı koruma sağlar. Reaktif zırh, patlayıcıyla gelen tehdidi dağıtır; ancak yanındaki piyadeye zarar verebilir. Aktif koruma sistemi (APS), gelen füzeyi havada durdurur; ama mühimmat ve algılama gerektirir.',
          'Hareket kabiliyeti, arazide hız ve manevradır. Paletli araç, zorlu arazide üstündür; tekerlekli araç, yollarda hızlı ve bakımı kolaydır. Motor gücü/ağırlık oranı, hareketi belirler. Ağır zırh, hareketi kısıtlar; hafif zırh, korumayı azaltır. Denge, görev profiline göre kurulur.',
          'Ateş gücü, ana silah ve atış kontrol sistemidir. Tank topu (120/125 mm), zırh delici ve patlayıcı mühimmat atar. Atış kontrol sistemi, hareket hâlinde isabet sağlar. Termal kamera ve lazer mesafe ölçer, gece ve mesafe avantajı verir. Ateş gücü, tek başına yeterli değil; sensör ve mürettebat eğitimi belirleyicidir.',
          'Mürettebat koruması: yangın söndürme, NBC (nükleer-biyolojik-kimyasal) koruma, otomatik doldurucu. Otomatik doldurucu, mürettebatı üçe düşürür ama bakım ve arıza riski taşır. Manual doldurma, dört kişi gerektirir ama daha güvenilirdir. Tasarım, felsefe seçimidir.',
          'Gelecek: insansız kule, aktif koruma, ağ bağlantısı ve hibrit tahrik. Tank, tek başına değil, insansız hava aracı ve piyade ile birlikte çalışır. "Tek platform" yaklaşımı yerini "sistem ailesi"ne bırakıyor. Zırhlı araç, bir ağın düğümü hâline geliyor.',
        ],
      },
      {
        type: 'cards',
        title: 'Üçgen',
        columns: 2,
        items: [
          { icon: 'Shield', title: 'Koruma', body: 'Çelik, seramik, reaktif, APS. Ağırlık ve maliyet.' },
          { icon: 'Footprints', title: 'Hareket', body: 'Palet/tekerlek, güç/ağırlık. Arazi ve yol.' },
          { icon: 'Crosshair', title: 'Ateş', body: 'Top + atış kontrol + sensör. Mürettebat.' },
          { icon: 'Network', title: 'Ağ', body: 'İHA, piyade, veri. Sistem ailesi.' },
        ],
      },
      {
        type: 'callout',
        tone: 'info',
        title: 'Üçgen dengesi',
        body:
          'Koruma, hareket ve ateş gücünü aynı anda maksimize etmek mümkün değildir. Ağır zırh hareketi kısıtlar; hafif araç korumayı azaltır. Doğru tasarım, görev profiline göre denge kurar. "En iyi tank" değil, "göreve en uygun tank" vardır.',
      },
    ],
  },

  {
    id: 'piyade-teknoloji',
    title: 'Piyade Teknolojisi',
    kicker: 'Silah · Optik · Koruma',
    intro:
      'Piyade, savaşın en temel birimidir. Teknoloji, piyadenin yükünü azaltmalı; artırmamalı.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Piyade tüfeği, kalibre ve ağırlık dengesidir. 5,56 mm hafif ve kontrol edilebilir; 7,62 mm daha güçlü ve menzilli. Modüler silah platformu, farklı görevlere uyarlanabilir. Optik (dürbün, red dot), gece görüş ve termal; nişan kalitesini artırır. Silah, aksesuar yuvasıyla genişletilebilir olmalı.',
          'Koruma: balistik yelek, kask, göz koruması. Seviye, tehdide göre seçilir; ağır koruma, hareketi kısıtlar. Plaka taşıyıcı, modularite sağlar. Kask, sadece balistik değil, darbe ve düşme koruması da sağlar. Koruma, konforla dengelenmelidir; aşırı ağırlık, yorgunluk ve yaralanma üretir.',
          'Haberleşme ve veri: telsiz, kulaklık, taktik ağ. Piyade, artık bir ağın düğümüdür; konum, hedef ve durum paylaşılır. Ancak elektronik bağımlılık, karıştırma ve pil ömrü sorunları getirir. Yedek iletişim (el işaretleri, düdük) her zaman gereklidir.',
          'Gece görüş ve termal, gece operasyonlarının anahtarıdır. NVG (gece görüş gözlüğü), düşük ışıkta görüş sağlar; termal, ısı farkıyla hedefi gösterir. Ancak her ikisi de karşı tedbirle (lazer, sis) etkisizleştirilebilir. Teknoloji, üstünlük değil, geçici avantajdır.',
          'Gelecek: exoskeleton, akıllı nişan sistemi, insansız lojistik. Ancak temel gerçek değişmez: piyade, dayanıklılık, disiplin ve eğitimle savaşır. Teknoloji, bu temeli güçlendirir; yerini tutmaz. En gelişmiş silah, kötü eğitimli bir askerde işe yaramaz.',
        ],
      },
      {
        type: 'table',
        title: 'Piyade sistemi',
        columns: [
          { key: 'bilesen', label: 'Bileşen' },
          { key: 'ornek', label: 'Örnek' },
          { key: 'denge', label: 'Denge' },
        ],
        rows: [
          { bilesen: 'Silah', ornek: 'Modüler tüfek', denge: 'Kalibre/ağırlık' },
          { bilesen: 'Optik', ornek: 'Red dot, termal', denge: 'Pil/ağırlık' },
          { bilesen: 'Koruma', ornek: 'Yelek, kask', denge: 'Koruma/hareket' },
          { bilesen: 'İletişim', ornek: 'Telsiz, ağ', denge: 'Bağımlılık/yedek' },
        ],
        note: 'Teknoloji yükü azaltmalı; artırmamalı.',
      },
    ],
  },

  {
    id: 'lojistik',
    title: 'Askeri Lojistik',
    kicker: 'İkmal · Bakım · Taşıma',
    intro:
      'Amatörler taktikle, profesyoneller lojistikle uğraşır. Ordu, midesiyle ve yakıtıyla yürür.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Lojistik, mühimmat, yakıt, yiyecek, su, yedek parça ve personelin doğru yere, doğru zamanda ulaştırılmasıdır. Bir tankın bir günlük yakıt tüketimi, bir ailenin aylık tüketiminden fazla olabilir. Lojistik kapasitesi, operasyonun süresini ve menzilini belirler.',
          'İkmal zinciri, tedarikçiden cepheye uzanan ağdır. Depo, taşıma, dağıtım ve stok yönetimi; her halka kritiktir. Tek bir halkadaki kopukluk, tüm zinciri durdurur. Bu yüzden lojistik, yedeklilik (redundancy) ve esneklik gerektirir. Tek yol, tek depo, tek tedarikçi; kırılganlık demektir.',
          'Bakım, ekipmanın kullanılabilirliğini belirler. Önleyici bakım (planlı), düzeltici bakım (arıza sonrası) ve kestirimci bakım (sensör tabanlı). Sortie oranı, bakım kapasitesiyle sınırlıdır. Yedek parça stoku, bakım hızını belirler. En iyi platform, bakımı yapılamıyorsa işe yaramaz.',
          'Taşıma: kara, deniz, hava. Hava taşımacılığı hızlı ama pahalı ve kapasitesi sınırlı; deniz taşımacılığı yavaş ama büyük hacimli. Stratejik taşıma (uzak mesafe) ve taktik taşıma (cephe içi) farklı araçlar gerektirir. Ağır ekipman (tank, obüs) için özel taşıyıcı gerekir.',
          'Lojistik güvenliği: konvoy koruması, rota güvenliği, depo savunması. Lojistik hatları, düşman için cazip hedeflerdir. Bir konvoyun durdurulması, cepheyi günlerce etkileyebilir. Bu yüzden lojistik, sadece taşıma değil, koruma ve planlama meselesidir. Savaş, lojistiğin gölgesinde kazanılır.',
        ],
      },
      {
        type: 'cards',
        title: 'Dört halka',
        columns: 2,
        items: [
          { icon: 'Package', title: 'İkmal', body: 'Mühimmat, yakıt, gıda, su. Doğru yer, doğru zaman.' },
          { icon: 'Wrench', title: 'Bakım', body: 'Önleyici, düzeltici, kestirimci. Sortie oranı.' },
          { icon: 'Ship', title: 'Taşıma', body: 'Kara, deniz, hava. Hız/hacim dengesi.' },
          { icon: 'Shield', title: 'Güvenlik', body: 'Konvoy, rota, depo. Lojistik hat = hedef.' },
        ],
      },
    ],
  },

  {
    id: 'istihbarat',
    title: 'İstihbarat Döngüsü',
    kicker: 'Toplama · Analiz · Yayma',
    intro:
      'İstihbarat, bilgi değil, karar için işlenmiş bilgidir. Ham veri, istihbarat değildir.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'İstihbarat döngüsü dört aşamadır: yönlendirme (ne bilinmeli?), toplama, işleme-analiz ve yayma. Yönlendirme, komutanın ihtiyacını belirler; her bilgi toplanmaz, ihtiyaç olan toplanır. Analiz, ham veriyi anlamlı hâle getirir; yayma, doğru kişiye, doğru zamanda ulaştırır.',
          'Kaynaklar: HUMINT (insan), SIGINT (sinyal), IMINT (görüntü), OSINT (açık kaynak). Her kaynağın güçlü ve zayıf yönü vardır. HUMINT derinlik sağlar ama yavaş ve riskli; SIGINT geniş kapsama ama şifreleme engeli; OSINT erişilebilir ama doğrulama gerektirir. İyi istihbarat, kaynakları birleştirir.',
          'Analiz, belirsizlikle çalışmaktır. Eksik bilgi, yanıltıcı bilgi ve kasıtlı dezenformasyon; analistin karşılaştığı gerçeklerdir. Olasılık dili ("muhtemelen", "kuvvetle ihtimal") kullanılır. Kesinlik iddiası, çoğu zaman cehaletin maskesidir. İyi analist, belirsizliği açıkça belirtir.',
          'Doğrulama ve çapraz kontrol, istihbaratın güvenilirliğini belirler. Tek kaynak, tek nokta arızasıdır. Farklı kaynakların aynı sonucu desteklemesi, güveni artırır. Yanlış istihbarat, yanlış karar ve kayıp demektir. Bu yüzden "kaynak güvenilirliği" ve "bilgi doğruluğu" ayrı değerlendirilir.',
          'İstihbarat ve karar: istihbarat, kararı vermez; karar vericiye seçenek sunar. Komutan, istihbaratı kendi muhakemesiyle birleştirir. "İstihbarat beni yanılttı" savunması, çoğu zaman analiz eksikliğini gizler. İstihbarat, bir araçtır; sorumluluk, karar vericide kalır.',
        ],
      },
      {
        type: 'table',
        title: 'Kaynaklar',
        columns: [
          { key: 'kaynak', label: 'Kaynak' },
          { key: 'guclu', label: 'Güçlü' },
          { key: 'zayif', label: 'Zayıf' },
        ],
        rows: [
          { kaynak: 'HUMINT', guclu: 'Derinlik, niyet', zayif: 'Yavaş, riskli' },
          { kaynak: 'SIGINT', guclu: 'Kapsam, hız', zayif: 'Şifreleme' },
          { kaynak: 'IMINT', guclu: 'Görsel kanıt', zayif: 'Yorum, hava' },
          { kaynak: 'OSINT', guclu: 'Erişim, genişlik', zayif: 'Doğrulama' },
        ],
        note: 'Tek kaynak, tek nokta arızasıdır.',
      },
    ],
  },

  {
    id: 'savunma-arge',
    title: 'Ar-Ge ve Teknoloji Yol Haritası',
    kicker: 'Temel · Uygulama · Üretim',
    intro:
      'Savunma teknolojisi, bir günde doğmaz. On yıllık bir sabır ve katmanlı yatırım ister.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Teknoloji hazırlık seviyesi (TRL), bir teknolojinin olgunluğunu ölçer: 1 (temel araştırma) ile 9 (operasyonel sistem) arası. Bir platformun TRL 9\'a ulaşması, yıllar alır. Ar-Ge, bu yolculuğun ilk aşamalarını; üretim, son aşamalarını kapsar. Ara aşamalar (prototip, test) atlanırsa, risk artar.',
          'Temel araştırma, üniversite ve enstitülerde yapılır; uzun vadeli ve belirsizdir. Uygulamalı araştırma, belirli bir teknolojiye odaklanır. Geliştirme, prototip ve test aşamasıdır. Üretim, seri hâle getirmedir. Her aşama, farklı yetenek ve finansman gerektirir. Tek aşamaya yatırım, zinciri kırar.',
          'Kritik teknolojiler: motor, radar, yarı iletken, malzeme, yazılım. Bu alanlarda dışa bağımlılık, operasyonel risk demektir. Yerli motor programı (KAAN için turbofan), yarı iletken üretimi ve AESA radar; stratejik önceliklerdir. Ancak her alanda tam bağımsızlık, gerçekçi değildir; önceliklendirme gerekir.',
          'Test altyapısı, Ar-Ge\'nin görünmez parçasıdır. Rüzgâr tüneli, statik test, uçuş testi, simülasyon. Test edilmeyen teknoloji, güvenilir değildir. Test altyapısına yatırım, platform geliştirmek kadar önemlidir. Hata, testte yakalanırsa ucuz; sahada ortaya çıkarsa pahalıdır.',
          'İş birliği: sanayi-üniversite, uluslararası ortaklık, teknoloji transferi. Ancak teknoloji transferi, genellikle en kritik teknolojiyi kapsamaz. Ortak üretim, bağımlılığı azaltabilir ama tam bağımsızlık sağlamaz. Ar-Ge, sabır ve süreklilik ister; siyasi dalgalanmalardan etkilenmemelidir.',
        ],
      },
      {
        type: 'cards',
        title: 'Dört aşama',
        columns: 2,
        items: [
          { icon: 'BookOpen', title: 'Temel', body: 'Üniversite, enstitü. Uzun vade, belirsiz.' },
          { icon: 'Hammer', title: 'Geliştirme', body: 'Prototip, test. Risk azaltma.' },
          { icon: 'Layers', title: 'Üretim', body: 'Seri hâle getirme. Kalite kontrol.' },
          { icon: 'Wrench', title: 'Test', body: 'Rüzgâr tüneli, simülasyon. Görünmez yatırım.' },
        ],
      },
      {
        type: 'callout',
        tone: 'info',
        title: 'Sabır yatırımı',
        body:
          'Savunma Ar-Ge\'si, bir seçim döneminde sonuç vermez. Motor, radar ve yarı iletken gibi kritik teknolojiler, on yıllık süreklilik ister. Siyasi dalgalanma, proje iptali ve bütçe kesintisi; en büyük risklerdir. Teknoloji, sabırla birikir; aceleyle değil.',
      },
    ],
  },

  {
    id: 'savunma-etik',
    title: 'Savunma, Etik ve Hukuk',
    kicker: 'Meşruiyet · Orantılılık · Hesap',
    intro:
      'Silahın gücü, hukuk ve etik çerçeveyle sınırlanmadığında, savunma değil tehdit olur.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Silahlı çatışma hukuku (insancıl hukuk), savaşın sınırlarını belirler: ayrım (siviller ve savaşanlar), orantılılık (sivil zarar ile askeri avantaj dengesi), gereklilik ve insanlık. Bu ilkeler, sadece hukuki değil, ahlaki çerçevedir. İhlal, savaş suçu olabilir.',
          'Otonom silah sistemleri, etik tartışmanın merkezindedir. Bir makinenin ölüm-kalım kararı vermesi, sorumluluk sorusunu doğurur. "Anlamlı insan kontrolü" ilkesi, birçok ülke ve kuruluş tarafından savunulur. Teknoloji ilerledikçe, hukuk ve etik çerçevenin güncellenmesi gerekir.',
          'İhracat kontrolü, savunma ticaretinin etik boyutudur. Bir silahın kimlere satılacağı, insan hakları ve bölgesel istikrar açısından değerlendirilir. İhracat, sadece ticari değil, siyasi ve ahlaki bir karardır. Denetimsiz ihracat, çatışmayı körükleyebilir.',
          'Şeffaflık ve hesap verebilirlik, savunma harcamalarının meşruiyetini sağlar. Kamu kaynaklarının kullanımı, ihale süreçleri ve proje denetimi; güvenin temelidir. Gizlilik gerekli olabilir, ancak tam şeffaflıksızlık, yolsuzluk ve verimsizlik riskini artırır.',
          'Savunma sanayiinde çalışanların etik sorumluluğu: tasarladıkları sistemlerin kullanımını düşünmek, kötüye kullanım riskini azaltmak. "Ben sadece mühendisim" savunması, sorumluluğu ortadan kaldırmaz. Etik kültür, teknik kültür kadar önemlidir. Güç, sorumlulukla anlam kazanır.',
        ],
      },
      {
        type: 'table',
        title: 'Hukuk ilkeleri',
        columns: [
          { key: 'ilke', label: 'İlke' },
          { key: 'anlam', label: 'Anlam' },
          { key: 'ornek', label: 'Örnek' },
        ],
        rows: [
          { ilke: 'Ayrım', anlam: 'Sivil/savaşan ayrımı', ornek: 'Sivili hedefleme' },
          { ilke: 'Orantılılık', anlam: 'Sivil zarar dengesi', ornek: 'Yoğun yerleşim' },
          { ilke: 'Gereklilik', anlam: 'Askeri zorunluluk', ornek: 'Aşırı güç' },
          { ilke: 'İnsanlık', anlam: 'Gereksiz acı yasağı', ornek: 'Yasak silah' },
        ],
        note: 'Güç, hukuk ve etik çerçeveyle anlam kazanır.',
      },
    ],
  },
]
