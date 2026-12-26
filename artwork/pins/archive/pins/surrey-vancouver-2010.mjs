const WHITE = '#eef1f3'
const SITE = 'public/identity-municipal/surrey/website-logo.svg'

/**
 * The emblem of the 2010 Winter Games as it stands on these pins, from 60 to 186 across and 19 to
 * 192 down: the stacked stone figure, the name in lower case and the five rings.
 */
export function vancouver2010(k, { line, ink, ring, width = 2.6 }) {
  const at = (d, fill) => k.p(d, fill, line, line ? width : undefined)
  return {
    figure: at('M125 19H134Q138 19 138 22V26Q132 26 132 29Q133 32 138 31V34Q138 37 135 37H124Q121 37 121 34V23Q121 19 125 19Z', '#1f7a46')
      + at('M75 57Q82 46 92 45L178 43Q184 43 184 47Q184 52 178 53L80 60Q73 61 75 57Z', '#1c2a6b')
      + at('M111 63H147Q150 63 151 66L155 79Q156 83 152 84L109 88Q105 88 105 84L106 68Q106 63 111 63Z', '#6f97cf')
      + at('M117 91H123Q126 91 126 94L128 125Q128 129 124 129L109 128Q104 128 105 124L112 95Q113 91 117 91Z', '#cf2f27')
      + at('M138 91H150Q153 91 154 94L167 120Q169 125 164 125L141 127Q137 127 137 123L134 95Q134 91 138 91Z', '#e79a26'),
    name: k.text('vancouver 2010', { x: 123, y: 150, h: 14, w: 138, font: 'nunito-700', fill: ink }),
    rings: [[104, 169], [127, 169], [150, 169], [115.5, 180], [138.5, 180]].map(([x, y]) => k.c(x + 0.5, y, 10.3, 'none', ring, 2.2)).join('')
  }
}

export default {
  id: 'surrey-vancouver-2010',
  title: 'City of Surrey, Vancouver 2010',
  place: 'Surrey',
  topic: 'games',
  listings: ['226645701960'],
  kind: 'enamel', enamel: 'soft', metal: 'silver',
  size: [266, 300], mm: 25, sizeFrom: 'usual', ground: '#c3c8cc', maker: 'Artiss Aminco',
  blurb: 'Surrey’s own pin for the 2010 Winter Games, in white and bright chrome.',
  about: [
    'Cities around Vancouver joined in the 2010 Winter Games, and Surrey had this heavy, softly squared pin made with the Games emblem at the top and the city’s signature underneath.',
    'The upper part is one smooth pool of white enamel. The lower part is left as polished metal.'
  ],
  details: [
    { part: 'Emblem', label: 'The Games emblem', words: 'Five coloured stones stack up into a figure with its arms out in welcome.' },
    { part: 'Name', label: 'Vancouver 2010', words: 'The host city and the year are written small, in friendly lower case.' },
    { part: 'Rings', label: 'The rings', words: 'The five Olympic rings are drawn in fine lines.' },
    { part: 'Surrey', label: 'City of Surrey', words: 'The city’s towers and green hill stand beside its name.' }
  ],
  links: [
    { label: '2010 Olympic and Paralympic Winter Games', to: { view: 'events', event: 'winter-games-2010' } },
    { label: 'Surrey identity', to: { view: 'gallery', logos: 'collected-municipality-surrey' } }
  ],
  uses: [SITE],
  backing: { pattern: 'waffle', boxes: [{ x: 0, y: -0.26, w: 0.44, h: 0.22 }], text: [{ lines: ['VANOC/COVAN', 'ARTISS', 'AMINCO'], style: 'raised' }] }, backSeen: true,
  cut: 'M52 9Q140 -5 226 3Q243 5 246 22Q260 130 266 262Q267 282 248 288Q134 306 18 296Q0 294 0 276Q5 140 24 34Q28 13 52 9Z',
  draw(k) {
    const m = k.metal
    const mark = vancouver2010(k, { line: m, ink: k.struck, ring: k.struck })
    const place = (part) => k.move(5, 0, part)
    return [
      k.layer('Ground', k.p(this.cut, m)),
      k.layer('Panel', k.p('M54 16Q138 3 222 10Q236 11 238 24Q248 100 250 178Q250 199 230 202Q130 214 34 205Q14 202 15 182Q18 100 32 34Q36 19 54 16Z', WHITE, m, 4)),
      k.layer('Emblem', place(mark.figure)), k.layer('Name', place(mark.name)), k.layer('Rings', place(mark.rings)),
      k.layer('Surrey',
        k.p('M23 219Q42 222 52 240L54 282H20Q24 250 23 219Z', '#56657a', k.struck, 2), k.p('M57 243L70 241L74 278L58 280Z', '#93a3b5', k.struck, 2), k.p('M20 290Q46 268 82 282Q64 288 56 291Q36 293 20 290Z', '#5d8f35', k.struck, 1.600),
        k.reuse(SITE, { crop: [70, 14, 228, 68], x: 78, y: 222, w: 172, h: 56, all: '#22252b' })),
      k.layer('Rim', k.p(this.cut, 'none', m, 6))
    ]
  }
}
