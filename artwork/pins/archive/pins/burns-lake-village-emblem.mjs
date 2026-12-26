const ID = 'burns-lake-village-emblem'
const [BLUE, BLACK] = ['#1f62c0', '#1a1a1d']

export default {
  id: ID,
  title: 'Village of Burns Lake',
  place: 'Burns Lake',
  topic: 'north',
  listings: ['128250895684'],
  kind: 'enamel', enamel: 'soft', metal: 'silver',
  size: [300, 300], mm: 23, sizeFrom: 'ruler', ground: '#c3c8cc',
  blurb: 'A fish leaps from the lake in front of a carved figure, in blue, black and silver.',
  about: [
    'The Village of Burns Lake fitted a whole scene into a circle: a fish jumping clear of the water, a spruce on the shore and a figure of curving shapes and ovals behind them against a deep blue sky.',
    'The village name runs over the top in dark serif capitals, and its web address, www.burnslake.ca, reads along the bottom.'
  ],
  details: [
    { part: 'Fish', label: 'The fish', words: 'It stands almost upright on its tail, picked out in black with bare silver along its side.' },
    { part: 'Scene', label: 'The figure, the tree and the lake', words: 'Everything except the fish is drawn in two colours only, bright silver and blue.' },
    { part: 'Name', label: 'Village of Burns Lake BC', words: 'Black letters sunk into a broad silver ring.' }
  ],
  links: [
    { label: 'Burns Lake identity', to: { view: 'gallery', logos: 'collected-municipality-burns-lake' } },
    { label: 'Burns Lake Airport identity', to: { view: 'gallery', logos: 'collected-airport-cypz' } }
  ],
  backing: { pattern: 'waffle', fitting: 'butterfly-clutch' }, backSeen: true,
  cut: 'M0 150a150 150 0 1 0 300 0a150 150 0 1 0 -300 0Z',
  draw(k) {
    const type = { cx: 150, cy: 149, font: 'besley-700', fill: BLACK, stroke: BLACK, strokeWidth: 1.100 }
    return [
      k.layer('Ground', k.p(this.cut, k.metal)),
      k.layer('Scene', k.p(k.traced(ID, 'blue'), BLUE)),
      k.layer('Fish', k.p(k.traced(ID, 'black'), BLACK)),
      k.layer('Name', k.arcText('VILLAGE OF BURNS LAKE BC', { ...type, r: 118.500, h: 18, at: -7.500, span: 192.500 }), k.arcText('www.burnslake.ca', { ...type, r: 142.500, h: 23, at: 176, inside: true, span: 131 })),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 5))
    ]
  }
}
