export const kondisyonParts2 = [
  {
    id: 'form-analizi',
    title: 'Form Analizi: Dört Temel Lift',
    kicker: 'Squat · Deadlift · Bench · Barfiks',
    intro:
      'Form, ağırlıktan önce gelir. Yanlış formla kaldırılan ağırlık, kası değil eklemi yorar.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Squat: bar trapez üzerinde, ayaklar omuz genişliğinde ve hafif dışa açık. Nefes al, karnı sık, kalçayı geriye ve aşağıya bırak. Uyluk yere paralel veya biraz altına in. Topuklardan iterek çık. Dizler ayak parmak yönünde açılmalı; içe çökmemeli.',
          'Deadlift: bar ayak ortasında, omuz genişliğinde kavrama. Kalçayı geriye it, dizleri bük, göğsü aç, sırtı nötr tut. Bacaklardan iterek kaldır; bar vücuda yakın kalır. Tepe noktada bel geriye yatırılmaz.',
          'Bench Press: sırtüstü yat, gözler barın altında, ayaklar yere basar. Kürek kemiklerini geriye ve aşağıya sık. Barı omuz genişliğinden biraz açık kavra. Göğse kontrollü indir, ayak ve sırttan destek alarak it. Spotter kullan.',
          'Barfiks: barı omuz genişliğinden biraz açık, avuç içleri dışa bakacak şekilde kavra. Omuzları geriye ve aşağıya çek, kürek kemiklerini yaklaştırarak yukarı çek. Kontrollü indir; sallanma yok.',
          'Ortak hata, ağırlık artırmak için formu bozmaktır. Form bozulduğunda set biter. Bu kural, ilerlemenin en güvenilir göstergesidir.',
        ],
      },
      {
        type: 'table',
        title: 'Sık hatalar',
        columns: [
          { key: 'lift', label: 'Lift' },
          { key: 'hata', label: 'Sık hata' },
          { key: 'duzeltme', label: 'Düzeltme' },
        ],
        rows: [
          { lift: 'Squat', hata: 'Dizler içe kapanır', duzeltme: 'Ayak parmak yönünde aç' },
          { lift: 'Deadlift', hata: 'Sırt yuvarlanır', duzeltme: 'Göğsü aç, kalçayı geriye it' },
          { lift: 'Bench', hata: 'Dirsek 90° açılır', duzeltme: 'Dirseği gövdeye yakın tut' },
          { lift: 'Barfiks', hata: 'Sallanma', duzeltme: 'Kontrollü in, momentum kullanma' },
        ],
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'Ağrı sinyali',
        body:
          'Keskin, eklem içinde veya uyuşmayla gelen ağrı normal değildir. Devam etme; değerlendirme al. Sakatlık sonrası dönüş, kademeli yüklenmeyle yapılır; ağrıyı bastırarak değil.',
      },
    ],
  },

  {
    id: 'program-tasarimi',
    title: 'Program Tasarımı: Hacim, Yoğunluk, Sıklık',
    kicker: 'Set · Tekrar · Dinlenme',
    intro:
      'Program, rastgele hareket listesi değildir. Hacim, yoğunluk ve sıklık dengelenerek kurulur.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Hacim, kas grubu başına haftalık çalışma seti sayısıdır. Başlangıç için haftada 10–15 set yeterlidir. Hacim arttıkça toparlanma ihtiyacı da artar; fazla hacim ilerlemeyi durdurabilir.',
          'Yoğunluk, kaldırılan ağırlığın maksimuma oranıdır. Güç için %80–90, hipertrofi için %65–80 aralığı yaygındır. Form bozulmadan tamamlanan tekrar sayısı, yüzdeden daha güvenilirdir.',
          'Sıklık, aynı kas grubunu haftada kaç kez çalıştırdığındır. Haftada 2 kez çalıştırmak, 1 kez çalıştırmaktan genellikle daha verimlidir; ancak toparlanma yeterli olmalıdır.',
          'Dinlenme süresi, sete ve hedefe göre değişir. Güç için 2–5 dk, hipertrofi için 1–3 dk, dayanıklılık için 30–60 sn. Kısa dinlenme, yoğunluğu düşürür.',
          'Program, 4–8 haftada bir gözden geçirilmelidir. İlerleme durduğunda hacim, yoğunluk veya hareket değiştirilir. Aynı programı yıllarca uygulamak, platoya yol açar.',
        ],
      },
      {
        type: 'table',
        title: 'Hedefe göre parametreler',
        columns: [
          { key: 'hedef', label: 'Hedef' },
          { key: 'tekrar', label: 'Tekrar' },
          { key: 'dinlenme', label: 'Dinlenme' },
        ],
        rows: [
          { hedef: 'Güç', tekrar: '1–5', dinlenme: '2–5 dk' },
          { hedef: 'Hipertrofi', tekrar: '6–12', dinlenme: '1–3 dk' },
          { hedef: 'Dayanıklılık', tekrar: '15+', dinlenme: '30–60 sn' },
        ],
      },
    ],
  },

  {
    id: 'beslenme-temelleri',
    title: 'Beslenme: Protein, Karbonhidrat, Yağ',
    kicker: 'Kalori · Protein · Denge',
    intro:
      'Antrenman kası yıkar; beslenme inşa eder. Kalori dengesi ve protein, toparlanmanın temelidir.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Kalori dengesi, kilo yönetiminin temelidir. Fazla kalori kas ve yağ olarak depolanır; eksik kalori kilo kaybı sağlar. Hedefe göre kalori ayarlanır.',
          'Protein, kas onarımı için gereklidir. Genel referans 1,6 g/kg civarıdır; yoğun antrenmanda 1,8–2,2 g/kg’a çıkabilir. Protein, öğünlere dağıtılmalıdır.',
          'Karbonhidrat, antrenman yakıtıdır. Yoğun antrenman öncesi ve sonrası karbonhidrat, performansı ve toparlanmayı destekler. Tamamen kesmek, performansı düşürür.',
          'Yağ, hormon sağlığı ve uzun süreli enerji için gereklidir. Sağlıklı yağlar (zeytinyağı, kuruyemiş, avokado) tercih edilir. Aşırı düşük yağ, hormonal dengeyi bozar.',
          'Su ve elektrolitler, performansın görünmez belirleyicisidir. Dehidrasyon, güç ve dayanıklılığı düşürür. İdrar rengi, hidrasyonun basit göstergesidir.',
        ],
      },
      {
        type: 'cards',
        title: 'Dört besin',
        columns: 2,
        items: [
          { icon: 'Percent', title: 'Kalori', body: 'Kilo yönetiminin temeli. Hedefe göre ayarla.' },
          { icon: 'Beef', title: 'Protein', body: '1,6 g/kg civarı. Kas onarımı. Öğünlere dağıt.' },
          { icon: 'Utensils', title: 'Karbonhidrat', body: 'Antrenman yakıtı. Tamamen kesme.' },
          { icon: 'Droplets', title: 'Su', body: 'Dehidrasyon performansı düşürür. İdrar rengini izle.' },
        ],
      },
    ],
  },

  {
    id: 'ilk-yardim-protokol',
    title: 'İlk Yardım: CPR, Heimlich, Turnike',
    kicker: '112 · CPR · Kanama',
    intro:
      'İlk yardım, doğru sıra ve sakinlik işidir. Önce 112, sonra müdahale.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Her acil durumda önce 112’yi ara veya arat. Bilinci kapalı kişide solunum ve nabız kontrolü yap; solunum yoksa hemen göğüs kompresyonuna başla.',
          'CPR: göğüs kemiğinin ortasına, iki el üst üste, 100–120/dk hızında ve 5–6 cm derinlikte bas. 30 kompresyon / 2 suni solunum döngüsü uygula. AED varsa kullan.',
          'Heimlich: tam tıkanıklıkta kişi konuşamaz, öksüremez. Arkasına geç, yumruğu göbek üstüne yerleştir, içe ve yukarı doğru hızlı bası uygula. Bilinç kaybı olursa CPR’a geç.',
          'Turnike: kontrol edilemeyen uzuv kanamasında, yaranın 5–7 cm yukarısına uygula. Saati not et. Turnikeyi kendin gevşetme.',
          'Yanık: 10–20 dk serin su. Kabarcığı patlatma. Geniş, derin veya yüz/eklem yanıklarında acil servise başvur.',
        ],
      },
      {
        type: 'table',
        title: 'Acil protokoller',
        columns: [
          { key: 'durum', label: 'Durum' },
          { key: 'ilk', label: 'İlk adım' },
          { key: 'sonra', label: 'Sonra' },
        ],
        rows: [
          { durum: 'Bilinç kaybı', ilk: '112 + solunum kontrolü', sonra: 'CPR / AED' },
          { durum: 'Tıkanıklık', ilk: 'Heimlich', sonra: 'Bilinç kaybında CPR' },
          { durum: 'Ciddi kanama', ilk: 'Doğrudan baskı', sonra: 'Turnike + saat' },
          { durum: 'Yanık', ilk: 'Serin su', sonra: 'Steril örtü / acil' },
        ],
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'Eğitim şart',
        body:
          'Bu bilgiler temel bilgilendirmedir; sertifikalı ilk yardım eğitiminin yerini tutmaz. CPR, Heimlich ve turnike uygulamalarını yüz yüze eğitimle pekiştir. Acil durumda önce 112’yi ara.',
      },
    ],
  },

  {
    id: 'toparlanma-uyku',
    title: 'Toparlanma: Uyku, Stres, Dinlenme',
    kicker: 'Uyku · Stres · Aktif dinlenme',
    intro:
      'Antrenman kası yıkar; toparlanma inşa eder. Uyku, en güçlü toparlanma aracıdır.',
    blocks: [
      {
        type: 'prose',
        paragraphs: [
          'Uyku, 7–9 saat olmalıdır. Uyku sırasında büyüme hormonu salgılanır, kas onarılır, sinir sistemi yenilenir. Yetersiz uyku, performansı ve karar kalitesini düşürür.',
          'Kronik stres, toparlanmayı bozar. Kortizol yükselir, kas yıkımı artar, uyku kalitesi düşer. Stres yönetimi, antrenmanın parçasıdır.',
          'Aktif dinlenme, hafif hareketle kan akışını artırır. Yürüyüş, hafif yüzme, mobilite; toparlanmayı hızlandırır. Tam hareketsizlik her zaman en iyi seçenek değildir.',
          'Aynı kas grubunu 48 saat içinde ağır çalıştırmak, kası değil sinir sistemini yorar. Kas grubu rotasyonu, toparlanmaya zaman tanır.',
          'Dinlenme günleri, programın parçasıdır. “Her gün antrenman” yaklaşımı, ilerlemeyi durdurabilir ve sakatlık riskini artırır.',
        ],
      },
      {
        type: 'table',
        title: 'Toparlanma kontrolü',
        columns: [
          { key: 'baslik', label: 'Başlık' },
          { key: 'hedef', label: 'Hedef' },
        ],
        rows: [
          { baslik: 'Uyku', hedef: '7–9 saat' },
          { baslik: 'Protein', hedef: '1,6 g/kg' },
          { baslik: 'Dinlenme', hedef: 'Haftada 1–2 gün' },
          { baslik: 'Stres', hedef: 'Yönetilebilir' },
          { baslik: 'Hidrasyon', hedef: 'İdrar açık sarı' },
        ],
      },
    ],
  },
]
