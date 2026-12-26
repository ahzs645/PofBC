import { WORDMARK, wordmark } from './expo-86-tall-ship.mjs'

const YELLOW = '#f6cd45'
const GREEN = '#13a56b'
const BLUE = '#0f7fe0'
const BLACK = '#101318'
const WHITE = '#f6f7f7'
const PALE = '#cfe2ea'
const ID = 'expo-86-monorail'

export default {
  id: ID,
  title: 'Expo 86 monorail', place: 'Vancouver', topic: 'expo-pne',
  listings: ['158100571089'],
  kind: 'enamel', enamel: 'hard', metal: 'silver', size: [300, 284], mm: 25, sizeFrom: 'usual', ground: GREEN, when: '1986',
  cut: 'M18 0H282Q300 0 300 18V266Q300 284 282 284H18Q0 284 0 266V18Q0 0 18 0Z',
  blurb: 'A blue and white train swoops round a bend on the fair’s own monorail.',
  about: [
    'The monorail carried visitors above the crowds at Expo 86. This square pin catches two trains at once: one sweeps round a tight curve at the front, and another glides past behind the pillars.',
    'The front train gets bigger as it nears the corner, and its nose covers part of the word Expo.'
  ],
  details: [
    { part: 'Front train', label: 'The near train', words: 'Black windows, a blue stripe and a white skirt all follow the same long curve.' },
    { part: 'Far train', label: 'The far train', words: 'The same three colours repeat in thin bands behind the big pillar.' },
    { part: 'Track', label: 'The guideway', words: 'Pale concrete beams and columns hold up the line, with bare metal for the shadows under them.' },
    { part: 'Expo 86', label: 'Expo 86', words: 'The blue wordmark stands in a yellow sky above green hills.' }
  ],
  uses: [WORDMARK],
  links: [{ label: 'Expo 86', to: { view: 'events', event: 'expo-86' } }],
  backing: { pattern: 'waffle', fitting: 'butterfly-clutch', boxes: [{ x: 0, y: -0.26, w: 0.2, h: 0.13 }], text: [{ lines: ['TM'], style: 'raised' }] }, backSeen: true,
  draw(k) {
    const m = (d, fill) => [k.p(d, fill, k.metal, 3), k.l(d, k.struck, 0.7)]
    return [
      k.layer('Ground', k.p(this.cut, YELLOW)),
      k.layer('Expo 86', wordmark(k, { x: 22.500, y: 15, w: 261, h: 52.500, fill: BLUE, line: 3.4 })),
      k.layer('Hills', m('M-3 92L10 87L27 80L45 91L70 80L80 83L106 74H236L258 73L273 78L303 71V287H-3Z', GREEN)),
      k.layer('Far train',
        m('M59 206C66 219 85 222.500 110 222.500H249L254 233H110C85 233 65 226 59 206Z', BLACK),
        m('M57.500 214C62 230 85 234.500 110 234.500H255L261 244.500H110C85 244.500 60 237 57.500 214Z', BLUE),
        m('M57 230C70 243 90 246.500 110 246.500H263Q263 256.500 253 256.500H110C85 255 65 250 57 241Z', WHITE)),
      k.layer('Track',
        // The metal shadow under the beam first, then the concrete.
        k.p('M303 108L212 128L150 142C100 156 72 176 60 192L68 201C90 184 130 166 198 151V136H232V143L303 130Z', k.metal),
        m('M57 247C75 256 95 259 110 259H303V268.500H263V287H252V268.500H131V287H121V268.500H110C90 267 70 264 57 260Z', PALE),
        m('M303 82L226 99L197 104C185 108 178 115 170 122C160 134 148 139 125 145C85 157 50 181 36 206L34 287H55.500V215C55 205 62 195 75 183C100 165 140 150 198 134.500V287H210V131L303 110.500Z', PALE),
        k.l('M46 204V284M37 214Q33 222 34 230', k.metal, 2.6),
        m('M213 137L230 152V287H213Z', PALE)),
      k.layer('Front train',
        m('M12 201C16 188 25 180 37 172C75 135 130 106 185 92C200 90 214 92 228 96L197 103C185 106 180 110 170 120C160 133 148 138 125 144C85 156 50 180 36 205C30 220 31 236 35 249C23 244 12 232 12 215Z', WHITE),
        k.p('M198 100.500Q180 101 172 114Q186 108 198 104.500Z', k.struck),
        m('M12 201C16 188 25 175 35 162C75 118 130 88 175 77C200 73 225 77 244 84Q249 92 243 94C220 93 200 91 185 93C130 107 75 135 37 172C28 182 20 192 12 201Z', BLUE),
        m('M7 205C10 180 22 155 50 115C78 85 110 70 150 54C165 48 185 47 200 51C215 57 228 67 238 78C215 71 195 72 175 76C130 86 75 120 25 171C17 181 11 194 7 205Z', BLACK),
        k.l('M15 169L21 178M27 148L32 164M39 131L45 151M53 112L58 138M70 97V126M90 82V112M112 71V101M134 61V91M153 53V83M189 49L207 74M201 52L222 74', k.metal, 3)),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 8))
    ]
  }
}
