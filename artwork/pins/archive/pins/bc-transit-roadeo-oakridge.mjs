import { TRANSIT } from './bc-transit-stacked.mjs'

const YELLOW = '#e2b81a'
const GREEN = '#1d3b36'
const BLACK = '#17181c'
const RED = '#b5231d'

export default {
  id: 'bc-transit-roadeo-oakridge',
  title: 'BC Transit Roadeo, Oakridge', place: 'Vancouver',
  topic: 'transit',
  listings: ['126867720831'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [300, 300], mm: 25, sizeFrom: 'usual', ground: YELLOW,
  blurb: 'A grinning city bus flexes its mirrors for the bus drivers’ roadeo.',
  about: [
    'A roadeo is a driving contest, where bus drivers thread a full-sized coach through a tight course. The Oakridge depot in Vancouver went with this cheerful fellow.',
    'His windshield is a pair of heavy-lidded eyes, his mirrors are curled up like a strongman’s arms, and there is a wide grin between the headlights.'
  ],
  details: [
    { part: 'Bus', label: 'The bus', words: 'Red cheeks, four round headlights and a smile where the badge should be.' },
    { part: 'Mirrors', label: 'The mirrors', words: 'Two big mirrors on bent arms give the bus a boxer’s pose.' },
    { part: 'Roadeo', label: 'ROADEO', words: 'The contest’s name takes the place of the destination over the windshield.' },
    { part: 'Oakridge', label: 'OAKRIDGE', words: 'The depot’s name curves under the wheels.' }
  ],
  links: [TRANSIT],
  backing: { fitting: 'butterfly-clutch' }, backSeen: true,
  draw(k) {
    const g = k.metal
    const words = { cx: 150, cy: 148, font: 'archivo-black-400', fill: GREEN, stroke: g, strokeWidth: 5 }
    const lamp = (x, y) => k.c(x, y, 7.5, YELLOW, g, 3)
    return [
      k.layer('Ground', k.p(k.rect(300, 300), YELLOW)),
      k.layer('BC Transit', k.arcText('B.C. TRANSIT', { ...words, r: 116, h: 18, at: 1, span: 87 })),
      k.layer('Mirrors', k.p('M29 104Q32 79 58 78L78 79V93Q62 92 52 97Q47 101 52 106Q60 108 80 103V119Q72 123 54 122Q33 121 29 104Z', GREEN, g, 3), k.p('M227 86Q242 82 257 86Q266 92 270 132Q268 141 256 140L236 139V130Q250 128 253 122Q254 112 244 113Q240 119 227 120Z', BLACK, g, 3)),
      k.layer('Bus', k.p('M73 188H104V212Q104 219 97 219H79Q72 219 72 212ZM202 188H232V212Q232 219 225 219H209Q202 219 202 212Z', BLACK, g, 3),
        k.p('M78 84Q78 39 150 38Q226 39 226 84V130L238 138V167Q244 168 243 185Q200 201 150 201Q100 201 61 186Q60 168 68 166V122L78 116Z', GREEN, g, 3),
        k.p('M69 124L78 127Q88 144 150 145Q212 144 224 132L238 141V168Q196 181 150 181Q104 181 69 168Z', RED, g, 3),
        k.p('M88 83Q150 63 214 83Q219 98 217 112Q212 129 196 131Q174 131 150 124Q126 130 112 131Q90 129 86 108Q85 95 88 83Z', YELLOW, g, 3),
        k.p('M76 147Q98 146 119 150V168Q96 166 76 162ZM182 150Q204 148 226 144V162Q204 167 182 168Z', GREEN, g, 2.5), lamp(87, 155), lamp(108, 158), lamp(194, 158), lamp(214, 154),
        k.p('M126 148Q152 164 178 148Q176 171 153 173Q131 171 126 148Z', GREEN, g, 3), k.l('M88 106Q150 121 216 106M148 73Q160 92 155 124M116 128L127 100M110 109L139 90M182 128L178 100M164 88L196 114', g, 2.6)),
      k.layer('Roadeo', k.p('M79 80Q82 40 150 39Q220 40 225 81Q150 56 79 80Z', BLACK, g, 3), k.pathText('ROADEO', { along: 'M92 69Q150 50 212 70', h: 13.500, w: 108, font: 'archivo-black-400', fill: g })),
      k.layer('Oakridge', k.arcText('OAKRIDGE', { ...words, r: 127, h: 25, inside: true, span: 78 })),
      k.layer('Rim', k.c(150, 150, 147.500, 'none', g, 6))
    ]
  }
}
