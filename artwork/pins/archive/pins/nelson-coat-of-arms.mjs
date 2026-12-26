const WHITE = '#e6e5e4'
const GREEN = '#0f4a3a'
const GOLD = '#d69a20'
const ID = 'nelson-coat-of-arms'

export default {
  id: ID,
  title: 'Nelson, the city’s coat of arms', place: 'Nelson', topic: 'towns',
  listings: ['296872240283'],
  kind: 'enamel', enamel: 'soft', metal: 'black', size: [261, 300], mm: 13, sizeFrom: 'ruler', ground: WHITE,
  cut: 'M4 0H257Q261 0 261 4V169A130.500 131 0 0 1 0 169V4Q0 0 4 0Z',
  blurb: 'A crowned lion, three green peaks and a fish, squeezed onto a pin 13 mm wide.',
  about: ['The whole coat of arms of Nelson fits on this white shield in black, green and gold, at about the width of a fingernail.', 'The full legal name runs round the edge: The Corporation of the City of Nelson.'],
  details: [
    { part: 'Arms', label: 'The arms', words: 'Three peaks stand over a crown, with a fish swimming between two bands of green below.' },
    { part: 'Lion', label: 'The lion', words: 'A gold lion rises out of a crown on top of the helmet and holds up a maple leaf.' },
    { part: 'Name', label: 'The Corporation of the City of Nelson', words: 'The words start at the top left, sweep round the foot of the shield and climb the other side.' }
  ],
  links: [
    { label: 'Nelson identity', to: { view: 'gallery', logos: 'collected-municipality-nelson' } },
    { label: 'Flag of the Nelson Police Department', to: { view: 'flags', flag: 'cha-1394-flag-1' } }
  ],
  backing: { pattern: 'ribbed', fitting: 'butterfly-clutch' }, backSeen: true,
  draw(k) {
    const m = k.metal
    const trace = (name) => k.traced(ID, name)
    return [
      k.layer('Ground', k.p(this.cut, WHITE)),
      k.layer('Arms', k.p(trace('lines'), m), k.p(trace('green'), GREEN), k.p('M126 252L131 247L136 252L131 258Z', '#8c2220'), ...[[104, 233], [111, 240], [118, 246], [144, 246], [152, 240], [160, 234]].map(([x, y]) => k.c(x, y, 2.600, 'none', k.struck, 1.400)), k.l('M116 172H145M117 177Q131 181 144 177', k.struck, 1.400)),
      k.layer('Lion', k.p(trace('yellow'), GOLD)),
      k.layer('Name', k.pathText('THE CORPORATION OF THE CITY OF NELSON', { along: 'M12 54V169A118.500 119 0 0 0 249 169V48', h: 18.500, fit: true, font: 'jost-500', fill: m, stroke: m, strokeWidth: 1.300 })),
      k.layer('Rim', k.p(this.cut, 'none', m, 7))
    ]
  }
}
