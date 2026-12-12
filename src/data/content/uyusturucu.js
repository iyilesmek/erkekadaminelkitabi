const uyusturucu = {
  lead:
    'Türkiye’de kullanılan maddeler, belirtiler, bağımlılığın nasıl geliştiği, acil durumlar, yasal boyut ve tedavi yolları. Korkutmak değil, bilgilendirmek; suçlamak değil, yol göstermek için.',
  blocks: [
    {
      type: 'prose',
      title: 'Neden bu site?',
      paragraphs: [
        'Uyuşturucu, Türkiye’de her geçen yıl daha genç yaşlara inen ve daha çeşitli maddelerle karşımıza çıkan bir sorundur. Ancak bu sorun hakkında doğru bilgi, çoğu zaman korku ve damgalamanın gölgesinde kalır. Yanlış bilgi, yanlış müdahaleye; yanlış müdahale, tedavinin gecikmesine yol açar.',
        'Bu site, madde kullanımını bir ahlak sorunu olarak değil, bir sağlık sorunu olarak ele alır. Amaç, kimseyi suçlamak değil; maddeleri tanımak, belirtileri fark etmek, acil durumlarda doğru davranmak ve tedavi yollarını göstermektir. Bilgi, korkunun panzehiridir. Ve bilgi, hayat kurtarır.',
        'Site, hem madde kullanan kişiler, hem aileleri, hem de merak edenler için hazırlandı. Her bölüm, bağımsız okunabilir; ama bütün, bir resim oluşturur: Madde nedir, nasıl bağımlılık yapar, nasıl anlaşılır, nasıl tedavi edilir. Ve en önemlisi: Yardım mümkündür.',
        'Unutmayın: Bağımlılık bir son değildir. Kronik ama yönetilebilir bir durumdur. Doğru bilgi, doğru destek ve profesyonel tedavi ile iyileşme mümkündür. Bu site, o yolculuğun ilk adımına eşlik etmek için var.',
      ],
    },
    {
      type: 'cards',
      title: 'Bu sitede ne var?',
      columns: 2,
      items: [
        { icon: 'Droplets', title: 'Maddeler', body: 'Esrar, bonzai, eroin, kokain, metamfetamin, MDMA, halüsinojenler, uçucu maddeler, reçeteli ilaçlar ve daha fazlası.' },
        { icon: 'Eye', title: 'Nasıl anlaşılır?', body: 'Fiziksel, davranışsal, sosyal ve dijital belirtiler; yanlış alarmlar ve doğru gözlem.' },
        { icon: 'Brain', title: 'Nasıl bağımlı olur?', body: 'Beyin ödül döngüsü, risk faktörleri, evreler, nüks ve mitler.' },
        { icon: 'HeartPulse', title: 'Acil durumlar', body: 'Aşırı doz, yoksunluk, intihar riski, zarar azaltma ve acil numaralar.' },
        { icon: 'HeartHandshake', title: 'Tedavi', body: 'AMATEM, detoks, idame, psikoterapi, eş tanı, aile desteği ve iyileşme.' },
        { icon: 'Scale', title: 'Yasal boyut', body: 'TCK 191, denetimli serbestlik, haklar ve damgalama.' },
      ],
    },
    {
      type: 'table',
      title: 'Hızlı başvuru',
      columns: [
        { key: 'durum', label: 'Durum' },
        { key: 'yap', label: 'Ne yapmalı?' },
        { key: 'numara', label: 'Numara' },
      ],
      rows: [
        { durum: 'Aşırı doz', yap: 'Solunumu kontrol et, yan yatır', numara: '112' },
        { durum: 'Nöbet, bilinç kaybı', yap: 'Güvenliğe al, yalnız bırakma', numara: '112' },
        { durum: 'İntihar düşüncesi', yap: 'Yalnız bırakma, destek al', numara: '112' },
        { durum: 'Bilgi ve yönlendirme', yap: 'Danışma hattını ara', numara: '115' },
        { durum: 'Tedavi başvurusu', yap: 'AMATEM / psikiyatri', numara: 'İl bazlı' },
      ],
      note: 'Acil durumda 112, bilgi ve yönlendirme için 115. Beklemek, en tehlikeli seçenektir.',
    },
    {
      type: 'callout',
      tone: 'warning',
      title: 'Acil durumda beklemeyin',
      body: 'Aşırı doz, nöbet, bilinç kaybı, göğüs ağrısı veya intihar riski varsa vakit kaybetmeden 112’yi arayın. Her dakika, beyin hasarı ve ölüm riskini artırır.',
    },
  ],
}

export const uyusturucuSections = [
  {
    label: 'Maddeler ve etkileri',
    icon: 'Droplets',
    blocks: [
      {
        type: 'prose',
        title: 'Tek bir “uyuşturucu” yok',
        paragraphs: [
          '“Uyuşturucu” tek bir madde değil, farklı kimyasal yapılara ve etkilere sahip geniş bir gruptur. Uyarıcılar (kokain, metamfetamin) bedeni hızlandırır; depresanlar (alkol, opioidler) yavaşlatır; halüsinojenler algıyı değiştirir; kannabinoidler (esrar, bonzai) karışık etkiler yapar. Her grubun riski, yoksunluğu ve tedavisi farklıdır.',
          'Bu yüzden “uyuşturucu kullanıyor” demek, yeterli bir bilgi değildir. Hangi madde, ne sıklıkta, ne dozda ve hangi yolla kullanılıyor? Bu sorular, riski ve müdahaleyi belirler. Doğru bilgi, doğru yaklaşımın temelidir.',
          'Sentetik maddeler, bu tabloyu daha da karmaşık hâle getirir. İçerikleri sürekli değişir; etkileri öngörülemez. Bu yüzden “aynı isim, aynı madde” varsayımı tehlikelidir. Her kullanım, bilinmeyen bir risk taşır.',
        ],
      },
      {
        type: 'table',
        title: 'Madde grupları',
        columns: [
          { key: 'grup', label: 'Grup' },
          { key: 'ornek', label: 'Örnek' },
          { key: 'etki', label: 'Etki' },
        ],
        rows: [
          { grup: 'Uyarıcı', ornek: 'Kokain, metamfetamin', etki: 'Hız, uyanıklık' },
          { grup: 'Depresan', ornek: 'Alkol, opioid', etki: 'Yavaşlama' },
          { grup: 'Halüsinojen', ornek: 'LSD, mantar', etki: 'Algı değişimi' },
          { grup: 'Kannabinoid', ornek: 'Esrar, bonzai', etki: 'Karışık' },
          { grup: 'Uçucu', ornek: 'Tiner, gaz', etki: 'Baskılama' },
        ],
        note: 'Her madde grubunun etkisi, riski ve tedavisi farklıdır; “uyuşturucu” tek bir şey değildir.',
      },
    ],
  },
]

export default uyusturucu
