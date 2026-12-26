const ID = 'rossland-alpine-city'
const WHITE = '#eef0e8'
const BLACK = '#17191b'
const BLUE = '#3f8fc0'
const GREEN = '#0f9a52'

export default {
  id: ID,
  title: 'Rossland, Canada’s Alpine City', place: 'Rossland', topic: 'towns',
  listings: ['137806019207'],
  kind: 'enamel', enamel: 'printed', metal: 'gold',
  size: [300, 113], mm: 30, sizeFrom: 'ruler', ground: '#d6aa51',
  blurb: 'A blue peak rises behind the city’s name in a slim gold tray.',
  about: [
    'Rossland is a mountain city and its pin says so three times: with a peak, with an evergreen and with the slogan “Canada’s Alpine City”.',
    'The peak is only a few strokes of blue. One long line runs down from the summit and slips behind the letters of the name.'
  ],
  details: [
    { part: 'Mountain', label: 'The mountain', words: 'A summit in quick blue strokes, with a ridge that trails off to the left behind the lettering.' },
    { part: 'Name', label: 'Rossland', words: 'The name fills the pin from side to side in tall black Roman capitals.' },
    { part: 'Tree', label: 'The evergreen', words: 'A green line of ground runs under the slogan and ends in a single fir.' }
  ],
  links: [{ label: 'Rossland identity', to: { view: 'gallery', logos: 'collected-municipality-rossland' } }, { label: 'Flag of the Corporation of the City of Rossland', to: { view: 'flags', flag: 'cha-662-flag-2' } }],
  backing: { pattern: 'smooth', fitting: 'butterfly-clutch' }, backSeen: true,
  cut: 'M2 0H298Q300 0 300 2V111Q300 113 298 113H2Q0 113 0 111V2Q0 0 2 0Z',
  draw(k) {
    return [
      k.layer('Ground', k.p(this.cut, k.metal), k.l('M0 0L10 9.500M300 0L290 9.500M0 113L10 103.500M300 113L290 103.500', k.struck, 0.6)),
      k.layer('Face', k.p(k.rect(280, 94, 1.5, 10, 9.500), WHITE)),
      k.layer('Mountain', k.p(k.traced(ID, 'mountain'), BLUE)),
      k.layer('Name', k.p(k.traced(ID, 'letters'), BLACK), k.text('D', { x: 246.500, y: 74, h: 38, w: 37.500, align: 'left', font: 'eb-garamond-700', fill: BLACK })),
      k.layer('Slogan', k.text('Canada’s Alpine City', { x: 154, y: 91.500, h: 14, w: 183, font: 'eb-garamond-500i', fill: BLACK, stroke: BLACK, strokeWidth: 0.7 })),
      k.layer('Tree', k.p('M13.500 95H256L262 90H258L264 84.500H260.500L266 79H263L268 72H265.500L270 62.500L274.500 72H272L277.500 79H274.500L280 84.500H276.500L283 90.500H279.500L286 96V99H13.500Z', GREEN))
    ]
  }
}
