const GAMES = 'public/identity-collected/northern-bc-travel-guides/canada-winter-games-pg-full-colour-2013.svg'
const [NAVY, BLUE, SKY, RED] = ['#0c1140', '#0d4f9e', '#4aa3d8', '#c4141e']

/** The Games mark with every shape in one colour and the gaps in the ground's. */
export const games = (ink, gap) => ({ '#62cae3': ink, '#c32032': ink, '#0060ae': ink, '#c1d82f': ink, '#009ddc': ink, '#231f20': ink, '#c3962d': ink, '#ffffff': gap, '#ffcf36': gap })

export default {
  id: 'canada-games-2015-province-of-bc',
  title: 'British Columbia at the 2015 Canada Winter Games',
  place: 'Prince George',
  topic: 'games',
  listings: ['127181377122'],
  kind: 'enamel', enamel: 'soft', metal: 'silver',
  size: [300, 266], mm: 28, sizeFrom: 'usual', ground: NAVY, when: '2015',
  blurb: 'Sharp blue and red peaks rise out of a deep navy base.',
  about: ['The Province’s pin for the 2015 Canada Winter Games in Prince George is a row of mountains reduced to triangles.', 'The tallest peak carries the sunrise that British Columbia has used in its own logo. The Games lock-up is cast in bare silver on the navy base below.'],
  details: [
    { part: 'Peaks', label: 'The peaks', words: 'Each mountain has a bright face and a dark side, in the blues of the Games with two flashes of red.' },
    { part: 'Sun', label: 'The BC sun', words: 'Rays, snowy hills and a curl of water, with BC in book letters beneath.' },
    { part: 'Games', label: 'The Games mark', words: 'The leaf, the star and the bilingual name are all in one row of raised metal.' }
  ],
  uses: [GAMES],
  links: [{ label: 'Prince George 2015 Canada Winter Games identity', to: { view: 'gallery', logos: 'collected-canada-winter-games-2015' } }],
  cut: 'M0 149H9L49 82L62 101L124 0L152 45L165 25L205 87L221 63L252 113L261 104L288 149H300V161H292L251 266H50L8 161H0Z',
  draw(k) {
    const m = k.metal
    const peak = (d, fill) => k.p(d, fill, m, 3)
    const rays = k.repeat(13, (i) => k.l(`M${(131 + 13 * Math.cos((i * 15) * Math.PI / 180)).toFixed(1)} ${(91 - 11 * Math.sin((i * 15) * Math.PI / 180)).toFixed(1)}L${(131 + 27 * Math.cos((i * 15) * Math.PI / 180)).toFixed(1)} ${(91 - 23 * Math.sin((i * 15) * Math.PI / 180)).toFixed(1)}`, m, 2.500))
    return [
      k.layer('Ground', k.p(this.cut, NAVY)),
      k.layer('Peaks',
        peak('M49 88L60 106L36 149H13Z', SKY), peak('M165 31L202 92L191 116L152 52Z', RED), peak('M221 68L230 83L200 131L191 116Z', NAVY), peak('M230 83L251 118L239 149H208L198 131Z', SKY), peak('M261 110L284 149H237Z', RED),
        peak('M124 5L131 17L56 149H40Z', NAVY), peak('M131 17L208 149H56Z', BLUE)),
      k.layer('Sun', rays, k.p('M117 91Q120 80 131 80Q142 80 145 91Z', m), k.l('M101 95Q107 88 114 93Q120 98 127 92Q133 87 139 93Q146 97 152 92L160 95M100 102V104Q116 100 132 107Q148 110 161 105V102', m, 2.800),
        k.text('BC', { x: 130.500, y: 142, h: 28, w: 55, font: 'libre-baskerville-700', fill: m })),
      k.layer('Games', k.reuse(GAMES, { x: 42, y: 170, w: 217, h: 86, colours: games(m, NAVY) })),
      k.layer('Base', k.p('M0 148H300V162H0Z', m), k.l('M10 155H290', RED, 3), k.l('M8 161L50 266H251L292 161', m, 6)),
      k.layer('Rim', k.p(this.cut, 'none', m, 7))
    ]
  }
}
