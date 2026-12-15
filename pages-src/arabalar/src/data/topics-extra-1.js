export const topicsExtra1 = {
  'motor-yagi-101': {
    slug: 'motor-yagi-101',
    title: 'Motor Yağı 101: Viskozite, Sentetik ve Değişim',
    eyebrow: 'Bakım · 01',
    intro:
      'Motor yağı, motorun kanıdır. Yanlış yağ seçimi kısa vadede fark edilmez, uzun vadede motoru içten içe yer. Bu modül, 5W-30 ile 10W-40 arasındaki farkı ve sentetik yağın neden önemli olduğunu somut biçimde anlatır.',
    meta: {
      short: 'Viskozite, sentetik ve doğru değişim',
      summary:
        '5W-30 ne demek, sentetik ile mineral yağ arasındaki fark ne, yağ ne sıklıkla değişmeli? Motor ömrünü doğrudan etkileyen bu soruların pratik cevapları.',
      category: 'Bakım',
      minutes: 11,
      level: 'Başlangıç',
      accent: '#f59e0b',
      icon: 'Droplet',
    },
    sections: [
      {
        type: 'text',
        title: 'Yağın dört işi',
        body: [
          'Motor yağı, çoğu sürücünün sandığından çok daha fazla iş yapar. Birincisi yağlama: metal yüzeyler arasında bir film oluşturur ve doğrudan teması engeller. İkincisi soğutma: motorun sıcak noktalarından ısıyı alıp kartere taşır. Üçüncüsü temizlik: yanma sonucu oluşan kurum, metal aşınması ve çamuru askıda tutarak filtreden geçirir. Dördüncüsü koruma: asit oluşumunu nötralize eden katkı maddeleriyle korozyonu yavaşlatır.',
          'Bu dört işin hiçbiri tek başına yeterli değildir. Yağ sadece kaygan olsa, motor temiz kalmaz; sadece temizleyici olsa, film dayanmaz. Bu yüzden modern yağlar, baz yağ ile katkı paketinin hassas bir karışımıdır. Katkı paketi; sürtünme düzenleyiciler, antioksidanlar, pas önleyiciler, köpük önleyiciler ve viskozite geliştiriciler içerir. Ve bu paketin kalitesi, yağın fiyatını belirleyen asıl unsurdur.',
          'Yağın en kritik görevi, soğuk çalıştırmadır. Motor ilk çalıştığı anda yağ henüz her yere ulaşmamıştır ve metal yüzeyler korumasızdır. Bu ilk saniyeler, motor ömrü açısından en riskli anlardır. İyi bir yağ, soğukta bile ince kalarak hızla dolaşıma girer. Bu yüzden viskozitenin ilk sayısı, yani W öncesi değer, kış performansını belirler.',
        ],
      },
      {
        type: 'text',
        title: '5W-30 aslında ne anlatıyor?',
        body: [
          'Yağ etiketindeki iki sayı, iki farklı sıcaklık davranışını anlatır. W harfi kış (winter) anlamına gelir. W öncesi sayı, soğukta akışkanlığı gösterir: sayı ne kadar küçükse, yağ o kadar düşük sıcaklıkta akıcı kalır. 0W yağlar yaklaşık eksi 35 dereceye, 5W yağlar eksi 30 dereceye, 10W yağlar eksi 25 dereceye kadar akıcılığını koruyacak şekilde tasarlanır. Türkiye kışlarında 5W çoğu bölge için yeterlidir; doğu illerinde 0W daha güvenli bir tercihtir.',
          'İkinci sayı, yüz derecedeki viskoziteyi temsil eder. Sayı büyüdükçe yağ sıcakta daha kalın kalır. 20 ince, 30 orta, 40 daha kalın, 50 en kalın sınıftır. Ancak burada bir yanılgı vardır: daha kalın yağ her zaman daha iyi koruma demek değildir. Modern motorların yağ kanalları ve yatak boşlukları, belirli bir viskozite için tasarlanır. Gereğinden kalın yağ, kanallardan yavaş akar, soğutmayı zorlaştırır ve yakıt tüketimini artırır.',
          'Üretici, kullanım kılavuzunda bir viskozite önerir ve bu öneri tesadüfi değildir. Motorun yağ pompası, yatak boşlukları, yağ soğutucusu ve değişken supap zamanlaması gibi sistemler bu viskoziteye göre kalibre edilir. Bu yüzden kılavuzdaki değerin dışına çıkmak, kısa vadede sorun yaratmasa da uzun vadede aşınmayı hızlandırabilir. Özellikle turbo motorlarda ve start-stop sistemli araçlarda bu hassasiyet daha yüksektir.',
          'Bir de eski araç gerçeği vardır. Yüksek kilometreli, yağ yakmaya başlamış bir motorda biraz daha kalın yağ, ses ve tüketimi azaltabilir. Ancak bu bir tedavi değil, bir yönetim stratejisidir. Kalın yağ, aşınmış boşlukları doldurur gibi görünür; gerçek sorunu çözmez. Bu yüzden bu tür bir tercih, bir ustayla konuşularak yapılmalıdır.',
        ],
      },
      {
        type: 'table',
        title: 'Viskozite sınıflarının pratik anlamı',
        columns: ['Sınıf', 'Soğuk davranış', 'Sıcak davranış', 'Kimler için'],
        rows: [
          ['0W-20', 'Çok iyi soğuk akış', 'İnce film', 'Modern hibrit ve turbo motorlar'],
          ['5W-30', 'İyi soğuk akış', 'Dengeli film', 'Türkiye genelinde en yaygın tercih'],
          ['5W-40', 'İyi soğuk akış', 'Daha kalın film', 'Yüksek kilometre, sıcak iklim'],
          ['10W-40', 'Orta soğuk akış', 'Kalın film', 'Eski motorlar, ılıman iklim'],
          ['0W-16', 'En iyi soğuk akış', 'Çok ince film', 'Yeni nesil verimlilik odaklı motorlar'],
        ],
      },
      {
        type: 'text',
        title: 'Mineral, yarı sentetik, tam sentetik',
        body: [
          'Mineral yağ, ham petrolden rafine edilen baz yağdır. Molekülleri düzensizdir; bu yüzden sıcaklıkla davranışı daha öngörülemez. Yarı sentetik, mineral ile sentetik baz yağın karışımıdır ve fiyat-performans dengesi sunar. Tam sentetik ise moleküler olarak daha homojen bir baz yağdan üretilir; yüksek sıcaklıkta daha kararlıdır, daha az buharlaşır ve daha uzun süre özelliğini korur.',
          'Bu fark, özellikle turbo motorlarda kritik hale gelir. Turbo, egzoz gazıyla dönen ve çok yüksek sıcaklıklara maruz kalan bir parçadır. Motor durduğunda turbo hala sıcaktır ve yağ orada kalır. Mineral yağ bu sıcaklıkta bozulup koklaşabilir; sentetik yağ bu koşullara daha dayanıklıdır. Bu yüzden turbo motorlarda tam sentetik neredeyse bir zorunluluktur.',
          'Sentetik yağın bir diğer avantajı, değişim aralığıdır. Daha kararlı yapısı sayesinde daha uzun süre görev yapabilir. Ancak bu, yağın sınırsız dayandığı anlamına gelmez. Motor içindeki kurum, yakıt kalıntısı ve metal partikülleri yağı kirletir; katkı maddeleri zamanla tükenir. Bu yüzden kilometre kadar, kullanım koşulları da belirleyicidir.',
          'Kısa mesafe kullanımı, yağ için sessiz bir düşmandır. Motor tam ısınmadan durdurulursa, yağ içinde su buharı ve yakıt kalıntısı birikir. Bu karışım, yağın koruyucu özelliğini azaltır ve çamur oluşumunu hızlandırır. Şehir içinde sürekli kısa yolculuk yapan bir araç, aynı kilometreyi otoyolda yapan bir araçtan daha sık yağ değişimi isteyebilir. Bu yüzden kilometreye körü körüne bakmak yanıltıcıdır.',
        ],
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'Yağ lambası yanarsa',
        body: 'Kırmızı yağ basıncı lambası yanarsa aracı hemen güvenli bir yerde durdurun ve motoru kapatın. Bu lamba, yağın bitmek üzere olduğunu değil, basıncın düştüğünü gösterir. Basınçsız çalışan motor, dakikalar içinde kalıcı hasar alabilir.',
      },
      {
        type: 'text',
        title: 'Değişim aralığı nasıl belirlenir?',
        body: [
          'Üretici el kitabı bir aralık verir; örneğin 15.000 kilometre veya bir yıl. Ancak bu aralık, ideal koşullar için belirlenmiştir. Tozlu yollarda, sürekli dur-kalk trafikte, kısa mesafede veya ağır yükle çalışan bir araç, bu aralığı tamamlamadan yağ değişimi isteyebilir. Deneyimli ustalar, bu koşullarda aralığı yüzde otuza kadar kısaltmayı önerir.',
          'Yağ seviyesi kontrolü, değişimden bağımsız bir alışkanlık olmalıdır. Ayda bir kez, motor soğukken ve düz zeminde yağ çubuğu kontrol edilmelidir. Seviye iki çizgi arasında olmalıdır. Sürekli düşen seviye, bir kaçak veya yağ yakma sorununa işaret eder. Ve bu sorun, erken fark edilirse daha ucuza çözülür.',
          'Yağ rengi de bilgi verir, ama yanıltıcı olabilir. Yeni yağ altın sarısıdır; kullanıldıkça koyulaşır. Ancak koyulaşma tek başına yağın bittiği anlamına gelmez, çünkü iyi bir yağ kirleri askıda tutar. Asıl gösterge, yağın yoğunluğu ve kokusudur. Yanık kokusu, sütlü görünüm veya metalik parıltı, acil kontrol gerektiren işaretlerdir.',
        ],
      },
      {
        type: 'faq',
        items: [
          {
            q: 'En pahalı yağ en iyi yağ mıdır?',
            a: 'Hayır. Doğru viskozite ve üretici onayı, fiyattan daha önemlidir. Kılavuzun istediği spesifikasyonu karşılayan orta segment bir sentetik yağ, yanlış viskozitedeki çok pahalı bir yağdan daha iyidir.',
          },
          {
            q: 'Yağ değişiminde filtre de değişmeli mi?',
            a: 'Evet. Eski filtre, içinde biriken kirle yeni yağı hemen kirletir. Filtre maliyeti, yağ maliyetine göre küçüktür; atlanması gereksiz bir risktir.',
          },
          {
            q: 'Yağ katkı maddesi kullanmalı mıyım?',
            a: 'Kaliteli bir yağ zaten dengeli katkı paketi içerir. Ek katkılar bu dengeyi bozabilir. Üretici önermiyorsa ek katkı kullanmayın.',
          },
        ],
      },
    ],
    takeaways: [
      'W öncesi sayı soğuk akışkanlığı, sonraki sayı sıcak viskoziteyi anlatır.',
      'Üreticinin önerdiği viskozite ve onay standardı, en güvenilir rehberdir.',
      'Turbo ve start-stop motorlarda tam sentetik yağ neredeyse zorunludur.',
      'Kısa mesafe ve dur-kalk kullanım, kilometre dolmasa da yağ ömrünü kısaltır.',
      'Ayda bir yağ seviyesi kontrolü, en ucuz motor sigortasıdır.',
    ],
  },

  'lastik-secimi': {
    slug: 'lastik-secimi',
    title: 'Lastik Seçimi: Ölçü, Etiket ve Mevsim',
    eyebrow: 'Bakım · 02',
    intro:
      'Lastik, aracın yolla temas eden tek parçasıdır; dört avuç içi büyüklüğündeki bu temas alanı, tüm güvenlik sistemlerinin üzerinde çalıştığı zemindir. Bu modül, ölçü okumayı, AB etiketini ve mevsim seçimini anlatır.',
    meta: {
      short: 'Ölçü, etiket değerleri ve mevsim',
      summary:
        '205/55 R16 ne demek, ıslak zemin etiketi neden önemli, kış lastiği gerçekten gerekli mi? Lastik seçiminin güvenlik ve maliyet tarafı.',
      category: 'Bakım',
      minutes: 11,
      level: 'Başlangıç',
      accent: '#0ea5e9',
      icon: 'CircleDot',
    },
    sections: [
      {
        type: 'text',
        title: 'Yanaktaki sayılar ne anlatır?',
        body: [
          'Bir lastiğin yanağında 205/55 R16 91V gibi bir dizi yazar. İlk sayı, lastiğin genişliğidir: 205 milimetre. İkinci sayı, yanak yüksekliğinin genişliğe oranıdır: yüzde 55. Yani yanak yüksekliği 205 çarpı 0,55, yaklaşık 113 milimetre. R harfi radyal yapıyı, 16 ise jant çapını inç olarak gösterir. 91 yük endeksidir ve lastiğin taşıyabileceği maksimum ağırlığı belirtir. V harfi ise hız endeksidir.',
          'Bu sayıların her biri aracın tasarımıyla uyumludur. Genişlik arttıkça yol tutuş artar ama yakıt tüketimi ve suda kızaklama riski de artar. Yanak oranı düştükçe görünüm sportifleşir, direksiyon tepkisi keskinleşir; ancak konfor azalır ve jant hasar görme riski yükselir. Bu yüzden üreticinin önerdiği ölçünün dışına çıkmak, görünümden kazanıp konfordan ve bazen güvenlikten kaybetmek demektir.',
          'Yük ve hız endeksi, çoğu sürücünün görmezden geldiği ama kritik olan iki değerdir. Yük endeksi, lastiğin maksimum yük kapasitesini gösterir. Aracın boş ağırlığı değil, tam yüklü hali ve dingil dağılımı dikkate alınmalıdır. Hız endeksi ise lastiğin belirli bir hızda sürekli çalışacak şekilde tasarlandığını gösterir. Bu değerin altında bir lastik takmak, uzun otoyol yolculuklarında ısınma ve ani hasar riski yaratır.',
        ],
      },
      {
        type: 'text',
        title: 'AB lastik etiketi: üç sayı, üç hikâye',
        body: [
          'Avrupa Birliği lastik etiketi, üç ana değer sunar: yakıt verimliliği, ıslak zeminde frenleme ve dış gürültü. Yakıt verimliliği A ile E arasında derecelendirilir ve yuvarlanma direncini gösterir. A sınıfı bir lastik, E sınıfına göre yüzde yediye kadar daha az yakıt tüketebilir. Uzun vadede bu fark, lastik fiyat farkını fazlasıyla kapatır.',
          'Islak zeminde frenleme, etiketin en güvenlik kritik değeridir. A ile E arasındaki fark, 80 km/s hızdan yapılan bir frende onlarca metre olabilir. Bu mesafe, bir kaza ile kurtulma arasındaki farktır. Bu yüzden özellikle yağışlı bölgelerde yaşayanlar için ıslak zemin notu, kuru zemin performansından daha önemli olabilir.',
          'Gürültü değeri, desibel cinsinden verilir ve dalga simgeleriyle sınıflandırılır. Bu değer, kabin içi konforu ve çevresel gürültüyü etkiler. Ancak gürültü, lastik diş deseni kadar aracın yalıtımıyla da ilgilidir. Aynı lastik, farklı araçlarda farklı sessizlikte hissedilebilir. Bu yüzden etiket, bir başlangıç noktasıdır; son söz değildir.',
          'Etiketin sınırı şudur: değerler laboratuvar koşullarında ölçülür. Gerçek hayatta asfalt sıcaklığı, lastik basıncı, aşınma ve araç ağırlığı sonucu değiştirir. Bu yüzden etiket, doğru yönde bir rehberdir; ama tek başına karar aracı değildir. Marka tutarlılığı, kullanıcı deneyimi ve garanti koşulları da hesaba katılmalıdır.',
        ],
      },
      {
        type: 'table',
        title: 'Mevsim lastiklerinin karşılaştırması',
        columns: ['Tür', 'Güçlü yönü', 'Zayıf yönü', 'Kullanım'],
        rows: [
          ['Yaz lastiği', 'Sıcakta kavrama, kısa fren mesafesi', 'Soğukta sertleşir', '7 derece üzeri, ilkbahar-yaz'],
          ['Kış lastiği', 'Kar, buz ve soğukta kavrama', 'Sıcakta çabuk aşınır', '7 derece altı, karlı bölgeler'],
          ['Dört mevsim', 'Yıl boyu pratiklik', 'Her koşulda ortalama', 'Ilıman iklim, düşük kar'],
          ['Yaz + kış seti', 'Her mevsimde en iyi performans', 'Depolama ve maliyet', 'Kar yağışı belirgin bölgeler'],
        ],
      },
      {
        type: 'text',
        title: 'Kış lastiği bir zorunluluk mu?',
        body: [
          'Kış lastiği, sadece kar için değildir. Asıl fark, düşük sıcaklıkta ortaya çıkar. Yaz lastiğinin bileşimi yedi derecenin altında sertleşmeye başlar; sertleşen lastik, yolla arasındaki mikro teması kaybeder. Bu yüzden kuru ama soğuk bir yolda bile kış lastiği daha kısa fren mesafesi sunabilir. Kar yağmayan ama kışın sıfırın altına düşen bölgelerde de bu fark önemlidir.',
          'Türkiye mevzuatı, belirli dönemlerde ticari araçlar için kış lastiği zorunluluğu getirir; hususi araçlar için ise kural, koşullara bağlıdır. Ancak mevzuat, güvenliğin alt sınırıdır, üst sınırı değil. Kar yağışı olan bir bölgede kış lastiği takmamak, yasal olarak serbest olsa bile akıllıca değildir.',
          'Dört mevsim lastik, pratik bir uzlaşmadır. Ilıman iklimlerde, hafif kış koşullarında yeterli olabilir. Ancak yoğun kar, buz veya çok düşük sıcaklıkta, gerçek kış lastiğinin yerini tutmaz. Dört mevsim lastiğin kar performansı, diş deseninden çok bileşimiyle ilgilidir; ve bu bileşim, hem yaz hem kış beklentilerini tam karşılayamaz. Bu yüzden kar yağışı belirgin bir bölgede yaşıyorsanız, iki set lastik en doğru yatırımdır.',
        ],
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'Basınç, lastikten daha önemli olabilir',
        body: 'Doğru basınç, lastik ömrünü ve yakıt tüketimini doğrudan etkiler. Basınç düşükse yanaklar aşırı esner, ısınır ve yakıt tüketimi artar; yüksekse orta bölge çabuk aşınır, konfor düşer. Ayda bir, soğuk lastikte kontrol edin ve üretici etiketindeki değerleri kullanın.',
      },
      {
        type: 'text',
        title: 'Aşınma göstergeleri ve rotasyon',
        body: [
          'Her lastikte, diş oyuklarının içinde küçük aşınma göstergeleri vardır. Diş derinliği bu göstergelere yaklaştığında lastik değişim zamanı gelmiştir. Yasal sınır genellikle 1,6 milimetredir; ancak güvenlik açısından 3 milimetrenin altına inildiğinde ıslak performans belirgin biçimde düşer. Bu yüzden yasal sınırı beklemek, güvenliği son ana bırakmak demektir.',
          'Düzensiz aşınma, bir sorunun habercisidir. Orta bölge aşınması fazla basıncı, iki kenar aşınması düşük basıncı gösterir. Tek taraflı aşınma ise tekerlek geometrisi bozukluğuna işaret eder. Bu durumda sadece lastik değiştirmek, sorunu gizler; asıl çözüm geometri ayarıdır.',
          'Lastik rotasyonu, aşınmayı dengeler. Ön ve arka lastikler farklı yük ve görev üstlenir; bu yüzden belirli aralıklarla yer değiştirmek, takım ömrünü uzatır. Rotasyon aralığı araç kitabında belirtilir; genellikle 8.000 ila 10.000 kilometredir. Bu basit alışkanlık, dört lastiğin aynı anda değişmesini sağlar ve yol tutuşunu dengeli tutar.',
        ],
      },
      {
        type: 'faq',
        items: [
          {
            q: 'İki lastik değiştirmek yeterli mi?',
            a: 'Tercihen dördü birlikte veya en az ikişerli olarak aynı aksta değiştirilmelidir. Farklı aşınma seviyeleri, özellikle ıslak zeminde dengesiz davranışa yol açar.',
          },
          {
            q: 'Lastik ömrü kaç yıldır?',
            a: 'Kullanım koşullarına göre değişir; genellikle 4-6 yıl veya diş derinliği sınıra yaklaştığında. Yaş, kauçuğun sertleşmesiyle performansı düşürür; bu yüzden az kullanılan lastik de kontrol edilmelidir.',
          },
        ],
      },
    ],
    takeaways: [
      'Ölçüdeki üç sayı genişlik, yanak oranı ve jant çapıdır; hepsi araç tasarımıyla uyumludur.',
      'AB etiketinde ıslak frenleme notu, en güvenlik kritik değerdir.',
      'Yedi derecenin altında yaz lastiği sertleşir; kış lastiği sadece kar için değildir.',
      'Doğru basınç, lastik ömrü ve yakıt tüketiminde en hızlı kazançtır.',
      'Düzensiz aşınma, basınç veya geometri sorununun işaretidir.',
    ],
  },

  'fren-sistemi': {
    slug: 'fren-sistemi',
    title: 'Fren Sistemi: Disk, Balata ve Hidrolik',
    eyebrow: 'Bakım · 03',
    intro:
      'Fren, aracın en önemli güvenlik sistemidir ve arızayı önceden fısıldar. Bu modül, frenin nasıl çalıştığını, balata ve disk aşınmasını ve hidrolik bakımını anlatır.',
    meta: {
      short: 'Balata, disk, hidrolik ve uyarılar',
      summary:
        'Fren pedalı neden yumuşar, balata ne zaman değişir, fren hidroliği neden önemlidir? Fren sisteminin bakım takvimi ve erken uyarı işaretleri.',
      category: 'Bakım',
      minutes: 12,
      level: 'Orta',
      accent: '#ef4444',
      icon: 'Disc3',
    },
    sections: [
      {
        type: 'text',
        title: 'Pedaldan tekerleğe: frenin yolculuğu',
        body: [
          'Frene bastığınızda aslında bir dizi fiziksel olayı başlatırsınız. Pedal, bir pistonu iter; piston, fren hidroliğini sıkıştırır. Hidrolik sıvısı sıkıştırılamadığı için kuvveti borular boyunca iletir. Bu kuvvet, tekerleklerdeki kaliper pistonlarını hareket ettirir. Kaliper, balatayı diske doğru bastırır. Balata ile disk arasındaki sürtünme, tekerleği yavaşlatır. Ve lastik, bu yavaşlamayı yola aktarır.',
          'Bu zincirin her halkası kritiktir. Hidrolik sıvısı nem çekerse kaynama noktası düşer; yoğun frende buharlaşma olur ve pedal boşalır. Balata aşınırsa metal metale temas eder ve frenleme kaybolur. Disk çizilirse titreşim başlar. Lastik kötüyse, en iyi fren sistemi bile yolu tutamaz. Yani fren, tek bir parça değil, bir sistemdir.',
          'Modern araçlarda bu sisteme elektronik yardımcılar eklenmiştir. ABS, tekerlek kilitlenmesini önler ve direksiyon kontrolünü korur. EBD, fren kuvvetini akslar arasında dengeler. ESP ise savrulmayı algılayıp tek tek tekerleklere fren uygular. Ancak bu sistemlerin hiçbiri, fizik yasalarını aşamaz; sadece sınırda daha iyi yönetir. Bu yüzden elektronik yardımcı, bakımsız bir frenin yerini tutmaz.',
        ],
      },
      {
        type: 'text',
        title: 'Balata: ne zaman biter?',
        body: [
          'Balata, diske sürtünen ve zamanla incelen parçadır. Ön balatalar, aracın ağırlığının büyük kısmını taşıdığı için arka balatalardan yaklaşık iki kat hızlı aşınır. Bu yüzden ön balata genellikle 30.000-50.000 kilometrede, arka balata 60.000-80.000 kilometrede değişir. Ancak bu sayılar, sürüş tarzına göre ciddi biçimde değişir; sert fren yapan bir sürücü, balatayı yarı sürede bitirebilir.',
          'Balata aşınmasının ilk işareti sestir. Fren yaparken duyulan ince bir cızırtı, genellikle balatanın içindeki aşınma göstergesinin diske değdiğini gösterir. Bu ses, bir uyarıdır; görmezden gelinirse metal metale temas başlar ve disk çizilir. Disk çizildiğinde sadece balata değil, disk de değişir; maliyet ikiye katlanır.',
          'İkinci işaret, pedal hissidir. Balata inceldikçe pedal biraz daha aşağı iner; ancak bu değişim yavaş olduğu için sürücü fark etmeyebilir. Daha belirgin bir işaret, fren mesafesinin uzamasıdır. Aynı hızda aynı noktada durmak için daha erken frene basmanız gerekiyorsa, sistem kontrol edilmelidir.',
          'Üçüncü işaret, titreşimdir. Fren yaparken direksiyonda veya pedalda hissedilen titreme, genellikle diskin çarpıklaşmasını gösterir. Sıcak disk üzerine su temas etmesi, uzun ve sert frenlerden sonra ani soğuma veya aşırı ısınma bu çarpıklığa yol açabilir. Hafif çarpıklık torna ile giderilebilir; ancak disk kalınlığı sınıra yakınsa değişim gerekir.',
        ],
      },
      {
        type: 'table',
        title: 'Fren uyarı işaretleri',
        columns: ['İşaret', 'Olası neden', 'Acil mi'],
        rows: [
          ['İnce cızırtı', 'Balata aşınma göstergesi', 'Kısa sürede kontrol'],
          ['Metalik gıcırtı', 'Balata bitmiş, metal temas', 'Derhal servis'],
          ['Pedal yumuşak', 'Hava veya nemli hidrolik', 'Derhal servis'],
          ['Direksiyonda titreme', 'Disk çarpıklığı', 'Kısa sürede kontrol'],
          ['Fren lambası', 'Hidrolik seviyesi veya el freni', 'Derhal kontrol'],
        ],
      },
      {
        type: 'text',
        title: 'Hidrolik sıvısı: görünmez tehlike',
        body: [
          'Fren hidroliği, higroskopik bir sıvıdır; yani havadan nem çeker. Zamanla nem oranı artar ve sıvının kaynama noktası düşer. Normal sürüşte bu fark edilmez; ancak uzun bir yamaç inişinde veya acil bir frende sıvı kaynayabilir. Kaynayan sıvı, gaz hâline gelir ve sıkıştırılabilir; bu da pedalın boşalması demektir. Bu yüzden fren hidroliği, genellikle iki yılda bir değiştirilir.',
          'Hidrolik seviyesi düşüyorsa, iki olasılık vardır: balata aşınması veya kaçak. Balata inceldikçe kaliper pistonu ilerler ve seviye hafifçe düşer; bu normaldir. Ancak belirgin ve hızlı bir düşüş, kaçak işaretidir ve acil müdahale gerektirir. Bu yüzden seviye kontrolü, sadece bir bakım rutini değil, bir güvenlik kontrolüdür.',
          'Fren sıvısının rengi de bilgi verir. Yeni sıvı açık sarıdır; zamanla koyulaşır. Ancak renk tek başına yeterli gösterge değildir; nem ölçümü daha güvenilirdir. Servislerde yapılan nem testi, sıvının değişip değişmeyeceğini objektif olarak gösterir.',
        ],
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'Fren pedalı boşalırsa',
        body: 'Seyir hâlinde pedal boşalırsa panik yapmayın: vites küçültün, motor freninden yararlanın, el frenini kademeli çekin ve güvenli bir yere yönelin. Ani ve tam el freni çekişi aracı savurabilir.',
      },
      {
        type: 'text',
        title: 'Bakım takvimi ve sürüş alışkanlığı',
        body: [
          'Fren bakımı, sadece parça değişimi değildir. Kaliperlerin hareket serbestliği, balata kanallarının temizliği ve disk yüzeyinin durumu da kontrol edilmelidir. Sıkışmış bir kaliper, balatanın diske sürekli sürtünmesine yol açar; bu hem yakıt tüketimini artırır hem de diski aşırı ısıtır. Bu yüzden her balata değişiminde kaliper kontrolü yapılmalıdır.',
          'Sürüş alışkanlığı, fren ömrünü doğrudan belirler. Yüksek hızda sürekli sert fren yapmak, balatayı hızla tüketir. Buna karşılık, gaz pedalını erken bırakıp motor freninden yararlanmak, frenleri daha az yorar. Trafikte takip mesafesini korumak da ani fren ihtiyacını azaltır. Yani iyi sürüş, aynı zamanda iyi fren bakımıdır.',
          'Yeni balataların alışma süreci vardır. Değişimden sonra ilk birkaç yüz kilometrede tam performans beklenmemelidir; balata yüzeyi diske alışır. Bu dönemde sert ve uzun frenlerden kaçınmak, hem balatanın hem diskin ömrünü uzatır. Bu basit kural, çoğu sürücünün bilmediği bir detaydır.',
        ],
      },
      {
        type: 'faq',
        items: [
          {
            q: 'Balata değişiminde disk de değişmeli mi?',
            a: 'Zorunlu değildir; disk kalınlığı ve yüzey durumu belirleyicidir. Ancak disk çizilmiş, çarpıklaşmış veya minimum kalınlığa yaklaşmışsa değişmelidir.',
          },
          {
            q: 'El freni ayrı bir sistem mi?',
            a: 'Genellikle arka tekerleklere etki eden ayrı bir mekanik veya elektronik sistemdir. Elektronik el freni olan araçlarda bakım ve kullanım farklıdır.',
          },
        ],
      },
    ],
    takeaways: [
      'Fren, pedal-hidrolik-kaliper-balata-disk-lastik zincirinden oluşan bir sistemdir.',
      'İnce cızırtı balata uyarısıdır; metalik ses ise acil servis işaretidir.',
      'Fren hidroliği nem çeker ve iki yılda bir değişmelidir.',
      'Sıkışmış kaliper, hem yakıt tüketimini hem disk aşınmasını artırır.',
      'İyi takip mesafesi ve motor freni, fren ömrünü uzatan en ucuz yöntemdir.',
    ],
  },

  'aku-ve-mars': {
    slug: 'aku-ve-mars',
    title: 'Akü, Marş ve Yol Yardımı',
    eyebrow: 'Bakım · 04',
    intro:
      'Bir sabah aracın çalışmaması, çoğu zaman aküyle başlar. Bu modül, akünün nasıl çalıştığını, ömrünü etkileyen faktörleri ve takviye yaparken yapılan ölümcül hataları anlatır.',
    meta: {
      short: 'Akü ömrü, marş sorunları ve takviye',
      summary:
        'Akü neden biter, kaç yıl dayanır, takviye kablosu nasıl bağlanır? Yolda kalma riskini azaltan pratik bilgiler ve güvenlik kuralları.',
      category: 'Bakım',
      minutes: 10,
      level: 'Başlangıç',
      accent: '#22c55e',
      icon: 'BatteryWarning',
    },
    sections: [
      {
        type: 'text',
        title: 'Akünün iki görevi',
        body: [
          'Akü, aracın elektrik deposudur. İki temel görevi vardır: motoru çalıştırmak için marşa yüksek akım vermek ve motor çalışırken elektrik sistemini dengelemek. Marş anında akü, birkaç yüz amperlik bir akım çeker; bu, evdeki tüm cihazların toplamından fazladır. Motor çalıştıktan sonra alternatör devreye girer ve elektriği üretir; akü ise bir tampon gibi dalgalanmaları dengeler.',
          'Kurşun-asit aküler, yıllardır en yaygın tiptir. İçlerinde kurşun plakalar ve sülfürik asit elektrolit bulunur. Deşarj sırasında kimyasal bir tepkime olur; şarj sırasında bu tepkime tersine döner. Ancak bu döngü, her seferinde tam verimli değildir; zamanla plakalarda sülfatlaşma olur ve kapasite düşer. Bu yüzden akü ömrü, kullanım biçimine çok duyarlıdır.',
          'AGM ve EFB tipi aküler, start-stop sistemli araçlarda yaygındır. Bu aküler, daha hızlı şarj kabul eder ve daha fazla döngüye dayanır. Ancak normal kurşun-asit aküyle değiştirilmesi, start-stop sisteminin düzgün çalışmamasına yol açar. Bu yüzden akü değişiminde tip ve spesifikasyon, mutlaka kontrol edilmelidir. Yanlış tip, kısa vadede çalışır gibi görünse de uzun vadede sistemi zorlar.',
        ],
      },
      {
        type: 'text',
        title: 'Akü ömrünü kısaltan alışkanlıklar',
        body: [
          'Kısa mesafe kullanımı, akünün en büyük düşmanıdır. Motor çalıştırmak, aküden ciddi enerji çeker; alternatörün bunu geri doldurması için belirli bir süre gerekir. Sürekli beş dakikalık yolculuklar yapan bir araçta akü, hiç tam şarj olamaz. Zamanla deşarj derinleşir ve ömür kısalır. Bu yüzden şehir içi kısa yolculuk yapanlar, ayda bir uzun yol yapmayı alışkanlık hâline getirmelidir.',
          'Park hâlinde çalışan elektrikli cihazlar da aküyü tüketir. Kontağı kapattıktan sonra unutulan farlar, iç aydınlatma veya şarj cihazı, birkaç saat içinde aküyü zayıflatabilir. Modern araçlarda uyku modu olsa da, ek cihazlar bu dengeyi bozabilir. Bu yüzden park sonrası kontrol alışkanlığı, basit ama etkili bir önlemdir.',
          'Aşırı sıcak ve aşırı soğuk, akü kimyasını olumsuz etkiler. Sıcak, iç direnci artırır ve sıvı kaybını hızlandırır; soğuk ise kimyasal tepkimeyi yavaşlatır ve marş akımını düşürür. Bu yüzden yazın bitmiş gibi görünmeyen bir akü, kışın ilk soğukta aniden ölebilir. Akü testini sonbaharda yapmak, kış sürprizini önler.',
          'Ayrıca titreşim ve gevşek bağlantılar da ömrü kısaltır. Gevşek kutup başı, direnç yaratır ve şarj verimini düşürür. Bu yüzden kutup başlarının temiz ve sıkı olması, düzenli kontrol edilmesi gerekir. Oksitlenmiş bir bağlantı, akü sağlam olsa bile marş sorununa yol açabilir.',
        ],
      },
      {
        type: 'table',
        title: 'Akü arıza belirtileri',
        columns: ['Belirti', 'Anlamı', 'Yapılacak'],
        rows: [
          ['Yavaş marş', 'Akü zayıf veya bağlantı gevşek', 'Akü testi, kutup kontrolü'],
          ['Farların zayıflaması', 'Şarj veya akü sorunu', 'Alternatör testi'],
          ['Tık tık sesi', 'Yetersiz marş akımı', 'Akü ve kablo kontrolü'],
          ['Ani ölüm', 'Hücre arızası', 'Akü değişimi'],
          ['Uyarı lambası', 'Şarj sistemi arızası', 'Derhal servis'],
        ],
      },
      {
        type: 'text',
        title: 'Takviye: sıralama hayat kurtarır',
        body: [
          'Takviye yaparken bağlantı sırası kritiktir. Önce kırmızı kablo, aküden bitmiş olanın artı kutbuna, sonra diğer ucunu dolu akünün artı kutbuna bağlanır. Ardından siyah kablo, dolu akünün eksi kutbuna, son ucu ise bitmiş aracın motor bloğundaki topraklama noktasına bağlanır. Son bağlantıyı doğrudan eksi kutba değil, motor bloğuna yapmak, kıvılcım riskini azaltır. Çünkü akü gaz çıkarabilir ve kıvılcım patlamaya yol açabilir.',
          'Sıralamayı ters yapmak veya kabloları birbirine değdirmek, elektronik kontrol ünitelerine zarar verebilir. Modern araçlarda onlarca sensör ve modül vardır; yanlış bir bağlantı, binlerce liralık hasara yol açabilir. Bu yüzden emin değilseniz, takviye yerine profesyonel yardım çağırmak daha akıllıcadır.',
          'Takviye sonrası araç çalıştığında, hemen yola çıkmak yerine bir süre rölantide veya kısa bir yolculukla şarj etmek gerekir. Ancak bu, akünün tam şarj olduğu anlamına gelmez. Takviye, sadece bir geçici çözümdür; asıl sorun akü, alternatör veya kaçak akım olabilir. Bu yüzden takviye sonrası bir akü ve şarj testi yaptırmak, gelecekteki yolda kalmayı önler.',
        ],
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'Akü asidi ve gözler',
        body: 'Akü elektroliti sülfürik asittir. Kutup başlarını temizlerken eldiven ve gözlük kullanın; asit sıçrarsa bol suyla yıkayın. Aküyü ateşe veya kıvılcıma yaklaştırmayın; şarj sırasında hidrojen gazı açığa çıkar.',
      },
      {
        type: 'text',
        title: 'Akü ne zaman değişmeli?',
        body: [
          'Akü ömrü, tipik olarak üç ila beş yıl arasındadır. Ancak kullanım koşulları bu aralığı ciddi biçimde değiştirir. Kısa mesafe, sıcak iklim ve sık deşarj, ömrü kısaltır; düzenli uzun yol ve doğru şarj, ömrü uzatır. Bu yüzden kesin bir takvim yerine, test ve belirti takibi daha güvenilirdir.',
          'Akü testi, bir serviste birkaç dakikada yapılır ve akünün gerçek kapasitesini gösterir. Bu test, özellikle üç yaşını geçmiş akülerde ve kış öncesinde önerilir. Test sonucu, akünün ne kadar ömrü kaldığını ve değişim gerekip gerekmediğini gösterir. Erken değişim, yolda kalmaktan çok daha ucuzdur.',
          'Akü değişiminde kalite ve garanti önemlidir. Ucuz ve düşük kapasiteli bir akü, ilk yıl sorun çıkarmasa da ikinci kışta zayıflayabilir. Ayrıca değişim sonrası aracın bazı elektronik ayarları sıfırlanabilir; bu yüzden işlemi yapan servisin bu ayarları kontrol etmesi gerekir. Küçük bir detay gibi görünse de, konfor ve güvenlik açısından önemlidir.',
        ],
      },
      {
        type: 'faq',
        items: [
          {
            q: 'Takviye kablosu sürekli arabada olmalı mı?',
            a: 'Evet, kaliteli ve yeterli kesitte bir takım bulundurmak, özellikle uzun yolculuklarda ve soğuk bölgelerde işe yarar. Kullanım sırasını önceden öğrenin.',
          },
          {
            q: 'Aküyü kendim şarj edebilir miyim?',
            a: 'Uygun bir akü şarj cihazıyla mümkündür, ancak havalandırma ve kutup bağlantı sırasına dikkat edilmelidir. AGM aküler için uygun mod seçilmelidir.',
          },
        ],
      },
    ],
    takeaways: [
      'Akü hem marş akımı sağlar hem elektrik sistemini dengeler.',
      'Kısa mesafe kullanım aküyü hiç tam şarj etmez ve ömrü kısaltır.',
      'Takviyede son bağlantı eksi kutba değil, motor bloğuna yapılır.',
      'Yazın sağlam görünen akü kışın aniden ölebilir; sonbaharda test ettirin.',
      'Erken akü değişimi, yolda kalmaktan çok daha ucuzdur.',
    ],
  },

  'sogutma-sistemi': {
    slug: 'sogutma-sistemi',
    title: 'Soğutma Sistemi: Radyatör, Termostat ve Antifriz',
    eyebrow: 'Bakım · 05',
    intro:
      'Motor, ısıyı mekanik işe çeviren bir makinedir; ama ısının fazlası onu yok eder. Bu modül, soğutma sisteminin nasıl çalıştığını ve hararetin neden bu kadar tehlikeli olduğunu anlatır.',
    meta: {
      short: 'Radyatör, termostat ve hararet',
      summary:
        'Motor neden ısınır, antifriz ne işe yarar, hararet lambası yandığında ne yapmalı? Soğutma sisteminin bakımı ve acil durum davranışı.',
      category: 'Bakım',
      minutes: 11,
      level: 'Orta',
      accent: '#f97316',
      icon: 'Thermometer',
    },
    sections: [
      {
        type: 'text',
        title: 'Isı neden yönetilmeli?',
        body: [
          'Bir benzinli motor, yakıtın enerjisinin yaklaşık üçte birini mekanik işe çevirir; geri kalanı ısı olarak açığa çıkar. Bu ısı, sürekli uzaklaştırılmazsa metal parçalar genleşir, yağ filmi bozulur ve motor kısa sürede kalıcı hasar alır. Ancak ısı tamamen yok edilmemelidir; çünkü motor, belirli bir çalışma sıcaklığında en verimli hâlindedir. Soğutma sistemi, bu dengeyi kurar.',
          'Sistemin kalbi radyatördür. Motor içinde dolaşan sıvı, ısıyı emer ve radyatöre taşır. Radyatörde hava akışı, sıvıyı soğutur; sıvı tekrar motora döner. Bu döngü, su pompası tarafından sağlanır. Su pompası kayış veya elektrikle çalışır; arızalanırsa dolaşım durur ve hararet hızla yükselir.',
          'Termostat, bu döngüyü yöneten vanadır. Motor soğukken kapalı kalır ve sıvının radyatöre gitmesini engeller; böylece motor hızla çalışma sıcaklığına ulaşır. Sıcaklık belirli bir eşiği geçince açılır ve döngü başlar. Bu yüzden termostat arızası iki uçlu bir sorundur: takılı kalırsa motor aşırı ısınır, açık kalırsa motor hiç ısınamaz ve yakıt tüketimi artar.',
        ],
      },
      {
        type: 'text',
        title: 'Antifriz sadece donmayı mı önler?',
        body: [
          'Antifriz, yani soğutma sıvısı, sadece kışın donmayı önleyen bir katkı değildir. Suyun kaynama noktasını yükseltir, korozyonu önler, kireç oluşumunu azaltır ve pompa ile contaları korur. Bu yüzden antifriz, dört mevsim gereklidir. Sadece su kullanmak, kısa vadede çalışır gibi görünse de uzun vadede pas, tortu ve kaçak sorunlarına yol açar.',
          'Antifrizin karışım oranı önemlidir. Genellikle yüzde elli antifriz, yüzde elli su önerilir. Bu oran, hem donma hem kaynama koruması sağlar. Fazla antifriz, ısı transferini azaltabilir; fazla su ise korumayı düşürür. Bu yüzden oran, üreticinin önerisine göre ayarlanmalıdır.',
          'Antifriz renkleri, markalar arasında farklılık gösterir ve birbirine karıştırılmamalıdır. Farklı kimyasal yapıdaki sıvılar karıştığında tortu oluşabilir ve radyatör tıkanabilir. Bu yüzden seviye tamamlanırken aynı tip sıvı kullanılmalı; emin değilseniz, tamamlama yerine komple değişim yapılmalıdır. Bu basit kural, pahalı bir arızayı önler.',
          'Antifrizin ömrü de sınırsız değildir. Katkı maddeleri zamanla tükenir; bu yüzden genellikle birkaç yılda bir değişim önerilir. Renk değişimi, tortu veya seviye kaybı, değişim zamanının geldiğini gösterebilir. Ancak kesin karar için test veya üretici takvimi daha güvenilirdir.',
        ],
      },
      {
        type: 'table',
        title: 'Soğutma arızaları ve belirtileri',
        columns: ['Arıza', 'Belirti', 'Sonuç'],
        rows: [
          ['Su pompası', 'Ses, kaçak, hararet', 'Dolaşım durur'],
          ['Termostat kapalı', 'Hızlı ısınma, hararet', 'Motor hasarı'],
          ['Termostat açık', 'Isınmama, yüksek tüketim', 'Verim kaybı'],
          ['Radyatör tıkanıklığı', 'Yavaş soğuma', 'Aşırı ısınma'],
          ['Hortum kaçağı', 'Sıvı kaybı, ıslaklık', 'Hararet riski'],
        ],
      },
      {
        type: 'text',
        title: 'Hararet lambası yandığında',
        body: [
          'Hararet lambası yandığında ilk yapılması gereken, klimayı kapatmak ve mümkünse kaloriferi açmaktır. Kalorifer, motor ısısının bir kısmını kabine taşıyarak motoru bir miktar rahatlatır. Ardından güvenli bir yerde durup motoru kapatmak gerekir. Ancak sıcak motorun kapağını hemen açmak tehlikelidir; basınçlı sıcak sıvı fışkırabilir ve ciddi yanıklara yol açabilir.',
          'Motor soğuduktan sonra soğutma sıvısı seviyesi kontrol edilebilir. Seviye düşükse, tamamlama yapılabilir; ancak sıcak motora soğuk su eklemek, çatlamaya yol açabilir. Bu yüzden ekleme, motor soğukken ve kademeli yapılmalıdır. Ayrıca kaçak varsa, tamamlama geçici bir çözümdür; asıl sorun bulunmalıdır.',
          'Hararetin en tehlikeli sonucu, silindir kapağının çarpılmasıdır. Aşırı ısınan motor, kapak contasını yakabilir veya kapağı çarpıtabilir. Bu durumda onarım maliyeti, motorun büyük bir bölümünün sökülmesini gerektirir. Bu yüzden hararet lambasını görmezden gelmek, en pahalı hatalardan biridir. Birkaç dakikalık dikkat, binlerce liralık onarımı önleyebilir.',
        ],
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'Sıcak radyatör kapağı',
        body: 'Motor sıcakken radyatör kapağını asla açmayın. Sistem basınç altındadır ve kaynayan sıvı fışkırabilir. En az yarım saat bekleyin; gerekiyorsa üzerine bez koyarak yavaşça açın.',
      },
      {
        type: 'text',
        title: 'Bakım alışkanlıkları',
        body: [
          'Soğutma sistemi, düzenli kontrol edildiğinde uzun ömürlüdür. Haftada bir, motor soğukken genleşme deposundaki seviye kontrol edilmelidir. Seviye çizgileri arasında olmalıdır. Sürekli düşüş, bir kaçak işaretidir. Ve kaçak, erken fark edilirse küçük bir hortum değişimiyle çözülür.',
          'Hortumlar ve kelepçeler, zamanla sertleşir ve çatlar. Özellikle yüksek kilometreli araçlarda hortum kontrolü önemlidir. Küçük bir çatlak, seyir hâlinde büyüyerek ani sıvı kaybına yol açabilir. Bu yüzden periyodik bakımda hortumlar ve radyatör bağlantıları gözden geçirilmelidir.',
          'Radyatör peteklerinin temizliği de göz ardı edilmemelidir. Ön ızgaranın arkasında biriken toz, böcek ve yaprak, hava akışını azaltır. Bu, özellikle yaz aylarında ve tozlu yollarda hararet riskini artırır. Basınçlı suyla dikkatli bir temizlik, soğutma verimini belirgin biçimde iyileştirir. Ancak peteklere zarar vermemek için basınç düşük tutulmalıdır.',
        ],
      },
      {
        type: 'faq',
        items: [
          {
            q: 'Klima harareti etkiler mi?',
            a: 'Evet. Klima kompresörü motoru yükler ve kondenseri nedeniyle radyatöre giden hava akışını ısıtır. Hararet yükselirken klimayı kapatmak, motoru rahatlatır.',
          },
          {
            q: 'Su eklemek yeterli mi?',
            a: 'Acil durumda kısa süreliğine mümkündür, ancak kalıcı çözüm değildir. Korozyon ve kaynama koruması için doğru antifriz karışımı gerekir.',
          },
        ],
      },
    ],
    takeaways: [
      'Motor belirli bir sıcaklıkta verimlidir; soğutma sistemi bu dengeyi kurar.',
      'Termostat kapalı kalırsa hararet, açık kalırsa verim kaybı olur.',
      'Antifriz sadece donmayı değil, kaynamayı ve korozyonu da önler.',
      'Hararette klimayı kapatmak ve motoru güvenli yerde durdurmak gerekir.',
      'Sıcak radyatör kapağını açmak ciddi yanık riski taşır.',
    ],
  },

  'periyodik-bakim-takvimi': {
    slug: 'periyodik-bakim-takvimi',
    title: 'Periyodik Bakım Takvimi ve Gerçek Maliyet',
    eyebrow: 'Bakım · 06',
    intro:
      'Bakım, arıza çıkınca yapılan bir harcama değil, arızayı önleyen bir yatırımdır. Bu modül, bakım kalemlerini, aralıklarını ve toplam sahip olma maliyetini anlatır.',
    meta: {
      short: 'Bakım kalemleri, aralıklar ve maliyet',
      summary:
        'Hangi bakım ne zaman yapılmalı, yetkili servis mi özel servis mi, bakımı ertelemek neye mal olur? Araç sahipliğinin görünmez maliyeti.',
      category: 'Bakım',
      minutes: 12,
      level: 'Orta',
      accent: '#8b5cf6',
      icon: 'Clock',
    },
    sections: [
      {
        type: 'text',
        title: 'Bakım neden yatırımdır?',
        body: [
          'Bir araç, birbirine bağlı yüzlerce parçadan oluşur ve bu parçaların çoğu zamanla aşınır. Bakım, bu aşınmayı öngörülen sınırlar içinde tutar. Yağ, filtre, balata ve kayış gibi parçalar, belirli bir ömür için tasarlanır; zamanında değiştirilirse, diğer parçaları da korur. Geciktirilirse, küçük bir parçanın arızası büyük bir onarıma dönüşür.',
          'Bakımın ekonomik mantığı basittir: erken harcama, geç harcamadan küçüktür. Bir yağ değişimi, motor onarımının yanında çok küçük bir kalemdir. Bir fren balatası, disk ve kaliper onarımının yanında önemsizdir. Bu yüzden bakım, bir maliyet merkezi değil, bir risk yönetimidir.',
          'Bakım aynı zamanda ikinci el değerini korur. Düzenli bakımlı bir araç, servis kayıtlarıyla birlikte satıldığında daha yüksek fiyat bulur ve daha hızlı satılır. Alıcı, bakım geçmişini bir güven göstergesi olarak görür. Bu yüzden bakım faturalarını saklamak, satış anında somut bir kazanç sağlar.',
          'Ancak bakım, körü körüne her şeyi değiştirmek değildir. Gereksiz değişim de bir israftır. Doğru yaklaşım, üretici takvimini ve gerçek kullanım koşullarını birleştirmektir. Bu yüzden bakım, bir takvimden çok bir değerlendirmedir.',
        ],
      },
      {
        type: 'text',
        title: 'Temel bakım kalemleri',
        body: [
          'Motor yağı ve yağ filtresi, en temel bakım kalemidir. Genellikle 10.000-15.000 kilometrede veya yılda bir değişir; kısa mesafe kullanımda daha sık. Hava filtresi, motorun soluduğu havayı temizler ve genellikle 15.000-30.000 kilometrede değişir. Polen filtresi, kabin havasını temizler ve alerji, koku ve klima performansı için önemlidir.',
          'Yakıt filtresi, özellikle dizel araçlarda kritiktir. Kirli yakıt, enjektörlere zarar verebilir ve bu onarım çok pahalıdır. Buji, benzinli motorlarda ateşlemeyi sağlar; aşınmış buji, yakıt tüketimini artırır ve tekleme yaratır. Triger kayışı veya zinciri ise en kritik kalemlerden biridir; kopması, motorun ciddi hasar görmesine yol açabilir.',
          'Fren, süspansiyon, direksiyon ve soğutma sistemleri de düzenli kontrol edilmelidir. Bu sistemler, günlük kullanımda yavaş yavaş aşınır ve belirti verir. Ancak belirtiler her zaman net değildir; bu yüzden periyodik kontrol, sessiz aşınmayı yakalar. Ve sessiz aşınma, en tehlikeli olanıdır.',
        ],
      },
      {
        type: 'table',
        title: 'Yaklaşık bakım aralıkları',
        columns: ['Kalem', 'Aralık', 'Not'],
        rows: [
          ['Motor yağı', '10-15 bin km / 1 yıl', 'Kısa mesafede daha sık'],
          ['Hava filtresi', '15-30 bin km', 'Tozlu yolda daha sık'],
          ['Polen filtresi', '15-20 bin km', 'Alerji varsa daha sık'],
          ['Fren balatası', '30-50 bin km', 'Sürüşe göre değişir'],
          ['Triger seti', '60-120 bin km', 'Üretici takvimi esas'],
          ['Fren hidroliği', '2 yıl', 'Nem ölçümü ile'],
        ],
      },
      {
        type: 'text',
        title: 'Yetkili servis mi, özel servis mi?',
        body: [
          'Yetkili servis, marka eğitimi, orijinal parça ve garanti uyumu avantajı sunar. Ancak işçilik ve parça maliyeti genellikle daha yüksektir. Özel servis ise daha uygun fiyat ve esneklik sunabilir; ancak kalite, ustaya ve kullanılan parçaya göre değişir. Bu yüzden seçim, aracın yaşına ve garanti durumuna bağlıdır.',
          'Garanti süresi içindeki bir araçta, yetkili servis bakımı genellikle garantinin korunması için gereklidir. Garanti bittikten sonra, güvenilir bir özel servis, maliyeti ciddi biçimde düşürebilir. Ancak burada kritik nokta, parça kalitesidir. Ucuz ama düşük kaliteli parça, kısa vadede tasarruf gibi görünse de uzun vadede daha pahalıya gelebilir.',
          'Servis seçiminde referans ve şeffaflık önemlidir. Değiştirilen parçaların gösterilmesi, eski parçaların teslim edilmesi ve faturanın kalem kalem olması, güvenilir bir servisin işaretleridir. Ayrıca bakım öncesi fiyat teklifi almak, sürpriz maliyetleri önler. Bu basit alışkanlık, hem bütçeyi hem güveni korur.',
        ],
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'Bakım defteri tutun',
        body: 'Tarih, kilometre, yapılan işlem ve kullanılan parçayı not edin. Bu defter, bir sonraki bakımı planlamayı kolaylaştırır, satışta güven yaratır ve gereksiz tekrarı önler.',
      },
      {
        type: 'text',
        title: 'Toplam sahip olma maliyeti',
        body: [
          'Bir aracın gerçek maliyeti, satın alma fiyatıyla bitmez. Yakıt, sigorta, vergi, bakım, lastik ve değer kaybı, toplam sahip olma maliyetini oluşturur. Bu kalemler içinde bakım, genellikle en öngörülebilir olanıdır. Ancak ertelenen bakım, öngörülemez ve büyük bir maliyete dönüşebilir.',
          'Değer kaybı, çoğu zaman en büyük kalemdir ve göz ardı edilir. Yeni bir araç, ilk yıllarda hızlı değer kaybeder; bu kayıp, yakıt ve bakım masraflarından çok daha büyük olabilir. Bu yüzden araç seçiminde, sadece satın alma fiyatına değil, beklenen değer kaybına da bakmak gerekir. Ve bakımlı bir geçmiş, bu kaybı yavaşlatır.',
          'Lastik ve fren gibi sarf parçaları, sürüş tarzına göre büyük fark gösterir. Sakin ve öngörülü bir sürücü, aynı araçla daha uzun lastik ve balata ömrü elde eder. Bu yüzden sürüş alışkanlığı, hem güvenlik hem maliyet açısından en etkili değişkendir. Ve bu değişken, tamamen sürücünün kontrolündedir.',
        ],
      },
      {
        type: 'faq',
        items: [
          {
            q: 'Bakımı 2.000 km geciktirmek sorun olur mu?',
            a: 'Genellikle küçük bir gecikme büyük hasara yol açmaz, ancak tekrarlanan gecikmeler aşınmayı hızlandırır. Kritik kalemlerde (triger, fren, yağ) gecikme risklidir.',
          },
          {
            q: 'Her bakımda tüm filtreler değişmeli mi?',
            a: 'Hayır; her filtrenin kendi aralığı vardır. Gereksiz değişim israftır. Üretici takvimi ve kontrol sonucu belirleyici olmalıdır.',
          },
        ],
      },
    ],
    takeaways: [
      'Bakım bir maliyet değil, risk yönetimi ve yatırımdır.',
      'Kısa mesafe kullanım, takvimdeki aralıkları kısaltır.',
      'Triger ve fren gibi kritik kalemlerde gecikme pahalıdır.',
      'Servis seçiminde şeffaflık ve parça kalitesi fiyattan önemlidir.',
      'Sakin sürüş, sarf parça maliyetini doğrudan düşürür.',
    ],
  },
}
