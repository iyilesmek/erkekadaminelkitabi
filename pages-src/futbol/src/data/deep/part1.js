export const part1 = [
  {
    id: 'topun-fizigi',
    group: 'Oyunun Temelleri',
    title: 'Topun fiziği: neden bazı şutlar kıvrılır',
    kicker: 'Bernoulli · Magnus · Sürtünme',
    intro:
      'Bir futbol topu sahada saatte yüz kilometreyi aşan hızlarla hareket eder. Bu hareketin her eğrisi, üç fizik yasasının kesişiminde doğar.',
    paragraphs: [
      'Futbol topu, ilk bakışta basit bir nesnedir: yirmi iki santimetre çapında, dört yüz gram ağırlığında, hava dolu bir küre. Ancak sahada bu küre, kendi ağırlığının binlerce katı kuvvetlere maruz kalır ve havada aldığı her eğri, izleyicinin gözünde bir sanat eseri gibi görünür. Oysa arkasında yalnızca üç temel yasa vardır: Newton’un hareket yasaları, akışkanlar mekaniği ve sürtünme. Bu üçü anlaşıldığında, futbolun neden bu kadar güzel olduğu da anlaşılır.',
      'Bir oyuncu topa vurduğunda, ayağının topa temas ettiği süre yaklaşık on milisaniyedir. Bu kısacık sürede topa aktarılan enerji, topu hızlandırır. Şutun sertliği, yalnızca kas gücüyle değil, ayağın topa temas ettiği nokta ve vuruş açısıyla belirlenir. Aynı güçle vurulan iki şut arasındaki fark, çoğu zaman vuruş noktasının santimetrelerle ifade edilen farkından kaynaklanır.',
      'Topa tam merkezden vurulduğunda, kuvvet topun ağırlık merkezinden geçer ve top düz bir çizgide ilerler. Ancak vuruş noktası merkezden kaydığında, top kendi ekseni etrafında dönmeye başlar. Bu dönüş, havada ilerleyen topun yönünü değiştiren Magnus kuvvetini doğurur. İşte kıvrılan şutların sırrı buradadır: top döner, hava topun etrafında farklı hızlarda akar, basınç farkı oluşur ve top eğri bir yol izler.',
      'Bernoulli ilkesine göre, bir akışkanın hızı arttıkça basıncı düşer. Top dönerken, bir yüzünde hava topun dönüş yönünde, diğer yüzünde ise ters yönde akar. Hızlanan tarafta basınç düşer, yavaşlayan tarafta basınç yükselir. Bu basınç farkı, topu düşük basınçlı tarafa doğru iter. Bir sağ ayakla dış vuruş yapan oyuncunun topu sola kıvırmasının nedeni budur.',
      'Magnus kuvvetinin büyüklüğü, topun dönüş hızına, ilerleme hızına ve hava yoğunluğuna bağlıdır. Saniyede on tur dönen bir top, saniyede üç tur dönen bir toptan çok daha fazla kıvrılır. Bu yüzden serbest vuruşlarda oyuncular, topa yandan vurarak maksimum dönüş elde etmeye çalışır. Cristiano Ronaldo’nun meşhur «knuckleball» tekniği ise tam tersini yapar: topa neredeyse merkezden vurur, dönüşü en aza indirir ve topun havada öngörülemez şekilde salınmasını sağlar.',
      'Hava direnci, futbol topunun en büyük düşmanıdır. Top hızlandıkça, önündeki hava basıncı artar ve topu yavaşlatır. Bu direnç, hızın karesiyle orantılıdır: hız iki katına çıktığında direnç dört katına çıkar. Bu yüzden çok sert şutlar, beklenenden kısa mesafede yavaşlar. Bir futbolcunun otuz metreden attığı şutun kaleciye ulaşana kadar hızının önemli bir kısmını kaybetmesi, bu yasanın sonucudur.',
      'Topun yüzeyi de kritiktir. Modern toplar, poliüretan kaplama ve ısıl bağlı panellerden üretilir. Pürüzsüz bir top, havada daha az türbülans yaratır ama daha kolay salınır; pürüzlü bir top ise daha kararlı ama daha yavaş uçar. 2010 Dünya Kupası’nda kullanılan Jabulani topu, aşırı pürüzsüz yüzeyi nedeniyle havada öngörülemez hareket etmiş ve büyük tartışma yaratmıştı.',
      'Rüzgâr, sıcaklık ve nem de topun yolunu etkiler. Yüksek rakımda hava incelir, direnç azalır ve top daha uzağa gider. Bu yüzden Meksiko City gibi iki bin iki yüz metre rakımdaki sahalarda şutlar ve paslar, deniz seviyesindekinden belirgin biçimde farklı davranır. Deniz seviyesinde alışkın olan bir kaleci, rakımda topun daha hızlı ve daha düz geldiğini fark eder.',
      'Yağmur, topun ağırlığını artırır ve zeminle sürtünmeyi değiştirir. Islak çimde top daha hızlı kayar, sekme açısı değişir. Bu yüzden teknik direktörler, hava tahminini taktik planın parçası olarak okur. Islak zeminde kısa pas, kuru zeminde uzun top daha verimlidir. Futbol, kapalı bir laboratuvar değil, açık bir fizik deneyidir.',
      'Sonuçta topun fiziği, oyunun görünmez dilbilgisidir. Bir oyuncunun neden belirli bir açıyla vurduğunu, bir kalecinin neden belirli bir noktada durduğunu, bir antrenörün neden belirli bir pas tercih ettiğini anlamak için bu fizik gereklidir. Futbolu yalnızca izleyen biri, topun eğrisini bir mucize sanır; fiziği bilen biri ise mucizenin hesabını görür.',
    ],
    table: {
      title: 'Topun hareketini belirleyen değişkenler',
      columns: [
        { key: 'degisken', label: 'Değişken' },
        { key: 'etki', label: 'Etkisi' },
        { key: 'ornek', label: 'Sahadaki örneği' },
      ],
      rows: [
        { degisken: 'Vuruş noktası', etki: 'Dönüş ekseni ve yönü', ornek: 'Dış vuruş = kıvrılma' },
        { degisken: 'Dönüş hızı', etki: 'Kıvrılma miktarı', ornek: 'Serbest vuruş' },
        { degisken: 'Hava direnci', etki: 'Hız kaybı', ornek: 'Uzun şutların yavaşlaması' },
        { degisken: 'Rakım', etki: 'Direnç azalması', ornek: 'Meksiko City' },
        { degisken: 'Yüzey pürüzlülüğü', etki: 'Kararlılık', ornek: 'Jabulani tartışması' },
      ],
    },
    note: 'Bir şutun eğrisi, gücün değil vuruş noktasının ve dönüşün sonucudur.',
  },

  {
    id: 'sut-mekanigi',
    group: 'Oyunun Temelleri',
    title: 'Şut mekaniği: gücün zinciri',
    kicker: 'Kalça · Gövde · Ayak',
    intro:
      'Sert bir şut, bacak kaslarının işi değildir. Güç, ayak parmaklarından başlar ve kalça ile gövdenin dönüşüyle topa aktarılır.',
    paragraphs: [
      'Bir futbolcunun sert şut atmasını izleyen biri, gücün bacaktan geldiğini düşünür. Oysa biyomekanik açıdan bakıldığında, şutun gücü bir zincirin halkalarından geçer: destek ayağı, kalça, gövde, omuz, kol ve nihayet vuruş ayağı. Bu zincirin herhangi bir halkası zayıfsa, toplam güç düşer. Bu yüzden güçlü şut atan oyuncular, yalnızca güçlü bacaklara değil, koordineli bir gövdeye de sahiptir.',
      'Şutun başlangıcı, destek ayağının konumudur. Destek ayağı, topun yanına değil, biraz gerisine ve yanına yerleştirilir. Bu konum, vuruş ayağının topa doğru savrulması için bir eksen oluşturur. Destek ayağı ne kadar sağlamsa, vuruş o kadar kontrollü olur. Acemi oyuncuların şutlarındaki dengesizlik, çoğu zaman destek ayağının yanlış yerleştirilmesinden kaynaklanır.',
      'Kalça, güç zincirinin motorudur. Şut sırasında vuruş ayağının kalçası geriye açılır, sonra hızla öne savrulur. Bu hareket, bir yayın gerilip bırakılmasına benzer. Kalça esnekliği yüksek oyuncular, daha geniş bir hareket açıklığından yararlanarak daha fazla güç üretir. Bu yüzden kalça mobilitesi, şut antrenmanının görünmez parçasıdır.',
      'Gövde dönüşü, gücün aktarım hattıdır. Şut sırasında gövde, kalçadan gelen enerjiyi omuza ve kola taşır. Gövde dönüşü zayıf olan bir oyuncu, yalnızca bacak gücüyle vurur ve bu, toplam potansiyelin yalnızca yarısını kullanmak demektir. Bu yüzden antrenörler, şut çalışmalarında gövde rotasyonunu ayrıca vurgular.',
      'Vuruş ayağının ayak bileği, son halkadır. Ayak bileği, vuruş anında kilitlenir; bu kilitlenme, topa aktarılan kuvvetin dağılmamasını sağlar. Gevşek bir ayak bileği, enerjinin bir kısmını emer ve şutun gücünü düşürür. Bu yüzden ayak bileği kuvveti, şut gücünün görünmez bileşenidir.',
      'Vuruş yüzeyi, şutun karakterini belirler. Ayak içi vuruş, isabet ve kontrollü pas için; ayak üstü vuruş, güç ve düz uçuş için; ayak dışı vuruş, kıvrılma için kullanılır. Aynı oyuncu, aynı güçle üç farklı vuruş yapabilir; fark, yalnızca temas yüzeyindedir. Bu yüzden vuruş çeşitliliği, bir forvetin en değerli silahıdır.',
      'Şutun zamanlaması, güçten daha önemli olabilir. Top, ayağın en hızlı olduğu anda değil, kontrolün en yüksek olduğu anda vurulmalıdır. Çok erken vuruş, topa güç aktarmaz; çok geç vuruş, dengeyi bozar. Zamanlama, tekrar ve deneyimle gelişir. Bu yüzden şut antrenmanı, yalnızca güç değil, ritim antrenmanıdır.',
      'Şut sonrası denge, profesyonelliğin işaretidir. İyi bir oyuncu, şut attıktan sonra dengesini korur ve ikinci topa hazır olur. Dengesini kaybedip düşen oyuncu, ribauntu kaçırır. Bu yüzden şut, bir bitiş değil, bir sonraki hareketin başlangıcıdır.',
      'Antrenmanda şut, üç aşamada çalışılır: teknik (doğru vuruş), güç (maksimum hız) ve baskı altında (yorgunluk ve rakip varken). Yalnızca boş kaleye şut çalışan oyuncu, maçta baskı altında şut atamaz. Gerçek şut, her zaman bir engel, bir zaman baskısı ve bir karar içerir.',
      'Sonuçta şut mekaniği, bir zincir disiplinidir. En güçlü bacak, zayıf bir gövdeyle birleşirse ortalama bir şut üretir. En sıradan bacak, mükemmel bir zincirle birleşirse ölümcül bir şut üretir. Futbol, kas yarışı değil, koordinasyon sanatıdır.',
    ],
    table: {
      title: 'Şut zincirinin halkaları',
      columns: [
        { key: 'halka', label: 'Halka' },
        { key: 'islev', label: 'İşlevi' },
        { key: 'zayiflik', label: 'Zayıfsa' },
      ],
      rows: [
        { halka: 'Destek ayağı', islev: 'Eksen ve denge', zayiflik: 'Dengesiz şut' },
        { halka: 'Kalça', islev: 'Güç motoru', zayiflik: 'Düşük hız' },
        { halka: 'Gövde', islev: 'Enerji aktarımı', zayiflik: 'Gücün yarısı kayıp' },
        { halka: 'Ayak bileği', islev: 'Kuvvet kilidi', zayiflik: 'Enerji emilir' },
        { halka: 'Zamanlama', islev: 'Temas kalitesi', zayiflik: 'Top savrulur' },
      ],
    },
    note: 'Güç bacakta değil, ayaktan kalçaya uzanan zincirde birikir.',
  },

  {
    id: 'pas-dilbilgisi',
    group: 'Oyunun Temelleri',
    title: 'Pas: oyunun dilbilgisi',
    kicker: 'Hız · Açı · Zamanlama',
    intro:
      'İyi bir pas, topu bir oyuncudan diğerine göndermek değil, bir sonraki hareketi mümkün kılmaktır. Pasın değeri, alıcıya kazandırdığı zamanla ölçülür.',
    paragraphs: [
      'Futbolda pas, en sık kullanılan eylemdir. Bir maçta iki takım toplamda sekiz yüz ila bin iki yüz arası pas yapar. Ancak bu pasların büyük kısmı, oyunu ilerletmez; yalnızca topu dolaştırır. Gerçek değer, rakibin dengesini bozan ve takım arkadaşına avantaj kazandıran paslardadır. Bu yüzden modern analizde pas sayısı değil, pasın kalitesi ölçülür.',
      'Pasın ilk unsuru hızdır. Yavaş bir pas, rakibin kapanması için zaman tanır. Hızlı bir pas, alıcıya alan ve zaman kazandırır. Ancak hız, kontrol edilebilir olmalıdır: çok hızlı bir pas, alıcının ilk dokunuşunu zorlaştırır. Doğru hız, alıcının topu tek dokunuşla kontrol edebileceği hızdır.',
      'İkinci unsur açıdır. Pasın açısı, alıcının vücut yönünü belirler. Alıcının arkasına doğru atılan bir pas, onu geri dönmeye zorlar ve zaman kaybettirir. Alıcının önüne, koşu yönüne atılan bir pas ise hareketi sürdürür. Bu yüzden iyi bir pas, topu değil, oyuncuyu hedefler.',
      'Üçüncü unsur zamanlamadır. Pas, alıcı hareket hâlindeyken ve rakip henüz kapanmamışken atılmalıdır. Çok erken atılan pas, alıcıyı bekletir; çok geç atılan pas, fırsatı kaçırır. Zamanlama, pas veren ile alan arasındaki görünmez bir anlaşmadır. Bu anlaşma, antrenmanda kurulan ortak dil sayesinde oluşur.',
      'Pas çeşitleri, farklı işlevlere hizmet eder. Yerden pas, hızlı ve kontrolü kolaydır; ancak rakipler arasından geçemez. Havadan pas, savunma hattını aşar; ancak kontrolü zordur. Çalımlı pas (through ball), savunmanın arkasına boşluğa atılır. Duvar pası (one-two), iki oyuncunun kısa sürede topu değiştirmesidir. Her pas, bir problemi çözer.',
      'Pas verme kararı, pas tekniğinden daha zordur. Oyuncu, topu aldığında üç soru sorar: kim boş, hangi yöne, ne zaman? Bu üç soruya saniyeler içinde cevap vermek gerekir. Bu yüzden pas, bir gözlem ve karar becerisidir. Tekniği mükemmel ama kararı yanlış bir oyuncu, takıma zarar verir.',
      'Ön tarama (scanning), pas kararının görünmez temelidir. İyi oyuncular, top kendilerine gelmeden önce etraflarını tarar. Bu tarama, topu aldıklarında hangi seçeneklerin olduğunu bilmelerini sağlar. Modern analizde, oyuncunun top almadan önce kaç kez etrafına baktığı ölçülür. Bu sayı, pas kalitesiyle doğrudan ilişkilidir.',
      'Pasın yönü, takımın oyun felsefesini yansıtır. İleri pas, risk alır; yan pas, topu korur; geri pas, oyunu yeniden kurar. Tiki-taka felsefesi, yan ve geri paslarla rakibi çeker ve boşluk yaratır. Doğrudan oyun felsefesi, uzun ve ileri paslarla hızlı sonuç arar. Her ikisi de doğrudur; önemli olan tutarlılıktır.',
      'Pas hataları, çoğu zaman teknik değil, iletişim hatasıdır. Pas veren, alıcının nereye koşacağını yanlış tahmin eder; alıcı, pasın nereye geleceğini beklemez. Bu uyumsuzluk, antrenmanda kurulan ortak hareket kalıplarıyla azalır. Pas, iki oyuncunun aynı anda aynı şeyi düşünmesidir.',
      'Sonuçta pas, futbolun dilbilgisidir. Kelimeler gibi, paslar da cümle kurar. Yanlış pas, anlamsız bir cümle; doğru pas, akıcı bir paragraf yaratır. Bir takımın oyun kalitesi, paslarının sayısıyla değil, kurduğu cümlelerin anlamıyla ölçülür.',
    ],
    table: {
      title: 'Pas türleri ve kullanım alanları',
      columns: [
        { key: 'tur', label: 'Pas türü' },
        { key: 'islev', label: 'İşlevi' },
        { key: 'risk', label: 'Risk' },
      ],
      rows: [
        { tur: 'Yerden kısa', islev: 'Topu koruma, kombinasyon', risk: 'Düşük' },
        { tur: 'Havadan uzun', islev: 'Hat aşma, hızlı hücum', risk: 'Orta' },
        { tur: 'Ara pası', islev: 'Savunma arkası', risk: 'Yüksek' },
        { tur: 'Duvar pası', islev: 'Kısa süreli boşluk', risk: 'Orta' },
        { tur: 'Kanat değiştirme', islev: 'Oyun yönünü çevirme', risk: 'Orta' },
      ],
    },
    note: 'Pasın değeri, alıcıya kazandırdığı zamanla ölçülür.',
  },

  {
    id: 'dribbling',
    group: 'Oyunun Temelleri',
    title: 'Dribbling: topu değil, rakibi geçmek',
    kicker: 'Ağırlık merkezi · Yön değişimi · Tempo',
    intro:
      'Çalım, hızlı ayak değil, rakibin ağırlık merkezini yanıltmaktır. Topu geçen oyuncu değil, rakibin dengesini bozan oyuncu kazanır.',
    paragraphs: [
      'Dribbling, futbolun en estetik eylemidir. Bir oyuncunun topu ayağında tutup rakiplerin arasından geçmesi, izleyiciye büyü gibi görünür. Oysa çalımın özü, ayak hızı değil, rakibin ağırlık merkezini yanıltmaktır. Rakip, hangi yöne gideceğini bilemezse, çalım başarılı olur.',
      'Çalımın ilk unsuru, topun kontrolüdür. Top, ayağın çok yakınında tutulmalıdır; çok uzakta tutulan top, rakibin müdahalesine açıktır. Yakın kontrol, yön değişimini hızlandırır. Bu yüzden dar alanda çalım yapan oyuncular, topu adeta ayağına yapıştırır.',
      'İkinci unsur, beden dilidir. İyi bir çalımcı, gitmek istediği yönün tersini gösterir. Omuz, kalça ve gözler, rakibi yanlış yöne çeker. Bu yanıltma, rakibin ağırlığını yanlış bacağa yüklemesine yol açar. Rakip yanlış yöne yüklendiğinde, gerçek yön için zaman ve alan açılır.',
      'Üçüncü unsur, tempo değişimidir. Sabit hızda koşan oyuncu, kolay savunulur. Ani hızlanma ve yavaşlama, rakibin zamanlamasını bozar. Bu yüzden çalım, bir ritim oyunudur: yavaşla, rakibi uyut, sonra patla.',
      'Çalım türleri, farklı durumlara hizmet eder. Vücut çalımı (body feint), omuz hareketiyle rakibi yanıltır. Step-over, ayakların top etrafında dönmesiyle yön belirsizliği yaratır. Elastico, topun içten dışa hızlı kaydırılmasıdır. Roulette (Zidane dönüşü), rakibin etrafında dönerek geçiştir. Her çalım, belirli bir mesafe ve hız için uygundur.',
      'Çalımın riski, top kaybıdır. Her çalım denemesi, başarısız olursa takımı savunmada bırakır. Bu yüzden çalım, doğru bölgede ve doğru zamanda yapılmalıdır. Kendi ceza sahası yakınında çalım yapmak, gereksiz risktir; rakip ceza sahası yakınında çalım yapmak, maç kazandırabilir. Risk, bölgeye göre yönetilir.',
      'Modern futbol, çalımı azalttı. Yüksek pres ve kolektif savunma, bireysel çalımın alanını daralttı. Ancak çalım, hâlâ maç kıran bir silahtır. Kilitlenmiş bir savunmayı çözen tek şey, çoğu zaman bir bireysel parlaklıktır. Bu yüzden çalım yeteneği, taktik sistemin içinde değerini korur.',
      'Çalım antrenmanı, koni ve manken çalışmalarıyla başlar; ancak gerçek gelişim, canlı rakip karşısında olur. Manken, tepki vermez; rakip, verir. Bu yüzden 1v1 çalışmaları, çalım gelişiminin temelidir. Oyuncu, gerçek bir rakibin ağırlık merkezini okumayı öğrenir.',
      'Çalımın psikolojik boyutu da vardır. Başarılı bir çalım, rakibin özgüvenini sarsar ve takım arkadaşlarına moral verir. Bu yüzden çalım, yalnızca teknik değil, psikolojik bir silahtır. Ancak sürekli çalım denemek, takım oyununu bozar. Denge, olgunluğun işaretidir.',
      'Sonuçta dribbling, bir yanıltma sanatıdır. En iyi çalımcı, en hızlı ayaklı değil, rakibin zihnini en iyi okuyan oyuncudur. Topu geçmek kolaydır; rakibi geçmek, zihin okumaktır.',
    ],
    table: {
      title: 'Yaygın çalım teknikleri',
      columns: [
        { key: 'teknik', label: 'Teknik' },
        { key: 'mekanizma', label: 'Mekanizma' },
        { key: 'an', label: 'Uygun an' },
      ],
      rows: [
        { teknik: 'Vücut çalımı', mekanizma: 'Omuz yanıltması', an: 'Dar alan' },
        { teknik: 'Step-over', mekanizma: 'Ayak dönüşü', an: 'Kanat' },
        { teknik: 'Elastico', mekanizma: 'İç-dış kaydırma', an: '1v1' },
        { teknik: 'Roulette', mekanizma: 'Etrafında dönüş', an: 'Sırtı dönük' },
        { teknik: 'Nutmeg', mekanizma: 'Bacak arası', an: 'Yakın temas' },
      ],
    },
    note: 'Çalım, topu değil rakibin dengesini hedefler.',
  },
]
