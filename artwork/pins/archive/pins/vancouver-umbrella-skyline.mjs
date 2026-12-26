const NAVY = '#161c5c'
const CREAM = '#e2dfbd'

export default {
  id: 'vancouver-umbrella-skyline',
  title: 'Vancouver under an umbrella', place: 'Vancouver',
  topic: 'towns',
  listings: ['137903603431'],
  kind: 'enamel', enamel: 'hard', metal: 'gold',
  size: [298, 276], mm: 25, sizeFrom: 'usual', ground: NAVY,
  blurb: 'All of downtown stays dry under one enormous umbrella.',
  about: ['It rains in Vancouver, and this pin has the answer: put the whole skyline under an umbrella.', 'The handle grows straight out of the tallest tower. Every floor of the city is ruled in fine gold lines, over navy and cream.'],
  details: [
    { part: 'Umbrella', label: 'The umbrella', words: 'Gold ribs fan out from the tip to a scalloped edge, wide enough to cover every block.' },
    { part: 'Handle', label: 'The handle', words: 'One slim gold post joins the umbrella to the city.' },
    { part: 'City', label: 'The skyline', words: 'Lit windows, towers and rooftops crowd down to the harbour.' },
    { part: 'Vancouver', label: 'Vancouver', words: 'The name is drawn in thin, wide capitals along the foot.' }
  ],
  links: [{ label: 'Vancouver identity', to: { view: 'gallery', logos: 'collected-municipality-vancouver' } }],
  backing: {}, backSeen: false, post: { x: 0, y: -0.2 },
  cut: 'M20 66Q19 58 32 46C68 18 112 8 148 5Q157 -5 166 5C212 10 260 38 297 73Q300 79 292 78C275 73 260 73 243 78C228 73 213 73 198 77C185 70 178 68.500 166 68V92Q166 102 174 104H184V127Q186 132 196 132H203Q209 138 216 139H298V276H0V198H12Q17 190 17 180V172Q26 168 27 157H56Q60 170 69 173H78Q80 172 80 165V140H116Q124 138 124 128V104H136Q148 102 149 92V68C138 69 130 71 120 77C105 70 92 69 70 71C55 68 40 69 23 68Z',
  draw(k) {
    const M = k.metal
    const lines = (d, w = 1.7) => k.l(d, M, w)
    // Floors: level lines from x to x + w, n of them.
    const floors = (x, w, y, n, step) => lines(k.repeat(n, (i) => `M${x} ${y + i * step}h${w}`), 2.2)
    const lit = (xs, y, n, step, r = 1.5) => xs.map((x) => k.repeat(n, (i) => k.c(x, y + i * step, r, M)))
    const block = (w, h, x, y) => k.p(k.rect(w, h, 0, x, y), CREAM)
    return [
      k.layer('Ground', k.p(this.cut, NAVY)),
      k.layer('Umbrella',
        lines('M157 5C118 17 90 40 70 69M157 5C140 24 126 48 120 75M157 5C174 26 188 50 197 75M157 5C192 20 220 44 242 76', 2.4),
        lines('M20 66C40 66 55 66 70 69C92 67 105 68 120 75C132 67 145 65 157 65C172 65 185 68 197 75C213 71 228 71 242 76C260 71 275 71 296 76', 3.4)),
      k.layer('Handle', k.p('M151.500 65H164V92Q165 104 176 107H138Q150 104 151.500 92Z', M)),
      k.layer('City',
        block(11, 11, 27, 161), block(20, 25, 18, 173), block(12, 26, 16, 198), block(20, 7, 16, 198), block(29, 18, 12, 224),
        block(34, 26, 82, 143), block(20, 28, 82, 169), block(27, 60, 126, 109), k.p('M127 148h8v8h-4v8h-4Z', NAVY),
        k.p('M183 134H194V167H170Z', CREAM), block(21, 52, 171, 167), k.p('M166 167H172V182H161Z', CREAM), block(24, 43, 219, 143), block(20, 9, 274, 141),
        k.p('M195 221H211V217H221V212.500H296V243H195Z', CREAM),
        floors(18, 45, 172, 5, 5.4), floors(28, 26, 161, 1, 1), floors(82, 33, 148, 4, 6.4), floors(82, 20, 173.600, 4, 6.4), floors(126, 27, 116, 5, 6.4), floors(134, 16, 151, 3, 6), floors(155, 27, 113, 6, 6.4), floors(159, 14, 151, 3, 6), floors(207, 10, 149, 7, 6), floors(228, 13, 150, 6, 6), floors(245, 27, 152, 2, 5.6), floors(274, 22, 148, 8, 6),
        lines('M38 161V224M88 143V197M95.500 143V197M102 143V197M109.500 143V169M115.500 143V169M126 106V169M154.500 108V169M182 108V133M194 134V178L201 186H241M201 186V221M217 143V186M242.500 143V181M273 141V190M279 141V190M285 141V190M291 141V190M126 168H194M103 171H157V220M103 171V216M116 171V218M125 171V221M132 172V218H147V172M171 168V243M171 178H190V221M190 221H211V217H221V212.500H297M240 212V181H256Q260 190 264 190H297M264 190V212M276 190V212M212 202H228V212', 2),
        lit([255, 263, 269], 163, 4, 5.6, 1.2), lit([248], 163, 4, 5.6, 1.2), lit([110], 180, 6, 7.4), lit([136.5, 142.5], 181, 5, 7.6), lit([176, 184], 185, 4, 8, 1.3), lit([247, 254, 260], 196, 2, 9, 1.4), lit([211, 219, 227, 235], 198, 1, 1, 1.4), lit([164], 185, 2, 11, 1.6), lit([61], 206, 2, 9, 1.4),
        k.p(k.rect(15, 19, 0, 64, 178), M), k.p(k.rect(9, 9, 0, 67, 182), '#8a6a2a'),
        lines('M41 200V224M53 200V224M69 220H92V214H98V229H110V222M92 229V243M101 229V243M163 206V220M41 224H76V243M48 224V243M55 224V243M62 224V243M69 224V243M41 230H76M41 236H76M146 225H154V234H146ZM146 229.500H154M146 234L144 243M158 220L166 229H160V235H176V230M166 235L172 243M213 229H234M215 229V237H232V229M252 230H266V225H278V221M256 230V243M264 230V243M272 225V243M279 221V238M252 236H279', 2),
        lit([125, 133], 228, 2, 7, 1.4)),
      k.layer('Vancouver', lines('M1 243H297', 3), k.text('VANCOUVER', { x: 148.5, y: 268, h: 18, w: 216, font: 'jost-400', track: 0.28, fill: M, stroke: M, strokeWidth: 0.5 })),
      k.layer('Rim', k.p(this.cut, 'none', M, 6))
    ]
  }
}
