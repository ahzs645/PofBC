const RED = '#9c1b1b'
const ID = 'nanaimo-empire-days-1989'

export default {
  id: ID,
  title: 'Nanaimo Empire Days ’89',
  place: 'Nanaimo', topic: 'festivals',
  listings: ['386900717728'],
  kind: 'enamel', enamel: 'printed', metal: 'gold',
  size: [248, 300], mm: 17, sizeFrom: 'ruler', ground: RED, when: '1989',
  blurb: 'The old Bastion stands in gold on a red shield for Nanaimo’s May holiday.',
  about: [
    'Nanaimo’s Bastion is the squat wooden tower the Hudson’s Bay Company put up by the harbour in the 1850s. It is still the city’s best known building, so it was the natural choice for the Empire Days pin.',
    'Empire Days keeps the old name for the holiday around Queen Victoria’s birthday. The pin has one colour and gold, on a shield that comes to a sharp point.'
  ],
  details: [
    { part: 'Bastion', label: 'The Bastion', words: 'The upper floor hangs out over the lower one, with loopholes all round and a steep eight sided roof.' },
    { part: 'Lettering', label: 'Nanaimo Empire Days', words: 'Plain gold capitals fill the top of the shield.' },
    { part: 'Year', label: '’89', words: 'The year fits into the point at the bottom.' }
  ],
  links: [
    { label: 'Nanaimo identity', to: { view: 'gallery', logos: 'collected-municipality-nanaimo' } },
    { label: 'Nanaimo flag', to: { view: 'flags', flag: 'commons-flag-of-nanaimo-canada' } }
  ],
  backing: { pattern: 'lettered', repeat: 'IBEC TAIWAN', fitting: 'butterfly-clutch' }, backSeen: true,
  cut: 'M4 0H244L248 4V212Q246 226 232 236L124 300L16 236Q2 226 0 212V4Z',
  draw(k) {
    const g = k.metal
    const say = (words, x, y, h, w) => k.text(words, { x, y, h, w, track: 0.08, font: 'arimo-400', fill: k.struck, stroke: k.struck, strokeWidth: 4.200 }) + k.text(words, { x, y, h, w, track: 0.08, font: 'arimo-400', fill: g, stroke: g, strokeWidth: 1.6 })
    return [
      k.layer('Ground', k.p(this.cut, RED)),
      k.layer('Bastion', k.p('M125 72L179 124L166 126L167 152L157 157L156 231L163 236L150 239L112 236L64 232L79 224L80 158L71 151L73 127L62 119Z', g, k.struck, 1.400), k.p(k.traced(ID, 'dark'), k.struck)),
      k.layer('Lettering', say('NANAIMO', 124, 34, 17, 134), say('EMPIRE DAYS', 124, 63, 18, 188)),
      k.layer('Year', say('’89', 118, 267, 19, 46)),
      k.layer('Rim', k.p(this.cut, 'none', k.struck, 22), k.p(this.cut, 'none', g, 18))
    ]
  }
}
