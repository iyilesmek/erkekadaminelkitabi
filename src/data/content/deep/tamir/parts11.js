export const tamirParts11 = [
  {
    id: 'seramik-ve-fayans-dosemesi',
    title: 'Seramik ve Fayans Döşemesi',
    kicker: 'Alet · Güvenlik · Adım · Hata',
    intro:
      'Fayans, suyun ve kirin en çok temas ettiği yüzeydir. Doğru döşenmezse hem su alır hem göze batar. Bu bölüm, fayans işinin mantığını adım adım kurar.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Fayans döşemesi, zemin veya duvar yüzeyine seramik kaplama yapıştırma işidir. İyi bir döşeme, üç şeye bağlıdır: düzgün zemin, doğru yapıştırıcı ve sabırlı hizalama. Bu üçü sağlanmazsa, en pahalı fayans bile kötü görünür ve kısa sürede oynar. Bu yüzden iş, fayansı yapıştırmakla değil, zemini hazırlamakla başlar.',
          'Zemin hazırlığı, döşemenin görünmez temelidir. Eski fayans, gevşek şap, toz ve yağ, yapıştırıcının tutunmasını engeller. Bu yüzden yüzey sağlam, temiz ve düz olmalıdır. Düz olmayan zemin, fayansın bir köşesinin havada kalmasına yol açar; havada kalan köşe ise ilk darbede kırılır.',
          'Yapıştırıcı seçimi, mekâna göre değişir. Islak alanlarda (banyo, mutfak) suya dayanıklı, esnek bir yapıştırıcı gerekir. Büyük ebat fayanslarda ise daha güçlü ve yavaş kuruyan ürün tercih edilir. Yanlış yapıştırıcı, fayansın boşluk yapmasına ve ses vermesine yol açar. Bu yüzden ürün seçimi, teknik bir karardır.',
          'Derz aralığı, hem estetik hem işlevseldir. Çok dar derz, hareket payı bırakmaz ve fayans çatlar; çok geniş derz ise görünümü bozar. Ayrıca derz, suyun yüzeye girmesini engelleyen ikinci savunmadır. Bu yüzden derz, doğru genişlikte ve doğru dolguyla yapılmalıdır.',
        ],
      },
      {
        type: 'prose',
        paragraphs: [
          'Aletler: dişli mala (taraklı mala), lastik tokmak, derz hizalama takozu, su terazisi, gönye, fayans kesici veya spiral, derz dolgu malzemesi, sünger, kova ve koruyucu gözlük. Dişli mala, yapıştırıcıyı eşit dağıtır; tarak dişi büyüklüğü fayans boyutuna göre seçilir.',
          'Güvenlik: fayans kesimi toz ve kıvılcım yaratır; gözlük ve maske kullanın. Kesici taş ile çalışırken eldiven takın ve makineyi iki elle tutun. Yapıştırıcı ve derz, cildi kurutur; eldiven kullanın. Havalandırma, kimyasal buharlar için önemlidir.',
          'Adımlar: birincisi, zemini temizleyin ve düzeltin. İkincisi, döşeme merkezini ve başlangıç çizgisini belirleyin. Üçüncüsü, yapıştırıcıyı dişli mala ile eşit sürün. Dördüncüsü, fayansı yerleştirin ve tokmakla hafifçe oturtun. Beşincisi, hizalama takozlarıyla derz aralığını koruyun. Altıncısı, su terazisiyle sürekli kontrol edin. Yedincisi, kuruduktan sonra derz dolgusunu uygulayın. Sekizincisi, süngerle yüzeyi temizleyin ve derzi düzeltin.',
          'Hatalar: yapıştırıcıyı topak hâlinde bırakmak, hizalama yapmadan ilerlemek, derz aralığını çok dar tutmak, yapıştırıcı kurumadan düzeltmeye çalışmak, derz dolgusunu erken uygulamak. Bir de: kesim yaparken ölçüyü acele almak. Fayans kesimi geri dönüşü olmayan bir iştir; iki kez ölçmek, bir kez kesmek gerekir.',
        ],
      },
      {
        type: 'table',
        title: 'Mekâna göre seçim',
        columns: [
          { key: 'mekan', label: 'Mekân' },
          { key: 'yapistirici', label: 'Yapıştırıcı' },
          { key: 'derz', label: 'Derz' },
        ],
        rows: [
          { mekan: 'Banyo', yapistirici: 'Suya dayanıklı', derz: 'Epoksi/nem geçirmez' },
          { mekan: 'Mutfak tezgâh', yapistirici: 'Esnek', derz: 'Hijyenik' },
          { mekan: 'Salon', yapistirici: 'Standart', derz: 'İnce' },
          { mekan: 'Balkon', yapistirici: 'Dış mekân', derz: 'Don dayanımlı' },
          { mekan: 'Yerden ısıtma', yapistirici: 'Esnek', derz: 'Esnek' },
        ],
        note: 'Yapıştırıcı ve derz, mekânın nem ve ısı koşullarına göre seçilir.',
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'Boşluk testi',
        body: 'Fayans yapıştıktan sonra birkaç noktaya hafifçe vurun. Tok ses, boşluk olduğunu gösterir. Boşluk, ilk darbede kırılmanın habercisidir; erken fark edilirse düzeltilebilir.',
      },
    ],
  },

  {
    id: 'laminat-parke-doseme',
    title: 'Laminat Parke Döşemesi',
    kicker: 'Alet · Güvenlik · Adım · Hata',
    intro:
      'Laminat, hızlı ve temiz bir zemin çözümüdür; ancak nem ve hareket payı ihmal edilirse kabarır. Bu bölüm, uzun ömürlü döşemeyi anlatır.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Laminat parke, yüzer sistemle döşenen bir kaplamadır. Yani zemine yapıştırılmaz; paneller birbirine kilitlenir ve zeminde serbest durur. Bu sistem, hareket payı bırakılmasını zorunlu kılar. Pay bırakılmazsa, mevsimsel genleşmeyle paneller kabarır. Bu yüzden laminat, “kolay” görünür ama detay ister.',
          'Zemin düzlüğü, laminatın en büyük şartıdır. Küçük bir tümsek bile kilit yerlerinin zorlanmasına ve gıcırdamaya yol açar. Bu yüzden zemin düzeltilmeli, gerekirse şap veya tesviye malzemesi kullanılmalıdır. Düzgün zemin, sessiz ve uzun ömürlü bir parke demektir.',
          'Nem, laminatın düşmanıdır. Altına serilen şilte, hem ses yalıtımı hem nem bariyeri sağlar. Islak zeminlerde ek nem bariyeri gerekir. Bu yüzden şilte, bir aksesuar değil, sistemin parçasıdır.',
          'Yön ve desen, görünümü belirler. Paneller genellikle ışık yönüne paralel döşenir; bu, mekânı daha uzun gösterir. Ancak yön seçimi, oda şekline ve pencere konumuna göre yapılmalıdır. Bu yüzden döşemeye başlamadan önce yön kararlaştırılmalıdır.',
        ],
      },
      {
        type: 'prose',
        paragraphs: [
          'Aletler: laminat kesme testeresi veya maket bıçağı, montaj takozu, vurma bloğu, çekiç, şerit metre, gönye, kalem ve şilte. Vurma bloğu, panelleri kilitlerken kenarı korur; doğrudan çekiçle vurmak kenarı bozar.',
          'Güvenlik: kesim sırasında maske ve gözlük kullanın; laminat tozu rahatsız edicidir. Ağır paketleri tek başına taşımayın; dizinizi bükmeyin, belinizi koruyun. Zeminde çalışırken dizlik kullanmak, uzun işlerde konfor sağlar.',
          'Adımlar: birincisi, zemini temizleyip düzleyin. İkincisi, şilteyi serin ve bantla sabitleyin. Üçüncüsü, ilk sırayı duvardan pay bırakarak döşeyin. Dördüncüsü, panelleri kilit sistemiyle birleştirin; vurma bloğu kullanın. Beşincisi, sıra sonunda ölçü alıp kesin. Altıncısı, duvar diplerinde pay bırakın. Yedincisi, süpürgelikleri takarak payı kapatın. Sekizincisi, geçiş profillerini ve kapı altlarını tamamlayın.',
          'Hatalar: pay bırakmamak, şilteyi atlamak, zemini düzeltmeden döşemek, panelleri çekiçle doğrudan vurmak, ıslak zemin bırakmak, süpürgeliği parkeden önce takmak. Bir de: kesimleri aynı sırada yapmamak. Sıra sonundaki parçalar birbirine karışırsa, desen uyumu bozulur.',
        ],
      },
      {
        type: 'table',
        title: 'Laminat kontrol listesi',
        columns: [
          { key: 'asama', label: 'Aşama' },
          { key: 'kontrol', label: 'Kontrol' },
          { key: 'hata', label: 'Yaygın hata' },
        ],
        rows: [
          { asama: 'Zemin', kontrol: 'Düz ve kuru mu', hata: 'Tümsek' },
          { asama: 'Şilte', kontrol: 'Serilmiş mi', hata: 'Atlamak' },
          { asama: 'Pay', kontrol: 'Duvar dibi boş mu', hata: 'Kabarma' },
          { asama: 'Kilit', kontrol: 'Tam oturdu mu', hata: 'Zorlama' },
          { asama: 'Süpürgelik', kontrol: 'Payı kapatıyor mu', hata: 'Erken takma' },
        ],
        note: 'Laminat yüzer sistemdir; hareket payı ve düz zemin, uzun ömrün şartıdır.',
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'Su',
        body: 'Laminat suya dayanıklı görünse de suyu emer ve kabarır. Su baskını veya sürekli nem, parkeyi kalıcı olarak bozar. Islak alanlarda farklı bir zemin kaplaması düşünün.',
      },
    ],
  },

  {
    id: 'duvar-kagidi-uygulamasi',
    title: 'Duvar Kâğıdı Uygulaması',
    kicker: 'Alet · Güvenlik · Adım · Hata',
    intro:
      'Duvar kâğıdı, bir odayı hızla değiştirir; ama hizalama ve yapıştırma hatası affetmez. Bu bölüm, düzgün uygulamanın sırrını anlatır.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Duvar kâğıdı, duvar yüzeyine yapıştırılan desenli veya düz kaplamadır. İyi bir uygulama, üç şeye bağlıdır: pürüzsüz yüzey, doğru ölçü ve dikey hizalama. Bu üçü sağlanmazsa, desen kayar ve ek yerleri göze batar. Bu yüzden kâğıt işi, sabır işidir.',
          'Yüzey hazırlığı, kâğıdın tutunmasını belirler. Eski kâğıt kalıntısı, toz, nem ve çatlak, yapışmayı bozar. Bu yüzden yüzey temizlenmeli, çatlaklar doldurulmalı ve astar uygulanmalıdır. Astar, hem yapışmayı artırır hem kâğıdın kolay kaymasını sağlar.',
          'Yapıştırıcı, kâğıt tipine göre seçilir. Bazı kâğıtlar duvara, bazıları kâğıda yapıştırılır. Vinil ve ağır kâğıtlar daha güçlü yapıştırıcı gerektirir. Yanlış yapıştırıcı, kâğıdın kabarmasına veya düşmesine yol açar. Bu yüzden ürün talimatı takip edilmelidir.',
          'Dikey hizalama, desenin sürekliliği için kritiktir. İlk şerit, bir ip veya su terazisiyle tam dikey asılmalıdır. İlk şerit eğri olursa, tüm oda eğri olur. Bu yüzden ilk şerit, aceleye gelmez. Bir de desenli kâğıtta desen eşleştirmesi için ek payı bırakılmalıdır.',
        ],
      },
      {
        type: 'prose',
        paragraphs: [
          'Aletler: kâğıt fırçası veya rulo, yapıştırıcı, maket bıçağı, spatula, düzleştirici, şerit metre, kurşun kalem, ip veya su terazisi, temiz bez. Kâğıt fırçası, hava kabarcığını dışarı atar; bu, pürüzsüz yüzeyin anahtarıdır.',
          'Güvenlik: yapıştırıcı kimyasal içerir; havalandırma ve eldiven kullanın. Merdiven kullanıyorsanız dengeli kurun. Keskin bıçakla çalışırken dikkatli olun; bıçağı kendinize doğru çekmeyin.',
          'Adımlar: birincisi, duvarı temizleyin ve astarlayın. İkincisi, duvar yüksekliğini ölçüp kâğıdı pay bırakarak kesin. Üçüncüsü, yapıştırıcıyı uygulayın ve kâğıdı katlayıp bekletin. Dördüncüsü, ilk şeridi dikey hizalayıp yapıştırın. Beşincisi, fırçayla hava kabarcığını çıkarın. Altıncısı, sonraki şeridi desen eşleştirerek yapıştırın. Yedincisi, ek yerlerini rulo ile düzeltin. Sekizincisi, fazlalığı süpürgelik hizasından kesin.',
          'Hatalar: yüzeyi hazırlamadan yapıştırmak, ilk şeridi dikey almamak, desen payını bırakmamak, hava kabarcığını bastırmak yerine fırçalamamak, ek yerlerini üst üste bindirmek, priz ve anahtar çevresini erken kesmek. Bir de: kâğıdı aşırı ıslatmak. Aşırı yapıştırıcı, kâğıdı yumuşatır ve yırtılma riskini artırır.',
        ],
      },
      {
        type: 'table',
        title: 'Kâğıt türü ve yapıştırıcı',
        columns: [
          { key: 'tur', label: 'Tür' },
          { key: 'yapistirici', label: 'Yapıştırıcı' },
          { key: 'zorluk', label: 'Zorluk' },
        ],
        rows: [
          { tur: 'Düz kâğıt', yapistirici: 'Standart', zorluk: 'Düşük' },
          { tur: 'Vinil', yapistirici: 'Güçlü', zorluk: 'Orta' },
          { tur: 'Ağır desen', yapistirici: 'Güçlü', zorluk: 'Yüksek' },
          { tur: 'Kendinden yapışkan', yapistirici: 'Yok', zorluk: 'Orta' },
          { tur: 'Fotografik', yapistirici: 'Özel', zorluk: 'Yüksek' },
        ],
        note: 'Yapıştırıcı, kâğıt tipine uygun olmalı; yanlış ürün kabarma ve düşme yapar.',
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'İlk şerit',
        body: 'İlk şeridi bir ip veya su terazisiyle tam dikey asın. İlk şerit doğru olursa, gerisi kendiliğinden hizalanır. Bu, işin en kritik adımıdır.',
      },
    ],
  },

  {
    id: 'alcipan-bolme-duvar',
    title: 'Alçıpan Bölme Duvar',
    kicker: 'Alet · Güvenlik · Adım · Hata',
    intro:
      'Alçıpan, hızlı ve hafif bir bölme çözümüdür; ancak iskelet ve sabitleme doğru değilse çatlar. Bu bölüm, sağlam bölme duvarın mantığını anlatır.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Alçıpan bölme duvar, metal veya ahşap iskelet üzerine alçıpan plakaların vidalanmasıyla yapılır. Hafif, hızlı ve temiz bir çözümdür. Ancak taşıyıcı olmayan bir duvardır; yani yük taşımaz. Bu yüzden ağır eşya asılacaksa, önceden takviye planlanmalıdır.',
          'İskelet, duvarın iskeletidir. Dikey profiller (stud) belirli aralıklarla yerleştirilir; genellikle 40 veya 60 cm. Aralık daraldıkça duvar sağlamlaşır; ancak malzeme artar. Bu yüzden aralık, kullanım amacına göre seçilir. Ağır yük asılacak noktalara ek profil konur.',
          'Ses ve ısı yalıtımı, iskelet boşluğuna yerleştirilen malzemeyle sağlanır. Taş yünü veya cam yünü, hem ses hem ısı yalıtımı yapar. Yalıtım, sonradan eklenmesi zor bir adımdır; bu yüzden kapatmadan önce yapılmalıdır. Bu, planlamanın önemini gösterir.',
          'Ek yerleri ve köşeler, çatlamaya en açık noktalardır. Derz bandı ve macun, bu noktaları güçlendirir. Bant olmadan yapılan macun, zamanla çatlar. Bu yüzden derz işlemi, duvarın görünmez ama kritik parçasıdır.',
        ],
      },
      {
        type: 'prose',
        paragraphs: [
          'Aletler: alçıpan vidalama ucu, matkap, metal makas veya spiral, su terazisi, şerit metre, derz bandı, macun, mala, zımpara ve koruyucu ekipman. Vidalama ucu, vidayı doğru derinlikte bırakır; aşırı sıkma alçıpanı kırar.',
          'Güvenlik: alçıpan tozu yoğundur; maske ve gözlük kullanın. Plakalar ağırdır; iki kişi taşımak bel sağlığı için önemlidir. Elektrikli kesim aletleri, kıvılcım ve toz yaratır; havalandırma ve dikkat gerekir.',
          'Adımlar: birincisi, duvar hattını işaretleyin. İkincisi, taban ve tavan profillerini sabitleyin. Üçüncüsü, dikey profilleri aralıklı yerleştirin. Dördüncüsü, yalıtımı yerleştirin. Beşincisi, elektrik ve tesisat geçişlerini planlayın. Altıncısı, plakaları vidalayın; derzleri şaşırtın. Yedincisi, derz bandını ve macunu uygulayın. Sekizincisi, zımparalayıp boyaya hazırlayın.',
          'Hatalar: profilleri seyrek koymak, derzleri aynı hizaya getirmek, vidayı aşırı sıkmak, yalıtımı atlamak, tesisat geçişini sonradan delmek, bantsız macun yapmak. Bir de: ağır yük noktasına takviye koymamak. Sonradan televizyon veya dolap asmak istenirse, takviyesiz duvar sorun çıkarır.',
        ],
      },
      {
        type: 'table',
        title: 'Bölme duvar kontrolü',
        columns: [
          { key: 'asama', label: 'Aşama' },
          { key: 'kontrol', label: 'Kontrol' },
          { key: 'hata', label: 'Yaygın hata' },
        ],
        rows: [
          { asama: 'İskelet', kontrol: 'Aralık ve dikeylik', hata: 'Seyrek profil' },
          { asama: 'Yalıtım', kontrol: 'Boşluk kaldı mı', hata: 'Atlamak' },
          { asama: 'Plaka', kontrol: 'Derz şaşırtma', hata: 'Aynı hiza' },
          { asama: 'Vida', kontrol: 'Doğru derinlik', hata: 'Aşırı sıkma' },
          { asama: 'Derz', kontrol: 'Bant ve macun', hata: 'Bantsız' },
        ],
        note: 'Alçıpan duvar taşıyıcı değildir; ağır yük için önceden takviye gerekir.',
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'Toz',
        body: 'Alçıpan zımparası yoğun toz yayar. Kapıyı kapatın, maske takın ve mümkünse toz emici kullanın. Toz, akciğer ve göz için rahatsız edicidir.',
      },
    ],
  },

  {
    id: 'asma-tavan-uygulamasi',
    title: 'Asma Tavan Uygulaması',
    kicker: 'Alet · Güvenlik · Adım · Hata',
    intro:
      'Asma tavan, tesisatı gizler ve aydınlatmayı taşır. Ancak taşıyıcı sistem zayıfsa sarkar. Bu bölüm, sağlam asma tavanın adımlarını anlatır.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Asma tavan, mevcut tavanın altına kurulan ikinci bir tavan sistemidir. Amacı, tesisatı gizlemek, aydınlatma taşımak ve estetik sağlamaktır. Ancak asma tavan, mevcut tavana asılır; bu yüzden taşıyıcı bağlantı kritiktir. Zayıf bağlantı, sarkma ve düşme riski yaratır.',
          'Sistem, askı çubukları, taşıyıcı profiller ve kaplama plakalarından oluşur. Askı çubukları, yükü mevcut tavana taşır. Taşıyıcı profiller, plakaları taşır. Bu yüzden askı aralığı ve profil sağlamlığı, tavanın ömrünü belirler.',
          'Yükseklik kaybı, asma tavanın gizli maliyetidir. Tesisat ve aydınlatma için gereken boşluk kadar alçalır. Bu yüzden yükseklik planlaması, önceden yapılmalıdır. Çok alçak tavan, mekânı dar gösterir; çok yüksek tavan, tesisatı gizlemez.',
          'Aydınlatma ve havalandırma, tavana entegre edilir. Spot, lineer armatür ve menfez, taşıyıcı sisteme göre planlanır. Ağır armatürler için ek takviye gerekir. Bu yüzden aydınlatma, tavan iskeletiyle birlikte düşünülmelidir.',
        ],
      },
      {
        type: 'prose',
        paragraphs: [
          'Aletler: lazer veya su terazisi, matkap, dübel, askı çubuğu, taşıyıcı profil, klips, maket bıçağı veya testere, vidalama ve koruyucu ekipman. Lazer terazi, tavan seviyesini tutarlı kurmayı sağlar; bu, işin en kritik aletidir.',
          'Güvenlik: yüksekte çalışma, en riskli adımdır. Sağlam iskele veya platform kullanın; tabureye uzanmayın. Tavan dübelleri, mevcut tavan tipine uygun olmalıdır. Elektrik tesisatına delik açmadan önce güzergâhı kontrol edin.',
          'Adımlar: birincisi, tavan seviyesini lazerle işaretleyin. İkincisi, askı noktalarını aralıklı işaretleyin. Üçüncüsü, dübelleri takıp askı çubuklarını sabitleyin. Dördüncüsü, taşıyıcı profilleri seviyeye göre bağlayın. Beşincisi, tesisat ve aydınlatma kablolarını çekin. Altıncısı, plakaları yerleştirin. Yedincisi, derzleri kapatın. Sekizincisi, armatürleri ve menfezleri takın.',
          'Hatalar: seviyeyi tutturamamak, askı aralığını seyrek bırakmak, uygun olmayan dübel kullanmak, kabloyu sonradan çekmeye çalışmak, ağır armatür için takviye koymamak, derzleri kapatmadan boyamak. Bir de: mevcut tavanın taşıma kapasitesini hesaba katmamak. Eski ve zayıf bir tavan, asma tavan yükünü taşıyamayabilir.',
        ],
      },
      {
        type: 'table',
        title: 'Asma tavan bileşenleri',
        columns: [
          { key: 'bilesen', label: 'Bileşen' },
          { key: 'gorev', label: 'Görev' },
          { key: 'risk', label: 'Risk' },
        ],
        rows: [
          { bilesen: 'Askı çubuğu', gorev: 'Yük taşıma', risk: 'Sarkma' },
          { bilesen: 'Taşıyıcı profil', gorev: 'Plaka taşıma', risk: 'Eğilme' },
          { bilesen: 'Plaka', gorev: 'Kaplama', risk: 'Çatlak' },
          { bilesen: 'Dübel', gorev: 'Sabitleme', risk: 'Çıkma' },
          { bilesen: 'Armatür', gorev: 'Aydınlatma', risk: 'Ağırlık' },
        ],
        note: 'Asma tavan mevcut tavana asılır; taşıyıcı bağlantı ve seviye her şeydir.',
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'Lazer terazi',
        body: 'Asma tavanda lazer terazi kullanmak, seviyeyi tek seferde tutarlı kurmayı sağlar. Gözle hizalama, uzun duvarlarda kaçınılmaz olarak kayar.',
      },
    ],
  },
]
