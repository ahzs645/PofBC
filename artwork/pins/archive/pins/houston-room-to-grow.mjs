import { salmon } from './houston-50-years-2007.mjs'
const [RED, BLUE, GREEN] = ['#c3232f', '#171d4a', '#1c3b2b']
const LEFT = 'M2 141L7 128L3 122L8 110L5 104L10 95L7 88L13 74L18 67L23 74L31 62L37 72L36 80L42 86L41 92L47 98L45 106L51 112L49 120L55 128L54 137L28 135Z'
const RIGHT = 'M226 128L232 120L228 114L236 106L233 98L240 92L236 84L241 78L238 70L243 62L240 54L245 46L241 38L248 20L256 5L265 20L272 30L275 42L280 44L279 56L285 62L283 74L289 80L288 92L294 100L292 112L299 118L296 130L270 128L258 130L244 125Z'
// The daylight above the fish, and the smaller gap between the left-hand fish and the water.
const SKY = 'M65 68A97 65 0 0 1 233 72L227 76Q214 84 204 86L190 84L184 76Q178 68 171 70L160 66L152 61Q143 59 138 66L137 74L122 73L116 66Q108 60 101 65L98 70L76 70Z'
const GAP = 'M55 91L78 91L84 97L90 92L103 93L99 99L107 106L105 118L82 114L58 117Q54 104 55 91Z'

export default {
  id: 'houston-room-to-grow',
  title: 'District of Houston, Room to Grow',
  place: 'Houston',
  topic: 'north',
  listings: ['296872241040'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [300, 193], mm: 29, sizeFrom: 'ruler', ground: RED,
  blurb: 'A heap of golden fish leaps through an open window between the trees.',
  about: ['Houston’s motto is ROOM TO GROW, and its pin leaves room on purpose. The metal is cut right through, so there is daylight above and below the leaping fish.', 'The fish are left in bare gold and piled three deep over dark blue water, with evergreens standing at both ends of the red oval.'],
  details: [
    { part: 'Fish', label: 'The fish', words: 'Solid gold and deeply cut, with real openings around them.' },
    { part: 'Trees', label: 'The trees', words: 'One tall spruce and two short ones step outside the frame.' },
    { part: 'Lettering', label: 'Room to Grow', words: 'The motto runs over the top and the district’s name underneath.' }
  ],
  links: [{ label: 'Houston identity', to: { view: 'gallery', logos: 'collected-municipality-houston' } }],
  backing: { pattern: 'waffle', fitting: 'bare-post' }, backSeen: true,
  cut: 'M0 141L7 128L3 122L8 110L5 104L10 95L7 88L13 74L18 67L21 61.600A133 96.500 0 0 1 243 31.300L248 20L256 4L265 20L272 30L275 42L280 44L279 56L285 62L283 74L289 80L288 92L294 100L292 112L300 118L296 130L269.700 130A133 96.500 0 0 1 27 141Z',
  openings: [SKY, GAP],
  post: { x: 0, y: 0.05 },
  draw(k) {
    const type = { cx: 145, cy: 98, font: 'arimo-400', fill: k.metal, stroke: k.metal, strokeWidth: 1.400 }
    const tufts = (points) => k.l(points.map(([x, y]) => `M${x - 4} ${y - 2}L${x - 1.500} ${y + 2}L${x} ${y - 1}L${x + 2} ${y + 2}L${x + 4} ${y - 2}`).join(''), k.metal, 1.700)
    return [
      k.layer('Ground', k.p(this.cut, k.metal)),
      k.layer('Ring', k.e(145, 98.500, 130, 92, RED), k.e(145, 98, 98, 66.500, k.metal, k.metal, 4)),
      k.layer('Water', k.p('M52 121Q80 111 108 119L122 122Q128 134 140 133Q164 136 178 128L186 126L192 129Q198 119 204 121Q214 122 230 116L236 122Q205 164 145 164.500Q82 163 52 121Z', BLUE, k.metal, 2.600), k.l('M68 139Q76 133 84 136L108 142M70 135Q82 131 96 136M144 146Q154 141 162 145L178 143M146 142Q156 138 166 142M112 158Q124 154 134 158L146 160M172 152Q184 154 196 148M198 139Q208 134 218 138M178 156Q190 156 200 150', k.metal, 2.400)),
      k.layer('Fish', salmon(k, 116, 77, { scale: 0.86, turn: 5, bare: true }), salmon(k, 52, 83, { scale: 0.68, turn: -1, bare: true }), salmon(k, 107, 113, { scale: 0.66, turn: 3, top: false, bare: true }), salmon(k, 100, 95, { scale: 0.88, turn: 2, bare: true })),
      k.layer('Trees', k.p(LEFT, GREEN, k.metal, 3), k.p(RIGHT, GREEN, k.metal, 3), k.l('M23 74L21 84L26 92L22 100L28 108L24 118L30 126L28 135', k.metal, 2),
        tufts([[33, 78], [36, 92], [14, 90], [40, 108], [14, 106], [38, 122], [14, 128], [45, 131], [256, 26], [262, 40], [252, 48], [268, 58], [254, 66], [272, 78], [256, 86], [276, 94], [250, 106], [266, 108], [284, 112], [248, 120], [272, 122]])),
      k.layer('Lettering', k.arcText('ROOM TO GROW', { ...type, r: 107, ry: 73, h: 16, at: 0, span: 94 }), k.arcText('DISTRICT OF HOUSTON', { ...type, r: 122, ry: 86.500, h: 15.500, at: 180, inside: true, span: 114 })),
      k.layer('Rim', k.p(SKY + GAP, 'none', k.metal, 6), k.p(this.cut, 'none', k.metal, 6))
    ]
  }
}
