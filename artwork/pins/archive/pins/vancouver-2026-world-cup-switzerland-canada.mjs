const BLACK = '#14161c'
const WHITE = '#eef0f3'
const RED = '#b72a3b'
const GOLD = '#c0964a'

export default {
  id: 'vancouver-2026-world-cup-switzerland-canada',
  title: 'Switzerland and Canada at the 2026 World Cup',
  place: 'Vancouver',
  topic: 'games',
  listings: ['158207137890'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [300, 205], mm: 38, sizeFrom: 'usual', ground: BLACK, when: '24 June 2026',
  blurb: 'One match on one pin: Switzerland against Canada in Vancouver, June 24, 2026.',
  about: [
    'Vancouver was one of the host cities of the 2026 FIFA World Cup, which Canada shared with Mexico and the United States. This pin is for a single afternoon of it.',
    'The two flags face each other over the city and the date. Below them a blocky 26 fills the width of the pin, with the trophy standing at its side.'
  ],
  details: [
    { part: 'Flags', label: 'The two teams', words: 'The Swiss flag is stretched to the same shape as the Canadian one, so the pair match.' },
    { part: '26', label: '26', words: 'The numerals are cut from the same heavy block with small notches at the sides.' },
    { part: 'Trophy', label: 'The trophy', words: 'Two figures hold up the globe, above a base with green bands.' }
  ],
  links: [{ label: 'Vancouver identity', to: { view: 'gallery', logos: 'collected-municipality-vancouver' } }],
  backing: { pattern: 'smooth', fitting: 'butterfly-clutch' }, backSeen: true,
  cut: 'M56 0H268Q276 0 276 8V104C288 108 298 122 298 137L292 146Q300 158 299 172C297 192 284 205 264 205H8Q0 205 1 198C5 180 14 172 14 158C10 140 0 124 1 107C2 90 14 79 28 79Q42 79 48 86V8Q48 0 56 0Z',
  draw(k) {
    const g = k.metal
    const line = (d, width = 4, ink = WHITE) => k.l(d, ink, width)
    const flag = (x) => k.rect(76.500, 52.500, 1.500, x, 12)
    return [
      k.layer('Ground', k.p(this.cut, BLACK)),
      k.layer('Flags', k.p(flag(64), RED), k.p('M97 22H107V34H119.500V44H107V56H97V44H84.500V34H97Z', WHITE), k.p(flag(64), 'none', '#d9b9be', 1.800),
        k.p(flag(183.500), WHITE), k.p('M183.500 12H203V64.500H183.500ZM240.500 12H260V64.500H240.500Z', RED), k.p(k.shift(k.leaf, { x: 207, y: 23, sx: 0.3, sy: 0.31 }), RED), k.p(flag(183.500), 'none', '#d9b9be', 1.800)),
      k.layer('Words', k.text('VS', { x: 161.500, y: 47.500, h: 15, w: 18, font: 'saira-800', fill: WHITE }), k.text('VANCOUVER | JUNE 24, 2026', { x: 162.500, y: 91, h: 11, w: 197, font: 'saira-800', fill: WHITE })),
      k.layer('26',
        line('M60 141C60 122 74 111.500 92 111.500H143C162 111.500 173.500 124 173.500 142C173.500 156 165 165 152 167H174V197.500H60V172C60 158 66 148 79 141Z'),
        line('M177 146C177 124 190 111.500 208 111.500H258C277 111.500 289 122 291 141H271C284 148 291 158 291 170C291 188 279 199 260 199H208C189 199 177 188 177 170Z')),
      k.layer('FIFA', k.text('FIFA', { x: 231.500, y: 181, h: 16, w: 50, font: 'libre-franklin-800', fill: WHITE, stroke: WHITE, strokeWidth: 0.800 })),
      k.layer('Trophy',
        k.p('M29 85C44 85 54 96 54 110C52 125 42 142 41 160C42 173 50 184 53 196H8C10 184 17 173 18 160C17 142 8 126 7 110C7 95 15 85 29 85Z', BLACK, WHITE, 4),
        k.p('M29 91C40 91 48 99 48 109C46 126 37 143 36 163H23C22 144 14 126 12 110C12 99 19 91 29 91Z', GOLD), k.l('M15 104Q30 112 45 101M24 93Q18 108 26 116M36 93Q40 104 34 114M18 122Q30 132 27 158M42 121Q32 134 33 158M22 118L31 128L39 117', '#6f4d1c', 1.900),
        k.p('M22 166H37L41 176H18ZM15 188H45L47 192H13Z', GOLD), k.p('M18 178H42L45 186H15Z', '#24603f')),
      k.layer('Rim', k.p(this.cut, 'none', g, 6))
    ]
  }
}
