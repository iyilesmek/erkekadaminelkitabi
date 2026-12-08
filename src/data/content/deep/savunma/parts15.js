export const savunmaParts15 = [
  {
    id: 'savunma-istihbarat-uydu',
    title: 'Uydu İstihbaratı: Yörüngeden Bakmak',
    kicker: 'Optik · SAR · Analiz',
    intro:
      'Bir uydu, bir ülkenin gözü olabilir. Ancak görmek, anlamak değildir; ve anlamak, analistin işidir.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Uydu istihbaratı (IMINT), yörüngedeki sensörlerle görüntü ve veri toplamaktır. Bu, stratejik istihbaratın temelidir; çünkü bir uydu, erişilemeyen bir bölgeyi bile gözlemleyebilir. Bir ülkenin askeri tesislerini, limanlarını ve birlik hareketlerini izlemek, uydu istihbaratının klasik işidir. Ancak uydu, sadece göz değildir; aynı zamanda bir kısıttır. Çünkü bir uydu, belirli bir yörüngede ve belirli bir zamanda geçer; ve bu geçiş penceresi sınırlıdır.',
          'Optik uydu, gündüz ve net havada yüksek çözünürlüklü görüntü sağlar. Bir optik uydu, bir aracın plakasını veya bir binanın penceresini ayırt edebilir. Ancak optik, bulut, gece ve duman gibi engellerden etkilenir. Ve düşman, optik gözlemden kaçınmak için bulutlu havayı veya karanlığı kullanabilir. Bu yüzden optik, tek başına yeterli değildir.',
          'SAR (sentetik açıklıklı radar), bulut ve geceyi aşar. Bir SAR uydu, kendi sinyalini gönderir ve yankısını dinler. Bu, her hava koşulunda görüntü sağlar. Ancak SAR görüntüsü, optik kadar kolay yorumlanmaz; analist eğitimi gerektirir. Ve SAR, belirli yüzeylerde sınırlı bilgi verir. Her sensörün bir güçlü ve zayıf yönü vardır.',
          'Termal uydu, ısı farkını görür. Bu, gece ve kamuflaj altında bile hedef tespitini mümkün kılar. Bir termal sensör, çalışan bir fabrikayı veya sıcak bir aracı tespit edebilir. Ancak termal, çözünürlük ve yorum açısından sınırlıdır. Ve termal, ısı maskesiyle yanıltılabilir.',
          'Yörünge seçimi, uydu istihbaratının temelidir. Alçak yörünge (LEO), yüksek çözünürlük sağlar; ama sık geçiş ve kısa görüş penceresi sunar. Jeostatik yörünge (GEO), sürekli görüş sağlar; ama çözünürlük düşüktür. Her yörünge, bir denge tercihidir. Ve tercih, görev profiline göre yapılır.',
          'Takımyıldız (constellation), yörünge sınırını aşar. Birden fazla uydu, daha sık geçiş ve daha geniş kapsama sağlar. Bir takımyıldız, sürekli izleme yeteneği verebilir. Ancak takımyıldız, maliyet ve koordinasyon gerektirir. Ve koordinasyon, karmaşıklık demektir.',
          'Görüntü analizi, uydu istihbaratının zihnidir. Bir görüntü, ham veridir; analist, bu veriyi anlamlandırır. Bir bina, bir depo veya bir füze rampası; hepsi analistin yorumuyla anlam kazanır. Ve yanlış yorum, yanlış karar demektir. Bu yüzden analist eğitimi, kritiktir.',
          'Yapay zekâ, görüntü analizini hızlandırıyor. Bir yapay zekâ, binlerce görüntüyü tarayarak hedefleri otomatik tespit edebilir. Bu, analist yükünü azaltır. Ancak yapay zekâ, yanlış pozitif üretebilir. Ve yanlış pozitif, kaynak israfı demektir. Bu yüzden insan doğrulaması, hâlâ gereklidir.',
          'Ticari uydu görüntüleri, istihbaratı demokratikleştirdi. Artık özel şirketler, yüksek çözünürlüklü görüntü satıyor. Bu, devlet tekelini kırıyor; ama aynı zamanda bir güvenlik sorusu yaratıyor. Çünkü herkes, her yeri görebilir. Ve herkesin görmesi, gizliliği zayıflatır.',
          'Uydu istihbaratı ve aldatma, karşılıklı bir oyundur. Düşman, sahte tesis, kamuflaj ve hareketle uyduyu yanıltabilir. İstihbarat, bu aldatmayı aşmak için çoklu sensör ve analiz kullanır. Ancak aldatma, bazen başarılı olur. Ve başarılı aldatma, sürpriz demektir.',
          'Uydu istihbaratı ve hukuk, dengelenmelidir. Bir uydu, sınır tanımadan gözlem yapabilir. Ancak bu, egemenlik ve mahremiyet soruları doğurur. Ve bu sorular, uluslararası hukukta tartışmalıdır. Denge, uzay istihbaratının temelidir.',
          'Uydu istihbaratının geleceği, daha küçük, daha çok ve daha akıllı uydulara doğru evriliyor. Küçük uydular (cubeSat), maliyeti düşürür; takımyıldızlar, kapsamayı artırır; yapay zekâ, analizi hızlandırır. Ancak bu evrim, yeni kırılganlıklar da yaratır. Çünkü daha çok uydu, daha çok hedef demektir.',
          'Sonuçta uydu istihbaratı, optik, SAR ve analizin birleşimidir. Yörüngeden bakmak, görmek değildir; görmek, anlamak değildir. Ve anlamak, analistin işidir. Uydu, bir gözdür; ama gözü yöneten, insandır. Ve insan, istihbaratın kalbidir.',
        ],
      },
      {
        type: 'table',
        title: 'Uydu sensörleri',
        columns: [
          { key: 'sensor', label: 'Sensör' },
          { key: 'guclu', label: 'Güçlü' },
          { key: 'sinir', label: 'Sınır' },
        ],
        rows: [
          { sensor: 'Optik', guclu: 'Yüksek çözünürlük', sinir: 'Bulut, gece' },
          { sensor: 'SAR', guclu: 'Her hava', sinir: 'Yorum zorluğu' },
          { sensor: 'Termal', guclu: 'Gece, kamuflaj', sinir: 'Maskeleme' },
          { sensor: 'Takımyıldız', guclu: 'Sürekli izleme', sinir: 'Maliyet' },
        ],
        note: 'Görmek anlamak değildir; anlamak analistin işidir ve insan istihbaratın kalbidir.',
      },
    ],
  },

  {
    id: 'savunma-kentsel',
    title: 'Kentsel Muharebe: Sokakta Hayatta Kalma',
    kicker: 'Bina · Temizleme · Risk',
    intro:
      'Kentsel muharebe, en zorlu ve en kanlı muharebe biçimidir. Her bina bir kale, her sokak bir tuzaktır.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Kentsel muharebe, yerleşim alanlarında yapılan savaştır. Bu, en zorlu ve en kanlı muharebe biçimidir; çünkü binalar görüşü kısıtlar, her oda bir tuzaktır ve sivil kayıp riski yüksektir. Kentsel muharebede, teknoloji ve ateş gücü tek başına yeterli değildir; küçük birlik inisiyatifi ve yakın muharebe becerisi belirleyicidir. Ve bu beceri, yoğun eğitim ister.',
          'Bina temizleme (room clearing), kentsel muharebenin en tehlikeli işidir. Bir odaya girmek, bir kapıyı açmak ve köşeleri kontrol etmek; hepsi milimetrik hassasiyet gerektirir. Bir yanlış hareket, ölümcül olabilir. Bu yüzden bina temizleme, tekrar tekrar çalışılır. Ve tekrar, hayatta kalmanın temelidir.',
          'Kentsel muharebenin temel sorunu, sivil varlığıdır. Bir şehirde, siviller ve savaşanlar iç içedir. Ve bu, ayrım ilkesini zorlaştırır. Bir binada sivil olabilir; ve bu, ateş kararını zorlaştırır. Bu yüzden kentsel muharebe, hukuki ve etik bir sınavdır. Ve bu sınav, dikkat ve disiplin gerektirir.',
          'Dikey muharebe, kentsel savaşın görünmez boyutudur. Binalar, sadece yatay değil, dikey bir alandır. Bir çatı, bir bodrum veya bir merdiven; hepsi bir muharebe alanıdır. Düşman, üst katlardan veya bodrumdan saldırabilir. Bu yüzden kentsel muharebe, üç boyutlu düşünmeyi gerektirir.',
          'Yakın muharebe (CQB), kentsel savaşın kalbidir. CQB, yakın mesafede hızlı karar ve eylem gerektirir. Bir koridor, bir merdiven veya bir oda; hepsi yakın muharebe alanıdır. Ve bu alanda, refleks ve eğitim belirleyicidir. CQB, bir sanattır; ve sanat, tekrarla öğrenilir.',
          'Kentsel muharebe ve istihbarat, birlikte çalışır. Bir binaya girmeden önce, o binanın planı, sakinleri ve düşman varlığı bilinmelidir. İstihbarat, bu bilgiyi sağlar. Ancak istihbarat, hiçbir zaman tam değildir. Ve eksik istihbarat, sürpriz demektir.',
          'Kentsel muharebe ve lojistik, kritik bir ilişkidir. Bir birlik, bir şehirde mahsur kalabilir. Ve bu durumda, ikmal ve tahliye zorlaşır. Bu yüzden kentsel muharebe, güçlü lojistik gerektirir. Ve lojistik, sürdürülebilirliğin temelidir.',
          'Kentsel muharebe ve teknoloji, birlikte evrilir. İHA, robot ve sensör; hepsi kentsel muharebeyi destekler. Bir İHA, bir binanın içini keşfedebilir; bir robot, tehlikeli bir odaya girebilir. Ancak teknoloji, insan askerin yerini tutmaz. Ve insan, kentsel muharebenin temelidir.',
          'Kentsel muharebenin psikolojisi, yıpratıcıdır. Sürekli yakın tehdit, gürültü ve belirsizlik; hepsi askeri yorar. Ve bu yorgunluk, hata yapma olasılığını artırır. Bu yüzden kentsel muharebe, zihinsel dayanıklılık gerektirir. Ve dayanıklılık, eğitimle gelişir.',
          'Kentsel muharebe ve sivil koruma, dengelenmelidir. Bir yandan düşmanı etkisiz kılmak, diğer yandan sivilleri korumak; bu ikili hedef, sürekli bir gerilimdir. Ve bu gerilim, dikkatli planlama gerektirir. Planlama, sivil kaybı azaltır.',
          'Kentsel muharebenin geleceği, otonom sistemler ve yapay zekâyla şekillenecek. Ancak kentsel muharebe, en insani ve en kaotik savaş biçimidir. Ve bu kaos, teknolojiyle tam olarak çözülemez. İnsan, her zaman merkezde kalmalıdır.',
          'Sonuçta kentsel muharebe, bina, temizleme ve riskin birleşimidir. Her bina bir kale, her sokak bir tuzaktır. Ve bu ortamda hayatta kalmak, eğitim, disiplin ve cesaret ister. Kentsel muharebe, savaşın en zorlu yüzüdür. Ve bu yüz, insanlığın en büyük sınavıdır.',
        ],
      },
      {
        type: 'table',
        title: 'Kentsel muharebe zorlukları',
        columns: [
          { key: 'zorluk', label: 'Zorluk' },
          { key: 'neden', label: 'Neden' },
          { key: 'cozum', label: 'Çözüm' },
        ],
        rows: [
          { zorluk: 'Bina temizleme', neden: 'Tuzak', cozum: 'Tekrar eğitim' },
          { zorluk: 'Sivil varlık', neden: 'Ayrım zorluğu', cozum: 'Dikkat, planlama' },
          { zorluk: 'Dikey alan', neden: 'Üç boyut', cozum: 'Üç boyutlu düşünme' },
          { zorluk: 'Lojistik', neden: 'Mahsur kalma', cozum: 'Güçlü ikmal' },
        ],
        note: 'Her bina bir kale, her sokak bir tuzaktır; kentsel muharebe savaşın en zorlu yüzüdür.',
      },
    ],
  },

  {
    id: 'savunma-deniz-stratejisi',
    title: 'Deniz Stratejisi ve Deniz Yolları',
    kicker: 'Ticaret · Boğaz · Güç',
    intro:
      'Deniz, ticaretin taşındığı yoldur. Ve deniz yollarını kontrol eden, ekonominin anahtarını tutar.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Deniz stratejisi, bir ülkenin deniz gücünü kullanma ve koruma planıdır. Deniz, sadece bir muharebe alanı değil, aynı zamanda ticaretin taşındığı yoldur. Dünya ticaretinin büyük kısmı deniz yoluyla yapılır. Ve bu yolların güvenliği, ekonomik güvenliğin temelidir. Bu yüzden deniz stratejisi, ekonomi ve güvenliği birleştirir.',
          'Deniz yolları, küresel ekonominin damarlarıdır. Boğazlar, kanallar ve limanlar; hepsi kritik düğüm noktalarıdır. İstanbul ve Çanakkale boğazları, Cebelitarık, Malakka ve Hürmüz; hepsi stratejik darboğazlardır. Bu noktaların kontrolü, ticaret ve enerji arzını etkiler. Ve bu etki, stratejik bir güçtür.',
          'Deniz hakimiyeti (sea control), bir bölgede deniz yollarının kullanımını sağlama veya engelleme yeteneğidir. Bu, tüm denizi kontrol etmek değil, kritik zaman ve yerlerde üstünlük kurmaktır. Deniz hakimiyeti, sürekli değil, geçici ve yereldir. Ve bu geçicilik, deniz stratejisinin temelidir.',
          'Deniz reddi (sea denial), bir bölgeyi düşmanın kullanımından mahrum bırakmaktır. Deniz reddi, deniz hakimiyetinden daha kolaydır; çünkü tüm bölgeyi kontrol etmek gerekmez. Denizaltı, mayın ve kıyı füzesi; hepsi deniz reddi araçlarıdır. Ve bu araçlar, asimetrik bir avantaj sağlar.',
          'Deniz gücü, sadece gemilerden oluşmaz. Deniz gücü; gemiler, denizaltılar, uçaklar, uydular ve kıyı sistemlerinin birleşimidir. Ve bu birleşim, bir ağ oluşturur. Ağ, deniz gücünün gerçek gücüdür. Ve ağ, koordinasyonla yaşar.',
          'Deniz stratejisi ve ittifaklar, birlikte çalışır. Bir ittifak, ortak deniz güvenliği sağlar. Ancak ittifak, egemenlik ve çıkar sorunları yaratır. Ve bu sorunlar, deniz stratejisinin temel gerilimidir.',
          'Deniz stratejisi ve ekonomi, ayrılmazdır. Deniz ticareti, ekonomik büyümenin motorudur. Ve bu ticaretin güvenliği, deniz gücüne bağlıdır. Bu yüzden deniz stratejisi, ekonomik stratejinin parçasıdır.',
          'Deniz stratejisi ve teknoloji, birlikte evrilir. İnsansız deniz araçları, hipersonik füze ve lazer; hepsi deniz savaşını dönüştürür. Ancak teknoloji, insan kararının yerini tutmaz. Ve insan, deniz stratejisinin temelidir.',
          'Deniz stratejisi ve hukuk, dengelenmelidir. Deniz hukuku, deniz yetki alanlarını ve geçiş haklarını düzenler. Ancak yorum farkları, gerilim yaratır. Ve bu gerilim, deniz stratejisinin temel sorunudur.',
          'Deniz stratejisinin geleceği, çok kutuplu bir deniz düzenine doğru evriliyor. Yeni deniz güçleri, mevcut düzeni zorluyor. Ve bu, yeni bir deniz rekabeti yaratıyor. Rekabet, deniz stratejisinin temelidir.',
          'Sonuçta deniz stratejisi, ticaret, boğaz ve gücün birleşimidir. Deniz yollarını kontrol eden, ekonominin anahtarını tutar. Ve deniz, stratejik bir alandır. Denizde güçlü olan, dünyada güçlü olur. Deniz, bir sınırdır; ve sınır, güç demektir.',
        ],
      },
      {
        type: 'table',
        title: 'Deniz stratejisi kavramları',
        columns: [
          { key: 'kavram', label: 'Kavram' },
          { key: 'anlam', label: 'Anlam' },
          { key: 'ornek', label: 'Örnek' },
        ],
        rows: [
          { kavram: 'Deniz hakimiyeti', anlam: 'Yol kontrolü', ornek: 'Filo, üs' },
          { kavram: 'Deniz reddi', anlam: 'Mahrum bırakma', ornek: 'Denizaltı, mayın' },
          { kavram: 'Darboğaz', anlam: 'Kritik nokta', ornek: 'Boğazlar' },
          { kavram: 'Deniz gücü', anlam: 'Ağ', ornek: 'Gemi + uydu + uçak' },
        ],
        note: 'Deniz yollarını kontrol eden ekonominin anahtarını tutar.',
      },
    ],
  },

  {
    id: 'savunma-para-diplomasi',
    title: 'Savunma Diplomasisi ve Silah İhracatı',
    kicker: 'İhracat · İttifak · Etik',
    intro:
      'Bir silah satışı, bir ticaret değil, on yıllara yayılan bir ilişkidir. Ve her ilişki, sorumluluk taşır.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Savunma diplomasisi, savunma sanayii ve dış politikanın kesişimidir. Bir silah satışı, sadece bir ticari işlem değil, aynı zamanda siyasi bir araçtır. Bir ülkeye silah satmak, eğitim, bakım ve yazılım güncellemesiyle on yıllara yayılan bir ilişki kurmak demektir. Ve bu ilişki, iki ülke arasındaki bağı derinleştirir.',
          'Silah ihracatı, ekonomik bir değer yaratır. Bir savunma sanayii, ihracatla ölçek ekonomisi kazanır ve Ar-Ge maliyetini yayar. Ancak ihracat, siyasi koşullara ve ihracat izinlerine bağlıdır. Ve bu bağımlılık, ihracatın kırılganlığıdır.',
          'İhracat ve insan hakları, hassas bir dengedir. Bir silah, insan hakları ihlallerinde kullanılabilir. Ve bu, ihracatçı ülkenin sorumluluğudur. Bu yüzden ihracat, insan hakları ve bölgesel istikrar açısından değerlendirilmelidir. Etik, ihracatın temelidir.',
          'İhracat ve teknoloji transferi, bir denge işidir. Alıcı ülke, üretim veya montaj hakkı ister; satıcı, kritik teknolojiyi korumak ister. Transfer, genellikle alt sistemlerle sınırlıdır. En kritik teknoloji (motor, yazılım çekirdeği) genellikle paylaşılmaz. Denge, müzakereyle kurulur.',
          'İhracat ve bağımlılık, ilişkilidir. Bir ülke, silahını tek bir tedarikçiden alırsa, bağımlı hâle gelir. Ve bu bağımlılık, siyasi baskı aracı olabilir. Bu yüzden alıcı ülke, tedarik çeşitlendirmesi yapmalıdır. Ve çeşitlendirme, egemenliğin temelidir.',
          'İhracat ve ittifak, birlikte çalışır. Bir ittifak içinde, ortak silah ve standart, birlikte çalışabilirliği artırır. Ancak ortak silah, bağımlılık da yaratır. Ve bu bağımlılık, ittifakın temel gerilimidir.',
          'Savunma diplomasisi ve ortak üretim, yeni bir modeldir. İki ülke, ortak bir platform geliştirebilir. Bu, maliyeti paylaşır ve teknolojiyi birleştirir. Ancak ortak üretim, koordinasyon ve güven gerektirir. Ve güven, ortaklığın temelidir.',
          'İhracat ve caydırıcılık, ilişkilidir. Bir ülkeye silah satmak, onun savunma kapasitesini artırır ve caydırıcılığını güçlendirir. Ancak bu, bölgesel dengeyi de etkiler. Ve etkilenen denge, yeni bir silahlanma yarışı doğurabilir.',
          'Savunma diplomasisi ve etik, ayrılmazdır. Bir silah satışı, sadece ticari değil, ahlaki bir karardır. Ve bu karar, sorumluluk taşır. Etik, savunma diplomasisinin temelidir.',
          'Savunma diplomasisinin geleceği, çok kutuplu bir düzende şekillenecek. Yeni ihracatçılar, mevcut düzeni zorluyor. Ve bu, yeni bir rekabet yaratıyor. Rekabet, savunma diplomasisinin temelidir.',
          'Sonuçta savunma diplomasisi, ihracat, ittifak ve etiğin birleşimidir. Bir silah satışı, on yıllara yayılan bir ilişkidir. Ve bu ilişki, sorumluluk taşır. İhracat, ekonomik ve siyasi bir araçtır. Ancak etik olmadan, bu araç tehdide dönüşür. Ve tehdit, güvenliği zedeler.',
        ],
      },
      {
        type: 'table',
        title: 'İhracat unsurları',
        columns: [
          { key: 'unsur', label: 'Unsur' },
          { key: 'etki', label: 'Etki' },
          { key: 'risk', label: 'Risk' },
        ],
        rows: [
          { unsur: 'İhracat', etki: 'Ölçek, gelir', risk: 'İzin, siyaset' },
          { unsur: 'Teknoloji transferi', etki: 'Kapasite', risk: 'Kritik teknoloji' },
          { unsur: 'Bağımlılık', etki: 'İlişki', risk: 'Baskı aracı' },
          { unsur: 'Etik', etki: 'İtibar', risk: 'İhlal' },
        ],
        note: 'Bir silah satışı on yıllara yayılan bir ilişkidir; etik olmadan tehdide dönüşür.',
      },
    ],
  },

  {
    id: 'savunma-orgut-kultur',
    title: 'Askeri Örgüt Kültürü ve Disiplin',
    kicker: 'Hiyerarşi · Aidiyet · Değer',
    intro:
      'Bir ordunun gücü, sadece silahında değil, kültüründedir. Ve kültür, görünmez ama belirleyicidir.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Askeri örgüt kültürü, bir ordunun paylaştığı değerler, inançlar ve davranış kalıplarıdır. Bu kültür, hiyerarşi, disiplin, aidiyet ve fedakârlık gibi unsurları içerir. Ve bu unsurlar, ordunun savaşma biçimini belirler. Kültür, görünmez ama belirleyicidir.',
          'Hiyerarşi, askeri örgütün omurgasıdır. Bir ordu, emir-komuta zinciriyle çalışır. Ve bu zincir, hızlı karar ve koordinasyon sağlar. Ancak hiyerarşi, esnekliği kısıtlayabilir. Ve kısıtlanan esneklik, muharebede sorun yaratabilir. Denge, kültürün temelidir.',
          'Disiplin, bir ordunun temelidir. Disiplin, emirlere uymak ve standartları korumaktır. Ancak disiplin, sadece itaat değildir; öz disiplindir. Öz disiplinli asker, emir olmadan da doğru davranır. Ve bu, muharebenin temelidir.',
          'Aidiyet, askeri kültürün duygusal temelidir. Bir asker, bir birime, bir geleneğe ve bir ülkeye aidiyet duyar. Bu aidiyet, fedakârlığı besler. Ve fedakârlık, muharebenin temelidir.',
          'Askeri kültür ve etik, ayrılmazdır. Bir ordu, savaş hukukuna ve insan haklarına bağlı olmalıdır. Bu bağlılık, sadece hukuki değil, kültürel bir değerdir. Ve etik kültür, ordunun itibarını korur.',
          'Askeri kültür ve değişim, çelişkili görünür. Gelenek, istikrar sağlar; değişim, uyum sağlar. Ancak ikisi de gereklidir. Denge, kültürün temelidir. Ve denge, sürekli bir müzakeredir.',
          'Askeri kültür ve liderlik, iç içedir. Bir lider, kültürü şekillendirir ve yaşatır. İyi lider, değerleri örnek olarak gösterir. Ve bu, kültürün en güçlü aktarımıdır.',
          'Askeri kültür ve motivasyon, ilişkilidir. Bir ordu, sadece maaşla motive olmaz; değer, aidiyet ve amaçla da motive olur. Ve bu, kültürün gücüdür.',
          'Askeri kültür ve cinsiyet, değişen bir alandır. Kadınların askeri rollerde artması, kültürü dönüştürüyor. Ve bu dönüşüm, direnç ve uyum yaratıyor. Denge, kültürün temelidir.',
          'Askeri kültür ve teknoloji, birlikte evrilir. Yeni teknoloji, yeni beceri ve yeni kültür gerektirir. Ancak teknoloji, temel değerlerin yerini tutmaz. Ve değerler, kültürün temelidir.',
          'Askeri kültürün geleceği, daha esnek, daha açık ve daha öğrenmeye yatkın bir yöne evrilecek. Ancak disiplin ve aidiyet, hâlâ merkezde kalacak. Çünkü bu iki unsur, ordunun ruhudur.',
          'Sonuçta askeri örgüt kültürü, hiyerarşi, aidiyet ve değerin birleşimidir. Bir ordunun gücü, sadece silahında değil, kültüründedir. Ve kültür, görünmez ama belirleyicidir. Disiplin ve aidiyet, ordunun ruhudur. Ve ruh, her zaman korunmalıdır.',
        ],
      },
      {
        type: 'table',
        title: 'Kültür unsurları',
        columns: [
          { key: 'unsur', label: 'Unsur' },
          { key: 'guclu', label: 'Güçlü' },
          { key: 'risk', label: 'Risk' },
        ],
        rows: [
          { unsur: 'Hiyerarşi', guclu: 'Hızlı karar', risk: 'Esneklik' },
          { unsur: 'Disiplin', guclu: 'İtaat', risk: 'Öz disiplin' },
          { unsur: 'Aidiyet', guclu: 'Fedakârlık', risk: 'Dışlama' },
          { unsur: 'Etik', guclu: 'İtibar', risk: 'İhlal' },
        ],
        note: 'Bir ordunun gücü sadece silahında değil, kültüründedir; disiplin ve aidiyet ruhudur.',
      },
    ],
  },

  {
    id: 'savunma-gelecek-senaryo',
    title: 'Gelecek Senaryoları: 2040 Dünyası',
    kicker: 'Belirsizlik · Hazırlık · Vizyon',
    intro:
      'Gelecek, tahmin edilemez; ama hazırlanabilir. Ve hazırlık, senaryolarla başlar.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Gelecek senaryoları, olası gelecekleri düşünme ve hazırlanma aracıdır. Amaç, geleceği tahmin etmek değil, olasılıklara hazırlanmaktır. 2040 dünyası, bugünden farklı olacak; ama nasıl farklı? Bu soru, senaryo düşüncesinin temelidir. Ve senaryo, hazırlığın temelidir.',
          'Teknoloji senaryosu, hızlı bir dönüşüm öngörür. Yapay zekâ, otonomi ve kuantum; hepsi savunmayı kökten değiştirebilir. Ancak teknoloji, tek başına belirleyici değildir; insan ve kültür de önemlidir. Ve bu, teknoloji senaryosunun sınırıdır.',
          'İklim senaryosu, artan baskıyı öngörür. Kuraklık, sel ve göç; hepsi yeni çatışma kaynaklarıdır. Ve savunma, iklimle baş etmek zorunda kalacaktır. İklim, bir güvenlik meselesi hâline gelecektir.',
          'Demografi senaryosu, değişen nüfus yapısını öngörür. Yaşlanan nüfus, genç nüfus ve göç; hepsi toplumsal ve askeri etkiler yaratır. Ve bu etkiler, savunmayı şekillendirecektir.',
          'Ekonomi senaryosu, kaynak rekabetini öngörür. Enerji, su ve nadir toprak; hepsi stratejik kaynaklardır. Ve bu kaynaklar için rekabet, çatışma potansiyeli taşır. Ekonomi, güvenliğin temelidir.',
          'Jeopolitik senaryo, çok kutuplu bir dünya öngörür. Yeni güçler, mevcut düzeni zorluyor. Ve bu, yeni bir rekabet ve istikrarsızlık yaratıyor. Çok kutupluluk, savunmanın temel sorunudur.',
          'Senaryo ve hazırlık, birlikte çalışır. Bir senaryo, olası bir geleceği tanımlar; hazırlık, bu geleceğe yönelik kapasite inşa eder. Ancak hazırlık, her senaryoya aynı anda yatırım yapamaz. Bu yüzden önceliklendirme gerekir. Ve öncelik, stratejinin temelidir.',
          'Senaryo ve esneklik, ilişkilidir. Belirsiz bir gelecekte, esneklik en değerli özelliktir. Esnek bir ordu, farklı senaryolara uyum sağlayabilir. Ve uyum, hayatta kalmanın temelidir.',
          'Senaryo ve etik, ayrılmazdır. Gelecek teknolojileri, yeni etik sorular doğurur. Ve bu sorular, senaryo düşüncesinin parçası olmalıdır. Etik, geleceğin temelidir.',
          'Senaryo ve insan, merkezi bir mesele. Gelecek ne kadar teknolojik olursa olsun, insan merkezde kalmalıdır. Çünkü savunma, insan içindir. Ve insan, her zaman önce gelir.',
          'Sonuçta gelecek senaryoları, belirsizlik, hazırlık ve vizyonun birleşimidir. Gelecek tahmin edilemez; ama hazırlanabilir. Ve hazırlık, senaryolarla başlar. 2040 dünyası, bugünün kararlarıyla yazılır. Ve bu kararlar, vizyon gerektirir. Vizyon, geleceğin temelidir.',
        ],
      },
      {
        type: 'table',
        title: 'Senaryo eksenleri',
        columns: [
          { key: 'eksen', label: 'Eksen' },
          { key: 'etki', label: 'Etki' },
          { key: 'hazirlik', label: 'Hazırlık' },
        ],
        rows: [
          { eksen: 'Teknoloji', etki: 'Dönüşüm', hazirlik: 'Ar-Ge' },
          { eksen: 'İklim', etki: 'Baskı', hazirlik: 'Dayanıklılık' },
          { eksen: 'Jeopolitik', etki: 'Rekabet', hazirlik: 'İttifak' },
          { eksen: 'Etik', etki: 'Sınır', hazirlik: 'Düzenleme' },
        ],
        note: 'Gelecek tahmin edilemez ama hazırlanabilir; hazırlık senaryolarla başlar.',
      },
    ],
  },
]
