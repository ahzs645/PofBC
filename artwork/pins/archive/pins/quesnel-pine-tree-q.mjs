const [YELLOW, BLACK, GREEN] = ['#f7e234', '#1f1914', '#2f8a38']

export default {
  id: 'quesnel-pine-tree-q',
  title: 'City of Quesnel, pine tree Q', place: 'Quesnel', topic: 'north',
  listings: ['114627775388'],
  kind: 'brooch',
  size: [300, 185], mm: 51, sizeFrom: 'ruler', ground: YELLOW, maker: 'The Gold Leaf Imprinters, Vernon, B.C.',
  blurb: 'A giant letter Q cut like a sawn block, with a pine tree in the middle.',
  about: ['This is Quesnel’s name reduced to one letter. The Q leans back in perspective like a block of lumber, and its tail stretches out to carry the city’s name.', 'A green pine stands in the opening, drawn at the same slant. Yellow, black and green are the only colours.'],
  details: [
    { part: 'Letter Q', label: 'The Q', words: 'Two flat planes and one thick black side make the letter look solid.' },
    { part: 'Pine', label: 'The pine', words: 'Four tiers of green, split by a leaning trunk.' },
    { part: 'Name', label: 'City of Quesnel', words: 'Wide, squared letters in yellow on the black tail.' },
    { part: 'Province', label: 'British Columbia, Canada', words: 'Printed in plain black along the lower edge.' }
  ],
  links: [{ label: 'Quesnel identity', to: { view: 'gallery', logos: 'collected-municipality-quesnel' } }, { label: 'Quesnel’s flag', to: { view: 'flags', flag: 'commons-quesnel-flag' } }],
  backSeen: true, backStory: 'A safety pin lies under a clear strip, above the maker’s imprint in green: The Gold Leaf Imprinters, Vernon, B.C.',
  cut: 'M100 0H216Q224 0 228 7L254 66Q258 76 252 86L246 98Q246 104 252 104H268Q274 104 277 109L298 148Q302 154 298 161L287 179Q284 185 278 185H122Q112 185 102 180L6 136Q-3 130 1 118Q3 112 8 106L82 10Q90 0 100 0Z',
  draw(k) {
    return [
      k.layer('Ground', k.p(this.cut, YELLOW)),
      k.layer('Letter Q', k.p('M100 8H214Q218 8 220 12L247 67Q250 75 246 83L232 114H271L290.500 154L284.500 167H94L10 131Q2 126 6 116L84 18Q90 8 100 8Z', BLACK), k.p('M103 13.500H213Q218 14 215 20L174 95Q165 115 142 115.500H78L75 119H267L286 153.500L281 163L260.500 127.500H18Q8 126 12 114L88 20Q94 13.500 103 13.500Z', YELLOW)),
      k.layer('Pine', k.p('M150 13L152 14L150 49L149 63L149 77L148 99L144 97L105 97L96 110H88L78 105L82 97L66 98L53 91L79 73L79 71L97 58L97 56L115 42Z', BLACK), k.p('M148 18L147.500 41H134L138 35L128 42H121ZM114 47H129L121 56H102ZM134 46H145L144 56H126ZM96 61H117L110 70H83ZM122 61H143L142 71H115ZM78 76H106L98 89H60ZM111 75H141.500L140.500 90H103ZM131 38H137L93 104L83 103L87 97Z', GREEN)),
      k.layer('Name', k.text('CITY OF QUESNEL', { x: 172, y: 151, h: 9, w: 157, font: 'michroma-400', fill: YELLOW, stroke: YELLOW, strokeWidth: 0.7 })),
      k.layer('Province', k.text('BRITISH COLUMBIA, CANADA', { x: 199, y: 180, h: 8.500, w: 158, font: 'arimo-400', fill: BLACK }))
    ]
  }
}
