const ID = 'fort-nelson-mile-300-snowflake'
const [BLUE, WHITE] = ['#8db8e6', '#f1eff0']
const at = (deg, r) => [134 + r * Math.sin(deg * Math.PI / 180), 150 - r * Math.cos(deg * Math.PI / 180)].map((v) => +v.toFixed(2)).join(' ')
// A round pin with the snowflake's six tips breaking out of the edge.
const CUT = [0, 1, 2, 3, 4, 5].map((i) => `${i ? 'L' : 'M'}${at(60 * i - 8, 134)}L${at(60 * i, 150)}L${at(60 * i + 8, 134)}A134 134 0 0 1 ${at(60 * i + 52, 134)}`).join('') + 'Z'
const ARM = 'M134 5L118.500 16V38L127.500 50V58L112 47.500Q104 48 106 56L122 67H99Q92 72 99 79L125 82V88H143V82L169 79Q176 72 169 67H146L162 56Q164 48 156 47.500L140.500 58V50L149.500 38V16Z'

export default {
  id: ID,
  title: 'Fort Nelson, Mile 300',
  place: 'Fort Nelson',
  topic: 'north',
  listings: ['406752996533'],
  kind: 'enamel', enamel: 'hard', metal: 'gold',
  size: [268, 300], mm: 17, sizeFrom: 'ruler', ground: BLUE,
  blurb: 'One white snowflake spells out exactly where you are on the Alaska Highway.',
  about: ['Fort Nelson is Mile 300 on the Alaska Highway, and this pin says so between the arms of a snowflake.', 'The six tips push right out past the edge of the disc. The words fit into the blue gaps between them, and a cluster of little gold figures fills the white middle.'],
  details: [
    { part: 'Snowflake', label: 'The snowflake', words: 'Six matching arms, each with a gold diamond at its tip.' },
    { part: 'Middle', label: 'The centre', words: 'A handful of tiny gold figures share the middle, with a tall tower at the top.' },
    { part: 'Words', label: 'Mile 300', words: 'Town, mile, highway and province each get their own patch of blue.' }
  ],
  links: [
    { label: 'Alaska Highway tourism identity', to: { view: 'gallery', logos: 'collected-alaska-highway' } },
    { label: 'Fort Nelson Heritage Museum identity', to: { view: 'gallery', logos: 'collected-fort-nelson-heritage-museum' } }
  ],
  backing: { pattern: 'waffle', fitting: 'bar-pin' }, backSeen: true,
  cut: CUT,
  draw(k) {
    const type = { cx: 134, cy: 150, h: 14, font: 'arimo-700', fill: k.metal }
    const top = (words, deg, span) => k.arcText(words, { ...type, r: 112, at: deg, span })
    const low = (words, deg, span) => k.arcText(words, { ...type, r: 126, at: deg, inside: true, span })
    return [
      k.layer('Ground', k.p(CUT, BLUE)),
      k.layer('Snowflake', k.repeat(6, (i) => k.rot(i * 60, 134, 150, k.p(ARM, WHITE, k.metal, 4) + k.p('M134 16L141 27L134 38L127 27Z', WHITE, k.metal, 3.400)))),
      k.layer('Middle', k.c(134, 150, 66, WHITE, k.metal, 5), k.p(k.traced(ID, 'figures'), k.metal)),
      k.layer('Words', top('FORT', -31, 27), top('NELSON', 30, 36), top('ALASKA HWY', 90, 43), top('MILE 300', -90, 40), low('B.C.', 210, 21), low('CANADA', 150, 36)),
      k.layer('Rim', k.p(CUT, 'none', k.metal, 6))
    ]
  }
}
