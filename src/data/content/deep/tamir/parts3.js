export const tamirParts3 = [
  {
    id: 'tesisat-malzeme',
    title: 'Tesisat Malzemesi: Boru, Rakor, Conta',
    kicker: 'PPRC · Pirinç · Conta türleri',
    intro:
      'Doğru malzeme, doğru işin yarısıdır. Yanlış conta veya yanlış rekor, en iyi işçiliği bile sızdırır.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'PPRC borular, polipropilen kopolimerden üretilir; sıcak ve soğuk su hatlarında kullanılır. Ek yeri, özel bir kaynak makinesiyle eritilerek birleştirilir. Kaynak sıcaklığı ve süresi kritiktir: az eritilen ek sızdırır, fazla eritilen ek daralır ve akışı bozar.',
          'Pirinç rakorlar, esnek bağlantı ve vana geçişlerinde kullanılır. Pirinç, korozyona dayanıklıdır ama zamanla kireç bağlar. Rakorun dişi ile borunun dişi uyumlu olmalıdır: 1/2", 3/4" ve 1" en yaygın ölçülerdir. Metrik ve inç diş karıştırılırsa bağlantı sızdırır.',
          'Conta türleri, bağlantı tipine göre seçilir. Fiber conta, esnek bağlantılarda; kauçuk O-ring, hareketli parçalarda; teflon bant, dişli bağlantılarda kullanılır. Teflon bant, dişin üzerine saat yönünde ve 6–8 tur sarılır. Ters sarılan teflon, sıkma sırasında kayar ve sızdırır.',
          'Esnek bağlantı hortumları (flex), titreşim ve montaj toleransı için kullanılır. Paslanmaz örgülü hortumlar dayanıklıdır; plastik olanlar çabuk çatlar. Hortumun bükülme yarıçapı korunmalı; aşırı kıvrılan hortum zamanla çatlar.',
          'Vana seçimi de kritiktir. Küresel vana aç/kapa için, kelebek vana kısma için, çek valf tek yön akış için kullanılır. Vana üzerindeki ok akış yönünü gösterir; ters takılan vana iş görmez. Vana tam açık veya tam kapalı konumda bırakılmalıdır; yarı açık küresel vana contayı aşındırır.',
        ],
      },
      {
        type: 'table',
        title: 'Malzeme seçimi',
        columns: [
          { key: 'malzeme', label: 'Malzeme' },
          { key: 'kullanim', label: 'Kullanım' },
          { key: 'hata', label: 'Sık hata' },
        ],
        rows: [
          { malzeme: 'PPRC boru', kullanim: 'Sıcak/soğuk su', hata: 'Aşırı eritme' },
          { malzeme: 'Pirinç rakor', kullanim: 'Vana geçişi', hata: 'Yanlış diş ölçüsü' },
          { malzeme: 'Teflon bant', kullanim: 'Dişli bağlantı', hata: 'Ters sarma' },
          { malzeme: 'Fiber conta', kullanim: 'Esnek bağlantı', hata: 'Eski conta tekrar kullanım' },
          { malzeme: 'Esnek hortum', kullanim: 'Titreşim', hata: 'Aşırı kıvırma' },
        ],
        note: 'Conta tek kullanımlıktır. Sökülen bağlantıda conta yenilenir.',
      },
      {
        type: 'cards',
        title: 'Dört kural',
        columns: 2,
        items: [
          { icon: 'Ruler', title: 'Ölçü uyumu', body: 'İnç ve metrik diş karıştırılmaz. 1/2", 3/4", 1" standarttır.' },
          { icon: 'RotateCcw', title: 'Conta yenile', body: 'Her sökmede yeni conta. Eski conta sızdırır.' },
          { icon: 'Layers', title: 'Teflon yönü', body: 'Saat yönünde 6–8 tur. Ters sarma kayar.' },
          { icon: 'Server', title: 'Vana yönü', body: 'Üzerindeki ok akışı gösterir. Ters takma.' },
        ],
      },
    ],
  },

  {
    id: 'tesisat-basinc',
    title: 'Su Basıncı ve Regülatör',
    kicker: 'Bar · Regülatör · Darbe',
    intro:
      'Basınç, tesisatın görünmez düşmanıdır. Yüksek basınç contaları patlatır; düşük basınç konforu bozar.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Ev tesisatı genellikle 2–4 bar arasında çalışır. 4 barın üzeri, contaları ve esnek hortumları zorlar; ani basınç dalgalanmaları (su darbesi) boruları çatlatabilir. Şebeke basıncı yüksekse, girişe basınç düşürücü regülatör takılır.',
          'Su darbesi (water hammer), vana hızlı kapatıldığında oluşan basınç dalgasıdır. Boru içinde “tak” sesi duyulur. Uzun vadede boru eklerini ve vanaları yorar. Çözüm: yavaş kapanan vana, su darbesi önleyici (arestör) veya basınç regülatörü.',
          'Basınç ölçümü, musluk çıkışına takılan manometreyle yapılır. Ölçüm sırasında başka musluk açık olmamalıdır. Değer 4 barın üzerindeyse regülatör gerekir; 1 barın altındaysa hat tıkanıklığı veya şebeke sorunu araştırılır.',
          'Regülatör montajı, su sayacından sonra ve ana vanadan önce yapılır. Regülatörün yönü vardır; ok akış yönünü gösterir. Ayar vidasıyla çıkış basıncı 2,5–3 bara ayarlanır. Ayar sırasında bir musluk açık olmalıdır.',
          'Basınç düşüklüğü de sorundur. Duşta su zayıf akıyorsa, duş başlığındaki kireç, tıkanmış filtre veya daralmış boru olabilir. Önce duş başlığını söküp temizlemek, en kolay testtir.',
        ],
      },
      {
        type: 'table',
        title: 'Basınç aralıkları',
        columns: [
          { key: 'basinc', label: 'Basınç' },
          { key: 'durum', label: 'Durum' },
          { key: 'islem', label: 'İşlem' },
        ],
        rows: [
          { basinc: '< 1 bar', durum: 'Çok düşük', islem: 'Tıkanıklık/şebeke kontrol' },
          { basinc: '2–4 bar', durum: 'Normal', islem: 'İşlem yok' },
          { basinc: '4–6 bar', durum: 'Yüksek', islem: 'Regülatör önerilir' },
          { basinc: '> 6 bar', durum: 'Çok yüksek', islem: 'Regülatör şart' },
        ],
        note: 'Ölçüm musluk çıkışından yapılır; başka musluk açık olmamalıdır.',
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'Su darbesi',
        body:
          'Ani vana kapatma, boru içinde yüksek basınç dalgası oluşturur. Bu dalga, zayıf ek yerlerini ve esnek hortumları patlatabilir. Vanaları yavaş kapat, gerekirse su darbesi önleyici tak. Özellikle eski tesisatta bu risk yüksektir.',
      },
    ],
  },

  {
    id: 'tesisat-kacak-tespit',
    title: 'Gizli Su Kaçağı Tespiti',
    kicker: 'Sayaç · Termal · Dinleme',
    intro:
      'Gizli kaçak, duvarın içinde sessizce büyür. Erken tespit, küçük bir onarımla büyük bir hasarı önler.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Sayaç testi ilk adımdır. Tüm musluklar ve cihazlar kapatılır; su sayacının kırmızı göstergesi dönüyorsa hat kaçırıyor demektir. Sayaç duruyorsa kaçak, basınç altında olmayan bir hatta (ör. rezervuar taşması) olabilir.',
          'Görsel kontrol, ıslak leke, kabarmış boya ve küf izlerini arar. Leke genellikle kaçağın altında veya yanında oluşur; ancak su, yerçekimiyle uzaklaşabilir. Lekenin üstünde ve çevresinde boru güzergâhı kontrol edilir.',
          'Termal kamera, sıcak su kaçağını kolayca gösterir; soğuk su kaçağında ise duvar yüzeyindeki sıcaklık farkı daha az belirgindir. Nem ölçer, duvar içindeki nem oranını ölçerek kaçak bölgesini daraltır.',
          'Akustik dinleme, basınçlı suyun borudan sızarken çıkardığı sesi dinler. Gece sessizliğinde, boru hattı boyunca dinleme yapılır. Profesyonel cihazlar bu sesi yükseltir; ancak deneyimli kulak da fark edebilir.',
          'Kaçak bulunduğunda, onarım öncesi bölge izole edilir. Vana kapatılır, hat boşaltılır, ıslak bölge kurutulur. Onarım sonrası basınç testi yapılır; test geçmeden duvar kapatılmaz.',
        ],
      },
      {
        type: 'table',
        title: 'Tespit yöntemleri',
        columns: [
          { key: 'yontem', label: 'Yöntem' },
          { key: 'guc', label: 'Güçlü yönü' },
          { key: 'sinir', label: 'Sınırı' },
        ],
        rows: [
          { yontem: 'Sayaç testi', guc: 'Basit, ücretsiz', sinir: 'Yeri göstermez' },
          { yontem: 'Görsel', guc: 'Hızlı', sinir: 'Gizli kaçakta zayıf' },
          { yontem: 'Termal', guc: 'Sıcak suda etkili', sinir: 'Soğuk suda zayıf' },
          { yontem: 'Akustik', guc: 'Yeri daraltır', sinir: 'Gürültüde zor' },
          { yontem: 'Nem ölçer', guc: 'Bölgeyi gösterir', sinir: 'Kaynağı göstermez' },
        ],
        note: 'Yöntemler birlikte kullanılır; tek yöntem nadiren kesin sonuç verir.',
      },
      {
        type: 'cards',
        title: 'Sıra',
        columns: 2,
        items: [
          { icon: 'Gauge', title: '1 · Sayaç', body: 'Musluklar kapalı, sayaç dönüyor mu?' },
          { icon: 'Eye', title: '2 · Görsel', body: 'Leke, küf, kabarma. Boru hattını izle.' },
          { icon: 'Thermometer', title: '3 · Termal/nem', body: 'Bölgeyi daralt. Sıcak su avantaj.' },
          { icon: 'Radar', title: '4 · Akustik', body: 'Gece dinle. Profesyonel cihaz.' },
        ],
      },
    ],
  },

  {
    id: 'tesisat-klozet',
    title: 'Klozet Montajı ve Bakımı',
    kicker: 'Rezervuar · Flapper · Conta',
    intro:
      'Klozet, evin en çok kullanılan ama en az bakılan tesisat elemanıdır. Küçük bir conta, büyük bir su faturasına yol açar.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Klozet montajı, zemin flanşı ve conta ile başlar. Flanş, gider borusuna oturur; mum conta (wax ring) veya kauçuk conta, klozet ile flanş arasında sızdırmazlık sağlar. Conta ezilmiş veya eksikse, sifon suyu zemine sızar ve koku yapar.',
          'Rezervuar içinde iki ana mekanizma vardır: giriş valfi (şamandıra) ve çıkış valfi (flapper). Giriş valfi su seviyesini ayarlar; çıkış valfi sifonlama sırasında açılır ve kapanır. Flapper contası aşınırsa, su sürekli akar.',
          'Sürekli akan klozet, günde onlarca litre su israf eder. Test basit: rezervuara birkaç damla gıda boyası damlat, 15 dakika bekle. Klozet haznesinde renk varsa flapper kaçırıyor demektir.',
          'Rezervuar su seviyesi, taşma borusunun 1–2 cm altında olmalıdır. Seviye yüksekse su taşar; düşükse sifon zayıf çeker. Seviye, şamandıra kolu veya ayar vidasıyla ayarlanır.',
          'Klozet oturağı ve kapağı, plastik vidalarla sabitlenir. Gevşek oturak kayar ve kırılır. Vidalar elle sıkılır; aşırı sıkma plastik parçayı çatlatır.',
        ],
      },
      {
        type: 'table',
        title: 'Klozet arızaları',
        columns: [
          { key: 'belirti', label: 'Belirti' },
          { key: 'neden', label: 'Neden' },
          { key: 'cozum', label: 'Çözüm' },
        ],
        rows: [
          { belirti: 'Sürekli akış', neden: 'Flapper contası', cozum: 'Contayı değiştir' },
          { belirti: 'Zayıf sifon', neden: 'Düşük su seviyesi', cozum: 'Şamandırayı ayarla' },
          { belirti: 'Zemine su', neden: 'Mum conta', cozum: 'Contayı yenile' },
          { belirti: 'Koku', neden: 'Conta/kuruma', cozum: 'Conta + havalandırma' },
          { belirti: 'Sifon sürekli çalışır', neden: 'Giriş valfi', cozum: 'Valfi değiştir' },
        ],
        note: 'Gıda boyası testi, gizli akışı 15 dakikada gösterir.',
      },
    ],
  },

  {
    id: 'tesisat-sicak-su',
    title: 'Sıcak Su Hattı ve Termosifon',
    kicker: 'Termosifon · Emniyet · Anot',
    intro:
      'Sıcak su hattı, soğuk suya göre daha fazla genleşme ve korozyon yaşar. Bakım ihmal edilirse tank delinebilir.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Termosifon (şofben/boiler), suyu elektrik veya gazla ısıtır. Elektrikli termosifonlarda rezistans, kireç bağladıkça verimi düşer. Yılda bir kez rezistansın temizlenmesi, enerji tasarrufu sağlar.',
          'Emniyet ventili, tank içindeki aşırı basıncı tahliye eder. Bu valf tıkanırsa, tank patlayabilir. Emniyet ventili yılda bir kontrol edilmeli; tahliye borusu açık ve yere yakın olmalıdır.',
          'Anot çubuğu (magnezyum anot), tankın paslanmasını önler. Anot, kendini feda ederek tankı korur. 3–5 yılda bir kontrol edilmeli; aşındıysa değiştirilmelidir. Anot bitmişse tank delinebilir.',
          'Sıcak su hattında PPRC boru kullanılıyorsa, sıcaklık dayanımı kontrol edilmelidir. Standart PPRC 70 °C’ye kadar dayanır; daha yüksek sıcaklıkta deforme olur. Termosifon çıkış sıcaklığı 60–65 °C’de tutulmalıdır.',
          'Kireç, sıcak su hattının en büyük düşmanıdır. Sert su bölgelerinde kireç önleyici (kondisyoner) veya filtre kullanılır. Duş başlığı ve musluk perlatorü düzenli temizlenir.',
        ],
      },
      {
        type: 'cards',
        title: 'Yıllık bakım',
        columns: 2,
        items: [
          { icon: 'Zap', title: 'Rezistans', body: 'Kireç temizliği. Verim artar, fatura düşer.' },
          { icon: 'Shield', title: 'Emniyet ventili', body: 'Aşırı basıncı tahliye eder. Tıkanırsa tank patlar.' },
          { icon: 'RotateCcw', title: 'Anot çubuğu', body: '3–5 yılda kontrol. Bitmişse tank delinir.' },
          { icon: 'Thermometer', title: 'Sıcaklık', body: '60–65 °C. Daha yüksek PPRC’yi deforme eder.' },
        ],
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'Emniyet ventili',
        body:
          'Emniyet ventili, termosifonun hayat sigortasıdır. Tıkanmış veya iptal edilmiş ventille çalışan tank, basınç altında patlayabilir. Valfin tahliye borusu her zaman açık olmalı ve yere yakın bitmelidir. Bu, ihmal edilmemesi gereken bir güvenlik unsurudur.',
      },
    ],
  },

  {
    id: 'tesisat-gider',
    title: 'Gider Hatları ve Kokular',
    kicker: 'Sifon · Havalandırma · Eğim',
    intro:
      'Gider hattı, suyu değil atığı taşır. Tıkanıklık ve koku, çoğu zaman aynı kökene dayanır.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Her giderde bir sifon (U boru) bulunur. Sifon, içinde su tutarak kanal gazının geri gelmesini engeller. Sifon kurursa (uzun süre kullanılmazsa), koku gelir. Çözüm: musluğu birkaç saniye açıp sifonu doldurmak.',
          'Gider hattı, yerçekimiyle çalışır. Boru eğimi yetersizse atık birikir; eğim fazlaysa su, katı atıktan ayrı akar ve katı kalır. Doğru eğim, çapta 1/50 ile 1/100 arasıdır (metrede 1–2 cm).',
          'Havalandırma (vent) hattı, gider sisteminin görünmez parçasıdır. Sifonlardaki suyun emilmesini önler. Havalandırma tıkanırsa, sifonlar boşalır ve koku gelir. Çatıdaki havalandırma çıkışı açık olmalıdır.',
          'Tıkanıklık açmada önce mekanik yöntem (pompa, yay) denenir. Kimyasal açıcılar, boruya ve contalara zarar verir; ayrıca sıçrama riski taşır. Kimyasal kullanıldıysa, ardından pompa yapılmaz.',
          'Yağ ve yemek atığı, gider tıkanıklığının en sık nedenidir. Lavaboya yağ dökmek, boru içinde donup tıkaç oluşturur. Yağı bir kapta toplayıp çöpe atmak, en basit önlemdir.',
        ],
      },
      {
        type: 'table',
        title: 'Koku kaynakları',
        columns: [
          { key: 'kaynak', label: 'Kaynak' },
          { key: 'belirti', label: 'Belirti' },
          { key: 'cozum', label: 'Çözüm' },
        ],
        rows: [
          { kaynak: 'Kuru sifon', belirti: 'Kullanılmayan gider', cozum: 'Sifonu doldur' },
          { kaynak: 'Tıkalı vent', belirti: 'Sifon boşalması', cozum: 'Vent hattını aç' },
          { kaynak: 'Conta kaçağı', belirti: 'Gider altında nem', cozum: 'Contayı yenile' },
          { kaynak: 'Yağ tıkacı', belirti: 'Yavaş akış', cozum: 'Mekanik temizlik' },
        ],
        note: 'Koku ve tıkanıklık çoğu zaman aynı hattın iki yüzüdür.',
      },
    ],
  },

  {
    id: 'tesisat-cember',
    title: 'Tesisat Çemberi ve Vana Haritası',
    kicker: 'Ana vana · Daire · Etiket',
    intro:
      'Acil durumda suyu nereden keseceğini bilmemek, dakikalar içinde büyük hasara yol açar.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Her evde üç seviye vana bulunur: bina ana vanası, daire giriş vanası ve cihaz vanası. Bina ana vanası genellikle bodrumda veya girişte; daire vanası daire girişinde; cihaz vanası musluk, klozet ve çamaşır makinesi önündedir.',
          'Vana haritası çıkarmak, basit ama hayat kurtaran bir iştir. Her vananın yerini fotoğrafla, etiketle ve aile bireylerine göster. Acil durumda panikle vana aramak, suyun dakikalarca akmasına yol açar.',
          'Vanalar uzun süre kullanılmazsa sıkışır. Yılda bir kez tam açıp kapatmak, vananın çalışır kalmasını sağlar. Sıkışmış vanayı zorlamak, mili kırar; bu durumda vana değişimi gerekir.',
          'Ana vanayı kapatmak, tüm evi susuz bırakır. Küçük bir onarım için önce cihaz vanası, sonra daire vanası kullanılır. Ana vana, yalnızca büyük kaçaklarda ve tesisat onarımlarında kapatılır.',
          'Kışın donma riski olan bölgelerde, dış muslukların vanası kapatılır ve boru boşaltılır. Boşaltılmayan boru, donunca çatlar; çözülünce su basar.',
        ],
      },
      {
        type: 'cards',
        title: 'Üç seviye',
        columns: 3,
        items: [
          { icon: 'Building2', title: 'Bina ana vanası', body: 'Bodrum/giriş. Tüm binayı keser.' },
          { icon: 'Home', title: 'Daire vanası', body: 'Daire girişi. Daireyi keser.' },
          { icon: 'Plug', title: 'Cihaz vanası', body: 'Musluk/klozet önü. Noktasal keser.' },
        ],
      },
      {
        type: 'callout',
        tone: 'info',
        title: 'Vana haritası',
        body:
          'Her vananın fotoğrafını çek, yerini yaz, aile bireylerine göster. Acil durumda suyu 10 saniyede kesmek, hasarı binlerce liralık onarımdan kurtarır. Bu, bir saatlik bir iş değil, on dakikalık bir alışkanlıktır.',
      },
    ],
  },
]
