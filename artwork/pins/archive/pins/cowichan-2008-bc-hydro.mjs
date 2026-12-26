import { HYDRO } from './bc-hydro-power-smart.mjs'

const ID = 'cowichan-2008-bc-hydro'
const [RED, BLACK] = ['#d3121f', '#17171a']

export default {
  id: ID,
  title: 'Cowichan 2008, North American Indigenous Games',
  place: 'Duncan',
  topic: 'games',
  listings: ['198140050312'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [230, 300], mm: 24, sizeFrom: 'usual', ground: BLACK, when: '2008', maker: 'Artiss Aminco, Regina and Vancouver',
  blurb: 'Two faces in red, black and gold for the 2008 North American Indigenous Games.',
  about: [
    'The North American Indigenous Games came to Cowichan in 2008. Their emblem fills this pin: a round, open-mouthed face on the left, and on the right a face in profile, wrapped in long sweeping lines that meet at a knot.',
    'The picture is polished gold on black, with red kept for the faces and the ring of lettering. A black plate below carries the name of BC Hydro and its motto, “For Generations”.'
  ],
  details: [
    { part: 'Emblem', label: 'The emblem of the Games', words: 'Two faces share one circle, with a band of small gold shapes above them.' },
    { part: 'Ring', label: 'Cowichan 2008', words: 'The host and the year run over the top, and North American Indigenous Games goes round the rest.' },
    { part: 'BC Hydro', label: 'BC Hydro', words: 'The company’s name, its square emblem and “For Generations” in raised gold.' }
  ],
  uses: [HYDRO],
  links: [
    { label: 'BC Hydro identity', to: { view: 'gallery', logos: 'bc-hydro' } },
    { label: 'Cowichan Valley Regional District identity', to: { view: 'gallery', logos: 'collected-regional-district-cowichan-valley' } },
    { label: 'Duncan identity', to: { view: 'gallery', logos: 'collected-municipality-duncan' } }
  ],
  backing: { pattern: 'waffle', fitting: 'butterfly-clutch', boxes: [{ x: 0, y: -0.3, w: 0.66, h: 0.19 }], text: [{ lines: ['ARTISS AMINCO', 'REGINA VANCOUVER'], box: 0, style: 'raised' }] }, backSeen: true, post: { x: 0, y: 0.22 },
  cut: 'M12 197.600H52L50.500 185.900A103.700 103.700 0 1 1 178.300 185.900L177 197.600H218Q230 197.600 230 209.600V288Q230 300 218 300H12Q0 300 0 288V209.600Q0 197.600 12 197.600Z',
  draw(k) {
    const m = k.metal
    const type = { cx: 114.400, cy: 103.900, font: 'libre-franklin-500', fill: m, stroke: m, strokeWidth: 0.500 }
    return [
      k.layer('Ground', k.p(this.cut, BLACK)),
      k.layer('Rim', k.p(this.cut, 'none', m, 8), k.p('M46 195L52 186H177L184 196V200H46Z', m)),
      k.layer('Ring', k.c(114.400, 103.700, 102, RED, m, 3.600),
        k.arcText('COWICHAN 2008', { ...type, r: 83, h: 13, at: -1, span: 91 }),
        k.arcText('NORTH AMERICAN INDIGENOUS GAMES', { ...type, r: 97, h: 12.500, at: 179, inside: true, span: 211 })),
      k.layer('Emblem', k.e(114.300, 104.300, 76.500, 78.500, m), k.p(k.traced(ID, 'black'), BLACK), k.p(k.traced(ID, 'red'), RED)),
      k.layer('BC Hydro',
        k.reuse(HYDRO, { crop: [22.579, 40.925, 78.019, 14], x: 18, y: 216.500, w: 193, h: 36, all: m, outline: [m, 0.800] }),
        k.reuse(HYDRO, { crop: [22.579, 60.200, 78.019, 6.530], x: 18, y: 265, w: 193, h: 19, all: m, outline: [m, 2] }))
    ]
  }
}
