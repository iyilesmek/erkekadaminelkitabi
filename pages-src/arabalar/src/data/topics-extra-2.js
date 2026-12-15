export const topicsExtra2 = {
  'yakit-ekonomisi': {
    slug: 'yakit-ekonomisi',
    title: 'Yakıt Ekonomisi: Aracı Değil Sürüşü Değiştir',
    eyebrow: 'Sürüş · 01',
    intro:
      'Yakıt tüketimi, motorun değil sürücünün imzasıdır. Aynı araçla iki sürücü arasında yüzde otuza varan fark oluşabilir. Bu modül, bu farkın nereden geldiğini ve nasıl kapatılacağını anlatır.',
    meta: {
      short: 'Tüketimi düşüren sürüş alışkanlıkları',
      summary:
        'Gaz pedalı, hız, lastik basıncı ve klima; yakıt tüketimini etkileyen gerçek değişkenler ve gereksiz tasarruf mitleri.',
      category: 'Sürüş',
      minutes: 11,
      level: 'Başlangıç',
      accent: '#10b981',
      icon: 'Fuel',
    },
    sections: [
      {
        type: 'text',
        title: 'Tüketim nerede oluşur?',
        body: [
          'Bir aracın yakıt tüketimi, üç temel direnci yenmek için harcanan enerjidir: yuvarlanma direnci, hava direnci ve atalet. Yuvarlanma direnci, lastiklerin yolla sürtünmesinden doğar ve hızla doğrusal artar. Hava direnci ise hızın karesiyle artar; yani hız iki katına çıktığında hava direnci dört katına çıkar. Atalet, aracı hızlandırmak için gereken enerjidir ve her frende bu enerji ısıya dönüşerek kaybolur.',
          'Bu üç direnç, sürüş tarzının neden bu kadar belirleyici olduğunu açıklar. Sürekli hızlanıp yavaşlamak, atalet direncini sürekli yeniden yenmek demektir; bu da yakıtın ısı olarak boşa gitmesi. Sabit hızda gitmek ise enerjiyi verimli kullanır. Bu yüzden en etkili tasarruf yöntemi, pahalı bir cihaz değil, akıcı bir sürüştür.',
          'Motorun verimlilik haritası da önemlidir. Her motorun belirli bir devir ve yük aralığında verimi en yüksektir. Bu aralığın altında çalışmak, yakıtı tam yakmamak demektir; üstünde çalışmak ise gereksiz sürtünme ve kayıp yaratır. Bu yüzden doğru viteste, doğru devirde gitmek, motorun tasarımını kullanmak demektir.',
        ],
      },
      {
        type: 'text',
        title: 'Gaz pedalı bir bilgi kanalıdır',
        body: [
          'Modern araçlarda gaz pedalı, mekanik bir tel değil, bir sensördür. Sürücünün niyetini motor kontrol ünitesine iletir ve bu ünite, yakıt püskürtmeyi ve vites değişimini buna göre ayarlar. Yani pedal, sadece bir güç aracı değil, bir iletişim aracıdır. Pedala nasıl davrandığınız, motorun size nasıl cevap vereceğini belirler.',
          'Ani ve derin gaz, motoru zengin karışıma geçirir; yani gereğinden fazla yakıt püskürtülür. Bu, hızlanma hissini artırır ama verimi düşürür. Kademeli ve yumuşak gaz ise motorun verimli bölgede kalmasını sağlar. Bu yüzden aynı hızlanma, iki farklı yakıt maliyetiyle mümkündür. Ve fark, günlük kullanımda birikir.',
          'Gaz bırakma da bir tekniktir. Yokuş aşağı veya kırmızı ışığa yaklaşırken gazı erken bırakmak, motor freninden yararlanmak ve aracın momentumunu kullanmak, yakıtı keser. Modern enjeksiyonlu motorlar, gaz bırakıldığında yakıt püskürtmeyi tamamen kesebilir. Bu yüzden erken gaz bırakma, sadece güvenlik değil, aynı zamanda tasarruf demektir.',
          'Sabit hız, en büyük kazançtır. Otoyolda hız sabitleyici kullanmak, küçük gaz dalgalanmalarını ortadan kaldırır ve tüketimi dengeler. Ancak hız sabitleyici, yokuşlu arazide her zaman ideal değildir; çünkü sabit hızı korumak için agresif gaz verebilir. Bu yüzden yokuşlarda manuel kontrol bazen daha verimlidir.',
        ],
      },
      {
        type: 'table',
        title: 'Tasarruf etkileri',
        columns: ['Etken', 'Yaklaşık etki', 'Not'],
        rows: [
          ['Agresif sürüş', 'Yüzde 20-30 artış', 'En büyük fark'],
          ['Düşük lastik basıncı', 'Yüzde 3-5 artış', 'Kolay düzeltilir'],
          ['Yüksek hız', 'Hızla artar', 'Hava direnci karesel'],
          ['Gereksiz yük', 'Yüzde 1-2 artış', 'Bagaj temizliği'],
          ['Klima', 'Yüzde 5-10 artış', 'Şehir içinde daha belirgin'],
        ],
      },
      {
        type: 'text',
        title: 'Mevsim ve kısa mesafe gerçeği',
        body: [
          'Kış aylarında tüketim belirgin biçimde artar. Bunun birkaç nedeni vardır: soğuk motor daha uzun süre zengin karışımla çalışır, yağ daha kalın olduğu için sürtünme artar, lastikler sertleşir ve ısıtıcı ile cam çözücüler ek yük getirir. Bu yüzden kışın yüzde on ila yirmi arası bir artış normaldir ve bir arıza işareti değildir.',
          'Kısa mesafe, tüketimin en gizli düşmanıdır. Motor, verimli sıcaklığına ulaşmadan durdurulursa, yakıtın büyük kısmı verimsiz yanar. Beş dakikalık yolculuklar, aynı mesafenin uzun bir yolculuktaki tüketiminden kat kat fazla yakıt harcayabilir. Bu yüzden şehir içi kısa yolculuklarda tüketim verileri her zaman yüksek görünür. Ve bu, motorun değil, kullanım biçiminin sonucudur.',
          'Rölantide bekleme, sıfır kilometre ama pozitif tüketim demektir. Uzun süreli beklemelerde motoru kapatmak, yakıt tasarrufu sağlar. Ancak çok kısa beklemelerde sürekli stop-start yapmak, marş ve akü üzerinde ek yük oluşturabilir. Bu yüzden modern start-stop sistemleri bu dengeyi otomatik yönetir; manuel uygulamada ise bekleme süresine göre karar vermek gerekir.',
        ],
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'En ucuz üç tasarruf',
        body: 'Doğru lastik basıncı, gereksiz yükü bagajdan çıkarmak ve agresif hızlanmalardan vazgeçmek. Bu üçü, hiçbir maliyet gerektirmeden tüketimi belirgin biçimde düşürür.',
      },
      {
        type: 'text',
        title: 'Tasarruf mitleri',
        body: [
          'Bazı yaygın inanışlar, tasarruf sağladığı sanılırken zarar verebilir. Örneğin boşta vitese alıp yokuş inmek, motor frenini devre dışı bırakır ve frenlere ek yük bindirir; ayrıca motorun yakıt kesme özelliğinden yararlanmayı engeller. Bu yüzden viteste inmek hem daha güvenli hem daha verimlidir.',
          'Hava filtresini sık sık değiştirmek de abartılı bir tasarruf değildir. Kirli filtre motoru zorlar, ancak gereğinden sık değişim sadece maliyet yaratır. Doğru aralık ve kontrol, en akıllı yaklaşımdır. Aynı şey yağ katkıları için de geçerlidir; kaliteli yağ zaten gerekli korumayı sağlar.',
          'Lastik basıncını aşırı yükseltmek de yanlış bir kısayoldur. Yüksek basınç yuvarlanma direncini bir miktar azaltabilir, ancak yol tutuşunu düşürür, orta bölge aşınmasını hızlandırır ve konforu bozar. Bu yüzden basınç, üretici değerinde tutulmalıdır. Tasarruf, güvenliğin önüne geçmemelidir.',
        ],
      },
      {
        type: 'faq',
        items: [
          {
            q: 'Dizel her zaman daha ekonomik mi?',
            a: 'Uzun yol ve yüksek kilometrede genellikle evet. Ancak kısa mesafe, şehir içi ve düşük kilometrede bakım maliyetleri bu avantajı götürebilir.',
          },
          {
            q: 'Yakıt katkısı işe yarar mı?',
            a: 'Bazı temizleyici katkılar enjektör ve valf temizliğine yardımcı olabilir, ancak mucize vaatler gerçekçi değildir. Düzenli bakım daha etkilidir.',
          },
        ],
      },
    ],
    takeaways: [
      'Hava direnci hızın karesiyle artar; yüksek hız tüketimi hızla büyütür.',
      'Agresif hızlanma ve fren, enerjiyi ısıya çevirerek boşa harcar.',
      'Kışın yüzde on ila yirmi artış normaldir.',
      'Kısa mesafe, motor ısınmadan durduğu için tüketimi katlar.',
      'Doğru basınç, gereksiz yük ve akıcı sürüş en ucuz tasarruftur.',
    ],
  },

  'guvenli-surus-teknikleri': {
    slug: 'guvenli-surus-teknikleri',
    title: 'Güvenli Sürüş Teknikleri: Bakış, Mesafe, Tahmin',
    eyebrow: 'Sürüş · 02',
    intro:
      'Güvenli sürüş, refleks değil öngörüdür. İyi sürücü, tehlikeyi doğmadan önce görür. Bu modül, bakış disiplinini, takip mesafesini ve tehlike tahminini anlatır.',
    meta: {
      short: 'Bakış, takip mesafesi ve öngörü',
      summary:
        'Nereye bakmalı, ne kadar mesafe bırakmalı, tehlikeyi nasıl önceden görmeli? Kaza riskini düşüren somut sürüş alışkanlıkları.',
      category: 'Sürüş',
      minutes: 12,
      level: 'Orta',
      accent: '#3b82f6',
      icon: 'ShieldCheck',
    },
    sections: [
      {
        type: 'text',
        title: 'Bakış, direksiyondan önce gelir',
        body: [
          'Araç, bakışın gittiği yere gider. Bu, sürüş eğitiminin en temel kuralıdır. Sürücü, önündeki iki metreye bakarsa, sadece iki metre ilerisini görür ve ani durumlara tepki veremez. Buna karşılık, ufka doğru bakan bir sürücü, yolun genel akışını görür ve direksiyonu daha akıcı yönetir. Bu yüzden bakış, bir teknik değil, bir alışkanlıktır.',
          'Şehir içinde bakış mesafesi kısalır, ama yine de öndeki aracın tamponundan çok daha ileriye bakmak gerekir. Kavşaklar, yaya geçitleri, park hâlindeki araçların arası ve yan yollar, sürekli taranmalıdır. Bu tarama, gözün sürekli hareket etmesi demektir; sabit bir noktaya kilitlenmek, çevresel farkındalığı azaltır.',
          'Ayna kullanımı, bakışın tamamlayıcısıdır. Aynalara bakmak, bir refleks değil, planlı bir kontrol olmalıdır. Özellikle şerit değiştirmeden önce ayna, sinyal ve kör nokta kontrolü bir sıra izlemelidir. Kör nokta, aynalarda görünmeyen alandır; bu yüzden başını çevirip kontrol etmek, bir lüks değil, bir zorunluluktur.',
          'Gece ve kötü havada bakış daha da kritikleşir. Farların aydınlattığı alan sınırlıdır; bu yüzden hız, görüş mesafesine göre ayarlanmalıdır. Aydınlattığınız mesafede durabilecek hızda gitmek, temel kuraldır. Bu, bir hız sınırı değil, bir görüş sınırıdır.',
        ],
      },
      {
        type: 'text',
        title: 'Takip mesafesi: iki saniye kuralı',
        body: [
          'Takip mesafesi, güvenli sürüşün en somut ölçüsüdür. Kural basittir: öndeki araç belirli bir noktayı geçtiğinde saymaya başlayın; siz aynı noktaya ulaştığınızda en az iki saniye geçmiş olmalıdır. Bu iki saniye, tepki süresi ile fren mesafesini kapsar. Kuru ve iyi koşullarda bu süre yeterlidir; ancak yağmur, kar veya gece bu süre ikiye katlanmalıdır.',
          'Takip mesafesini korumak, sadece güvenlik değil, aynı zamanda akıcılık demektir. Yakın takip, sürekli fren-gaz dalgalanması yaratır ve yakıt tüketimini artırır. Mesafe bırakan sürücü ise öndeki aracın hareketlerine daha yumuşak tepki verir. Bu yüzden mesafe, hem güvenliği hem konforu artırır.',
          'Arkadan gelen araç da hesaba katılmalıdır. Öndeki mesafe kadar, arkadaki araçla aradaki mesafe de önemlidir. Ani fren gerektiğinde arkadaki araç çok yakınsa çarpışma riski artar. Bu yüzden dikiz aynası, sadece şerit değişimi için değil, arka trafiği izlemek için de kullanılmalıdır.',
          'Kavşaklarda ve yaya geçitlerinde mesafe kavramı genişler. Yaya geçidine yaklaşırken hız düşürülmeli ve yaya olabilecek her nokta taranmalıdır. Park hâlindeki araçların arasından çıkabilecek bir yaya veya bisikletli, her zaman hesaba katılmalıdır. Bu tür sürprizler, ancak yavaşlayarak ve bakışı geniş tutarak yönetilebilir.',
        ],
      },
      {
        type: 'table',
        title: 'Koşullara göre takip mesafesi',
        columns: ['Koşul', 'Asgari süre', 'Neden'],
        rows: [
          ['Kuru yol, gündüz', '2 saniye', 'Standart tepki ve fren'],
          ['Yağmur', '3-4 saniye', 'Fren mesafesi uzar'],
          ['Kar / buz', '6+ saniye', 'Tutuş ciddi düşer'],
          ['Gece', '3-4 saniye', 'Görüş mesafesi azalır'],
          ['Ağır yük / römork', '4+ saniye', 'Durma mesafesi uzar'],
        ],
      },
      {
        type: 'text',
        title: 'Tehlike tahmini: görünmeyeni hesaplamak',
        body: [
          'İyi sürücü, sadece önündekini değil, olabilecekleri de görür. Bir park hâlindeki aracın kapısının açılabileceğini, bir topun yola yuvarlanabileceğini, bir aracın sinyal vermeden dönebileceğini hesaba katar. Bu, bir korku değil, bir hazırlıktır. Ve bu hazırlık, tepki süresini kazandırır.',
          'Kavşaklar, en riskli noktalardır. Yeşil ışıkta bile kavşağa girerken hız kesmek, yan yoldan gelen bir aracı veya yaya geçidini kontrol etmek gerekir. Çünkü kural, her zaman uygulanmaz. Ve güvenli sürüş, haklı olmaktan çok hayatta kalmayı hedefler.',
          'Şerit değiştirme, bir dizi kontrol gerektirir. Ayna, sinyal, kör nokta ve hız uyumu; hepsi bir sırayla yapılmalıdır. Ani şerit değiştirme, hem kendi hem çevredeki araçlar için risk yaratır. Bu yüzden şerit değişimi, bir karar değil, bir süreçtir.',
          'Yorgunluk, en sinsi tehlike kaynağıdır. Yorgun bir sürücü, bakışını kaybeder, tepki süresi uzar ve karar kalitesi düşer. Bu yüzden uzun yolculuklarda düzenli mola, bir öneri değil, bir zorunluluktur. Ve yorgunluk belirtileri ortaya çıktığında, kahve değil uyku gerekir; çünkü kahve, yorgunluğu gizler, ortadan kaldırmaz.',
        ],
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'Mikro uyku',
        body: 'Direksiyonda birkaç saniyelik dalma, yüzlerce metre kör sürüş demektir. Göz kapanması, sık esneme ve şerit tutamama, mola işaretidir. En yakın güvenli noktada durup kısa bir uyku, en etkili çözümdür.',
      },
      {
        type: 'text',
        title: 'Araç bakımı ve güvenlik',
        body: [
          'Güvenli sürüş, sadece sürücünün davranışına bağlı değildir. Lastik diş derinliği, fren durumu, süspansiyon ve aydınlatma, güvenliğin fiziksel temelidir. Aşınmış bir lastik, en dikkatli sürücüyü bile ıslak zeminde kaydırabilir. Bu yüzden güvenlik, sürüşten önce bakımla başlar.',
          'Görüş alanı da bir güvenlik bileşenidir. Kirli cam, yanlış ayarlanmış silecek ve eski farlar, görüşü azaltır. Bu yüzden cam suyu, silecek lastiği ve far ayarı, düzenli kontrol edilmelidir. Küçük detaylar, büyük fark yaratır.',
          'Acil durum ekipmanı da hazır olmalıdır. Reflektör, ilk yardım çantası, yangın söndürücü ve takviye kablosu, gerektiğinde hayat kurtarır. Ancak ekipmanın yeri ve kullanımı bilinmiyorsa, varlığı yeterli değildir. Bu yüzden ekipmanı tanımak, bir alışkanlık olmalıdır.',
        ],
      },
      {
        type: 'faq',
        items: [
          {
            q: 'Şerit takip sistemi güvenliği artırır mı?',
            a: 'Evet, ancak bir yardımcıdır. Sürücünün dikkatinin yerini tutmaz ve her koşulda güvenilir değildir.',
          },
          {
            q: 'Kışın hız sınırına uymak yeterli mi?',
            a: 'Hayır. Hız sınırı yasal bir üst sınırdır; koşullara göre daha düşük hız gerekebilir.',
          },
        ],
      },
    ],
    takeaways: [
      'Araç bakışın gittiği yere gider; ufka bakmak sürüşü akıcılaştırır.',
      'İki saniye kuralı, kuru havada asgari takip mesafesidir; kötü havada iki katına çıkar.',
      'Kör nokta kontrolü, şerit değişiminin vazgeçilmez adımıdır.',
      'Yeşil ışıkta bile kavşak kontrolü yapmak gerekir.',
      'Yorgunlukta çözüm kahve değil, uykudur.',
    ],
  },

  'kis-surusu': {
    slug: 'kis-surusu',
    title: 'Kış Sürüşü: Kar, Buz ve Soğuk',
    eyebrow: 'Sürüş · 03',
    intro:
      'Kış, sürüşün en zorlu sınavıdır; çünkü tutuş azalır, görüş düşer ve hata payı daralır. Bu modül, kışa hazırlığı ve buzda hayatta kalma tekniklerini anlatır.',
    meta: {
      short: 'Kar, buz ve soğuk hava hazırlığı',
      summary:
        'Kış lastiği, zincir, akü, antifriz ve buzda fren; kış koşullarında aracı ve sürüşü hazırlamanın somut adımları.',
      category: 'Sürüş',
      minutes: 11,
      level: 'Orta',
      accent: '#60a5fa',
      icon: 'Snowflake',
    },
    sections: [
      {
        type: 'text',
        title: 'Tutuş neden azalır?',
        body: [
          'Lastik ile yol arasındaki tutuş, sürtünme katsayısına bağlıdır. Kuru asfaltta bu katsayı yüksektir; ıslak yolda düşer; karda daha da düşer; buzda ise neredeyse sıfıra yaklaşır. Bu yüzden aynı hız, kuru yolda güvenliyken buzda kontrolsüz hâle gelir. Fren mesafesi, buzda on katına kadar çıkabilir.',
          'Soğuk, lastiğin kimyasını da etkiler. Yaz lastiğinin bileşimi düşük sıcaklıkta sertleşir ve yola yapışma yeteneği azalır. Bu yüzden kış lastiği, sadece kar için değil, soğuk asfalt için de gereklidir. Kış lastiğinin daha yumuşak bileşimi, düşük sıcaklıkta esnek kalır ve tutuşu korur.',
          'Buz, en tehlikeli zemindir. Görünmez buz, özellikle köprü üstlerinde, gölgede kalan yollarda ve sabah erken saatlerde oluşur. Bu noktalarda direksiyon ve fren tepkileri aniden değişir. Bu yüzden kış sürüşü, sadece teknik değil, aynı zamanda bir öngörü disiplinidir.',
        ],
      },
      {
        type: 'text',
        title: 'Araç hazırlığı: kış öncesi kontrol',
        body: [
          'Kışa girmeden önce yapılacak kontrol listesi kısadır ama kritiktir. Akü testi ilk sırada gelir; çünkü soğuk, zayıf aküyü anında ortaya çıkarır. Antifriz seviyesi ve karışım oranı kontrol edilmelidir; yetersiz koruma, motor bloğunun çatlamasına yol açabilir. Silecek lastikleri ve cam suyu da kışlık olmalıdır; yazlık cam suyu, soğukta donar ve görüşü kapatır.',
          'Lastikler, kış hazırlığının kalbidir. Kış lastiği takılmalı ve basıncı kontrol edilmelidir. Soğuk hava, lastik basıncını düşürür; bu yüzden kışın basınç daha sık kontrol edilmelidir. Diş derinliği de önemlidir; aşınmış kış lastiği, karda beklenen performansı vermez.',
          'Acil durum çantası, kışın daha da önemlidir. Buz kazıyıcı, küçük kürek, battaniye, el feneri, takviye kablosu ve yedek giysi; hepsi yolda kalma durumunda hayat kurtarır. Ayrıca telefon şarjı ve yakıt seviyesi de planlanmalıdır. Kışın yakıt deposunu yarıdan aşağıya düşürmemek, hem donmayı hem yolda kalmayı önler.',
        ],
      },
      {
        type: 'table',
        title: 'Kış hazırlık kontrolü',
        columns: ['Kalem', 'Kontrol', 'Sonuç'],
        rows: [
          ['Akü', 'Test, kutup temizliği', 'Marş güvencesi'],
          ['Antifriz', 'Seviye ve oran', 'Motor koruması'],
          ['Lastik', 'Kışlık, diş, basınç', 'Tutuş'],
          ['Silecek', 'Kışlık lastik, cam suyu', 'Görüş'],
          ['Acil çanta', 'Kürek, battaniye, kablo', 'Yolda kalma'],
        ],
      },
      {
        type: 'text',
        title: 'Buzda fren ve direksiyon',
        body: [
          'Buzda fren yaparken en büyük hata, pedalı sonuna kadar basmaktır. ABS devreye girse bile, buzda durma mesafesi çok uzundur. Doğru yaklaşım, freni kademeli ve yumuşak uygulamaktır. Ancak asıl çözüm, frene ihtiyaç duymayacak hızda gitmektir. Kış sürüşü, fren becerisinden çok hız disiplinidir.',
          'Direksiyon hareketleri de yumuşak olmalıdır. Ani direksiyon, aracın kaymasına yol açar. Kayma başladığında panik yapmak yerine direksiyonu kaymanın yönüne çevirmek, aracın yeniden tutuş kazanmasına yardımcı olabilir. Bu, bir refleks değil, bir tekniktir; ve kapalı alanda pratik gerektirir.',
          'Yokuş inişinde motor freni kritiktir. Düşük vites, aracın hızını motor direnciyle kontrol eder ve frenlere olan yükü azaltır. Ancak buzda motor freni de ani olmamalıdır; yumuşak bir vites küçültme gerekir. Aksi hâlde tahrik tekerlekleri kilitlenebilir.',
          'Kalkışta patinaj, kışın yaygın bir sorundur. Gazı yavaşça artırmak ve mümkünse ikinci viteste kalkmak, patinajı azaltır. Bazı araçlarda kar modu, gaz tepkisini yumuşatır. Ancak hiçbir elektronik yardımcı, yanlış lastik ve aşırı gazın yerini tutmaz.',
        ],
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'Buzda hız',
        body: 'Buzda hız sınırına uymak yetmez; görüş ve tutuş koşuluna göre çok daha düşük hızda gitmek gerekir. Kaymaya başladığınızda hızınız, kazanın şiddetini belirler.',
      },
      {
        type: 'text',
        title: 'Zincir ve alternatifler',
        body: [
          'Zincir, özellikle dik ve karlı yollarda ek tutuş sağlar. Ancak zincir, kuru asfaltta kullanılmaz; hem lastiğe hem yola zarar verir. Ayrıca hız sınırı düşüktür. Bu yüzden zincir, bir sürekli çözüm değil, bir acil durum aracıdır.',
          'Kar çorabı ve lastik kaplamaları gibi alternatifler, belirli koşullarda pratik olabilir. Ancak hiçbiri, gerçek kış lastiğinin yerini tam olarak tutmaz. Bu yüzden en güvenilir yatırım, doğru lastik ve doğru sürüştür.',
          'Kışın en önemli kural, yola çıkmamaktır. Zorunlu değilse, yoğun kar ve buz koşullarında yola çıkmamak, en akıllı karardır. Bu, bir korkaklık değil, bir öngörüdür. Ve bu öngörü, hem kendi hem başkalarının hayatını korur.',
        ],
      },
      {
        type: 'faq',
        items: [
          {
            q: 'Dört mevsim lastik kışın yeterli mi?',
            a: 'Ilıman ve az karlı bölgelerde çoğu zaman yeterli olabilir. Ancak yoğun kar ve buzda gerçek kış lastiği belirgin biçimde daha güvenlidir.',
          },
          {
            q: 'ABS buzda fren mesafesini kısaltır mı?',
            a: 'ABS, tekerlek kilitlenmesini önler ve direksiyon kontrolünü korur; ancak buzda fren mesafesini kısaltmaz, hatta bazen uzatabilir.',
          },
        ],
      },
    ],
    takeaways: [
      'Buzda fren mesafesi kuru yolun on katına çıkabilir.',
      'Kış lastiği sadece kar için değil, soğuk asfalt için de gereklidir.',
      'Kış öncesi akü, antifriz, lastik ve silecek kontrolü yapılmalıdır.',
      'Buzda asıl çözüm fren değil, düşük hızdır.',
      'Zorunlu değilse yoğun karda yola çıkmamak en akıllı karardır.',
    ],
  },

  'gece-surusu': {
    slug: 'gece-surusu',
    title: 'Gece Sürüşü: Görüş, Kamaşma ve Yorgunluk',
    eyebrow: 'Sürüş · 04',
    intro:
      'Gece, yolun görünmez yüzünü gösterir; mesafeler yanıltır, renkler kaybolur ve yorgunluk artar. Bu modül, gece sürüşünün kurallarını anlatır.',
    meta: {
      short: 'Görüş, far kullanımı ve gece yorgunluğu',
      summary:
        'Far ayarı, uzun-kısa far kullanımı, kamaşma yönetimi ve gece yorgunluğu; karanlıkta güvenli sürüşün somut kuralları.',
      category: 'Sürüş',
      minutes: 10,
      level: 'Orta',
      accent: '#6366f1',
      icon: 'Sun',
    },
    sections: [
      {
        type: 'text',
        title: 'Gece gözün gerçeği',
        body: [
          'İnsan gözü, karanlığa sınırlı biçimde uyum sağlar. Gece görüşü, çubuk hücreleriyle çalışır; bu hücreler hareketi ve şekli algılar ama renk ve detay konusunda zayıftır. Bu yüzden gece, mesafe ve hız tahmini yanıltıcı olur. Tek farı yanan bir araç, uzakta mı yoksa bir motorsiklet mi, kolayca karıştırılabilir.',
          'Kamaşma, gece sürüşünün en büyük düşmanıdır. Karşıdan gelen yüksek far, gözün karanlığa uyumunu bozar ve birkaç saniyelik geçici körlük yaratır. Bu süre, yüksek hızda onlarca metre demektir. Bu yüzden kamaşma anında bakışı yolun sağ kenarına kaydırmak, gözün toparlanmasını hızlandırır.',
          'Gece görüş mesafesi, hızın belirleyicisi olmalıdır. Farların aydınlattığı alan, durabileceğiniz mesafeden kısa olmamalıdır. Bu yüzden gece hızı, gündüz hızından daha düşük olmalıdır. Yasal hız sınırı, gece koşullarında bir hedef değil, bir üst sınırdır.',
        ],
      },
      {
        type: 'text',
        title: 'Far kullanımı bir dildir',
        body: [
          'Farlar, diğer sürücülerle konuşmanın bir yoludur. Kısa far, normal seyir içindir; uzun far, boş ve karanlık yolda görüşü artırır. Ancak karşıdan araç geldiğinde veya önde takip mesafesi yakınken uzun far kullanmak, karşı tarafı kör eder. Bu yüzden uzun far, bir hak değil, bir sorumluluktur.',
          'Sis farı, sis ve yoğun yağışta kullanılır; ancak normal havada kullanmak, karşı tarafı rahatsız eder. Arka sis farı ise sadece yoğun sis ve yağışta açılmalıdır; aksi hâlde arkadaki sürücünün gözünü alır. Bu yüzden sis farı, bir moda değil, bir ihtiyaçtır.',
          'Gündüz farları ve otomatik far sistemleri, sürücüyü rahatlatır ama sorumluluğu ortadan kaldırmaz. Tünel girişinde, yağmurda ve alacakaranlıkta farların yandığından emin olmak gerekir. Bazı araçlarda gösterge paneli aydınlatması, farların yanıp yanmadığını gizleyebilir. Bu yüzden göstergeye değil, yola ve far göstergesine bakmak gerekir.',
        ],
      },
      {
        type: 'table',
        title: 'Gece far durumları',
        columns: ['Durum', 'Far', 'Not'],
        rows: [
          ['Boş karanlık yol', 'Uzun far', 'Karşı araç yoksa'],
          ['Karşıdan araç', 'Kısa far', 'Kamaşmayı önle'],
          ['Önde araç takibi', 'Kısa far', 'Aynadan rahatsız etme'],
          ['Sis / yoğun yağış', 'Sis farı', 'Gerekirse arka sis'],
          ['Tünel', 'Kısa far', 'Otomatik olsa da kontrol'],
        ],
      },
      {
        type: 'text',
        title: 'Yorgunluk ve gece',
        body: [
          'Gece sürüşü, biyolojik saatle çatışır. İnsan bedeni, karanlıkta uykuya eğilimlidir; bu yüzden gece 02.00 ile 05.00 arası en riskli saatlerdir. Bu saatlerde dikkat düşer, tepki süresi uzar ve mikro uyku riski artar. Bu yüzden uzun gece yolculukları, mümkünse bu saatlere denk getirilmemelidir.',
          'Yorgunluk belirtileri nettir: sık esneme, gözlerde ağırlık, şerit tutamama, tabelaları geç fark etme ve birkaç saniyelik dalmalar. Bu belirtiler ortaya çıktığında yapılacak en etkili şey, güvenli bir yerde durup kısa bir uykudur. Müzik açmak, cam açmak veya kahve içmek, geçici çözümlerdir; yorgunluğu ortadan kaldırmaz.',
          'Gece yolculuğunda mola planı yapmak, bir lüks değil, bir zorunluluktur. Her iki saatte bir kısa mola, dikkat tazelemesi sağlar. Mola sırasında hafif hareket ve su, kan dolaşımını destekler. Ağır yemek ise uykuyu teşvik eder; bu yüzden gece yolculuğunda hafif beslenmek daha doğrudur.',
        ],
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'Kamaşmada bakış',
        body: 'Karşıdan gelen yüksek farda bakışınızı yolun sağ kenarındaki çizgiye kaydırın. Böylece hem yönünüzü korur hem gözünüzün toparlanmasını hızlandırırsınız.',
      },
      {
        type: 'text',
        title: 'Gece ve alkol / ilaç',
        body: [
          'Gece, alkol ve ilaç etkisinin en tehlikeli olduğu zamandır. Alkol, gece görüşünü ve tepki süresini daha da bozar; ayrıca kişinin kendi durumunu yanlış değerlendirmesine yol açar. Bu yüzden gece yolculuğu öncesi alkol, kesinlikle bir seçenek değildir.',
          'Bazı ilaçlar, uyku hâli yaratır ve gece sürüşünü riskli hâle getirir. Bu yüzden ilaç kullanıyorsanız, prospektüsü okumak ve gerekirse hekime danışmak gerekir. Bu, bir formalite değil, bir güvenlik önlemidir.',
          'Gece sürüşünün bir de psikolojik tarafı vardır. Karanlık, belirsizlik hissini artırır ve kaygıyı yükseltebilir. Bu yüzden tanıdık olmayan yollarda gece sürüşü yaparken, hızı düşürmek ve navigasyonu önceden ayarlamak gerekir. Belirsizliği azaltmak, kaygıyı da azaltır.',
        ],
      },
      {
        type: 'faq',
        items: [
          {
            q: 'Gece hız sınırında gitmek güvenli mi?',
            a: 'Hayır. Görüş mesafesi hızı belirlemelidir; gece genellikle daha düşük hız gerekir.',
          },
          {
            q: 'Uzun farla gitmek her zaman daha güvenli mi?',
            a: 'Boş yolda evet, ancak karşıdan araç veya önde araç varsa kısa fara geçmek zorunludur.',
          },
        ],
      },
    ],
    takeaways: [
      'Gece görüşü renk ve detayda zayıftır; mesafe tahmini yanıltır.',
      'Kamaşmada bakışı yolun sağ kenarına kaydırmak toparlanmayı hızlandırır.',
      'Uzun far, karşı araç varken kullanılmaz.',
      'Gece 02.00-05.00 arası en riskli saatlerdir.',
      'Yorgunlukta çözüm mola ve kısa uykudur, kahve değil.',
    ],
  },

  'otoyol-surusu': {
    slug: 'otoyol-surusu',
    title: 'Otoyol Sürüşü: Hız, Şerit ve Mesafe',
    eyebrow: 'Sürüş · 05',
    intro:
      'Otoyol, sakin görünen ama en yüksek hızda en küçük hatanın büyük sonuç doğurduğu yoldur. Bu modül, otoyol disiplinini anlatır.',
    meta: {
      short: 'Şerit disiplini, hız ve güvenli mesafe',
      summary:
        'Hangi şeritte gitmeli, hız farkı nasıl yönetilmeli, mola ne zaman verilmeli? Otoyolda güvenli ve verimli sürüşün kuralları.',
      category: 'Sürüş',
      minutes: 10,
      level: 'Orta',
      accent: '#f59e0b',
      icon: 'Route',
    },
    sections: [
      {
        type: 'text',
        title: 'Şerit disiplini',
        body: [
          'Otoyolda şeritler, hız ve amaç için ayrılmıştır. Genel kural, normal seyrin sağ şeritte yapılması ve sol şeridin sollama için kullanılmasıdır. Ancak pratikte sol şerit, sürekli seyir şeridi gibi kullanılır ve bu, trafik akışını bozar. Sol şeritte yavaş gitmek, arkadan gelen hızlı araçları ani şerit değişimine zorlar.',
          'Sollama, bir süreçtir. Önce ayna ve kör nokta kontrol edilir, sinyal verilir, hız uyumu sağlanır ve şerit değiştirilir. Sollama tamamlandığında, sağ şerit yeterince boşsa geri dönülür. Sol şeritte uzun süre kalmak, hem kural ihlali hem güvenlik riskidir.',
          'Şerit değiştirirken hız farkı kritiktir. Çok yavaş bir aracın önüne çıkmak, arkadaki aracın fren yapmasına yol açar. Bu yüzden şerit değişimi, hedef şeritteki trafiğin hızına uyum sağlamayı gerektirir. Bu, bir nezaket değil, bir güvenlik kuralıdır.',
        ],
      },
      {
        type: 'text',
        title: 'Hız ve yakıt dengesi',
        body: [
          'Otoyolda hız arttıkça yakıt tüketimi de artar; çünkü hava direnci hızın karesiyle büyür. Yüz yirmi km/s ile yüz km/s arasındaki fark, tüketimde belirgin bir artış demektir. Bu yüzden uzun yolculuklarda, varış süresindeki küçük kazanç ile yakıt maliyeti arasında bir denge kurmak gerekir.',
          'Hız sabitleyici, düz ve akıcı yollarda hem konfor hem verimlilik sağlar. Ancak yokuşlu arazide, sabit hızı korumak için agresif gaz verebilir. Bu yüzden hız sabitleyici, koşula göre kullanılmalıdır. Adaptif hız sabitleyici ise öndeki araçla mesafeyi korur ve bu dengeyi daha iyi yönetir.',
          'Aşırı hız, sadece yakıt değil, güvenlik maliyeti de yaratır. Fren mesafesi hızla artar, tepki süresi aynı kalır ve kaza şiddeti katlanır. Bu yüzden hız, bir tercih değil, bir sorumluluktur. Ve bu sorumluluk, hem kendini hem çevreyi kapsar.',
        ],
      },
      {
        type: 'table',
        title: 'Otoyol riskleri',
        columns: ['Risk', 'Neden', 'Önlem'],
        rows: [
          ['Sol şeritte yavaş seyir', 'Akışı bozar', 'Sağ şeride dön'],
          ['Yakın takip', 'Fren mesafesi yok', '2 saniye kuralı'],
          ['Ani şerit değişimi', 'Kör nokta', 'Ayna + sinyal'],
          ['Yorgunluk', 'Mikro uyku', 'Düzenli mola'],
          ['Lastik patlaması', 'Aşınma, basınç', 'Kontrol ve doğru basınç'],
        ],
      },
      {
        type: 'text',
        title: 'Mola ve kondisyon',
        body: [
          'Otoyol sürüşü, monotonluğu nedeniyle yorgunluğu hızlandırır. Uzun düz yollar, dikkat düşürür ve uyku eğilimini artırır. Bu yüzden her iki saatte bir mola vermek, dikkat tazelemesi için kritiktir. Mola, sadece yakıt almak değil, hareket etmek ve gözleri dinlendirmek demektir.',
          'Araç içi konfor da yorgunluğu etkiler. Doğru oturma pozisyonu, direksiyon mesafesi ve bel desteği, uzun yolculukta bel ve omuz ağrısını azaltır. Klima sıcaklığı çok yüksek olursa uyku eğilimi artar; çok düşük olursa kaslar gerilir. Ilıman bir ayar, en dengelisidir.',
          'Yolculuk öncesi plan, otoyol sürüşünün temelidir. Güzergâh, mola noktaları, yakıt durumu ve hava koşulları önceden bilinmelidir. Belirsizlik, hem stres hem risk yaratır. Bu yüzden plan, bir kısıt değil, bir rahatlıktır.',
        ],
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'Lastik patlaması',
        body: 'Yüksek hızda lastik patlarsa direksiyonu sıkı tutun, gazı yavaşça bırakın ve aracı düz tutarak yavaşlayın. Ani fren ve ani direksiyon, aracın savrulmasına yol açar.',
      },
      {
        type: 'text',
        title: 'Gişe, tünel ve köprü',
        body: [
          'Gişelerde hız düşürmek ve şerit seçimini önceden yapmak, ani fren ve şerit değişimini önler. Elektronik geçiş sistemleri, bu akışı hızlandırsa da dikkat gerektirir. Gişe öncesi tabelalar, doğru şeridi seçmek için kullanılmalıdır.',
          'Tüneller, otoyolun özel bir alt alanıdır. Tünele girmeden önce farlar açılmalı, hız düşürülmeli ve mesafe artırılmalıdır. Tünel içinde şerit değiştirmek genellikle yasaktır ve tehlikelidir. Ayrıca tünel çıkışında ani ışık değişimi, gözün uyumunu bozar; bu yüzden çıkışta da dikkatli olmak gerekir.',
          'Köprüler, özellikle kışın buzlanmaya açıktır. Köprü üstleri, altından hava geçtiği için daha hızlı soğur ve buzlanır. Bu yüzden köprüye yaklaşırken hız düşürülmeli ve direksiyon hareketleri yumuşatılmalıdır. Bu, küçük bir detay gibi görünse de kışın hayat kurtarır.',
        ],
      },
      {
        type: 'faq',
        items: [
          {
            q: 'Otoyolda en güvenli şerit hangisi?',
            a: 'Genellikle sağ şerit, çünkü acil durumlarda kaçış alanı daha fazladır. Ancak doğru cevap, trafik akışına ve koşullara göre değişir.',
          },
          {
            q: 'Adaptif hız sabitleyici güvenilir mi?',
            a: 'Yardımcı bir sistemdir ve mesafeyi korumaya yardım eder; ancak sürücünün dikkatinin yerini tutmaz.',
          },
        ],
      },
    ],
    takeaways: [
      'Normal seyir sağ şeritte, sollama sol şeritte yapılır.',
      'Hava direnci nedeniyle yüksek hız yakıt tüketimini hızla artırır.',
      'Her iki saatte bir mola, otoyolda dikkat tazelemesi sağlar.',
      'Tünel ve gişelerde hız ve şerit önceden planlanmalıdır.',
      'Köprüler kışın buzlanmaya en açık noktalardır.',
    ],
  },

  'sehir-ici-surus': {
    slug: 'sehir-ici-surus',
    title: 'Şehir İçi Sürüş: Kavşak, Yaya ve Park',
    eyebrow: 'Sürüş · 06',
    intro:
      'Şehir içi, en çok değişkenin olduğu yoldur: yayalar, bisikletliler, park eden araçlar ve belirsiz kavşaklar. Bu modül, şehir içi dikkat disiplinini anlatır.',
    meta: {
      short: 'Kavşak, yaya ve park disiplini',
      summary:
        'Kavşaklarda kim geçer, yaya geçidinde nasıl davranmalı, park ederken nelere dikkat etmeli? Şehir içi sürüşün görünmez kuralları.',
      category: 'Sürüş',
      minutes: 10,
      level: 'Başlangıç',
      accent: '#ec4899',
      icon: 'MapPin',
    },
    sections: [
      {
        type: 'text',
        title: 'Şehir içi neden zor?',
        body: [
          'Şehir içi sürüş, otoyolun tersine, sürekli değişen bir ortamdır. Aynı anda yayalar, bisikletliler, motosikletler, park eden araçlar ve tabelalar vardır. Bu çoklu değişken, dikkatin sürekli dağılmasına yol açar. Bu yüzden şehir içi sürüş, hız değil dikkat yönetimidir.',
          'Hız, şehir içinde en kritik değişkendir. Otuz km/s ile elli km/s arasındaki fark, bir yayaya çarpma durumunda hayatta kalma olasılığını dramatik biçimde değiştirir. Bu yüzden şehir içi hız sınırları, bir formalite değil, bir güvenlik eşiğidir. Ve bu eşiğin altında kalmak, en etkili korumadır.',
          'Şehir içi sürüşte en büyük risk, öngörülemeyen davranıştır. Bir yaya, aniden yola çıkabilir; bir araç, sinyal vermeden dönebilir; bir kapı, açılabilir. Bu yüzden sürücü, her zaman bir plan B ile hareket etmelidir. Plan B, fren mesafesi ve kaçış alanı demektir.',
        ],
      },
      {
        type: 'text',
        title: 'Kavşaklar: kim geçer?',
        body: [
          'Kavşaklarda öncelik kuralları vardır, ancak güvenlik her zaman kuraldan önce gelir. Işıklı kavşakta yeşil yansa bile, kavşağı kontrol etmek gerekir. Çünkü başka bir sürücü kırmızıda geçebilir veya yayalar geç kalmış olabilir. Bu yüzden yeşil ışık, bir garanti değil, bir izindir.',
          'Döner kavşaklarda giriş yapan araç, kavşak içindeki araçlara yol verir. Ancak pratikte bu kural sık ihlal edilir. Bu yüzden döner kavşağa yaklaşırken hız düşürülmeli ve kavşak içi taranmalıdır. Ayrıca döner kavşakta şerit seçimi, çıkışı kolaylaştırır.',
          'Kontrolsüz kavşaklarda sağdan gelen araç önceliklidir. Bu kural, birçok sürücü tarafından bilinmez veya göz ardı edilir. Bu yüzden kontrolsüz kavşaklarda yavaşlamak ve göz teması kurmak, belirsizliği azaltır. Göz teması, bir tür sözsüz anlaşmadır.',
        ],
      },
      {
        type: 'table',
        title: 'Şehir içi risk noktaları',
        columns: ['Nokta', 'Risk', 'Davranış'],
        rows: [
          ['Yaya geçidi', 'Ani çıkış', 'Hız düşür, tara'],
          ['Park hâlinde araç', 'Kapı açılması', 'Mesafe bırak'],
          ['Kavşak', 'Kural ihlali', 'Kontrol et'],
          ['Durak', 'Otobüs çevresi', 'Yavaşla'],
          ['Okul çevresi', 'Çocuk', 'Ekstra dikkat'],
        ],
      },
      {
        type: 'text',
        title: 'Yaya önceliği',
        body: [
          'Yaya geçitlerinde yayaya yol vermek, hem yasal hem ahlaki bir zorunluluktur. Ancak bu, sadece bir kural değil, bir güvenlik stratejisidir. Yaya geçidine yaklaşırken hız düşürmek, hem yayayı hem kendinizi korur. Ayrıca yaya ile göz teması kurmak, niyetini anlamayı kolaylaştırır.',
          'Yaya geçidi olmayan yerlerde de yaya çıkabilir. Özellikle park hâlindeki araçların arasından, durak çevresinden veya okul önünden yaya çıkma olasılığı yüksektir. Bu yüzden şehir içi sürüşte bakış, sadece yola değil, yol kenarına da yönelmelidir.',
          'Bisikletliler ve motosikletliler, şehir içinde en kırılgan gruplardır. Onlarla mesafe korumak ve ani manevralardan kaçınmak gerekir. Özellikle sağa dönerken bisiklet yolunu kontrol etmek, birçok kazayı önler. Bu kontrol, bir alışkanlık hâline gelmelidir.',
        ],
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'Kapı mesafesi',
        body: 'Park hâlindeki araçların yanından geçerken en az bir kapı genişliği mesafe bırakın. Açılan bir kapı, ani fren veya manevra gerektirir; mesafe bu riski azaltır.',
      },
      {
        type: 'text',
        title: 'Park etme disiplini',
        body: [
          'Park etmek, sürüşün en çok ihmal edilen becerisidir. Paralel park, dik park ve açılı park; her birinin kendi tekniği vardır. Ancak temel kural aynıdır: yavaş git, aynaları kullan ve gerekirse inip kontrol et. Park ederken acele etmek, küçük hasarların en yaygın nedenidir.',
          'Park yerini seçerken, çıkış kolaylığı da düşünülmelidir. Dar bir yere park etmek, sonra çıkmayı zorlaştırır. Ayrıca başka araçların kapı açma mesafesini hesaba katmak, hasar riskini azaltır. Bu, bir nezaket değil, bir öngörüdür.',
          'Park sonrası kontrol, unutulmaması gereken bir adımdır. Farlar, el freni, camlar ve değerli eşyalar kontrol edilmelidir. Yanlış viteste bırakılan bir araç, eğimli yolda kayabilir. Bu yüzden park, bir bitiş değil, bir tamamlama sürecidir.',
        ],
      },
      {
        type: 'faq',
        items: [
          {
            q: 'Yeşil ışıkta geçmek her zaman güvenli mi?',
            a: 'Hayır. Kavşağı kontrol etmek, kırmızıda geçen veya yavaş kalan araçlara karşı koruma sağlar.',
          },
          {
            q: 'Park ederken sensör yeterli mi?',
            a: 'Sensörler yardımcıdır ama kör noktaları vardır. Ayna ve gerektiğinde inip kontrol etmek daha güvenlidir.',
          },
        ],
      },
    ],
    takeaways: [
      'Şehir içi sürüş hız değil dikkat yönetimidir.',
      'Yeşil ışık izindir, garanti değildir; kavşak yine kontrol edilmelidir.',
      'Yaya geçidinde hız düşürmek hem yasal hem stratejik zorunluluktur.',
      'Park hâlindeki araçlara kapı mesafesi bırakmak riski azaltır.',
      'Park, acele değil öngörü işidir.',
    ],
  },

  'ikinci-el-arac-alimi': {
    slug: 'ikinci-el-arac-alimi',
    title: 'İkinci El Araç Alımı: Kontrol Listesi',
    eyebrow: 'Satın Alma · 01',
    intro:
      'İkinci el araç, iyi bir araştırmayla büyük bir tasarruf; acele bir kararla büyük bir yüktür. Bu modül, satın alma öncesi kontrol disiplinini anlatır.',
    meta: {
      short: 'Ekspertiz, geçmiş ve pazarlık',
      summary:
        'Araç geçmişi nasıl sorgulanır, ekspertizde neye bakılır, pazarlık nasıl yapılır? İkinci el alımında riskleri azaltan adım adım rehber.',
      category: 'Satın Alma',
      minutes: 12,
      level: 'Orta',
      accent: '#14b8a6',
      icon: 'Award',
    },
    sections: [
      {
        type: 'text',
        title: 'Önce ihtiyaç, sonra araç',
        body: [
          'İkinci el araç alımında en yaygın hata, ihtiyaçtan önce araç seçmektir. Oysa doğru sıra, ihtiyacı tanımlamaktır: günlük kaç kilometre, kaç kişi taşınacak, şehir içi mi otoyol mu, park sorunu var mı, bütçe ne kadar? Bu sorular, araç segmentini ve motor tipini belirler. Ve bu belirleme, sonraki tüm kararları etkiler.',
          'Bütçe, sadece satın alma fiyatı değildir. Sigorta, vergi, yakıt, bakım ve lastik gibi işletme maliyetleri de hesaba katılmalıdır. Aynı bütçeyle alınan iki araç, işletme maliyeti açısından çok farklı olabilir. Bu yüzden toplam sahip olma maliyeti, kararın merkezinde olmalıdır.',
          'Araç tipi kadar, motor ve şanzıman seçimi de önemlidir. Küçük turbo benzinli motorlar, şehir içinde ekonomik ve canlı olabilir; dizel motorlar uzun yolda avantajlıdır; hibrit ve elektrikli araçlar ise kullanım profiline göre büyük fark yaratır. Bu yüzden motor seçimi, sürüş profiline göre yapılmalıdır.',
        ],
      },
      {
        type: 'text',
        title: 'Geçmiş sorgulama',
        body: [
          'Bir aracın geçmişi, görünüşünden daha önemlidir. Hasar kaydı, kilometre tutarlılığı, bakım geçmişi ve sahiplik sayısı, aracın gerçek durumunu gösterir. Bu bilgiler, resmi sorgulama sistemleri ve servis kayıtlarıyla doğrulanabilir. Ancak sorgulama, tek başına yeterli değildir; fiziksel kontrolle desteklenmelidir.',
          'Kilometre tutarlılığı, kritik bir göstergedir. Direksiyon, pedal ve vites topuzu aşınması, koltuk yıpranması ve servis kayıtları birlikte değerlendirilmelidir. Düşük kilometreli görünen ama iç aşınması yüksek bir araç, şüphe uyandırmalıdır. Bu tür tutarsızlıklar, gizlenmiş bir geçmişin işareti olabilir.',
          'Hasar kaydı, tek başına kötü değildir. Küçük bir tampon onarımı, aracı kötü yapmaz. Ancak şasi, taşıyıcı ve hava yastığı gibi kritik bölgelerde hasar varsa, bu ciddi bir risktir. Bu yüzden hasarın niteliği, miktarından daha önemlidir. Ve bu nitelik, ancak detaylı bir incelemeyle anlaşılır.',
        ],
      },
      {
        type: 'table',
        title: 'Kontrol katmanları',
        columns: ['Katman', 'Ne kontrol edilir', 'Neden'],
        rows: [
          ['Belge', 'Ruhsat, hasar, kilometre', 'Geçmiş doğrulama'],
          ['Ekspertiz', 'Şasi, motor, boya', 'Gizli hasar'],
          ['Mekanik', 'Motor, şanzıman, fren', 'Maliyet riski'],
          ['Elektronik', 'Arıza kaydı, sensörler', 'Beklenmeyen masraf'],
          ['Test sürüşü', 'Davranış, ses, titreşim', 'Genel durum'],
        ],
      },
      {
        type: 'text',
        title: 'Ekspertiz ve test sürüşü',
        body: [
          'Ekspertiz, ikinci el alımının en değerli adımıdır. Bağımsız bir ekspertiz, boya kalınlığı ölçümü, şasi kontrolü, motor ve şanzıman değerlendirmesi ve elektronik arıza taraması yapar. Bu rapor, pazarlık için de somut bir dayanak sağlar. Ancak ekspertiz, bir garanti değildir; sadece o anki durumu gösterir.',
          'Test sürüşü, ekspertizin tamamlayıcısıdır. Motor soğukken çalıştırılmalı, rölanti dinlenmeli, hızlanma ve fren denenmelidir. Direksiyonda titreşim, frende ses, vites geçişlerinde sarsıntı ve süspansiyonda gıcırtı aranmalıdır. Bu belirtiler, pahalı onarımların habercisi olabilir.',
          'Test sürüşünde otoyol ve şehir içi bölümleri birlikte denenmelidir. Otoyolda yüksek hızda titreşim ve rüzgâr sesi; şehir içinde ise düşük hızda manevra ve fren davranışı gözlemlenir. Ayrıca klima, elektrikli camlar ve multimedya gibi donanımlar da test edilmelidir. Küçük arızalar, toplamda büyük maliyet oluşturabilir.',
        ],
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'Aceleci satış baskısı',
        body: 'Aracı hızla satmaya çalışan, ekspertize izin vermeyen veya kapora için acele ettiren satıcı, bir uyarı işaretidir. Ekspertizsiz alım, kumar oynamaktır.',
      },
      {
        type: 'text',
        title: 'Pazarlık ve sözleşme',
        body: [
          'Pazarlık, bir çatışma değil, bir müzakeredir. Ekspertizde bulunan kusurlar, bakım ihtiyacı ve piyasa karşılaştırması, pazarlık için somut dayanaklardır. Duygusal değil, veriye dayalı bir pazarlık, hem daha etkili hem daha saygılıdır. Bu yüzden önce bilgi toplamak, sonra konuşmak gerekir.',
          'Sözleşme, alımın güvencesidir. Aracın kimlik bilgileri, satış bedeli, ödeme biçimi ve teslim tarihi açıkça yazılmalıdır. Ayrıca aracın hasar durumu ve bilinen kusurları sözleşmeye eklenmelidir. Bu, sonradan doğabilecek anlaşmazlıkları önler. Sözlü anlaşma, ikinci elde yeterli koruma sağlamaz.',
          'Ödeme ve devir işlemleri, resmi kanallardan yapılmalıdır. Elden ödeme, ispat açısından risklidir. Devir işlemi tamamlanmadan aracın teslim edilmemesi, hem alıcı hem satıcı için güvenliktir. Bu adımlar, sıkıcı görünse de, ileride büyük bir sorunu önler.',
        ],
      },
      {
        type: 'faq',
        items: [
          {
            q: 'Ekspertiz raporu garanti verir mi?',
            a: 'Hayır. O anki durumu gösterir. Gizli arızalar veya sonradan oluşan sorunlar için garanti kapsamı ayrıca sorgulanmalıdır.',
          },
          {
            q: 'Düşük kilometre her zaman iyi mi?',
            a: 'Her zaman değil. Uzun süre kullanılmayan araçlarda lastik, akü ve sıvılar yaşlanabilir. Bakım geçmişi daha belirleyicidir.',
          },
        ],
      },
    ],
    takeaways: [
      'Önce ihtiyaç ve toplam maliyet belirlenir, sonra araç seçilir.',
      'Hasarın niteliği, miktarından daha önemlidir.',
      'Bağımsız ekspertiz ve kapsamlı test sürüşü vazgeçilmezdir.',
      'Pazarlık veriye dayanmalı, aceleci satıcıya dikkat edilmelidir.',
      'Sözleşme ve resmi devir, ikinci elde temel güvencedir.',
    ],
  },

  'arac-muayenesi': {
    slug: 'arac-muayenesi',
    title: 'Araç Muayenesi: Hazırlık ve Sık Kusurlar',
    eyebrow: 'Satın Alma · 02',
    intro:
      'Muayene, bir formalite değil, aracın yola uygunluk kontrolüdür. İyi hazırlanan bir araç, tek seferde geçer; hazırlıksız olan ise gereksiz tekrar ve masraf yaşar.',
    meta: {
      short: 'Muayene hazırlığı ve sık kusurlar',
      summary:
        'Muayenede neler kontrol edilir, en sık hangi kusurlar kalır, önceden nasıl hazırlanılır? Tek seferde geçmenin pratik rehberi.',
      category: 'Satın Alma',
      minutes: 9,
      level: 'Başlangıç',
      accent: '#84cc16',
      icon: 'Check',
    },
    sections: [
      {
        type: 'text',
        title: 'Muayene neyi kontrol eder?',
        body: [
          'Araç muayenesi, bir aracın güvenlik ve çevre standartlarına uygunluğunu kontrol eder. Frenler, süspansiyon, direksiyon, aydınlatma, egzoz emisyonu, lastikler ve gövde bütünlüğü temel kontrol alanlarıdır. Amaç, yola çıkan araçların hem kendisi hem çevresi için güvenli olmasını sağlamaktır.',
          'Muayene, arıza tespiti değildir. Yani muayeneden geçmek, aracın kusursuz olduğu anlamına gelmez. Muayene, asgari güvenlik eşiğini kontrol eder. Bu yüzden muayene sonrası da düzenli bakım gerekir. Muayene bir fotoğraf, bakım ise bir süreçtir.',
          'Muayene süreci, randevu, evrak kontrolü ve fiziksel inceleme aşamalarından oluşur. Evrak eksikliği, işlemin başlamasını engeller. Bu yüzden randevu öncesi evrak listesi kontrol edilmelidir. Küçük bir eksiklik, günlerce gecikmeye yol açabilir.',
        ],
      },
      {
        type: 'text',
        title: 'En sık kalan kusurlar',
        body: [
          'Aydınlatma kusurları, en yaygın nedenlerden biridir. Yanmayan bir ampul, yanlış ayarlanmış far veya çatlak bir stop lambası, muayeneden kalmaya yeter. Bu kusurlar, genellikle küçük ve ucuz onarımlarla giderilir. Ancak fark edilmezlerse, tekrar randevu gerekir.',
          'Fren ve süspansiyon kusurları, hem güvenlik hem maliyet açısından önemlidir. Balata aşınması, fren dengesizliği, amortisör sızıntısı ve rotil boşluğu, muayenede tespit edilir. Bu kusurlar, sürüş güvenliğini doğrudan etkilediği için ertelenmemelidir.',
          'Egzoz emisyonu, özellikle eski araçlarda sorun olabilir. Katalizör arızası, lambda sensörü hatası veya yanma sorunu, emisyon değerlerini yükseltir. Bu durumda sadece muayene değil, motor sağlığı da kontrol edilmelidir. Çünkü yüksek emisyon, genellikle bir verimsizlik işaretidir.',
        ],
      },
      {
        type: 'table',
        title: 'Muayene öncesi kontrol',
        columns: ['Alan', 'Kontrol', 'Kolay çözüm'],
        rows: [
          ['Farlar', 'Yanıyor mu, ayarlı mı', 'Ampul değişimi'],
          ['Lastik', 'Diş derinliği, hasar', 'Değişim'],
          ['Fren', 'Balata, denge', 'Servis'],
          ['Silecek', 'Lastik durumu', 'Değişim'],
          ['Evrak', 'Ruhsat, sigorta', 'Önceden hazırla'],
        ],
      },
      {
        type: 'text',
        title: 'Hazırlık rutini',
        body: [
          'Muayeneden bir hafta önce basit bir kontrol listesi uygulamak, çoğu sorunu önler. Tüm lambaların çalıştığını kontrol etmek, lastik diş derinliğini ve basıncını ölçmek, silecekleri ve cam suyunu kontrol etmek yeterlidir. Bu küçük adımlar, muayene gününü stressiz hâle getirir.',
          'Aracın içi ve dışı temiz olmalıdır. Bu, bir estetik meselesi değil, kontrol kolaylığı meselesidir. Kirli bir araçta kusurlar gizlenebilir veya yanlış değerlendirilebilir. Ayrıca plaka ve şasi numarası okunabilir olmalıdır. Bu detaylar, işlemin hızlı ilerlemesini sağlar.',
          'Muayene öncesi bir servis kontrolü, özellikle yüksek kilometreli araçlarda akıllıcadır. Servis, muayenede kalma olasılığı yüksek kusurları önceden tespit edebilir. Bu, tekrar randevu ve ek masraf riskini azaltır. Küçük bir kontrol ücreti, büyük bir zaman kaybını önler.',
        ],
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'Randevu zamanlaması',
        body: 'Muayene süresini son güne bırakmayın. Erken randevu, olası bir kusur durumunda onarım için zaman bırakır. Son gün randevusu, küçük bir arızayı büyük bir soruna dönüştürür.',
      },
      {
        type: 'text',
        title: 'Kusur sonrası süreç',
        body: [
          'Muayenede kusur tespit edilirse, onarım için süre verilir. Bu süre içinde onarım yapılıp tekrar muayeneye gidilir. Süreci doğru yönetmek için kusur listesini dikkatle okumak ve öncelik sırasına göre onarmak gerekir. Ağır kusurlar, hafif kusurlardan önce çözülmelidir.',
          'Onarım sonrası belge ve fatura saklanmalıdır. Bu belgeler, hem tekrar muayenede hem de ileride satışta işe yarar. Bakım geçmişi, aracın değerini koruyan somut bir kanıttır. Bu yüzden evrak düzeni, bir alışkanlık olmalıdır.',
          'Muayene, bir korku değil, bir fırsat olarak görülmelidir. Aracın gizli kusurlarını öğrenmek, güvenliği artırır. Ve bu bilgi, bakım planlamasını kolaylaştırır. Bu bakış açısı, süreci hem daha sakin hem daha verimli kılar.',
        ],
      },
      {
        type: 'faq',
        items: [
          {
            q: 'Hafif kusurla geçmek mümkün mü?',
            a: 'Evet, bazı kusurlar hafif olarak sınıflandırılır ve araç geçebilir; ancak bu kusurların da en kısa sürede giderilmesi önerilir.',
          },
          {
            q: 'Muayene öncesi araç yıkatmalı mıyım?',
            a: 'Şart değildir, ancak temiz bir araç kontrolü kolaylaştırır ve plaka ile şasi numarasının okunmasını sağlar.',
          },
        ],
      },
    ],
    takeaways: [
      'Muayene asgari güvenlik eşiğini kontrol eder; kusursuzluk garantisi değildir.',
      'Aydınlatma kusurları en yaygın ve en kolay çözülen nedenlerdir.',
      'Bir hafta önce yapılan basit kontrol, çoğu sorunu önler.',
      'Kusur sonrası onarım belgeleri saklanmalıdır.',
      'Muayeneyi son güne bırakmak, küçük arızayı büyük soruna dönüştürür.',
    ],
  },
}
