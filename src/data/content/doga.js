const safety = {
  type: 'callout',
  tone: 'warning',
  title: 'Doğada üç kural',
  body:
    '1) Nereye gittiğini birine söyle ve dönüş saati ver. 2) Hava tahminini kontrol et; ıslaklık, rüzgâr ve soğuk üçlüsü en sık ölüm nedenidir. 3) Ateşi asla gözetimsiz bırakma; orman yangını riski olan dönemlerde ateş yakma. Tek başına vahşi doğaya çıkmadan önce temel eğitim al.',
}

const ates = {
  type: 'steps',
  title: 'Ateş yakma',
  intro:
    'Ateş üç bileşen ister: yakıt, oksijen ve ısı. Başarısızlık genellikle ısı yetersizliğinden veya yakıtın ıslak olmasından kaynaklanır. Aşağıdaki sıra, kavdan başlayıp kalın oduna uzanan katmanlı yöntemdir.',
  items: [
    {
      title: 'Hazırlık: kav, çıra, yakıt',
      subtitle: 'Katmanlı yakıt sistemi',
      level: 'Temel',
      tools: ['Ferro çubuk veya çakmak', 'Kav (pamuk, huş kabuğu, kuru ot)', 'İnce çıra', 'Orta dal', 'Kalın odun', 'Bıçak'],
      safety: ['Kuru zemin seç', 'Rüzgârdan korun', 'Çevrede kuru ot varsa temizle', 'Su bulundur'],
      steps: [
        'Kav malzemesini iyice kuru tut. Pamuk vazelin karışımı, huş kabuğu veya kuru ardıç kabuğu iyi kavdır.',
        'Çıra olarak kalem kalınlığında kuru dallar topla; nemli dalları ayır.',
        'Ateş çukurunu taşlarla çevrele; toprağı hafifçe kaz. Rüzgâr yönünü belirle.',
        'Kavı ortaya yerleştir, üzerine çıraları çadır biçiminde diz. Aralık bırak; oksijen gerekir.',
        'Kavı tutuştur, çıralar tutuşana kadar hafifçe üfle. Alev oturunca orta dalları ekle.',
      ],
      mistakes: ['Kalın odunla başlamak.', 'Çıraları çok sık dizmek; hava almaz.', 'Islak zeminde ateş yakmak.', 'Kavı tükenene kadar beklemek.'],
    },
    {
      title: 'Ferro çubuk ile ateş',
      subtitle: 'Islak koşulda güvenilir',
      level: 'Temel',
      tools: ['Ferro çubuk', 'Kav', 'Bıçağın sırtı veya çubuk sıyırıcı'],
      safety: ['Kıvılcım göze kaçmasın', 'Kavı çok yakında tutma', 'Rüzgârı arkana al'],
      steps: [
        'Kavı yere koy, ferro çubuğun ucunu kavın 2–3 cm üzerine getir.',
        'Sıyırıcıyı çubuğa 30–45° açıyla bastırarak hızlıca çek. Kıvılcımlar kavın üzerine düşmeli.',
        'Kav tutuşunca yavaşça üfle, çıraların altına yerleştir.',
        'Alev büyüdükçe katmanları ekle; ani kalın odun atma.',
      ],
      mistakes: ['Yavaş sıyırmak; kıvılcım zayıf olur.', 'Kavı ıslak tutmak.', 'Sıyırıcıyı çubuğa dik tutmak.'],
    },
    {
      title: 'Yay ve matkap (bow drill)',
      subtitle: 'İlkel yöntem',
      level: 'İleri',
      tools: ['Yay çubuğu', 'İp/kayış', 'Matkap çubuğu', 'El tahtası', 'Yuva tahtası', 'Kav', 'Bıçak'],
      safety: ['Uzun süreli sürtünme eli yorar; ara ver', 'Duman çıkınca kavı hazır tut', 'Islak ahşap kullanma'],
      steps: [
        'Yayı hafif kavisli bir dalla yap, ipi gevşek bağla. Matkap çubuğunu ipin etrafına sar.',
        'Yuva tahtasına küçük bir çukur aç, yanına V şeklinde kanal kes. Altına kav koy.',
        'El tahtasıyla matkabı bastır, yayı ileri geri çekerek döndür. Duman ve siyah toz oluşmalı.',
        'Toz kavın üzerine birikince hızı artır; kor oluşunca kavı al ve üfle.',
        'Koru çıraya aktar, katmanları ekle.',
      ],
      mistakes: ['İpi çok sıkı bağlamak.', 'Matkabı eğri tutmak.', 'V kanalını açmamak; kor birikmez.'],
    },
  ],
}

const barinak = {
  type: 'steps',
  title: 'Barınak kurma',
  intro:
    'Barınak öncelikle rüzgâr ve yağmurdan korur; ısıyı değil. Yere doğrudan temas etmek, toprak nemiyle vücut ısısını hızla düşürür. Bu yüzden yalıtım katmanı, çatıdan önce gelir.',
  items: [
    {
      title: 'Yağmurluk / tarp barınak',
      subtitle: 'Hızlı ve hafif',
      level: 'Temel',
      tools: ['Tarp', 'İp', 'Kazık veya ağaç', 'Mat'],
      safety: ['Ölü dal altına kurma', 'Su akış yönünü kontrol et', 'Rüzgârı arkana al'],
      steps: [
        'İki ağaç arasına sırt ipi ger. Tarpı sırt ipinin üzerine at.',
        'Bir kenarı yere çak, diğer kenarı 30–45° eğimle gergin bağla.',
        'Yağmur suyunun yanlardan girmemesi için kenarları içe kıvır.',
        'Zemine kuru yaprak, çam dalı veya mat ser; doğrudan toprağa yatma.',
        'Girişi rüzgâra ters çevir; gerekirse önünü kapat.',
      ],
      mistakes: ['Tarpı çok gevşek bağlamak; su birikir.', 'Dere yatağına kurmak.', 'Zemine yalıtımsız yatmak.'],
    },
    {
      title: 'Eğik (lean-to) barınak',
      subtitle: 'Doğal malzeme',
      level: 'Orta',
      tools: ['Bıçak/balta', 'Kuru dal', 'Yaprak', 'İp'],
      safety: ['Ölü ağaç altında çalışma', 'Kesici alet güvenliği', 'Ateşe çok yakın kurma'],
      steps: [
        'İki sağlam ağaç arasına yatay bir sırt çubuğu bağla (yerden 50–70 cm).',
        'Sırt çubuğuna 45° açıyla dalları yasla; iskelet oluştur.',
        'Üzerine kuru yaprak, çam iğnesi ve ince dallar yığ. Kalınlık en az 30 cm olmalı.',
        'Zemini kuru malzemeyle döşe; girişi rüzgâra kapat.',
        'Yağmur varsa üstüne tarp veya geniş yaprak ser.',
      ],
      mistakes: ['Yalıtımı ince bırakmak.', 'Sırt çubuğunu zayıf dala bağlamak.', 'Barınağı su birikintisine kurmak.'],
    },
    {
      title: 'Moloz (debris) kulübe',
      subtitle: 'Soğuk hava',
      level: 'İleri',
      tools: ['Kuru yaprak', 'Dal', 'Mat', 'İp'],
      safety: ['Havalandırma bırak', 'İçeride ateş yakma', 'Nemli malzeme kullanma'],
      steps: [
        'Yere kalın bir yaprak yığını ser; en az 20–30 cm.',
        'Ortasına bir tümsek yap, üzerine dallardan iskelet kur.',
        'İskeletin üzerine yaprak ve dal yığ; dışarıdan görünmeyecek kadar kalın olsun.',
        'Girişte küçük bir delik bırak; içeri girip yalıtımı içeriden de artır.',
        'Girişi kuru yaprakla kapat, ancak hava akışını tamamen kesme.',
      ],
      mistakes: ['Havalandırmayı unutmak.', 'İçeride ateş yakmak.', 'Yalıtımı sadece üstten yapmak.'],
    },
  ],
}

const dugumler = {
  type: 'cards',
  title: 'Temel düğümler',
  intro:
    'Her düğümün bir işi vardır. Hangi düğümün nerede kullanılacağını bilmek, düğümü ezberlemekten daha önemlidir.',
  columns: 2,
  items: [
    { icon: 'CircleDot', title: 'Bowline (kurtarma halkası)', subtitle: 'Sabit halka', body: 'Sabit ve sıkışmayan bir halka oluşturur. Kurtarma, bağlama ve direk sabitlemede kullanılır. “Tavşan delikten çıkar, ağacın etrafından dolaş, tekrar deliğe gir” tekerlemesiyle öğrenilir.', bullets: ['Sabit halka', 'Yük altında sıkışmaz', 'Kurtarma için ideal'] },
    { icon: 'Minus', title: 'Taut-line Hitch', subtitle: 'Ayarlanabilir gergi', body: 'Tarp ve çadır iplerinde gerginliği ayarlamaya yarar. İp gerildikçe kilitlenir, gevşetince kayar. Kampçının en sık kullandığı düğümlerden biridir.', bullets: ['Gerginlik ayarı', 'Çadır ve tarp', 'Kaymaz'] },
    { icon: 'Lock', title: 'Clove Hitch', subtitle: 'Hızlı bağlama', body: 'Direk veya kazığa hızlıca bağlamak için kullanılır. Yük değişken olduğunda gevşeyebilir; bu yüzden kalıcı bağ için ek yarım kazık gerekir.', bullets: ['Hızlı', 'Direk/kazık', 'Yük altında kontrol et'] },
    { icon: 'Grid2x2', title: 'Square Knot', subtitle: 'İki ipi birleştirme', body: 'Aynı kalınlıktaki iki ipi bağlar. Sıkıştırma ve paketleme için uygundur; ağır yük veya kurtarma için güvenilir değildir.', bullets: ['Paket bağlama', 'Eşit kalınlık', 'Kritik yükte kullanma'] },
    { icon: 'Waves', title: 'Sheet Bend', subtitle: 'Farklı kalınlık', body: 'Farklı kalınlıktaki ipleri birleştirir. Islak halat ve ağ tamirinde kullanılır. Çift sheet bend daha güvenlidir.', bullets: ['Farklı çaplar', 'Islak halat', 'Ağ tamiri'] },
    { icon: 'ArrowDown', title: 'Prusik', subtitle: 'Tırmanış / kendini kurtarma', body: 'Ana halat üzerinde kayabilen, yük binince kilitlenen bir halka düğümüdür. Tırmanış ve kurtarma sistemlerinde kullanılır; doğru ip çapı ve sarım sayısı kritiktir.', bullets: ['Kayar–kilitlenir', 'Kurtarma', 'Doğru çap şart'] },
  ],
}

const su = {
  type: 'cards',
  title: 'Su arıtma',
  intro:
    'Doğada su berrak olsa bile patojen içerebilir. Tek yöntem yeterli değildir; mümkünse iki yöntemi birleştir.',
  columns: 2,
  items: [
    { icon: 'Flame', title: 'Kaynatma', subtitle: 'En güvenilir', body: 'Suyu 1 dakika kaynatmak (yükseklik 2.000 m üzerinde 3 dakika) bakteri, virüs ve parazitlerin büyük kısmını etkisiz hâle getirir. Bulanık suyu önce bezle süz.', bullets: ['1 dk kaynat', 'Yüksekte 3 dk', 'Bulanıksa önce süz'] },
    { icon: 'Filter', title: 'Filtre', subtitle: 'Mekanik', body: '0,1–0,2 mikron filtreler bakteri ve protozoaları tutar; virüsleri tutmaz. Filtre sonrası kaynatma veya kimyasal arıtma önerilir. Filtreyi her kullanımdan sonra temizle.', bullets: ['0,1–0,2 mikron', 'Virüse karşı ek yöntem', 'Düzenli temizlik'] },
    { icon: 'Droplets', title: 'Kimyasal arıtma', subtitle: 'Tablet / damla', body: 'Klor veya klor dioksit tabletleri virüsleri de etkisizleştirir; ancak bulanık suda etkinliği düşer. Talimat süresine uy; genellikle 30 dakika beklenir.', bullets: ['Bulanık suda zayıf', 'Süreye uy', 'Tadı düzeltmek için havalandır'] },
    { icon: 'Thermometer', title: 'Güneşle dezenfeksiyon (SODIS)', subtitle: 'Yedek yöntem', body: 'Şeffaf PET şişede suyu 6 saat güneşte bırakmak, bazı patojenleri azaltır. Bulanık suda etkisizdir ve virüslere karşı güvenilir değildir; yalnızca yedek yöntemdir.', bullets: ['6 saat güneş', 'Bulanık suda etkisiz', 'Tek başına güvenme'] },
  ],
}

const kamp = {
  label: 'Kamp & Ekipman',
  icon: 'Tent',
  blocks: [
    {
      type: 'table',
      title: 'Uyku tulumu sıcaklık derecelendirmesi',
      intro: 'Tulumlarda üç değer görürsün: konfor, limit ve ekstrem. Satın alırken “konfor” değerini esas al; ekstrem değer hayatta kalma sınırıdır, konfor değildir.',
      columns: [
        { key: 'sezon', label: 'Kullanım' },
        { key: 'konfor', label: 'Konfor' },
        { key: 'limit', label: 'Limit' },
        { key: 'not', label: 'Not' },
      ],
      rows: [
        { sezon: 'Yaz / ılıman', konfor: '+10 / +5 °C', limit: '0 °C', not: 'Hafif, kompakt; sırt çantası için ideal.' },
        { sezon: '3 mevsim', konfor: '0 / −5 °C', limit: '−10 °C', not: 'Türkiye’nin çoğu dağ kampı için başlangıç.' },
        { sezon: 'Kış', konfor: '−10 / −15 °C', limit: '−20 °C', not: 'Down veya yüksek dolgulu sentetik.' },
        { sezon: 'Yüksek irtifa / kar', konfor: '−20 °C ve altı', limit: '−30 °C', not: 'Mat ve iç katman kadar önemli.' },
      ],
      note: 'Kadınlar genellikle aynı tulumda daha soğuk hisseder; konfor değerini bir kademe aşağı al. Yorgunluk, açlık ve ıslaklık hissedilen sıcaklığı düşürür.',
    },
    {
      type: 'cards',
      title: 'Bıçak ve balta seçimi',
      columns: 2,
      items: [
        { icon: 'Scissors', title: 'Bıçak', subtitle: 'Sabit kıç vs. katlanır', body: 'Bushcraft için 10–12 cm sabit kıçlı, tam tang (sap boyunca metal) bıçak idealdir. Karbon çelik kolay bilenir ama paslanır; paslanmaz çelik dayanıklıdır ama bilenmesi zordur. Katlanır bıçak günlük taşıma içindir, ağır iş için değil.', bullets: ['Tam tang', '10–12 cm kıç', 'Karbon: keskin, paslanır'] },
        { icon: 'Hammer', title: 'Balta', subtitle: 'Kamp baltası', body: 'Kamp baltası 40–50 cm saplı, 600–900 g başlı olmalıdır. Sap, başın ağırlığını dengelemeli. Balta kesme değil, yarma ve dal budama aletidir; bıçakla aynı işi yapmaz.', bullets: ['40–50 cm sap', '600–900 g baş', 'Yarma için kama'] },
        { icon: 'Zap', title: 'Bileme', subtitle: 'Açı ve taş', body: 'Bıçakta 15–20°, balta ve mutfak bıçağında 20–25° açı kullanılır. Önce kaba taş (400–600 grit), sonra ince taş (1000–3000 grit). Bileme yönü kıçtan uca ve tek yönlü olmalı; bıçağı taşa dik tutma.', bullets: ['15–20° bıçak', 'Kaba → ince taş', 'Tek yönlü bileme'] },
        { icon: 'ShieldAlert', title: 'Bakım ve güvenlik', subtitle: 'Pas ve kılıf', body: 'Karbon çeliği kullandıktan sonra kurula ve ince yağ sür. Bıçağı kılıfında, kesici yüzü kendinden uzağa bakacak şekilde sakla. Balta başını sapın ucuna vurarak sıkıştırma; kama kullan.', bullets: ['Kurula + yağla', 'Kılıfta sakla', 'Balta başını kontrol et'] },
      ],
    },
    {
      type: 'cards',
      title: 'Pusula ve harita',
      columns: 2,
      items: [
        { icon: 'Compass', title: 'Pusula kullanımı', body: 'Pusula iğnesi manyetik kuzeyi gösterir; harita kuzeyi (grid) ile arasında manyetik sapma vardır. Türkiye’de bu sapma bölgeye göre birkaç derece değişir. Haritada ilerlerken hedefe doğru açıyı al, sapmayı ekle/çıkar.', bullets: ['Manyetik kuzey ≠ harita kuzeyi', 'Sapmayı bölgene göre düzelt', 'İğneyi serbest bırak'] },
        { icon: 'MapPin', title: 'Harita okuma', body: 'Eş yükselti eğrileri araziyi anlatır: çizgiler sıklaşırsa eğim artar. Ölçek, iki nokta arasındaki gerçek mesafeyi verir. Su kaynakları, patikalar ve yerleşimler lejantta bulunur. Konumunu iki bilinen noktadan açı alarak (triangülasyon) bulabilirsin.', bullets: ['Eğri sıklığı = eğim', 'Ölçek = mesafe', 'Triangülasyon ile konum'] },
        { icon: 'Footprints', title: 'Rota planlama', body: 'Günlük yürüyüş mesafesini arazi ve yüküne göre planla; düz yolda 4–5 km/saat, engebeli arazide 2–3 km/saat. Hava kararmadan kamp yerine varacak şekilde çıkış saatini geriye doğru hesapla. Alternatif dönüş rotası belirle.', bullets: ['Araziye göre süre', 'Gün ışığı payı', 'Alternatif rota'] },
        { icon: 'ShieldAlert', title: 'Kaybolursan', body: 'Panik yapma, dur ve dinlen. Yürümeye devam etmeden önce konumunu belirle. Yüksek bir noktaya çık, ses ve dumanla işaret ver. Gece yürüme; barınak kur ve sabahı bekle. Su kaynağına yakın kal ama dere yatağında kamp kurma.', bullets: ['Dur, dinlen, düşün', 'Yüksek noktaya çık', 'Gece yürüme'] },
      ],
    },
  ],
}

const deprem = {
  type: 'checklist',
  title: '72 saat acil durum çantası',
  intro:
    'Deprem sonrası ilk 72 saat, yardımın ulaşmadığı kritik dönemdir. Çanta evde, işte ve araçta ayrı ayrı bulunmalı; altı ayda bir kontrol edilmeli. İşaretlemeler tarayıcında saklanır.',
  storageKey: 'deprem-cantasi',
  groups: [
    { label: 'Su & gıda', items: ['Kişi başı 3 günlük 3 litre su (toplam 9 L)', 'Bozulmayan konserve / enerji barı', 'Manuel konserve açacağı', 'Bebek/yaşlı özel gıdası', 'Evcil hayvan maması'] },
    { label: 'İlk yardım & sağlık', items: ['İlk yardım çantası', 'Düzenli kullanılan ilaçlar (7 gün)', 'Maske (N95/FFP2) ve eldiven', 'Dezenfektan ve ıslak mendil', 'Termometre'] },
    { label: 'Alet & enerji', items: ['El feneri + yedek pil', 'Pilli/şarj edilebilir radyo', 'Powerbank', 'Çok amaçlı çakı', 'Islık', 'Su geçirmez kibrit/çakmak'] },
    { label: 'Belge & iletişim', items: ['Kimlik ve sigorta belgeleri (kopya)', 'Acil iletişim listesi (yazılı)', 'Nakit para (küçük banknot)', 'Aile buluşma planı', 'Harita ve kalem'] },
    { label: 'Barınma & giysi', items: ['Isı yalıtımlı battaniye', 'Yağmurluk', 'Yedek iç çamaşırı ve çorap', 'Sağlam ayakkabı', 'Uyku tulumu (mevsime göre)'] },
    { label: 'Hijyen', items: ['Tuvalet kâğıdı', 'Sabun', 'Diş fırçası/macunu', 'Adet hijyen ürünleri', 'Çöp poşeti'] },
  ],
  note: 'Çantayı çıkışa yakın, kolay taşınır bir yerde tut. Ağırlığı kişi başı 8–12 kg’ı geçmesin. Gıda ve ilaçların son kullanma tarihini altı ayda bir kontrol et.',
}

const depremProtokol = {
  type: 'table',
  title: 'Deprem anı ve sonrası',
  intro: 'Deprem anında yapılacaklar, saniyeler içinde karar gerektirir. Önceden planlanmış bir protokol panik etkisini azaltır.',
  columns: [
    { key: 'asama', label: 'Aşama' },
    { key: 'yap', label: 'Yapılacak' },
    { key: 'yapma', label: 'Yapılmaması gereken' },
  ],
  rows: [
    { asama: 'Sarsıntı anı', yap: 'Çök–kapan–tutun: sağlam bir masanın yanına çök, başını ve boynunu koru, tutun.', yapma: 'Merdiven veya asansöre koşma; pencereden atlama.' },
    { asama: 'Sarsıntı bitince', yap: 'Elektrik, gaz ve suyu kapat. Ayakkabı giy, eldiven al. Yangın ve gaz kokusu kontrol et.', yapma: 'Çakmak/ kibrit yakma; elektrik düğmelerine dokunma.' },
    { asama: 'Tahliye', yap: 'Merdivenle, sakin ve hızlı çık. Açık alana git. Bina hasarlıysa geri dönme.', yapma: 'Asansör kullanma; eşya toplamak için oyalanma.' },
    { asama: 'İlk saatler', yap: 'Radyo ve resmî açıklamaları takip et. Aile buluşma noktasına git. Telefonu kısa tut.', yapma: 'Şehirler arası gereksiz arama; söylenti yayma.' },
    { asama: '72 saat', yap: 'Su, gıda ve ilaçları kontrollü kullan. Enkazda ses/ıslıkla konum bildir. Yardım ekiplerine yer aç.', yapma: 'Enkaza izinsiz girme; ağır ekipmanı kendin kullanma.' },
  ],
  note: 'Deprem çantası ve aile planı, deprem anında değil önceden hazırlanır. Buluşma noktasını ve dışarıdaki iletişim kişisini tüm aile bireyleri ezbere bilmelidir.',
}

export default {
  lead:
    'Ateş yakmaktan barınak kurmaya, düğümlerden su arıtmaya, bıçak bakımından pusula okumaya ve 72 saatlik deprem protokolüne kadar sahada işe yarayan bilgiler.',
  blocks: [
    {
      type: 'stats',
      items: [
        { value: '3', label: 'ana bölüm' },
        { value: '6', label: 'temel düğüm' },
        { value: '4', label: 'su arıtma yöntemi' },
        { value: '72', label: 'saat kritik pencere' },
      ],
    },
    {
      type: 'cards',
      title: 'Öncelik sırası',
      intro: 'Hayatta kalma öncelikleri sabittir: barınak ve ısı, su, ateş, işaret. Sıralamayı bozan panik, enerjiyi tüketir.',
      columns: 4,
      items: [
        { index: '01', icon: 'Tent', title: 'Barınak', body: 'Rüzgâr, yağmur ve toprak neminden korun.' },
        { index: '02', icon: 'Droplets', title: 'Su', body: 'Yetişkin günde 2–3 litre; sıcakta daha fazla.' },
        { index: '03', icon: 'Flame', title: 'Ateş', body: 'Isı, su kaynatma, işaret ve moral.' },
        { index: '04', icon: 'Radar', title: 'İşaret', body: 'Islık, duman, parlak yüzey, yer işareti.' },
      ],
    },
    safety,
    {
      type: 'tabs',
      title: 'Bushcraft · Kamp · Acil durum',
      tabs: [
        {
          label: 'Bushcraft',
          icon: 'Flame',
          blocks: [ates, barinak, dugumler, su],
        },
        kamp,
        {
          label: 'Acil Durum',
          icon: 'ShieldAlert',
          blocks: [depremProtokol, deprem],
        },
      ],
    },
    {
      type: 'callout',
      tone: 'info',
      title: 'Doğada iz bırakma',
      body: 'Kamp yaptığın yeri geldiğinden daha iyi bırak. Ateş çukurını kapat, çöpünü taşı, canlı ağaç kesme, yaban hayatını besleme. Doğa bir sahne değil, evdir.',
    },
    {
      type: 'gallery',
      title: 'Saha ekipmanı',
      intro: 'Pusula, sırt çantası ve kamp malzemeleri; gerçek saha koşullarından.',
      items: [
        { slug: 'pusula', caption: 'Pusula', note: 'Manyetik kuzey ve harita yönü.' },
        { slug: 'sirt-cantasi', caption: 'Sırt çantası', note: 'Ağırlık dağılımı ve taşıma konforu.' },
        { slug: 'cadir', caption: 'Çadır', note: 'Rüzgâr ve yağmurdan korunma.' },
        { slug: 'kamp-atesi', caption: 'Kamp ateşi', note: 'Isı, su kaynatma ve moral.', wide: true },
      ],
    },
  ],
}
