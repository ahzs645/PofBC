const RED = '#c42a22'
const NAVY = '#1b2050'
const SKY = '#8fb2e4'

export default {
  id: 'royal-sealink-flying-cats',
  title: 'Royal SeaLink, The Flying Cats', place: 'Victoria and Vancouver',
  topic: 'transit',
  listings: ['325670920179'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [300, 97], mm: 30, sizeFrom: 'ruler', ground: NAVY, maker: 'Spectrum Specialties Ltd.',
  blurb: 'A pale blue dolphin leaps through the name of a fast catamaran ferry.',
  about: [
    'Royal SeaLink Express sailed passenger catamarans, and called them “The Flying Cats”.',
    'The mascot is no cat at all. A pale blue dolphin leaps between the words and is so pleased about it that the edge of the pin bulges up to make room.'
  ],
  details: [
    { part: 'Dolphin', label: 'The dolphin', words: 'It curls in mid-leap, filling the round bump at the top of the pin.' },
    { part: 'Name', label: 'ROYAL SEALINK EXPRESS', words: 'Red, navy and red again, all leaning into the wind.' },
    { part: 'The Flying Cats', label: '“THE FLYING CATS”', words: 'The boats’ nickname, in quotation marks, struck into the bare gold.' }
  ],
  backing: { pattern: 'lettered', repeat: 'SPECTRUM SPECIALTIES LTD.', fitting: 'butterfly-clutch' }, backSeen: true,
  cut: 'M16 19H82Q88 19 91 14Q103 0 120 0Q137 0 149 14Q153 20 159 20H258Q268 20 272 29L299 82Q303 97 288 97H52Q42 97 37 89L2 38Q-5 19 16 19Z',
  draw(k) {
    const g = k.metal
    const said = (words, x, w, fill) => k.text(words, { x, y: 65, h: 15.500, w, align: 'left', font: 'arvo-700i', fill, stroke: fill, strokeWidth: 0.4 })
    return [
      k.layer('Ground', k.p(this.cut, g)),
      k.layer('Frame', k.p('M22 31H88Q92 31 94 27Q104 12 120 12Q137 12 147 27Q150 32 155 32H258Q264 32 267 38L289 82Q291 89 284 89H54Q48 89 44 84L16 40Q12 31 22 31Z', 'none', k.struck, 2.2)),
      k.layer('Dolphin', k.p('M102 28.500Q104 26 112 27L134 26Q140 25 144 30Q143 33 146 36Q150 40 146 42Q142 45 137 43Q130 42 124 47Q120 49 118 44Q107 50 107 60Q108 68 114 70Q120 69 123 72Q112 77 104 86Q101 86 104 74Q94 64 94.500 51Q95 37 105 32Z', SKY)),
      k.layer('Name', said('ROYAL', 35, 58, RED), said('SEALINK', 119, 72, NAVY), said('EXPRESS', 195, 68, RED)),
      k.layer('The Flying Cats', k.text('“THE  FLYING  CATS”', { x: 201, y: 84, h: 11, w: 148, font: 'michroma-400', slant: 14, fill: k.struck, stroke: k.struck, strokeWidth: 0.8 }))
    ]
  }
}
