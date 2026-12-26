const PAPER = '#d9e2dc'
const BLACK = '#1d1e22'

export default {
  id: 'prince-george-hugs-not-drugs',
  title: 'Hugs Not Drugs',
  place: 'Prince George',
  topic: 'prince-george',
  listings: ['113959210914'],
  kind: 'round',
  size: [300, 300], mm: 57, sizeFrom: 'usual', ground: PAPER,
  blurb: 'A three-word message from the Prince George Addiction Foundation.',
  about: ['The Prince George Addiction Foundation put its advice in the biggest type that would fit: Hugs Not Drugs.', 'The foundation’s name circles the edge in typewriter-style letters, and a little hand-drawn arrow points both ways underneath.'],
  details: [
    { part: 'Message', label: 'Hugs not drugs', words: 'Wide square capitals make the point from across a room.' },
    { part: 'Foundation', label: 'The foundation', words: 'PRINCE GEORGE arches over the top and ADDICTION FOUNDATION runs round the bottom.' },
    { part: 'Arrow', label: 'The arrow', words: 'A small pencil-like arrow with tiny handwriting points left and right at once.' }
  ],
  links: [{ label: 'Prince George identity', to: { view: 'gallery', logos: 'collected-municipality-prince-george' } }],
  backSeen: true,
  draw(k) {
    const big = (words, y, w) => k.text(words, { x: 149, y, h: 30, w, font: 'michroma-400', fill: BLACK, stroke: BLACK, strokeWidth: 4 })
    const ring = { cx: 150, cy: 150, font: 'besley-700', fill: BLACK }
    return [
      k.layer('Ground', k.p(k.rect(300, 300), PAPER)),
      k.layer('Foundation', k.arcText('PRINCE GEORGE', { ...ring, r: 111, h: 21, at: 0, span: 144 }), k.arcText('ADDICTION FOUNDATION', { ...ring, r: 145, h: 21, inside: true, span: 200 })),
      k.layer('Message', big('HUGS', 137, 161), big('NOT', 178.500, 121), big('DRUGS', 220, 188)),
      k.layer('Arrow', k.move(0, -5, k.rot(-9, 151, 257, [
        k.p('M116 260L124 243L127 252L174 250L170.500 242L187 251L174 266L172 258.500L131 262L130 270Z', 'none', BLACK, 1.500), k.l('M131 257.500L170 254', BLACK, 1.100),
        k.l('M134 255L138 246M140 253Q141 249 143 250Q143 253 140 253M144 253L147 250M150 253L154 246L155 252M151 250H155M157 252L159 247M161 252Q162 249 164 250', BLACK, 1.100),
        k.l('M136 266L140 260L141 264L145 259L144 265M147 264Q148 261 150 262Q149 265 147 264M153 264L156 258M159 263Q160 260 162 261M164 262L167 259', BLACK, 1.100)].join(''))))
    ]
  }
}
