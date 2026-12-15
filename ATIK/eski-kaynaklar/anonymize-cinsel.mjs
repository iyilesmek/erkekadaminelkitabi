import fs from 'node:fs'
import path from 'node:path'

const dir = 'src/data/content/deep/cinsel'

// Sentence-start tespiti: string başı, ". ", "! ", "? ", "…", ya da satır başı
function capitalIfStart(text, index) {
  let i = index - 1
  while (i >= 0 && /\s/.test(text[i])) i--
  if (i < 0) return true
  const ch = text[i]
  if ('."”’!?…'.includes(ch)) return true
  return false
}

function replaceName(src, needle, lower, upper) {
  let out = ''
  let i = 0
  while (true) {
    const at = src.indexOf(needle, i)
    if (at < 0) { out += src.slice(i); break }
    out += src.slice(i, at)
    out += capitalIfStart(src, at) ? upper : lower
    i = at + needle.length
  }
  return out
}

const files = fs.readdirSync(dir).filter((f) => f.endsWith('.js'))
let total = 0

for (const f of files) {
  const p = path.join(dir, f)
  let s = fs.readFileSync(p, 'utf8')
  const before = s

  // 1) Kitap / eser adları (en uzundan kısaya)
  const titles = [
    [/\bKadim Aşk Öğretileri['’]nde\b/g, 'Uzun ilişkiler üzerine metinlerde'],
    [/\bKadim Aşk Öğretileri\b/g, 'ilişki üzerine metinler'],
    [/\bErkekçe['’]de\b/g, 'erkek psikolojisi bölümünde'],
    [/\bErkekçe\b/g, 'erkek psikolojisi bölümü'],
    [/\bKadınca['’]da\b/g, 'kadın psikolojisi bölümünde'],
    [/\bKadınca\b/g, 'kadın psikolojisi bölümü'],
    [/\bKadının Cinsel Yaşamı ve Kadınca kitapları\b/g, 'kadın cinselliği bölümleri'],
    [/\bKadının Cinsel Yaşamı\b/g, 'kadın cinselliği bölümü'],
    [/\bTerapide Bir Gün kitabı\b/g, 'duygular bölümü'],
    [/\bAşkın Seks kitabı\b/g, 'cinsel terapi bölümü'],
    [/\bAşkın Seks\b/g, 'bütüncül yaklaşım'],
    [/\bMetaSeks\b/g, 'bütüncül'],
    [/\bMutlu Yaşam Kılavuzu['’]nda\b/g, 'ilişki bölümünde'],
  ]
  for (const [re, to] of titles) s = s.replace(re, to)

  // 2) Yazar adları
  s = s.replace(/Keçe ve Weeks['’]in/g, 'yazarların')
  s = s.replace(/Keçe ve Weeks,/g, 'Yazarlar,')
  s = s.replace(/Keçe ve Güngör['’]ün/g, 'yazarların')
  s = s.replace(/Keçe ve Güngör,/g, 'Yazarlar,')
  s = s.replace(/Keçe['’]nin/g, 'yazarın')
  s = s.replace(/Keçe['’]ye göre/g, 'bu yaklaşıma göre')
  s = s.replace(/Keçe['’]ye/g, 'yazara')
  s = s.replace(/Oysa Keçe,/g, 'Oysa bu yaklaşım,')

  s = replaceName(s, 'Keçe,', 'yazar,', 'Yazar,')
  s = replaceName(s, 'Keçe ', 'yazar ', 'Yazar ')
  s = replaceName(s, 'Keçe.', 'yazar.', 'Yazar.')

  // cümle başı büyük harf düzeltmesi (yazarın -> Yazarın vb.)
  s = s.replace(/(^|[.!?…]\s+|["“]\s*)yazarın/g, '$1Yazarın')
  s = s.replace(/(^|[.!?…]\s+|["“]\s*)yazara/g, '$1Yazara')
  s = s.replace(/(^|[.!?…]\s+|["“]\s*)yazarların/g, '$1Yazarların')

  // 3) "Kitaplarda" gibi genel atıfları yumuşat
  s = s.replace(/\bKitaplarda\b/g, 'Bu bölümde')
  s = s.replace(/\bkitaplarda\b/g, 'bu bölümde')
  s = s.replace(/\bkitaplarında\b/g, 'metinlerinde')
  s = s.replace(/\bkitaplarının\b/g, 'metinlerinin')
  s = s.replace(/\bKitaplarında\b/g, 'Metinlerinde')

  if (s !== before) {
    fs.writeFileSync(p, s, 'utf8')
    total++
  }
}

console.log('değişen dosya:', total)
