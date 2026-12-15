export const quizQuestions = [
  {
    question: 'Ofsayt hangi anda değerlendirilir?',
    options: ['Top kaleye girdiğinde', 'Pas atıldığı anda', 'Hakem düdüğü çaldığında', 'Top rakip savunmaya değdiğinde'],
    answer: 1,
    explanation:
      'Ofsayt, hücum eden takımın oyuncusuna top atıldığı anda değerlendirilir. Topun çıktığı an ile oyuncunun konumu dondurulur; sonraki hareketler ofsaytı değiştirmez.',
  },
  {
    question: 'Penaltı noktası kale çizgisinden kaç metre uzaklıktadır?',
    options: ['9 metre', '10 metre', '11 metre', '12 metre'],
    answer: 2,
    explanation:
      'Penaltı noktası kale çizgisinden 11 metre (12 yarda) uzaklıktadır. Penaltı yayı ise ceza sahasının dışında, 9,15 metre yarıçaplı bir yaydır.',
  },
  {
    question: 'Bir takım sahada en az kaç oyuncuyla devam edebilir?',
    options: ['5', '6', '7', '8'],
    answer: 2,
    explanation:
      'Bir takım 7 oyuncunun altına düşerse maç oynanamaz. Kırmızı kartlar veya sakatlıklar sonucu 6 oyuncuya düşen takım maçı kaybeder.',
  },
  {
    question: 'Aşağıdakilerden hangisinden doğrudan gol olmaz?',
    options: ['Korner', 'Serbest vuruş', 'Taç atışı', 'Kale vuruşu'],
    answer: 2,
    explanation:
      'Taç atışından doğrudan gol olmaz. Taç, topun saha dışına çıktığı noktadan iki elle atılır ve oyun yeniden başlar; doğrudan korner veya serbest vuruştan gol geçerlidir.',
  },
  {
    question: 'VAR hangi karar kategorilerini inceler?',
    options: [
      'Sadece ofsayt',
      'Gol, penaltı, kırmızı kart ve yanlış oyuncu kimliği',
      'Sadece penaltı ve korner',
      'Tüm fauller ve taç atışları',
    ],
    answer: 1,
    explanation:
      'VAR dört kategoriyi inceler: gol, penaltı, doğrudan kırmızı kart ve yanlış oyuncu kimliği. Ofsayt ve faul gibi kararlar bu kategorilerin içinde değerlendirilir.',
  },
  {
    question: 'Dünya Kupası’nı en çok kazanan ülke hangisidir?',
    options: ['Almanya', 'İtalya', 'Brezilya', 'Arjantin'],
    answer: 2,
    explanation:
      'Brezilya 5 kezle (1958, 1962, 1970, 1994, 2002) Dünya Kupası’nı en çok kazanan ülkedir. Almanya ve İtalya 4’er, Arjantin 3 kez kazanmıştır.',
  },
  {
    question: 'Ballon d’Or kazanan tek kaleci kimdir?',
    options: ['Gianluigi Buffon', 'Lev Yashin', 'Iker Casillas', 'Manuel Neuer'],
    answer: 1,
    explanation:
      'Lev Yashin, 1963’te Ballon d’Or’u kazanarak bu ödülü alan tek kaleci oldu. "Kara Örümcek" lakaplı Yashin, kalecilik mesleğini yeniden tanımladı.',
  },
  {
    question: 'Şampiyonlar Ligi’ni en çok kazanan kulüp hangisidir?',
    options: ['Milan', 'Bayern Münih', 'Liverpool', 'Real Madrid'],
    answer: 3,
    explanation:
      'Real Madrid, 15 kezle Şampiyonlar Ligi’nin (ve eski Avrupa Kupası’nın) en başarılı kulübüdür. 2016-2018 arasında üst üste üç kez kazandı.',
  },
  {
    question: 'Süper Lig tarihinin en golcü oyuncusu kimdir?',
    options: ['Alex de Souza', 'Hakan Şükür', 'Metin Oktay', 'Burak Yılmaz'],
    answer: 1,
    explanation:
      'Hakan Şükür, 249 golle Süper Lig tarihinin en golcü oyuncusudur. Ayrıca 2002 Dünya Kupası’nda 10,8 saniyede gol atarak turnuva tarihinin en hızlı golünü kaydetti.',
  },
  {
    question: 'Total Football hangi ülkenin futbol ekolüdür?',
    options: ['Brezilya', 'Hollanda', 'İtalya', 'İspanya'],
    answer: 1,
    explanation:
      'Total Football, Johan Cruyff ve Rinus Michels’in öncülük ettiği Hollanda ekolüdür. Oyuncuların sürekli pozisyon değiştirdiği bu anlayış 1974 Dünya Kupası’nda dünyaya tanıtıldı.',
  },
  {
    question: '"Gegenpressing" ne anlama gelir?',
    options: [
      'Maç boyunca topa sahip olmak',
      'Top kaybından hemen sonra rakibe baskı yapmak',
      'Savunmada derin blok kurmak',
      'Kanatları geniş kullanmak',
    ],
    answer: 1,
    explanation:
      'Gegenpressing, top kaybından hemen sonra rakibe yüksek baskı uygulayarak topu hızla geri kazanma stratejisidir. Jürgen Klopp’un takımlarıyla özdeşleşmiştir.',
  },
  {
    question: '2022 Dünya Kupası’nı hangi ülke kazandı?',
    options: ['Fransa', 'Arjantin', 'Brezilya', 'Hırvatistan'],
    answer: 1,
    explanation:
      'Arjantin, Katar’da düzenlenen 2022 Dünya Kupası finalinde Fransa’yı penaltılarla yendi. Lionel Messi kariyerinin ilk Dünya Kupası’nı kazandı.',
  },
  {
    question: 'Bir futbol maçının normal süresi kaç dakikadır?',
    options: ['80', '90', '100', '120'],
    answer: 1,
    explanation:
      'Normal süre 45’er dakikalık iki yarıdan oluşur ve toplam 90 dakikadır. Kaybedilen zaman hakemin takdirine göre ilave süre olarak eklenir.',
  },
  {
    question: 'Deplasman golü kuralı UEFA tarafından hangi sezondan itibaren kaldırıldı?',
    options: ['2018-19', '2019-20', '2021-22', '2023-24'],
    answer: 2,
    explanation:
      'UEFA, deplasman golü kuralını 2021-22 sezonundan itibaren tüm kulüp turnuvalarında kaldırdı. Artık iki maçlı eşleşmelerde toplam skor eşitse uzatma ve penaltı oynanıyor.',
  },
]

export const dailyFacts = [
  'Bir futbolcu bir maçta ortalama 10–12 kilometre koşar. Orta saha oyuncuları bu mesafeyi 13 kilometreye çıkarabilir.',
  'Profesyonel bir futbolcunun şut hızı 120 km/s’yi aşabilir. En sert şutlardan biri 2006’da Ronny Heberson’un 211 km/s’lik vuruşudur.',
  '2002 Dünya Kupası’nda Hakan Şükür, Güney Kore’ye karşı 10,8 saniyede gol atarak Dünya Kupası tarihinin en hızlı golünü kaydetti.',
  'Futbolun modern kuralları 1863’te yazıldı; ancak top oyunlarının kökeni 2.000 yıldan fazla geriye gider.',
  'Şampiyonlar Ligi marşı, 1992’den beri maçlardan önce çalınır. Marş üç dilde (İngilizce, Almanca, Fransızca) söylenir.',
  '2026 Dünya Kupası, ilk kez 48 takımla düzenlenecek. ABD, Kanada ve Meksika ortak ev sahipliği yapacak.',
  'Bir topun çevresi 68–70 cm, ağırlığı 410–450 gramdır. Topun hava basıncı da oyun hızını doğrudan etkiler.',
  'Galatasaray, 2000 yılında UEFA Kupası’nı ve UEFA Süper Kupa’sını kazanarak Türk futbolunun en büyük Avrupa başarısına imza attı.',
]

export const footballPillars = [
  {
    icon: '📖',
    title: 'Kuralları öğren',
    text: 'Ofsayttan VAR’a, penaltıdan kartlara kadar oyunun tüm kurallarını sade anlatımlarla keşfet.',
    section: 'rules',
    accent: '#a3e635',
  },
  {
    icon: '🧩',
    title: 'Pozisyonları tanı',
    text: 'Kaleden santrfora kadar her rolün görevlerini ve modern futbol içindeki evrimini gör.',
    section: 'positions',
    accent: '#38bdf8',
  },
  {
    icon: '♟️',
    title: 'Taktikleri çöz',
    text: '4-3-3’ten gegenpressing’e kadar dizilişleri interaktif saha üzerinde incele.',
    section: 'tactics',
    accent: '#fbbf24',
  },
  {
    icon: '🌍',
    title: 'Ligleri keşfet',
    text: 'Süper Lig’den Premier League’e, Brasileirão’dan J1 League’e dünya futbolunu dolaş.',
    section: 'leagues',
    accent: '#f472b6',
  },
  {
    icon: '🏆',
    title: 'Turnuvaları anla',
    text: 'Dünya Kupası, Şampiyonlar Ligi ve EURO’nun tarihini ve formatlarını öğren.',
    section: 'cups',
    accent: '#fb923c',
  },
  {
    icon: '👑',
    title: 'Efsaneleri tanı',
    text: 'Pelé’den Messi’ye, Metin Oktay’dan Alex’e futbol tarihine yön veren isimleri keşfet.',
    section: 'legends',
    accent: '#e879f9',
  },
]
