import { BADGE } from './bc-parks-flag.mjs'
import { shield } from './bc-parks-volunteer.mjs'
const BLUE = '#16217f'
const TEAL = '#2c6f75'
const S = 201 / 225

export default {
  id: 'bc-parks-volunteer-1989',
  title: 'BC Parks volunteer, 1989',
  place: 'British Columbia',
  topic: 'parks',
  listings: ['296872248782'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [201, 300], mm: 16, sizeFrom: 'ruler', ground: BLUE, when: '1989',
  blurb: 'The parks’ volunteer shield with a teal bar on top for the year 1989.',
  about: ['This is the BC Parks volunteer shield with one thing added: a teal bar across the top that carries the year, 1989.', 'Underneath, the snowy peaks, the handwritten “volunteer” and the parks’ badge are the same as on the undated pin.'],
  details: [
    { part: 'Year', label: '1989', words: 'The year stands in gold on teal, following the curve of the shield’s top edge.' },
    { part: 'Mountains', label: 'Snowy peaks', words: 'Two white summits rise into a red sky that sparkles through clear enamel.' },
    { part: 'Volunteer', label: 'volunteer', words: 'The handwriting gives a small badge of office a friendly look.' }
  ],
  uses: [BADGE],
  links: [{ label: 'BC Parks identity', to: { view: 'gallery', logos: 'bc-parks' } }],
  backing: { pattern: 'waffle', fitting: 'rubber-clutch' }, backSeen: true,
  cut: 'M14.5 16Q100.5 -16 186.5 16L189.8 48C193 102 201 148 201 200C201 246 152 270 100.5 300C49 270 0 246 0 200C0 148 8 102 11.2 48Z',
  draw(k) {
    const line = 'M11.2 48Q100.5 16 189.8 48'
    return [
      ...shield(k, { y: 32, scale: S }).map((part) => part.includes('data-part="Ground"') ? k.layer('Ground', k.p(this.cut, BLUE)) : part),
      k.layer('Year', k.p(line + 'L186.5 16Q100.5 -16 14.5 16Z', TEAL), k.l(line, k.metal, 4),
        k.arcText('1989', { cx: 100.5, cy: 255, r: 226, h: 18, track: 0.24, font: 'arimo-700', fill: k.metal })),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 7))
    ]
  }
}
