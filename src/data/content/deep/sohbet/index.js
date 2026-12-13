import base, { sohbetSections } from '../../sohbet.js'
import { sohbetParts2 } from './parts2.js'
import { sohbetParts3 } from './parts3.js'
import { sohbetParts4 } from './parts4.js'
import { sohbetParts5 } from './parts5.js'
import { sohbetParts6 } from './parts6.js'
import { sohbetParts7 } from './parts7.js'
import { sohbetParts8 } from './parts8.js'
import { sohbetParts9 } from './parts9.js'
import { sohbetParts10 } from './parts10.js'
import { sohbetParts11 } from './parts11.js'
import { sohbetParts12 } from './parts12.js'
import { sohbetParts13 } from './parts13.js'
import { sohbetParts14 } from './parts14.js'
import { sohbetParts15 } from './parts15.js'

const intro = {
  id: 'sohbet-ve-iletisim',
  title: 'Sohbet Sanatı: Akıcı, Hazır Cevap, Eğlenceli',
  kicker: 'Aç · İlerlet · Bitir',
  intro:
    'Sohbet açmak, sürdürmek ve bitirmek; erkek arkadaşlarla, kadınlarla, büyüklerle ve küçüklerle konuşmak. Akıcılık, hazır cevaplılık ve eğlenceli olmak üzerine pratik bir rehber.',
  blocks: base.blocks,
}

const sections = {
  id: 'temel-cerceve',
  title: 'Temel Çerçeve: Sohbet Bir Zeka Testi Değil',
  kicker: 'Bağ · Doğallık · Pratik',
  intro:
    'Sohbeti performans değil bağ olarak görmek, gerginliği azaltır ve doğallığı artırır.',
  blocks: sohbetSections[0].blocks,
}

export default {
  lead: base.lead,
  parts: [
    intro,
    sections,
    ...sohbetParts2,
    ...sohbetParts3,
    ...sohbetParts4,
    ...sohbetParts5,
    ...sohbetParts6,
    ...sohbetParts7,
    ...sohbetParts8,
    ...sohbetParts9,
    ...sohbetParts10,
    ...sohbetParts11,
    ...sohbetParts12,
    ...sohbetParts13,
    ...sohbetParts14,
    ...sohbetParts15],
}
