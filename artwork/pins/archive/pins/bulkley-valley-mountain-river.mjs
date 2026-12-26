const ID = 'bulkley-valley-mountain-river'
const [SKY, BLUE, GREEN, OCHRE] = ['#6d9fe0', '#1f36b0', '#0f9a60', '#c97a10']

export default {
  id: ID,
  title: 'Bulkley Valley, mountain and river',
  place: 'Bulkley Valley',
  topic: 'north',
  listings: ['325669821707'],
  kind: 'enamel', enamel: 'soft', metal: 'brass',
  size: [292, 300], mm: 21, sizeFrom: 'ruler', ground: '#b39459',
  blurb: 'A blue peak, a winding river and the valley floor, like a tiny stained glass window.',
  about: ['The Bulkley Valley is drawn here in seven panes of colour: a blue mountain with its rock ridge, green and dark blue hills, a golden field and a river that runs off to both sides.', 'The peak breaks through the top edge of the pin, so its outline is the skyline itself.'],
  details: [
    { part: 'Mountain', label: 'The mountain', words: 'The ridge is bare metal, with gullies running down into the blue.' },
    { part: 'River', label: 'The river', words: 'One pale blue ribbon crosses the whole valley, wider as it comes closer.' },
    { part: 'Fields', label: 'The valley floor', words: 'A golden field and green meadows lie on either side of the water.' },
    { part: 'Name', label: 'Bulkley Valley', words: 'The name is pressed into the plain metal along the foot.' }
  ],
  links: [
    { label: 'Visit Bulkley-Nechako identity', to: { view: 'gallery', logos: 'collected-visit-bulkley-nechako' } },
    { label: 'SD54 · Bulkley Valley identity', to: { view: 'gallery', logos: 'collected-school-district-54' } }
  ],
  backing: { pattern: 'waffle', fitting: 'butterfly-clutch' }, backSeen: true,
  cut: 'M0 49L6 51L12 48L17 51L23 49L29 53L35 56L42 55C48.8 50.3 55.7 45.7 62 41C68.3 36.3 74 30.2 80 27C86 23.8 92.3 24.8 98 22C103.7 19.2 108.7 13.3 114 10C119.3 6.7 124.3 3.7 130 2C135.7 0.3 142.5 -0.3 148 0C153.5 0.3 157.3 2 163 4C168.7 6 175.8 9.7 182 12C188.2 14.3 192.8 15.5 200 18C207.7 20.7 220.3 24.3 228 28C235.7 31.7 241.3 37.5 246 40C249.7 42 252.7 43.5 256 43C259.3 42.5 262 38.8 266 37C270 35.2 275.7 32.8 280 32C284.3 31.2 288.2 31.6 292 32L292 300L0 300L0 49Z',
  draw(k) {
    const pane = (name, colour) => k.p(k.traced(ID, name), colour)
    return [
      k.layer('Ground', k.p(this.cut, k.metal)),
      k.layer('Hills', pane('west', GREEN), pane('east', BLUE)),
      k.layer('Mountain', pane('sky', SKY), pane('ridge', k.metal)),
      k.layer('River', pane('river', SKY)),
      k.layer('Fields', pane('field', OCHRE), pane('meadow', GREEN)),
      k.layer('Name', k.text('Bulkley Valley', { x: 146, y: 284, h: 28, w: 276, font: 'arimo-400', fill: k.struck, stroke: k.struck, strokeWidth: 1.4 }))
    ]
  }
}
