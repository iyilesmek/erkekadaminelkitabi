const sohbet = {
  lead:
    'Sohbet açmak, ilerletmek ve bitirmek; erkek arkadaşlarla, kadınlarla, büyüklerle ve küçüklerle konuşmak. Akıcılık, hazır cevaplılık ve eğlenceli olmak üzerine pratik bir rehber.',
  blocks: [
    {
      type: 'prose',
      title: 'Neden bu site?',
      paragraphs: [
        'Sohbet, çoğu erkeğin en çok ihtiyaç duyduğu ama en az eğitim aldığı beceridir. Okulda matematik öğretilir, sohbet öğretilmez. Sonra bir masada otururuz ve ne söyleyeceğimizi bilemeyiz. Sessizlik büyür, biz küçülürüz.',
        'Bu site, “sosyal ol” gibi soyut tavsiyeler vermiyor. Somut cümleler, somut sorular, somut geçişler veriyor. Sohbeti bir yetenek değil, bir beceri olarak ele alıyor. Ve her beceri gibi, öğrenilebilir olduğunu söylüyor.',
        'Sohbetin iki yüzü vardır: teknik ve insan. Teknik tarafı öğrenilebilir: açık uçlu sorular, aktif dinleme, hikâye anlatımı, geçiş cümleleri. İnsan tarafı ise merak, saygı ve samimiyettir. Biri olmadan diğeri kuru kalır; ikisi birlikte sohbeti canlı kılar.',
        'Bu sitede erkek arkadaşlarla, kadınlarla, büyüklerle, küçüklerle, aileyle, iş çevresiyle ve dijital ortamda nasıl konuşulacağını ayrı ayrı ele alıyoruz. Çünkü aynı cümle her ortamda aynı işi görmez. Bağlam, sohbetin yarısıdır.',
        'Amaç, herkesi memnun eden bir konuşmacı olmak değil. Amaç, karşısındakiyle gerçek bir bağ kurabilen, kendini rahat ifade eden ve sohbetten keyif alan bir erkek olmak. Bu, bir performans değil, bir ilişki meselesidir.',
      ],
    },
    {
      type: 'cards',
      title: 'Sitede ne var?',
      columns: 2,
      items: [
        { icon: 'MessageCircle', title: 'Temel teknik', body: 'İlk cümle, açık uçlu sorular, aktif dinleme, geçiş cümleleri, sohbet bitirme.' },
        { icon: 'Sparkles', title: 'Akıcılık ve mizah', body: 'Hazır cevaplılık, hikâye anlatımı, espri zamanlaması, sıkıcı olmamak.' },
        { icon: 'Users', title: 'Erkeklerle', body: 'Akran, büyük, küçük, grup, kahvehane ve derin sohbet.' },
        { icon: 'HeartHandshake', title: 'Kadınlarla', body: 'Akran, büyük, küçük, flört, arkadaşlık ve sinyal okuma.' },
        { icon: 'Home', title: 'Aile ve çevre', body: 'Anne-baba, kardeş, akraba, komşu, çocuklarla sohbet.' },
        { icon: 'Briefcase', title: 'İş ve dijital', body: 'Networking, mülakat, mesajlaşma, telefon, sosyal medya.' },
      ],
    },
    {
      type: 'table',
      title: 'Sohbetin dört katmanı',
      columns: [
        { key: 'katman', label: 'Katman' },
        { key: 'soru', label: 'Soru' },
        { key: 'beceri', label: 'Beceri' },
      ],
      rows: [
        { katman: 'Açılış', soru: 'Nasıl başlarım?', beceri: 'İlk cümle, bağlam' },
        { katman: 'Akış', soru: 'Nasıl sürdürürüm?', beceri: 'Soru, dinleme' },
        { katman: 'Derinlik', soru: 'Nasıl bağ kurarım?', beceri: 'Kendini açma' },
        { katman: 'Kapanış', soru: 'Nasıl bitiririm?', beceri: 'Özet, takip' },
      ],
      note: 'Sohbet dört katmandan oluşur: açılış, akış, derinlik ve kapanış. Her katmanın ayrı becerisi vardır.',
    },
    {
      type: 'callout',
      tone: 'info',
      title: 'Bu site bir reçete değil',
      body: 'Buradaki cümleler ezberlenecek kalıplar değil, örnek çerçevelerdir. Kendi kelimelerinizle uyarlayın; samimiyet, kalıptan daha önemlidir.',
    },
  ],
}

export const sohbetSections = [
  {
    label: 'Temel çerçeve',
    icon: 'MessageCircle',
    blocks: [
      {
        type: 'prose',
        title: 'Sohbet bir zeka testi değil',
        paragraphs: [
          'Birçok erkek, sohbeti bir zeka veya yetenek sınavı sanır. “Doğru şeyi söylemeliyim, yoksa değersiz görünürüm.” Bu inanç, sohbeti bir performansa dönüştürür ve doğallığı öldürür. Oysa sohbet, doğru cevabı bulmak değil, karşı tarafı tanımaktır.',
          'Sohbetin en rahatlatıcı gerçeği şudur: kimse sizin cümlelerinizi puanlamıyor. İnsanlar, kendilerini nasıl hissettirdiğinizi hatırlar; ne söylediğinizi değil. Bu yüzden mükemmel cümle değil, iyi bir his yaratmak gerekir.',
          'İkinci gerçek: sessizlik, sohbetin düşmanı değildir. Doğru kullanılan sessizlik, sohbeti derinleştirir. Asıl düşman, boş konuşma ve monologdur. Az ama anlamlı söz, çok ama içi boş sözden iyidir.',
        ],
      },
      {
        type: 'table',
        title: 'İki yaklaşım',
        columns: [
          { key: 'yaklasim', label: 'Yaklaşım' },
          { key: 'odak', label: 'Odak' },
          { key: 'sonuc', label: 'Sonuç' },
        ],
        rows: [
          { yaklasim: 'Performans', odak: 'Kendini kanıtlamak', sonuc: 'Gerginlik' },
          { yaklasim: 'Bağ', odak: 'Karşı tarafı tanımak', sonuc: 'Rahatlama' },
          { yaklasim: 'Monolog', odak: 'Anlatmak', sonuc: 'Sıkıcılık' },
          { yaklasim: 'Diyalog', odak: 'Paylaşmak', sonuc: 'Akıcılık' },
          { yaklasim: 'Ezber', odak: 'Kalıp', sonuc: 'Yapaylık' },
        ],
        note: 'Sohbeti performans değil bağ olarak görmek, gerginliği azaltır ve doğallığı artırır.',
      },
    ],
  },
]

export default sohbet
