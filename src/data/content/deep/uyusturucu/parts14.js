export const uyusturucuParts14 = [
  {
    id: 'sss-genel',
    title: 'Sık Sorulan Sorular: Genel',
    kicker: 'Merak · Kaygı · İlk Adım',
    intro:
      'En sık sorulan sorular, en çok yanlış bilinen konulardır. Ve doğru cevap, kapıyı açar.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Bağımlılık hakkında sorulan sorular, genellikle korku ve belirsizlikten doğar. "Bağımlı mı?", "Bırakabilir mi?", "Ne yapmalıyım?" gibi sorular, hem kişiyi hem aileyi meşgul eder. Bu bölüm, en sık sorulan sorulara kısa ve net cevaplar sunar.',
          'Cevaplar, genel bilgi niteliğindedir. Her durum farklıdır; kesin tanı ve tedavi için uzman değerlendirmesi gerekir. Ancak doğru bilgi, doğru adımın başlangıcıdır. Ve doğru adım, umudun kapısını açar.',
        ],
      },
      {
        type: 'table',
        title: 'Genel sorular',
        columns: [
          { key: 'soru', label: 'Soru' },
          { key: 'cevap', label: 'Kısa cevap' },
        ],
        rows: [
          { soru: 'Bağımlılık bir hastalık mı?', cevap: 'Evet, kronik bir sağlık durumudur; tedavi edilebilir.' },
          { soru: 'Bir kere denemek zararlı mı?', cevap: 'Her kullanım risk taşır; güvenli doz yoktur.' },
          { soru: 'Bağımlı olup olmadığımı nasıl anlarım?', cevap: 'Kontrol kaybı, zarara rağmen devam ve bırakamama işarettir.' },
          { soru: 'Tek başıma bırakabilir miyim?', cevap: 'Mümkün ama destekle çok daha etkili ve güvenlidir.' },
          { soru: 'Ailem öğrenirse ne olur?', cevap: 'Destek, tedaviyi kolaylaştırır; korku yerine konuşma gerekir.' },
          { soru: 'Tedavi ücretli mi?', cevap: 'AMATEM gibi kamu kurumları ücretsiz veya sosyal güvence kapsamındadır.' },
        ],
        note: 'Bağımlılık kronik ama yönetilebilir bir sağlık durumudur; doğru bilgi ve destek tedaviyi kolaylaştırır.',
      },
      {
        type: 'callout',
        tone: 'info',
        title: 'Genel bilgi',
        body: 'Bu bölümdeki cevaplar genel bilgi niteliğindedir. Kesin tanı ve tedavi için mutlaka uzman değerlendirmesi gerekir.',
      },
    ],
  },

  {
    id: 'sss-aile',
    title: 'Sık Sorulan Sorular: Aile',
    kicker: 'Şüphe · Konuşma · Sınır',
    intro:
      'Ailelerin soruları, sevgi ve korkunun kesiştiği yerde doğar. Ve cevaplar, o kesişimi anlamaya yardımcı olur.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Aileler, çoğu zaman "ne yapacağımı bilmiyorum" noktasında kalır. Suçlama, korku ve umutsuzluk, doğru adımı zorlaştırır. Bu bölüm, ailelerin en sık sorduğu sorulara pratik cevaplar sunar.',
          'Unutmayın: Aile, tedavinin en güçlü müttefiki olabilir. Ancak bunun için doğru yaklaşım, doğru dil ve profesyonel destek gerekir. Aile, yalnız değildir; destek alabilir.',
        ],
      },
      {
        type: 'table',
        title: 'Aile soruları',
        columns: [
          { key: 'soru', label: 'Soru' },
          { key: 'cevap', label: 'Kısa cevap' },
        ],
        rows: [
          { soru: 'Şüpheleniyorum, nasıl konuşmalıyım?', cevap: 'Sakin, suçlamadan, ben diliyle ve merakla.' },
          { soru: 'İnkâr ediyor, ne yapmalıyım?', cevap: 'Suçlamayın; kapıyı açık tutun, uzman önerin.' },
          { soru: 'Para vermeli miyim?', cevap: 'Madde için değil; temel ihtiyaçlar için destek olun.' },
          { soru: 'Evden kovmalı mıyım?', cevap: 'Güvenlik riski yoksa sınır koyun; ani karar yerine plan yapın.' },
          { soru: 'Kendimi suçlamalı mıyım?', cevap: 'Hayır; bağımlılık tek nedene indirgenemez, şimdiye odaklanın.' },
          { soru: 'Nereye başvurmalıyım?', cevap: '115 danışma, AMATEM, okul rehberliği veya psikiyatri.' },
        ],
        note: 'Aile, doğru dil, sınır ve profesyonel destekle tedavinin en güçlü müttefiki olabilir.',
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'Aile de destek almalı',
        body: 'Aileler de travma ve tükenmişlik yaşar. Destek grupları, terapi ve danışmanlık, ailenin dayanıklılığını artırır.',
      },
    ],
  },

  {
    id: 'sss-tedavi',
    title: 'Sık Sorulan Sorular: Tedavi',
    kicker: 'Detoks · Süre · Nüks',
    intro:
      'Tedavi hakkındaki sorular, çoğu zaman “mümkün mü?” sorusuna dayanır. Ve cevap nettir: Evet.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Tedavi, bağımlılığın en çok merak edilen boyutudur. "Ne kadar sürer?", "Acı çeker miyim?", "Tekrar başlar mıyım?" gibi sorular, hem kişiyi hem aileyi düşündürür. Bu bölüm, tedaviyle ilgili yaygın sorulara cevap verir.',
          'Tedavi, kişiye özel planlanır. Süre, yöntem ve sonuç, kişinin durumuna göre değişir. Ancak ortak nokta, tedavinin mümkün ve etkili olduğudur. Doğru destekle iyileşme gerçekleşir.',
        ],
      },
      {
        type: 'table',
        title: 'Tedavi soruları',
        columns: [
          { key: 'soru', label: 'Soru' },
          { key: 'cevap', label: 'Kısa cevap' },
        ],
        rows: [
          { soru: 'Detoks tek başına yeterli mi?', cevap: 'Hayır; psikoterapi ve sosyal destek gerekir.' },
          { soru: 'Yatmak zorunda mıyım?', cevap: 'Herkes değil; ayaktan, yatılı veya karma model seçilir.' },
          { soru: 'Tedavi ne kadar sürer?', cevap: 'Kişiye göre değişir; aylar veya yıllar sürebilir.' },
          { soru: 'İlaç kullanılır mı?', cevap: 'Bazı durumlarda evet; hekim kararıyla.' },
          { soru: 'Nüks olursa bitti mi?', cevap: 'Hayır; nüks sürecin parçasıdır, tedaviye dönülür.' },
          { soru: 'İşimi kaybeder miyim?', cevap: 'Gizlilik ve destekle çoğu durumda hayat sürdürülebilir.' },
        ],
        note: 'Tedavi kişiye özel planlanır ve etkilidir; detoks tek başına yeterli değildir, nüks son değildir.',
      },
      {
        type: 'callout',
        tone: 'info',
        title: 'Nüks son değil',
        body: 'Nüks, tedavinin başarısız olduğu anlamına gelmez. Kronik hastalıklarda olduğu gibi, süreç dalgalıdır; önemli olan tedaviye dönmektir.',
      },
    ],
  },

  {
    id: 'sss-acil',
    title: 'Sık Sorulan Sorular: Acil Durum',
    kicker: 'Aşırı doz · Yoksunluk · 112',
    intro:
      'Acil durumda yanlış bilgi, hayat kaybettirir. Ve doğru cevap, saniyeler kazandırır.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Acil durumlar, panik ve belirsizlikle doludur. "Ne yapmalıyım?", "112’yi aramalı mıyım?", "Kendim müdahale edebilir miyim?" gibi sorular, kritik anlarda ortaya çıkar. Bu bölüm, acil durumlarla ilgili temel sorulara cevap verir.',
          'Genel kural nettir: Acil bir durumda beklemeyin, 112’yi arayın. Profesyonel yardım, en güvenli ve etkili yoldur. Kendi başınıza müdahale, riski artırabilir.',
        ],
      },
      {
        type: 'table',
        title: 'Acil sorular',
        columns: [
          { key: 'soru', label: 'Soru' },
          { key: 'cevap', label: 'Kısa cevap' },
        ],
        rows: [
          { soru: 'Aşırı dozda ne yapmalıyım?', cevap: '112’yi ara, solunumu kontrol et, yan yatır.' },
          { soru: 'Bilinçsiz kişiye su verilir mi?', cevap: 'Hayır; boğulma riski vardır.' },
          { soru: 'Nalokson nedir?', cevap: 'Opioid aşırı dozunda hayat kurtaran panzehir.' },
          { soru: 'Yoksunlukta hastaneye gitmeli miyim?', cevap: 'Nöbet, deliryum veya ateş varsa evet.' },
          { soru: 'İntihar riskinde ne yapmalıyım?', cevap: 'Yalnız bırakma, 112’yi ara.' },
          { soru: 'Polisi aramalı mıyım?', cevap: 'Acil sağlık için önce 112; güvenlik için 155.' },
        ],
        note: 'Acil durumda 112’yi aramak ve kişiyi yalnız bırakmamak en güvenli yoldur; beklemek riski artırır.',
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'Beklemeyin',
        body: 'Aşırı doz, nöbet, bilinç kaybı veya intihar riskinde “belki geçer” diye beklemeyin. Hemen 112’yi arayın.',
      },
    ],
  },

  {
    id: 'sss-yasal',
    title: 'Sık Sorulan Sorular: Yasal',
    kicker: 'TCK 191 · Test · Haklar',
    intro:
      'Yasal süreç, korku değil bilgiyle yönetilmelidir. Ve doğru bilgi, hakları korur.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Madde kullanımı, Türkiye’de yasal sonuçlar doğurur. Ancak bu sonuçlar, korku ve belirsizlikle değil, bilgiyle yönetilmelidir. Bu bölüm, yasal süreçle ilgili yaygın sorulara cevap verir.',
          'Önemli not: Bu bilgiler genel niteliktedir ve hukuki danışmanlık yerine geçmez. Somut bir durumda mutlaka bir avukata danışılmalıdır.',
        ],
      },
      {
        type: 'table',
        title: 'Yasal sorular',
        columns: [
          { key: 'soru', label: 'Soru' },
          { key: 'cevap', label: 'Kısa cevap' },
        ],
        rows: [
          { soru: 'Kullanmak suç mu?', cevap: 'Evet, TCK 191 kapsamındadır.' },
          { soru: 'Tedavi cezayı etkiler mi?', cevap: 'Denetimli serbestlik ve uyum süreci etkiler.' },
          { soru: 'Test zorunlu mu?', cevap: 'Denetimli serbestlikte evet, tedavi sürecinin parçası.' },
          { soru: 'Sabıka kaydı olur mu?', cevap: 'Süreç ve sonuca göre değişir; avukata danışın.' },
          { soru: 'Ailem öğrenir mi?', cevap: 'Gizlilik esastır; yasal istisnalar olabilir.' },
          { soru: 'Satıcı ile kullanıcı aynı mı?', cevap: 'Hayır; ticaret çok daha ağır cezalandırılır.' },
        ],
        note: 'Yasal süreç bilgiyle yönetilmelidir; bu bilgiler genel niteliktedir, avukat danışmanlığı gerekir.',
      },
      {
        type: 'callout',
        tone: 'info',
        title: 'Hukuki danışmanlık',
        body: 'Bu bölümdeki bilgiler genel niteliktedir ve hukuki danışmanlık yerine geçmez. Somut durumda bir avukata danışın.',
      },
    ],
  },

  {
    id: 'sss-iyilesme',
    title: 'Sık Sorulan Sorular: İyileşme',
    kicker: 'Süre · Nüks · Umut',
    intro:
      'İyileşme, bir varış noktası değil, bir yolculuktur. Ve en sık soru, “gerçekten mümkün mü?”dür.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'İyileşme, bağımlılıktan arınma ve sağlıklı bir hayat kurma sürecidir. Ancak süreç, düz bir çizgi değildir. Dalgalanmalar, zor günler ve nüksler olabilir. Bu bölüm, iyileşmeyle ilgili yaygın sorulara cevap verir.',
          'En önemli mesaj: İyileşme mümkündür. Milyonlarca insan, bağımlılıktan kurtulmuş ve anlamlı bir hayat kurmuştur. Ve her yeni gün, bir fırsattır.',
        ],
      },
      {
        type: 'table',
        title: 'İyileşme soruları',
        columns: [
          { key: 'soru', label: 'Soru' },
          { key: 'cevap', label: 'Kısa cevap' },
        ],
        rows: [
          { soru: 'Tamamen bırakabilir miyim?', cevap: 'Evet; tedavi ve destekle mümkündür.' },
          { soru: 'Ne kadar sürer?', cevap: 'Kişiye göre değişir; süreklilik önemlidir.' },
          { soru: 'Eski çevreme dönebilir miyim?', cevap: 'Riskliyse kaçının; yeni ve sağlıklı çevre kurun.' },
          { soru: 'Bir daha asla içemez miyim?', cevap: 'Bu kişiye göre değişir; çoğu için tam kaçınma güvenlidir.' },
          { soru: 'Destek grubu şart mı?', cevap: 'Şart değil ama çok etkilidir.' },
          { soru: 'Kendimi nasıl motive ederim?', cevap: 'Küçük hedefler, anlam ve sosyal bağ.' },
        ],
        note: 'İyileşme mümkündür ve kişiye göre değişir; küçük hedefler, anlam ve destek süreci güçlendirir.',
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'Umut mümkün',
        body: 'İyileşme bir varış noktası değil, bir yolculuktur. Küçük zaferler, anlam ve destek, bu yolculuğun yakıtıdır.',
      },
    ],
  },
]
