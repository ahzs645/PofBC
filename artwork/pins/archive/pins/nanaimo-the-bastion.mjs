const CREAM = '#ede1bf'
const RED = '#e33a1f'
const INK = '#1c1619'
const ID = 'nanaimo-the-bastion'

export default {
  id: ID,
  title: 'City of Nanaimo, The Bastion', place: 'Nanaimo', topic: 'towns',
  listings: ['195954723058'],
  kind: 'round', size: [300, 300], mm: 40, sizeFrom: 'ruler', ground: CREAM, maker: 'Buttonman, St. Catharines',
  blurb: 'Every plank and shingle of Nanaimo’s old tower, in black ink on cream.',
  about: ['The Bastion is Nanaimo’s best known building, and here it gets a whole button to itself. The timber walls, the eight-sided roof and the overhanging top floor are all drawn in quick black strokes.', 'Red capitals name the city above and the tower below.'],
  details: [
    { part: 'Bastion', label: 'The Bastion', words: 'The upper floor steps out over the lower ones, and a small flag flies from the point of the roof.' },
    { part: 'Words', label: 'City of Nanaimo', words: 'The red lettering leaves a gap at the top, just wide enough for the flag.' }
  ],
  links: [
    { label: 'Nanaimo identity', to: { view: 'gallery', logos: 'collected-municipality-nanaimo' } },
    { label: 'Nanaimo flag', to: { view: 'flags', flag: 'commons-flag-of-nanaimo-canada' } },
    { label: 'City of Nanaimo and its Bastion', to: { view: 'pins', pin: 'nanaimo-bastion-disc' } }
  ],
  backing: { pattern: 'smooth', fitting: 'bar-pin' }, backSeen: true,
  edgeText: { text: 'BUTTONMAN ST. CATHARINES 416-685-9292', at: 180, cap: 1.05, color: '#c23a2c' },
  draw(k) {
    const letters = { cx: 150, cy: 150, font: 'arimo-700', fill: RED, stroke: RED, strokeWidth: 1.8 }
    return [
      k.layer('Ground', k.p(k.rect(340, 340, 0, -20, -20), CREAM)),
      k.layer('Bastion', k.p(k.traced(ID, 'tower'), INK)),
      k.layer('Words', k.arcText('CITY OF', { ...letters, r: 121, h: 19, at: -40, span: 57 }), k.arcText('NANAIMO', { ...letters, r: 121, h: 19, at: 40, span: 66 }), k.arcText('THE BASTION', { ...letters, r: 135, h: 21, inside: true, at: 183, span: 104 }))
    ]
  }
}
