export const savunmaParts7 = [
  {
    id: 'denizalti-asw',
    title: 'Denizaltı Savaşı ve ASW: Sessizliğin Peşinde',
    kicker: 'Akustik · Katman · Sabır',
    intro:
      'Denizaltı, denizdeki en zor hedeftir. Görünmediği için değil, duyulmadığı için. ASW, bir avlanma sanatıdır.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Denizaltı savaşı, deniz harbinin en sessiz ve en ölümcül boyutudur. Bir denizaltı, yüzeydeki bir filoyu tek başına tehdit edebilir; çünkü görünmezdir. Ancak görünmezlik, fiziksel bir sınırla çalışır: ses. Denizaltı, ne kadar sessizse, o kadar ölümcüldür. Ve ASW (anti-submarine warfare), bu sessizliği kırmaya çalışan disiplindir.',
          'Sualtı akustiği, denizaltı savaşının temelidir. Ses, suda havadan yaklaşık dört buçuk kat daha hızlı yayılır. Ancak deniz, homojen bir ortam değildir; sıcaklık, tuzluluk ve basınç katmanları sesin yolunu büker. Bu katmanlar, denizaltı için doğal bir siper oluşturur. Bir denizaltı, sıcaklık atlama katmanının (thermocline) altına saklanarak tespit edilmekten kaçınabilir. Ve ASW, bu katmanları anlamadan etkili olamaz.',
          'Pasif sonar, sesi dinler. Denizaltının pervanesi, pompaları ve gövde akışı ses üretir. Pasif sonar, bu sesi tespit eder ve yönünü belirler. Avantajı, kendini ele vermemesidir; çünkü yalnızca dinler. Dezavantajı, sessiz bir denizaltıyı tespit etmekte zorlanmasıdır. Modern denizaltılar, bu yüzden titreşim yalıtımı ve sessiz pervane tasarımına büyük yatırım yapar.',
          'Aktif sonar, ses gönderir ve yankısını dinler. Avantajı, sessiz hedefleri bile tespit edebilmesidir. Dezavantajı, kendi konumunu ele vermesidir; çünkü aktif sinyal, denizaltı tarafından da duyulur. Bu yüzden aktif sonar, dikkatli ve sınırlı kullanılır. Aktif sonar, bir el feneri gibidir: hedefi aydınlatır ama kendini de gösterir.',
          'ASW, tek bir platformla değil, bir ağla yapılır. Deniz devriye uçakları, helikopterler, fırkateynler, denizaltılar ve sonar şamandıraları; hepsi aynı ağın düğümleridir. Uçak, geniş alanı hızla tarar; helikopter, tespit edilen teması yakından takip eder; fırkateyn, ateş gücü sağlar; denizaltı, sessiz takip yapar. Her platform, bir diğerinin zayıflığını kapatır.',
          'Sonar şamandıraları, ASW’nin görünmez ağıdır. Uçak, denize çok sayıda pasif ve aktif şamandıra bırakır. Bu şamandıralar, sualtı sesini dinler ve uçağa iletir. Bir şamandıra ağı, geniş bir alanı sürekli izleyebilir. Ancak şamandıra ömrü sınırlıdır; pil bittiğinde ağ zayıflar. Bu yüzden ASW, sürekli bir yenileme ve sabır işidir.',
          'Torpido, ASW’nin son halkasıdır. Tespit edilen denizaltıya karşı kullanılan torpido, sualtında kendi hedefini arar. Ancak torpido, yanlış hedefe gitme veya karıştırılma riski taşır. Bu yüzden ateş kararı, titiz bir doğrulama gerektirir. Dost denizaltıyı vurmak, ASW’nin en büyük kâbusudur. Ve bu kâbus, katı prosedürlerle önlenir.',
          'Denizaltı savunması, sabır oyunudur. Bir denizaltıyı tespit etmek saatler, günler sürebilir. Ve tespit edilen denizaltı, kaybolabilir. Bu yüzden ASW personeli, uzun süreli dikkat ve disiplin geliştirmelidir. Sabır, ASW’nin en değerli erdemidir. Ve sabır, teknolojiyle değil, eğitimle kazanılır.',
          'Yeni tehditler, ASW’yi dönüştürüyor. İnsansız sualtı araçları, otonom denizaltılar ve sessiz tahrik sistemleri (AIP); klasik ASW yöntemlerini zorluyor. AIP (air-independent propulsion), denizaltının su altında daha uzun süre kalmasını sağlar. Bu, tespit penceresini daraltır. Ve daralan pencere, ASW’nin sürekli yenilenmesini gerektirir.',
          'Sonuçta denizaltı savaşı ve ASW, sessizliğin peşinde bir avlanma sanatıdır. Akustik, katman ve sabır; bu üç unsur, ASW’nin temelidir. Teknoloji, tespiti kolaylaştırır; ama insan, kararı verir. Denizaltı, denizin gölgesidir; ASW, o gölgeyi aydınlatma çabasıdır. Ve bu çaba, hiç bitmez.',
        ],
      },
      {
        type: 'table',
        title: 'ASW platformları',
        columns: [
          { key: 'platform', label: 'Platform' },
          { key: 'guclu', label: 'Güçlü yönü' },
          { key: 'sinir', label: 'Sınırı' },
        ],
        rows: [
          { platform: 'Deniz devriye uçağı', guclu: 'Geniş alan taraması', sinir: 'Yakıt, hava' },
          { platform: 'Helikopter', guclu: 'Yakın takip', sinir: 'Menzil, süre' },
          { platform: 'Fırkateyn', guclu: 'Ateş gücü, sonar', sinir: 'Hız, gürültü' },
          { platform: 'Denizaltı', guclu: 'Sessiz takip', sinir: 'İletişim' },
        ],
        note: 'ASW tek platformla değil, bir ağla yapılır; her platform diğerinin zayıflığını kapatır.',
      },
      {
        type: 'callout',
        tone: 'info',
        title: 'Aktif sonar ikilemi',
        body:
          'Aktif sonar, sessiz hedefleri tespit eder ama kendi konumunu ele verir. Bu yüzden kullanımı, bir denge kararıdır: tespit etmek mi, görünmemek mi? Doğru cevap, taktik duruma göre değişir. Ve bu ikilem, denizaltı savaşının en temel gerilimidir.',
      },
    ],
  },

  {
    id: 'bvr-hava',
    title: 'Hava-Hava Muharebesi: Görüş Ötesi ve Radar',
    kicker: 'Radar · Füze · Karar',
    intro:
      'Modern hava muharebesi, çoğu zaman göz teması olmadan başlar ve biter. Radar, artık gözden daha önemli.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Hava-hava muharebesi, yirminci yüzyılda yakın mesafe ve manevra savaşıydı. Pilotlar, rakibini görene kadar yaklaşır, sonra döner ve vururdu. Ancak yirmi birinci yüzyılda, muharebe görüş ötesine taşındı. BVR (beyond-visual-range) füzeleri ve gelişmiş radarlar sayesinde, bir pilot rakibini hiç görmeden vurabilir. Bu, hava savaşının kurallarını kökten değiştirdi.',
          'Radar, BVR muharebesinin gözüdür. Modern savaş uçakları, AESA (active electronically scanned array) radarları kullanır. AESA radar, elektronik olarak yönlendirilen bir anten dizisidir; mekanik hareketli antene göre daha hızlı, daha güvenilir ve daha zordur karıştırılması. Ancak radar, aynı zamanda bir işarettir; yayın yapan uçak, tespit edilebilir. Bu yüzden radar kullanımı, bir denge kararıdır.',
          'LPI (low probability of intercept) radar, bu dengeyi iyileştirir. LPI radar, düşük güçte ve geniş bantta yayın yaparak tespit edilmeyi zorlaştırır. Ancak LPI, daha karmaşık sinyal işleme gerektirir. Ve bu karmaşıklık, maliyet ve eğitim yükü demektir. Teknoloji, her zaman bir bedel ister.',
          'BVR füzesi, muharebenin keskin ucudur. Uzun menzilli bir hava-hava füzesi, yüz kilometreden fazla mesafede hedefini vurabilir. Ancak menzil, tek başına yeterli değildir. Füze, hedefe ulaşmak için veri bağlantısı, orta-yol güncellemesi ve terminal arayıcı gerektirir. Bu zincirin herhangi bir halkası koparsa, füze hedefini bulamaz. Ve bulamayan füze, sadece bir maliyet kalemidir.',
          'Veri bağlantısı (datalink), BVR muharebesinin sinir sistemidir. Uçaklar, uydular, yer radarları ve komuta merkezleri; hepsi aynı veri ağında buluşur. Bu ağ, bir pilotun kendi radarından göremediği hedefi görmesini sağlar. Ancak ağ, aynı zamanda bir kırılganlıktır; karıştırma, siber saldırı veya kopukluk, tüm ağı çökertebilir. Ağ, güç ve zayıflığı aynı anda taşır.',
          'Elektronik harp, BVR muharebesinin görünmez cephesidir. Karıştırma, aldatma ve sinyal bastırma; hepsi radar ve füze performansını etkiler. Bir pilot, rakibinin radarını karıştırarak onu kör bırakabilir. Ancak karıştırma, kendi radarını da etkileyebilir. Bu yüzden EH, bir denge ve zamanlama sanatıdır.',
          'Görsel menzil içi muharebe (WVR), hâlâ önemlidir. BVR füzeleri kaçırılırsa veya karıştırılırsa, muharebe yakına taşınır. Yakın muharebede, yüksek çeviklik, baş-izleme (helmet-mounted display) ve yüksek açılı füzeler belirleyicidir. Pilot, başını çevirerek hedefi kilitleyebilir. Bu, yakın muharebeyi yeniden tanımladı.',
          'Pilot eğitimi, teknoloji kadar önemlidir. BVR muharebesi, yüksek bilişsel yük gerektirir: radar ekranı, veri bağı, füze durumu, tehdit uyarısı ve manevra. Pilot, bu bilgi selinde doğru kararı vermelidir. Bu yüzden simülatör ve eğitim, gerçek uçuş kadar kritiktir. Teknoloji, pilotun yerini almaz; onu güçlendirir.',
          'Gelecek, insansız muharip uçaklara (UCAV) ve yapay zekâ destekli karar sistemlerine doğru evriliyor. Bir UCAV, yüksek G manevrası yapabilir ve pilot riski taşımaz. Ancak otonomi, etik ve güvenlik sorularını beraberinde getirir. Bir makinenin ölüm-kalım kararı vermesi, hukuki ve ahlaki bir tartışmadır. Teknoloji, bu tartışmayı hızlandırdı.',
          'Sonuçta hava-hava muharebesi, radar, füze ve karar üçlüsünün oyunudur. Görüş ötesi, savaşın yeni sahnesidir. Ancak her teknoloji, bir karşı teknoloji üretir. Radar, karıştırmayı; füze, aldatmayı; ağ, siber saldırıyı doğurur. Ve bu yarış, hiç bitmez. Hava üstünlüğü, tek bir sistemin değil, bir ekosistemin zaferidir.',
        ],
      },
      {
        type: 'table',
        title: 'BVR muharebe zinciri',
        columns: [
          { key: 'halka', label: 'Halka' },
          { key: 'islev', label: 'İşlev' },
          { key: 'kirilganlik', label: 'Kırılganlık' },
        ],
        rows: [
          { halka: 'Radar', islev: 'Tespit, izleme', kirilganlik: 'Karıştırma' },
          { halka: 'Veri bağı', islev: 'Hedef bilgisi', kirilganlik: 'Siber, kopukluk' },
          { halka: 'Füze', islev: 'Vuruş', kirilganlik: 'Aldatma' },
          { halka: 'Pilot', islev: 'Karar', kirilganlik: 'Bilişsel yük' },
        ],
        note: 'Zincirin herhangi bir halkası koparsa, füze hedefini bulamaz.',
      },
    ],
  },

  {
    id: 'sead-dead',
    title: 'SEAD ve DEAD: Hava Savunmayı Kırmak',
    kicker: 'Radar · Anti-radyasyon · Baskı',
    intro:
      'Hava savunma sistemi, bir uçağın en büyük düşmanıdır. SEAD, bu düşmanı yok etmek değil, susturmaktır.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'SEAD (suppression of enemy air defenses), düşman hava savunma sistemlerini baskılama görevidir. DEAD (destruction of enemy air defenses) ise bu sistemleri fiziksel olarak yok etmektir. İkisi arasındaki fark, önemlidir: SEAD, radarı susmaya zorlar; DEAD, radarı yok eder. Pratikte, SEAD daha hızlı ve daha az risklidir; DEAD daha kalıcı ama daha zordur.',
          'Hava savunma sisteminin kalbi, radardır. Radar, hedefi tespit eder ve füzeyi yönlendirir. Radar susarsa, sistem kör kalır. Bu yüzden SEAD’in temel hedefi, radarı susturmaktır. Bir radar operatörü, anti-radyasyon füzesinin yaklaştığını fark ettiğinde yayını keser. Bu, radarın geçici olarak kör kalması demektir. Ve bu körlük, hücum uçaklarına pencere açar.',
          'Anti-radyasyon füzesi (ARM), radarın yayınına kilitlenir. Radar yayın yaptığı sürece, füze onu takip eder. Radar susarsa, füze son bilinen konuma gider. Bu yüzden ARM, bir ikilem yaratır: radar yayın yaparsa vurulur, yapmazsa kör kalır. Bu ikilem, SEAD’in en güçlü silahıdır. Ve bu ikilem, operatörün kararını felç eder.',
          'Ancak modern hava savunma sistemleri, bu ikileme karşı önlem geliştirdi. Çift radar, pasif sensör ve kısa süreli yayın; hepsi ARM’ı zorlaştırır. Bazı sistemler, yayını kesmeden frekans değiştirir. Bazıları, sahte yayınlarla füzeyi yanıltır. Ve bazıları, mobil kalarak konum değiştirir. Hava savunma, SEAD’e karşı sürekli evriliyor.',
          'SEAD paketi, çok katmanlı bir yapıdır. Elektronik harp uçağı, radarları karıştırır. ARM taşıyan uçak, radarları hedefler. Avcı uçağı, hava koruması sağlar. Ve insansız sistemler, riskli bölgelerde keşif yapar. Her unsur, bir diğerini tamamlar. SEAD, tek bir uçağın değil, bir paketin işidir.',
          'İnsansız sistemler, SEAD’i dönüştürüyor. Bir İHA, radarı tespit edebilir, yem olarak kullanılabilir veya ARM taşıyabilir. İHA’nın kaybı, pilot kaybından çok daha az maliyetlidir. Bu yüzden İHA’lar, riskli SEAD görevlerinde giderek daha fazla kullanılıyor. Ancak İHA, karıştırmaya ve siber saldırıya karşı daha kırılgandır.',
          'SEAD’in zorluğu, zamanlamadır. Hava savunma sistemi, hızlı açılıp kapanabilir. Bir radar, saniyeler içinde yayını kesip yeniden başlatabilir. Bu yüzden SEAD, bir zamanlama oyunudur. Doğru anda, doğru yerde olmak gerekir. Ve bu zamanlama, istihbarat ve koordinasyonla sağlanır.',
          'SEAD’in bedeli, yüksektir. ARM’lar pahalıdır; EH uçakları sınırlıdır; ve SEAD görevleri risklidir. Bu yüzden SEAD, dikkatli planlanır. Her hedef, her füze, her uçak; hepsi hesaplanır. Kaynak kıtlığı, SEAD’in gerçek sınırıdır. Ve bu sınır, stratejiyi belirler.',
          'DEAD, SEAD’den daha kalıcıdır ama daha zordur. Bir radarı yok etmek, onu susturmaktan çok daha zordur. Radar, genellikle korunaklıdır, mobildir ve yedeklidir. DEAD, hassas istihbarat, doğru mühimmat ve zamanlama gerektirir. Ve başarısız bir DEAD, kaynak israfıdır.',
          'Sonuçta SEAD ve DEAD, hava savunmayı kırmanın iki yoludur. Radar, anti-radyasyon ve baskı; bu üç unsur, SEAD’in temelidir. Amaç, düşmanı yok etmek değil, onu etkisiz kılmaktır. Ve etkisiz kılmak, çoğu zaman yok etmekten daha akıllıcadır. Hava üstünlüğü, bu görünmez savaşta kazanılır.',
        ],
      },
      {
        type: 'table',
        title: 'SEAD araçları',
        columns: [
          { key: 'arac', label: 'Araç' },
          { key: 'islev', label: 'İşlev' },
          { key: 'sinir', label: 'Sınırı' },
        ],
        rows: [
          { arac: 'ARM', islev: 'Radar vuruşu', sinir: 'Yayın kesilirse' },
          { arac: 'EH uçağı', islev: 'Karıştırma', sinir: 'Kendi sistemleri' },
          { arac: 'İHA', islev: 'Keşif, yem', sinir: 'Kırılganlık' },
          { arac: 'Avcı', islev: 'Koruma', sinir: 'Yakıt' },
        ],
        note: 'SEAD tek uçağın değil, bir paketin işidir; her unsur diğerini tamamlar.',
      },
    ],
  },

  {
    id: 'balistik-savunma',
    title: 'Balistik Füze Savunması: Fazlar ve Fizik',
    kicker: 'Boost · Midcourse · Terminal',
    intro:
      'Balistik füze savunması, bir kalkan değil, bir zaman yarışıdır. Her faz, farklı bir fizik ve farklı bir imkân sunar.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Balistik füze, bir yörünge izler: yükselme (boost), orta uçuş (midcourse) ve terminal (son yaklaşma). Her faz, farklı bir savunma fırsatı sunar. Ancak her fırsatın bir bedeli vardır: hız, menzil ve zaman. Balistik füze savunması, bu üç değişkenin dengesidir. Ve bu denge, fizik yasalarıyla sınırlıdır.',
          'Boost fazı, füzenin yükseldiği ilk dakikalardır. Bu fazda füze yavaş, büyük ve savunmasızdır. Boost fazında vurmak, en etkili yöntemdir; çünkü füze henüz hedefine ulaşmamıştır ve enkaz kendi topraklarına düşer. Ancak boost fazı çok kısadır (saniyeler) ve fırlatma noktasına yakın olmak gerekir. Bu yüzden boost savunması, erken uyarı ve hızlı tepki gerektirir.',
          'Midcourse fazı, füzenin uzayda ilerlediği dönemdir. Bu faz en uzundur (dakikalar) ve savunmaya en fazla zaman tanır. Ancak füze, bu fazda en hızlıdır ve sahte hedeflerle (decoy) karışabilir. Midcourse savunması, güçlü radar, hassas izleme ve kinetik interceptor gerektirir. Ve bu faz, teknolojik olarak en karmaşık olanıdır.',
          'Terminal fazı, füzenin hedefe yaklaştığı son saniyelerdir. Bu fazda savunma, nokta savunmasına dönüşür: korunacak hedefin yakınında durur. Terminal savunması, daha kolaydır (füze yavaşlar) ama en risklidir (başarısızlık, doğrudan hasar demektir). Ve terminal savunması, kısa menzilli sistemlerle yapılır.',
          'Kinetik interceptor, bir füze ile hedefi fiziksel olarak çarparak yok eder. Bu, "hit-to-kill" olarak adlandırılır. Avantajı, patlayıcı başlık gerektirmemesi ve hassas olmasıdır. Dezavantajı, milimetrik hassasiyet gerektirmesidir; küçük bir hata, ıskalamak demektir. Ve ıskalayan interceptor, boşa harcanmış bir kaynaktır.',
          'Yönlendirilmiş enerji (lazer), balistik füze savunmasının geleceğidir. Bir lazer, ışık hızında hedefe ulaşır ve füzenin gövdesini deler. Avantajı, atış başına düşük maliyet ve sınırsız mühimmattır. Dezavantajı, hava koşullarına duyarlılık ve güç gereksinimidir. Lazer, kısa menzilde etkilidir; uzun menzilde enerji kaybeder.',
          'Katmanlı savunma, tek bir sistemin yerine birden fazla sistemin birleşimidir. Boost, midcourse ve terminal katmanları; her biri farklı bir fazı hedefler. Katmanlar birbirini tamamlar ve yedekler. Ancak katmanlı savunma, yüksek maliyet ve karmaşık koordinasyon demektir. Ve koordinasyon, başarısız olursa, katmanlar birbirini engelleyebilir.',
          'Balistik füze savunmasının sınırı, matematiktir. Bir saldırgan, savunmanın kapasitesini aşacak sayıda füze fırlatabilir. Buna "doygunluk saldırısı" (saturation attack) denir. Savunma, sınırlı sayıda interceptor taşır; saldırgan, daha fazla füze gönderebilir. Bu yüzden savunma, tek başına yeterli değildir; caydırıcılık ve saldırı kabiliyetiyle desteklenmelidir.',
          'Hipersonik füzeler, savunmayı kökten zorluyor. Hipersonik füze, Mach 5 üzerinde hızla ve manevra yaparak uçar. Manevra, interceptorün öngörü hesabını bozar; hız, tepki süresini kısaltır. Bu yüzden hipersonik savunma, daha hızlı sensör, daha çevik interceptor ve yapay zekâ destekli angajman gerektirir. Ve bu teknoloji, henüz olgunlaşmadı.',
          'Sonuçta balistik füze savunması, bir zaman ve fizik yarışıdır. Boost, midcourse ve terminal; her faz, farklı bir imkân ve farklı bir bedel sunar. Savunma, kusursuz değildir; ama caydırıcılığın bir parçasıdır. Ve caydırıcılık, savaşı önlemenin en etkili yoludur. Kalkan, her zaman delinmez değil; ama kalkanın varlığı, saldırganın hesabını değiştirir.',
        ],
      },
      {
        type: 'table',
        title: 'Savunma fazları',
        columns: [
          { key: 'faz', label: 'Faz' },
          { key: 'sure', label: 'Süre' },
          { key: 'zorluk', label: 'Zorluk' },
        ],
        rows: [
          { faz: 'Boost', sure: 'Saniyeler', zorluk: 'Çok yüksek (yakınlık)' },
          { faz: 'Midcourse', sure: 'Dakikalar', zorluk: 'Yüksek (decoy)' },
          { faz: 'Terminal', sure: 'Saniyeler', zorluk: 'Orta (nokta)' },
          { faz: 'Hipersonik', sure: 'Değişken', zorluk: 'Çok yüksek' },
        ],
        note: 'Doygunluk saldırısı, savunmanın interceptor kapasitesini aşmayı hedefler.',
      },
    ],
  },

  {
    id: 'uzay-ssa',
    title: 'Uzay Durumsal Farkındalık: Yörüngeyi Görmek',
    kicker: 'Takip · Katalog · Tehdit',
    intro:
      'Uzayda olanı bilmek, uzayı kullanmanın ön koşuludur. SSA, yörüngedeki her nesneyi tanıma çabasıdır.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Uzay durumsal farkındalık (SSA), yörüngedeki nesnelerin konumunu, yörüngesini ve kimliğini bilme yeteneğidir. Uydular, roket parçaları, enkaz ve hatta küçük parçacıklar; hepsi birer takip nesnesidir. SSA olmadan, uzay kullanımı kör bir uçuşa benzer. Ve kör uçuş, çarpışma riski demektir.',
          'Yörünge, bir nesnenin yerçekimi altındaki yoludur. Alçak yörünge (LEO), orta yörünge (MEO), jeostatik yörünge (GEO) ve yüksek eliptik yörünge; her biri farklı bir davranış sergiler. LEO, hızlıdır ve sık geçer; GEO, sabittir ve sürekli görünür. Her yörünge, farklı bir takip stratejisi gerektirir.',
          'Radar ve optik teleskoplar, SSA’nın temel araçlarıdır. Radar, her hava koşulunda çalışır ve mesafe ölçer. Optik teleskop, daha hassastır ama bulut ve gündüz ışığından etkilenir. İkisi birlikte, daha kapsamlı bir takip sağlar. Ve kapsamlı takip, daha güvenli bir uzay demektir.',
          'Uzay çöpü, SSA’nın en büyük sorunudur. Her fırlatma ve her çarpışma, yörüngede enkaz bırakır. Bu enkaz, yüksek hızda hareket eder ve bir uyduya çarptığında ciddi hasar verir. Kessler sendromu, enkazın zincirleme çoğalması senaryosudur: bir çarpışma, daha fazla enkaz, daha fazla çarpışma. Ve bu senaryo, LEO’yu kullanılamaz hâle getirebilir.',
          'Çarpışma uyarısı (conjunction assessment), SSA’nın operasyonel işlevidir. İki nesnenin yörüngesi kesişiyorsa, bir uyarı üretilir ve gerekirse manevra yapılır. Bu manevra, yakıt harcar ve görev süresini kısaltır. Ancak manevra yapmamak, çarpışma riski demektir. Denge, SSA’nın operasyonel zorluğudur.',
          'SSA, askeri açıdan da kritiktir. Bir uydunun konumunu bilmek, onun ne yaptığını anlamayı sağlar. Bir keşif uydusu, belirli bir bölgeyi ne zaman geçiyor? Bir haberleşme uydusu, hangi frekansta yayın yapıyor? Bu bilgiler, stratejik avantaj sağlar. Ve stratejik avantaj, güvenliğin temelidir.',
          'Uzay hava durumu, SSA’nın görünmez boyutudur. Güneş patlamaları, manyetik fırtınalar ve radyasyon; uyduları ve haberleşmeyi etkiler. Uzay hava durumunu tahmin etmek, operasyonel planlamayı iyileştirir. Ve iyileştirilmiş planlama, daha az sürpriz demektir.',
          'SSA’nın sınırı, ölçek ve iş birliğidir. Yörüngede on binlerce takip edilebilir nesne ve milyonlarca küçük parça vardır. Tek bir ülke, tümünü takip edemez. Bu yüzden uluslararası iş birliği ve veri paylaşımı kritiktir. Ancak veri paylaşımı, güvenlik kaygılarıyla sınırlıdır. İş birliği ve gizlilik arasındaki denge, SSA’nın temel gerilimidir.',
          'Ticari SSA, yeni bir aktördür. Özel şirketler, ticari radar ve teleskoplarla SSA hizmeti sunar. Bu, devlet tekelini kırar ve veri çeşitliliğini artırır. Ancak ticari veri, doğruluk ve güvenilirlik açısından değerlendirilmelidir. Ve değerlendirme, verinin değerini belirler.',
          'Sonuçta SSA, uzayı görmenin bilimidir. Takip, katalog ve tehdit; bu üç unsur, SSA’nın temelidir. Uzay, artık bir kaçış değil, bir operasyon alanıdır. Ve bu alanda güvenli olmak, onu görmekle başlar. Görmeyen, yönetemez; yönetemeyen, kaybeder.',
        ],
      },
      {
        type: 'table',
        title: 'Yörünge türleri',
        columns: [
          { key: 'yörünge', label: 'Yörünge' },
          { key: 'ozellik', label: 'Özellik' },
          { key: 'kullanim', label: 'Kullanım' },
        ],
        rows: [
          { yörünge: 'LEO', ozellik: 'Hızlı, sık geçiş', kullanim: 'Keşif, geniş bant' },
          { yörünge: 'MEO', ozellik: 'Orta hız', kullanim: 'Seyrüsefer (GPS)' },
          { yörünge: 'GEO', ozellik: 'Sabit', kullanim: 'Haberleşme, erken uyarı' },
          { yörünge: 'HEO', ozellik: 'Eliptik', kullanim: 'Yüksek enlem' },
        ],
        note: 'Kessler sendromu, enkazın zincirleme çoğalmasıdır ve LEO’yu kullanılamaz hâle getirebilir.',
      },
    ],
  },
]
