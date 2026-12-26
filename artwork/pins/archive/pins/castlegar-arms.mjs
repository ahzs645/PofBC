const NAVY = '#17305c'
const TRACE = 'castlegar-arms'

export default {
  id: 'castlegar-arms',
  title: 'City of Castlegar coat of arms',
  place: 'Castlegar',
  topic: 'towns',
  listings: ['384952311135'],
  kind: 'enamel', enamel: 'soft', metal: 'brass',
  size: [227, 300], mm: 18, sizeFrom: 'ruler', ground: NAVY,
  blurb: 'The city’s whole coat of arms in fine gold line on navy.',
  about: ['Castlegar’s full coat of arms fits on a pin the size of a thumbnail: a cougar on the crest, two hawks holding the shield, and rivers below.', 'The shield plays on the city’s name, with a castle at the crossing of a broad cross and four wavy rivers. The city’s flag carries the same design.'],
  details: [
    { part: 'Crest', label: 'The cougar', words: 'A cougar walks along the top, above a wreath and an open helmet.' },
    { part: 'Hawks', label: 'Two hawks', words: 'A hawk with raised wings stands on either side, each wearing a round badge on a collar.' },
    { part: 'Shield', label: 'The shield', words: 'A small castle sits at the centre, with waves running out to the corners.' },
    { part: 'Motto', label: 'The motto', words: 'The Latin motto runs along a ribbon over the waves: Haec lumina numquam errantiae.' }
  ],
  links: [
    { label: 'Flag of the City of Castlegar', to: { view: 'flags', flag: 'cha-612-flag-2' } },
    { label: 'Castlegar identity', to: { view: 'gallery', logos: 'collected-municipality-castlegar' } }
  ],
  backing: { pattern: 'smooth' }, backSeen: true,
  cut: 'M12 0H215Q227 0 227 12V288Q227 300 215 300H12Q0 300 0 288V12Q0 0 12 0Z',
  draw(k) {
    const M = k.metal
    const side = k.traced(TRACE, 'side')
    const both = (s) => s + `<g transform="matrix(-1 0 0 1 231 0)">${s}</g>`
    const shield = 'M85 140H146V186C146 204 134 216 115.500 226C97 216 85 204 85 186Z'
    // Three wavy lines running from the shield's corner towards its centre.
    const wave = (x, y) => k.l(`M${x} ${y}q5 -1.500 6.500 3.200t6.500 3.200t6.500 3.200`, M, 1.7)
    const rays = wave(87, 152) + wave(87, 146) + wave(90, 142)
    const low = `<g transform="matrix(1 0 0 -1 0 354)">${k.l('M89 144q5 -1.500 6.500 3.200t6.500 3.200', M, 1.7) + k.l('M93 139q5 -1.500 6.500 3.200t6.500 3.200', M, 1.7) + k.l('M98 134.500q4 -1 5 3t4 3', M, 1.7)}</g>`
    const flower = (x, y, r) => k.c(x, y, r * 0.42, 'none', M, 1.4) + k.repeat(9, (i) => k.l(`M${(x + r * 0.62 * Math.cos(i * 0.698)).toFixed(1)} ${(y + r * 0.62 * Math.sin(i * 0.698)).toFixed(1)}L${(x + r * Math.cos(i * 0.698)).toFixed(1)} ${(y + r * Math.sin(i * 0.698)).toFixed(1)}`, M, 1.9))
    const sea = (y, x, n) => k.l(`M${x} ${y}q7 -5 ${(231 - 2 * x) / n / 2} 0t${Array.from({ length: n * 2 - 1 }, () => `${((231 - 2 * x) / n / 2).toFixed(1)} 0`).join(' ')}`, M, 1.9)
    return [
      k.layer('Ground', k.p(this.cut, NAVY)),
      k.layer('Name', k.text('CITY OF CASTLEGAR', { x: 115, y: 34, h: 16.5, w: 192, track: 0.12, font: 'tinos-700', fill: M })),
      k.layer('Hawks', both(k.p(side, M))),
      k.layer('Shield', k.p(shield, NAVY, M, 2.2), k.l('M109.500 140V166M121.500 140V166M109.500 184V222M121.500 184V222M85 169H104M127 169H146M85 182H104M127 182H146', M, 1.8), both(rays), both(low),
        k.p('M104.500 185V169H108.500V171.500H111V165.500H114V163H117V165.500H120V171.500H122.500V169H126.500V185Z', NAVY, M, 2), k.p('M113.300 185V179A2.200 2.200 0 0 1 117.700 179V185Z', M), k.p('M107 178.500h2.600v-3h-2.600zM121.400 178.500h2.600v-3h-2.600z', M)),
      k.layer('Crest', k.p(k.traced(TRACE, 'crest'), M)),
      k.layer('Sunflowers', both(flower(73, 219, 7.6) + flower(89, 225, 8) + flower(79, 232, 6) + k.l('M100 226Q106 222 108 232M104 236Q110 229 113 236', M, 1.6))),
      k.layer('Waves', k.p('M60 261C75 278 94 287 115.500 287C137 287 156 278 171 261Q144 251 115.500 251Q87 251 60 261Z', NAVY, M, 2.4), sea(263, 66, 6), sea(270, 72, 5), sea(277, 82, 4), sea(283, 97, 2)),
      k.layer('Motto', both(k.p('M27.500 224C28 238 40 249 54 250.500L74 237C58 238 40 236 27.500 224Z', NAVY, M, 2.2)), k.p('M53.500 250.500Q84 238.500 115.500 238.500Q147 238.500 177.500 250.500L171 262Q144 252 115.500 252Q87 252 60 262Z', NAVY, M, 2.2),
        k.pathText('HAEC·LUMINA·NUMQUAM·ERRANTIAE', { along: 'M60 256.500Q86 247.800 115.500 247.800Q145 247.800 171 256.500', h: 5.6, w: 104, font: 'arimo-700', fill: M })),
      k.layer('Rim', k.p(this.cut, 'none', M, 13))
    ]
  }
}
