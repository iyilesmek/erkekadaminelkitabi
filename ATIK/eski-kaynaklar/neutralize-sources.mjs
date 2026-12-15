import fs from 'node:fs'
const dir = 'src/data/content/deep/cinsel'

// 1) parts5.js: kaynak-haritasi bölümünü çıkar
{
  const p = dir + '/parts5.js'
  const lines = fs.readFileSync(p, 'utf8').split('\n')
  const start = lines.findIndex((l) => l.includes("id: 'kaynak-haritasi'"))
  if (start >= 0) {
    let s = start
    while (s > 0 && lines[s].trim() !== '{') s--
    let depth = 0
    let e = s
    for (let i = s; i < lines.length; i++) {
      depth += (lines[i].match(/\{/g) || []).length
      depth -= (lines[i].match(/\}/g) || []).length
      if (depth <= 0) { e = i; break }
    }
    lines.splice(s, e - s + 1)
    fs.writeFileSync(p, lines.join('\n').replace(/\n{3,}/g, '\n\n'), 'utf8')
    console.log('parts5: kaynak-haritasi çıkarıldı')
  }
}

// 2) Metin düzeltmeleri
const fixes = [
  ['her bölüm yalnızca Cem Keçe kütüphanesindeki 28 esere dayanır ve kaynak künyesiyle kapanır.', 'her bölüm kendi içinde bütünlüklü bir rehber olarak kurgulanmıştır.'],
  ['Buradaki her başlık yalnızca kaynak kütüphanesindeki Cem Keçe eserlerine dayanır.', 'Buradaki içerik eğitim amaçlıdır.'],
  ['Kaynaklardaki okuma', 'Doğru okuma'],
  ['Kaynaklardaki yaklaşım', 'Doğru yaklaşım'],
  ['kaynaklardaki düzeltmeleri', 'düzeltmeleri'],
  ['Kaynaklarda yer alan sınıflandırmaların özeti.', 'Sınıflandırmaların özeti.'],
  ['Aşağıdaki sıra, kaynaklardaki uygulama mantığını özetler.', 'Aşağıdaki sıra, uygulama mantığını özetler.'],
  ['Kaynaklarda ileri düzey teknik olarak konumlanır', 'İleri düzey teknik olarak konumlanır'],
  ['kaynaklardaki kademeli tedavi mantığını', 'kademeli tedavi mantığını'],
  ['Bu tablo, kaynaklardaki MetaSeks/Aşkın Seks terapi akışının özetidir', 'Bu tablo, MetaSeks/Aşkın Seks terapi akışının özetidir'],
  ['Terapinin beş esası kaynaklarda ', 'Terapinin beş esası '],
  ['ve kaynaklarda adı geçen diğer yöntemler', 've benzeri diğer yöntemler'],
  ['kaynaklarda da vurgulandığı gibi', 'bilindiği gibi'],
  ['başka kaynaklara yönlendirir', 'başka yerlere yönlendirir'],
  ['Kaynaklarda ayrı ayrı ele alınan başlıca tablolar.', 'Başlıca tablolar.'],
  ['Bu bölüm, kaynaklardaki terapi yapısının özetidir', 'Bu bölüm, terapi yapısının özetidir'],
  ['Bu eşleştirme, modüldeki bölümlerin hangi eserlere dayandığını gösterir; kitapların tamamı Pusula Yayınevi’ne aittir.', ''],
]

for (const f of fs.readdirSync(dir).filter((x) => x.endsWith('.js'))) {
  const p = dir + '/' + f
  let s = fs.readFileSync(p, 'utf8')
  const before = s
  for (const [from, to] of fixes) s = s.split(from).join(to)
  if (s !== before) fs.writeFileSync(p, s, 'utf8')
}
console.log('metin düzeltmeleri uygulandı')
