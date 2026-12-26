const IVORY = '#f2edd6'
const BLUE = '#1c5784'
const YELLOW = '#f3c718'
const ORANGE = '#e0601c'
const INK = '#26302a'

export default {
  id: 'prince-george-map-ribbon',
  title: 'Prince George on the map',
  place: 'Prince George',
  topic: 'prince-george',
  listings: ['385629619479'],
  kind: 'brooch',
  size: [300, 195], mm: 38, sizeFrom: 'ruler', ground: IVORY, maker: 'Gold Leaf Imprinters, Vernon, B.C.',
  blurb: 'Two yellow arrows fly in from the corners and meet where Prince George is.',
  about: ['Where is Prince George? Right where the arrows meet, near the middle of British Columbia.', 'The pin is cut to the outline of the province, in cream plastic with the coast in blue, and the ribbons run out past the borders on both sides.'],
  details: [
    { part: 'Arrows', label: 'The arrows', words: 'One yellow ribbon says PRINCE and the other says GEORGE. Their points touch at the city.' },
    { part: 'Map', label: 'The province', words: 'A brushy blue line draws British Columbia, with Haida Gwaii and Vancouver Island off the coast.' },
    { part: 'Lettering', label: 'The lettering', words: 'Orange letters with split strokes, in the art deco style that came back in the 1970s.' }
  ],
  links: [{ label: 'Prince George identity', to: { view: 'gallery', logos: 'collected-municipality-prince-george' } }],
  backSeen: true, backStory: 'A safety pin holds the badge on, and a printed tab carries the maker’s name and address: Gold Leaf Imprinters, 7709 Giles Dr., Vernon, B.C.',
  cut: 'M13 0Q90 3 160 0Q164 0 165 4L180 95L214 121Q250 117 280 104Q284 103 285 107L300 156Q230 180 165 184Q160 195 148 195Q135 195 120 180L82 140Q66 133 59 122Q53 105 50 80L24 90Q20 91 19 87L0 37Q-1 34 3 33L18 32L10 4Q10 0 13 0Z',
  draw(k) {
    const line = (d, w = 3.600) => k.p(d, 'none', BLUE, w)
    const ribbon = (d) => k.p(d, YELLOW, '#3a5a34', 1)
    return [
      k.layer('Ground', k.p(this.cut, IVORY)),
      k.layer('Map',
        line('M20 7.500L160 7.500L173 101Q180 109 190 114L197 119L206 121L215 128M262 161L160 176.500L152 168L143 166L137 158L128 155L117 150L108 143L103 131L95 125L89 115L81 105L80 96L84 86V75L77 66L68 52L60 37L56 29L51 23L45 10M20 8L26 21L32 20L42 10'),
        line('M58 99L69 100L68 111L71 121L76 133L68 126L61 114L65 110Z', 3.200), line('M101 150L112 152L125 159L134 167L140 176L150 180L155 185L146 187L133 182L121 174L108 162Z', 3.200)),
      k.layer('Arrows',
        ribbon('M6 40Q82 25 120 46Q140 58 146 85L157 80L148 100.500L129 91L140 87.500Q126 67 95 67.500Q58 66 22 80Z'),
        ribbon('M148 100.500L169 109L161 113Q183 130 214 127Q250 124 277 114L289 154.500Q255 163 222 161Q166 157 149 116L139 120Z')),
      k.layer('Lettering',
        ...[INK, ORANGE].flatMap((fill) => [
          k.pathText('PRINCE', { along: 'M27 74Q68 61 111 66.500', h: 25, w: 83, font: 'limelight-400', fill, stroke: fill, strokeWidth: fill === INK ? 3.600 : 1.600 }),
          k.pathText('GEORGE', { along: 'M174 149Q225 163 284 151', h: 25, w: 103, font: 'limelight-400', fill, stroke: fill, strokeWidth: fill === INK ? 3.600 : 1.600 })
        ]))
    ]
  }
}
