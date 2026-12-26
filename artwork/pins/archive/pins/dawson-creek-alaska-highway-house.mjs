const ID = 'dawson-creek-alaska-highway-house'
const [NAVY, DUSK, SKY, CREAM, STAR, RED] = ['#0b3557', '#286a89', '#4b8aa5', '#efecd9', '#e8b81c', '#c01f2c']

export default {
  id: ID,
  title: 'Alaska Highway House, Dawson Creek',
  place: 'Dawson Creek',
  topic: 'north',
  listings: ['298467877422'],
  kind: 'enamel', enamel: 'printed', metal: 'silver',
  size: [124, 300], mm: 12, sizeFrom: 'ruler', ground: NAVY,
  blurb: 'A surveyor sights the route of the Alaska Highway under a northern star.',
  about: ['Alaska Highway House in Dawson Creek tells the story of the highway that starts in town.', 'The narrow pin goes back to the first days of the job. A surveyor in a brimmed hat bends to an instrument on its tripod among spruce trees, and the road he is measuring runs off the hill towards a red maple leaf.'],
  details: [
    { part: 'Surveyor', label: 'The surveyor', words: 'The figure and the tripod are plain pale shapes against the dark forest.' },
    { part: 'Sky', label: 'The northern sky', words: 'Bands of light ripple across the sky, with one gold star.' },
    { part: 'Maple leaf', label: 'The maple leaf', words: 'A red leaf marks the spot below the end of the road.' },
    { part: 'Name', label: 'Alaska Highway House', words: 'The name is set in capitals that flare at the ends, with Dawson Creek under a rule.' }
  ],
  links: [
    { label: 'Alaska Highway House identity', to: { view: 'gallery', logos: 'collected-alaska-highway-house' } },
    { label: 'Tourism Dawson Creek identity', to: { view: 'gallery', logos: 'collected-tourism-dawson-creek' } }
  ],
  backing: { pattern: 'brushed', fitting: 'butterfly-clutch' }, backSeen: true,
  cut: 'M1 0H123Q124 0 124 1V299Q124 300 123 300H1Q0 300 0 299V1Q0 0 1 0Z',
  draw(k) {
    const name = (words, y, w, h) => k.text(words, { x: 62, y, h, w, font: 'marcellus-400', fill: NAVY, stroke: NAVY, strokeWidth: 0.9 })
    return [
      k.layer('Ground', k.p(this.cut, NAVY)),
      k.layer('Sky', k.p(k.traced(ID, 'sky'), SKY), k.p('M5 5H119V14Q100 23 82 27Q66 25 45 17T5 14Z', DUSK), k.p(k.star(47.500, 20, 12.500, 5, 5, -5), STAR)),
      k.layer('Surveyor', k.p(k.traced(ID, 'figure'), CREAM)),
      k.layer('Hill', k.p('M5 178Q46 142 119 141.500V295H5Z', CREAM), k.p('M63 147.500L71 145L74.500 150.500L67 153ZM68.500 155L75 152.500L79.500 162L73 164.500Z', NAVY)),
      k.layer('Maple leaf', k.p(k.traced(ID, 'leaf'), RED)),
      k.layer('Name', name('ALASKA', 222.500, 83, 16), name('HIGHWAY', 245, 101, 16), name('HOUSE', 267, 72, 16)),
      k.layer('Dawson Creek', k.p(k.rect(101, 1, 0, 12, 273), NAVY), k.text('DAWSON CREEK, BC', { x: 62, y: 285, h: 7.500, w: 90, font: 'jost-400', fill: NAVY, stroke: NAVY, strokeWidth: 0.4 }))
    ]
  }
}
