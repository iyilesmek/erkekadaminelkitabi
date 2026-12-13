import base, { erilSections } from '../../eril.js'
import { erilParts2 } from './parts2.js'
import { erilParts3 } from './parts3.js'
import { erilParts4 } from './parts4.js'
import { erilParts5 } from './parts5.js'
import { erilParts6 } from './parts6.js'
import { erilParts7 } from './parts7.js'
import { erilParts8 } from './parts8.js'
import { erilParts9 } from './parts9.js'
import { erilParts10 } from './parts10.js'
import { erilParts11 } from './parts11.js'
import { erilParts12 } from './parts12.js'
import { erilParts13 } from './parts13.js'
import { erilParts14 } from './parts14.js'
import { erilParts15 } from './parts15.js'
import { erilParts16 } from './parts16.js'
import { erilParts17 } from './parts17.js'
import { erilParts18 } from './parts18.js'
import { erilParts19 } from './parts19.js'
import { erilParts20 } from './parts20.js'
import { erilParts21 } from './parts21.js'
import { erilParts22 } from './parts22.js'
import { erilParts23 } from './parts23.js'
import { erilParts24 } from './parts24.js'
import { erilParts25 } from './parts25.js'
import { erilParts26 } from './parts26.js'
import { erilParts27 } from './parts27.js'
import { erilParts28 } from './parts28.js'
import { erilParts29 } from './parts29.js'
import { erilParts30 } from './parts30.js'
import { erilParts31 } from './parts31.js'
import { erilParts32 } from './parts32.js'
import { erilParts33 } from './parts33.js'
import { erilParts34 } from './parts34.js'
import { erilParts36 } from './parts36.js'

const intro = {
  id: 'eril-enerji-ve-maskulanite',
  title: 'Eril Enerji ve Maskülanite: Sağlıklı ve Toksik Ayrımı',
  kicker: 'Tanım · Ayrım · Dönüşüm',
  intro:
    'Eril enerji, maskülanite ve toksik erkeklik arasındaki fark; tarih, psikoloji, beden, ilişki, babalık ve Türkiye gerçeği üzerinden. Klişe değil, ayrım.',
  blocks: base.blocks,
}

const sections = {
  id: 'temel-ayrim',
  title: 'Temel Ayrım: Aynı Kelime, İki Farklı Şey',
  kicker: 'Eril Enerji · Toksik Maskülanite',
  intro:
    'Eril enerji ile toksik maskülanite çoğu zaman aynı çuvala konur. Oysa ikisi birbirinin zıddıdır.',
  blocks: erilSections[0].blocks,
}

export default {
  lead: base.lead,
  parts: [
    intro,
    sections,
    ...erilParts2,
    ...erilParts3,
    ...erilParts4,
    ...erilParts5,
    ...erilParts6,
    ...erilParts7,
    ...erilParts8,
    ...erilParts9,
    ...erilParts10,
    ...erilParts11,
    ...erilParts12,
    ...erilParts13,
    ...erilParts14,
    ...erilParts15,
    ...erilParts16,
    ...erilParts17,
    ...erilParts18,
    ...erilParts19,
    ...erilParts20,
    ...erilParts21,
    ...erilParts22,
    ...erilParts23,
    ...erilParts24,
    ...erilParts25,
    ...erilParts26,
    ...erilParts27,
    ...erilParts28,
    ...erilParts29,
    ...erilParts30,
    ...erilParts31,
    ...erilParts32,
    ...erilParts33,
    ...erilParts34,
    ...erilParts36],
}
