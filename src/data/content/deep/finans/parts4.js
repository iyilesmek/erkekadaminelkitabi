export const finansParts4 = [
  {
    id: 'nakit-akisi',
    title: 'Nakit Akışı ve Acil Fon',
    kicker: 'Gelir · Gider · Likidite',
    intro:
      'Kâr muhasebedir, nakit hayattır. Nakit akışını göremeyen, kârlı olsa bile zorlanır.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Nakit akışı, belirli bir dönemde giren ve çıkan paranın hareketidir. Gelir ile gider arasındaki fark, net nakit akışını verir. Pozitif akış, birikim ve yatırım imkânı; negatif akış, borç ve stres demektir. Aylık takip, finansal sağlığın temelidir.',
          'Acil durum fonu, 3-6 aylık zorunlu gideri karşılayacak likit birikimdir. Amaç, beklenmeyen bir olayda (iş kaybı, sağlık, tamir) borçlanmadan veya panik satışı yapmadan dayanmaktır. Bu fon, yatırımdan önce kurulmalıdır.',
          'Acil fonun yeri, erişilebilir ama harcanması zor bir hesap olmalıdır. Vadeli mevduat, para piyasası fonu veya kısa vadeli devlet tahvili; düşük risk ve yüksek likidite. Hisse senedi veya kripto, acil fon için uygun değildir; kriz anında değer kaybedebilir.',
          'Gelir çeşitliliği, nakit akışını dayanıklı kılar. Tek gelir kaynağı, tek nokta arızasıdır. Yan gelir, kira geliri, temettü veya serbest iş; farklı kaynaklar riski dağıtır. Ancak çeşitlendirme, odak kaybına dönüşmemelidir; önce ana gelir güçlendirilir.',
          'Nakit akışı planlaması, büyük harcamaları önceden görür. Yıllık sigorta, vergi, tatil ve bakım gibi düzensiz giderler, aylık bütçeye bölünerek biriktirilir. Bu "sinking fund" yöntemi, büyük ödemelerde sürprizi önler. Küçük aylık katkı, büyük şoku engeller.',
        ],
      },
      {
        type: 'table',
        title: 'Acil fon',
        columns: [
          { key: 'profil', label: 'Profil' },
          { key: 'ay', label: 'Hedef' },
          { key: 'yer', label: 'Nerede' },
        ],
        rows: [
          { profil: 'Tek gelir, çocuklu', ay: '6-12 ay', yer: 'Mevduat/PPF' },
          { profil: 'Çift gelir', ay: '3-6 ay', yer: 'Mevduat/PPF' },
          { profil: 'Serbest çalışan', ay: '6-12 ay', yer: 'Mevduat/PPF' },
          { profil: 'Emekli', ay: '12 ay+', yer: 'Düşük riskli' },
        ],
        note: 'Acil fon, yatırımdan önce gelir; düşük risk ve yüksek likidite.',
      },
    ],
  },

  {
    id: 'butce-yontemleri',
    title: 'Bütçe Yöntemleri',
    kicker: '50/30/20 · Sıfır tabanlı · Zarf',
    intro:
      'Bütçe, kısıtlama değil, paranın nereye gittiğini bilmektir. Yöntem, kişiliğe göre seçilir.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          '50/30/20 kuralı: gelirin yüzde 50\'si zorunlu giderler, yüzde 30\'u istekler, yüzde 20\'si birikim ve borç. Basit ve esnektir; yeni başlayanlar için idealdir. Ancak yüksek kira veya düşük gelirde oranlar uyarlanmalıdır. Kural, bir çerçevedir; dogma değil.',
          'Sıfır tabanlı bütçe, her kuruşa bir görev verir: gelir − gider = 0. Her kalem planlanır; kalan para, birikime veya borca yönlendirilir. Daha titiz ve kontrollü; ancak düzenli takip gerektirir. Detay sevenler için uygundur.',
          'Zarf yöntemi, nakit harcamayı kategorilere ayırır. Her kategori için bir zarf; zarf bitince harcama biter. Dürtüsel harcamayı fiziksel olarak sınırlar. Dijital çağda, ayrı hesaplar veya ön ödemeli kartlarla uygulanabilir.',
          'Önce kendine öde: gelir gelir gelmez birikim payı ayrılır; kalanla yaşanır. Bu, "ay sonunda kalanı biriktiririm" yaklaşımından çok daha etkilidir. Otomatik talimat, iradeyi devre dışı bırakır. Birikim, bir harcama kalemi gibi planlanır.',
          'Bütçe, aylık gözden geçirilir. Harcama kategorileri, gerçek hayatla uyumlu olmalı; çok sıkı bütçe, kısa sürede bozulur. Esneklik payı (yüzde 5-10) bırakmak, sürdürülebilirliği artırır. Amaç, mükemmel tablo değil, farkındalık ve kontrol.',
        ],
      },
      {
        type: 'cards',
        title: 'Dört yöntem',
        columns: 2,
        items: [
          { icon: 'Percent', title: '50/30/20', body: 'Basit çerçeve. Yeni başlayan için.' },
          { icon: 'Calculator', title: 'Sıfır tabanlı', body: 'Her kuruşa görev. Titiz takip.' },
          { icon: 'Wallet', title: 'Zarf', body: 'Nakit kategori. Dürtüyü sınırlar.' },
          { icon: 'RotateCcw', title: 'Önce kendine', body: 'Gelir gelmez birikim. Otomatik.' },
        ],
      },
    ],
  },

  {
    id: 'kredi-notu',
    title: 'Kredi Notu ve Borçlanma Maliyeti',
    kicker: 'Skor · Faiz · Davranış',
    intro:
      'Kredi notu, finansal itibarının sayısal hâlidir. İyi not, daha ucuz borç demektir.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Kredi notu, geçmiş borç ödeme davranışına dayanır. Zamanında ödeme, düşük kullanım oranı, uzun geçmiş ve çeşitlilik; notu yükseltir. Gecikme, yüksek kart borcu ve sık başvuru; notu düşürür. Not, bir anlık değil, birikimli bir göstergedir.',
          'Kredi kartı kullanım oranı, limitin ne kadarını kullandığındır. Yüzde 30\'un altında tutmak, notu korur. Limit artırmak, oranı düşürebilir ama harcamayı artırma riski taşır. Kartı kapatmak, geçmişi kısaltabilir; dikkatli karar gerekir.',
          'Borçlanma maliyeti, faiz + masraf + sigorta + vergiden oluşur. Efektif yıllık maliyet, karşılaştırma için doğru ölçüdür. "Aylık yüzde 2" ifadesi, yıllık bileşikte çok daha yüksek bir maliyete dönüşebilir. Küçük farklar, uzun vadede büyük yük olur.',
          'Erken ödeme ve yapılandırma, borç yönetiminin araçlarıdır. Erken kapama cezası, tasarruf edilen faizden küçükse mantıklıdır. Yapılandırma, aylık taksiti düşürür ama toplam maliyeti artırabilir. Her seçenek, toplam maliyet üzerinden değerlendirilmelidir.',
          'Borç, bir araçtır; kötü veya iyi değildir. Üretken borç (eğitim, iş, konut) değer üretebilir; tüketim borcu (tatil, lüks) getiri sağlamaz. Borcun amacı ve maliyeti, kararın temelidir. Borç, gelecekteki geliri bugünden harcamaktır; bu, bilinçli bir tercih olmalı.',
        ],
      },
      {
        type: 'table',
        title: 'Notu etkileyenler',
        columns: [
          { key: 'faktor', label: 'Faktör' },
          { key: 'etki', label: 'Etki' },
          { key: 'oneri', label: 'Öneri' },
        ],
        rows: [
          { faktor: 'Ödeme', etki: 'Yüksek', oneri: 'Zamanında öde' },
          { faktor: 'Kullanım oranı', etki: 'Yüksek', oneri: 'Yüzde 30 altı' },
          { faktor: 'Geçmiş', etki: 'Orta', oneri: 'Hesabı kapatma' },
          { faktor: 'Başvuru', etki: 'Düşük', oneri: 'Sık başvurma' },
        ],
        note: 'İyi not, daha ucuz borç; davranış, nottan önce gelir.',
      },
    ],
  },

  {
    id: 'enflasyon-sepeti',
    title: 'Kişisel Enflasyon',
    kicker: 'Sepet · Ağırlık · Gerçeklik',
    intro:
      'Resmî enflasyon ortalamadır; senin enflasyonun harcama sepetine bağlıdır.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'TÜFE, ortalama bir tüketim sepetini ölçer. Senin sepetin farklı olabilir: kira, eğitim, sağlık, gıda ağırlıkları değişir. Örneğin kiracı bir aile, konut fiyatlarındaki artışı daha çok hisseder. Kişisel enflasyon, resmî rakamdan sapabilir.',
          'Kişisel enflasyonu hesaplamak için ana harcama kalemlerini ve bunların aylık tutarını bilmek gerekir. Her kalemin fiyat değişimi, ağırlığıyla çarpılır. Bu, yaklaşık bir hesap verir. Amaç, resmî rakamı çürütmek değil, kendi gerçeğini görmektir.',
          'Yüksek kişisel enflasyon, reel getiri hesabını değiştirir. Yüzde 40 nominal getiri, yüzde 60 kişisel enflasyonda reel kayıptır. Bu yüzden yatırım kararları, kişisel enflasyonla değerlendirilmelidir. Ortalama, senin hayatını yansıtmaz.',
          'Harcama sepetini değiştirmek, enflasyon etkisini azaltabilir. Daha ucuz alternatifler, ikinci el, toplu alım, abonelik iptali; kişisel enflasyonu düşürür. Ancak yaşam kalitesini feda etmeden yapılmalıdır. Amaç, tasarruf değil, verimlilik.',
          'Uzun vadeli planlarda, enflasyon varsayımı muhafazakâr olmalıdır. Düşük enflasyon varsayımı, emeklilik ve yatırım hedeflerini iyimser gösterir. Gerçekçi veya hafif kötümser varsayım, daha güvenli bir plan üretir. Sürprizlere yer bırakmak, finansal dayanıklılıktır.',
        ],
      },
      {
        type: 'cards',
        title: 'Dört kalem',
        columns: 2,
        items: [
          { icon: 'Home', title: 'Kira', body: 'Kiracı için en büyük etki.' },
          { icon: 'Utensils', title: 'Gıda', body: 'Sık alım, hızlı hissedilir.' },
          { icon: 'GraduationCap', title: 'Eğitim', body: 'Yüksek artış, uzun vadeli.' },
          { icon: 'HeartPulse', title: 'Sağlık', body: 'Yaşla artan ağırlık.' },
        ],
      },
    ],
  },

  {
    id: 'temettu-tahvil',
    title: 'Temettü ve Tahvil',
    kicker: 'Getiri · Risk · Vade',
    intro:
      'Temettü, şirketin kâr paylaşımı; tahvil, borç verme. İkisi farklı getiri mantığı sunar.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Temettü, şirketin kârının bir kısmını ortaklara dağıtmasıdır. Temettü verimi (temettü / fiyat), yüksek görünebilir ama sürdürülebilirlik önemlidir. Şirket, kârının tamamını dağıtıyorsa, büyümeye yatırım yapmıyor olabilir. Temettü, toplam getirinin yalnızca bir parçasıdır.',
          'Temettü tuzağı: çok yüksek verim, genellikle düşen fiyat veya sürdürülemez ödeme anlamına gelir. Şirketin nakit akışı, borcu ve sektörü kontrol edilmelidir. Yüksek verim, her zaman iyi değildir; riskin fiyatı olabilir.',
          'Tahvil, devlet veya şirkete borç vermektir. Getiri, kupon faizi ve vade sonu anapara ödemesidir. Tahvil fiyatı ile faiz ters hareket eder: faiz yükselirse, mevcut tahvilin fiyatı düşer. Vade uzadıkça, faiz değişimine duyarlılık artar (duration).',
          'Kredi riski, tahvilin en önemli riskidir. Devlet tahvili genellikle düşük risklidir; şirket tahvili, şirketin ödeme gücüne bağlıdır. Yüksek getiri, genellikle yüksek kredi riski demektir. Getiri ile risk, aynı madalyonun iki yüzüdür.',
          'Portföyde tahvil, denge ve likidite sağlar. Hisse dalgalanırken tahvil daha istikrarlı olabilir; ancak faiz riski vardır. Vade ve kredi kalitesi, tahvil seçiminde belirleyicidir. Kısa vadeli, düşük riskli tahviller, acil fon için uygundur.',
        ],
      },
      {
        type: 'table',
        title: 'Getiri kaynakları',
        columns: [
          { key: 'arac', label: 'Araç' },
          { key: 'getiri', label: 'Getiri' },
          { key: 'risk', label: 'Ana risk' },
        ],
        rows: [
          { arac: 'Hisse', getiri: 'Fiyat + temettü', risk: 'Oynaklık' },
          { arac: 'Temettü hissesi', getiri: 'Temettü + fiyat', risk: 'Ödeme sürdürülebilirliği' },
          { arac: 'Devlet tahvili', getiri: 'Kupon', risk: 'Faiz, enflasyon' },
          { arac: 'Şirket tahvili', getiri: 'Kupon', risk: 'Kredi' },
        ],
        note: 'Yüksek getiri, çoğu zaman yüksek riskin fiyatıdır.',
      },
    ],
  },

  {
    id: 'portfoy-cesitlendirme',
    title: 'Çeşitlendirme ve Korelasyon',
    kicker: 'Varlık · Korelasyon · Denge',
    intro:
      'Çeşitlendirme, çok sayıda varlık değil, birbiriyle düşük korelasyonlu varlıklardır.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Korelasyon, iki varlığın birlikte hareket etme derecesidir. +1 tam aynı yönde, 0 ilişkisiz, −1 ters yönde. Aynı sektörden on hisse, gerçek çeşitlendirme değildir; hepsi birlikte düşer. Farklı varlık sınıfları, farklı coğrafyalar ve sektörler, gerçek çeşitlendirme sağlar.',
          'Varlık sınıfları: hisse, tahvil, altın, emtia, gayrimenkul, nakit. Her biri farklı ekonomik koşullarda farklı davranır. Enflasyonda altın ve emtia, deflasyonda tahvil, büyümede hisse öne çıkabilir. Tek bir senaryoya bahis yapmak, çeşitlendirmeyi ortadan kaldırır.',
          'Coğrafi çeşitlendirme, ülke riskini dağıtır. Tek ülke ekonomisi, siyasi risk ve kur riski taşır. Gelişmiş ve gelişmekte olan piyasalar, farklı büyüme ve risk profilleri sunar. Ancak küresel krizlerde korelasyon artabilir; çeşitlendirme, her zaman korumaz.',
          'Zamanla çeşitlendirme (dollar-cost averaging), düzenli alımla ortalama maliyet oluşturur. Piyasa zamanlaması yerine, disiplinli alım. Ancak bu, tek seferlik yatırımdan her zaman üstün değildir; psikolojik kolaylık sağlar. Amaç, dalgalanmayı yönetmek, ortadan kaldırmak değil.',
          'Yeniden dengeleme, hedef ağırlıklara dönmektir. Yükselen varlıktan satıp, düşenden almak; duygusal olarak zor ama riski kontrol eder. Takvim veya eşik yöntemiyle yapılır. Çeşitlendirme, bir kez kurulup unutulan bir şey değil, sürdürülen bir disiplindir.',
        ],
      },
      {
        type: 'cards',
        title: 'Dört boyut',
        columns: 2,
        items: [
          { icon: 'Layers', title: 'Varlık', body: 'Hisse, tahvil, altın, emtia. Farklı davranış.' },
          { icon: 'Globe2', title: 'Coğrafya', body: 'Ülke riskini dağıt. Gelişmiş + gelişmekte.' },
          { icon: 'Building2', title: 'Sektör', body: 'Aynı sektör = çeşitlendirme değil.' },
          { icon: 'RotateCcw', title: 'Denge', body: 'Yeniden dengeleme. Disiplin.' },
        ],
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'Kriz korelasyonu',
        body:
          'Kriz anlarında varlıklar birlikte düşebilir; korelasyon artar. Çeşitlendirme, normal zamanlarda riski dağıtır ama her krizi önlemez. Bu yüzden nakit tamponu ve acil fon, portföyün ayrılmaz parçasıdır. Çeşitlendirme, sigortanın yerini tutmaz.',
      },
    ],
  },

  {
    id: 'finansal-okuryazarlik',
    title: 'Finansal Okuryazarlık',
    kicker: 'Temel · Tuzak · Kaynak',
    intro:
      'Finansal okuryazarlık, formül ezberi değil, doğru soruları sorma becerisidir.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Temel kavramlar: faiz, enflasyon, risk, getiri, likidite, vade. Bu altı kavram, çoğu finansal kararın temelidir. Faiz, paranın zaman değeri; enflasyon, satın alma gücü kaybı; risk, belirsizlik; getiri, kazanç; likidite, nakde dönüş hızı; vade, süre. Bunları anlamak, dolandırıcılığa karşı da koruma sağlar.',
          'Finansal tuzaklar: yüksek getiri vaadi, "garantili" kazanç, acele karar, şeffaf olmayan ücretler. Gerçek yatırım, risk içerir; garanti edilen yüksek getiri, genellikle dolandırıcılıktır. "Bu fırsat kaçmaz" baskısı, düşünme süresini kısaltmayı amaçlar.',
          'Kaynak seçimi: güvenilir, bağımsız ve güncel bilgi. Sosyal medya "yatırım tavsiyesi", genellikle çıkar çatışması içerir. Resmî kurumlar, akademik kaynaklar ve deneyimli danışmanlar daha güvenilirdir. Ancak hiçbir kaynak, kişisel durumun yerini tutmaz.',
          'Kendi kararını vermek, danışmanlık almakla çelişmez. İyi danışman, kararı senin adına vermez; seçenekleri ve riskleri açıklar. Komisyon bazlı satış ile ücret bazlı danışmanlık farklıdır. Çıkar çatışmasını sormak, sağlıklı bir alışkanlıktır.',
          'Finansal eğitim, sürekli bir süreçtir. Piyasalar, vergiler ve ürünler değişir; öğrenme bitmez. Ancak temel ilkeler (risk-getiri dengesi, çeşitlendirme, maliyet disiplini) kalıcıdır. Okuryazarlık, karmaşıklıkta değil, sadelikte ve tutarlılıkta yatar.',
        ],
      },
      {
        type: 'table',
        title: 'Altı kavram',
        columns: [
          { key: 'kavram', label: 'Kavram' },
          { key: 'soru', label: 'Sorulacak soru' },
        ],
        rows: [
          { kavram: 'Faiz', soru: 'Paranın zaman değeri ne?' },
          { kavram: 'Enflasyon', soru: 'Reel getiri ne?' },
          { kavram: 'Risk', soru: 'Ne kaybedebilirim?' },
          { kavram: 'Getiri', soru: 'Nereden geliyor?' },
          { kavram: 'Likidite', soru: 'Ne zaman nakde çevrilir?' },
          { kavram: 'Vade', soru: 'Ne kadar süre bağlı?' },
        ],
        note: 'Doğru soru, yanlış cevaptan daha değerlidir.',
      },
    ],
  },
]
