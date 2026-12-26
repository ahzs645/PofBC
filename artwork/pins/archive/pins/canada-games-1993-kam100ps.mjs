const WHITE = '#e6e3e0'
const NAVY = '#1a2272'
const ID = 'canada-games-1993-kam100ps'

export default {
  id: ID,
  title: 'KAM100PS Percent, 1993 Canada Games',
  place: 'Kamloops',
  topic: 'games',
  listings: ['296872240348'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [300, 139], mm: 32, sizeFrom: 'ruler', ground: WHITE, when: '1993', maker: 'Spectrum Specialties',
  blurb: 'Kamloops, one hundred percent. Read it twice.',
  about: [
    'Somebody noticed that the “loo” in Kamloops looks a lot like a hundred. The result is KAM100PS PERCENT, a pun that also salutes the city’s hundredth birthday.',
    'It was made for the 1993 Canada Games, with a row of navy hills on each side of the punch line.'
  ],
  details: [
    { part: 'Kamloops', label: 'KAM100PS', words: 'The navy letters are ringed with gold, and the leaning 100 between them is solid metal.' },
    { part: 'Hills', label: 'The hills', words: 'Two small ranges in navy frame the word “percent”.' },
    { part: 'Games', label: '1993 Canada Games', words: 'The event is spaced out along the foot in small capitals.' }
  ],
  links: [{ label: 'Kamloops identity', to: { view: 'gallery', logos: 'collected-municipality-kamloops' } }],
  backing: { pattern: 'lettered', repeat: 'SPECTRUM SPECIALTIES LTD. TEL: (604) 682-6151' }, backSeen: true,
  cut: 'M4 0H296Q300 0 300 4V135Q300 139 296 139H4Q0 139 0 135V4Q0 0 4 0Z',
  draw(k) {
    const g = k.metal
    const caps = { font: 'marcellus-400', fill: g, stroke: g, strokeWidth: 1.1 }
    const letters = 'M21 20H39V23.500L35.500 25V46L50 25L45.500 23.500V20H60.500V23.500L56 25.500L42 45L56 78L61 80.500V84H46V80.500L48.500 79L37.500 51L35.500 54V79L40 80.500V84H21.500V80.500L26 79V25L21 23.500Z M67 33L73 32.500L85.500 79L90 80.500V84H72V80.500L76.500 79.500L74.500 69.500H62.500L60 79.500L63 80.500V84H52V80.500L56 79ZM63.500 64H74L69 43Z M84 34H98L109 69L117 34H132V37L128.500 38.500V79.500L131 81V84H116.500V81L120.500 79.500V50L111 84H106L94.500 48V79.500L98.500 81V84H86V81L90 79.500V39L84 37Z' + k.traced(ID, 'letters')
    return [
      k.layer('Ground', k.p(this.cut, WHITE)),
      k.layer('Kamloops', k.p(letters, g, g, 4.800), k.p(letters, NAVY, NAVY, 0.8), k.p(k.traced(ID, 'hundred'), g, g, 0.8)),
      k.layer('Hills',
        k.p('M13 108L27 89L37 94L46 91L55 97L69 92L79 99L92 95L100 100H110L121 108Z', NAVY, g, 2.400), k.l('M52 97L60 101L66 100L73 108M69 92L74 100L83 101L91 108M88 100L99 108', g, 2),
        k.p('M213 108L226 100L238 93L249 97L259 92L269 99L277 98L284 108Z', NAVY, g, 2.400), k.l('M226 101L234 100L231 108M249 97L240 102', g, 2)),
      k.layer('Percent', k.text('PERCENT', { x: 169, y: 107.500, h: 16, w: 85, ...caps, strokeWidth: 1.800 })),
      k.layer('Games', [['1', 20], ['9', 35], ['9', 51], ['3', 67]].map(([d, x]) => k.text(d, { x, y: 124, h: 8.500, ...caps })).join(''),
        [['C', 96, 11.500], ['A', 112, 8.500], ['N', 129, 8.500], ['A', 146, 8.500], ['D', 163, 8.500], ['A', 180, 8.500], ['G', 208, 11.500], ['A', 227, 8.500], ['M', 246, 8.500], ['E', 264, 8.500], ['S', 280, 8.500]].map(([d, x, h]) => k.text(d, { x, y: 124, h, ...caps })).join('')),
      k.layer('Rim', k.p(this.cut, 'none', g, 14))
    ]
  }
}
