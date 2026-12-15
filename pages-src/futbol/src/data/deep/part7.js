export const part7 = [
  {
    id: 'xg',
    group: 'Analiz',
    title: 'xG ve veri devrimi: şansı ölçmek',
    kicker: 'Beklenti · Olasılık · Yorum',
    intro:
      'Beklenti golü (xG), bir şutun gol olma olasılığını ölçer. Amaç, sonucu değil, süreci anlamaktır.',
    paragraphs: [
      'Beklenti golü (expected goals, xG), bir şutun gol olma olasılığını yüzde olarak ifade eden bir metriktir. Örneğin 0,05 xG değeri, o şutun benzer koşullarda yaklaşık yirmide bir oranında gol olduğunu gösterir. Bu metrik, binlerce maçtan toplanan verilerle, şutun konumu, açısı, vuruş biçimi, savunmacı baskısı ve kaleci konumu gibi değişkenler kullanılarak hesaplanır. Amaç, bir maçın sonucunu tahmin etmek değil, performansı şanstan ayırmaktır.',
      'Futbol analizinde uzun süre yalnızca şut sayısı, topa sahip olma yüzdesi ve pas isabeti gibi basit metrikler kullanıldı. Ancak bu metrikler yanıltıcıydı: otuz şut atan bir takım, üç şut atan takıma yenilebiliyordu. xG, bu yanılsamayı kırdı. Çünkü her şut eşit değildi; ceza sahasının ortasından atılan bir şut, otuz metreden atılan bir şuttan onlarca kat daha değerliydi. xG, bu farkı sayısallaştırdı.',
      'xG modeli, temelde bir olasılık hesabıdır. Model, geçmişte atılan binlerce şutun sonucunu inceler ve hangi koşulların gol olasılığını artırdığını öğrenir. Bir şutun konumu, kaleye uzaklığı, açısı, ayak mı kafa mı olduğu, savunmacı sayısı, pasın türü ve kaleci pozisyonu gibi değişkenler, modele girdi olarak verilir. Model, bu değişkenleri ağırlıklandırarak bir olasılık üretir. Ancak model, bir kehanet değildir; bir olasılık tahminidir.',
      'xG’nin en önemli kullanımı, şans ile beceriyi ayırmaktır. Bir maçta 2,5 xG üretip 0 gol atan takım, aslında iyi oynamış ama şanssız olmuştur. Buna karşılık 0,8 xG ile 2 gol atan takım, şanslı olmuştur. Bu ayrım, teknik direktörler için kritiktir: sonuç kötü olsa da süreç iyiyse, panik yapmamak gerekir. Tersine, sonuç iyi olsa da süreç kötüyse, rehavete kapılmamak gerekir.',
      'xG, tek maç için sınırlı bir gösterge olabilir; çünkü futbol, düşük skorlu bir oyundur ve tek bir şut maçı belirleyebilir. Ancak on maçlık bir seride xG, gerçek performansı çok daha iyi yansıtır. Bu yüzden analistler, xG’yi tek maçtan çok, sezon genelinde ve eğilim olarak okur. Yüz maçlık bir örneklemde, xG ile gerçek gol sayısı arasındaki fark daralır.',
      'xG’nin bir alt türü olan xGA (beklenti yenilen gol), takımın savunma performansını ölçer. Rakibin ürettiği xG, takımın ne kadar tehlikeli pozisyon verdiğini gösterir. İyi bir savunma takımı, düşük xGA üretir. Bu metrik, savunmayı yalnızca gol yememek üzerinden değil, pozisyon kalitesi üzerinden değerlendirmeyi sağlar. Bir kaleci, çok kurtarış yapıyorsa, bu ya iyi bir kaleci olduğunu ya da savunmanın çok pozisyon verdiğini gösterir.',
      'Post-shot xG (şut sonrası xG), şutun çekildikten sonraki yörüngesini de hesaba katar. Topun kaleye doğru gidişi, hızı ve köşeye yakınlığı, bu modele eklenir. Bu, kalecinin kurtarışının değerini ölçmeyi sağlar. Kaleci, yüksek post-shot xG’li bir şutu kurtardığında, bu gerçekten değerli bir kurtarıştır. Bu metrik, kaleci performansını daha adil değerlendirir.',
      'xG’nin sınırları da vardır. Model, yalnızca veriye dayanır; veri kalitesi düşükse, sonuç da düşük olur. Ayrıca model, takımın oyun tarzını ve bağlamı tam olarak yakalayamaz. Bir şutun xG değeri, maçın skoruna, süresine ve rakibin durumuna göre değişmez; oysa bu faktörler, şutun gerçek değerini etkiler. Bu yüzden xG, tek başına değil, diğer metriklerle birlikte okunmalıdır.',
      'xG, futbol kültürünü de değiştirdi. Eskiden bir forvet, yalnızca gol sayısıyla değerlendirilirdi; şimdi xG, xA (beklenti asist) ve diğer metriklerle de değerlendiriliyor. Bu, oyuncu değerlendirmesini daha kapsamlı hâle getirdi. Ancak bu, bir yandan da futbolun sezgisel boyutunu göz ardı etme riski taşıyor. Veri, sezgiyi tamamlamalı; onun yerini almamalıdır.',
      'Sonuçta xG, futbolun görünmez boyutunu görünür kılan bir araçtır. Amaç, futbolu sayılara indirgemek değil, sayılar aracılığıyla oyunu daha iyi anlamaktır. En iyi analist, veriyi okurken futbolun ruhunu da unutmayan kişidir. Çünkü futbol, bir olasılık oyunu olsa da, her zaman bir hikâye anlatır.',
    ],
    table: {
      title: 'Temel analitik metrikler',
      columns: [
        { key: 'metrik', label: 'Metrik' },
        { key: 'olcer', label: 'Neyi ölçer' },
        { key: 'sinir', label: 'Sınırı' },
      ],
      rows: [
        { metrik: 'xG', olcer: 'Şut kalitesi', sinir: 'Bağlamı kaçırır' },
        { metrik: 'xGA', olcer: 'Savunma zafiyeti', sinir: 'Kaleci etkisi' },
        { metrik: 'xA', olcer: 'Pas yaratıcılığı', sinir: 'Bitiş kalitesi' },
        { metrik: 'Post-shot xG', olcer: 'Kaleci kurtarışı', sinir: 'Veri kalitesi' },
      ],
    },
    note: 'Veri, sezgiyi tamamlamalı; onun yerini almamalıdır.',
  },

  {
    id: 'duran-top',
    group: 'Analiz',
    title: 'Duran top bilimi: gollerin üçte biri',
    kicker: 'Korner · Serbest vuruş · Organizasyon',
    intro:
      'Modern futbolda gollerin önemli bir kısmı duran toplardan gelir. Duran top, bir şans değil, bir organizasyondur.',
    paragraphs: [
      'Duran top, oyunun durduğu anlarda yapılan organizasyonlardır: korner, serbest vuruş, taç ve penaltı. Modern futbolda gollerin yaklaşık üçte biri duran toplardan gelir. Bu oran, duran topun bir detay değil, bir strateji olduğunu gösterir. Ancak birçok takım, duran topları hâlâ doğaçlama oynar. Oysa en iyi takımlar, duran topları bir bilim gibi çalışır.',
      'Korner, duran topların en yaygın türüdür. Korner organizasyonu, iki temel bileşenden oluşur: orta kalitesi ve ceza sahasındaki hareket. Orta, doğru hızda, doğru yükseklikte ve doğru noktaya atılmalıdır. Ceza sahasındaki oyuncular, savunmacılardan ayrışmak için hareket eder. Bu hareket, bir koreografidir: blok, kaçış, zamanlama.',
      'Korner taktikleri, farklı amaçlara hizmet eder. Yakın direk korneri, topu yakın direğe atarak savunmayı şaşırtır. Uzak direk korneri, daha fazla oyuncunun buluşmasını sağlar. Kısa korner, savunmayı ceza sahasından çıkararak alan açar. Çeşitlilik, savunmanın öngörüsünü kırar. Tek tip korner, kolay savunulur.',
      'Serbest vuruş, duran topların en estetik türüdür. Serbest vuruş, doğrudan şut veya organizasyon olabilir. Doğrudan şut, kıvrılma ve isabet gerektirir. Organizasyon, savunmayı çözmek için kurgulanır. Serbest vuruşta mesafe, açı ve savunma duvarı, temel değişkenlerdir. Her mesafe, farklı bir çözüm gerektirir.',
      'Savunma duran topları, hücum kadar önemlidir. Savunma, iki temel yaklaşımla yapılır: adam adama ve alan savunması. Adam adama savunma, her savunmacının belirli bir rakibi takip etmesidir. Alan savunması, savunmacıların belirli bölgeleri kapatmasıdır. Karma yaklaşım, ikisini birleştirir. Doğru yaklaşım, rakibin güçlü yönüne göre seçilir.',
      'Duran top, fiziksel üstünlük değil, organizasyon meselesidir. Küçük takımlar, iyi organize duran toplarla büyük takımları yenebilir. Bu yüzden duran top, bir dengeleyici unsurdur. Fiziksel olarak zayıf bir takım, duran top organizasyonuyla avantaj elde edebilir. Organizasyon, yeteneği dengeleyebilir.',
      'Duran top antrenmanı, tekrar ve detay gerektirir. Her korner, her serbest vuruş, tek tek çalışılır. Oyuncular, kendi rollerini ezberler. Ancak ezber, doğaçlamayı dışlamaz. En iyi duran top takımları, hem ezber hem doğaçlama yapabilir. Duran top, hem bilim hem sanattır.',
      'Duran topların analizi, modern futbolun önemli bir parçasıdır. Rakibin duran top eğilimleri, savunma zayıflıkları ve kaleci davranışları incelenir. Bu analiz, maç öncesi hazırlığın parçasıdır. Duran top, bir sürpriz değil, bir hesaplamadır. En iyi takımlar, duran topları bir satranç hamlesi gibi planlar.',
      'Sonuçta duran top, futbolun görünmez gol kaynağıdır. Oyun durduğunda, aslında yeni bir oyun başlar. Bu oyunu iyi oynayan, maçı kazanır. Duran top, detay gibi görünen ama sonucu belirleyen bir alandır. Futbolun üçte biri, duran toplarda gizlidir.',
    ],
    table: {
      title: 'Duran top türleri',
      columns: [
        { key: 'tur', label: 'Tür' },
        { key: 'amac', label: 'Amaç' },
        { key: 'anahtar', label: 'Anahtar' },
      ],
      rows: [
        { tur: 'Korner', amac: 'Hava topu', anahtar: 'Orta kalitesi' },
        { tur: 'Serbest vuruş', amac: 'Doğrudan şut', anahtar: 'Kıvrılma' },
        { tur: 'Taç', amac: 'Alan kazanma', anahtar: 'Organizasyon' },
        { tur: 'Penaltı', amac: 'Gol', anahtar: 'Soğukkanlılık' },
      ],
    },
    note: 'Oyun durduğunda, aslında yeni bir oyun başlar.',
  },

  {
    id: 'penalti',
    group: 'Analiz',
    title: 'Penaltı: on bir metrelik psikoloji savaşı',
    kicker: 'Rutin · Baskı · Karar',
    intro:
      'Penaltı, futbolun en yalın anıdır: bir oyuncu, bir kaleci, bir top. Ama bu yalınlığın arkasında derin bir psikoloji vardır.',
    paragraphs: [
      'Penaltı, futbolun en yalın ama en zorlu anlarından biridir. On bir metre mesafede, bir oyuncu ve bir kaleci karşı karşıyadır. İstatistiksel olarak penaltıların yaklaşık yüzde yetmiş beşi gol olur. Yani forvet avantajlıdır. Ancak bu istatistik, penaltının psikolojik yükünü hafifletmez. Çünkü penaltı, bir teknik değil, bir baskı sınavıdır.',
      'Penaltı tekniği, üç temel unsurdan oluşur: yerleştirme, vuruş ve karar. Yerleştirme, topun ve oyuncunun konumudur. Vuruş, topun hızı ve yönüdür. Karar, hangi köşeye ve nasıl vuracağıdır. Ancak bu üç unsur, baskı altında bozulabilir. Teknik, baskı altında test edilir.',
      'Penaltı vuruşunda, güç ve isabet dengesi kritiktir. Çok güçlü bir vuruş, isabeti düşürebilir; çok yavaş bir vuruş, kaleciye zaman tanır. Doğru denge, orta güçte, köşeye yakın bir vuruştur. Ancak bu, kaleci tarafından da bilinir. Bu yüzden penaltı, bir aldatma oyunudur.',
      'Kaleci, penaltıda psikolojik üstünlük kurabilir. Kaleci, vuruş öncesi hareketleriyle oyuncuyu etkileyebilir. Erken hareket, geç hareket veya yerinde bekleme, oyuncunun kararını etkiler. Kaleci, oyuncunun alışkanlıklarını analiz ederse, doğru yöne hareket edebilir. Ancak aşırı analiz, refleksi yavaşlatabilir.',
      'Penaltı rutini, oyuncunun baskıyla başa çıkma aracıdır. Rutin, vuruş öncesi tekrarlanan bir dizi hareket ve düşüncedir. Nefes, odaklanma, topu yerleştirme ve geri çekilme. Rutin, belirsizliği azaltır ve kontrol hissi verir. Kontrol hissi, baskıyı düşürür. Bu yüzden en iyi penaltıcılar, tutarlı rutinlere sahiptir.',
      'Penaltı, bir karar anıdır. Oyuncu, vuruş öncesi son saniyede karar verir. Kaleci hareket ederse, oyuncu yönünü değiştirebilir. Ancak bu, risklidir; karar değişikliği, vuruşu bozabilir. En iyi penaltıcılar, kararlarını önceden verir ve uygular. Kararsızlık, penaltının en büyük düşmanıdır.',
      'Penaltı serileri, ayrı bir psikolojik sınavdır. Seride, her oyuncu sırayla vurur. Baskı, her vuruşta artar. Kaçıran oyuncu, suçluluk hisseder; atan oyuncu, rahatlar. Seri, bir kolektif psikoloji oyunudur. En iyi takımlar, seride sakin kalan takımlardır. Sakinlik, serinin anahtarıdır.',
      'Penaltı antrenmanı, gerçek baskıyı yansıtmalıdır. Boş kaleye penaltı çalışmak, gerçek penaltıyı hazırlamaz. Antrenman, tribün sesi, yorgunluk ve baskı altında yapılmalıdır. Oyuncu, gerçek koşullara ne kadar yakın çalışırsa, maçta o kadar hazır olur. Baskı, antrenmanda öğrenilir.',
      'Sonuçta penaltı, futbolun en yalın ama en derin anıdır. Teknik, psikoloji ve baskı, on bir metrede buluşur. En iyi penaltıcı, en güçlü ayaklı değil, en sakin zihinli oyuncudur. Çünkü penaltıda, beden değil, zihin vurur.',
    ],
    table: {
      title: 'Penaltı değişkenleri',
      columns: [
        { key: 'degisken', label: 'Değişken' },
        { key: 'etki', label: 'Etkisi' },
        { key: 'strateji', label: 'Strateji' },
      ],
      rows: [
        { degisken: 'Güç', etki: 'Hız', strateji: 'Orta güç' },
        { degisken: 'Yerleştirme', etki: 'İsabet', strateji: 'Köşe' },
        { degisken: 'Rutin', etki: 'Baskı', strateji: 'Tutarlılık' },
        { degisken: 'Kaleci', etki: 'Karar', strateji: 'Aldatma' },
      ],
    },
    note: 'Penaltıda beden değil, zihin vurur.',
  },

  {
    id: 'var-hakemlik',
    group: 'Analiz',
    title: 'Hakemlik ve VAR: adaletin teknolojisi',
    kicker: 'Karar · Teknoloji · Yorum',
    intro:
      'VAR, hakem kararlarını desteklemek için geldi. Ancak teknoloji, futbolun insani yorum boyutunu ortadan kaldırmadı.',
    paragraphs: [
      'Hakemlik, futbolun en zor ve en az takdir edilen görevidir. Hakem, saniyeler içinde kararlar vermeli, oyunu yönetmeli ve otoritesini korumalıdır. Ancak hakem, bir makine değildir; hata yapabilir. Bu yüzden futbol, uzun süre hakem hatalarını kaderin bir parçası olarak kabul etti. VAR, bu kaderi değiştirdi.',
      'VAR (Video Assistant Referee), hakem kararlarını video tekrarıyla destekleyen bir sistemdir. VAR, dört temel durumda devreye girer: gol, penaltı, kırmızı kart ve yanlış kimlik. Ancak VAR, hakemin yerini almaz; hakeme yardım eder. Nihai karar, hâlâ sahadaki hakemindir. Bu, sistemin temel ilkesidir.',
      'VAR’ın en büyük tartışması, «açık ve net hata» kriteridir. VAR, yalnızca açık ve net bir hata varsa devreye girmelidir. Ancak bu kriter, öznel bir yorumdur. Bir hakem için açık hata olan bir durum, bir diğeri için değildir. Bu yorum farkı, VAR tartışmalarının merkezindedir. Teknoloji, yorumu ortadan kaldırmadı.',
      'VAR, oyunun akışını da etkiledi. Karar beklemeleri, oyunun ritmini bozdu. Gol sevinçleri, VAR kontrolü nedeniyle ertelendi. Bu, futbolun duygusal deneyimini değiştirdi. Ancak VAR, adaleti artırdı. Denge, futbolun bu yeni teknolojiyle kurmaya çalıştığı şeydir.',
      'Ofsayt teknolojisi, VAR’ın en hassas alanıdır. Yarı otomatik ofsayt sistemi, oyuncuların konumunu milimetrik hassasiyetle ölçer. Ancak milimetrik ofsayt kararları, futbolun ruhuyla çelişebilir. Bir oyuncunun burnunun ucu ofsayttaysa, bu gerçekten adalet midir? Teknoloji, kesinliği artırdı; ama futbolun insani boyutunu zorladı.',
      'Hakemlik, bir yönetim becerisidir. İyi bir hakem, yalnızca kural bilmez; oyunu yönetir. Oyuncularla iletişim, otorite ve sakinlik, hakemliğin temelidir. Hakem, bir maçın iklimini belirler. Sakin hakem, sakin maç; panik hakem, kaotik maç. Hakemlik, bir liderlik biçimidir.',
      'Hakem eğitimi, modern futbolun önemli bir parçasıdır. Hakemler, fiziksel ve zihinsel olarak hazırlanır. Video analizi, karar simülasyonları ve fiziksel testler, hakem eğitiminin parçasıdır. Hakemlik, bir profesyonel disiplindir. Ancak hakemler, hâlâ yeterince desteklenmez. Bu, futbolun çözmesi gereken bir sorundur.',
      'Hakemlere saygı, futbol kültürünün temelidir. Oyuncular, hakem kararlarına itiraz edebilir; ama saygı sınırını aşmamalıdır. Hakeme saldırı, futbolun ruhuna aykırıdır. En iyi futbol kültürü, hakeme saygı gösteren kültürdür. Saygı, oyunun temelidir.',
      'Sonuçta hakemlik ve VAR, futbolun adalet arayışının iki yüzüdür. Teknoloji, kararları destekler; ama insan yorumu, her zaman merkezde kalır. En iyi sistem, teknolojiyi insan yorumuyla dengeleyen sistemdir. Futbol, bir insan oyunudur; teknoloji, onu desteklemeli, yönetmemelidir.',
    ],
    table: {
      title: 'VAR müdahale alanları',
      columns: [
        { key: 'durum', label: 'Durum' },
        { key: 'mudahale', label: 'Müdahale' },
        { key: 'tartisma', label: 'Tartışma' },
      ],
      rows: [
        { durum: 'Gol', mudahale: 'Geçerlilik', tartisma: 'Ofsayt hassasiyeti' },
        { durum: 'Penaltı', mudahale: 'Karar', tartisma: 'Temas yorumu' },
        { durum: 'Kırmızı kart', mudahale: 'Şiddet', tartisma: 'Niyet' },
        { durum: 'Kimlik', mudahale: 'Yanlış oyuncu', tartisma: 'Nadir' },
      ],
    },
    note: 'Teknoloji kararları destekler; insan yorumu merkezde kalır.',
  },

  {
    id: 'ofsayt',
    group: 'Analiz',
    title: 'Ofsayt: bir kuralın anatomisi',
    kicker: 'Tarih · Yorum · Denge',
    intro:
      'Ofsayt, futbolun en tartışmalı kuralıdır. Amacı, oyunu adil tutmak; ama her yorum, yeni bir tartışma yaratır.',
    paragraphs: [
      'Ofsayt, futbolun en karmaşık kuralıdır. Temel amacı, hücum oyuncusunun savunmanın arkasında bekleyerek haksız avantaj elde etmesini engellemektir. Ancak kuralın uygulanması, on yıllar boyunca defalarca değişti. Her değişiklik, oyunun dengesini yeniden ayarlamaya çalıştı. Ofsayt, futbolun sürekli evrilen bir parçasıdır.',
      'Kuralın temel ilkesi, pasın atıldığı anda hücum oyuncusunun konumudur. Oyuncu, savunmanın son oyuncusundan daha ilerideyse ve topa müdahale ediyorsa, ofsayttadır. Ancak bu tanım, basit görünse de uygulamada karmaşıktır. Oyuncunun hangi uzvu ofsayt sayılır? Kol mu, omuz mu, ayak mı? Bu sorular, kuralın yorumunu zorlaştırır.',
      'Ofsayt kuralı, tarih boyunca farklı yorumlandı. İlk versiyonlarda, hücum oyuncusunun topa yakın olması yeterliydi. Zamanla, «son savunmacı» ilkesi benimsendi. 1990’larda, «aktif-pasif ofsayt» ayrımı getirildi. 2020’lerde, yarı otomatik ofsayt sistemi devreye girdi. Her değişiklik, oyunu daha adil ama daha karmaşık hâle getirdi.',
      'Aktif-pasif ofsayt ayrımı, kuralın en tartışmalı yönüdür. Oyuncu ofsayt pozisyonundaysa ama topa müdahale etmiyorsa, ofsayt sayılmaz. Ancak «müdahale» tanımı özneldir. Oyuncu rakibin görüşünü engelliyorsa, müdahale sayılır mı? Bu sorular, her maçta yeniden sorulur. Kural, yorum gerektirir.',
      'Ofsayt tuzağı, kuralın savunma tarafından kullanılmasıdır. Savunma, hücum oyuncusunu ofsayta düşürmek için öne çıkar. Bu, yüksek riskli bir taktiktir. Yanlış zamanlama, kolay gol demektir. Ancak doğru uygulanırsa, hücumu etkisiz kılar. Ofsayt tuzağı, bir kumar değil, bir hesaplamadır.',
      'Ofsayt, oyunun hızını etkiler. Ofsayt kuralı olmasaydı, hücum oyuncuları sürekli savunmanın arkasında bekler ve oyun daha hızlı ama daha az taktiksel olurdu. Ofsayt, oyunu kompakt tutar ve taktiksel derinlik kazandırır. Kural, oyunun estetiğini ve zekâsını artırır.',
      'Ofsayt, hakemlik açısından en zor karardır. Saniyeler içinde, milimetrik bir konum değerlendirilir. Bu, insan gözü için neredeyse imkânsızdır. Bu yüzden teknoloji, ofsayt kararlarında kritik rol oynar. Ancak teknoloji, kuralın yorumunu ortadan kaldırmaz. Karar, hâlâ bir yorumdur.',
      'Ofsayt kuralı, futbolun adalet anlayışını yansıtır. Amaç, haksız avantajı engellemektir. Ancak her kural, yeni bir avantaj ve dezavantaj yaratır. Mükemmel bir kural yoktur; sadece dengeli bir kural vardır. Ofsayt, bu denge arayışının simgesidir.',
      'Sonuçta ofsayt, futbolun en tartışmalı ama en gerekli kuralıdır. Oyunu adil tutar, taktiksel derinlik kazandırır ama sürekli tartışma yaratır. Futbol, bu tartışmayla yaşar. Kural değişir, tartışma devam eder. Çünkü futbol, insan doğasının bir yansımasıdır: adalet arayışı hiç bitmez.',
    ],
    table: {
      title: 'Ofsayt kuralının evrimi',
      columns: [
        { key: 'donem', label: 'Dönem' },
        { key: 'kural', label: 'Kural' },
        { key: 'etki', label: 'Etkisi' },
      ],
      rows: [
        { donem: '1860-1920', kural: 'Topa yakınlık', etki: 'Basit' },
        { donem: '1920-1990', kural: 'Son savunmacı', etki: 'Netlik' },
        { donem: '1990-2020', kural: 'Aktif-pasif', etki: 'Yorum' },
        { donem: '2020+', kural: 'Yarı otomatik', etki: 'Hassasiyet' },
      ],
    },
    note: 'Mükemmel kural yoktur; sadece dengeli kural vardır.',
  },
]
