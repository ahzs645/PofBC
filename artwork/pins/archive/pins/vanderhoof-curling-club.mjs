const ID = 'vanderhoof-curling-club'
const [BLUE, WHITE, BLACK] = ['#26277f', '#f3f3f5', '#152226']

export default {
  id: ID,
  title: 'Vanderhoof Curling Club', place: 'Vanderhoof', topic: 'north',
  listings: ['296872241059'],
  kind: 'enamel', enamel: 'hard', metal: 'gold',
  size: [248, 294], mm: 24, sizeFrom: 'ruler', ground: BLUE,
  blurb: 'A white bird built from straight cuts soars over a dogwood on a blue shield.',
  about: ['The curlers of Vanderhoof wore a bird in flight, folded together from flat white facets with a long dark neck.', 'The deep blue shield is finished with a dogwood, the flower of British Columbia, left in bare gold.'],
  details: [
    { part: 'Bird', label: 'The bird', words: 'There is not a curve on it. A few short gold strokes mark the feathers.' },
    { part: 'Dogwood', label: 'The dogwood', words: 'A small flower in solid metal, just above the club’s name.' },
    { part: 'Words', label: 'Vanderhoof Curling Club', words: 'Thin gold capitals, straight at the top and bending with the point of the shield below.' }
  ],
  links: [{ label: 'Vanderhoof identity', to: { view: 'gallery', logos: 'collected-municipality-vanderhoof' } }],
  backing: { pattern: 'waffle', fitting: 'bar-pin', boxes: [{ x: 0, y: -0.26, w: 0.44, h: 0.22 }], text: [{ lines: ['TAIWAN'], style: 'raised' }] }, backSeen: true,
  cut: 'M0 0H248V185Q247 231 206 261Q170 284 124 294Q78 284 42 261Q1 231 0 185Z',
  draw(k) {
    const line = (d) => k.l(d, k.metal, 2.600)
    const set = { font: 'jost-400', fill: k.metal, stroke: k.metal, strokeWidth: 1 }
    return [
      k.layer('Ground', k.p(this.cut, BLUE)),
      k.layer('Bird',
        k.p('M199 157L214 150L230 160L234 184L211 192L191 183L208 170Z', BLACK, k.metal, 3), k.p('M108 159L53 187L35 215L66 204L107 174Z', BLACK, k.metal, 3), line('M68 191L64 204'),
        k.p('M40 67L67 63L116 91L136 121L130 138L115 149L100 118Z', WHITE, k.metal, 3), line('M65 71L88 84M65 78L95 103M108 114L122 139'),
        k.p('M194 5L217 23L183 95L178 137L208 170L181 187L145 184L107 174L113 155L130 138L148 80Z', WHITE, k.metal, 3), line('M193 22L188 48M160 89L147 135M154 137H171M150 150L153 164M160 169H184')),
      k.layer('Dogwood', k.p(k.traced(ID, 'flower'), k.metal)),
      k.layer('Words', k.text('VANDERHOOF', { x: 11, y: 31, h: 21, w: 153, align: 'left', ...set }), k.arcText('CURLING CLUB', { cx: 125, cy: 169, r: 109, h: 18, inside: true, span: 116, ...set })),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 8))
    ]
  }
}
