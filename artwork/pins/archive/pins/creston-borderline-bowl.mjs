const CREAM = '#f0ebdf'
const GREEN = '#3b8459'
const RED = '#ee4635'

export default {
  id: 'creston-borderline-bowl',
  title: 'Borderline Bowl, Creston',
  place: 'Creston',
  topic: 'towns',
  listings: ['316827915612'], lot: true,
  kind: 'round',
  size: [300, 300], mm: 44, sizeFrom: 'usual', ground: CREAM,
  blurb: 'Cut a Creston apple in half and you find two pins and a ball.',
  about: [
    'Creston grows apples close to the American border, and its bowling alley made a joke of both.',
    'Where the core should be, two crossed bowling pins and a green ball sit in the middle of a big red apple.'
  ],
  details: [
    { part: 'Apple', label: 'The apple', words: 'A flat red apple with one green leaf and a short stalk.' },
    { part: 'Pins and ball', label: 'Pins and ball', words: 'Two white pins with green bands cross at the neck, with the ball tucked underneath.' },
    { part: 'Lettering', label: 'Borderline Bowl, Creston, B.C.', words: 'Green capitals follow the edge of the button, above and below.' }
  ],
  links: [
    { label: 'Creston identity', to: { view: 'gallery', logos: 'collected-municipality-creston' } }
  ],
  backColor: '#c3c8cc', backSeen: false,
  draw(k) {
    const pin = (side) => {
      const at = (d) => k.shift(d, { x: 152 + side * 17, y: 175, turn: side * -44, scale: 0.95 })
      return k.p(at('M-6 -38C-6 -48 6 -48 6 -38C6 -30 4 -26 5 -18C7 -8 14 0 14 14C14 24 11 32 9 36H-9C-11 32 -14 24 -14 14C-14 0 -7 -8 -5 -18C-4 -26 -6 -30 -6 -38Z'), CREAM, '#8f3b2c', 2) + k.p(at('M-10 -5Q0 -2 10 -5L13.500 5Q0 9 -13.500 5Z'), GREEN)
    }
    const word = { font: 'arimo-700', fill: GREEN }
    return [
      k.layer('Ground', k.c(150, 150, 150, CREAM)),
      k.layer('Apple',
        k.p('M152 111C160 92 186 82 204 92C228 100 238 124 235 150C232 190 218 222 198 240C190 250 180 252 170 250C164 256 152 256 146 250C136 254 124 252 116 242C90 222 68 184 66 148C64 116 82 92 110 94C130 96 146 100 152 111Z', RED),
        k.l('M154 108Q158 84 180 74', GREEN, 4.500), k.p('M82 64C104 56 134 60 146 74C156 86 154 98 150 104C120 100 96 90 82 64Z', GREEN), k.l('M92 68Q124 74 146 98', CREAM, 1.800)),
      k.layer('Pins and ball', pin(-1), pin(1), k.c(153, 208, 17, GREEN, '#8f3b2c', 2) + k.p(k.shift(k.ellipse(0, 0, 7, 3.500), { x: 150, y: 199 }), '#a9cdb0')),
      k.layer('Lettering',
        k.arcText('BORDERLINE BOWL', { cx: 150, cy: 150, r: 114, h: 21, span: 160, at: 0, ...word }),
        k.arcText('CRESTON. B.C.', { cx: 150, cy: 150, r: 137, h: 21, span: 106, at: 180, inside: true, ...word }))
    ]
  }
}
