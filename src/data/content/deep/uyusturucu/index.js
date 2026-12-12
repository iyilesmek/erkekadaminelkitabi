import base, { uyusturucuSections } from '../../uyusturucu.js'
import { uyusturucuParts2 } from './parts2.js'
import { uyusturucuParts3 } from './parts3.js'
import { uyusturucuParts4 } from './parts4.js'
import { uyusturucuParts5 } from './parts5.js'
import { uyusturucuParts6 } from './parts6.js'
import { uyusturucuParts7 } from './parts7.js'
import { uyusturucuParts8 } from './parts8.js'
import { uyusturucuParts9 } from './parts9.js'
import { uyusturucuParts10 } from './parts10.js'
import { uyusturucuParts11 } from './parts11.js'
import { uyusturucuParts12 } from './parts12.js'
import { uyusturucuParts13 } from './parts13.js'
import { uyusturucuParts14 } from './parts14.js'
import { uyusturucuParts15 } from './parts15.js'
import { uyusturucuParts16 } from './parts16.js'
import { uyusturucuParts17 } from './parts17.js'
import { uyusturucuParts18 } from './parts18.js'
import { uyusturucuParts19 } from './parts19.js'
import { uyusturucuParts20 } from './parts20.js'
import { uyusturucuParts21 } from './parts21.js'
import { uyusturucuParts22 } from './parts22.js'
import { uyusturucuParts23 } from './parts23.js'
import { uyusturucuParts24 } from './parts24.js'
import { uyusturucuParts25 } from './parts25.js'
import { uyusturucuParts26 } from './parts26.js'
import { uyusturucuParts27 } from './parts27.js'
import { uyusturucuParts28 } from './parts28.js'
import { uyusturucuParts29 } from './parts29.js'

const intro = {
  id: 'uyusturucu-ve-bagimlilik',
  title: 'Uyuşturucu ve Bağımlılık: Doğru Bilgi',
  kicker: 'Tanı · Risk · Yol Haritası',
  intro:
    'Türkiye’de kullanılan maddeler, nasıl anlaşıldığı, nasıl bağımlılık yaptığı ve nasıl tedavi edildiği. Korkutmadan, suçlamadan, kanıta dayalı.',
  blocks: base.blocks,
}

const sections = {
  id: 'madde-gruplari',
  title: 'Madde Grupları: Tek Bir “Uyuşturucu” Yok',
  kicker: 'Uyarıcı · Depresan · Halüsinojen',
  intro:
    'Her madde farklı etki, risk ve tedavi gerektirir. Bu yüzden önce maddeyi tanımak gerekir.',
  blocks: uyusturucuSections[0].blocks,
}

export default {
  lead: base.lead,
  parts: [
    intro,
    sections,
    ...uyusturucuParts2,
    ...uyusturucuParts3,
    ...uyusturucuParts4,
    ...uyusturucuParts5,
    ...uyusturucuParts6,
    ...uyusturucuParts7,
    ...uyusturucuParts8,
    ...uyusturucuParts9,
    ...uyusturucuParts10,
    ...uyusturucuParts11,
    ...uyusturucuParts12,
    ...uyusturucuParts13,
    ...uyusturucuParts14,
    ...uyusturucuParts15,
    ...uyusturucuParts16,
    ...uyusturucuParts17,
    ...uyusturucuParts18,
    ...uyusturucuParts19,
    ...uyusturucuParts20,
    ...uyusturucuParts21,
    ...uyusturucuParts22,
    ...uyusturucuParts23,
    ...uyusturucuParts24,
    ...uyusturucuParts25,
    ...uyusturucuParts26,
    ...uyusturucuParts27,
    ...uyusturucuParts28,
    ...uyusturucuParts29]
}
