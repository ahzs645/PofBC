const WHITE = '#f0eef0'
const NAVY = '#1e2038'
const GREY = '#92959b'
const BROWN = '#5e3822'
const GREEN = '#1f6e36'
const ID = 'duncan-diamond-jubilee-1987'

export default {
  id: ID,
  title: 'City of Duncan, 75 years', place: 'Duncan',
  topic: 'towns',
  listings: ['227507435843'],
  kind: 'enamel', enamel: 'hard', metal: 'gold',
  size: [224, 300], mm: 22, sizeFrom: 'usual', ground: WHITE, when: '1987',
  blurb: 'The city’s arms on a white shield, for Duncan’s diamond jubilee in 1987.',
  about: ['Duncan became a city in 1912 and marked seventy-five years with this shield-shaped pin.', 'The city’s full coat of arms sits in the middle, drawn very small: a stag above a crown, a helmet wrapped in leaves of navy and silver, and three green trees on the shield.'],
  details: [
    { part: 'Arms', label: 'The city’s arms', words: 'Three trees stand under two flowers and a small horned head, with a motto ribbon curled beneath.' },
    { part: 'Stag', label: 'The stag', words: 'A gold stag with wide antlers rises out of the crown.' },
    { part: 'City of Duncan', label: 'City of Duncan', words: 'The name and “75 yrs.” are in plain gold capitals.' },
    { part: 'Border', label: 'Diamond jubilee', words: 'The dates run across the top and the occasion runs down both sides.' }
  ],
  links: [{ label: 'Duncan identity', to: { view: 'gallery', logos: 'collected-municipality-duncan' } }, { label: 'Flag of Duncan', to: { view: 'flags', flag: 'commons-duncan-flag-2012' } }],
  backing: { pattern: 'waffle' },
  cut: 'M61 1Q112 16 163 1Q166 0 168 3C180 24 198 35 221 41Q224 42 224 46V178C222 230 180 272 114 299Q112 300 110 299C44 272 2 230 0 178V46Q0 42 3 41C26 35 44 24 56 3Q58 0 61 1Z',
  draw(k) {
    const M = k.metal
    const t = (name) => k.traced(ID, name)
    // Each fleck of enamel has its own gold wall.
    const cell = (d, fill) => k.p(d, M, M, 3.2) + k.p(d, fill)
    const cells = (list) => list.map(([d]) => k.p(d, M, M, 3.2)).join('') + list.map(([d, fill]) => k.p(d, fill)).join('')
    const flip = (d) => k.shift(d, { sx: -1, sy: 1, x: 217 })
    const thin = { font: 'jost-400', fill: M, stroke: M, strokeWidth: 0.9 }
    const flower = (x, y, r) => k.p(k.repeat(5, (i) => { const a = i * 72 * Math.PI / 180; return k.ellipse(x + r * Math.sin(a), y - r * Math.cos(a), r * 0.75, r * 0.75) }), M) + k.c(x, y, r * 0.55, BROWN)
    return [
      k.layer('Ground', k.p(this.cut, WHITE)),
      k.layer('Frame', k.l('M65 33Q110 44 157 33C166 47 178 55 194 60V178C192 218 160 250 112 270C64 250 32 218 30 178V60C46 55 58 47 65 33Z', M, 2.6)),
      k.layer('Stag', k.p('M103 60H118L121 65L114.500 71L116 82H102L104 70Z', M, M, 1), k.l('M103 61Q95 59 92.500 53M97 59L95 52L90 50M95 52L97 47M118 61Q126 59 130 53L129 45M130 53L136 49M126 57L134 57M103 60L101 53M107 59L106 53M113 59L114 53M118 60L120 53', M, 2), k.c(107, 67, 1.1, NAVY), k.c(113, 69, 1.1, NAVY)),
      k.layer('Leaves', cells([[t('leaf-c'), GREY], [t('leaf-a'), GREY], [t('leaf-d'), NAVY], [t('leaf-b'), GREY], [flip(t('leaf-c')), NAVY], [flip(t('leaf-a')), NAVY], [flip(t('leaf-d')), GREY], [flip(t('leaf-b')), NAVY]])),
      k.layer('Arms',
        k.p('M95 82H121V97H95Z', M, M, 1), k.p('M101.500 82.500H106V85.500H111V82.500H116V91H101.500ZM96 84H98.500V90H96ZM118.500 84H121V90H118.500Z', NAVY), k.c(108.700, 87.500, 2, M),
        k.p('M97 93H102V96H97ZM104 93H109V96H104ZM111 93H116V96H111Z', GREY),
        cell('M86 103Q97 98 108 99L109 106L117 111L112 116L101 121L98 114L93 117L87 115Q83 109 86 103Z', GREY), cell('M94 105H102L98 110.500Z', GREEN), k.l('M86 103.500Q98 104 108 100', M, 2),
        cell(t('helm'), NAVY),
        k.p('M84.500 119H132.500V146C132.500 162 124 174 109 181C93 174 84.500 162 84.500 146Z', M, M, 2.6),
        k.p('M99.500 142H102.500V157H99.500ZM115 142H118V157H115ZM88 143V156H87V143Z', GREY),
        k.p(t('brown'), BROWN), flower(92.500, 128, 2.9), flower(124.500, 128, 2.9), k.p('M104 123L101 121.500L105 126L106 131L108.500 134L111 131L112 126L116 121.500L113 123Z', M),
        k.p(t('trees'), GREEN), k.p('M92 160Q108 157 125 160L123 165Q108 162 94 165Z', GREEN),
        k.p('M99 169Q108 165 118 169L115 172Q108 170 102 172ZM104 175.500Q109 173 113 175.500L109 178Z', GREY),
        cells([['M80 158C76 162 75 165 76 169C82 182 95 188 108.500 188C122 188 135 182 141 169C142 165 141 162 137 158L131 167C126 175 118 180.500 108.500 180.500C99 180.500 91 175 86 167Z', GREY], ['M76 171L69 177V182H81L85 180Z', GREY], ['M141 171L148 177V182H136L132 180Z', GREY], ['M69 166H72V175H69ZM145 166H148V175H145Z', GREEN], ['M79 154L82 157L81 161L78 159ZM138 154L135 157L136 161L139 159Z', GREEN]]),
        k.l('M82 168L85 173M88 175L92 179M96 181L100 183M105 184H112M117 183L121 181M125 179L129 175M132 173L135 168', M, 1.6)),
      k.layer('City of Duncan', k.text('CITY OF', { x: 108, y: 200.500, h: 10, w: 70, ...thin }), k.text('DUNCAN', { x: 111, y: 222.500, h: 16, w: 118, font: 'arimo-700', fill: M, stroke: M, strokeWidth: 0.2 }), k.text('75 YRS.', { x: 108, y: 246, h: 11.500, w: 62, ...thin })),
      k.layer('Border', k.pathText('1912-1987', { along: 'M50 23Q109 43 168 23', h: 10.500, w: 102, ...thin }),
        k.pathText('DIAMOND', { along: 'M18.500 203C28 236 54 263 92 281', h: 12, w: 104, ...thin }), k.pathText('JUBILEE', { along: 'M133 281C170 263 196 236 205.500 203', h: 12, w: 92, ...thin })),
      k.layer('Rim', k.p(this.cut, 'none', M, 8))
    ]
  }
}
