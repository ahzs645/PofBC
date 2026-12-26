const ID = 'prince-rupert-rainbow-eagle'
const [WHITE, BLACK, RED, ORANGE, YELLOW, BLUE] = ['#f3f2f6', '#141416', '#c9342c', '#e0693a', '#f0d63e', '#2f80c8']

export default {
  id: ID,
  title: 'Prince Rupert, eagle and rainbow', place: 'Prince Rupert', topic: 'north',
  listings: ['137877543678'],
  kind: 'brooch',
  size: [300, 197], mm: 48, sizeFrom: 'ruler', ground: WHITE, maker: 'The Gold Leaf Imprinters, Vernon, B.C.',
  blurb: 'A bald eagle lands at the end of the rainbow, and the name swirls below.',
  about: ['A rainbow runs through a good deal of Prince Rupert’s souvenir art, as you would expect in a rainy harbour city. Here an eagle meets it with wings up.', 'The name is hand drawn, with great loops on the P and the R. One stroke swings right under the word and becomes the ground the rainbow stands on.'],
  details: [
    { part: 'Eagle', label: 'The eagle', words: 'Its raised wing marks the left edge of the rainbow.' },
    { part: 'Rainbow', label: 'The rainbow', words: 'Four bands: red, orange, yellow and blue.' },
    { part: 'Name', label: 'Prince Rupert', words: 'Thick and thin pen strokes, with a long tail that ties the design together.' }
  ],
  links: [{ label: 'Prince Rupert identity', to: { view: 'gallery', logos: 'collected-municipality-prince-rupert' } }, { label: 'Prince Rupert’s rainbow flag', to: { view: 'flags', flag: 'commons-flag-of-prince-rupert-british-columbia' } }, { label: 'Naturally Prince Rupert', to: { view: 'pins', pin: 'prince-rupert-naturally' } }],
  backSeen: true, backStory: 'A safety pin sits under a clear plastic strip, beside the maker’s imprint in black: The Gold Leaf Imprinters, 2603 41st Street, Vernon, B.C.',
  cut: 'M205 0Q196 -1 187 5Q180 14 178 27Q174 40 168 42H136Q126 44 120 54Q114 61 106 62L74 63Q52 68 46 80Q42 92 39 101Q14 108 7 124Q2 134 4 146Q-1 158 0 168Q4 182 20 183Q36 183 47 172Q51 172 54 178Q64 195 92 197Q120 197 142 186Q164 175 186 174L284 182Q296 182 298 172Q304 134 291 92Q272 46 244 20Q224 4 205 0Z',
  draw(k) {
    const band = (d, fill) => k.p(d, fill, BLACK, 1.300)
    // The eagle and the lettering are one black drawing. A line under the bird divides them.
    const inked = (id, area) => `<clipPath id="${id}"><path d="${area}"/></clipPath><g clip-path="url(#${id})">${k.p(k.traced(ID, 'black'), BLACK)}</g>`
    return [
      k.layer('Ground', k.p(this.cut, WHITE)),
      k.layer('Rainbow', band('M198 10C232 22 291 72 289.500 160L287.500 172L273 170C279 100 246 50 201 32L190 20Z', RED), band('M196 30L201 32C246 50 279 100 273 170L259.500 168C264 110 236 66 201 51L190 46Z', ORANGE),
        band('M190 48L201 51C236 66 264 110 259.500 168L244 166.500C250 122 230 86 200 68L190 62Z', YELLOW), band('M182 77L200 68C230 86 250 122 244 166.500L229 165C233 130 220 104 200 88Z', BLUE)),
      k.layer('Eagle', inked('eagle', 'M118 0H215V97H188L168 91H151V80H118Z')),
      k.layer('Name', inked('name', 'M0 0H118V80H151V91H168L188 97H215V0H300V197H0Z'))
    ]
  }
}
