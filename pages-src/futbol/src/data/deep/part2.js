export const part2 = [
  {
    id: 'taktik-evrim',
    group: 'Taktik',
    title: 'Taktik evrimi: 2-3-5’ten gegenpressing’e',
    kicker: 'Formasyon · Felsefe · Devrim',
    intro:
      "Futbol taktiği, yüz elli yılda bir dizi devrim geçirdi. Her devrim, bir öncekinin zayıflığına verilen cevaptı. Bugünün sistemi, yarının hedefidir.",
    paragraphs: [
      "On dokuzuncu yüzyılın sonunda futbol, neredeyse tamamen hücum oyunuydu. Tipik diziliş 2-3-5’ti: iki defans, üç orta saha, beş forvet. Bu düzen, o dönemin oyun mantığına uygundu, çünkü pas oyunu henüz gelişmemişti ve top çoğunlukla havadan oynanıyordu. Forvet sayısının fazlalığı, uzun topların hedef bulma şansını artırıyordu.",
      "1920’lerde Herbert Chapman, Arsenal’de bir devrim yaptı. Beş forvetten birini geriye çekerek 3-2-5 düzenine geçti ve «üçüncü geri» (third back) kavramını doğurdu. Bu değişiklik, savunmayı güçlendirirken hücum gücünü koruyordu. Chapman’ın yeniliği, futbolun ilk büyük taktiksel cevabıydı: hücum kadar savunma da planlanmalıydı.",
      "1950’lerde Macaristan, futbol tarihinin en etkili takımlarından biriyle sahaya çıktı. Sebeş, Puskás ve Bozsik’in önderliğindeki «Aranycsapat» (Altın Takım), derin forvet (deep-lying centre forward) kavramını getirdi. Puskás geriye çekilerek savunmayı çekiyor, boşluk yaratıyordu. Bu fikir, yıllar sonra «false nine» (sahte dokuz) olarak yeniden doğacaktı.",
      "1970’lerde Hollanda’nın Total Football’u, taktiği bir felsefeye dönüştürdü. Rinus Michels ve Johan Cruyff, her oyuncunun her pozisyonda oynayabilmesi gerektiğini savundu. Pozisyonlar sabit değil, akışkandı. Bu akışkanlık, rakibin markajını imkânsız kılıyordu. Total Football, bugünkü pozisyonel oyunun (positional play) atasıdır.",
      "1980’lerde Arrigo Sacchi’nin Milan’ı, savunmayı kolektif bir sanata dönüştürdü. Dörtlü savunma hattı, ofsayt tuzağı ve birlikte hareket etme ilkesi, mesafe ve zamanlamaya dayanıyordu. Sacchi’nin ünlü sözü, «Bir futbolcu düşünür, diğer on biri hareket eder» değil, «On bir oyuncu aynı anda düşünür» idi. Kolektif zekâ, bireysel yeteneğin önüne geçti.",
      "2000’lerde Barcelona ve İspanya, tiki-taka ile oyunu yeniden tanımladı. Kısa paslar, sürekli hareket ve topa sahip olma, rakibi yorma stratejisiydi. Ancak tiki-taka, yüksek presle karşılaştığında zorlandı. Bu zayıflık, bir sonraki devrimin kapısını açtı.",
      "2010’larda Jürgen Klopp’un gegenpressing’i, hücumun ilk savunma olduğunu kanıtladı. Top kaybedildiği anda, rakip daha pas yapmadan geri kazanma ilkesi. Bu, rakibin oyun kurmasını imkânsız kılıyordu. Gegenpressing, fiziksel dayanıklılık ve kolektif disiplin gerektiriyordu.",
      "2010’ların sonunda Pep Guardiola’nın pozisyonel oyunu, sahayı bir ızgara gibi böldü. Her oyuncu, belirli bir bölgede avantaj yaratmak için konumlanıyordu. «Boşluk yaratmak için boşluğa girmek» ilkesi, savunmayı çözmek için sabır ve geometri kullanıyordu. Bu, taktiğin matematikle buluşmasıydı.",
      "Bugün futbol, veri ve fizik bilimiyle iç içe. Beklenti (xG), pres yoğunluğu, pas ağı analizi gibi metrikler, taktiği ölçülebilir kılıyor. Ancak temel soru değişmedi: rakibi nasıl dengesiz yakalarım? Her devrim, bu soruya yeni bir cevaptı.",
      "Sonuçta taktik evrim, birbirini izleyen cevaplar zinciridir. Hücum güçlenince savunma cevap verir; savunma güçlenince hücum yeni yol arar. Bu döngü, futbolu canlı tutan şeydir. Bugünün devrimi, yarının dogması olacak; ve birinin onu yıkması gerekecek.",
    ],
    table: {
      title: "Taktik devrimlerin kronolojisi",
      columns: [
        { key: "donem", label: "Dönem" },
        { key: "yenilik", label: "Yenilik" },
        { key: "temsilci", label: "Temsilci" },
      ],
      rows: [
        { donem: "1890’lar", yenilik: "2-3-5 düzeni", temsilci: "İngiliz okulu" },
        { donem: "1920’ler", yenilik: "Üçüncü geri", temsilci: "Herbert Chapman" },
        { donem: "1950’ler", yenilik: "Derin forvet", temsilci: "Macaristan" },
        { donem: "1970’ler", yenilik: "Total Football", temsilci: "Michels, Cruyff" },
        { donem: "1980’ler", yenilik: "Kolektif savunma", temsilci: "Sacchi" },
        { donem: "2000’ler", yenilik: "Tiki-taka", temsilci: "Barcelona" },
        { donem: "2010’lar", yenilik: "Gegenpressing", temsilci: "Klopp" },
      ],
    },
    note: "Her taktik devrim, bir öncekinin zayıflığına verilen cevaptır.",
  },

  {
    id: 'modern-sistemler',
    group: 'Taktik',
    title: "Modern dizilişler ve işlevleri",
    kicker: "4-3-3 · 4-2-3-1 · 3-5-2",
    intro:
      "Diziliş, oyuncuların başlangıç konumudur; oyun ise bu konumların sürekli değişimidir. Rakamlar, niyeti anlatır; hareket, gerçeği.",
    paragraphs: [
      "4-3-3, modern futbolun en yaygın dizilişidir. Dört defans, üç orta saha, üç forvet. Bu düzen, hem genişlik hem derinlik sağlar. Kanat forvetler, savunmayı genişletir; orta saha üçlüsü, merkezi kontrol eder. Ancak 4-3-3, doğru uygulanmazsa orta sahada sayısal dezavantaj yaratır. Bu yüzden kanatların geri gelmesi kritiktir.",
      "4-2-3-1, iki savunmacı orta saha ve bir hücumcu orta saha üzerine kuruludur. Çift pivot, savunmayı dengeler; on numara, forveti besler. Bu düzen, kontrollü oyun ve hızlı geçiş için uygundur. Ancak on numaranın savunmaya katkısı zayıfsa, orta saha boşluk verir.",
      "3-5-2, üçlü savunma ve beşli orta saha ile oynanır. Kanat bekler, hem savunma hem hücumda görev alır. Bu düzen, merkezde sayısal üstünlük sağlar; ancak kanat savunmasında zayıflık yaratabilir. Kanat beklerin kondisyonu, sistemin kaderidir.",
      "3-4-3, üçlü savunma ve üçlü hücum hattıyla oynanır. Yüksek pres ve hızlı hücum için uygundur; ancak orta sahada dörtlü, rakip beşliye karşı sayısal dezavantaja düşebilir. Bu yüzden kanatların disiplini belirleyicidir.",
      "4-4-2, klasik ve dengeli bir düzendir. İki forvet, savunmaya baskı yapar; dörtlü orta saha, genişliği korur. Ancak modern oyunda 4-4-2, merkezde sayısal dezavantaj yaşar. Bu yüzden genellikle savunma bloğu olarak, kontra atak için kullanılır.",
      "Dizilişin önemi, başlangıç konumlarıdır; oyun sırasında bu konumlar sürekli değişir. Bir 4-3-3, topa sahipken 3-2-5’e dönüşebilir; top kaybedildiğinde 4-4-2’ye çekilebilir. Bu dönüşümler, modern futbolun gerçek dilidir. Rakamlar, statik bir fotoğraf; hareket, filmdir.",
      "Diziliş seçimi, oyuncu profiline bağlıdır. Hızlı kanatlar varsa 4-3-3; güçlü bir on numara varsa 4-2-3-1; fiziksel forvetler varsa 3-5-2 mantıklıdır. Sistem, oyuncuyu değil, oyuncu sistemi seçer. Doğru sistem, mevcut yetenekleri en verimli kullanan sistemdir.",
      "Diziliş değişikliği, maç içinde taktiksel bir araçtır. Geride olan takım, daha hücumcu bir düzene geçer; önde olan takım, savunmayı güçlendirir. Ancak sık değişim, oyuncuların kafasını karıştırabilir. Değişim, net bir amaçla yapılmalıdır.",
      "Sonuçta diziliş, bir haritadır; oyun, o haritada yürümektir. En iyi diziliş, oyuncuların en iyi anladığı diziliştir. Rakamlar tartışılır; uyum kazanır.",
    ],
    table: {
      title: "Dizilişlerin güçlü ve zayıf yönleri",
      columns: [
        { key: "dizilis", label: "Diziliş" },
        { key: "guclu", label: "Güçlü yönü" },
        { key: "zayif", label: "Zayıf yönü" },
      ],
      rows: [
        { dizilis: "4-3-3", guclu: "Genişlik ve derinlik", zayif: "Orta saha sayısı" },
        { dizilis: "4-2-3-1", guclu: "Kontrol ve denge", zayif: "On numara savunması" },
        { dizilis: "3-5-2", guclu: "Merkez üstünlüğü", zayif: "Kanat savunması" },
        { dizilis: "3-4-3", guclu: "Yüksek pres", zayif: "Orta saha sayısı" },
        { dizilis: "4-4-2", guclu: "Denge ve kontra", zayif: "Merkezde eksik" },
      ],
    },
    note: "Diziliş başlangıçtır; gerçek oyun, konumların sürekli dönüşümüdür.",
  },

  {
    id: 'pressing',
    group: 'Taktik',
    title: "Pressing: alanı değil, kararı sıkıştırmak",
    kicker: "Tetik · Blok · Mesafe",
    intro:
      "Pressing, rakibe baskı yapmak değil, rakibin karar alma süresini kısaltmaktır. Doğru pres, topu değil, pas seçeneğini kapatır.",
    paragraphs: [
      "Pressing, modern futbolun en belirleyici silahıdır. Ancak yanlış anlaşılır: pres, rakibe doğru koşmak değildir. Pres, rakibin pas seçeneklerini kapatarak onu kötü bir karara zorlamaktır. Bu yüzden etkili pres, kolektif bir geometri işidir.",
      "Presin ilk unsuru, tetiktir. Pres, rastgele başlamaz; belirli bir anda başlar. Bu an, genellikle rakibin topu kontrolsüz aldığı, yüzü kendi kalesine dönük olduğu veya kötü bir pas attığı andır. Tetik anını doğru okumak, presin başarısını belirler.",
      "İkinci unsur, bloktur. Pres, tek oyuncunun değil, bir bloğun işidir. Forvet pres yaparken, orta saha ve savunma da ona göre konumlanır. Blok, kompakt olmalıdır; aralar açılırsa, rakip tek pasla bloktan çıkar. Kompaktlık, mesafe disiplinidir.",
      "Üçüncü unsur, yönlendirmedir. Pres, rakibi belirli bir yöne sürükler. Genellikle rakip, kanada yönlendirilir; çünkü kanatta pas seçenekleri azalır. Bu yönlendirme, presin verimliliğini artırır. Rakibi merkeze değil, kenara sıkıştırmak temel ilkedir.",
      "Pres türleri, farklı yüksekliklerde uygulanır. Yüksek pres (high press), rakip ceza sahasına yakın başlar; risklidir ama kazanç büyüktür. Orta blok presi, merkez sahada uygulanır; dengelidir. Alçak blok (low block), kendi yarı sahasında bekler; savunmacıdır ama kontra fırsatı verir.",
      "Gegenpressing, top kaybedildiği anda başlayan prezdir. Amaç, rakibin topu kazandıktan sonra düzen kurmasını engellemektir. Bu pres, ilk beş saniyede en etkilidir; rakip düzenini kurarsa, gegenpressing etkisini kaybeder. Bu yüzden ilk tepki hızı kritiktir.",
      "Presin bedeli, fiziksel yorgunluktur. Yüksek pres, yüksek enerji tüketir; maçın sonunda düşüşe yol açar. Bu yüzden pres, tüm maç boyunca değil, belirli anlarda uygulanır. Doğru pres, enerji yönetimidir. Sürekli pres, sürdürülemez.",
      "Presin zayıf noktası, arkada bırakılan boşluktur. Yüksek pres yapan takım, savunma hattını öne çeker; bu, savunma arkasında büyük boşluk yaratır. Hızlı ve isabetli uzun pas atan rakip, bu boşluğu cezalandırır. Bu yüzden pres, hızlı stoperler gerektirir.",
      "Pres antrenmanı, kolektif hareket kalıplarıyla yapılır. Tetik anı, blok mesafesi ve yönlendirme, tekrar tekrar çalışılır. Pres, bireysel değil, kolektif bir reflekstir. On bir oyuncu aynı anda düşünmezse, pres çöker.",
      "Sonuçta pressing, bir karar sıkıştırma sanatıdır. Rakibi koşturamazsın; ama karar veremez hâle getirebilirsin. En iyi pres, rakibin ne yapacağını bilemediği andır.",
    ],
    table: {
      title: "Pres türleri",
      columns: [
        { key: "tur", label: "Tür" },
        { key: "bolge", label: "Bölge" },
        { key: "risk", label: "Risk" },
      ],
      rows: [
        { tur: "Yüksek pres", bolge: "Rakip yarı saha", risk: "Arkada boşluk" },
        { tur: "Orta blok", bolge: "Merkez", risk: "Dengeli" },
        { tur: "Alçak blok", bolge: "Kendi yarı saha", risk: "Kontra fırsatı" },
        { tur: "Gegenpressing", bolge: "Top kaybı anı", risk: "Enerji" },
        { tur: "Yönlendirmeli", bolge: "Kanat", risk: "Orta açılabilir" },
      ],
    },
    note: "Pres, topa değil, rakibin pas seçeneğine yapılır.",
  },

  {
    id: 'gecis-oyunu',
    group: 'Taktik',
    title: "Geçiş oyunu: maçın en kritik 5 saniyesi",
    kicker: "Kazanma · Hücum · Karar",
    intro:
      "Modern futbolda gollerin büyük kısmı, top kazanıldıktan sonraki ilk saniyelerde doğar. Geçiş, iki düzen arasındaki kaostur.",
    paragraphs: [
      "Geçiş (transition), topun bir takımdan diğerine geçtiği andır. Bu an, futbolun en kaotik ve en verimli anıdır. Çünkü iki takım da düzenini kaybetmiştir. Hücum eden takım, savunmaya geçmeye çalışır; savunan takım, hücuma geçmeye çalışır. Bu kaos, fırsat demektir.",
      "Hücum geçişi, top kazanıldığı anda başlar. Amaç, rakip düzenini kurmadan gol atmaktır. Bu yüzden ilk pas, ileri ve hızlı olmalıdır. Yan veya geri pas, rakibin kapanması için zaman tanır. Hücum geçişi, cesaret ve hız ister.",
      "Savunma geçişi, top kaybedildiği anda başlar. Amaç, rakibin hızlı hücumunu engellemektir. Bu yüzden ilk tepki, topa baskı veya geri koşudur. Gegenpressing, savunma geçişinin en agresif hâlidir. Ancak her takım gegenpressing yapamaz; bazıları geri çekilmeyi tercih eder.",
      "Geçişin süresi, yaklaşık beş saniyedir. Bu süre içinde rakip düzenini kurarsa, geçiş fırsatı kapanır. Bu yüzden geçiş, bir zaman yarışıdır. Hızlı karar, hızlı pas ve hızlı koşu, geçişin üç şartıdır.",
      "Geçiş oyuncuları, özel profil gerektirir. Hızlı kanatlar, güçlü forvetler ve ileri görüşlü orta sahalar, geçişin anahtarıdır. Yavaş ama teknik oyuncular, geçişte dezavantajlıdır. Bu yüzden bazı takımlar, geçiş için özel oyuncular transfer eder.",
      "Geçiş savunması, disiplin ister. Top kaybedildiğinde her oyuncu, önceden belirlenmiş rolüne göre hareket eder. Kim baskı yapar, kim geri koşar, kim merkezi kapatır? Bu roller, antrenmanda otomatikleşmelidir. Kararsızlık, geçişte ölümcüldür.",
      "Geçiş, rakibin zayıflığına göre planlanır. Rakip yavaş stoperlere sahipse, uzun top ve hızlı forvet; rakip yavaş orta sahaya sahipse, hızlı merkez geçişi; rakip ileri çıkmayı seviyorsa, kontra atak. Geçiş, rakibe göre şekillenir.",
      "Geçişin ölçümü, modern analizde önemli yer tutar. Top kazanma bölgesi, kazanılan toptan sonraki ilk pasın yönü, geçişten doğan şut sayısı; bu metrikler, takımın geçiş verimliliğini gösterir. Veri, geçişi görünür kılar.",
      "Geçiş antrenmanı, küçük alan oyunlarıyla yapılır. Dar alanda hızlı karar ve pas, geçiş becerisini geliştirir. Ayrıca geçiş senaryoları, yani top kaybı ve kazanma anları, tekrar tekrar çalışılır. Geçiş, refleks hâline gelmelidir.",
      "Sonuçta geçiş, maçın görünmez dönüm noktasıdır. Düzenli oyun, maçı kontrol eder; geçiş, maçı kazanır. En iyi takımlar, geçişi hem hücumda hem savunmada ustalıkla kullanır. Beş saniye, bazen doksan dakikadan daha belirleyicidir.",
    ],
    table: {
      title: "Geçiş türleri",
      columns: [
        { key: "tur", label: "Geçiş" },
        { key: "amac", label: "Amaç" },
        { key: "anahtar", label: "Anahtar" },
      ],
      rows: [
        { tur: "Hücum geçişi", amac: "Hızlı gol", anahtar: "İlk pas" },
        { tur: "Savunma geçişi", amac: "Kontrayı kes", anahtar: "İlk tepki" },
        { tur: "Gegenpressing", amac: "Topu geri kazan", anahtar: "İlk 5 saniye" },
        { tur: "Kontra atak", amac: "Boşluğu kullan", anahtar: "Hız" },
      ],
    },
    note: "Gollerin çoğu düzenli oyundan değil, düzenin çöktüğü geçiş anından doğar.",
  },
]
