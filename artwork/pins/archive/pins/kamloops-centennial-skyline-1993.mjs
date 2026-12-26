const PAPER = '#efece6'
const BLUE = '#20409a'
const BLACK = '#17171a'
const GOLD = '#e9ab23'

// One page edge in the open book, and its mirror image on the other side.
const page = (n) => `M${11 - n * 1.1} ${93 + n * 3.6}C42 ${88 + n * 3} 66 ${77 + n * 4.8} 98 ${78.500 + n * 4.700}C120 ${79.500 + n * 4.700} 132 ${86 + n * 4.300} ${149 - n * 3} ${96.500 + n * 2.500}`

export default {
  id: 'kamloops-centennial-skyline-1993',
  title: 'Kamloops 1893 to 1993', place: 'Kamloops', topic: 'towns',
  listings: ['257695591471'],
  kind: 'enamel', enamel: 'printed', metal: 'gold',
  size: [300, 148], mm: 32, sizeFrom: 'ruler', ground: PAPER, when: '1993', maker: 'Dapper Sports',
  blurb: 'City towers rise out of an open book for Kamloops’s first hundred years.',
  about: [
    'Kamloops became a city in 1893. For its centennial the story is told as an open book, with blue pages that also read as hills and river.',
    'Towers stand up from the spine and a ringed sun breaks through the top edge, so the pin itself has a bump where the light comes over.'
  ],
  details: [
    { part: 'Sun', label: 'The sun', words: 'A solid gold disc inside three thin rings. The metal follows it round.' },
    { part: 'Towers', label: 'The towers', words: 'Five black blocks, each dotted with lit windows, step up to one tall one in the middle.' },
    { part: 'Book', label: 'The open book', words: 'Blue pages fall away on both sides of a gold peak.' },
    { part: 'Name', label: 'Kamloops', words: 'The two years stand at either end of the name, in widely spaced serif capitals.' }
  ],
  links: [{ label: 'Kamloops identity', to: { view: 'gallery', logos: 'collected-municipality-kamloops' } }],
  backing: { pattern: 'smooth', text: [{ lines: ['DAPPER', 'SPORTS', 'TAIWAN'], x: 0, y: -0.24, style: 'raised' }] }, backSeen: true,
  cut: 'M9 21H36Q42 21 45 16A31.500 31.500 0 0 1 100 16Q103 21 109 21H291Q300 21 300 30V139Q300 148 291 148H9Q0 148 0 139V30Q0 21 9 21Z',
  draw(k) {
    const tower = (x, y, w, bottom, cap, top, gap = 4.500) => {
      const dots = (left, wide, from, to) => {
        const n = Math.max(2, Math.round((wide - 1.500) / gap))
        const rows = Math.max(1, Math.round((to - from) / 4.200))
        return k.repeat(n, (i) => k.repeat(rows, (j) => k.p(k.rect(1.7, 1.7, 0, left + (i + 0.5) * wide / n - 0.85, from + 2 + j * 4.200), PAPER)))
      }
      return [k.p(k.rect(w, bottom - y, 0, x, y), BLACK), k.p(k.rect(cap, y - top + 1, 0, x + (w - cap) / 2, top), BLACK), dots(x, w, y, bottom - 2), dots(x + (w - cap) / 2, cap, top, y - 1)]
    }
    const half = [
      k.p('M12 90C42 85 66 75 98 77C122 78.500 136 87 153 96L134 111C120 107 110 104 98 104C76 103.500 50 107 6 107Z', BLUE),
      k.l([1, 2, 3, 4, 5, 6].map(page).join(''), PAPER, 1.5),
      k.p('M4 105.500C46 105 72 102 97 102C112 102 124 106 136 112H4Z', PAPER),
      k.p('M64 110.500Q92 101 123 110.500Z', BLACK)
    ]
    return [
      k.layer('Ground', k.p(this.cut, PAPER)),
      k.layer('Sun', k.c(72.500, 32, 18.500, GOLD), [22.500, 26, 29.500].map((r) => k.c(72.500, 32, r, 'none', GOLD, 1.7))),
      k.layer('Towers',
        tower(104, 72.500, 14, 79, 9, 67.500), tower(123.500, 60, 18, 86, 11, 54), tower(145.500, 35, 22, 93, 15, 28.500),
        tower(172, 61, 18, 86, 11, 55), tower(195, 73, 14, 80, 9, 68)),
      k.layer('Book', half, k.move(314, 0, half.join(''), -1, 1),
        k.p('M5 112H137L145 126H169L177 112H295V116H180L171.500 129.500H142.500L134 116H5Z', BLACK),
        k.p('M157 91L186 107L181 114H133L128 107Z', PAPER),
        k.p('M157 93.500L180 106L175.500 112L157 101L138.500 112L134 106Z', GOLD),
        k.p('M157 104L171.500 113.500L167 124H147L142.500 113.500Z', BLACK)),
      k.layer('Name',
        k.text('1893', { x: 22, y: 143, h: 10.500, w: 54, align: 'left', track: 0.4, font: 'libre-baskerville-700', fill: BLACK }),
        k.text('KAMLOOPS', { x: 157, y: 143, h: 12, w: 147, track: 0.35, font: 'libre-baskerville-700', fill: BLACK }),
        k.text('1993', { x: 288, y: 143, h: 10.500, w: 50, align: 'right', track: 0.4, font: 'libre-baskerville-700', fill: BLACK })),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 3))
    ]
  }
}
