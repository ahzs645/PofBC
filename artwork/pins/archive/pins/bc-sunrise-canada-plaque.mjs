const BLUE = '#2a359f'
const GOLD = '#f3b223'
const CREAM = '#f3f1e4'
// The range from the site’s drawing. Its sky is shaded in fine steps, and the pin prints it flat.
const HILLS = 'M531.55 1226.05 580.27 1191.06 583.29 1192.6 590.91 1195.64 615.26 1207.8 650.26 1169.77 653.28 1168.26 659.38 1162.17 670.02 1154.57 682.2 1143.9 695.89 1134.78 708.07 1124.14 720.25 1116.51 727.86 1110.44 730.89 1108.91 733.94 1110.44 741.55 1115 752.19 1121.09 764.37 1128.69 776.55 1134.78 787.21 1140.87 794.8 1145.43 797.85 1146.94 857.2 1188.02 908.94 1149.99 946.98 1142.38 986.54 1116.51 989.57 1118.05 1012.41 1133.25 1027.61 1143.9 1044.36 1154.57 1062.61 1165.21 1077.84 1174.32 1090.02 1181.95 1097.63 1186.51 1100.66 1184.97 1108.27 1181.95 1129.57 1175.86 1138.7 1172.81H1143.26L1147.83 1174.32 1155.44 1180.41 1166.08 1189.55 1190.44 1207.8 1201.1 1216.93 1208.69 1223.03 1211.74 1224.54 1266.53 1184.97 1275.66 1136.29 1278.71 1084.57 1277.17 1048.08 1272.61 1013.07 1228.48 985.68 1179.8 967.44 1125.01 953.74 1064.15 944.61 1020.02 941.59 978.93 943.1 939.37 947.65 901.32 953.74 861.77 962.88 820.67 971.99 771.98 982.66 729.37 993.31 647.21 1008.51 601.55 1014.6 566.55 1017.65 496.56 1014.6 466.13 1010.02 440.26 1005.47 434.18 1045.03 432.65 1084.57 434.18 1130.2 441.77 1174.32 531.55 1226.05Z'
const SITE = 'public/identity-collected/northern-bc-travel-guides/bc-canada-sunrise-positive-2012.svg'

export default {
  id: 'bc-sunrise-canada-plaque',
  title: 'British Columbia, Canada',
  place: 'British Columbia',
  topic: 'public',
  listings: ['940177156588'],
  kind: 'enamel', enamel: 'printed', metal: 'gold',
  size: [300, 300], mm: 25, sizeFrom: 'ruler', ground: CREAM,
  blurb: 'The province’s sun and mountains on a neat cream square.',
  about: [
    'This is the British Columbia signature as it was used to introduce the province to the rest of the world, with Canada added under a gold rule.',
    'Everything sits on a cream plate inside a thin gold frame, as tidy as a business card.'
  ],
  details: [
    { part: 'Sun', label: 'The rising sun', words: 'White rays cut through a golden half circle as the sun clears the peaks.' },
    { part: 'Mountains', label: 'The mountains', words: 'A blue range of peaks stands on a curve of water.' },
    { part: 'Name', label: 'British Columbia, Canada', words: 'Each word opens with a taller capital, in finely cut roman letters.' }
  ],
  links: [{ label: 'On the BC mark identity', to: { view: 'gallery', logos: 'bc-mark' } }],
  uses: [SITE],
  backing: { pattern: 'stippled', fitting: 'butterfly-clutch' }, backSeen: true,
  cut: 'M6 0H294Q300 0 300 6V294Q300 300 294 300H6Q0 300 0 294V6Q0 0 6 0Z',
  draw(k) {
    // The mark's own box, 38.28 by 42.28, laid over the plate.
    const s = 6.47
    const place = (crop) => ({ crop, x: 26 + (crop[0] - 2.96) * s, y: 12 + (crop[1] - 2.64) * s, w: crop[2] * s, h: crop[3] * s })
    const rays = [[-79, 88], [-66, 84], [-53, 91], [-39, 84], [-25, 92], [-11, 84], [5, 93], [19, 84], [33, 91], [47, 84], [60, 91], [73, 84]]
    const ray = ([turn, long]) => { const at = (r, a) => { const t = (turn + a) * Math.PI / 180; return [149.5 + r * Math.sin(t), 108 - r * Math.cos(t)] }; return k.polygon(at(48, -3.4), at(long, 0), at(48, 3.4)) }
    return [
      k.layer('Ground', k.p(this.cut, CREAM)),
      k.layer('Sun', k.p('M53 108A96.500 96.500 0 0 1 246 108L230 112H70Z', GOLD), k.p('M96 108A53 53 0 0 1 202 108L200 114H98Z', CREAM), k.p(rays.map(ray).join(''), CREAM)),
      k.layer('Mountains', `<g transform="matrix(${[0.03509 * s, 0, 0, -0.035215 * s, 26 - (7.95 + 2.96) * s, 12 + (55.75 - 2.64) * s].map((v) => +v.toFixed(4)).join(' ')})">${k.p(HILLS, BLUE)}</g>`),
      k.layer('Name', k.reuse(SITE, { ...place([2.96, 23.2, 38.28, 21.8]), colours: { '#0019c4': BLUE, '#ffb200': GOLD } })),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 11))
    ]
  }
}
