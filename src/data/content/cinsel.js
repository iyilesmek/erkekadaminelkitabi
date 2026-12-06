const K = {
  bosalma: 'Cem Keçe — Boşalma, Orgazm ve Cinsel Doyum',
  erkekYasam: 'Cem Keçe — Erkeğin Cinsel Yaşamı',
  erkekce: 'Cem Keçe — Erkekçe',
  erken: 'Cem Keçe — Erken Boşalmanın Üstesinden Gelmek',
  erkenTao: 'Cem Keçe, Fatma Coşar, Osman Çelik — Erken Boşalma ve Taocu Seks',
  guzel: 'Cem Keçe — Güzel Sevişme Sanatı ve Kadim Seks Sırları',
  kadim: 'Cem Keçe — Kadim Aşk Öğretileri',
  kadin: 'Cem Keçe — Kadının Cinsel Yaşamı',
  kadinca: 'Cem Keçe, Merih Keçe — Kadınca',
  mutlu: 'Cem Keçe, Merih Keçe — Mutlu Yaşam Kılavuzu',
  terapist: 'Cem Keçe — Psikoterapistin El Kitabı',
  sevemez: 'Cem Keçe — Sevemez Kimse Beni Benim Sevdiğim Kadar',
  terapiGun: 'Cem Keçe — Terapide Bir Gün',
  askin: 'Cem Keçe, Fatma Coşar, Ali Ata Özdemir — Aşkın Seks Cinsel Terapi Yaklaşımı',
  kadinIslev: 'Cem Keçe, Fatma Coşar, Ali Ata Özdemir — Kadın Cinselliği ve Kadın Cinsel İşlev Bozuklukları',
  erkekIslev: 'Cem Keçe, Fatma Coşar, Osman Çelik — Erkek Cinselliği ve Erkek Cinsel İşlev Bozuklukları',
  mindfulness: 'Cem Keçe, Fatma Coşar, Kemal Özcan, Mustafa Çay — Mindfulness ve Kabul Temelli Psikoterapi',
  duygusalSema: 'Cem Keçe, Fatma Coşar, Senai Demirci, Kemal Özcan — Duygusal Şema, Duygusal Zekâ',
  aldatma: 'Cem Keçe, Gerald R. Weeks — Aldatma ve Sadakatsizlik',
  vajinismus: 'Cem Keçe, Serap Güngör — 10 Adımda Vajinismus Tedavisi',
  perde: 'Cem Keçe, Umut Özdemir — Erkek Cinselliğinin Perde Arkası',
  kontrol: 'Cem Keçe, Umut Özdemir — Kontrol Sende, Güç Sende',
  muhurlu: 'Cem Keçe, Yasemin Yıldız — Mühürlü Beden',
  iktidarsizlik: 'Cem Keçe, Zühal Akalın — İktidarsızlık',
  vajinismusIlk: "Cem Keçe — Bir Kaçınma ve Erteleme Hastalığı Olan Vajinismus'un Üstesinden Gelmek",
  kefaret: 'Cem Keçe — Kefaret',
  cinselligin: 'Cem Keçe — Cinselliğin Dayanılmaz Ağırlığı',
  senden: 'Cem Keçe — Senden Nefret Ediyorum, Ne Olur Beni Terk Etme',
}

const sourceNote = (books) => ({
  type: 'callout',
  tone: 'source',
  title: 'Kaynak',
  body: books.join(' · '),
})

const temeller = {
  label: 'Temeller',
  icon: 'BookOpen',
  blocks: [
    {
      type: 'cards',
      title: 'Cinsellik ile seks aynı şey değildir',
      intro:
        'Keçe’nin kitaplarında tekrar eden temel ayrım: cinsellik, seksi de içine alan çok daha geniş bir kavramdır.',
      columns: 2,
      items: [
        {
          icon: 'Layers',
          title: 'Cinsellik',
          subtitle: 'Kimlik, duygu, düşünce, davranış',
          body:
            'Cinsellik; cinsel kimlik, cinsel tercih, cinsel ilişki, beden ve üreme boyutlarının yanı sıra psikolojik, toplumsal ve dinî boyutları olan çok yönlü bir bütündür. Keçe’ye göre kişilik, üç yaşından itibaren oluşmaya başlayan cinsel kimliğin üzerine inşa edilir.',
          meta: `Kaynak: ${K.bosalma}; ${K.askin}`,
        },
        {
          icon: 'CircleDot',
          title: 'Seks',
          subtitle: 'Bedenî boyut',
          body:
            'Seks, cinselliğin üreme dürüstünden kaynaklanan bedenî boyutudur. Cinsellik beden ve ruh sağlığının temelini oluşturan doğal bir parça olarak tanımlanır; seks ise bu bütünün yalnızca bir katmanıdır.',
          meta: `Kaynak: ${K.bosalma}; ${K.erkekYasam}`,
        },
        {
          icon: 'HeartHandshake',
          title: 'Anlamlı seks',
          subtitle: 'Doyumun bileşenleri',
          body:
            'Aşkın Seks yaklaşımında cinsel doyum yalnızca fiziksel boşalmayla değil; duygusal bağ, güven, temas, karşılıklılık ve anlam duygusuyla birlikte ele alınır. Keçe, “boşalma” ile “orgazm” ve “doyum”u ayrı kavramlar olarak işler.',
          meta: `Kaynak: ${K.askin}; ${K.bosalma}`,
        },
        {
          icon: 'Users',
          title: 'Kadın ve erkek farklı yaşar',
          subtitle: 'Aynı olay, farklı deneyim',
          body:
            'Kitaplarda kadın ve erkeğin cinselliği aynı biçimde deneyimlemediği vurgulanır. Erkek daha hızlı uyarılma ve boşalmaya eğilimliyken, kadının gevşemeye, güvene ve duygusal hazırlığa daha fazla ihtiyaç duyduğu anlatılır. Bu bir “üstünlük” değil, farklılık meselesidir.',
          meta: `Kaynak: ${K.guzel}; ${K.kadin}; ${K.kadinca}`,
        },
      ],
    },
    {
      type: 'cards',
      title: 'Cinsel yanıt döngüsü',
      intro:
        'Keçe’nin aktardığı cinsel yanıt döngüsü, uyarılmayı tek bir ana indirgemez; birbirini izleyen evrelerden oluşur. Aşkın Seks yaklaşımı bu döngüyü duygusal ve tinsel boyutla genişletir.',
      columns: 2,
      items: [
        {
          icon: 'Sparkles',
          title: '1 · İstek',
          body:
            'Cinsel etkinlik isteği. Yalnızca eşe duyulan ilgiyle sınırlı değildir; fantezi, mastürbasyon ve erotik uyaranlara ilgi de isteğin göstergeleri sayılır. İstek; fiziksel, psikolojik ve ilişkisel faktörlerden etkilenir.',
          meta: `Kaynak: ${K.erkekYasam}; ${K.erkekIslev}`,
        },
        {
          icon: 'Flame',
          title: '2 · Uyarılma',
          body:
            'Bedenin cinsel uyarana verdiği yanıt: kan akışı, kas gerginliği, nemlenme ve ereksiyon. Keçe, ereksiyonun yalnızca mekanik değil, bilinçdışı ve duygusal süreçlerle de yönetildiğini vurgular.',
          meta: `Kaynak: ${K.erkekYasam}; ${K.perde}`,
        },
        {
          icon: 'Activity',
          title: '3 · Orgazm',
          body:
            'Orgazm, cinsel uyarılmanın zirvesindeki yoğun haz ve boşalma refleksiyle birlikte yaşanan doruk noktasıdır. Keçe, orgazmı boşalmadan ayırır: boşalma fizyolojik bir olay, orgazm ise deneyimin öznel zirvesidir.',
          meta: `Kaynak: ${K.bosalma}; ${K.askin}`,
        },
        {
          icon: 'Waves',
          title: '4 · Çözülme',
          body:
            'Orgazm sonrası gevşeme ve dengeye dönüş evresi. Erkekte genellikle bir refrakter dönem vardır; kadında ise çoklu orgazm kapasitesi bireysel olarak değişir. Bu evre, ilişkide temas ve şefkat için kritik bir zamandır.',
          meta: `Kaynak: ${K.bosalma}; ${K.kadin}`,
        },
      ],
    },
    {
      type: 'callout',
      tone: 'info',
      title: 'Bu modül nasıl okunmalı?',
      body:
        'Buradaki her başlık yalnızca kaynak kütüphanesindeki 28 eserin içeriğine dayanır; dış kaynak, genel kabul veya kişisel tavsiye eklenmemiştir. İçerik eğitim amaçlıdır ve tıbbi/psikolojik tedavinin yerini tutmaz. Cinsel işlev sorunlarında ve ilişki krizlerinde yetkin bir cinsel terapist veya hekimle görüşmek gerekir.',
    },
    sourceNote([K.bosalma, K.erkekYasam, K.askin]),
  ],
}

const erkekCinselligi = {
  label: 'Erkek Cinselliği',
  icon: 'Shield',
  blocks: [
    {
      type: 'cards',
      title: 'Erkek cinselliğinin psikolojisi',
      intro:
        'Keçe, erkek cinselliğini “sadece beden” olarak okumaz; bilinçdışı, toplumsal baskı ve performans kaygısını merkeze alır.',
      columns: 2,
      items: [
        {
          icon: 'Brain',
          title: 'Penise bilinçdışı hükmeder',
          subtitle: 'Zihinsel boyut',
          body:
            'Ereksiyonun yalnızca fiziksel uyaranla değil, bilinçdışı çatışmalar, korkular ve ilişki dinamikleriyle de yönetildiği anlatılır. Kaygı, öfke, suçluluk ve yetersizlik duyguları cinsel yanıtı doğrudan etkiler.',
          meta: `Kaynak: ${K.erkekYasam}; ${K.perde}; ${K.iktidarsizlik}`,
        },
        {
          icon: 'ShieldAlert',
          title: 'Performans kaygısı',
          subtitle: 'Seyirci rolü',
          body:
            'Kişinin kendini izleyici gibi değerlendirmesi, hazza odaklanmayı engeller. Keçe bu durumu “seyirci rolü” olarak adlandırır: kişi performansını izlerken deneyimin içinde olamaz. Kaygı arttıkça ereksiyon ve boşalma kontrolü zorlaşır.',
          meta: `Kaynak: ${K.bosalma}; ${K.perde}; ${K.iktidarsizlik}`,
        },
        {
          icon: 'Scale',
          title: 'Penis boyu takıntısı',
          subtitle: 'Toplumsal baskı',
          body:
            'Kitaplarda penis boyuna ilişkin abartılı inançların çoğunun gerçek dışı olduğu, asıl sorunun beden imajı ve özgüven olduğu vurgulanır. “Büyük penis” miti, cinsel doyumun temel belirleyicisi değildir.',
          meta: `Kaynak: ${K.erkekYasam}; ${K.erkekce}; ${K.perde}`,
        },
        {
          icon: 'HeartPulse',
          title: 'Erektil disfonksiyon',
          subtitle: 'Çok boyutlu değerlendirme',
          body:
            'Sertleşme sorunları organik, psikojenik, ilişkisel ve çevresel boyutlarla birlikte değerlendirilir. Diyabet, damar hastalıkları, ilaçlar ve uyku apnesi organik; kaygı, depresyon ve ilişki çatışması psikojenik etkenler arasındadır. Tedavi nedene göre planlanır.',
          meta: `Kaynak: ${K.perde}; ${K.iktidarsizlik}; ${K.erkekIslev}`,
        },
        {
          icon: 'Droplets',
          title: 'Cinsel isteksizlik',
          subtitle: 'Yedi tip',
          body:
            'Cinsel isteksizlik; yaşam boyu/sonradan, yaygın/durumsal ve şiddet derecesine göre sınıflandırılır. Eşe duyulan ilgi azlığı tek gösterge değildir; fantezi ve mastürbasyon sıklığı da isteğin parçasıdır. Nedenler fiziksel, psikolojik ve ilişkisel olabilir.',
          meta: `Kaynak: ${K.erkekce}; ${K.erkekYasam}; ${K.erkekIslev}`,
        },
        {
          icon: 'Timer',
          title: 'Cinsel yaşam döngüsü',
          subtitle: 'Yaşla değişen ritim',
          body:
            'Erkeğin cinsel yaşamı yaşla birlikte değişir; gençlikteki yoğunluk ve hız, olgunlukta yerini farklı bir ritme bırakabilir. Bu değişim “bitiş” değil, uyum gerektiren doğal bir süreçtir. Partnerle açık iletişim bu uyumun temelidir.',
          meta: `Kaynak: ${K.erkekce}; ${K.erkekYasam}; ${K.guzel}`,
        },
      ],
    },
    {
      type: 'tabs',
      title: 'Erken boşalma: anlamak ve çalışmak',
      intro:
        'Keçe’nin erken boşalma yaklaşımı, sorunu bir “kusur” değil, öğrenilebilir bir kontrol becerisi olarak ele alır. Aşağıdaki bölümler aynı kaynak ailesinden derlenmiştir.',
      tabs: [
        {
          label: 'Nedenler',
          icon: 'Search',
          blocks: [
            {
              type: 'cards',
              columns: 2,
              items: [
                {
                  title: 'Tanım ve tipler',
                  body:
                    'Erken boşalma, istemli kontrolün yetersizliği olarak tanımlanır; “erken” sözcüğü yerine “denetimsiz” veya “istemsiz” boşalma terimleri önerilir. Keçe, erken boşalmanın 12 tipini ve farklı sınıflandırmalarını aktarır: özgüvensizliğe, strese, psikoseksüel beceri eksikliğine, nörolojik ve bilinçdışı çatışmalara bağlı tipler.',
                  meta: `Kaynak: ${K.erkenTao}; ${K.erken}; ${K.erkekce}`,
                },
                {
                  title: 'Ortak özellikler',
                  body:
                    'Erken boşalan erkeklerde kaygı, performans odaklılık, bedensel uyarılma farkındalığının düşüklüğü ve ilişkisel gerginlik sık görülür. Sorun yalnızca erkeğin değil, çiftin ortak sorunudur; tedavi çiftin katılımıyla daha etkilidir.',
                  meta: `Kaynak: ${K.erken}; ${K.erkenTao}`,
                },
                {
                  title: 'Başaramama korkusu',
                  body:
                    '“Yetemezsem” korkusu, cinsel performansı bir sınav gibi yaşatır. Bu korku dikkati hazdan koparır, kaygıyı artırır ve kontrolü daha da zorlaştırır. Keçe, korkunun kendisini değil, korkuyla kurulan ilişkiyi çalışmayı önerir.',
                  meta: `Kaynak: ${K.erkekce}; ${K.bosalma}`,
                },
                {
                  title: 'Partneri tatmin etme zorlantısı',
                  body:
                    'Erkeğin cinselliği “partneri tatmin etme görevi” olarak görmesi, haz yerine performans üretir. Bu zorlantı, erken boşalmayı besleyen en yaygın bilişsel kalıplardan biridir.',
                  meta: `Kaynak: ${K.erkekce}; ${K.bosalma}`,
                },
              ],
            },
            sourceNote([K.erken, K.erkenTao, K.erkekce, K.bosalma]),
          ],
        },
        {
          label: 'Teknikler',
          icon: 'ListChecks',
          blocks: [
            {
              type: 'steps',
              title: 'Cinsel terapi egzersizleri',
              intro:
                'Keçe’nin erken boşalma tedavisinde kullandığı teknikler, uyarılma farkındalığını artırmayı ve boşalma eşiğini tanımayı hedefler. Aşağıdaki sıralama kaynaklardaki uygulama mantığını özetler; uygulama bir terapist rehberliğinde yapılmalıdır.',
              items: [
                {
                  title: 'Dur–başla tekniği',
                  subtitle: 'Uyarılma farkındalığı',
                  level: 'Temel',
                  steps: [
                    'Uyarılma düzeyini 0–10 arasında puanla. Boşalma hissi yaklaşmadan (yaklaşık 7–8) uyarımı durdur.',
                    'Heyecan birkaç puan düşene kadar bekle; nefesini yavaşlat, bedenini gevşet.',
                    'Uyarıma yeniden başla. Bu döngüyü birkaç kez tekrarla.',
                    'Zamanla durma noktasını daha yüksek uyarılma seviyelerine taşımayı öğren.',
                  ],
                  note: 'Tek başına veya partnerle uygulanabilir; amaç performans değil, bedenin sinyallerini tanımaktır.',
                },
                {
                  title: 'Sıkma tekniği',
                  subtitle: 'Refleks kontrolü',
                  level: 'Orta',
                  steps: [
                    'Boşalma hissi yaklaştığında uyarımı durdur.',
                    'Penis başını (glans) başparmak ve işaret parmağıyla birkaç saniye nazikçe sık.',
                    'Uyarılma azalınca devam et. Bu işlemi birkaç kez yinele.',
                  ],
                  note: 'Sıkma, refleksi baskılamak için değil, eşiği tanımak için kullanılır. Ağrı varsa uygulama bırakılır.',
                },
                {
                  title: '5+5 tekniği',
                  subtitle: 'Kademeli süre',
                  level: 'Orta',
                  steps: [
                    'Beş dakika boyunca yavaş uyarım uygula, sonra beş dakika ara ver.',
                    'Süreyi kademeli olarak artır; her seansta bedenin tepkisini not et.',
                    'Amaç, süre uzatmayı bir başarı yarışına dönüştürmek değil, kontrol hissini güçlendirmektir.',
                  ],
                },
                {
                  title: 'Hiperstimülasyon',
                  subtitle: 'Eşik çalışması',
                  level: 'İleri',
                  steps: [
                    'Yoğun uyarım ile durma arasındaki farkı çalış.',
                    'Kısa yoğun uyarım dönemlerini kontrollü aralarla birleştir.',
                    'Bu teknik yüksek uyarılma toleransı gerektirir; tek başına denenmemelidir.',
                  ],
                  note: 'Kaynaklarda ileri düzey teknik olarak konumlanır; terapist yönlendirmesi olmadan uygulanması önerilmez.',
                },
                {
                  title: 'Erotik masaj ve duyu odağı',
                  subtitle: 'Hazza odaklanma',
                  level: 'Temel',
                  steps: [
                    'Cinsel birleşme olmadan, dokunmaya ve duyuma odaklan.',
                    'Performans hedefi koymadan bedeni keşfet; yavaş ve ritmik dokunuşlar kullan.',
                    'Duyu odağı, kaygıyı azaltarak bedenin uyarılma sinyallerine dikkat vermeyi öğretir.',
                  ],
                },
              ],
            },
            sourceNote([K.erken, K.erkenTao, K.guzel]),
          ],
        },
        {
          label: 'Terapi süreci',
          icon: 'HeartHandshake',
          blocks: [
            {
              type: 'prose',
              title: 'MetaSeks yaklaşımında beş aşama',
              paragraphs: [
                'Keçe’nin MetaSeks cinsel terapi modeli; dosya açma, ilk görüşme ve değerlendirme ile başlar; ardından ilişkisel, bilişsel, duygusal ve davranışsal aşamalar gelir. Terapinin amacı yalnızca semptomu azaltmak değil, kişinin bedeniyle ve partneriyle kurduğu ilişkiyi yeniden düzenlemektir.',
                'Terapinin beş esası kaynaklarda “bilme, görme ve uygulama” felsefesiyle açıklanır: bilgi, farkındalık ve niyet bir araya geldiğinde değişim mümkün olur. Keçe, erken boşalmanın tedavisinde çiftin aktif katılımını şart koşar; çünkü sorun çiftin iletişiminde ve beklentilerinde de yaşar.',
              ],
              quote: {
                text: 'Erken boşalma sadece erkeğin değil, çift olarak hem erkeğin hem de kadının ortak sorunudur.',
                by: 'Cem Keçe — Erken Boşalmanın Üstesinden Gelmek',
              },
            },
            {
              type: 'table',
              title: 'Terapi aşamaları ve odak',
              columns: [
                { key: 'asama', label: 'Aşama' },
                { key: 'odak', label: 'Odak' },
                { key: 'arac', label: 'Araç' },
              ],
              rows: [
                { asama: 'İlk görüşme', odak: 'Güven ve çerçeve', arac: 'Öykü alma, beklenti netleştirme' },
                { asama: 'Değerlendirme', odak: 'Sorunun haritası', arac: 'Ölçekler, tıbbi ve psikolojik öykü' },
                { asama: 'İlişkisel', odak: 'Çift dinamiği', arac: 'İletişim, duygu odaklı çalışma' },
                { asama: 'Bilişsel', odak: 'İnanç ve kalıplar', arac: 'Psikoeğitim, bilişsel yeniden yapılandırma' },
                { asama: 'Duygusal', odak: 'Beden ve duygu', arac: 'Yaşantısal çalışma, farkındalık' },
                { asama: 'Davranışsal', odak: 'Yeni beceri', arac: 'Egzersiz programı, tekrar' },
              ],
              note: 'Bu tablo, kaynaklardaki MetaSeks/Aşkın Seks terapi akışının özetidir; kişiye özel tedavi planı değildir.',
            },
            sourceNote([K.erken, K.erkenTao, K.askin, K.erkekIslev]),
          ],
        },
      ],
    },
    sourceNote([K.erkekYasam, K.erkekce, K.perde, K.iktidarsizlik]),
  ],
}

const haz = {
  label: 'Orgazm & Haz',
  icon: 'Sparkles',
  blocks: [
    {
      type: 'cards',
      title: 'Orgazmı anlamak',
      intro:
        'Keçe’nin kitaplarında orgazm; fizyolojik boşalmadan ayrı, öznel ve ilişkisel bir deneyim olarak ele alınır.',
      columns: 2,
      items: [
        {
          icon: 'Activity',
          title: 'Boşalma ve orgazm farkı',
          body:
            'Boşalma, bedensel refleks; orgazm ise bu refleksin eşlik ettiği yoğun haz deneyimidir. Her boşalma orgazm olarak yaşanmayabilir; her orgazm da boşalmayla birlikte gerçekleşmek zorunda değildir. Keçe bu ayrımı özellikle kadın cinselliğinde vurgular.',
          meta: `Kaynak: ${K.bosalma}; ${K.kadin}; ${K.askin}`,
        },
        {
          icon: 'Target',
          title: 'G noktası ve klitoris',
          body:
            'Kitaplarda klitorisin kadın cinselliğindeki merkezî rolü ve G noktası tartışmaları aktarılır. Orgazm tek bir noktaya indirgenemez; uyarılma bölgeleri ve yoğunluğu kişiden kişiye değişir. Keçe, “doğru nokta” arayışının partnerle keşfi gölgeleyebileceğini hatırlatır.',
          meta: `Kaynak: ${K.bosalma}; ${K.kadin}; ${K.guzel}`,
        },
        {
          icon: 'Waves',
          title: 'Çoklu orgazm',
          body:
            'Kadınlarda çoklu orgazm kapasitesi bireyseldir; erkekte genellikle refrakter dönem vardır. Keçe, çoklu orgazmı bir “performans hedefi” değil, uyarılma ve gevşeme dengesinin olası bir sonucu olarak sunar.',
          meta: `Kaynak: ${K.bosalma}; ${K.kadin}`,
        },
        {
          icon: 'Droplets',
          title: 'Squirting ve orgazm taklidi',
          body:
            'Kadınlarda boşalma ve squirting konusu, orgazm taklidi ve kadınların neden taklit yaptığı başlıkları kitaplarda ayrıntılı ele alınır. Taklit çoğu zaman ilişkisel beklenti, utanç veya iletişim eksikliğiyle ilişkilidir; dürüst iletişim temel çözümdür.',
          meta: `Kaynak: ${K.bosalma}; ${K.kadin}; ${K.kadinca}`,
        },
      ],
    },
    {
      type: 'cards',
      title: 'Haz sanatı',
      intro:
        'Güzel Sevişme Sanatı’nda haz; teknik bir beceri kadar dikkat, temas ve duygusal güvenlik meselesi olarak işlenir.',
      columns: 2,
      items: [
        {
          icon: 'Hand',
          title: 'Önsevişme',
          subtitle: 'Seks yataktan önce başlar',
          body:
            'Keçe, cinsel birleşmenin yatakta başlamadığını; gün içindeki ilgi, dokunuş ve iletişimin hazırlık olduğunu vurgular. Önsevişme yalnızca fiziksel değil, duygusal ve zihinsel bir geçiştir. Kadının gevşemesi ve güven duyması için zamana ihtiyacı vardır.',
          meta: `Kaynak: ${K.guzel}; ${K.erkekYasam}; ${K.kadin}`,
        },
        {
          icon: 'Sparkles',
          title: 'Beş duyuyla dokunuş',
          body:
            'Dokunuş, koku, ışık, ses ve tat; cinsel deneyimin atmosferini kurar. Erotik masaj, duyu odağı egzersizlerinin bir uzantısıdır ve performans baskısını azaltır. Amaç, hedefe değil deneyime odaklanmaktır.',
          meta: `Kaynak: ${K.guzel}; ${K.askin}`,
        },
        {
          icon: 'Flame',
          title: 'Tantra ve Taocu seks',
          body:
            'Kitaplarda Tantra, Kamasutra ve Taocu seks gelenekleri; nefes, yavaşlık, enerji ve birlikte olma felsefesi çerçevesinde aktarılır. Bu gelenekler “pozisyon kataloğu” değil, dikkat ve bağ kurma pratikleridir. Keçe, kültürel bağlamından koparılmış egzotik uygulamalara karşı temkinlidir.',
          meta: `Kaynak: ${K.guzel}; ${K.erkenTao}; ${K.kadim}`,
        },
        {
          icon: 'Coffee',
          title: 'Orgazmın faydaları',
          body:
            'Kitaplarda düzenli cinsel yaşamın bedensel ve ruhsal rahatlama, bağlanma ve yaşamla bağ kurma açısından olumlu etkileri anlatılır. Ancak bu etkiler kişisel farklılıklar gösterir; cinsellik bir “reçete” değil, ilişkinin parçasıdır.',
          meta: `Kaynak: ${K.bosalma}; ${K.mutlu}; ${K.erkekYasam}`,
        },
      ],
    },
    {
      type: 'callout',
      tone: 'info',
      title: 'Haz ve rıza',
      body:
        'Kaynaklarda cinsel ilişkinin karşılıklı rıza, saygı ve güven temelinde yaşanması vurgulanır. Baskı, zorlama veya “ikna” ile kurulan cinsellik haz değil zarar üretir. Sınırlar konuşulmadan hiçbir uygulama denenmemelidir.',
    },
    sourceNote([K.bosalma, K.kadin, K.guzel, K.askin, K.erkenTao]),
  ],
}

const iliski = {
  label: 'İlişki & Duygu',
  icon: 'HeartHandshake',
  blocks: [
    {
      type: 'cards',
      title: 'Aşk ve ilişki dinamikleri',
      columns: 2,
      items: [
        {
          icon: 'Flame',
          title: 'Romantizm ve erotizm dansı',
          subtitle: 'Aşk ile şehvet dengesi',
          body:
            'Keçe, uzun ilişkilerde romantizm ile erotizmin iki ayrı dil olduğunu ve dengede tutulması gerektiğini anlatır. Romantizm güven ve bağ; erotizm ise arzu ve yenilik taşır. Biri diğerini yutarsa ilişki ya “arkadaşlığa” ya da “tutkulu ama güvensiz” bir yere savrulur.',
          meta: `Kaynak: ${K.erkekce}; ${K.kadim}; ${K.kadinca}`,
        },
        {
          icon: 'Users',
          title: 'Anima–animus dengesi',
          subtitle: 'İçsel karşıt',
          body:
            'Aşkın Seks yaklaşımında her insanın içinde karşı cinsin psişik bir imgesi (anima/animus) bulunduğu; cinsel ve duygusal çekimin bu içsel dengeyle ilişkili olduğu aktarılır. Bu, partner seçimindeki tekrarlayan kalıpları anlamak için bir çerçevedir.',
          meta: `Kaynak: ${K.askin}; ${K.guzel}`,
        },
        {
          icon: 'Eye',
          title: 'Madonna–fahişe sendromu',
          subtitle: 'Arzu ve saygı çatışması',
          body:
            'Erkeğin eşini “kutsal anne/şefkat figürü” ile “erotik nesne” arasında bölmesi, arzunun aynı kişide yaşanmasını zorlaştırır. Keçe bu bölünmeyi bir ahlak sorunu değil, bilinçdışı bir savunma olarak ele alır; çözüm, iki imgeyi aynı kişide bütünleştirmektir.',
          meta: `Kaynak: ${K.erkekce}; ${K.kadin}; ${K.terapiGun}`,
        },
        {
          icon: 'Quote',
          title: 'Sevgi dilleri ve iletişim',
          subtitle: 'Anlaşılmak',
          body:
            'Kadınca/Erkekçe kitaplarında kadın ve erkeğin sevgiyi farklı biçimlerde ifade ettiği; onay, zaman, dokunuş ve dinlenmenin farklı ağırlıkları olduğu anlatılır. İlişkinin temel becerisi, kendi dilini dayatmak değil, partnerin dilini öğrenmektir.',
          meta: `Kaynak: ${K.kadinca}; ${K.erkekce}; ${K.mutlu}`,
        },
        {
          icon: 'AlertTriangle',
          title: 'Kıskançlık ve öfke',
          body:
            'Kıskançlık, öfke ve kırgınlık; çoğu zaman altında değersizlik, terk edilme korkusu veya geçmiş yaralar barındırır. Keçe, duyguyu bastırmak yerine tanımak ve ilişkide sorumluluk alarak ifade etmek gerektiğini vurgular.',
          meta: `Kaynak: ${K.terapiGun}; ${K.kadinca}; ${K.duygusalSema}`,
        },
        {
          icon: 'HeartHandshake',
          title: 'Aldatma ve sadakatsizlik',
          body:
            'Aldatma; yalnızca cinsel bir olay değil, güven ihlali ve ilişkisel bir kırılmadır. Keçe ve Weeks, aldatmanın nedenlerini, affetme sürecini ve sadakatin yeniden inşasını ele alır. Aldatma sonrası ilişkinin geleceği, dürüstlük ve karşılıklı sorumlulukla belirlenir.',
          meta: `Kaynak: ${K.aldatma}; ${K.kadim}; ${K.erkekce}`,
        },
      ],
    },
    {
      type: 'cards',
      title: 'Duygusal şema ve narsisizm',
      intro:
        'İlişki sorunları bazen partner seçiminde değil, çocuklukta kurulan duygusal şemalarda ve benlik yapısında köklenir.',
      columns: 2,
      items: [
        {
          icon: 'Layers',
          title: 'Duygusal şema',
          body:
            'Duygusal şema yaklaşımı; erken dönem yaşantıların yetişkinlikte tekrarlayan duygusal ve ilişkisel kalıplara dönüştüğünü açıklar. Keçe, şemaların fark edilmesi ve yeniden düzenlenmesinin terapi sürecinin merkezinde olduğunu belirtir.',
          meta: `Kaynak: ${K.duygusalSema}; ${K.terapist}`,
        },
        {
          icon: 'Crown',
          title: 'Narsisistik yapı',
          body:
            'Narsisistik kişi, kendine hayranlık ile derin değersizlik arasında salınır. İlişkide empati kurmakta zorlanır, eleştiriye aşırı tepki verir. Keçe, narsisizmi bir “kibir” meselesi değil, kırılgan benlik yapısı olarak ele alır.',
          meta: `Kaynak: ${K.sevemez}; ${K.terapist}; ${K.terapiGun}`,
        },
        {
          icon: 'Users',
          title: 'Borderline ve bağlanma',
          body:
            'Sınırda kişilik örgütlenmesi; yoğun duygusal dalgalanmalar, terk edilme korkusu ve dürtüsel ilişkilerle seyreder. Keçe, bu yapının ilişkilerde “ya hep ya hiç” diline yol açtığını ve terapötik çerçevenin önemini vurgular.',
          meta: `Kaynak: ${K.terapist}; ${K.terapiGun}; ${K.senden}`,
        },
        {
          icon: 'Brain',
          title: 'Mindfulness ve kabul',
          body:
            'Farkındalık temelli yaklaşımlar, otomatik pilottan çıkmayı, duyguyu yargılamadan gözlemlemeyi ve şimdiki anla temas kurmayı öğretir. Keçe’nin aktardığı mindfulness çerçevesi, cinsel kaygı ve ilişki stresinde kullanılabilir bir zemin sunar.',
          meta: `Kaynak: ${K.mindfulness}; ${K.mutlu}`,
        },
      ],
    },
    {
      type: 'prose',
      title: 'Uzun ilişkilerde bakım',
      paragraphs: [
        'Kadim Aşk Öğretileri’nde uzun ömürlü ilişkilerin sırrı, tutkuyu ve güveni birlikte beslemek olarak anlatılır. Keçe, “kervanı yolda düzmek” metaforunu kullanır: ilişki kusursuz başlamaz; eksikler tamamlanır, fazlalıklar atılır. Önemli olan kriz anında ilişkiyi bırakmak değil, onarmak için emek vermektir.',
        'Evlilik, cinsellik ve sadakat; kitaplarda ayrı ayrı ele alınır. Cinselliğin olmadığı evlilikler, aldatmaya giden yollar, affetmenin şifalı gücü ve kıskançlıkla başa çıkma yöntemleri; hepsi ilişkinin “bakım” gerektiren bir canlı olduğu fikri etrafında birleşir.',
      ],
      quote: {
        text: 'Uzun süreli ilişkilerde tutkuyu sürdürmenin şifresi, duygusal açıdan karşıdaki insanla bütünleşirken kendin olarak kalabilme yeteneğidir.',
        by: 'Cem Keçe — Kadim Aşk Öğretileri',
      },
    },
    sourceNote([K.kadim, K.aldatma, K.kadinca, K.erkekce, K.mutlu]),
  ],
}

const kaynaklar = {
  type: 'table',
  title: 'Kaynak kütüphanesi · 28 eser',
  intro:
    'Bu modüldeki tüm içerik aşağıdaki eserlerden derlenmiştir. Kitapların tamamı Cem Keçe ve birlikte yazdığı yazarlara aittir; dış kaynak kullanılmamıştır.',
  columns: [
    { key: 'no', label: '#' },
    { key: 'kitap', label: 'Eser' },
    { key: 'yazar', label: 'Yazar(lar)' },
    { key: 'odak', label: 'Odak' },
  ],
  rows: [
    { no: '01', kitap: 'Boşalma, Orgazm ve Cinsel Doyum', yazar: 'Cem Keçe', odak: 'Orgazm, boşalma, doyum' },
    { no: '02', kitap: 'Erkeğin Cinsel Yaşamı', yazar: 'Cem Keçe', odak: 'Erkek cinselliği' },
    { no: '03', kitap: 'Erkekçe', yazar: 'Cem Keçe', odak: 'Erkek dili, erken boşalma' },
    { no: '04', kitap: "Erken Boşalmanın Üstesinden Gelmek", yazar: 'Cem Keçe', odak: 'Erken boşalma tedavisi' },
    { no: '05', kitap: "Bir Kaçınma ve Erteleme Hastalığı Olan Vajinismus'un Üstesinden Gelmek", yazar: 'Cem Keçe', odak: 'Vajinismus' },
    { no: '06', kitap: 'Cinselliğin Dayanılmaz Ağırlığı', yazar: 'Cem Keçe', odak: 'Cinsellik psikolojisi' },
    { no: '07', kitap: 'Kadim Aşk Öğretileri', yazar: 'Cem Keçe', odak: 'Aşk, ilişki, evlilik' },
    { no: '08', kitap: 'Kadının Cinsel Yaşamı', yazar: 'Cem Keçe', odak: 'Kadın cinselliği' },
    { no: '09', kitap: 'Kefaret', yazar: 'Cem Keçe', odak: 'İlişki ve psikoterapi' },
    { no: '10', kitap: 'Psikoterapistin El Kitabı', yazar: 'Cem Keçe', odak: 'Psikoterapi kuramı' },
    { no: '11', kitap: 'Senden Nefret Ediyorum, Ne Olur Beni Terk Etme', yazar: 'Cem Keçe', odak: 'Borderline/bağlanma' },
    { no: '12', kitap: 'Sevemez Kimse Beni Benim Sevdiğim Kadar', yazar: 'Cem Keçe', odak: 'Narsisizm' },
    { no: '13', kitap: 'Terapide Bir Gün', yazar: 'Cem Keçe', odak: 'Duygu, kıskançlık, öfke' },
    { no: '14', kitap: 'Güzel Sevişme Sanatı ve Kadim Seks Sırları', yazar: 'Cem Keçe', odak: 'Haz sanatı, Tantra' },
    { no: '15', kitap: 'Aşkın Seks Cinsel Terapi Yaklaşımı', yazar: 'Cem Keçe, F. Coşar, A. A. Özdemir', odak: 'Cinsel terapi modeli' },
    { no: '16', kitap: 'Kadın Cinselliği ve Kadın Cinsel İşlev Bozuklukları', yazar: 'Cem Keçe, F. Coşar, A. A. Özdemir', odak: 'Kadın işlev bozuklukları' },
    { no: '17', kitap: 'Mindfulness ve Kabul Temelli Psikoterapi', yazar: 'Cem Keçe, F. Coşar, K. Özcan, M. Çay', odak: 'Farkındalık' },
    { no: '18', kitap: 'Erkek Cinselliği ve Erkek Cinsel İşlev Bozuklukları', yazar: 'Cem Keçe, F. Coşar, O. Çelik', odak: 'Erkek işlev bozuklukları' },
    { no: '19', kitap: 'Erken Boşalma ve Taocu Seks', yazar: 'Cem Keçe, F. Coşar, O. Çelik', odak: 'Teknikler, Taocu seks' },
    { no: '20', kitap: 'Duygusal Şema, Duygusal Zekâ', yazar: 'C. Keçe, F. Coşar, S. Demirci, K. Özcan', odak: 'Duygusal şema' },
    { no: '21', kitap: 'Aldatma ve Sadakatsizlik', yazar: 'Cem Keçe, Gerald R. Weeks', odak: 'Aldatma, sadakat' },
    { no: '22', kitap: 'Kadınca', yazar: 'Cem Keçe, Merih Keçe', odak: 'Kadın-erkek ilişkisi' },
    { no: '23', kitap: 'Mutlu Yaşam Kılavuzu', yazar: 'Cem Keçe, Merih Keçe', odak: 'Mutluluk, cinsel yaşam' },
    { no: '24', kitap: '10 Adımda Vajinismus Tedavisi', yazar: 'Cem Keçe, Serap Güngör', odak: 'Vajinismus tedavisi' },
    { no: '25', kitap: 'Erkek Cinselliğinin Perde Arkası', yazar: 'Cem Keçe, Umut Özdemir', odak: 'Ereksiyon, tanı-tedavi' },
    { no: '26', kitap: 'Kontrol Sende, Güç Sende', yazar: 'Cem Keçe, Umut Özdemir', odak: 'Öz kontrol, cinsel sağlık' },
    { no: '27', kitap: 'Mühürlü Beden', yazar: 'Cem Keçe, Yasemin Yıldız', odak: 'Beden ve cinsellik' },
    { no: '28', kitap: 'İktidarsızlık', yazar: 'Cem Keçe, Zühal Akalın', odak: 'Erektil disfonksiyon' },
  ],
  note: 'Kitapların yayın hakları Pusula Yayınevi’ne aittir. Bu modül, eserlerin felsefesini ve terminolojisini yapılandırılmış rehberlere dönüştüren eğitim amaçlı bir özettir; kitap metinlerinin yerini tutmaz.',
}

export default {
  lead:
    'Bu modül, yalnızca Cem Keçe kütüphanesindeki 28 eserin içeriğine dayanır. Cinsellik, orgazm, erken boşalma, ilişki dinamikleri, aldatma ve duygusal şema; her rehberin altında kaynağıyla birlikte.',
  blocks: [
    {
      type: 'stats',
      items: [
        { value: '28', label: 'kaynak eser' },
        { value: '5', label: 'ana tema' },
        { value: '13', label: 'yapılandırılmış rehber' },
        { value: '%100', label: 'kaynak bağlılığı' },
      ],
    },
    {
      type: 'callout',
      tone: 'source',
      title: 'Katı kaynak kuralı',
      body:
        'Bu bölümdeki makale, rehber, kavram ve tavsiyelerin tamamı yalnızca “cinsel ve duygusal hayat” klasöründeki eserlerden derlenmiştir. Harici bilgi, genel kabul veya kişisel görüş eklenmemiştir. Her rehberin altında kaynak eser belirtilir.',
    },
    {
      type: 'tabs',
      title: 'Rehber kütüphanesi',
      tabs: [temeller, erkekCinselligi, haz, iliski],
    },
    kaynaklar,
    {
      type: 'callout',
      tone: 'warning',
      title: 'Profesyonel destek',
      body:
        'Cinsel işlev bozuklukları, vajinismus, travma ve ilişki krizleri; kitap okumakla çözülmesi beklenmeyecek kadar ciddi olabilir. Kaynaklarda da vurgulandığı gibi cinsel terapi ve tıbbi değerlendirme, kişiye özel bir süreçtir. Bu modül eğitim amaçlıdır, tedavi değildir.',
    },
  ],
}
