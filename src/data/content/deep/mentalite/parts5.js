export const mentaliteParts5 = [
  {
    id: 'gunluk-tutma',
    title: 'Günlük Tutma',
    kicker: 'Sabah · Akşam · Gözden geçirme',
    intro:
      'Yazmak, düşünceyi somutlaştırır. Günlük, zihnin aynasıdır; dağınıklığı düzene çevirir.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Sabah günlüğü, günü yönlendirir. Üç soru: Bugün neyi başarmak istiyorum? Neyden kaçınıyorum? Kendime nasıl davranacağım? Bu kısa yazma, günün önceliklerini netleştirir. Sabah yazmak, zihni boşaltır ve odak kurar.',
          'Akşam günlüğü, günü kapatır. Ne iyi gitti? Ne zordu? Yarın neyi farklı yapacağım? Bu üç soru, öğrenmeyi hızlandırır. Yazmak, olayları yeniden çerçevelendirir. Aynı olay, yazıldığında farklı görünür.',
          'Serbest yazma (morning pages), sansürsüz akıştır. Üç sayfa, düşünmeden yazılır. Amaç, ürün değil, zihni açmaktır. Bu pratik, yaratıcılığı ve farkındalığı artırır. İlk hafta zor, sonra kolaylaşır.',
          'Şükran günlüğü, dikkat yönlendirmesidir. Günde üç küçük şey yazılır. Amaç, polyannacılık değil, olumsuzluk önyargısını dengelemektir. Beyin, tehdide odaklanmaya eğilimlidir; şükran, dengeyi kurar.',
          'Düzenli tutmak, içerikten önemlidir. Günde 5 dakika, haftada bir 60 dakikadan etkilidir. Kalem ve kâğıt, en sade araçtır; uygulama şart değildir. Gizlilik, dürüstlüğü artırır. Günlük, başkası için değil, kendin için yazılır.',
        ],
      },
      {
        type: 'table',
        title: 'Günlük türleri',
        columns: [
          { key: 'tur', label: 'Tür' },
          { key: 'zaman', label: 'Zaman' },
          { key: 'amac', label: 'Amaç' },
        ],
        rows: [
          { tur: 'Sabah', zaman: '5 dk', amac: 'Odak ve niyet' },
          { tur: 'Akşam', zaman: '5 dk', amac: 'Kapanış ve öğrenme' },
          { tur: 'Serbest', zaman: '15 dk', amac: 'Zihin açma' },
          { tur: 'Şükran', zaman: '2 dk', amac: 'Denge' },
        ],
        note: 'Düzen, içerikten önemlidir. Günde 5 dakika yeter.',
      },
    ],
  },

  {
    id: 'topluluk-onunde-konusma',
    title: 'Topluluk Önünde Konuşma',
    kicker: 'Hazırlık · Yapı · Ses',
    intro:
      'Konuşma korkusu, en yaygın korkulardan biridir. Çözüm, cesaret değil, hazırlık ve tekrardır.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Hazırlık, korkunun panzehiridir. Konuyu, kitleyi ve amacı bilmek güven verir. Amaç net değilse, konuşma dağılır. "Dinleyici ne yapmalı?" sorusu, konuşmanın omurgasıdır.',
          'Yapı: açılış, gövde, kapanış. Açılış, dikkat çeker ve vaadi ortaya koyar. Gövde, üç ana noktayı destekler. Kapanış, mesajı tekrarlar ve eylem çağrısı yapar. Üç nokta kuralı, akılda kalıcılığı artırır.',
          'Açılış, en kritik 30 saniyedir. Hikâye, soru veya çarpıcı bir veri kullanılır. Özür ve özgeçmiş ile başlamak, dikkati dağıtır. Dinleyici, "bu beni neden ilgilendirir?" sorusuna cevap arar. Bu cevap, ilk cümlede verilmelidir.',
          'Ses ve beden: hız, ton, duraklama ve göz teması. Hızlı konuşma, heyecanı gizler ama anlaşılırlığı düşürür. Duraklama, vurgu yaratır. Göz teması, güven verir. Eller, doğal ve açık olmalıdır; cepte saklanmaz.',
          'Tekrar, ustalığın yoludur. Konuşma, yüksek sesle en az üç kez prova edilir. Video kaydı, en dürüst geri bildirimdir. Ezber değil, akış hedeflenir. Notlar, anahtar kelimelerle tutulur; tam metin okumak, bağı koparır.',
        ],
      },
      {
        type: 'cards',
        title: 'Dört adım',
        columns: 2,
        items: [
          { icon: 'Target', title: 'Amaç', body: 'Dinleyici ne yapmalı?' },
          { icon: 'Layers', title: 'Yapı', body: 'Açılış, üç nokta, kapanış.' },
          { icon: 'Mic', title: 'Ses', body: 'Hız, ton, duraklama.' },
          { icon: 'Repeat', title: 'Prova', body: 'Üç kez yüksek sesle. Video.' },
        ],
      },
      {
        type: 'callout',
        tone: 'info',
        title: 'Heyecan normaldir',
        body:
          'Konuşma öncesi kalp atışı hızlanır, eller terler. Bu, heyecan değil, hazırlık tepkisidir. Bedeni sakinleştirmek için derin nefes ve yavaş konuşma yeterlidir. Heyecanı yok etmeye çalışmak yerine, enerjiye dönüştürmek gerekir.',
      },
    ],
  },

  {
    id: 'muzakere-ileri',
    title: 'İleri Müzakere',
    kicker: 'Çıkar · Seçenek · Taahhüt',
    intro:
      'Müzakere, pozisyon değil çıkar savaşıdır. Pozisyonlar çatışır, çıkarlar uzlaşır.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Pozisyon, "ne istiyorum"dur. Çıkar, "neden istiyorum"dur. İki taraf farklı pozisyonlarda ama ortak çıkarlarda buluşabilir. Örneğin biri fiyat, diğeri hız ister; ikisi de anlaşmayı ister. Çıkarı bulmak, kapıyı açar.',
          'Seçenek üretmek, sıfır toplamlı oyunu kırar. Tek bir sayı yerine, birden fazla paket sunulur: farklı fiyat, farklı teslim, farklı kapsam. Seçenek, karşı tarafa kontrol hissi verir. Bu, direnci azaltır.',
          'Nesnel kriter, tartışmayı kişiselleştirmekten korur. Piyasa fiyatı, emsal, standart veya uzman görüşü; ortak zemin sağlar. "Ben istiyorum" yerine "piyasa böyle" demek, daha ikna edicidir. Kriter, duyguyu devre dışı bırakır.',
          'Taahhüt, anlaşmanın yazıya dökülmesidir. Kim, ne, ne zaman, nasıl? Belirsiz taahhüt, sonradan çatışma üretir. Yazılı özet, iki tarafın da anladığını doğrular. "Sonra konuşuruz" maddeleri, pahalı sürprizlere dönüşür.',
          'Masadan kalkma gücü (BATNA), en güçlü araçtır. Alternatifin varsa, daha cesur müzakere edersin. Alternatifin yoksa, blöf yapmak risklidir. BATNA, hazırlıkla güçlenir. Müzakere, masada değil, masaya hazırlanırken kazanılır.',
        ],
      },
      {
        type: 'table',
        title: 'Müzakere katmanları',
        columns: [
          { key: 'katman', label: 'Katman' },
          { key: 'soru', label: 'Soru' },
        ],
        rows: [
          { katman: 'Pozisyon', soru: 'Ne istiyorum?' },
          { katman: 'Çıkar', soru: 'Neden istiyorum?' },
          { katman: 'Seçenek', soru: 'Başka nasıl olur?' },
          { katman: 'Kriter', soru: 'Nesnel ölçü ne?' },
          { katman: 'Taahhüt', soru: 'Kim, ne, ne zaman?' },
        ],
        note: 'Pozisyonlar çatışır, çıkarlar uzlaşır.',
      },
    ],
  },

  {
    id: 'dijital-minimalizm',
    title: 'Dijital Minimalizm',
    kicker: 'Bildirim · Odak · Sınır',
    intro:
      'Teknoloji araçtır; amaç değil. Dijital minimalizm, teknolojiyi bilinçli kullanmaktır.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Bildirimler, dikkatin sessiz hırsızıdır. Her bildirim, bir kesintidir ve dikkat artığı bırakır. Çoğu bildirim, acil değildir. Bildirimleri kapatmak, en hızlı kazançtır. Sadece gerçekten acil olanlar açık kalır.',
          'Ekran süresi, tek başına anlamlı değildir. Önemli olan, ne için kullanıldığıdır. Üretim (yazma, öğrenme) ve tüketim (kaydırma) farklıdır. Süre yerine, amaç odaklı kullanım hedeflenir. Bilinçli kullanım, süre kısıtından etkilidir.',
          'Telefonun yeri, alışkanlığı belirler. Yatak odasında telefon, uykuyu ve sabahı bozar. Çalışma masasında telefon, odağı böler. Fiziksel mesafe, dijital mesafe yaratır. Telefonu başka odada tutmak, basit ama etkili bir çözümdür.',
          'Uygulama seçimi: az ve işlevsel. Her uygulama, bir ihtiyaca hizmet etmelidir. Kullanılmayan uygulama, silinir. Bildirim göndermeyen, sade arayüzlü uygulamalar tercih edilir. Dijital çevre de, fiziksel çevre gibi tasarlanır.',
          'Dijital detoks, kalıcı değil, sıfırlama aracıdır. Bir gün veya bir hafta bağlantısız kalmak, bağımlılığı fark ettirir. Ancak kalıcı çözüm, günlük sınırlardır. Belirli saatler, belirli yerler; kurallar net olursa, iradeye gerek kalmaz.',
        ],
      },
      {
        type: 'cards',
        title: 'Dört sınır',
        columns: 2,
        items: [
          { icon: 'Bell', title: 'Bildirim', body: 'Kapat. Sadece acil açık.' },
          { icon: 'Home', title: 'Yer', body: 'Yatak odası telefonsuz.' },
          { icon: 'X', title: 'Uygulama', body: 'Az ve işlevsel. Kullanılmayanı sil.' },
          { icon: 'Clock', title: 'Saat', body: 'Belirli saatler. Kural, iradeyi yener.' },
        ],
      },
    ],
  },

  {
    id: 'baba-olmak',
    title: 'Babalık ve Sorumluluk',
    kicker: 'Varlık · Örnek · Sınır',
    intro:
      'Babalık, sağladığın şeyler değil, orada olduğun andır. Varlık, hediyeden değerlidir.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Varlık (presence), babalığın temelidir. Çocuk, saatlerce değil, gerçekten orada olan dakikaları hatırlar. Telefonu bırakıp dinlemek, pahalı oyuncaktan değerlidir. Varlık, nitelikli zamandır; süre değil, dikkat.',
          'Örnek olmak, öğüt vermekten güçlüdür. Çocuk, söyleneni değil, yapılanı öğrenir. Söz ve eylem tutarsızsa, çocuk eylemi seçer. Tutarlılık, en güçlü eğitimdir. Kendi davranışını düzeltmek, çocuğu düzeltmekten önce gelir.',
          'Sınır koymak, sevginin parçasıdır. Sınırsız çocuk, güvensiz büyür. Net ve tutarlı kurallar, güven verir. Ceza değil, sonuç; korku değil, saygı. Sınır, çocuğa dünyanın öngörülebilir olduğunu öğretir.',
          'Duygusal erişilebilirlik, güvenin temelidir. Çocuk, üzüldüğünde yanına gelebileceğini bilmelidir. Duyguyu küçümsemek ("boş ver") yerine, tanımak ("zor görünüyor") gerekir. Dinlemek, çözmekten önce gelir.',
          'Kendi bakımı, babalığın görünmez parçasıdır. Yorgun ve tükenmiş bir baba, tam olarak var olamaz. Uyku, sağlık ve dinlenme, çocuğa ayrılan enerjiyi belirler. Kendine bakmak, bencillik değil, sorumluluktur.',
        ],
      },
      {
        type: 'table',
        title: 'Babalık pratiği',
        columns: [
          { key: 'ilke', label: 'İlke' },
          { key: 'pratik', label: 'Pratik' },
        ],
        rows: [
          { ilke: 'Varlık', pratik: 'Telefonsuz 20 dakika' },
          { ilke: 'Örnek', pratik: 'Söz-eylem tutarlılığı' },
          { ilke: 'Sınır', pratik: 'Net ve tutarlı kural' },
          { ilke: 'Duygu', pratik: 'Dinle, küçümseme' },
          { ilke: 'Bakım', pratik: 'Uyku ve dinlenme' },
        ],
        note: 'Çocuk, söyleneni değil, yapılanı öğrenir.',
      },
    ],
  },

  {
    id: 'zaman-bloklari',
    title: 'Zaman Bloklama',
    kicker: 'Takvim · Blok · Koruma',
    intro:
      'Yapılacaklar listesi zamanı yönetmez; takvim yönetir. Blok, niyeti eyleme çevirir.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Yapılacaklar listesi, sonsuz bir umut listesidir. Takvim ise sınırlı zamana yerleştirir. Bir iş, takvimde yeri yoksa, yapılmaz. Liste değil, takvim; niyet değil, plan.',
          'Blok planlama, günü parçalara ayırır. Derin çalışma bloğu (90 dk), iletişim bloğu (30 dk), toplantı bloğu. Her blok, tek bir iş türüne ayrılır. Çoklu görev yerine, tek odak. Blok, dikkati korur.',
          'Koruma, bloğun değeridir. Blok, toplantılarla doldurulmamalıdır. Takvimde "meşgul" olarak işaretlenir. Başkaları, boş zamanı doldurur; korunan zaman, üretimi korur. Sınır, takvimde görünür olmalıdır.',
          'Esneklik payı, gerçekçiliği sağlar. Günün yüzde 20 si boş bırakılır. Beklenmeyen işler ve gecikmeler bu paydan karşılanır. Dolu takvim, tek bir aksaklıkla çöker. Pay, dayanıklılıktır.',
          'Haftalık gözden geçirme, blokların kalitesini artırır. Hangi bloklar işe yaradı? Hangileri bölündü? Gelecek hafta ne değişmeli? Bu 20 dakika, haftanın tasarımıdır. Plan, yapıldıktan sonra değil, gözden geçirildikten sonra oturur.',
        ],
      },
      {
        type: 'cards',
        title: 'Dört kural',
        columns: 2,
        items: [
          { icon: 'Calendar', title: 'Takvim', body: 'Liste değil, zaman. Yeri yoksa yapılmaz.' },
          { icon: 'Target', title: 'Tek odak', body: 'Blok = tek iş türü.' },
          { icon: 'Lock', title: 'Koru', body: 'Meşgul işaretle. Boşluk doldurulur.' },
          { icon: 'Minus', title: 'Pay', body: 'Yüzde 20 boş. Dayanıklılık.' },
        ],
      },
    ],
  },

  {
    id: 'karar-cesitleri',
    title: 'Karar Türleri ve Hız',
    kicker: 'Geri dönülebilir · Dönülemez',
    intro:
      'Her karar aynı özenle verilmez. Kararın türü, hızını belirler.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Geri dönülebilir kararlar, hızla verilir. Hangi restoran, hangi kitap, hangi rota. Hata maliyeti düşüktür. Bu kararlarda düşünmek, fırsatı kaçırır. Hız, burada bir erdemdir.',
          'Geri dönülemez kararlar, yavaş verilir. Evlilik, iş değişikliği, göç, büyük yatırım. Hata maliyeti yüksektir. Bu kararlarda düşünmek, danışmak ve beklemek gerekir. Yavaşlık, burada bir erdemdir.',
          'İki yönlü kapı (reversible) ve tek yönlü kapı (irreversible) metaforu, karar hızını netleştirir. Çoğu karar iki yönlüdür ama tek yönlü gibi davranılır. Bu, gereksiz yavaşlık ve kaygı üretir. Doğru türü tanımak, enerjiyi korur.',
          'Karar yorgunluğu, gün içinde birikir. Önemsiz kararları azaltmak (rutin, standart), önemli kararlara enerji bırakır. Sabah rutini, kıyafet seçimi ve kahvaltı gibi kararları otomatikleştirir. Enerji, sınırlı bir kaynaktır.',
          'Karar sonrası pişmanlık, normaldir. Ancak sürekli geri dönmek, ilerlemeyi durdurur. Karar verildikten sonra, enerji uygulamaya yönlendirilir. "Acaba doğru mu" sorusu, karar anında sorulur; sonrasında değil.',
        ],
      },
      {
        type: 'table',
        title: 'Karar hızı',
        columns: [
          { key: 'tur', label: 'Tür' },
          { key: 'ornek', label: 'Örnek' },
          { key: 'hiz', label: 'Hız' },
        ],
        rows: [
          { tur: 'Geri dönülebilir', ornek: 'Restoran, kitap', hiz: 'Hızlı' },
          { tur: 'Kısmen dönülebilir', ornek: 'İş projesi', hiz: 'Orta' },
          { tur: 'Geri dönülemez', ornek: 'Evlilik, göç', hiz: 'Yavaş' },
          { tur: 'Acil', ornek: 'Güvenlik', hiz: 'Anında' },
        ],
        note: 'Çoğu karar iki yönlüdür; tek yönlü gibi davranma.',
      },
    ],
  },

  {
    id: 'miras-plan',
    title: 'Miras ve Vasiyet',
    kicker: 'Belge · Netlik · Aile',
    intro:
      'Miras planı, ölüm korkusu değil, aile sorumluluğudur. Belirsizlik, en büyük miras sorunudur.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Vasiyet, malın kimlere nasıl dağıtılacağını belirler. Yazılı ve yasal olmalıdır. Sözlü niyet, hukuken bağlayıcı değildir. Vasiyet, düzenli güncellenir; evlilik, doğum ve boşanma gibi olaylar planı değiştirir.',
          'Miras, sadece mal değildir. Borç, dijital hesaplar, şifreler ve belgeler de mirastır. Dijital miras, giderek önem kazanıyor. Hesapların, aboneliklerin ve önemli belgelerin listesi, güvenli bir yerde tutulur.',
          'Aile ile konuşmak, en zor ama en gerekli adımdır. Beklenmedik ölümde belirsizlik, çatışma üretir. Niyetin açıkça paylaşılması, sonradan anlaşmazlığı azaltır. Konuşmak, ölümü çağırmaz; sorumluluğu gösterir.',
          'Vergi ve hukuk, mirasın görünmez maliyetidir. Veraset vergisi, tapu işlemleri ve avukat ücreti. Erken planlama, bu maliyeti azaltır. Uzman desteği, karmaşık durumlarda gereklidir. Tasarruf, planlamayla başlar.',
          'Manevi miras, maddi mirastan kalıcıdır. Değerler, hikâyeler ve öğretiler. Bir mektup, bir ses kaydı veya bir günlük, kuşaklar arası bağ kurar. Miras, sadece banka hesabı değildir; hatıradır.',
        ],
      },
      {
        type: 'cards',
        title: 'Dört adım',
        columns: 2,
        items: [
          { icon: 'BookOpen', title: 'Vasiyet', body: 'Yazılı, yasal, güncel.' },
          { icon: 'Lock', title: 'Dijital', body: 'Hesap ve şifre listesi.' },
          { icon: 'Users', title: 'Konuş', body: 'Aileyle netlik. Çatışmayı önler.' },
          { icon: 'Scale', title: 'Uzman', body: 'Vergi ve hukuk desteği.' },
        ],
      },
    ],
  },
]
