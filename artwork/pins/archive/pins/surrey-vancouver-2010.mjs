import { games2010 } from './vancouver-2010-british-columbia.mjs'

const WHITE = '#eef1f3'
const SITE = 'public/identity-municipal/surrey/website-logo.svg'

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
    const mark = games2010(k, { x: 132, y: 19, s: 1.09, sy: 1.08, ringSize: 0.9,
      colours: { head: '#1f7a46', arms: '#1c2a6b', body: '#6f97cf', left: '#cf2f27', right: '#e79a26' }, line: m, width: 2.6, ink: k.struck, ringWidth: 2.1, bold: 0.6 })
    return [
      k.layer('Ground', k.p(this.cut, m)),
      k.layer('Panel', k.p('M54 16Q138 3 222 10Q236 11 238 24Q248 100 250 178Q250 199 230 202Q130 214 34 205Q14 202 15 182Q18 100 32 34Q36 19 54 16Z', WHITE, m, 4)),
      k.layer('Emblem', mark.figure), k.layer('Name', mark.name), k.layer('Rings', mark.rings),
      k.layer('Surrey',
        k.p('M23 219Q42 222 52 240L54 282H20Q24 250 23 219Z', '#56657a', k.struck, 2), k.p('M57 243L70 241L74 278L58 280Z', '#93a3b5', k.struck, 2), k.p('M20 290Q46 268 82 282Q64 288 56 291Q36 293 20 290Z', '#5d8f35', k.struck, 1.600),
        k.reuse(SITE, { crop: [70, 14, 228, 68], x: 78, y: 222, w: 172, h: 56, all: '#22252b' })),
      k.layer('Rim', k.p(this.cut, 'none', m, 6))
    ]
  }
}
