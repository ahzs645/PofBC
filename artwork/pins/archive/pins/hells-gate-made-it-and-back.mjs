const YELLOW = '#f3d60e'
const RED = '#d02231'
const BLACK = '#17171b'
const WHITE = '#f7f5f3'
const BLUE = '#2f8ecb'
const ID = 'hells-gate-made-it-and-back'

export default {
  id: ID,
  title: 'I made it to Hell’s Gate and back!', place: 'Boston Bar',
  topic: 'towns',
  listings: ['113955078186'],
  kind: 'round',
  size: [300, 300], mm: 57, sizeFrom: 'usual', ground: YELLOW,
  blurb: 'A souvenir button for everyone who rode the red cabin across the canyon and lived to tell.',
  about: ['Hell’s Gate Airtram swings its riders out over the Fraser River where the canyon is at its narrowest. This bright yellow button was the proof you had done it.', 'The cabin fills the right side, tilted as if you were looking up from the river, with passengers crowded at the windows.'],
  details: [
    { part: 'Cabin', label: 'The airtram', words: 'A long white arm carries the red cabin, and the name is painted on its side.' },
    { part: 'Logo', label: 'Hell’s gate airtram', words: 'The lettering is fat and rounded, red inside a white border, and the two l’s run together.' },
    { part: 'Boast', label: 'The boast', words: '“I made it to Hell’s Gate and back!” in leaning black and red letters.' }
  ],
  links: [],
  backing: { pattern: 'recessed-tin' }, backSeen: true,
  draw(k) {
    const t = (name) => k.traced(ID, name)
    const words = (line, x, y, w, h, fill) => k.text(line, { x, y, w, h, align: 'left', font: 'arimo-700i', fill, stroke: fill, strokeWidth: 0.9 })
    return [
      k.layer('Ground', k.p('M-5 -5H305V305H-5Z', YELLOW)),
      k.layer('Cables', k.l('M71 39.500L176 66M38 61.500L205 84M27 67L205 85.500M228 77L281 81.500M228 85L288 90M228 87L290 95.500', BLACK, 1.1)),
      k.layer('Cabin', k.p(t('shape'), BLACK), k.p(t('yellow'), YELLOW), k.p(t('white'), WHITE), k.p(t('blue'), BLUE), k.p(t('red'), RED), k.p('M142 224L193 217V240L144 247Z', RED), k.p(t('side'), WHITE)),
      k.layer('Logo', k.p(t('logo'), BLACK, BLACK, 10), k.p(t('logo'), WHITE, WHITE, 8.500), k.p(t('logo'), RED)),
      k.layer('Boast', words('I made it to', 26, 194.500, 102, 14, BLACK), words('HELL’S', 48, 217, 64, 13.500, RED), words('GATE', 55.500, 238, 50, 13.500, RED), words('and back!', 48, 255.500, 88, 13.500, BLACK)),
      k.layer('Maple leaf', k.p(k.shift(k.leaf, { x: 253, y: 127, scale: 0.34, sy: 0.385 }), RED))
    ]
  }
}
