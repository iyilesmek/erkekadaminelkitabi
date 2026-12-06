const safety = {
  type: 'callout',
  tone: 'warning',
  title: 'Üç altın kural',
  body:
    'Elektrikte önce sigortayı kapat ve kontrol kalemiyle gerilimsizliği doğrula; suda önce ana vanayı kapat ve basıncı boşalt; gazda hiçbir şeyi deneme, vanayı kapat ve doğal gaz acil hattını ara. Yapamayacağın işi zorlamak, ustaya ödeyeceğin paradan pahalıya mal olur.',
}

const tesisat = {
  label: 'Tesisat',
  icon: 'Droplets',
  blocks: [
    {
      type: 'steps',
      title: 'Musluk ve batarya değişimi',
      intro:
        'Tek kollu batarya, çift kollu batarya ve ankastre batarya farklı bağlantı kullanır. Aşağıdaki akış en yaygın olan tek kollu lavabo bataryası içindir.',
      items: [
        {
          title: 'Eski bataryayı sökme',
          subtitle: 'Lavabo altı bağlantılar',
          level: 'Başlangıç',
          tools: ['Ayarlı anahtar', 'Kurbağacık anahtar', 'Havlu', 'Küçük leğen', 'Teflon bant'],
          safety: ['Ana su vanasını kapat', 'Musluğu açıp hattı boşalt', 'Sıcak su hattının soğumasını bekle'],
          steps: [
            'Lavabo altındaki soğuk ve sıcak su vanalarını kapat. Vanalar yoksa daire girişindeki ana vanayı kapat.',
            'Musluğu açarak hattaki suyu ve basıncı boşalt. Altına leğen ve havlu koy.',
            'Esnek bağlantı rekorlarını saat yönünün tersine çevirerek sök. Sıkışmışsa WD-40 uygula, zorlamayla boru kırma.',
            'Bataryayı lavaboya bağlayan alt somunu (genellikle 8–10 mm) sök ve bataryayı yukarıdan çek.',
            'Lavabo deliğini temizle, eski contayı çıkar. Yeni bataryanın taban contasını yerleştir.',
          ],
          mistakes: [
            'Rekoru anahtar yerine penseyle sıkmak; rekor dişini sıyırır.',
            'Teflonu ters yönde sarmak; conta görev yapmaz.',
            'Contayı atlayıp doğrudan metale sıkmak; sızıntı kaçınılmaz olur.',
          ],
        },
        {
          title: 'Yeni bataryayı bağlama',
          subtitle: 'Conta, rekor ve test',
          level: 'Başlangıç',
          tools: ['Ayarlı anahtar', 'Teflon bant', 'Kontrol kalemi (gerekmez)', 'Kuru bez'],
          safety: ['Aşırı sıkmayla plastik rekor çatlatma', 'Sıcak-su tarafını doğru bağla (solda sıcak)'],
          steps: [
            'Yeni bataryayı delikten geçir, altından conta + pul + somun sırasıyla sabitle. Fazla sıkmadan elle sık, sonra çeyrek tur anahtarla.',
            'Esnek bağlantı rekorlarına 6–8 tur teflon sar. Sıcak su solda, soğuk su sağda olacak şekilde bağla.',
            'Rekorları elle başlat, sonra anahtarla 1–1,5 tur sık. Aşırı sıkma contayı keser.',
            'Ana vanayı yavaşça aç. Musluğu aç, 30 saniye akıt. Bağlantıları kuru bezle kontrol et.',
            '24 saat sonra tekrar kontrol et; sızıntı varsa çeyrek tur daha sık.',
          ],
          mistakes: [
            'Vanayı aniden tam açmak; basınç darbesi eski contaları patlatır.',
            'Esnek hortumu gereğinden uzun bırakıp kıvırmak; zamanla çatlar.',
          ],
        },
      ],
    },
    {
      type: 'steps',
      title: 'Sifon tamiri',
      intro:
        'Rezervuarda sürekli su akıyorsa sorun genellikle pul, diyafram veya şamandıra ayarıdır. Komple sifon değişimi 20–30 dakika sürer.',
      items: [
        {
          title: 'Arızayı teşhis etme',
          subtitle: 'Sürekli akış / zayıf çekme',
          level: 'Başlangıç',
          tools: ['Kontrol gözü', 'Kuru kağıt', 'Tornavida'],
          safety: ['Rezervuar kapağı ağırdır, dikkatli kaldır', 'Seramik kapağı zorlamayla kırma'],
          steps: [
            'Rezervuar kapağını kaldır. Su seviyesini işaretle.',
            '5 dakika bekle. Seviye yükseliyorsa giriş valfi (şamandıra) kaçırıyor.',
            'Seviye sabit ama klozete ince su akıyorsa çıkış flapper contası aşınmıştır.',
            'Flapper’ı çıkar, kenarındaki tortuyu temizle veya değiştir.',
            'Şamandıra kolunu hafifçe bükerek su seviyesini taşma borusunun 1–2 cm altına ayarla.',
          ],
          mistakes: ['Taşma borusu seviyesini yükseltmek; rezervuar sürekli taşar.', 'Kireçli valfi zorla çevirmek; plastik kırılır.'],
        },
        {
          title: 'Komple sifon değişimi',
          subtitle: 'Rezervuar içi mekanizma',
          level: 'Orta',
          tools: ['Ayarlı anahtar', 'Kurbağacık anahtar', 'Havlu', 'Yeni sifon seti', 'Sıvı conta'],
          safety: ['Su giriş vanasını kapat', 'Rezervuarı tamamen boşalt', 'Seramik tankı düşürmemek için iki elle tut'],
          steps: [
            'Su giriş vanasını kapat, rezervuarı boşalt.',
            'Alt bağlantı somununu sök, eski sifonu yukarıdan çıkar.',
            'Tank deliğini temizle, yeni contayı doğru yönde yerleştir.',
            'Yeni sifonu yerleştir, alttan somunu elle sıkıp çeyrek tur anahtarla sık.',
            'Su vanasını aç, tankı doldur, 5 dakika sızıntı kontrolü yap. Klozeti iki kez sifonla.',
          ],
          mistakes: ['Contayı ters takmak.', 'Somunu aşırı sıkmak; tank çatlar.', 'Taşma hortumunu yanlış bağlamak; su zemine akar.'],
        },
      ],
    },
    {
      type: 'steps',
      title: 'Tıkanıklık açma',
      intro:
        'Kimyasal açıcıları son çare olarak kullan. Önce mekanik yöntem (pompa, yay) dene; kimyasal, boruya ve contalara zarar verebilir.',
      items: [
        {
          title: 'Lavabo ve küvet tıkanıklığı',
          subtitle: 'Pompa ve sifon temizliği',
          level: 'Başlangıç',
          tools: ['Kauçuk pompa (vantuz)', 'Kova', 'Eldiven', 'Tornavida', 'Plastik yay (gerekirse)'],
          safety: ['Kimyasal kullandıysan pompa yapma; sıçrama riski var', 'Eldiven kullan', 'Havalandırmayı aç'],
          steps: [
            'Lavabonun taşma deliğini ıslak bezle kapat; vakumun kaçmasını engelle.',
            'Pompayı suyla ıslat, giderin üzerine tam oturt. 10–15 kez güçlü ama kontrollü bastır-çek.',
            'Açılmazsa alt sifonu (P-trap) sök. Altına kova koy. İçindeki birikintiyi temizle.',
            'Sifon içindeki tıkaç genellikle saç-sabun karışımıdır. Plastik yay ile çek.',
            'Parçaları geri tak, conta oturduğundan emin ol, sıcak suyu 1 dakika akıt.',
          ],
          mistakes: ['Kaynar su dökmek; PVC boruyu deforme eder.', 'Kimyasalı üst üste kullanmak; ısı ve gaz açığa çıkarır.', 'Sifonu sökerken contayı kaybetmek.'],
        },
        {
          title: 'Tuvalet tıkanıklığı',
          subtitle: 'Yay ve basınç',
          level: 'Orta',
          tools: ['Tuvalet pompası', 'Plastik yay', 'Eldiven', 'Maske', 'Kova'],
          safety: ['Taşma riskine karşı zemine eski havlu ser', 'Kimyasalı tuvalette kullanma', 'Yayı zorlamayla kırma'],
          steps: [
            'Su seviyesi yüksekse bir kova ile bir kısmını al; taşmayı önle.',
            'Pompayı doğru açıyla yerleştir, 15–20 kez pompa yap.',
            'Açılmazsa yayı giderden yavaşça ilerlet, direnç varsa çevirerek geç.',
            'Tıkaç çıktığında bol su ile yıka, ardından ikinci kez pompa yap.',
            'Tekrarlayan tıkanıklık varsa ana hat veya eğim sorunu olabilir; kamerayla kontrol gerekir.',
          ],
          mistakes: ['Yayı geri çekerken sıçratmak.', 'Aşırı kimyasal kullanıp boruyu yakmak.', 'Tıkanıklığı geçici açıp nedeni araştırmamak.'],
        },
      ],
    },
    {
      type: 'steps',
      title: 'Su kaçağı tespiti',
      intro:
        'Kaçak; tesisat, armatür veya yalıtım kaynaklı olabilir. Önce sayaç testi yap, sonra görsel ve termal kontrol.',
      items: [
        {
          title: 'Sayaç ve görsel kontrol',
          subtitle: 'Tesisat kaçağı mı, yoğuşma mı?',
          level: 'Orta',
          tools: ['El feneri', 'Kuru kağıt', 'Kontrol kalemi (gerekmez)', 'Su sayacı', 'Nem ölçer (varsa)'],
          safety: ['Elektrik prizine yakın sızıntıda sigortayı kapat', 'Küf ve nem sağlığa zararlıdır, maske kullan'],
          steps: [
            'Tüm muslukları kapat. Su sayacının kırmızı göstergesi dönüyorsa hat kaçırıyor.',
            'Sayaç duruyorsa cihaz bağlantılarını kontrol et: rezervuar, çamaşır makinesi, kombi.',
            'Duvarda nem lekesi varsa bölgeyi kurut, 24 saat sonra tekrar bak. Yayılıyorsa aktif kaçak vardır.',
            'Yoğuşma ile kaçağı ayır: boru yüzeyi soğuk ve damlama sürekli değilse yoğuşma olabilir.',
            'Kaçak noktası belirsizse termal kamera veya profesyonel dinleme cihazı gerekir.',
          ],
          mistakes: ['Nemi sadece boya ile kapatmak; kaçak devam eder.', 'Sayaç testini musluk açıkken yapmak.', 'Gizli kaçağı kırmadan bulmaya çalışırken boruyu hasarlamak.'],
        },
      ],
    },
  ],
}

const elektrik = {
  label: 'Elektrik',
  icon: 'Zap',
  blocks: [
    {
      type: 'callout',
      tone: 'warning',
      title: 'Elektrikte hayat kuralı',
      body:
        'Sigortayı kapatmak yetmez: kontrol kalemi veya multimetre ile gerilimsizliği doğrula. Nötr ve toprak daima canlı olabilir. Islak zeminde, ıslak elle çalışma. Sigorta kutusunda hangi hattın ne olduğunu bilmiyorsan etiketleme yapmadan işe başlama.',
    },
    {
      type: 'steps',
      title: 'Priz ve anahtar değişimi',
      intro: 'Priz ve anahtar değişimi, doğru güvenlik adımlarıyla yapıldığında en erişilebilir elektrik işidir.',
      items: [
        {
          title: 'Priz değişimi',
          subtitle: 'Topraklı priz · 16 A',
          level: 'Orta',
          tools: ['Yalıtımlı tornavida', 'Kontrol kalemi', 'Yan keski', 'Kablo sıyırıcı', 'Yeni priz', 'Wago klemens'],
          safety: ['Sigortayı kapat', 'Gerilimsizliği kontrol kalemiyle doğrula', 'Islak elle çalışma', 'Toprak hattını atlama'],
          steps: [
            'İlgili sigortayı kapat. Prizdeki cihazları çıkar. Kontrol kalemiyle gerilim olmadığını doğrula.',
            'Priz çerçevesini ve vidasını sök, prizi yuvasından dikkatlice çıkar.',
            'Kabloları fotoğrafla: kahverengi faz (L), mavi nötr (N), sarı-yeşil toprak (PE).',
            'Kabloları 8–10 mm sıyır, uçları temizle. Yeni prizin L/N/PE terminallerine sıkıca bağla.',
            'Prizi yuvaya yerleştir, çerçeveyi sabitle. Sigortayı aç, kontrol kalemi ve bir lamba ile test et.',
          ],
          mistakes: [
            'Faz ve nötrü ters bağlamak; bazı cihazlarda gövdeye kaçak olur.',
            'Toprağı bağlamamak; hayati koruma devre dışı kalır.',
            'Kabloyu aşırı sıkmak veya gevşek bırakmak; ark ve ısınma yapar.',
          ],
        },
        {
          title: 'Anahtar değişimi',
          subtitle: 'Tek kutuplu / çift kutuplu',
          level: 'Orta',
          tools: ['Yalıtımlı tornavida', 'Kontrol kalemi', 'Kablo sıyırıcı', 'Yeni anahtar', 'Klemens'],
          safety: ['Sigortayı kapat', 'Gerilimsizliği doğrula', 'Çift kutuplu anahtarda iki fazı da kontrol et'],
          steps: [
            'Sigortayı kapat, anahtarı sök, kabloları fotoğrafla.',
            'Tek kutuplu anahtarda faz (L) anahtara girer, anahtardan lambaya gider. Nötr doğrudan lambaya gider.',
            'Kabloları uygun uzunlukta sıyır, terminal vidalarına sıkı bağla.',
            'Anahtarı çerçeveye yerleştir, vidaları sık. Sigortayı aç, lambayı test et.',
            'Işık titriyorsa bağlantı gevşek veya ampul teması bozuktur.',
          ],
          mistakes: ['Nötrü anahtara bağlamak; bazı durumlarda lamba sönse de hat canlı kalır.', 'Aynı terminale iki kalın kablo sıkıştırmak.'],
        },
      ],
    },
    {
      type: 'steps',
      title: 'Sigorta kutusu okuma',
      intro:
        'Sigorta kutusu (pano) evin elektrik haritasıdır. Etiketleme, güvenlik ve arıza teşhisinin ilk adımıdır.',
      items: [
        {
          title: 'Panoyu tanıma ve etiketleme',
          subtitle: 'MCB, RCD, kaçak akım',
          level: 'Orta',
          tools: ['Kontrol kalemi', 'El feneri', 'Etiket makinesi', 'Multimetre', 'Yalıtımlı tornavida'],
          safety: ['Pano kapağı açıkken metal parçalara dokunma', 'Islak elle pano açma', 'Ana şalteri kapatmadan terminale dokunma'],
          steps: [
            'Pano kapağını açmadan önce ellerin kuru olduğundan emin ol.',
            'Ana şalteri ve kaçak akım rölesini (RCD) tanımla. RCD üzerindeki test butonu ayda bir denenmelidir.',
            'Her sigortayı tek tek kapatarak hangi odayı/hattı beslediğini not et. Etiketle.',
            'Sigorta atıyorsa önce o hattaki tüm cihazları çıkar, sonra sigortayı aç. Tekrar atıyorsa kaçak veya kısa devre vardır.',
            'Kaçak akım atıyorsa nemli priz, hasarlı kablo veya arızalı cihaz ara. Sorun bulunmadan sigortayı zorla açma.',
          ],
          mistakes: [
            'Daha yüksek amperli sigorta takmak; yangın riski.',
            'RCD’yi devre dışı bırakmak; hayati koruma kaybolur.',
            'Etiketsiz pano bırakmak; sonraki arızada saatler kaybettirir.',
          ],
        },
      ],
    },
    {
      type: 'steps',
      title: 'Avize montajı',
      intro: 'Avize montajı, tavan taşıyıcısının doğru seçilmesiyle başlar. Ağır avizelerde dübel ve kanca seçimi kritiktir.',
      items: [
        {
          title: 'Avize montajı',
          subtitle: 'Tavan bağlantısı ve elektrik',
          level: 'Orta',
          tools: ['Matkap', 'Dübel', 'Kontrol kalemi', 'Yalıtımlı tornavida', 'Kablo klemensi', 'Vidalar', 'Merdivan'],
          safety: ['Sigortayı kapat', 'Gerilimsizliği doğrula', 'Merdiveni sağlam kur', 'Ağır avizede taşıyıcı kapasitesini kontrol et'],
          steps: [
            'Sigortayı kapat, tavandaki bağlantı kutusunu aç, gerilimsizliği doğrula.',
            'Avize ağırlığına uygun dübel ve kanca/vida seç. Alçıpanda ağır avize için özel alçıpan dübeli veya arka takviye gerekir.',
            'Taşıyıcı plakayı tavana sabitle. Dübelin tam oturduğunu çekerek test et.',
            'Kabloları klemensle bağla: faz–faz, nötr–nötr, toprak–toprak. Toprağı asla atlama.',
            'Avizeyi taşıyıcıya as, vidaları sık. Sigortayı aç, anahtarı test et. Lambaların yönünü ayarla.',
          ],
          mistakes: ['Alçıpana normal dübel çakmak; avize düşer.', 'Toprak kablosunu bağlamamak.', 'Ağır avizeyi tek vidayla asmak.'],
        },
      ],
    },
  ],
}

const boya = {
  label: 'Boya & Duvar',
  icon: 'Paintbrush',
  blocks: [
    {
      type: 'table',
      title: 'Dübel seçim tablosu',
      intro: 'Dübel, yükü taşıyan duvarın malzemesine ve yükün ağırlığına göre seçilir. Yanlış dübel, en sık yapılan montaj hatasıdır.',
      columns: [
        { key: 'tur', label: 'Dübel türü' },
        { key: 'zemin', label: 'Uygun zemin' },
        { key: 'yuk', label: 'Tipik yük' },
        { key: 'not', label: 'Not' },
      ],
      rows: [
        { tur: 'Plastik dübel (6–8 mm)', zemin: 'Beton, tuğla', yuk: 'Hafif (raf, ayna)', not: 'Delik çapı dübel çapıyla aynı olmalı.' },
        { tur: 'Metal dübel', zemin: 'Beton, gazbeton', yuk: 'Orta–ağır', not: 'Tork ayarı önemli; aşırı sıkma döndürür.' },
        { tur: 'Kimyasal dübel', zemin: 'Boşluklu tuğla, beton', yuk: 'Ağır (TV, dolap)', not: 'Reçine ve çubuk birlikte kullanılır.' },
        { tur: 'Alçıpan dübeli', zemin: 'Alçıpan', yuk: 'Hafif–orta', not: 'Kanatlı veya vidalı tip; yükü panele değil profile taşıt.' },
        { tur: 'Kelebek dübel', zemin: 'Alçıpan / boşluklu', yuk: 'Orta', not: 'Arkaya açılan kanatlar yükü dağıtır.' },
      ],
      note: 'Ağır yüklerde (duvara monte TV, dolap) mümkünse profillere veya betonarme kolona denk gelen noktaları tercih et.',
    },
    {
      type: 'steps',
      title: 'Alçıpan tamiri',
      intro: 'Küçük deliklerden büyük hasarlara kadar alçıpan tamiri, doğru yama ve bant kullanımıyla görünmez hâle getirilebilir.',
      items: [
        {
          title: 'Küçük delik ve çatlak tamiri',
          subtitle: '0–5 cm hasar',
          level: 'Başlangıç',
          tools: ['Alçı macunu', 'Macun spatulası', 'Zımpara (120–180)', 'Kâğıt bant', 'Astarlı boya'],
          safety: ['Toz maskesi ve gözlük kullan', 'Zımpara tozunu temizle', 'Elektrik hattı üzerinde delik açma'],
          steps: [
            'Delik kenarını temizle, gevşek parçaları al.',
            'Macunu spatulayla deliğe bastır, kenarlardan 2–3 cm taşacak şekilde düzle.',
            'Çatlakta kâğıt bandı macunun üzerine yatır, üzerine tekrar macun çek.',
            'Kuruduktan sonra 180 zımpara ile düzle. Tozu al.',
            'Astarlayıp boya. Renk farkı olmaması için duvarın tamamına yakın bir alanı boya.',
          ],
          mistakes: ['Macunu kalın tek kat sürmek; çatlar.', 'Zımparayı ıslak yapmak; yüzey bozulur.', 'Bandı macunsuz yapıştırmak.'],
        },
        {
          title: 'Büyük hasar ve yama',
          subtitle: '5 cm üzeri delik',
          level: 'Orta',
          tools: ['Alçıpan parçası', 'Maket bıçağı', 'Testere', 'Alçıpan vidası', 'Derz bandı', 'Macun', 'Zımpara'],
          safety: ['Kesici aletle dikkat', 'Elektrik ve su hatlarını kontrol et', 'Toz maskesi'],
          steps: [
            'Hasarı dikdörtgen hâle getir; kenarları düzgün kes.',
            'Aynı kalınlıkta alçıpan parçasını ölçüp kes. Arkasına takviye çıtası yerleştir.',
            'Yamayı vidalarla sabitle, vida başlarını hafifçe göm.',
            'Derz bandını yapıştır, üzerine 2 kat macun çek. Her kat arasında kuruma bekle.',
            'Zımparala, astarla, boya. Gerekirse tüm duvarı boya.',
          ],
          mistakes: ['Yamayı boşluğa vidalamak; çöker.', 'Derz bandını atlamak; çatlak tekrar eder.', 'Macunu zımparalamadan boyamak.'],
        },
      ],
    },
    {
      type: 'steps',
      title: 'Duvar boyama',
      intro: 'İyi boya işi %70 hazırlık, %30 boyadır. Maskeleme ve astar atlanırsa sonuç her zaman kötü olur.',
      items: [
        {
          title: 'Yüzey hazırlığı ve boyama',
          subtitle: 'İç mekân · mat / saten',
          level: 'Başlangıç',
          tools: ['Maskeleme bandı', 'Örtü', 'Rulo', 'Fırça', 'Boya tavası', 'Astar', 'Zımpara', 'Spatula'],
          safety: ['Odayı havalandır', 'Boya buharından korun', 'Merdiven güvenliği', 'Elektrik prizlerini kapat ve maskele'],
          steps: [
            'Mobilyaları çek, zemini ört. Priz, süpürgelik ve kapı kenarlarını maskele.',
            'Duvardaki delik ve çatlakları macunla, kuruyunca zımparala. Tozu al.',
            'Leke ve eski koyu renk varsa astar uygula. Astar boyanın tutunmasını artırır.',
            'Boya tavasında boyayı aç, ruloyu iyice doyur, fazlasını sıyır.',
            'Tavandan başlayarak W hareketiyle boya, sonra dikey düzelt. İki kat arasında 4–6 saat bekle.',
            'Maskeleri boya tamamen kurumadan değil, hafif nemliyken çıkar; kenar çizgisi temiz kalır.',
          ],
          mistakes: [
            'Astarı atlamak; boya koyu lekeyi kapatmaz.',
            'Ruloyu fazla sıkmak; doku iz bırakır.',
            'İkinci katı erken atmak; boya kabarır.',
          ],
        },
      ],
    },
  ],
}

const tools = {
  type: 'checklist',
  title: 'Temel takım çantası kontrol listesi',
  intro: 'Evde her işe yarayan çekirdek set. İşaretlemeler tarayıcında saklanır.',
  storageKey: 'takim-cantasi',
  groups: [
    {
      label: 'Ölçme & işaretleme',
      items: ['5 m şerit metre', 'Gönye', 'Su terazisi (40–60 cm)', 'Kurşun kalem', 'İşaretleme ipi'],
    },
    {
      label: 'Sıkma & sökme',
      items: ['Ayarlı anahtar', 'Kurbağacık anahtar seti', 'Tornavida seti (düz + yıldız)', 'Yıldız anahtar (allen) seti', 'Pense', 'Yan keski', 'Kargaburun'],
    },
    {
      label: 'Delme & kesme',
      items: ['Darbeli matkap', 'Ahşap/metal/beton uç seti', 'Maket bıçağı', 'Demir testere', 'Zımpara seti'],
    },
    {
      label: 'Güvenlik',
      items: ['Koruyucu gözlük', 'İş eldiveni', 'Toz maskesi', 'Kontrol kalemi', 'İlk yardım çantası'],
    },
    {
      label: 'Sarf malzeme',
      items: ['Teflon bant', 'İzolasyon bandı', 'Dübel ve vida seti', 'Kablo klemensi (Wago)', 'Silikon', 'Alçı macunu'],
    },
  ],
  note: 'Elektrik işlerinde yalıtımlı tutamaçlı alet kullan. Uzatma kablosu ve priz için kaliteli, topraklı ürünleri tercih et.',
}

export default {
  lead:
    'Evde bir musluğu değiştirmek, sigorta kutusunu okumak, alçıpanı tamir etmek veya duvarı boyamak… Gerekli aletler, güvenlik uyarıları, adım adım uygulama ve sık yapılan hatalarla birlikte.',
  blocks: [
    {
      type: 'stats',
      items: [
        { value: '4', label: 'disiplin' },
        { value: '13', label: 'adım adım rehber' },
        { value: '5', label: 'güvenlik bloğu' },
        { value: '1', label: 'takım çantası listesi' },
      ],
    },
    {
      type: 'cards',
      title: 'İşe başlamadan önce',
      columns: 3,
      items: [
        { icon: 'ShieldAlert', title: 'Yetkinlik sınırı', body: 'Gaz, ana elektrik panosu, taşıyıcı duvar ve çatı işleri yetkili uzman gerektirir. Bu rehberler bakım ve küçük onarım içindir.' },
        { icon: 'Wrench', title: 'Doğru alet', body: 'Yanlış alet işi değil, malzemeyi bozar. Cıvata için pense, boru için anahtar kullanılmaz.' },
        { icon: 'Timer', title: 'Acele etme', body: 'Her rehberi baştan oku, malzemeyi önceden hazırla. İş sırasında eksik malzeme için çıkmak hata oranını artırır.' },
      ],
    },
    safety,
    {
      type: 'tabs',
      title: 'Dört disiplin',
      tabs: [tesisat, elektrik, boya],
    },
    {
      type: 'gallery',
      title: 'İş başında',
      intro: 'Tesisat, elektrik, boya ve takım çantası; gerçek ekipman görselleri.',
      items: [
        { slug: 'tesisat', caption: 'Tesisat', note: 'Batarya, sifon ve bağlantı rekorları.', wide: true },
        { slug: 'anahtar', caption: 'Ayarlı anahtar', note: 'Rekor ve somun sökmede temel alet.' },
        { slug: 'pense', caption: 'Pense', note: 'Kavrama, kesme ve bükme.' },
        { slug: 'elektrik', caption: 'Elektrik', note: 'Gerilimsizlik testi ve yalıtım şart.' },
        { slug: 'sigorta', caption: 'Sigorta', note: 'Pano, kaçak akım ve etiketleme.' },
        { slug: 'boya', caption: 'Boya', note: 'Astar, rulo ve maskeleme.' },
        { slug: 'takim-cantasi', caption: 'Takım çantası', note: 'Çekirdek set her işe yarar.' },
      ],
    },
    {
      type: 'cards',
      title: 'El aletlerini doğru kullanma',
      columns: 2,
      items: [
        {
          icon: 'Hammer',
          title: 'Matkap ve uç seçimi',
          body: 'Beton için SDS veya darbeli matkap + beton ucu; ahşap için ahşap ucu; metal için HSS ucu. Uç çapı dübel çapıyla aynı olmalı. Matkabı bastırmadan, kendi ağırlığıyla ilerlet.',
          bullets: ['Beton ucu ısınırsa ara ver', 'Alçıpanda darbesiz mod', 'Delik açmadan önce kablo/boru kontrolü'],
        },
        {
          icon: 'Ruler',
          title: 'Terazi ve ölçü',
          body: 'Raf, TV ve dolap montajında su terazisi şart. İki nokta arasında ip kullanarak hizalama yap. Dübel deliğini işaretlerken kalemin kalınlığını hesaba kat.',
          bullets: ['Önce kurşun kalemle işaretle', 'Su terazisini iki yönde kontrol et', 'Ağır yükte taşıyıcı noktayı bul'],
        },
        {
          icon: 'Scissors',
          title: 'Kesme güvenliği',
          body: 'Maket bıçağında kesme yönü daima vücuttan uzağa. Bıçağı kör bırakma; kör bıçak daha çok kayar. Testere kullanırken malzemeyi sabitle.',
          bullets: ['Kesme tahtası kullan', 'Bıçağı kapatarak sakla', 'Eldiven kesilmeye karşı tam koruma değildir'],
        },
        {
          icon: 'Plug',
          title: 'Elektrikli alet bakımı',
          body: 'Kabloda ezik varsa kullanma. Uzatma kablosunun amper değeri aletin çektiği akıma uygun olmalı. Matkap uçlarını ve testere bıçaklarını düzenli değiştir.',
          bullets: ['Kabloyu çekerek fişten çıkarma', 'Topraklı priz kullan', 'Islak zeminde elektrikli alet çalıştırma'],
        },
      ],
    },
    tools,
    {
      type: 'callout',
      tone: 'info',
      title: 'Usta çağırma eşiği',
      body:
        'Gaz kokusu, panoda yanık izi, sürekli atan sigorta, taşıyıcı duvarda büyük delik, çatı akıntısı ve ana su hattı patlaması durumlarında kendin müdahale etme. Bu işler hem can hem mülk güvenliği açısından uzmanlık gerektirir.',
    },
  ],
}
