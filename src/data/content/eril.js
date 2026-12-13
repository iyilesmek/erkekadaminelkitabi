const eril = {
  lead:
    'Eril enerji, maskülanite ve toksik erkeklik arasındaki ayrım; tarih, psikoloji, beden, ilişkiler, babalık, iş ve Türkiye gerçeği üzerinden. Klişe değil, ayrım.',
  blocks: [
    {
      type: 'prose',
      title: 'Neden bu site?',
      paragraphs: [
        '“Erkeklik” üzerine konuşmak, Türkiye’de iki uç arasında sıkışmıştır: bir yanda “erkek adam ağlamaz” diyen eski bir dil, diğer yanda her erkeği potansiyel suçlu gören yeni bir dil. İkisi de erkeği anlatmaz. İkisi de onu bir kalıba sıkıştırır.',
        'Bu site, üçüncü bir dil arıyor: erkeği ne yücelten ne de mahkûm eden, ama onu anlamaya çalışan bir dil. Eril enerjinin sağlıklı hâli ile toksik maskülanite arasındaki farkı, davranış düzeyinde, somut ve ölçülebilir biçimde ayırmaya çalışıyor.',
        'Burada “erkek” biyolojik bir kategori olarak da, toplumsal bir inşa olarak da ele alınıyor. Ama asıl odak, bir erkeğin kendisiyle, bedeniyle, duygularıyla, ilişkileriyle ve sorumluluklarıyla kurduğu ilişki. Çünkü maskülanite tartışması, çoğu zaman bu ilişkinin gölgesinde kalır.',
        'Amaç, kimseyi ikna etmek değil; ayrım yapmayı kolaylaştırmak. Hangi davranış güçtür, hangisi zorbalıktır? Hangisi korumadır, hangisi kontrol? Hangisi özgüvendir, hangisi kibir? Bu sorular, bu sitenin omurgasıdır.',
      ],
    },
    {
      type: 'cards',
      title: 'Bu sitede ne var?',
      columns: 2,
      items: [
        { icon: 'Crown', title: 'Kavramlar', body: 'Eril enerji, maskülanite, toksik ve sağlıklı ayrımı, arketipler, tarih.' },
        { icon: 'Shield', title: 'Sağlıklı güç', body: 'Sorumluluk, cesaret, koruma, disiplin, duygusal olgunluk, sınırlar.' },
        { icon: 'AlertTriangle', title: 'Toksik örüntüler', body: 'Zorbalık, tahakküm, duygusal kısıtlama, şiddet, kontrol, narsisizm.' },
        { icon: 'HeartHandshake', title: 'İlişkiler', body: 'Flört, çatışma, onam, cinsellik, aldatma, babalık, arkadaşlık.' },
        { icon: 'Activity', title: 'Beden ve zihin', body: 'Testosteron, uyku, antrenman, utanç, öfke, travma, terapi.' },
        { icon: 'MapPin', title: 'Türkiye gerçeği', body: 'Namus, askerlik, aile baskısı, mahalle kültürü, dijital erkeklik.' },
      ],
    },
    {
      type: 'table',
      title: 'Hızlı ayrım',
      columns: [
        { key: 'alan', label: 'Alan' },
        { key: 'saglikli', label: 'Sağlıklı' },
        { key: 'toksik', label: 'Toksik' },
      ],
      rows: [
        { alan: 'Güç', saglikli: 'Sorumluluk alır', toksik: 'Başkalarını ezer' },
        { alan: 'Koruma', saglikli: 'Sınır korur', toksik: 'Sahiplenir' },
        { alan: 'Cesaret', saglikli: 'Risk hesaplar', toksik: 'Pervasızca atlar' },
        { alan: 'Duygu', saglikli: 'İfade eder', toksik: 'Bastırır' },
        { alan: 'Özgüven', saglikli: 'Kendine dayanır', toksik: 'Başkasını küçültür' },
      ],
      note: 'Ayrım, kimlikte değil davranıştadır: aynı güç, sorumlulukla erdem, tahakkümle toksisite olur.',
    },
    {
      type: 'callout',
      tone: 'info',
      title: 'Bu site bir teşhis değil',
      body: 'Buradaki içerik eğitim ve farkındalık amaçlıdır. Travma, şiddet, bağımlılık veya ruh sağlığı sorunları için mutlaka bir uzmana başvurun.',
    },
  ],
}

export const erilSections = [
  {
    label: 'Temel ayrım',
    icon: 'Scale',
    blocks: [
      {
        type: 'prose',
        title: 'Aynı kelime, iki farklı şey',
        paragraphs: [
          '“Eril enerji” ile “toksik maskülanite” çoğu zaman aynı çuvala konur. Oysa ikisi birbirinin zıddıdır. Eril enerji, bir yön ve nitelik meselesidir: yön verme, koruma, üretme, dayanma. Toksik maskülanite ise bu niteliklerin çarpıtılmış, bastırılmış veya başkasına zarar veren hâlidir.',
          'Bir erkeğin güçlü olması, toksik olması demek değildir. Toksisite, gücün yokluğu değil, gücün sorumsuz kullanımıdır. Tam tersine, toksik erkeklik çoğu zaman derin bir güçsüzlük duygusunun maskesidir. Kırmak, ezmek, bağırmak; bunlar güç değil, güçsüzlüğün sesidir.',
          'Bu yüzden bu site, erkeği “düzeltilecek bir sorun” olarak değil, “geliştirilecek bir kapasite” olarak ele alır. Sağlıklı maskülanite, erkekliği inkâr etmez; onu sorumluluğa, ölçüye ve ilişkiye bağlar.',
        ],
      },
      {
        type: 'table',
        title: 'İki kutup',
        columns: [
          { key: 'boyut', label: 'Boyut' },
          { key: 'eril', label: 'Eril enerji' },
          { key: 'toksik', label: 'Toksik maskülanite' },
        ],
        rows: [
          { boyut: 'Yön', eril: 'Anlam ve amaç', toksik: 'Statü ve üstünlük' },
          { boyut: 'Güç', eril: 'Kapasite', toksik: 'Baskı' },
          { boyut: 'Bağ', eril: 'Sorumluluk', toksik: 'Kontrol' },
          { boyut: 'Duygu', eril: 'Düzenleme', toksik: 'Bastırma' },
          { boyut: 'Sonuç', eril: 'Güven', toksik: 'Korku' },
        ],
        note: 'Eril enerji kapasite ve sorumluluktur; toksik maskülanite aynı kapasitenin baskıya dönüşmüş hâlidir.',
      },
    ],
  },
]

export default eril
