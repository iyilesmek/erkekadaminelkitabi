export const dogaParts2 = [
  {
    id: 'ates-ileri',
    title: 'Ateş: Yakıt, Hava, Isı',
    kicker: 'Kav · Çıra · Yöntem',
    intro:
      'Ateş üç şey ister: yakıt, oksijen, ısı. Başarısızlık genellikle ıslak yakıttan ya da hava almamasından kaynaklanır.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Yakıt katmanlı olmalıdır: kav (pamuk, huş kabuğu, kuru ot), çıra (kalem kalınlığında dallar) ve yakıt (orta/kalın odun). Katman sırası bozulursa ateş ya tutuşmaz ya da söner.',
          'Kav, kuru ve ince lifli olmalıdır. Nemli kav, kıvılcımı tutmaz. Evde hazırlanan pamuk-vazelin karışımı, suya dayanıklı ve güvenilir bir kavdır.',
          'Çıra, kav ile yakıt arasındaki köprüdür. Çok kalın çıra, ateşi boğar; çok ince çıra, çabuk yanıp biter. Doğru çıra, kavdaki alevi kalın odunda taşıyacak kadar kalın olmalıdır.',
          'Ateşin hava alması şarttır. Çıraları çadır biçiminde dizmek, alevin oksijene ulaşmasını sağlar. Sık dizilmiş odun, alevi boğar. Ateşi körüklemek, alevin sönmesini değil, güçlenmesini sağlar.',
          'Söndürme de yakma kadar önemlidir. Ateşi suyla söndür, külü karıştır, tekrar su ekle. Sadece üstünü kapatmak, için için yanmaya ve orman yangınına yol açabilir.',
        ],
      },
      {
        type: 'table',
        title: 'Yakıt katmanları',
        columns: [
          { key: 'katman', label: 'Katman' },
          { key: 'ornek', label: 'Örnek' },
          { key: 'islev', label: 'İşlev' },
        ],
        rows: [
          { katman: 'Kav', ornek: 'Pamuk, huş kabuğu', islev: 'Kıvılcımı tutuşturur' },
          { katman: 'Çıra', ornek: 'İnce dallar', islev: 'Alevi büyütür' },
          { katman: 'Yakıt', ornek: 'Orta/kalın odun', islev: 'Ateşi sürdürür' },
        ],
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'Orman yangını riski',
        body:
          'Kuru ve rüzgârlı havada ateş yakma. Ateşi asla gözetimsiz bırakma. Yakmadan önce çevredeki kuru otu temizle, yanında su bulundur, rüzgâr yönünü kontrol et. Bazı bölgelerde ateş yakmak yasaktır; kurallara uy.',
      },
    ],
  },

  {
    id: 'barinak-ileri',
    title: 'Barınak: Isı Kaybını Durdurmak',
    kicker: 'Yalıtım · Rüzgâr · Zemin',
    intro:
      'Barınak ısı üretmez; ısı kaybını yavaşlatır. Bu yüzden yalıtım, çatıdan önce gelir.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Isı kaybı üç yoldan olur: iletim (zemine temas), taşınım (rüzgâr) ve ışınım. Barınak, bu üçünü de kesmelidir. Zemine doğrudan yatmak, vücut ısısını en hızlı kaybetme yoludur.',
          'Yalıtım kalınlığı belirleyicidir. Kuru yaprak, çam dalı veya mat; en az 20–30 cm kalınlıkta olmalıdır. İnce yalıtım, barınak değil, tuzaktır.',
          'Rüzgâr, barınağın girişini ters yöne çevirmekle kesilir. Girişi rüzgâra bakan barınak, içerideki ısıyı sürekli söndürür. Gerekirse girişin önüne ek bir örtü konur.',
          'Çatı, yağmuru ve çiyi kesmelidir. Tarp, geniş yaprak veya dal örtüsü; suyun yüzeye nüfuz etmesini engeller. Su geçiren barınak, yalıtımı da bozar.',
          'Barınak yeri seçimi kritiktir. Dere yatağı (ani su), ölü ağaç altı (düşme) ve dik yamaç (kaya düşmesi) risklidir. Düz, korunmuş ve kuru bir zemin tercih edilir.',
        ],
      },
      {
        type: 'cards',
        title: 'Dört kural',
        columns: 2,
        items: [
          { icon: 'Layers', title: 'Yalıtım', body: 'En az 20–30 cm kuru malzeme. Zemin, çatıdan önce gelir.' },
          { icon: 'Wind', title: 'Rüzgâr', body: 'Girişi rüzgâra ters çevir. Önünü kapat.' },
          { icon: 'Droplets', title: 'Su', body: 'Çatı su geçirmez olmalı. Dere yatağından uzak dur.' },
          { icon: 'MapPin', title: 'Yer', body: 'Düz, kuru, ölü ağaçtan uzak. Kaya düşmesi riskini kontrol et.' },
        ],
      },
    ],
  },

  {
    id: 'dugum-uygulama',
    title: 'Düğümler: Hangi İşe Hangi Düğüm',
    kicker: 'Halka · Gergi · Bağlama',
    intro:
      'Düğüm ezberi değil, işlev bilgisi önemlidir. Doğru düğüm, doğru işte kullanılır.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Sabit halka için bowline kullanılır. Yük altında sıkışmaz, kurtarma ve bağlama için idealdir. Halka çapı, kullanım amacına göre ayarlanır.',
          'Gergi ayarı için taut-line hitch kullanılır. Çadır ve tarp iplerinde gerginliği ayarlamak gerekir; bu düğüm, ip gerildikçe kilitlenir, gevşetince kayar.',
          'Hızlı bağlama için clove hitch kullanılır. Direk veya kazığa hızlıca bağlanır; ancak yük değişkense gevşeyebilir. Kalıcı bağ için ek yarım kazık gerekir.',
          'İki ipi birleştirmek için sheet bend kullanılır. Farklı kalınlıktaki ipler için çift sheet bend daha güvenlidir. Islak halat ve ağ tamirinde işe yarar.',
          'Kurtarma ve tırmanışta prusik kullanılır. Ana halat üzerinde kayar, yük binince kilitlenir. Doğru ip çapı ve sarım sayısı kritiktir; yanlış kullanım tehlikelidir.',
        ],
      },
      {
        type: 'table',
        title: 'İşlev → düğüm',
        columns: [
          { key: 'islev', label: 'İşlev' },
          { key: 'dugum', label: 'Düğüm' },
          { key: 'not', label: 'Not' },
        ],
        rows: [
          { islev: 'Sabit halka', dugum: 'Bowline', not: 'Yük altında sıkışmaz' },
          { islev: 'Gergi ayarı', dugum: 'Taut-line hitch', not: 'Çadır/tarp' },
          { islev: 'Hızlı bağlama', dugum: 'Clove hitch', not: 'Yük değişkense kontrol et' },
          { islev: 'İki ip birleştirme', dugum: 'Sheet bend', not: 'Farklı kalınlık' },
          { islev: 'Kurtarma', dugum: 'Prusik', not: 'Doğru çap şart' },
        ],
      },
    ],
  },

  {
    id: 'su-ve-hijyen',
    title: 'Su, Arıtma ve Hijyen',
    kicker: 'Kaynatma · Filtre · Kimyasal',
    intro:
      'Doğada su, berrak olsa bile patojen içerebilir. Tek yöntem yeterli değildir; mümkünse iki yöntem birleştirilir.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Kaynatma en güvenilir yöntemdir. Suyu 1 dakika kaynatmak (2.000 m üzerinde 3 dakika) bakteri, virüs ve parazitlerin büyük kısmını etkisizleştirir. Bulanık suyu önce bezle süz.',
          'Filtreler, 0,1–0,2 mikron gözenekle bakteri ve protozoaları tutar; virüsleri tutmaz. Bu yüzden filtre sonrası kaynatma veya kimyasal arıtma önerilir.',
          'Kimyasal arıtma (klor, klor dioksit) virüsleri de etkisizleştirir; ancak bulanık suda etkinliği düşer. Talimat süresine uy; genellikle 30 dakika beklenir.',
          'Hijyen, su kadar önemlidir. Elleri sabunla yıkamak, yemek kaplarını temiz tutmak ve çöpü taşımak; hastalık riskini azaltır. Doğada hijyen, sağlığın temelidir.',
          'Su kaynağı seçimi de kritiktir. Akarsu, göl ve dere suyu; hayvan dışkısıyla kirlenmiş olabilir. Kaynak suyu (memba) genellikle daha güvenlidir ama yine de arıtılmalıdır.',
        ],
      },
      {
        type: 'cards',
        title: 'Dört yöntem',
        columns: 2,
        items: [
          { icon: 'Flame', title: 'Kaynatma', body: '1 dk (yüksekte 3 dk). En güvenilir.' },
          { icon: 'Filter', title: 'Filtre', body: '0,1–0,2 mikron. Virüs için ek yöntem.' },
          { icon: 'Droplets', title: 'Kimyasal', body: 'Klor/klor dioksit. Süreye uy.' },
          { icon: 'Sun', title: 'SODIS', body: 'Yedek yöntem. Bulanık suda etkisiz.' },
        ],
      },
    ],
  },

  {
    id: 'deprem-hazirlik',
    title: 'Deprem: Hazırlık, An ve Sonrası',
    kicker: 'Çök · Kapan · Tutun',
    intro:
      'Depremde hayatta kalmak, sarsıntı anında değil, önceden yapılan hazırlıkla belirlenir.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Hazırlık, çanta ve planla başlar. 72 saatlik acil çanta; su, gıda, ilaç, el feneri, radyo, belge ve battaniye içermelidir. Çanta, çıkışa yakın ve kolay taşınır yerde tutulur.',
          'Aile buluşma noktası ve dışarıdaki iletişim kişisi önceden belirlenmelidir. Sarsıntı anında telefon hatları tıkanır; kısa mesaj ve önceden planlanmış buluşma noktası daha güvenilirdir.',
          'Sarsıntı anında “çök, kapan, tutun” uygulanır. Sağlam bir masanın yanına çök, başını ve boynunu koru, tutun. Merdivene veya asansöre koşma; pencereden atlama.',
          'Sarsıntı bitince elektrik, gaz ve suyu kapat. Ayakkabı giy, eldiven al. Yangın ve gaz kokusu kontrol et. Çakmak veya kibrit yakma.',
          'Tahliyede merdiven kullan, asansör kullanma. Açık alana git. Bina hasarlıysa geri dönme. İlk saatlerde radyo ve resmî açıklamaları takip et, söylenti yayma.',
        ],
      },
      {
        type: 'table',
        title: 'Deprem protokolü',
        columns: [
          { key: 'asama', label: 'Aşama' },
          { key: 'yap', label: 'Yap' },
          { key: 'yapma', label: 'Yapma' },
        ],
        rows: [
          { asama: 'Sarsıntı', yap: 'Çök, kapan, tutun', yapma: 'Asansör/merdivene koşma' },
          { asama: 'Sarsıntı sonrası', yap: 'Elektrik/gaz/suyu kapat', yapma: 'Ateş yakma' },
          { asama: 'Tahliye', yap: 'Merdivenle açık alana', yapma: 'Asansör kullanma' },
          { asama: 'İlk saatler', yap: 'Radyo, resmî açıklama', yapma: 'Söylenti yayma' },
        ],
      },
      {
        type: 'callout',
        tone: 'warning',
        title: '72 saat',
        body:
          'Deprem sonrası ilk 72 saat, yardımın ulaşmadığı kritik dönemdir. Çanta, su ve plan bu dönem için hazırlanır. Çantayı altı ayda bir kontrol et; gıda ve ilaçların tarihini yenile.',
      },
    ],
  },
]
