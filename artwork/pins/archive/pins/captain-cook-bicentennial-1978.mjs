const WHITE = '#f3f5f4'
const BLUE = '#1b69b6'
const INK = '#3a3a3a'
const ID = 'captain-cook-bicentennial-1978'

export default {
  id: ID,
  title: 'Captain Cook Bicentennial',
  place: 'British Columbia', topic: 'festivals',
  listings: ['124039131862'],
  kind: 'round', size: [300, 300], mm: 57, sizeFrom: 'usual', ground: WHITE, when: '1978',
  blurb: 'A white ship sails out of the past across bands of torn blue sky.',
  about: [
    'In the spring of 1778 James Cook brought his ships into Nootka Sound, on the west coast of Vancouver Island. Two hundred years later British Columbia marked the date, and this is the button.',
    'It takes just one colour of ink to make the picture. Sky and sea are ragged strips of blue, and the ship is simply the white left between them.'
  ],
  details: [
    { part: 'Ship and sea', label: 'The ship', words: 'Three tall banks of sail lean over a dark hull. Nothing outlines them, so the eye does the drawing.' },
    { part: 'Years', label: '1778 and 1978', words: 'The two dates sit one over the other in the blue beside the bow.' },
    { part: 'Lettering', label: 'The lettering', words: 'Light Roman capitals circle the picture, the anniversary above and British Columbia, Canada below.' }
  ],
  links: [],
  backSeen: true, backStory: 'A bent steel wire, sprung across the tin back, is the pin.',
  draw(k) {
    const face = { cx: 150, cy: 150, h: 18.6, font: 'cinzel-400', fill: INK, stroke: INK, strokeWidth: 1.1 }
    return [
      k.layer('Ground', k.p(k.rect(300, 300), WHITE)),
      k.layer('Ship and sea', k.move(-3.5, -1.5, k.p(k.traced(ID, 'sea'), BLUE) + k.p('M183 155L241 151L245 207L185 211Z', BLUE))),
      k.layer('Years', ['1778', '1978'].map((year, i) => k.text(year, { x: 208.500 + 2 * i, y: 173 + 24 * i, h: 19, w: 45, turn: -2, font: 'tinos-400', fill: WHITE, stroke: WHITE, strokeWidth: 0.6 })).join('')),
      k.layer('Lettering',
        k.arcText('CAPTAIN COOK', { ...face, r: 120, at: -49, span: 89 }), k.arcText('BICENTENNIAL', { ...face, r: 120, at: 43, span: 77 }),
        k.arcText('BRITISH', { ...face, r: 136, inside: true, at: 232, span: 45 }), k.arcText('COLUMBIA', { ...face, r: 136, inside: true, at: 174, span: 59 }), k.arcText('CANADA', { ...face, r: 136, inside: true, at: 113, span: 44 }))
    ]
  }
}
