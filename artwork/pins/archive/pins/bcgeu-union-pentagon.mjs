import { people } from './bcgeu-health-and-safety.mjs'

const BLUE = '#1f4aa3'
const GOLD = '#b9a233'
const WHITE = '#f4f3ee'

/** A pentagon standing on its flat side, `reach` from the middle to each side, with round corners. */
const pentagon = (cx, cy, reach, round) => {
  const far = (reach - round) / Math.cos(Math.PI / 5)
  const at = (a, r, x = cx, y = cy) => [x + r * Math.sin(a * Math.PI / 180), y - r * Math.cos(a * Math.PI / 180)]
  return [0, 72, 144, 216, 288].map((a, i) => {
    const [x, y] = at(a, far)
    const [from, to] = [at(a - 36, round, x, y), at(a + 36, round, x, y)].map((p) => p.map((v) => v.toFixed(1)).join(' '))
    return `${i ? 'L' : 'M'}${from}A${round} ${round} 0 0 1 ${to}`
  }).join('') + 'Z'
}

export default {
  id: 'bcgeu-union-pentagon',
  title: 'British Columbia Government Employees’ Union',
  place: 'British Columbia',
  topic: 'public',
  listings: ['296872249449'],
  kind: 'round',
  size: [300, 300], mm: 22, sizeFrom: 'ruler', ground: WHITE,
  blurb: 'A dogwood made of five people, framed by the union’s full name.',
  about: [
    'Five sides, five words and five people. The British Columbia Government Employees’ Union put its old full name on the sides of a pentagon, one word to a side.',
    'Inside, five figures stand round a gold disc. From a step back they turn into a dogwood, the flower of British Columbia.'
  ],
  details: [
    { part: 'People', label: 'The dogwood of people', words: 'Round heads make the tips of the petals and bent arms make their sides.' },
    { part: 'Middle', label: 'The gold middle', words: 'A gold disc stands for the heart of the flower.' },
    { part: 'Name', label: 'The name', words: 'The words run clockwise from the bottom. Only UNION turns round to face the middle.' }
  ],
  links: [],
  backSeen: true,
  draw(k) {
    const [cx, cy] = [150, 150]
    // `side` is the way the side faces, in degrees clockwise from the top.
    const word = (words, side, w, inward = false) => {
      const r = inward ? 116 : 106.500
      return k.text(words, { x: cx + r * Math.sin(side * Math.PI / 180), y: cy - r * Math.cos(side * Math.PI / 180), h: 9.800, w, turn: side + (inward ? 180 : 0), font: 'jost-500', track: 0.12, fill: WHITE, stroke: WHITE, strokeWidth: 0.5 })
    }
    return [
      k.layer('Ground', k.p(k.rect(320, 320, 0, -10, -10), WHITE)),
      k.layer('Pentagon', k.p(pentagon(cx, cy, 126, 60), GOLD), k.p(pentagon(cx, cy, 122.500, 57), BLUE), k.p(pentagon(cx, cy, 100, 36), GOLD), k.p(pentagon(cx, cy, 94, 31), WHITE)),
      k.layer('People', people(k, cx, cy, 78, BLUE, 5.6)),
      k.layer('Middle', k.c(cx, cy, 22, GOLD)),
      k.layer('Name', word('BRITISH', 180, 73), word('COLUMBIA', 252, 100), word('GOVERNMENT', 324, 132), word('EMPLOYEES’', 36, 116), word('UNION', 108, 66, true))
    ]
  }
}
