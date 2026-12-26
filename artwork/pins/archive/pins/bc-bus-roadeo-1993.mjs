const RED = '#bd1c24'

export default {
  id: 'bc-bus-roadeo-1993',
  title: 'B.C. Bus Roadeo 1993', place: 'British Columbia',
  topic: 'transit', when: '1993',
  listings: ['860002374294'],
  kind: 'enamel', enamel: 'hard', metal: 'gold',
  size: [300, 300], mm: 25, sizeFrom: 'usual', ground: RED,
  blurb: 'The bus drivers’ contest of 1993, on the sign no driver may roll through.',
  about: [
    'A roadeo is a skills contest on wheels. For the B.C. Bus Roadeo of 1993 the pin was a stop sign.',
    'It has the full eight sides, traffic red and a gold edge, with four plain lines of capitals stacked down the middle.'
  ],
  details: [
    { part: 'Lettering', label: 'Road sign lettering', words: 'Bold raised gold capitals, spaced like the words on a real sign.' },
    { part: 'Rim', label: 'Eight sides', words: 'The gold edge follows the shape of a stop sign.' }
  ],
  links: [{ label: 'BC Transit identity', to: { view: 'gallery', logos: 'bc-transit' } }],
  backing: { pattern: 'waffle', fitting: 'bar-pin' }, backSeen: true,
  cut: 'M88 0H212L300 88V212L212 300H88L0 212V88Z',
  draw(k) {
    const line = (words, y, w, x = 150) => k.text(words, { x, y, h: 34, w, font: 'arimo-700', track: 0.02, fill: k.metal })
    return [
      k.layer('Ground', k.p(this.cut, RED)),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 12)),
      k.layer('Lettering', line('B.C.', 84, 92, 153), line('BUS', 143, 92, 153), line('ROADEO', 198, 196), line('1993', 253, 112))
    ]
  }
}
