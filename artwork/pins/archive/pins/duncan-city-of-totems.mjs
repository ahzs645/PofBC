const ID = 'duncan-city-of-totems'
const [CREAM, RED, BLACK] = ['#e9ddb0', '#c9101c', '#16171a']

export default {
  id: ID,
  title: 'Duncan B.C., City of Totems',
  place: 'Duncan',
  topic: 'towns',
  listings: ['137809281430'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [300, 179], mm: 33, sizeFrom: 'ruler', ground: CREAM,
  blurb: 'A totem pole leans across the sign for the City of Totems.',
  about: [
    'Duncan calls itself the City of Totems, and this pin puts a pole ahead of everything else. It breaks out of the frame at both ends, with a bird’s head above and the narrow foot of the pole far below.',
    'The figures on the pole are drawn in fine gold line on cream with solid black for the feathers and eyes. Behind them, a black stripe and a red one run the full width of the sign.'
  ],
  details: [
    { part: 'Totem pole', label: 'The totem pole', words: 'A bird sits at the top with a wing spread out behind it, and more figures are stacked below.' },
    { part: 'Stripes', label: 'The stripes', words: 'Black and red bands pass behind the pole from one end to the other.' },
    { part: 'Name', label: 'Duncan B.C.', words: 'The name and the slogan are in raised gold capitals that slope like handwriting.' }
  ],
  links: [
    { label: 'Duncan identity', to: { view: 'gallery', logos: 'collected-municipality-duncan' } },
    { label: 'Duncan', to: { view: 'flags', flag: 'commons-duncan-flag-2012' } }
  ],
  backing: { pattern: 'waffle', turn: 45, fitting: 'butterfly-clutch', boxes: [{ x: 0, y: 0.05, w: 0.36, h: 0.14 }], text: [{ lines: [null, null], box: 0, style: 'raised' }] }, backSeen: true,
  cut: 'M42 12L64 12Q66 3 76 0.500Q86 -1.500 92 5Q94.500 8 94.500 12L256 11.500Q300 13 300 57Q299 98 258 100.500L68 102Q63 112 60 128Q55 156 43 170Q36 179 30 179Q25 179 24 166Q21 142 26 112L28.500 99Q8 88 2 68Q-3 42 14 25Q26 13 42 12Z',
  draw(k) {
    const m = k.metal
    const type = { font: 'tinos-400i', fill: m, stroke: m, strokeWidth: 0.700, align: 'left' }
    const line = (d) => k.l(d, m, 1.300)
    return [
      k.layer('Ground', k.p(this.cut, CREAM)),
      k.layer('Stripes', k.p('M0 43H300V48.800H0Z', BLACK, m, 1.600), k.p('M0 57.500H300V68.300H0Z', RED, m, 1.600), k.l('M0 51.800H300', m, 1.200)),
      k.layer('Rim', k.p(this.cut, 'none', m, 4.400)),
      k.layer('Totem pole', k.p('M60 25L64 14L95 14L90 28L86 33L87 42L101 58L106 62L107 68L103 74L82 78L76 75L66 102L30 100L36 80L46 67L51 48L58 28Z', CREAM),
        k.p(k.traced(ID, 'black'), BLACK, m, 1.600), k.p(k.traced(ID, 'lines'), m), k.p(k.traced(ID, 'black'), BLACK),
        line('M86 14.500H75Q71 15 72 18Q76 19.500 86 19M57 78.500L67 85L72 84.500M55 79Q57 86 62 88Q68 89.500 70 92M51 86Q57 88 60 92Q64 94 66 97M46 99L58 101.500M45 105Q50 102 57 104Q60 108 57 111Q53 113 46 108'),
        k.c(38, 142.500, 1.300, m), line('M34 138.500Q38 137.500 41 139.500V146L34.500 146.500M35 134Q40 132.500 45 134Q50 138.500 56 138M40 141H54M35 147Q45 149 53 150M41 151.500Q45 153 51 155M66 26Q76 21 84 27L88 33')),
      k.layer('Name', k.text('D', { ...type, x: 94, y: 38, h: 17.500, w: 20 }), k.text('UNCAN', { ...type, x: 116, y: 38, h: 15.500, w: 90 }), k.text('B.C.', { ...type, x: 219, y: 37.500, h: 16.500, w: 43 }),
        k.text('C', { ...type, x: 118, y: 91.500, h: 16, w: 13 }), k.text('ITY', { ...type, x: 132, y: 91, h: 14.500, w: 29 }), k.text('OF', { ...type, x: 165, y: 91, h: 14.500, w: 26 }), k.text('T', { ...type, x: 196, y: 91, h: 15, w: 13 }), k.text('OTEMS', { ...type, x: 209, y: 91, h: 14.500, w: 65 }))
    ]
  }
}
