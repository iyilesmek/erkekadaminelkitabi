export const swordsParts2 = [
  {
    id: 'savunma-bilimi',
    title: 'Savunma Bilimi: Ortak Mekanikler',
    kicker: 'Slip · Parry · Check · Sprawl',
    intro:
      'Savunma, saldırıdan daha zordur; çünkü tepki vermek için önce görmek gerekir. Beş branşın savunma mekanikleri ortak bir çekirdeğe dayanır.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          "Savunmanın ilk katmanı mesafedir. Rakibin menziline girmeden durmak, en güvenli savunmadır. İkinci katman bloktur: gelen darbeyi eldiven, kol, omuz veya kaval ile karşılamak. Üçüncü katman kaçıştır: baş, gövde veya ayakla darbenin hattından çıkmak. Dördüncü katman ise karşı savunmadır: savunmayı saldırıya çevirmek.",
          "Slip, başı omuz hattından yana kaydırarak yumruğu geçirmektir. Kritik nokta şudur: slip sırasında gözler rakibin omzunda kalır; aksi hâlde ikinci yumruğu görmezsin. Slip, gövdeyi de kaydırır; sadece boyun hareketi değildir.",
          "Roll (dip/roll under), gövdeyi yay çizerek alçaltıp hook veya uppercut'ın altından geçmektir. Burada sırt kavislenir, çene kapanır, ağırlık dizlere iner. Roll sonrası aynı taraftaki elle karşılık vermek, savunmayı saldırıya bağlar.",
          "Parry, açık elle gelen yumruğu savurmaktır; özellikle jab ve cross'a karşı kullanılır. Parry sonrası aynı elle jab atmak, rakibin açık kalan hattını cezalandırır. Catch ise yumruğu eldivenle karşılamaktır; enerjiyi emer ama eldiveni yorar.",
          "Check, tekmeyi kaval kaldırarak karşılamaktır. Kaval 45 derece kalkar, ayak parmakları aşağı bakar, diz dışa açılır. Check yanlış yapılırsa (diz içe kapanır) hem savunma zayıflar hem diz sakatlanır. Sprawl ise güreş savunmasıdır: kalça geriye itilir, bacaklar geriye açılır, göğüs rakibin sırtına basar.",
        ],
      },
      {
        type: 'table',
        title: 'Savunma katmanları',
        columns: [
          { key: 'katman', label: 'Katman' },
          { key: 'ornek', label: 'Örnekler' },
          { key: 'risk', label: 'Tipik hata' },
        ],
        rows: [
          { katman: 'Mesafe', ornek: 'Geri/yan adım, pivot', risk: 'Köşeye sıkışmak' },
          { katman: 'Blok', ornek: 'Yüksek gard, kaval check', risk: 'Blokta donmak' },
          { katman: 'Kaçış', ornek: 'Slip, roll, duck', risk: 'Gözleri kaçırmak' },
          { katman: 'Karşı', ornek: 'Parry + jab, check + cross', risk: 'Karşılık vermeyi geciktirmek' },
        ],
        note: 'İyi savunma tek katmanda kalmaz; katmanlar arasında akar.',
      },
      {
        type: 'cards',
        title: 'Savunmanın dört kuralı',
        columns: 2,
        items: [
          { icon: 'Eye', title: 'Gözü kaybetme', body: 'Savunma sırasında gözler rakibin göğsünde/omzunda kalır. Gözü kaçıran savunma, ikinci darbeyi görmez.' },
          { icon: 'Shield', title: 'Küçük hareket', body: 'Gereğinden büyük savunma, karşılık için geç kalır. Ekonomik hareket, hızlı cevabı mümkün kılar.' },
          { icon: 'RotateCcw', title: 'Savun → karşı', body: 'Her savunma bir karşılığa bağlanır. Sadece savunmak, rakibe raunt kazandırır.' },
          { icon: 'Scale', title: 'Denge koru', body: 'Savunma sırasında ağırlık merkezi kaymaz. Kayarsa, karşı yumruk için açık kapı kalır.' },
        ],
      },
    ],
  },

  {
    id: 'yumruk-biyomekanigi',
    title: 'Yumruk Biyomekaniği: Yerden Ele',
    kicker: 'Kinetik zincir · Güç · Hız',
    intro:
      'Bir yumruğun gücü koldan değil, yerden gelir. Kalça, gövde, omuz ve kol sırayla devreye girer; buna kinetik zincir denir.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          "Yumruk mekaniğinde güç, üç eklemden geçen bir zincirle üretilir: ayak bileği, kalça ve omuz. Cross atarken arka topuk dışa döner, kalça öne açılır, gövde döner, omuz ileri gider, kol uzanır. Bu sıralamanın herhangi biri eksikse, güç kaybolur.",
          "Hız, gücün ikizidir. Yumruğun hızı, kütlesi ve temas süresi momentumu belirler. Ancak yumruk hedefe ulaştığında kol tamamen kilitlenmemelidir; tam kilitlenme, dirseği ve omzu riske atar. Temas anında hafif bükülü dirsek, gücü aktarırken eklemi korur.",
          "Bilek pozisyonu, sakatlanmanın en sık nedenidir. Yumruk sıkıldığında bilek nötr kalmalı; içe veya dışa kırılmamalıdır. Eldiven içinde bilek desteği sınırlıdır; bu yüzden bilek güçlendirme ve doğru sarma (wrap) önemlidir.",
          "Solunum, gücü serbest bırakır. Yumruk atarken kısa ve keskin nefes vermek, gövdeyi sıkar ve gücü aktarır. Nefesi tutmak, gerginlik ve erken yorulma üretir. Bu, dövüşte de gündelik hayatta da geçerli bir ilkedir: güç, gerginlikten değil, kontrollü bırakmadan gelir.",
          "Tekrar kalitesi, hızdan önce gelir. Yavaş ve doğru tekrar, sinir sistemine doğru hareketi kodlar. Hızlı ve yanlış tekrar, yanlış örüntüyü pekiştirir. Bu yüzden gölge boks, kum torbasından önce gelir.",
        ],
      },
      {
        type: 'steps',
        title: 'Cross mekaniği · katman katman',
        intro: 'Aynı zincir, her yumrukta farklı vurguyla tekrarlanır. Aşağıdaki sıra, gücün yerden ele akışını kurar.',
        items: [
          {
            title: 'Zemin teması',
            subtitle: 'Ayak ve topuk',
            level: 'Temel',
            steps: [
              'Arka ayak topuğunu dışa döndür; yerle teması koru.',
              'Ön ayak sabit kalsın; denge merkezi kaymasın.',
            ],
          },
          {
            title: 'Kalça rotasyonu',
            subtitle: 'Gücün motoru',
            level: 'Temel',
            steps: [
              'Kalçayı öne ve içe aç; gövde onu takip etsin.',
              'Ağırlığı arka ayaktan ön ayağa aktar.',
            ],
          },
          {
            title: 'Gövde ve omuz',
            subtitle: 'Aktarım',
            level: 'Orta',
            steps: [
              'Gövde dönerken omzu çene hizasına getir.',
              'Çeneyi omuz arkasına sakla.',
            ],
          },
          {
            title: 'Kol ve temas',
            subtitle: 'Bırakış',
            level: 'Orta',
            steps: [
              'Kolu uzatırken dirseği hafif bükülü tut.',
              'Temas anında nefes ver, bileği nötr koru.',
              'Hızla garda dön; açık kalma.',
            ],
          },
        ],
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'Bilek ve el sağlığı',
        body:
          'Eldiven, bileği tam korumaz. El sargısını (wrap) doğru uygula, bilek güçlendirme egzersizleri ekle. Ağrı veya şişlik varsa antrenmanı bırak; tekrarlayan bilek ağrısı, ileride ciddi sakatlığa dönüşebilir.',
      },
    ],
  },

  {
    id: 'tekme-biyomekanigi',
    title: 'Tekme Biyomekaniği: Kalça ve Destek',
    kicker: 'Rotasyon · Pivot · Denge',
    intro:
      'Tekmenin gücü bacaktan değil, kalça rotasyonundan ve destek ayağından gelir. Destek ayağını yönetemeyen, tekmeyi de yönetemez.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          "Roundhouse tekmesinde güç, destek ayağının pivotuyla başlar. Destek topuğu dışa döner, kalça hedefe yönelir, kaval yay çizerek gelir. Destek ayağı dönmezse, tekme sadece bacak savurması olur; güç ve denge kaybolur.",
          "Tekme yüksekliği, esneklikten çok teknikle ilgilidir. Kalça fleksiyonu, iç rotasyon ve gövde yan yatışı birleştiğinde yüksek tekme mümkün olur. Zorla esnetmek yerine, kalça mobilitesi ve tekme mekaniği birlikte çalışılır.",
          "Temas yüzeyi, tekme türüne göre değişir. Roundhouse'ta kaval (shin) veya ayak üstü; front kick'te ayak tabanı/topuk; side kick'te topuk; axe kick'te topuk. Yanlış temas yüzeyi, hem etkiyi azaltır hem sakatlanma riskini artırır.",
          "Tekme sonrası iniş, en çok ihmal edilen andır. Tekme atan bacak yere dönerken denge merkezde kalmalı; ayak kontrollü ve hazır düşmelidir. İnişte açık kalan dövüşçü, en savunmasız hâlindedir.",
          "Tekme savunması, tekme kadar tekniktir. Check, kaçış ve yakalama; her biri farklı mesafede kullanılır. Yakalanan tekme, tekme atan için büyük risk taşır; bu yüzden tekme sonrası hızla toparlanmak gerekir.",
        ],
      },
      {
        type: 'table',
        title: 'Tekme türleri ve mekanik',
        columns: [
          { key: 'tekme', label: 'Tekme' },
          { key: 'temas', label: 'Temas yüzeyi' },
          { key: 'anahtar', label: 'Kilit nokta' },
        ],
        rows: [
          { tekme: 'Roundhouse', temas: 'Kaval / ayak üstü', anahtar: 'Destek pivotu, kalça rotasyonu' },
          { tekme: 'Front (teep)', temas: 'Ayak tabanı', anahtar: 'Dizden öne itiş' },
          { tekme: 'Side kick', temas: 'Topuk', anahtar: 'Kalça ve gövde yan yatışı' },
          { tekme: 'Low kick', temas: 'Kaval', anahtar: 'Dış yüz, destek dönüşü' },
          { tekme: 'Axe kick', temas: 'Topuk', anahtar: 'Bacak yukarıdan iner' },
        ],
        note: 'Her tekmede destek ayağı ve denge, temas yüzeyinden önce gelir.',
      },
      {
        type: 'cards',
        title: 'Tekme hataları',
        columns: 2,
        items: [
          { icon: 'AlertTriangle', title: 'Destek dönmüyor', body: 'En sık hata. Destek topuğu dönmezse güç ve denge kaybolur.' },
          { icon: 'AlertTriangle', title: 'Gövde dik kalıyor', body: 'Yüksek tekmede gövde yan yatmalı; dik gövde kalça hareketini kısıtlar.' },
          { icon: 'AlertTriangle', title: 'Tekme sonrası donma', body: 'İnişte açık kalmak, karşı tekme için davetiye çıkarır.' },
          { icon: 'AlertTriangle', title: 'Zorla esneme', body: 'Isınmadan yüksek tekme, hamstring ve kalça sakatlığı üretir.' },
        ],
      },
    ],
  },

  {
    id: 'klincl-gures',
    title: 'Klinç ve Güreş Temelleri',
    kicker: 'Boyun · Underhook · Whizzer',
    intro:
      'Klinç, Muay Thai ve MMA\'nin gizli dilidir. Burada kazanan, kol gücüyle değil, pozisyon ve dengeyle kazanır.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          "Muay Thai klincinde amaç, rakibin boynunu kontrol etmek ve dizler için pozisyon almaktır. Bir el içten boyna, diğer el dıştan; dirsekler içe, alın rakibin alnına yakın. Bu pozisyon (plum) rakibin dengesini bozar ve diz mesafesi açar.",
          "Güreşte ise temel kavram underhook ve overhook'tur. Underhook, rakibin koltuk altından geçen kol kontrolüdür; rakibin kolunu yukarı kaldırır ve gövde kontrolü sağlar. Overhook (whizzer) ise dışarıdan kol sarmasıdır; sprawl sonrası rakibi kontrol etmek için kullanılır.",
          "Body lock, rakibin gövdesini kavrayıp kalça hizasında birleştirmektir. Bu pozisyon, rakibi kaldırmak veya yere almak için güçlü bir kaldıraç sağlar. Ama doğru yapılmazsa, rakibin ağırlığı sana biner.",
          "Klinç gücü, kavrama gücü değildir; kalça ve denge kontrolüdür. Rakibi kendi ağırlığına çekmek, onun dengesini bozmanın en verimli yoludur. Kol kuvvetiyle çekmek, çabuk tükenir.",
          "Klinç savunması, pozisyonu geri kazanmaktır. İç pozisyonu kaybettiysen, önce dirseğini içeri al, sonra alın pozisyonunu geri kazan. Panikle çekmek, daha çok pozisyon kaybettirir.",
        ],
      },
      {
        type: 'table',
        title: 'Klinç pozisyonları',
        columns: [
          { key: 'pozisyon', label: 'Pozisyon' },
          { key: 'kontrol', label: 'Kontrol' },
          { key: 'kullanim', label: 'Kullanım' },
        ],
        rows: [
          { pozisyon: 'Plum (boyun)', kontrol: 'Boyun ve denge', kullanim: 'Diz, denge kırma' },
          { pozisyon: 'Underhook', kontrol: 'Kol ve gövde', kullanim: 'Takedown, baskı' },
          { pozisyon: 'Overhook', kontrol: 'Dış kol', kullanim: 'Sprawl sonrası kontrol' },
          { pozisyon: 'Body lock', kontrol: 'Gövde', kullanim: 'Kaldırma, yere alma' },
        ],
        note: 'Pozisyon, güçten önce gelir. Doğru pozisyon, daha az güçle daha çok kontrol sağlar.',
      },
      {
        type: 'callout',
        tone: 'info',
        title: 'Klinç güvenliği',
        body:
          'Klinç çalışırken boyun ve omurga zorlanabilir. Isınma, boyun mobilitesi ve kontrollü tempo şarttır. Boyun ağrısı veya baş dönmesi varsa ara ver. Klinç, güç yarışı değil, teknik ve denge çalışmasıdır.',
      },
    ],
  },

  {
    id: 'yer-oyunu-temelleri',
    title: 'Yer Oyunu Temelleri',
    kicker: 'Guard · Mount · Sırt',
    intro:
      'Yer oyunu, pozisyon hiyerarşisiyle çalışır. Amaç, önce pozisyonu kazanmak; sonra bitiriciyi aramaktır.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          "Yer oyununda pozisyon hiyerarşisi vardır: guard (alt), yarım guard, yan kontrol, mount ve sırt. Her pozisyon, bir sonrakine geçiş için basamak oluşturur. Sırt kontrolü en üst, guard en alt basamaktır.",
          "Guard, alttaki dövüşçünün bacaklarını kullanarak üstteki rakibi kontrol ettiği pozisyondur. Kapalı guard, açık guard, yarım guard gibi türleri vardır. Guard'dan sweep (ters çevirme) veya submission (bitirici) aranır.",
          "Yan kontrol (side control), üstteki dövüşçünün rakibin göğsüne yanlamasına baskı yaptığı pozisyondur. Buradan mount'a veya submission'a geçilir. Alt pozisyondaki dövüşçü, kalça kaçışı (hip escape) ile guard'ı geri kazanmaya çalışır.",
          "Mount, üstteki dövüşçünün rakibin gövdesine oturduğu en baskın pozisyondur. Buradan armbar, triangle veya sırt kontrolüne geçilir. Alt pozisyondaki dövüşçü, köprü (bridge) ve kalça kaçışıyla pozisyonu değiştirmeye çalışır.",
          "Sırt kontrolü, rakibin arkasına geçip hook'ları (bacak kancaları) yerleştirmektir. Bu pozisyondan rear naked choke (RNC) en yüksek getirili bitiricidir. Sırt kontrolü, en kritik pozisyon olduğu için, rakibin sırtını yere getirmemek hayati önem taşır.",
        ],
      },
      {
        type: 'table',
        title: 'Temel submission\'lar',
        columns: [
          { key: 'submission', label: 'Bitirici' },
          { key: 'pozisyon', label: 'Pozisyon' },
          { key: 'hedef', label: 'Hedef bölge' },
        ],
        rows: [
          { submission: 'Rear naked choke', pozisyon: 'Sırt', hedef: 'Boyun' },
          { submission: 'Armbar', pozisyon: 'Mount / guard', hedef: 'Dirsek' },
          { submission: 'Triangle', pozisyon: 'Guard', hedef: 'Boyun/omuz' },
          { submission: 'Guillotine', pozisyon: 'Guard / ayakta', hedef: 'Boyun' },
          { submission: 'Kimura', pozisyon: 'Yan kontrol', hedef: 'Omuz' },
        ],
        note: 'Bitirici, pozisyondan sonra gelir. Pozisyonu kaybedip bitirici aramak, genelde ters teper.',
      },
      {
        type: 'cards',
        title: 'Yer oyunu ilkeleri',
        columns: 2,
        items: [
          { icon: 'Layers', title: 'Önce pozisyon', body: 'Bitiriciyi aramadan önce pozisyonu sağlamlaştır. Pozisyon, kontrolün temelidir.' },
          { icon: 'RotateCcw', title: 'Kalça kaçışı', body: 'Alt pozisyondan çıkışın temel hareketi. Kalçayı yana kaydır, çerçeve kur.' },
          { icon: 'Shield', title: 'Çerçeve', body: 'Kollar ve dizlerle mesafe aç. Çerçeve olmadan üst pozisyon baskısı ezici olur.' },
          { icon: 'Timer', title: 'Sakinlik', body: 'Yerde panik, enerjiyi tüketir. Nefes al, pozisyonu oku, küçük adımlarla ilerle.' },
        ],
      },
    ],
  },

  {
    id: 'enerji-sistemleri',
    title: 'Enerji Sistemleri ve Raunt Kondisyonu',
    kicker: 'ATP-PC · Glikolitik · Oksidatif',
    intro:
      'Dövüş, üç enerji sistemini aynı anda kullanır. Hangi sistemi ne zaman çalıştıracağını bilmek, raunt sonunda ayakta kalmayı belirler.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          "ATP-PC (fosfojen) sistemi, ilk 10 saniyedeki patlayıcı gücü sağlar. Bir yumruk, bir tekme, bir sprint bu sistemle çalışır. Bu sistem çabuk tükenir; bu yüzden patlayıcı hareketler arasında kısa dinlenme gerekir.",
          "Glikolitik sistem, 10 saniye ile 2 dakika arasındaki yoğun eforu karşılar. Bir raunt (3 dakika) büyük ölçüde glikolitik ve oksidatif sistemlerin karışımıdır. Bu sistemin yan ürünü laktik asittir; birikmesi kas yanması ve performans düşüşü yaratır.",
          "Oksidatif (aerobik) sistem, uzun süreli düşük-orta yoğunluklu eforu karşılar. Rauntlar arası toparlanma, bu sistemin kapasitesine bağlıdır. Aerobik kapasite ne kadar iyiyse, rauntlar arası dinlenmede o kadar hızlı toparlanırsın.",
          "Dövüş kondisyonu, bu üç sistemi birlikte çalıştırır. Interval koşu (ör. 30 saniye sprint / 90 saniye yürüyüş) glikolitik ve oksidatif sistemi; ağırlık çalışması ATP-PC'yi; uzun mesafe koşu oksidatif tabanı geliştirir.",
          "Raunt simülasyonu, en branşa özgü kondisyon çalışmasıdır. 3 dakika yoğun, 1 dakika dinlenme döngüsü; maç ritmini taklit eder. Bu çalışma, teknik ve kondisyonu birleştirir; çünkü yorgunken teknik bozulur.",
        ],
      },
      {
        type: 'table',
        title: 'Enerji sistemleri',
        columns: [
          { key: 'sistem', label: 'Sistem' },
          { key: 'sure', label: 'Süre' },
          { key: 'ornek', label: 'Antrenman' },
        ],
        rows: [
          { sistem: 'ATP-PC', sure: '0–10 sn', ornek: 'Patlayıcı kuvvet, ağırlık, sprint' },
          { sistem: 'Glikolitik', sure: '10 sn–2 dk', ornek: 'Interval, raunt simülasyonu' },
          { sistem: 'Oksidatif', sure: '2 dk+', ornek: 'Uzun koşu, düşük yoğunluk' },
        ],
        note: 'Dövüş, üç sistemin karışımıdır; tek sistemi aşırı çalıştırmak dengeyi bozar.',
      },
      {
        type: 'callout',
        tone: 'info',
        title: 'Yorgunluk ve teknik',
        body:
          'Kondisyonun gerçek testi, yorgunken teknik kalitesidir. Yorulduğunda gard düşüyor, adımlar ağırlaşıyor, karar gecikiyorsa; kondisyon eksik demektir. Bu yüzden kondisyon çalışması, teknik çalışmadan ayrı düşünülmemelidir.',
      },
    ],
  },
]
