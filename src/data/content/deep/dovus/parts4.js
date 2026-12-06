export const swordsParts4 = [
  {
    id: 'kurallar-karsilastirma',
    title: 'Kurallar: Beş Branşın Sınırları',
    kicker: 'Puanlama · Yasaklar · Süre',
    intro:
      'Teknik, kurallarla anlam kazanır. Aynı yumruk bir branşta puan, diğerinde ihlaldir. Kuralları bilmeden maç okunamaz.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Boks, yalnızca belden yukarı yumruğa izin verir. Tekme, dirsek, diz ve tutma yoktur. Maç, 3 dakikalık rauntlardan oluşur; puanlama temiz isabet, ring kontrolü ve agresiflik üzerinden yapılır. Klinç kısa sürelidir ve hakem ayırır.',
          'Kickboks kuralları ekole göre değişir. Full contact’ta belden yukarı tekme serbest, düşük tekme yasaktır. Low kick’te bacak tekmeleri serbesttir. K-1’de diz serbest, klinç süresi kısıtlıdır. Dirsek genellikle yasaktır.',
          'Muay Thai’de sekiz uzuv da serbesttir: yumruk, tekme, diz, dirsek. Klinç serbesttir ve maçın parçasıdır. Ancak güreş, eklem kilidi ve yere indirme yasaktır. Geleneksel müzik (sarama) ritmi belirler.',
          'Tekvando WT’de yumruk yalnızca gövdeye ve sınırlıdır; asıl puan tekmelerdedir. Elektronik koruyucu, temas basıncını ölçer. ITF’te yumruk ve tekme daha dengeli, kalıp (tul) ve kırma ayrı disiplinlerdir.',
          'MMA’de vuruş, güreş ve yer oyunu serbesttir. Yasaklar nettir: göz çıkarma, kasık darbesi, küçük eklem kilidi, kafaya diz (yerdeki rakip), ense ve omurga darbesi. Rauntlar 5 dakika, şampiyonluk maçları 5 raunttur.',
        ],
      },
      {
        type: 'table',
        title: 'Kural karşılaştırması',
        columns: [
          { key: 'branc', label: 'Branş' },
          { key: 'serbest', label: 'Serbest' },
          { key: 'yasak', label: 'Yasak' },
          { key: 'sure', label: 'Raunt' },
        ],
        rows: [
          { branc: 'Boks', serbest: 'Yumruk (belden yukarı)', yasak: 'Tekme, dirsek, diz, tutma', sure: '3 dk' },
          { branc: 'Kickboks', serbest: 'Yumruk + tekme (ekole göre)', yasak: 'Dirsek, güreş, klinç (K-1 süreli)', sure: '3 dk' },
          { branc: 'Muay Thai', serbest: 'Sekiz uzuv + klinç', yasak: 'Güreş, eklem kilidi, yere indirme', sure: '3 dk' },
          { branc: 'Tekvando', serbest: 'Tekme (baskın), sınırlı yumruk', yasak: 'Tutma, yer oyunu, dirsek', sure: '2 dk' },
          { branc: 'MMA', serbest: 'Vuruş + güreş + yer', yasak: 'Göz, kasık, küçük eklem, ense', sure: '5 dk' },
        ],
        note: 'Süre ve puanlama kuralları organizasyona göre değişebilir; maç öncesi güncel kural kitapçığı okunmalıdır.',
      },
      {
        type: 'cards',
        title: 'Kuralları bilmenin faydası',
        columns: 2,
        items: [
          { icon: 'Eye', title: 'Maç okuma', body: 'Hangi teknik puan getirir, hangisi risklidir? Kuralları bilen, maçı daha iyi okur.' },
          { icon: 'Target', title: 'Antrenman önceliği', body: 'Puan getiren tekniklere daha çok çalışılır. Kural, antrenmanı şekillendirir.' },
          { icon: 'Shield', title: 'Sakatlık riski', body: 'Yasak hareketler, sparringde de sınırlanır. Kural, güvenliği de belirler.' },
          { icon: 'Scale', title: 'Hakem kararı', body: 'Puanlama mantığını bilmek, ring içi stratejiyi ve köşe taktiğini belirler.' },
        ],
      },
    ],
  },

  {
    id: 'tarti-yonetimi',
    title: 'Sıklet ve Tartı Yönetimi',
    kicker: 'Su kaybı · Performans · Güvenlik',
    intro:
      'Tartı, dövüşün görünmez rakibidir. Yanlış kilo yönetimi, ringe çıkmadan maçı kaybettirir.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Sıklet, adil rekabet için vardır: benzer vücut kütlesindeki dövüşçüler karşılaşır. Ancak dövüşçüler genellikle maç öncesi kilo düşürür, maç günü tekrar su alır. Bu döngü, dikkatli yönetilmezse tehlikelidir.',
          'Su kaybı, en hızlı kilo düşürme yoludur; ama en riskli olanıdır. Vücut ağırlığının %5’inden fazla su kaybı, güç ve dayanıklılığı belirgin biçimde düşürür. %8’in üzeri, sağlık riski taşır.',
          'Doğru yaklaşım, kademeli ve uzun vadeli kilo yönetimidir. Kamp boyunca kontrollü açık, son haftalarda küçük su manipülasyonu. Ani ve aşırı yöntemler (sauna, su kısıtlaması, tuz kürleri) performansı bozar.',
          'Tartı sonrası toparlanma kritiktir. Elektrolit, sıvı ve karbonhidrat takviyesi, maç günü performansını belirler. Tartıdan sonra aşırı yemek de yanlıştır; sindirim yükü performansı düşürür.',
          'Uzun vadede en sağlıklı yol, doğal sıklete yakın yarışmaktır. Sürekli kilo düşürmek, hormonal dengeyi ve bağışıklığı bozar; kariyer ömrünü kısaltır.',
        ],
      },
      {
        type: 'table',
        title: 'Su kaybı ve risk',
        columns: [
          { key: 'oran', label: 'Vücut ağırlığının %' },
          { key: 'etki', label: 'Etki' },
          { key: 'risk', label: 'Risk' },
        ],
        rows: [
          { oran: '%2', etki: 'Hafif susuzluk', risk: 'Düşük' },
          { oran: '%3–4', etki: 'Performans düşüşü başlar', risk: 'Orta' },
          { oran: '%5', etki: 'Güç ve dayanıklılık belirgin düşer', risk: 'Yüksek' },
          { oran: '%6+', etki: 'Kramp, baş dönmesi, bilinç bulanıklığı', risk: 'Çok yüksek' },
          { oran: '%8+', etki: 'Böbrek ve kalp riski', risk: 'Tehlikeli' },
        ],
        note: 'Bu tablo genel bir çerçevedir; bireysel tolerans farklıdır. Profesyonel gözetim şarttır.',
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'Güvenlik sınırı',
        body:
          'Tartı düşürmek için sauna, su kısıtlaması veya laksatif gibi yöntemler ciddi sağlık riski taşır. Bilinç bulanıklığı, çarpıntı, kramp veya idrar çıkaramama durumunda derhal tıbbi yardım alınmalıdır. Sağlık, sıkletten önce gelir.',
      },
    ],
  },

  {
    id: 'kose-stratejisi',
    title: 'Köşe Stratejisi: Raunt Arası Yönetim',
    kicker: 'Bilgi · Talimat · Sakinlik',
    intro:
      'Raunt arası 60 saniye, maçın en değerli dakikasıdır. Köşe, bilgiyi süzmeli ve tek bir net talimat vermelidir.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Köşenin ilk görevi gözlemdir: rakip ne yapıyor, dövüşçü neyi kaçırıyor? Bu bilgi, üç maddeden fazlasına indirgenmemelidir. Fazla bilgi, dövüşçüyü şaşırtır.',
          'İkinci görev, fiziksel toparlanmayı yönetmektir: nefes, su, soğutma. Dövüşçü konuşamıyorsa, köşe kısa ve net konuşmalıdır.',
          'Üçüncü görev, moral yönetimidir. Panik, dövüşçüye geçer. Köşenin sakinliği, dövüşçünün sakinliğidir. Suçlama değil, yönlendirme gerekir.',
          'Dördüncü görev, plan revizyonudur. Plan işlemiyorsa, B planı devreye girer: mesafeyi değiştir, tempo düşür, rakibi klinçe çek. İnatçılık, kaybettirir.',
          'Beşinci görev, zaman yönetimidir. Puan farkına göre strateji değişir: önde olan korur, geride olan baskı yapar. Son rauntlarda bu denge belirleyicidir.',
        ],
      },
      {
        type: 'cards',
        title: 'Beş köşe görevi',
        columns: 2,
        items: [
          { icon: 'Eye', title: 'Gözlem', body: 'Rakip ne yapıyor? Üç maddeden fazlasını söyleme.' },
          { icon: 'Wind', title: 'Toparlanma', body: 'Nefes, su, soğutma. Fiziksel reset.' },
          { icon: 'HeartHandshake', title: 'Moral', body: 'Sakinlik geçer. Suçlama değil, yönlendirme.' },
          { icon: 'RotateCcw', title: 'Plan', body: 'İşlemiyorsa B planı. İnatçılık kaybettirir.' },
          { icon: 'Timer', title: 'Zaman', body: 'Puan farkına göre strateji. Son raunt kritik.' },
        ],
      },
    ],
  },

  {
    id: 'drill-kutuphanesi',
    title: 'Antrenman Drilleri: Tekrarın Kalitesi',
    kicker: 'Gölge · Pad · Partner',
    intro:
      'Drill, tekniği bilinçsiz hâle getiren tekrardır. Ancak yanlış tekrar, yanlış örüntüyü pekiştirir.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Gölge boks, aynasız ve boşlukta yapılan teknik tekrardır. Amaç, hareketi zihinsel olarak kurmaktır. Yavaş ve doğru yapılır; hız sonra gelir. Her seansta tek bir teknik seçilir.',
          'Pad work, antrenörün tuttuğu pedlere yapılan kombinasyon çalışmasıdır. İsabet, zamanlama ve mesafe aynı anda çalışılır. Ped, sabit değil; antrenör mesafeyi değiştirerek dövüşçüyü zorlar.',
          'Kum torbası, güç ve dayanıklılık çalışmasıdır. Ancak torba, tekniği denetlemez; yanlış formu pekiştirebilir. Bu yüzden torba çalışması, teknik kontrolünden sonra gelir.',
          'Partner drilleri, mesafe ve tepki çalışmasıdır. Jab-slip-jab, cross-check-cross gibi tekrarlar; savunma ve karşılığı birleştirir. Kontrollü güçle yapılır.',
          'Hız torbası ve çift uçlu top, zamanlama ve ritim çalışmasıdır. Ritim bozulduğunda durup yeniden başlanır. Amaç, sürekli ve kontrollü temas.',
        ],
      },
      {
        type: 'table',
        title: 'Drill türleri',
        columns: [
          { key: 'drill', label: 'Drill' },
          { key: 'amac', label: 'Amaç' },
          { key: 'sure', label: 'Tipik süre' },
        ],
        rows: [
          { drill: 'Gölge boks', amac: 'Teknik kurma', sure: '3–5 raunt' },
          { drill: 'Pad work', amac: 'İsabet + zamanlama', sure: '4–6 raunt' },
          { drill: 'Kum torbası', amac: 'Güç + dayanıklılık', sure: '4–6 raunt' },
          { drill: 'Partner drili', amac: 'Tepki + savunma', sure: '3–5 raunt' },
          { drill: 'Hız torbası', amac: 'Ritim + zamanlama', sure: '3–4 raunt' },
        ],
        note: 'Her drill, bir hedefe hizmet eder. Rastgele sıralama, ilerlemeyi yavaşlatır.',
      },
      {
        type: 'callout',
        tone: 'info',
        title: 'Kalite kuralı',
        body:
          'Yorgunluk tekniği bozduğunda drill biter. “Bir raunt daha” hırsı, yanlış örüntüyü pekiştirir. Kaliteli 3 raunt, kalitesiz 6 rauntan değerlidir.',
      },
    ],
  },

  {
    id: 'sik-sakatliklar',
    title: 'Sık Görülen Sakatlıklar ve Dönüş',
    kicker: 'El · Diz · Omuz · Kaburga',
    intro:
      'Dövüş sporlarında sakatlıklar nadir değildir. Önemli olan, erken tanı ve kademeli dönüştür.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'El ve bilek sakatlıkları, yanlış yumruk mekaniğinden kaynaklanır. Bilek nötr değilse, darbe ekleme biner. Sargı (wrap) ve bilek güçlendirme, korunmanın temelidir. Ağrı sürüyorsa, kum torbası çalışması azaltılır.',
          'Diz sakatlıkları, tekme mekaniği ve dengesiz inişlerden gelir. Destek ayağı pivotu yanlışsa, diz burkulur. Quadriceps ve kalça güçlendirme, diz stabilizasyonunu artırır.',
          'Omuz sakatlıkları, yumruk atarken aşırı uzanma ve omuz sıkışmasından kaynaklanır. Omuz mobilitesi ve kürek kemiği stabilizasyonu, korunmanın anahtarıdır. Ağrılı yay hareketleri, erken uyarıdır.',
          'Kaburga ve gövde sakatlıkları, gövde tekmelerinden gelir. Kondisyon ve karın kasları bir dereceye kadar korur; ancak tam koruma yoktur. Ağrılı nefes, kırık şüphesidir; tıbbi değerlendirme gerekir.',
          'Baş sakatlıkları en ciddi olanıdır. Sarsıntı (konküzyon) belirtileri: baş ağrısı, baş dönmesi, bulantı, ışığa hassasiyet, hafıza sorunu. Belirti varsa antrenman derhal bırakılır ve sağlık kuruluşuna başvurulur.',
        ],
      },
      {
        type: 'table',
        title: 'Sakatlık ve dönüş',
        columns: [
          { key: 'bolge', label: 'Bölge' },
          { key: 'neden', label: 'Tipik neden' },
          { key: 'donus', label: 'Dönüş' },
        ],
        rows: [
          { bolge: 'El / bilek', neden: 'Yanlış yumruk, zayıf sargı', donus: 'Sargı + kademeli torba' },
          { bolge: 'Diz', neden: 'Tekme inişi, pivot hatası', donus: 'Güçlendirme + teknik düzeltme' },
          { bolge: 'Omuz', neden: 'Aşırı uzanma, sıkışma', donus: 'Mobilite + stabilizasyon' },
          { bolge: 'Kaburga', neden: 'Gövde tekmesi', donus: 'Dinlenme + tıbbi kontrol' },
          { bolge: 'Baş', neden: 'Darbe', donus: 'Tam dinlenme + hekim onayı' },
        ],
        note: 'Ağrıyla antrenmana dönmek, sakatlığı büyütür. Kademeli dönüş, kalıcı çözümdür.',
      },
    ],
  },

  {
    id: 'ikonik-maclar',
    title: 'İkonik Maçlar: Teknik Dersler',
    kicker: 'Vaka · Strateji · Dönüm noktası',
    intro:
      'Büyük maçlar, teknik ve stratejinin laboratuvarıdır. Her maç, bir ders bırakır.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Ali–Foreman (1974, Kinshasa), “rope-a-dope” taktiğinin simgesidir. Ali, halat kenarında savunma yapıp Foreman’ı yordu, sonra bitirdi. Ders: enerji yönetimi, ham gücü yener.',
          'Hagler–Hearns (1985), üç rauntluk savaşın adıdır. İki dövüşçü de tempo ve güç dengesini zorladı. Ders: erken tempo, maçı erken bitirebilir; ama kondisyon sınırı belirleyicidir.',
          'Gracie–Hoyce ailesi maçları, BJJ’nin güreş ve vuruşa karşı etkinliğini gösterdi. Ders: mesafe ve pozisyon, güçten bağımsız üstünlük sağlayabilir.',
          'McGregor–Aldo (2015), 13 saniyelik bir zamanlama dersidir. Aldo’nun hücumu, McGregor’un karşı sol eliyle cezalandırıldı. Ders: agresiflik, zamanlama karşısında risklidir.',
          'Nurmagomedov–McGregor (2018), baskı güreşinin vuruşçuya karşı nasıl işlediğini gösterdi. Kafes kenarı ve yer kontrolü, maçı belirledi. Ders: tek alanda mutlak hâkimiyet, çok yönlü rakibi nötralize edebilir.',
        ],
      },
      {
        type: 'table',
        title: 'Maç ve ders',
        columns: [
          { key: 'mac', label: 'Maç' },
          { key: 'takti', label: 'Kilit taktik' },
          { key: 'ders', label: 'Ders' },
        ],
        rows: [
          { mac: 'Ali–Foreman', takti: 'Rope-a-dope', ders: 'Enerji yönetimi' },
          { mac: 'Hagler–Hearns', takti: 'Erken tempo', ders: 'Kondisyon sınırı' },
          { mac: 'Gracie maçları', takti: 'Mesafe + pozisyon', ders: 'Güçsüz üstünlük' },
          { mac: 'McGregor–Aldo', takti: 'Karşı zamanlama', ders: 'Agresiflik riski' },
          { mac: 'Khabib–McGregor', takti: 'Baskı güreşi', ders: 'Alan hâkimiyeti' },
        ],
      },
    ],
  },
]
