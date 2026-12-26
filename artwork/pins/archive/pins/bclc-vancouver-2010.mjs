import { games2010 } from './vancouver-2010-british-columbia.mjs'

const WHITE = '#f1f2f0'
const INK = '#24262a'
const NAVY = '#263a7c'
const [SKY, PALE, ROYAL, DUSK, TEAL, GREEN, LIME] = ['#7dbdf0', '#c3daea', '#3a6cc8', '#393162', '#1f5a5a', '#3fae49', '#7cc043']
const SITE = 'public/identity-collected/bclc/bclc-2009-colour-tagline-source-vector.svg'

// The emblem of the 2010 Paralympic Winter Games: sky, sea and shore in one stone, and the three
// agitos. 47 wide, the stone 51 tall and the agitos 17, set about the stone's middle.
const [CX, CY] = [116.5, 130.8]
const SCENE = {
  sky: 'M97.5 112.3Q112 109.3 120 107Q128 104.8 135.5 105.4Q137 105.6 137.5 108Q139.3 117 139.2 124.2Q139.1 125.7 137.6 125Q131 120.6 126.5 121.1Q122.5 121.3 118 125Q113 129.2 109.5 128.7Q107.5 128.2 106 127.3Q102 125.7 98.5 127.2L95.3 128.9Q93.7 129.5 93.8 127.5Q94 120 95.8 114.3Q96.3 112.7 97.5 112.3ZM107 117.5A4.2 3.7 0 1 0 115.4 117.5A4.2 3.7 0 1 0 107 117.5Z',
  sea: 'M93.8 131.2Q98 129.8 101 128.8Q104 128.6 107 130.5Q110.5 132.2 114 131.4Q117 130.4 120 127.6Q125 125.1 129 127Q134 131 139 133.4Q140.2 134.2 140.2 136Q140.2 142 139.6 144.7Q139.3 145.9 138 145.3Q124 139.2 113 139.5Q103 139.6 95 143.7Q93.7 144.2 93.4 142.5Q92.7 136 92.8 132.5Q92.8 131.5 93.8 131.2Z',
  shore: 'M95 146.2Q104 141.8 111 141.7Q115 141.7 118.5 143.2Q130 148.5 137.3 152.7Q138.2 153.6 137 154Q126 156.6 112 156.2Q101 156 97.5 154.4Q93 152 93.5 147.7Q93.6 146.7 95 146.2Z'
}
const AGITOS = 'M111.2 171.7Q102 173 99.8 177.5Q98.3 182 101.5 183Q104 183.6 105.5 182.6Q102.3 182 102.5 179Q103.5 175 111.2 171.7ZM110.7 174.8Q107 179 108 183.5Q109.5 188.5 113.5 188.2Q116 187.8 116.8 185.2Q114.5 187 112.5 186Q109 183 110.7 174.8ZM111 180.2Q116 184.6 122 184.7Q127.5 184.3 127.6 180.7Q127.5 178.8 125.2 177.2Q126.5 182.3 121.5 182.4Q117 182.5 111 180.2Z'

/** The stone with its middle at x, y, and the agitos with theirs at x, `foot`. */
export function paralympic2010(k, { x, y, foot, s = 1, sx = s * 0.93, line, width = 2, colours = { sky: '#3f97de', sea: NAVY, shore: '#3f9a35' }, ink = NAVY, bold = 0, agitos = 1 }) {
  const place = (d) => k.shift(d, { x: x - CX, y: y - CY, sx, sy: s, turn: 1.7, about: [CX, CY] })
  return {
    stone: Object.entries(SCENE).map(([name, d]) => k.p(place(d), colours[name], line, line && width)).join(''),
    agitos: k.p(k.shift(AGITOS, { x: x - 113.5, y: foot - 180, sx: sx * agitos, sy: s * agitos, turn: 1.7, about: [113.5, 180] }), ink, bold ? ink : undefined, bold || undefined)
  }
}

export default {
  id: 'bclc-vancouver-2010',
  title: 'BCLC, Vancouver 2010',
  place: 'British Columbia',
  topic: 'games',
  listings: ['820516834543'],
  kind: 'enamel', enamel: 'printed', metal: 'silver',
  size: [218, 300], mm: 28, sizeFrom: 'usual', ground: WHITE, when: '2008', maker: 'Artiss Aminco',
  blurb: 'A two-layer pin from the lottery corporation, with both 2010 emblems on a raised tile.',
  about: [
    'BCLC had this pin made for the 2010 Winter Games. A softly squared tile of bare metal is raised over the coloured ground and stands proud of the top edge.',
    'The tile carries the Olympic emblem above the Paralympic one. Behind it, ribbons of green, blue and dusky purple roll past like hills and water, and the corporation’s own name takes the white space at the foot.'
  ],
  details: [
    { part: 'Olympic emblem', label: 'The Olympic emblem', words: 'Five coloured stones make a figure with open arms, over the name and the rings.' },
    { part: 'Paralympic emblem', label: 'The Paralympic emblem', words: 'Sky, sea and green shore fit inside one stone, with the three curved agitos below.' },
    { part: 'Ribbons', label: 'The ribbons', words: 'Sweeping bands of colour run in from both edges and slip under the tile.' },
    { part: 'bclc', label: 'bclc', words: 'Round black letters with a red, an orange and a green dot in the bowls.' }
  ],
  links: [
    { label: '2010 Olympic and Paralympic Winter Games', to: { view: 'events', event: 'winter-games-2010' } },
    { label: 'BCLC identity', to: { view: 'gallery', logos: 'bclc' } }
  ],
  uses: [SITE],
  backing: { pattern: 'stippled', fitting: 'butterfly-clutch', boxes: [{ x: 0, y: -0.26, w: 0.56, h: 0.22 }], text: [{ lines: ['TM / MC © 2008,', 'VANOC/COVAN', 'ARTISS AMINCO®'], x: 0, y: -0.26, style: 'raised' }] }, backSeen: true,
  cut: 'M51 3.5Q80 0 109 0Q138 0 167 3.5Q173 4.5 173.7 11L174.5 17Q188 18 199 20.5Q207 22.5 209 31Q218 90 218 150Q218 215 212 275Q210.5 288 199 291Q155 300 109 300Q63 300 19 291Q7.5 288 6 275Q0 215 0 150Q0 90 9 31Q11 22.5 19 20.5Q30 18 43.5 17L44.3 11Q45 4.5 51 3.5Z',
  draw(k) {
    const m = k.metal
    const panel = 'M26 27.5H192Q200 28.5 202 35Q211.5 90 211.5 150Q211.5 212 205.5 271Q204 281 195 283Q155 290 109 290Q63 290 23 283Q14 281 12.5 271Q6.5 212 6.5 150Q6.5 90 16 35Q18 28.5 26 27.5Z'
    const tile = 'M51 3.5Q80 0 109 0Q138 0 167 3.5Q173 4.5 173.7 11Q176.5 60 177 100Q177 145 172 187Q170.5 198.5 160 201.5Q135 207 109 207Q83 207 58 201.5Q47.5 198.5 46 187Q41 145 41 100Q41.5 60 44.3 11Q45 4.5 51 3.5Z'
    const olympic = games2010(k, { x: 109, y: 14.5, s: 0.56, sy: 0.478, ink: INK, rings: NAVY, bold: 0.3, colours: { head: '#23863f', arms: '#20294f', body: '#8aa8d6', left: '#b5262e', right: '#dfa023' } })
    const scene = paralympic2010(k, { x: 109, y: 130, foot: 180.5 })
    const wide = (markup) => k.move(0, 0, markup, 0.9316, 1)
    return [
      k.layer('Ground', k.p(this.cut, m)),
      k.layer('Panel', k.p(panel, WHITE)),
      k.layer('Ribbons', `<clipPath id="panel"><path d="${panel}"/></clipPath><g clip-path="url(#panel)">`, wide([
        k.p('M0 49Q12 47 22 46Q32 46 48 39V80H0Z', PALE), k.p('M0 52Q10 52 22 55.5Q32 56 48 50V80H0Z', SKY),
        k.p('M0 73Q10 75 20 77.5Q32 76 48 69V126H0Z', GREEN), k.p('M24 78Q34 75 48 69V74.5Q36 76.5 24 78Z', TEAL),
        k.p('M0 104Q24 99 48 91V126H0Z', LIME), k.p('M0 86.5Q20 81 48 83V89Q22 89 0 94.5Z', TEAL), k.l('M0 86Q20 81 48 82.5', WHITE, 1.4),
        k.p('M0 126Q22 112 48 98V130H0Z', ROYAL), k.p('M0 139Q22 126 48 111V168Q24 174 0 182Z', DUSK), k.p('M0 180.5Q24 168 48 153V169Q24 174 0 182Z', ROYAL),
        k.p('M38 170L45 158L54 184Q34 218 0 224V203Q22 195 38 170Z', '#3ea2ea'), k.p('M0 207Q12 209 26 213Q14 221 0 224Z', ROYAL),
        k.p('M184 48Q206 55 234 58V82Q208 74 184 66Z', SKY), k.p('M184 68Q206 72 234 80Q208 84 184 90Z', TEAL), k.p('M184 90Q206 82 234 78V88H184Z', ROYAL),
        k.p('M184 88Q206 84 234 80V90L184 101Z', ROYAL), k.p('M184 101Q206 90 234 85V132Q208 135 184 138Z', GREEN), k.p('M184 119H234V132Q208 135 184 138Z', LIME),
        k.p('M184 143Q206 139 234 133V163Q206 158 184 149Z', ROYAL), k.p('M208 157Q220 155 234 153V163Q220 161 208 157Z', '#5fb0ee'),
        k.p('M184 150Q206 159 234 162V198Q206 188 184 178Z', DUSK), k.p('M168 199.5Q180 194 190 195Q212 198 234 195.5V210Q204 209 168 199.5Z', DUSK)
      ].join('')), '</g>'),
      k.layer('Tile', k.p(tile, m, k.struck, 1)),
      k.layer('Olympic emblem', olympic.figure, olympic.name, olympic.rings),
      k.layer('Paralympic emblem', scene.stone, games2010(k, { x: 109, y: 91.5, s: 0.6, sy: 0.61, ink: INK, bold: 0.3 }).name, scene.agitos),
      k.layer('bclc', k.reuse(SITE, { crop: [267.5, 553.3, 81.1, 34.4], x: 44, y: 217.5, w: 131, h: 55.5, colours: { '#465560': INK, '#c42032': '#b3242f', '#f58022': '#ef7a22', '#8dc640': '#5fb42e' }, outline: [m, 7] }),
        k.reuse(SITE, { crop: [267.5, 553.3, 81.1, 34.4], x: 44, y: 217.5, w: 131, h: 55.5, colours: { '#465560': INK, '#c42032': '#b3242f', '#f58022': '#ef7a22', '#8dc640': '#5fb42e' } })),
      k.layer('Rim', k.p(this.cut, 'none', m, 6))
    ]
  }
}
