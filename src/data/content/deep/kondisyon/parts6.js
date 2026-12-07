export const kondisyonParts6 = [
  {
    id: 'bosluk-sonrasi',
    title: 'Aradan Sonra Dönüş',
    kicker: 'Kas hafızası · Kademe · Sabır',
    intro:
      'Haftalar veya aylar süren aradan sonra dönüş, kaldığın yerden devam etmek değildir. Yeni bir başlangıçtır.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Kas hafızası, önceki antrenmanın izini taşır. Daha önce kuvvet kazanmış biri, sıfırdan başlayandan daha hızlı toparlanır. Bu, sinir sistemi ve kas lifi adaptasyonunun kalıcılığıdır. Ancak hafıza, sakatlığa karşı bağışıklık demek değildir. Tendon ve bağ, kas kadar hızlı adapte olmaz.',
          'İlk hafta, eski hacmin yarısıyla başlanır. Ağırlık, eski seviyenin yüzde 60-70 i olabilir. Amaç, kasları ve sinir sistemini uyarmak, yormak değil. Ağrı ve aşırı yorgunluk, hızın fazla olduğunu gösterir. İlk iki hafta, adaptasyon haftasıdır.',
          'Kademeli artış: haftada yüzde 10 hacim artışı yeterlidir. Yoğunluk, 3-4 hafta sonra eski seviyeye yaklaşır. Acele, sakatlık üretir. Kas güçlenirken tendon geride kalırsa, tendinopati riski artar. Sabır, en hızlı yoldur.',
          'Beklenti yönetimi: eski performans, 4-8 haftada geri gelir. İlk haftalarda ağırlık düşük, moral düşük olabilir. Bu normaldir. Karşılaştırma, eski benliğinle değil, geçen haftaki benliğinle yapılır. İlerleme, yönle ölçülür.',
          'Beslenme ve uyku, dönüşte daha kritiktir. Kas onarımı, yeterli protein ve uyku ister. Aradan sonra vücut, toparlanmaya daha çok ihtiyaç duyar. Dinlenme günleri, antrenman kadar planlanır. Dönüş, bir maraton; sprint değil.',
        ],
      },
      {
        type: 'table',
        title: 'Dönüş planı',
        columns: [
          { key: 'hafta', label: 'Hafta' },
          { key: 'hacim', label: 'Hacim' },
          { key: 'yogunluk', label: 'Yoğunluk' },
        ],
        rows: [
          { hafta: '1', hacim: 'Eski hacmin yarısı', yogunluk: 'Yüzde 60-70' },
          { hafta: '2', hacim: 'Yüzde 60-70', yogunluk: 'Yüzde 70-75' },
          { hafta: '3-4', hacim: 'Yüzde 80', yogunluk: 'Yüzde 75-80' },
          { hafta: '5-8', hacim: 'Eski seviye', yogunluk: 'Eski seviye' },
        ],
        note: 'Kas hafızası hızlıdır; tendon ve bağ yavaş. Sabır, en hızlı yoldur.',
      },
    ],
  },

  {
    id: 'evde-kardiyo',
    title: 'Ekipmansız Kardiyo',
    kicker: 'Interval · Devre · Nabız',
    intro:
      'Kardiyo için koşu bandı şart değildir. Vücut ağırlığı ve tempo, kalbi çalıştırır.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Yerinde interval: 30 saniye hızlı (jumping jack, yüksek diz), 60 saniye yürüyüş. 8-10 tur. Bu, kalp atışını yükseltir ve toparlanmayı çalıştırır. Alan gerekmez, gürültü azdır. Apartman dairesinde uygundur.',
          'Devre antrenmanı: 5 hareket, her biri 40 saniye, aralar 20 saniye. Squat, şınav, lunge, plank, mountain climber. 3-4 tur. Hem kuvvet hem kardiyo etkisi verir. Hareket formu, yorgunlukta bile korunmalıdır. Form bozulursa, tempo düşürülür.',
          'Nabız kontrolü: konuşabildiğin ama şarkı söyleyemediğin tempo, bölge 2 dir. Nefes nefese kalıp konuşamadığın tempo, yüksek yoğunluktur. İkisini karıştırmak, tekdüzelik üretir. Haftada 2 yüksek, 2-3 orta yoğunluk dengeli bir dağılımdır.',
          'Merdiven, en ucuz kardiyodur. Çıkış, kuvvet ve kardiyo; iniş, kontrol ve denge. 10 dakika merdiven, etkili bir seanstır. Asansör yerine merdiven, günlük harekete katkı sağlar. Küçük alışkanlık, büyük fark yaratır.',
          'Isınma ve soğuma, evde de gereklidir. 5 dakika yerinde hareket, ardından dinamik açma. Seans sonunda 3-5 dakika yavaşlama ve statik germe. Ani başlangıç ve ani duruş, baş dönmesi ve sakatlık riski taşır. Kademeli geçiş, güvenliğin parçasıdır.',
        ],
      },
      {
        type: 'cards',
        title: 'Dört seçenek',
        columns: 2,
        items: [
          { icon: 'Timer', title: 'Interval', body: '30 sn hızlı / 60 sn yürüyüş. 8-10 tur.' },
          { icon: 'Repeat', title: 'Devre', body: '5 hareket, 3-4 tur. Kuvvet + kardiyo.' },
          { icon: 'HeartPulse', title: 'Nabız', body: 'Konuşabildiğin tempo = bölge 2.' },
          { icon: 'Mountain', title: 'Merdiven', body: 'En ucuz kardiyo. Çık ve in.' },
        ],
      },
    ],
  },

  {
    id: 'antrenman-gunlugu',
    title: 'Antrenman Günlüğü Tutma',
    kicker: 'Kayıt · Desen · Karar',
    intro:
      'Günlük, hafızanın yerini tutar. Kaydedilmeyen antrenman, tekrar edilemez ve geliştirilemez.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Kayıt alanları: tarih, hareket, set, tekrar, ağırlık, dinlenme ve not. Bu altı alan, ilerlemeyi görünür kılar. Hafıza, birkaç hafta sonra yanıltır; not, gerçeği taşır. Basit bir defter veya uygulama yeterlidir. Önemli olan araç değil, düzenliliktir.',
          'Desen okuma: dört haftada hangi hareketler ilerledi, hangileri durdu? Duraklama, genellikle toparlanma eksikliği veya hacim fazlalığıdır. Deseni görmek, kör denemeden üstündür. Veri, tahmini yener.',
          'Notlar, sayıdan fazlasını taşır. Uyku kalitesi, ağrı, motivasyon ve beslenme; performansı açıklar. Aynı ağırlıkta zorlanma artıyorsa, toparlanma düşmüştür. Sayı aynı, anlam farklı olabilir. Bağlam, yorumu doğru yapar.',
          'Gözden geçirme: ayda bir 15 dakika. Hangi dönem iyi geçti, ne değişti, gelecek ay ne ayarlanmalı? Bu kısa ritüel, programı canlı tutar. Plan, yazıldıktan sonra değil, gözden geçirildikten sonra oturur. Kayıt, karar aracıdır. Ayrıca günlük, sakatlık geçmişini de saklar; aynı bölgede tekrarlayan ağrı, desen olarak görünür hâle gelir. Böylece hem antrenman hem sağlık yönetimi tek bir defterde birleşir.',
        ],
      },
    ],
  },
]
