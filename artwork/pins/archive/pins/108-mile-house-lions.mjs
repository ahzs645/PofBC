const [RED, BLACK, WHITE, AMBER] = ['#cf1520', '#17140f', '#f1f0ea', '#b96a27']
const ONE = 'M53.500 14.500Q66 12 70.500 3H86V86H102.500V103H55.500V88H71.500V34H53.500Z'

export default {
  id: '108-mile-house-lions',
  title: '108 Mile House Lions, Cariboo Playground',
  place: '108 Mile House',
  topic: 'north',
  listings: ['366893823941'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [300, 174], mm: 30, sizeFrom: 'usual', ground: BLACK,
  blurb: 'A giant 108 with the Lions emblem inside the zero.',
  about: ['108 Mile House takes its name from its distance along the old Cariboo wagon road, so its Lions Club made the number the whole pin.', 'The zero does double duty as a frame: B.C. Canada runs around it, and the Lions emblem sits in the middle. The club calls the area the Cariboo Playground.'],
  details: [
    { part: 'Number', label: 'The number', words: 'The white figures stand up above the pin’s red panel like a sign on a hill.' },
    { part: 'Emblem', label: 'The Lions emblem', words: 'A gold L on red, ringed by a wheel of amber enamel.' },
    { part: 'Playground', label: 'Cariboo Playground', words: 'The slogan curves across the red.' },
    { part: 'Lions Club', label: 'Lions Club', words: 'The club’s name fills the black crescent at the foot.' }
  ],
  links: [{ label: 'Cariboo Regional District identity', to: { view: 'gallery', logos: 'collected-regional-district-cariboo' } }],
  backing: { pattern: 'stippled', fitting: 'bar-pin' }, backSeen: true,
  cut: 'M137.0 173.9C131.9 173.8 130.0 173.7 123.8 173.3C63.1 169.5 10.0 152.6 1.3 134.2C0.1 131.7 -0.2 129.5 0.4 128.0C4.5 118.3 20.9 110.2 49.2 103.9C53.5 103.0 53.0 104.3 53.0 94.7C53.0 86.9 53.0 86.7 53.3 86.5C53.5 86.3 53.7 86.2 61.0 86.2C68.3 86.2 68.5 86.2 68.8 86.0C69.1 85.6 69.1 37.1 68.8 36.8C68.5 36.5 68.3 36.5 60.0 36.5C51.7 36.5 51.5 36.5 51.2 36.2C51.0 36.0 50.8 13.1 51.1 12.6C51.3 12.3 51.6 12.2 57.0 10.2C62.6 8.2 61.6 8.8 65.5 4.4C67.3 2.3 68.9 0.6 69.1 0.5C69.7 0.2 87.9 0.3 88.2 0.6C88.5 0.9 88.5 1.0 88.5 9.6C88.5 18.2 88.5 18.4 88.8 18.6C89.1 18.9 112.8 19.0 113.3 18.7C113.5 18.6 114.1 18.0 114.8 17.2C135.6 -5.8 172.4 -5.8 193.2 17.2C193.9 18.0 194.5 18.6 194.7 18.7C194.9 18.8 197.9 18.9 207.5 18.9C222.1 18.9 220.4 19.1 221.1 17.2C224.5 8.4 233.8 2.7 243.2 3.5C262.0 5.1 270.3 27.7 257.0 41.1C254.9 43.2 255.0 42.9 255.0 44.8C255.0 46.6 254.9 46.5 257.0 47.4C278.5 57.3 279.0 87.6 258.0 98.6C255.9 99.7 255.9 99.7 258.4 100.1C280.6 103.1 296.5 112.7 299.7 124.8C301.2 130.8 295.3 138.9 284.0 146.1C266.4 157.4 236.9 166.3 202.8 170.8C182.4 173.5 164.2 174.3 137.0 173.9Z',
  draw(k) {
    const thin = { font: 'jost-500', fill: k.metal, stroke: k.metal, strokeWidth: 0.5 }
    const spokes = k.repeat(8, (i) => k.rot(i * 45, 154, 52.500, k.l('M154 22V36', k.metal, 2.600)))
    const petals = k.repeat(24, (i) => k.rot(i * 15, 154, 52.500, k.l('M154 39.500V34.500', k.struck, 1.300)))
    return [
      k.layer('Ground', k.p(this.cut, BLACK)),
      k.layer('Panel', k.p('M86 19H235V60H270V99.500Q290 104 298 117Q226 145 150 144Q80 145 2 121Q14 109 54 102L86 100Z', RED), k.l('M4 119Q80 145 150 144Q226 145 296 116', k.metal, 3)),
      k.layer('Number', k.p(ONE, WHITE, k.metal, 5), k.p(ONE, WHITE), k.c(154, 52.500, 51, WHITE, k.metal, 3),
        k.p(k.ellipse(241.500, 25, 20.500) + k.ellipse(245, 73, 27), WHITE, k.metal, 6), k.p(k.ellipse(241.500, 25, 20.500) + k.ellipse(245, 73, 27), WHITE), k.p('M232 38H252V54H232Z', WHITE),
        k.c(241.500, 26, 10.500, AMBER, k.metal, 2.600), k.c(245, 73, 16.500, AMBER, k.metal, 2.600), k.l('M239.500 64H250L243.500 71Q250.500 71 250.500 76Q250 81.500 240 80.500', k.struck, 2)),
      k.layer('Emblem', k.c(154, 52.500, 30, AMBER, k.metal, 2.600), spokes,
        k.p('M154 78Q147 71 141 70Q138 62 133 54Q138 46 139 37Q148 36 154 31Q160 36 169 37Q170 46 176 54Q170 62 167 70Q161 71 154 78Z', k.metal), petals,
        k.c(154, 52.500, 11.500, RED, k.metal, 2.600), k.text('L', { x: 154.500, y: 60, h: 15, font: 'rokkitt-800', fill: k.metal })),
      k.layer('Province', k.arcText('B.C.', { ...thin, cx: 154, cy: 52.500, r: 34.500, h: 11.500, at: -1, track: 0.12 }), k.arcText('CANADA', { ...thin, cx: 154, cy: 52.500, r: 47, h: 11, at: 181, inside: true, span: 98 })),
      k.layer('Playground', k.pathText('CARIBOO', { ...thin, along: 'M39 123Q80 134.500 122 136', h: 13, fit: true }), k.pathText('PLAYGROUND', { ...thin, along: 'M147 135.500Q210 133 268 116', h: 13, fit: true })),
      k.layer('Lions Club', k.pathText('LIONS', { ...thin, along: 'M61 161.500Q100 167.500 148 168', h: 18, fit: true }), k.pathText('CLUB', { ...thin, along: 'M180 166.500Q220 163 258 154', h: 18, fit: true })),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 6))
    ]
  }
}
