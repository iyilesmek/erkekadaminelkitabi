import { topicsExtra } from './topics-extra.js'

const baseTopics = {
  'temel-mekanik': {
    slug: 'temel-mekanik',
    title: 'Temel Mekanik ve Terimler',
    eyebrow: 'Temeller · 01',
    intro:
      'Otomobil dünyası dışarıdan karmaşık görünür; oysa birkaç temel prensibi anladığında kaputun altındaki her parça anlam kazanır. Bu modülde gücün nasıl üretildiğini, tekerleklere nasıl iletildiğini ve ilanlardaki teknik terimlerin ne anlattığını öğreneceksin.',
    sections: [
      {
        type: 'stats',
        items: [
          { value: '1 HP', label: 'yaklaşık 0,746 kW', note: 'Beygir gücü, motorun güç çıkışını ifade eder.' },
          { value: 'Nm', label: 'tork birimi', note: 'Döndürme kuvveti; yokuşta ve kalkışta hissedilir.' },
          { value: 'kg/HP', label: 'ağırlık-güç oranı', note: '10 kg/HP altı sportif kabul edilir.' },
        ],
      },
      {
        type: 'text',
        title: 'Beygir gücü mü, tork mu?',
        body: [
          'Beygir gücü (HP), motorun birim zamanda ne kadar iş yapabildiğini anlatır. Kabaca “arabanın ne kadar hızlı gidebileceği” ile ilişkilidir. Tork (Nm) ise motorun döndürme kuvvetidir; “o hıza ne kadar çabuk ulaşacağını” ve yokuşta ne kadar rahat tırmanacağını belirler.',
          'Aynı beygir gücüne sahip iki araçtan torku yüksek olan, günlük kullanımda daha rahat hissettirir. Çünkü motoru daha düşük devirde fazla güç üretir; sık vites değiştirmen gerekmez. Turbo beslemeli motorlar ve dizeller bu yüzden düşük devirde güçlü hisseder.',
        ],
      },
      {
        type: 'compare',
        left: {
          title: 'Beygir gücü (HP)',
          kicker: 'Hız ve performans',
          items: [
            'Yüksek süratte ve uzun düzlüklerde belirleyicidir.',
            '0-100 km/s ve maksimum hız verilerini etkiler.',
            'Motorun üst devirlerdeki çıkışını gösterir.',
            'Yarış ve otoyol performansı için kritik.',
          ],
        },
        right: {
          title: 'Tork (Nm)',
          kicker: 'Çekiş ve rahatlık',
          items: [
            'Kalkışta, yokuşta ve tam yükte hissedilir.',
            'Düşük devirde güçlüyse sürüş daha rahattır.',
            'Dizel ve turbo motorların en büyük avantajı.',
            'Karavan, römork ve ağır yük için önemlidir.',
          ],
        },
      },
      {
        type: 'figure',
        image: 'engine-bay',
        kicker: 'Gerçek görsel',
        title: 'Kaputun altında ne var?',
        alt: 'Açık kaputun altında benzinli motor bölmesi',
        caption: 'Motor bölmesinde hava filtresi, akü, soğutma suyu deposu, kayışlar ve egzoz manifoldu bir arada çalışır. İlanlardaki “motor temiz” ifadesi görsel olarak bu bölmenin bakımını anlatır.',
      },
      {
        type: 'cards',
        title: 'Çekiş sistemleri: güç hangi tekerleğe gider?',
        items: [
          {
            title: 'FWD — Önden çekiş',
            tag: 'En yaygın',
            body: 'Motor gücünü ön tekerleklere iletir. Üretimi ekonomik, iç hacmi geniş ve karlı yollarda öngörülebilirdir. Hızlı virajlarda burun kayma eğilimi (understeer) artabilir.',
          },
          {
            title: 'RWD — Arkadan itiş',
            tag: 'Sürüş odaklı',
            body: 'Gücü arka tekerleklere gönderir. Direksiyon ile gaz arasında daha temiz bir ayrım sunar; BMW ve Mercedes’in imzasıdır. Islak/karlı zeminde arka kayma riski daha yüksektir.',
          },
          {
            title: 'AWD — Sürekli dört çeker',
            tag: 'Tutuş',
            body: 'Gücü ön ve arka aks arasında otomatik dağıtır. Yağmur, kar ve kaygan zeminde güven artar; yakıt tüketimi ve bakım maliyeti biraz yükselir.',
          },
          {
            title: '4WD — Gerçek dört çeker',
            tag: 'Arazi',
            body: 'Genellikle kilitli diferansiyel ve düşük vitesle gelir. Ağır arazi, çamur ve tırmanma için tasarlanmıştır. Her 4WD araç gerçek arazi aracı değildir; AWD ile karıştırma.',
          },
        ],
      },
      {
        type: 'table',
        title: 'Şanzıman tipleri',
        columns: ['Tip', 'Karakter', 'Artı', 'Eksi'],
        rows: [
          ['Manuel', 'Sürücü debriyaj ve vitesi yönetir', 'Ucuz, dayanıklı, tam kontrol', 'Yoğun trafikte yorucu'],
          ['Tam otomatik (tork konvertörlü)', 'Yumuşak ve sarsıntısız geçiş', 'En konforlu ve dayanıklı', 'Biraz daha fazla yakıt tüketimi'],
          ['Çift kavramalı (DSG/DCT)', 'İki kavrama sırayla hazır bekler', 'Çok hızlı ve sportif geçiş', 'Dur-kalk trafikte ısınma, hassas bakım'],
          ['CVT', 'Kademesiz, kayış/zincirli', 'Ekonomik ve pürüzsüz', 'Monoton sürüş hissi, yüksek torkta sınırlı'],
          ['AMT / Yarı otomatik', 'Manuel şanzımanı robot yönetir', 'Ucuz otomatik deneyim', 'Geçişlerde sarsıntı, yavaş tepki'],
        ],
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'İlan okurken altın kural',
        body: 'Sadece beygir gücüne bakma. Aracın ağırlığını, torkunu, şanzıman tipini ve ağırlık-güç oranını birlikte değerlendir. 1.0 litrelik turbo bir motor, iyi bir şanzımanla 1.6 atmosferikten daha canlı hissettirebilir.',
      },
      {
        type: 'faq',
        items: [
          {
            q: 'Daha yüksek beygir her zaman daha iyi mi?',
            a: 'Hayır. Güç arttıkça yakıt, sigorta, lastik ve bakım maliyetleri de artar. Günlük şehir kullanımında 100-150 HP çoğu sürücüye yeter.',
          },
          {
            q: 'Dizel neden daha çok tork üretir?',
            a: 'Dizel yakıt yüksek sıkıştırma oranında kendiliğinden ateşlenir. Bu yüksek basınç, düşük devirde güçlü bir döndürme kuvveti sağlar.',
          },
          {
            q: 'AWD ile 4WD aynı şey mi?',
            a: 'Günlük kullanımda çoğu zaman karıştırılır. AWD gücü otomatik dağıtan yol odaklı bir sistemdir; 4WD ise genellikle arazi için kilitlenebilir diferansiyel ve düşük vites sunar.',
          },
        ],
      },
    ],
    takeaways: [
      'Beygir hızı, tork çekişi anlatır; ikisi birlikte değerlendirilmelidir.',
      'FWD ekonomik, RWD sürüş odaklı, AWD/4WD tutuş ve arazi odaklıdır.',
      'DSG hızlıdır ama bakımı hassastır; tam otomatik konforda öndedir.',
      'Ağırlık-güç oranı, kağıt üzerindeki beygirden daha gerçekçi bir performans göstergesidir.',
    ],
  },

  'nasil-calisir': {
    slug: 'nasil-calisir',
    title: 'Araç Nasıl Çalışır?',
    eyebrow: 'Temeller · 02',
    intro:
      'Bir otomobilin kalbinde, saniyede onlarca kez tekrarlanan küçük bir patlama döngüsü vardır. Bu modülde yakıtın enerjisini tekerleğe ulaştıran zinciri ve motoru ayakta tutan yardımcı sistemleri keşfedeceksin.',
    sections: [
      {
        type: 'lead',
        body: 'İçten yanmalı bir motor, yakıt-hava karışımını kapalı bir silindirde yakarak ısı ve basınç üretir. Bu basınç pistonu iter; pistonun doğrusal hareketi krank miliyle dönme hareketine çevrilir. Dört zamanlı çevrim, bu işi düzenli aralıklarla tekrarlar.',
      },
      {
        type: 'engineCycle',
        title: 'Dört zamanlı çevrim',
        items: [
          {
            name: '1. Emme',
            short: 'Hava-yakıt içeri',
            body: 'Piston aşağı inerken emme supabı açılır. Silindir, hava (benzinlide yakıtla karışmış) ile dolar. Dizelde yalnızca hava girer.',
            color: '#22d3ee',
          },
          {
            name: '2. Sıkıştırma',
            short: 'Basınç ve ısı',
            body: 'Supaplar kapanır, piston yukarı çıkar. Karışım sıkışır; sıcaklık ve basınç yükselir. Dizelde bu adım ateşlemeyi başlatacak kadar ısı üretir.',
            color: '#a78bfa',
          },
          {
            name: '3. Ateşleme',
            short: 'Kontrollü patlama',
            body: 'Benzinlide buji kıvılcım çıkarır; dizelde mazot yüksek basınçla püskürtülür ve kendiliğinden tutuşur. Genleşen gaz pistonu aşağı iter.',
            color: '#ff8a3d',
          },
          {
            name: '4. Egzoz',
            short: 'Yanmış gaz dışarı',
            body: 'Egzoz supabı açılır, yanmış gazlar dışarı atılır. Piston yukarı çıkar ve çevrim yeniden başlar. Dört zaman = krank milinde iki tam tur.',
            color: '#34d399',
          },
        ],
      },
      {
        type: 'figure',
        image: 'engine-block',
        kicker: 'Gerçek görsel',
        title: 'Silindir bloğu: motorun iskeleti',
        alt: 'Tezgah üzerinde sökülmüş silindir blokları',
        caption: 'Pistonlar bu bloktaki silindirlerin içinde iner çıkar. Blok; krank mili, su ceketleri ve yağ kanallarını barındırır. Motor hacmi, bu silindirlerin toplam hacmidir.',
      },
      {
        type: 'cards',
        title: 'Güç nasıl tekerleğe ulaşır?',
        items: [
          { title: 'Motor', body: 'Yakıtın kimyasal enerjisini dönme hareketine çevirir. Krank mili, pistonların hareketini toplar.' },
          { title: 'Debriyaj / tork konvertörü', body: 'Motor ile şanzıman arasında bağlantı kurar. Manuelde debriyaj, otomatikte tork konvertörü veya kavrama devreye girer.' },
          { title: 'Şanzıman', body: 'Motor devrini tekerlek hızına uygun orana çevirir. Düşük viteste tork, yüksek viteste hız artar.' },
          { title: 'Diferansiyel', body: 'Dönme hareketini tekerleklere dağıtır; virajda iç ve dış tekerleğin farklı hızda dönmesini sağlar.' },
          { title: 'Akslar ve tekerlekler', body: 'Son aktarma organlarıdır. Lastik, motorun ürettiği kuvveti yola aktaran tek temas noktasıdır.' },
          { title: 'Egzoz', body: 'Yanmış gazları yönlendirir, sesi azaltır ve katalizör/partikül filtresiyle emisyonu temizler.' },
        ],
      },
      {
        type: 'text',
        title: 'Motoru ayakta tutan sistemler',
        body: [
          'Yakıt sistemi, doğru miktarda yakıtı doğru anda silindire gönderir. Ateşleme sistemi benzinlide bujiye kıvılcım verir. Soğutma sistemi motoru ideal sıcaklıkta tutar; aşırı ısınma contanın yanmasına ve ciddi hasara yol açar.',
          'Yağlama sistemi ise hareketli parçalar arasında film oluşturur. Yağ basıncı düştüğünde motoru durdurmak hayati önemdedir; birkaç dakika bile yatak sarmasına neden olabilir. Elektrik sistemi ise marş, ateşleme, sensörler ve konfor donanımlarını besler.',
        ],
      },
      {
        type: 'compare',
        left: {
          title: 'Benzinli motor',
          kicker: 'Buji ile ateşleme',
          items: [
            'Daha sessiz ve titreşimsiz çalışır.',
            'Yüksek devirde canlıdır, sürüş keyfi yüksektir.',
            'Genellikle satın alma fiyatı daha uygundur.',
            'Litre başına yakıt maliyeti dizelden yüksektir.',
          ],
        },
        right: {
          title: 'Dizel motor',
          kicker: 'Sıkıştırma ile ateşleme',
          items: [
            'Düşük devirde yüksek tork üretir.',
            'Uzun yolda yakıt tüketimi düşüktür.',
            'Motor sesi ve titreşimi daha belirgindir.',
            'Enjeksiyon, turbo ve partikül filtresi bakımı hassastır.',
          ],
        },
      },
      {
        type: 'figure',
        image: 'engine-cutaway',
        kicker: 'Kesit model',
        title: 'Silindirin içinde ne oluyor?',
        alt: 'Kesiti açılmış motor modeli',
        caption: 'Kesit modellerde piston, supap ve yanma odası aynı anda görülür. Dört zamanlı çevrimde supaların ne zaman açılıp kapandığını bu tür modellerde takip etmek kolaydır.',
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'Turbo motorlu araçla durmadan önce',
        body: 'Uzun ve zorlu bir sürüşten sonra motoru hemen stop etmek, turbonun içindeki yağın soğumasına fırsat vermez. 30-40 saniye rölantide çalıştırmak turbo ömrünü uzatır.',
      },
      {
        type: 'faq',
        items: [
          {
            q: 'Motor hacmi büyükse her zaman daha güçlü mü?',
            a: 'Hayır. Turbo ve doğrudan enjeksiyon sayesinde küçük hacimli motorlar, eski büyük motorların gücüne ulaşabilir. Önemli olan motorun tasarımı, basıncı ve şanzıman uyumudur.',
          },
          {
            q: 'Rölanti neden dalgalanır?',
            a: 'Kirli gaz kelebeği, hava kaçağı, arızalı sensör veya ateşleme problemi olabilir. Basit bir arıza gibi görünse de yakıt tüketimini ve emisyonu artırır.',
          },
          {
            q: 'Motor yağı ne sıklıkla değişmeli?',
            a: 'Üreticinin bakım planı belirleyicidir. Kısa mesafe ve dur-kalk kullanımda önerilen aralığı erkene çekmek motor ömrünü uzatır.',
          },
        ],
      },
    ],
    takeaways: [
      'Dört zaman: emme, sıkıştırma, ateşleme, egzoz.',
      'Motor gücü sırasıyla debriyaj, şanzıman, diferansiyel ve akslar üzerinden tekerleğe gider.',
      'Soğutma ve yağlama arızaları en pahalı motor hasarlarının başında gelir.',
      'Turbo motorlarda stop öncesi kısa rölanti turboyu korur.',
    ],
  },

  guvenlik: {
    slug: 'guvenlik',
    title: 'Güvenlik Sistemleri',
    eyebrow: 'Sürüş · 05',
    intro:
      'Modern otomobillerin çoğu, kaza anında seni korumak için tasarlanmış görünmez bir ağla çevrilidir. Ancak bu sistemlerin ne yaptığını ve ne yapmadığını bilmek, güvenli sürüşün ilk adımıdır.',
    sections: [
      {
        type: 'lead',
        body: 'Güvenlik iki katmandır: kaza öncesi aktif güvenlik (fren, tutuş, elektronik yardımcılar) ve kaza anında pasif güvenlik (kabin, kemer, hava yastığı, darbe emici bölgeler). Bir aracın “sağlam” hissettirmesi, tek başına güvenli olduğu anlamına gelmez.',
      },
      {
        type: 'cards',
        title: 'Hayat kurtaran elektronik sistemler',
        items: [
          {
            title: 'ABS — Kilitlenme karşıtı fren',
            tag: 'Zorunlu',
            body: 'Tekerleklerin kilitlenmesini önler. Panik frende direksiyon hakimiyetini korur. Fren mesafesini her koşulda kısaltmaz; asıl faydası yönlendirebilmektir.',
          },
          {
            title: 'ESP — Elektronik stabilite',
            tag: 'Zorunlu',
            body: 'Savrulmayı algılar ve tek tek tekerleklere fren uygulayarak aracı yola sokar. Özellikle ıslak zeminde ve ani manevralarda kritiktir.',
          },
          {
            title: 'EBD — Fren kuvveti dağıtımı',
            tag: 'ABS ile birlikte',
            body: 'Fren kuvvetini ön/arka ve sağ/sol arasında dengeler. Yük transferine göre tekerleklere farklı basınç uygular.',
          },
          {
            title: 'TCS / ASR — Patinaj kontrolü',
            tag: 'Tutuş',
            body: 'Gaz basınca tekerleklerin boşa dönmesini engeller; motor gücünü keser veya fren uygular. Karlı zeminde kalkışı kolaylaştırır.',
          },
          {
            title: 'Hava yastıkları',
            tag: 'Pasif',
            body: 'Kemerle birlikte çalışır. Kemer takılmazsa hava yastığı yaralanma riskini artırabilir. Direksiyon simidine çok yakın oturmak da riski büyütür.',
          },
          {
            title: 'ADAS — Sürüş destekleri',
            tag: 'Yeni nesil',
            body: 'Şerit takibi, kör nokta uyarısı, otomatik acil fren ve adaptif hız sabitleyici gibi sistemlerdir. Sürücünün yerini almaz; dikkatini destekler.',
          },
        ],
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'ABS ile ilgili en yaygın yanlış',
        body: 'ABS fren mesafesini kısaltmaz. Kilitlenmeyi önleyerek direksiyon kontrolünü korur. Çakıl, kar veya buzda ABS’li bir araç daha uzun mesafede durabilir. Bu yüzden hızını zemine göre ayarla.',
      },
      {
        type: 'text',
        title: 'Neden modern arabalar kazada ezilir?',
        body: [
          'Darbe emici bölgeler (crumple zone) bilinçli olarak katlanır. Amaç, çarpışma enerjisini kaporta ve şasi parçalarının deformasyonuyla emmek; bu enerjiyi doğrudan yolculara iletmemektir. Eski araçların kalın sacı sağlam görünse de enerjiyi emmek yerine kabine aktarabilir.',
          'Yolcu kabini ise yüksek dayanımlı çelik kafesle korunur. Doğru tasarlanmış bir araçta motor bölmesi ezilirken kabin şeklini korur. Bu yüzden “kaporta kalınlığı” tek başına güvenlik göstergesi değildir.',
        ],
      },
      {
        type: 'gallery',
        items: [
          {
            image: 'crash-test',
            alt: 'Çarpışma testi sonrası deforme olmuş otomobil',
            caption: 'Çarpışma testinde ön bölüm bilinçli olarak ezilir; yolcu kabini şeklini korur. Euro NCAP puanı bu davranışı ölçer.',
          },
          {
            image: 'airbag',
            alt: 'Kazada açılmış hava yastıkları',
            caption: 'Hava yastığı kemerin yerini almaz; kemerle birlikte çalışır. Direksiyona çok yakın oturmak yaralanma riskini artırır.',
          },
        ],
      },
      {
        type: 'table',
        title: 'Euro NCAP yıldızları ne anlatır?',
        columns: ['Başlık', 'Neye bakar?', 'Neden önemli?'],
        rows: [
          ['Yetişkin yolcu', 'Ön, yan ve arkadan çarpışma testleri', 'Kabin ve kemer sisteminin koruma seviyesi'],
          ['Çocuk yolcu', 'Koltuk ve ISOFIX uyumu', 'Çocuk koltuğunun doğru konumlandırılması'],
          ['Yaya / kırılgan yol kullanıcısı', 'Tampon ve kaput tasarımı', 'Çarpma anında yaya yaralanma riski'],
          ['Güvenlik yardımcıları', 'ABS, ESP, şerit desteği, acil fren', 'Kaza önleme teknolojilerinin etkinliği'],
        ],
      },
      {
        type: 'checklist',
        id: 'guvenlik-kontrol',
        title: 'Her yola çıkmadan önce',
        items: [
          'Kemerler takılı, baş destekleri doğru hizada.',
          'Lastik basıncı ve diş derinliği yeterli.',
          'Camlar, aynalar ve farlar temiz.',
          'Çocuk koltuğu ISOFIX’e kilitli.',
          'Gösterge panelinde kırmızı uyarı yok.',
          'Yakıt/şarj seviyesi yol için yeterli.',
        ],
      },
    ],
    takeaways: [
      'ABS yönlendirmeyi korur; fren mesafesini garanti etmez.',
      'ESP savrulmayı önler, ama fizik kurallarını değiştirmez.',
      'Hava yastığı kemerle birlikte çalışır.',
      'Modern araçlarda ezilen kaporta, enerjiyi emen güvenlik tasarımıdır.',
    ],
  },

  'surus-dinamigi': {
    slug: 'surus-dinamigi',
    title: 'Sürüş Dinamiği',
    eyebrow: 'Sürüş · 06',
    intro:
      'Bir arabanın limitlerini hissetmek, sadece hızlı sürmek değildir. Ağırlığın tekerlekler arasında nasıl transfer olduğunu, hangi aksın önce kayacağını ve süspansiyonun bu dengeyi nasıl değiştirdiğini anlamaktır.',
    sections: [
      {
        type: 'lead',
        body: 'Lastikler yola aynı anda üç kuvvet uygular: hızlanma, frenleme ve yön değiştirme. Bu üçünün toplamı lastiğin tutunma sınırını aşarsa kayma başlar. Sürüş dinamiği, bu sınırı mümkün olduğunca geniş ve öngörülebilir tutma sanatıdır.',
      },
      {
        type: 'compare',
        left: {
          title: 'Understeer — Önden kayma',
          kicker: 'Burun dışarı kaçar',
          items: [
            'Genellikle FWD araçlarda görülür.',
            'Direksiyon çevrilse de araç düz gitmeye devam eder.',
            'Aşırı hız veya erken gaz girişi tetikler.',
            'Çözüm: gazdan çek, hafif frenle ön aksa yük ver.',
          ],
        },
        right: {
          title: 'Oversteer — Arkadan kayma',
          kicker: 'Arka savrulur',
          items: [
            'Genellikle RWD araçlarda görülür.',
            'Arka tekerlekler tutunmayı kaybeder, araç döner.',
            'Virajda fazla gaz veya ani gaz kesme tetikler.',
            'Çözüm: kontra direksiyon, gazı nazikçe dengele.',
          ],
        },
      },
      {
        type: 'cards',
        title: 'Süspansiyon: konfor ve tutuş dengesi',
        items: [
          {
            title: 'Torsiyon çubuğu',
            tag: 'Ekonomik',
            body: 'Arka iki tekerlek bir demir çubukla bağlıdır. Bir tekerleğin çukuru diğerini de etkiler. Maliyet düşüktür; keskin virajlarda arka aksın limiti daha erken gelir.',
          },
          {
            title: 'Bağımsız süspansiyon',
            tag: 'Konfor + tutuş',
            body: 'Her tekerlek yoldaki bozukluklara kendi başına tepki verir. D segmenti araçlarda ve sürüş odaklı C segmentlerinde yaygındır. Hem konfor hem viraj tutuşu daha iyidir.',
          },
          {
            title: 'Adaptif süspansiyon',
            tag: 'Premium',
            body: 'Amortisör sertliğini yol ve sürüş moduna göre değiştirir. Konfor ile sportiflik arasında otomatik denge kurar; bakım maliyeti yüksektir.',
          },
          {
            title: 'Hava süspansiyon',
            tag: 'Lüks',
            body: 'Yükseklik ve sertliği ayarlar. SUV’larda arazi modu, lüks sedanlarda otoyol konforu sağlar. Kompresör ve körük arızaları pahalıdır.',
          },
        ],
      },
      {
        type: 'table',
        title: 'Fren sistemleri',
        columns: ['Tip', 'Nerede?', 'Artı', 'Eksi'],
        rows: [
          ['Disk fren', 'Modern araçların çoğu, dört teker', 'Isıyı hızlı atar, yağmurda güvenilir', 'Maliyet ve toz üretimi daha yüksek'],
          ['Kampana fren', 'Genellikle arka aks, ekonomik araçlar', 'Ucuz, kapalı yapı, park freniyle uyumlu', 'Isınınca performans düşer, bakımı zahmetli'],
          ['Havalandırmalı disk', 'Ön aks, performanslı araçlar', 'Yoğun kullanımda soğuma üstün', 'Daha pahalı, büyük jant gerektirebilir'],
          ['Karbon-seramik', 'Süper spor otomobiller', 'Muazzam dayanım ve hafiflik', 'Çok yüksek maliyet, soğukken zayıf'],
        ],
      },
      {
        type: 'gallery',
        items: [
          {
            image: 'suspension',
            alt: 'Şasi üzerinde arka süspansiyon ve elektrik motoru',
            caption: 'Amortisör, yay ve salıncaklar tekerleği yola bastırır. Yıpranmış amortisör lastiğin yoldan ayrılmasına ve fren mesafesinin uzamasına yol açar.',
          },
          {
            image: 'brake-disc',
            alt: 'Jant arkasında disk fren ve kırmızı kaliper',
            caption: 'Disk fren ısıyı hızlı atar; kaliper balatayı diske bastırır. Balata kalınlığı ve disk yüzeyi düzenli kontrol edilmelidir.',
          },
        ],
      },
      {
        type: 'text',
        title: 'Ağırlık transferi neden her şeyi değiştirir?',
        body: [
          'Frene bastığında ağırlık ön tekerleklere, gaz verdiğinde arkaya, virajda ise dış tarafa transfer olur. Ön tekerlekler daha fazla yük alınca tutuşları artar ama direksiyon tepkisi ağırlaşır. Virajın dışındaki tekerlekler daha fazla yük taşır; bu yüzden virajda içteki tekerleğin frenlenmesi aracı döndürmeye yardımcı olur.',
          'Bu yüzden yumuşak ve akıcı girdiler hızlı ve sert hareketlerden daha fazla tutuş sağlar. Direksiyon, gaz ve fren aynı anda maksimum kullanıldığında lastiğin tutunma bütçesi tükenir.',
        ],
      },
      {
        type: 'callout',
        tone: 'danger',
        title: 'Limitleri trafikte deneme',
        body: 'Kayma karakterlerini ve fren limitlerini halka açık yolda keşfetmek hem senin hem de diğer sürücülerin hayatını riske atar. Bu bilgileri güvenli sürüş eğitimi veya kapalı pist ortamında pratiğe dönüştür.',
      },
      {
        type: 'faq',
        items: [
          {
            q: 'Önden çekişli araç karda neden daha iyi?',
            a: 'Motor ağırlığı ön tekerleklerin üzerinde olduğu için çekiş artar. Ancak direksiyon ve gaz aynı tekerlekler üzerinde çalıştığı için limit aşılırsa burun kayar.',
          },
          {
            q: 'Sert süspansiyon her zaman daha iyi yol tutuş mu?',
            a: 'Hayır. Çok sert süspansiyon lastiğin yoldan ayrılmasına neden olabilir. Doğru ayar, lastiği yola bastıran süspansiyondur; konfor ve tutuş bir denge işidir.',
          },
        ],
      },
    ],
    takeaways: [
      'Understeer burun, oversteer arka aksın tutunma kaybıdır.',
      'Ağırlık transferi fren, gaz ve virajda tutuşu değiştirir.',
      'Bağımsız süspansiyon konfor ve tutuşta avantaj sağlar.',
      'Disk fren ısıyı daha iyi atar; kampana ekonomik ama zayıftır.',
    ],
  },

  'yolda-kalirsan': {
    slug: 'yolda-kalirsan',
    title: 'Yolda Kalırsan',
    eyebrow: 'Bakım · 08',
    intro:
      'Yolda kalmak can sıkıcı olabilir; panik yapmak ise tehlikeli. Bu modülde akü takviyesinden lastik değişimine, hararetten kaza sonrası güvenliğe kadar ihtiyaç duyabileceğin temel müdahaleleri adım adım bulacaksın.',
    sections: [
      {
        type: 'callout',
        tone: 'danger',
        title: 'Önce güvenlik',
        body: 'Aracı mümkünse emniyet şeridinin dışına, düz bir zemine çek. Dörtlüleri yak, reflektörü aracın 150 metre gerisine yerleştir (otoyolda daha uzağa). Yeleğini giy ve yolcuları bariyerin arkasına al. Trafiğin içinde tamir yapma.',
      },
      {
        type: 'steps',
        title: 'Akü takviyesi (jump start)',
        items: [
          { title: 'Kabloları hazırla', body: 'Kırmızı (+) ve siyah (−) takviye kablolarını kullan. İki aracın da kontağı kapalı olsun. Akülerin voltajı aynı olmalı.' },
          { title: 'Kırmızıyı bağla', body: 'Kırmızı kablonun bir ucunu boş akünün (+), diğer ucunu dolu akünün (+) kutbuna bağla.' },
          { title: 'Siyahı bağla', body: 'Siyah kablonun bir ucunu dolu akünün (−) kutbuna, diğer ucunu boş aracın motor bloğunda boyasız metal bir yüzeye bağla. Kıvılcım riskini azaltır.' },
          { title: 'Çalıştır ve bekle', body: 'Dolu aracı çalıştır, birkaç dakika bekle. Sonra boş aracı çalıştır. Çalışmazsa kabloları ısıtmadan kısa aralıklarla dene.' },
          { title: 'Güvenli sök', body: 'Önce siyah (−) kabloyu, sonra kırmızı (+) kabloyu sök. Boş araçla en az 20-30 dakika yol al ki akü biraz şarj olsun.' },
        ],
      },
      {
        type: 'figure',
        image: 'jump-start',
        kicker: 'Gerçek görsel',
        title: 'Takviye kablosu nasıl görünür?',
        alt: 'Akü takviye kabloları ve maşaları',
        caption: 'Kırmızı maşa (+) kutba, siyah maşa şasiye bağlanır. Kabloların uçları birbirine değmemeli; sıra her zaman kırmızıdan siyaha doğru ilerler.',
      },
      {
        type: 'steps',
        title: 'Lastik değişimi',
        items: [
          { title: 'Aracı düz zemine al', body: 'El frenini çek, vitesi park konumuna al. Dörtlüleri yak. Kriko için sağlam zemin seç.' },
          { title: 'Bijonları gevşet', body: 'Araç yerdeyken bijonları çapraz sırayla yarım tur gevşet. Krikoda havadayken sökmeye çalışma.' },
          { title: 'Krikoyla kaldır', body: 'Krikoyu üreticinin gösterdiği kaldırma noktasına yerleştir. Tekerlek yerden 2-3 cm kalkana kadar kaldır.' },
          { title: 'Tekerleği sök ve değiştir', body: 'Bijonları tamamen sök, tekerleği çıkar. Stepneyi yerleştir ve bijonları elle başlat.' },
          { title: 'İndir ve çapraz sık', body: 'Aracı indir, bijonları yıldız/çapraz sırayla sık. Stepne hız limitini ve basıncını kontrol et.' },
        ],
      },
      {
        type: 'text',
        title: 'Hararet yaparsa',
        body: [
          'Sıcaklık göstergesi kırmızı bölgeye yaklaşıyorsa klimayı kapat, kaloriferi aç ve aracı güvenli bir yerde durdur. Motoru hemen kapatmak yerine birkaç dakika rölantide çalıştırmak sıcaklığı düşürebilir; ancak duman veya buhar varsa hemen stop et.',
          'Motor sıcakken radyatör kapağını ASLA açma. Basınçlı kaynar su yüzüne fışkırabilir. Soğumasını bekle, seviyeyi kontrol et ve eksikse uygun antifriz karışımıyla tamamla. Aynı arıza tekrarlıyorsa kaçak veya fan arızası vardır; yola devam etme.',
        ],
      },
      {
        type: 'cards',
        title: 'Acil durum çantası',
        items: [
          { title: 'Reflektör ve yelek', body: 'Görünürlük için ilk iki malzeme. Otoyolda reflektörü daha uzağa koy.' },
          { title: 'Takviye kablosu', body: 'Akü bitmesi en sık yolda kalma nedenlerinden biridir. Kablo kalınlığı aracın motoruna uygun olmalı.' },
          { title: 'Kriko ve bijon anahtarı', body: 'Aracın kendi ekipmanı yeterli olmayabilir; lastik değişimini daha önce bir kez dene.' },
          { title: 'El feneri ve eldiven', body: 'Gece ve kirli işler için. Eldiven hem elini hem de farlarını korur.' },
          { title: 'İlk yardım çantası', body: 'Steril gazlı bez, yara bandı, eldiven, makas ve acil temas listesi.' },
          { title: 'Powerbank ve şarj kablosu', body: 'Telefonun bitmesi, yardım çağırmayı zorlaştırır. Aracın 12V çıkışı da yedek olabilir.' },
        ],
      },
      {
        type: 'steps',
        title: 'Fren arızası hissederen',
        items: [
          { title: 'Panikleme', body: 'Direksiyonu sıkı tut, dörtlüleri yak. Fren pedalı boşaldıysa motor frenini kullan: vitesi kademeli olarak düşür.' },
          { title: 'El frenini kademeli çek', body: 'Ani çekmek savrulmaya neden olabilir. Yavaşça ve kademeli uygula.' },
          { title: 'Güvenli kaçış alanı seç', body: 'Boş bir alan, yokuş yukarı bir rampa veya bariyer öncesi güvenli bir noktaya yönel. Direksiyonla engelden kaçın.' },
        ],
      },
      {
        type: 'faq',
        items: [
          {
            q: 'Stepneyle ne kadar hız yapabilirim?',
            a: 'Stepnenin üzerindeki hız ve mesafe limitine uy. Genellikle 80 km/s ve kısa mesafe önerilir. En kısa sürede gerçek lastiği tamir ettir.',
          },
          {
            q: 'Akü bitmişse iterek çalıştırabilir miyim?',
            a: 'Manuel vitesli bazı araçlarda mümkün olabilir ancak modern araçlarda elektronik sistemler nedeniyle risklidir. Otomatik şanzımanda kesinlikle denemeyin.',
          },
        ],
      },
    ],
    takeaways: [
      'Yolda kaldığında ilk iş görünürlük ve güvenli konumdur.',
      'Takviyede sıra: kırmızı (+), siyah (−), çalıştır, önce siyahı sök.',
      'Bijonları araç yerdeyken gevşet, indirdikten sonra çapraz sık.',
      'Sıcak motorun radyatör kapağını asla açma.',
    ],
  },

  'ikinci-el': {
    slug: 'ikinci-el',
    title: 'İkinci El Rehberi',
    eyebrow: 'Satın Alma · 09',
    intro:
      'İkinci el araç almak, bilgi ve sabır işidir. İlan fotoğrafına değil, belgeye, ekspertize ve test sürüşüne güven. Bu modül, bütçeni koruyarak doğru aracı seçmen için bir yol haritası sunar.',
    sections: [
      {
        type: 'lead',
        body: '“Tramer temiz” tek başına yeterli değildir. Kaskosuz bir kaza, sanayide el altından yapılan onarım veya düzenli bakımı atlanmış bir motor, tramer kaydında görünmeyebilir. Bu yüzden belge + ekspertiz + test sürüşü üçlüsünü birlikte değerlendir.',
      },
      {
        type: 'checklist',
        id: 'ikinci-el-kontrol',
        title: 'Aracı görmeden önce',
        items: [
          'Ruhsat ve plaka bilgisiyle e-Devlet’ten araç geçmişini kontrol et.',
          'Tramer kaydını ve hasar tutarını sorgula.',
          'Aracın vergi borcu ve rehin durumunu kontrol et.',
          'Km bilgisini bakım kayıtlarıyla karşılaştır.',
          'Aynı model için 3-5 ilanı fiyat karşılaştırması yap.',
          'Satıcıya hasar, değişen parça ve boya sorularını önceden yaz.',
        ],
      },
      {
        type: 'steps',
        title: 'Test sürüşünde dinle ve hisset',
        items: [
          { title: 'Soğuk çalıştırma', body: 'Motor soğukken çalıştır. Zor çalışma, mavi duman, anormal tıkırtı veya rölanti dalgalanması varsa dikkat.' },
          { title: 'Boş yolda hızlan', body: 'Gaz verirken gecikme, sarsıntı, şanzıman vuruntusu veya turbo ıslığı olup olmadığını kontrol et.' },
          { title: 'Fren ve direksiyon', body: 'Frene basınca titreme, direksiyonda boşluk veya çekme varsa not al. ABS devreye giriyor mu test et.' },
          { title: 'Viraj ve bozuk yol', body: 'Süspansiyondan gelen takırtı, savrulma veya lastik sesi varsa büyük masraf olabilir.' },
          { title: 'Dur ve dinle', body: 'Motoru kapatmadan önce rölantide dinle. Egzozdan renkli duman, motor bölmesinden koku veya sıvı kaçağı var mı bak.' },
        ],
      },
      {
        type: 'figure',
        image: 'workshop',
        kicker: 'Gerçek görsel',
        title: 'Ekspertiz neden liftte yapılır?',
        alt: 'Serviste lift üzerinde bakım yapılan araçlar',
        caption: 'Alt takım, kaçaklar, şasi ve egzoz yalnızca liftte görülür. Test sürüşü ne kadar iyi olursa olsun, aracın altına bakmadan karar verme.',
      },
      {
        type: 'cards',
        title: 'Belgeler ve kontroller',
        items: [
          { title: 'Tramer', tag: 'Sigorta', body: 'Hasarlı kazaların sigorta kaydıdır. “Tramer yok” demek “kaza yok” demek değildir; kaskosuz hasarlar görünmez.' },
          { title: 'Ekspertiz', tag: 'Bağımsız', body: 'TSE belgeli kurumsal bir firmada kaporta, boya, mekanik ve elektronik kontrolü yaptır. Raporu satıcının yönlendirdiği yerde değil, kendi seçtiğin yerde al.' },
          { title: 'Bakım geçmişi', tag: 'Motor', body: 'Yağ, triger, fren, filtre ve şanzıman bakımlarının tarihini iste. Yetkili servis kaydı en güvenilir kanıttır.' },
          { title: 'Km doğrulama', tag: 'Geçmiş', body: 'Muayene kayıtları, servis fişleri ve lastik aşınması km ile tutarlı mı? Aşırı düşük km’li eski araçta dikkatli ol.' },
        ],
      },
      {
        type: 'table',
        title: 'Ağır bakım kalemleri',
        columns: ['Kalem', 'Neden önemli?', 'Ne zaman?'],
        rows: [
          ['Triger kayışı / zinciri', 'Koparsa motor üst kısmı ciddi hasar alır', 'Genellikle 60.000-120.000 km veya üretici aralığı'],
          ['Baskı balata', 'Manuel şanzımanda kavrama kaybı yaratır', 'Kullanıma göre 80.000-150.000 km'],
          ['Fren balatası / diski', 'Güvenli duruş mesafesini doğrudan etkiler', 'Balata 30.000-60.000 km, disk daha uzun'],
          ['Şanzıman yağı', 'DSG ve otomatiklerde geçiş kalitesini korur', 'Üreticiye göre 40.000-80.000 km'],
          ['Soğutma sıvısı', 'Motor sıcaklığını dengeler, korozyonu önler', 'Genellikle 2-5 yıl veya belirtilen km'],
        ],
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'Kırmızı bayraklar',
        body: 'Satıcının ekspertize yanaşmaması, “acele eden alıcı” baskısı, tutarsız km, ağır hasar kaydı, kaynak izleri, düzensiz bakım ve test sürüşüne izin vermemesi… Bu durumlardan biri varsa alımı durdur. İyi araç kaçmaz; acele eden alıcı çok masraf eder.',
      },
      {
        type: 'faq',
        items: [
          {
            q: 'Tramer kaydı düşükse araç güvenli mi?',
            a: 'Hayır. Tramer sigorta ödemesini gösterir; onarımın kalitesini göstermez. Şasi ve kaporta ölçümü yapan bağımsız ekspertiz şarttır.',
          },
          {
            q: 'Yetkili servis bakımlı araç her zaman daha mı iyi?',
            a: 'Genellikle evet, çünkü kayıt ve orijinal parça avantajı vardır. Ancak yine de ekspertiz ve test sürüşü yapılmalıdır.',
          },
          {
            q: 'Pazarlıkta neye öncelik vermeliyim?',
            a: 'Yaklaşan ağır bakımları (triger, lastik, fren, şanzıman yağı) fiyattan düş. Duygusal değil, belgeli masraf üzerinden pazarlık yap.',
          },
        ],
      },
    ],
    takeaways: [
      'Tramer, ekspertiz ve test sürüşü birlikte değerlendirilmelidir.',
      'Ağır bakım kalemleri pazarlıkta somut indirim sebebidir.',
      'Satıcı ekspertize veya test sürüşüne yanaşmıyorsa uzaklaş.',
      'Km, bakım kayıtları ve lastik aşınması birbiriyle tutarlı olmalı.',
    ],
  },

  'trafik-ilk-yardim': {
    slug: 'trafik-ilk-yardim',
    title: 'Trafik ve İlk Yardım',
    eyebrow: 'Ehliyet · 10',
    intro:
      'Ehliyet sınavının özü, aracı değil trafiği okumaktır. Hız sınırları, takip mesafesi, geçiş önceliği ve kaza anında doğru müdahale; hem sınavda hem gerçek hayatta hayat kurtarır.',
    sections: [
      {
        type: 'callout',
        tone: 'info',
        title: 'Güncel mevzuatı kontrol et',
        body: 'Hız sınırları ve ceza tutarları yıllara göre değişebilir. Buradaki bilgiler genel bir öğrenme özetidir; sınav öncesi resmî güncel kaynağı kontrol et.',
      },
      {
        type: 'table',
        title: 'Türkiye’de otomobil için genel hız sınırları',
        columns: ['Yol türü', 'Sınır', 'Not'],
        rows: [
          ['Yerleşim yeri içi', '50 km/s', 'Okul, hastane ve yoğun bölgelerde daha düşük olabilir'],
          ['Şehirlerarası iki yönlü yol', '90 km/s', 'Bölünmemiş karayolu'],
          ['Bölünmüş karayolu', '110 km/s', 'Fiziki ayırıcı varsa'],
          ['Otoyol', '120 km/s', 'Otomobiller için genel üst sınır'],
        ],
      },
      {
        type: 'cards',
        title: 'Trafikte hayat kurtaran kurallar',
        items: [
          { title: '2 saniye kuralı', tag: 'Takip mesafesi', body: 'Öndeki araç bir sabit noktayı geçtiğinde saymaya başla. Sen aynı noktaya 2 saniyeden kısa sürede ulaşıyorsan çok yakınsın. Yağmur ve gece bunu 4 saniyeye çıkar.' },
          { title: 'Kavşakta öncelik', tag: 'Geçiş', body: 'Işık ve görevli yoksa sağdan gelen araç genellikle önceliklidir. Ancak ana yol/tali yol ve dönüş kuralları bu genel kuralı değiştirebilir.' },
          { title: 'Dönel kavşak', tag: 'Ada', body: 'Dönel kavşakta ada içindeki araç önceliklidir. Girişte yavaşla, sol sinyalle niyetini belli et, çıkışta sağ sinyal ver.' },
          { title: 'Alkol ve yorgunluk', tag: 'Sıfır tolerans', body: 'Alkol, dikkat ve refleksleri ölçülü biçimde değil, tehlikeli biçimde azaltır. Uykusuz sürüş de benzer etki yapar; 2 saatte bir mola ver.' },
        ],
      },
      {
        type: 'steps',
        title: 'Kaza yerinde ilk müdahale',
        items: [
          { title: 'Kendini ve çevreyi koru', body: 'Aracı güvenliyse emniyet şeridine çek, dörtlüleri yak, reflektörü koy. Yeleğini giy. İkinci bir kaza riskini önle.' },
          { title: '112’yi ara', body: 'Yer, yaralı sayısı ve durum hakkında net bilgi ver. Telefonu kapatma; operatörün yönlendirmesini dinle.' },
          { title: 'Bilinç ve solunum kontrolü', body: 'Yaralıya dokunmadan önce seslen. Bilinci kapalıysa solunumunu kontrol et. Solunum yoksa CPR eğitimin varsa 112’nin yönlendirmesiyle başla.' },
          { title: 'Kanamayı durdur', body: 'Temiz bezle doğrudan baskı uygula. Turnikeyi yalnızca uzuvdaki kontrol edilemeyen ağır kanamada ve eğitimin varsa kullan.' },
          { title: 'Yaralıyı gereksiz hareket ettirme', body: 'Omurga yaralanması riski varsa, yangın veya patlama tehlikesi yoksa yerinden oynatma. Battaniye ile sıcak tut.' },
        ],
      },
      {
        type: 'gallery',
        items: [
          {
            image: 'highway',
            alt: 'İstanbul O-4 otoyolunda yoğun trafik',
            caption: 'Otoyolda hız sınırı 120 km/s olsa da takip mesafesi hızla birlikte artar. 2 saniye kuralı, kötü havada 4 saniyeye çıkarılmalıdır.',
          },
          {
            image: 'cpr',
            alt: 'İlk yardım eğitiminde temel yaşam desteği uygulaması',
            caption: 'Kaza yerinde bilinç ve solunum kontrolü ilk adımdır. Solunum yoksa 112’nin yönlendirmesiyle temel yaşam desteğine başlanır; eğitimin yoksa yalnızca yardım çağır.',
          },
        ],
      },
      {
        type: 'callout',
        tone: 'danger',
        title: 'Yapılmaması gerekenler',
        body: 'Yaralıya su içirme, yaraya toprak/yağ sürme, kırık uzvu düzeltmeye çalışma, bilinci kapalı kişiye ağızdan bir şey verme. Ehliyeti olmayan müdahale, iyi niyetle bile zarar verebilir.',
      },
      {
        type: 'checklist',
        id: 'trafik-kontrol',
        title: 'Sürüş öncesi 60 saniye',
        items: [
          'Koltuk, ayna ve direksiyon ayarı doğru.',
          'Kemer takılı, telefon cebinde ve sessiz.',
          'Lastikler ve farlar kontrol edildi.',
          'Güzergâh ve hava durumu biliniyor.',
          'Uykulu veya alkollü değilim.',
          'Araçta reflektör, yelek ve ilk yardım çantası var.',
        ],
      },
      {
        type: 'faq',
        items: [
          {
            q: 'Kaza yerinde aracı hemen çekmeli miyim?',
            a: 'Can güvenliği ve trafik akışı için güvenliyse evet. Ancak yaralı varsa ve olay yeri incelemesi gerekiyorsa, 112/155 yönlendirmesine uy.',
          },
          {
            q: 'Kırmızı ışıkta sağa dönebilir miyim?',
            a: 'Türkiye’de genel olarak kırmızı ışıkta sağa dönüş serbest değildir; yalnızca özel levha veya yeşil ok varsa dönülür. Yerel kurallara ve levhalara uy.',
          },
        ],
      },
    ],
    takeaways: [
      'Hız sınırı, yol ve hava koşuluna göre değişir; üst sınır hedef değildir.',
      '2 saniye takip mesafesi, kötü havada 4 saniye olmalıdır.',
      'Kaza yerinde önce kendi güvenliğini sağla, sonra 112’yi ara.',
      'Bilinci kapalı yaralıya su verme, gereksiz hareket ettirme.',
    ],
  },
}

export const topics = { ...baseTopics, ...topicsExtra }

export const topicList = Object.values(topics)
