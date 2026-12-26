const ID = 'chetwynd-district-arms'
const [BLACK, WHITE, CREAM, BROWN, GREEN, YELLOW, NAVY, RED, SKY, GREY] = ['#16140f', '#eef0ea', '#dcd8a8', '#7a3324', '#1f9d2c', '#dcb422', '#1c2a6b', '#d8391c', '#5b9ad0', '#a8aa9b']

export default {
  id: ID,
  title: 'District of Chetwynd coat of arms',
  place: 'Chetwynd',
  topic: 'north',
  listings: ['384952311154'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [300, 299], mm: 24, sizeFrom: 'ruler', ground: BLACK,
  blurb: 'Two antlered animals, a steam engine and a truck gather round Chetwynd’s shield.',
  about: ['Chetwynd squeezed its whole coat of arms onto a pin no wider than a quarter.', 'The shield has a blue flame, a stack of gold, a rising sun and a road winding through green fields. An antlered animal rears up on each side. Below them, a steam locomotive waits on the left and a loaded truck on the right, and the ribbon says Success Through Effort.'],
  details: [
    { part: 'Shield', label: 'The shield', words: 'Flame above, fields below, and a grey road running down the middle.' },
    { part: 'Supporters', label: 'The animals', words: 'Their antlers reach right into the corners and give the pin its shape.' },
    { part: 'Locomotive', label: 'Locomotive', words: 'A steam engine seen head on, drawn entirely in gold lines.' },
    { part: 'Truck', label: 'The truck', words: 'An old round-nosed truck with its load stacked high behind the cab.' }
  ],
  links: [
    { label: 'Chetwynd identity', to: { view: 'gallery', logos: 'collected-municipality-chetwynd' } },
    { label: 'Peace River Regional District identity', to: { view: 'gallery', logos: 'collected-regional-district-peace-river' } }
  ],
  backing: { pattern: 'smooth', fitting: 'butterfly-clutch' }, backSeen: true,
  cut: 'M300 164L300 284C299.7 288.2 299.3 292.5 297 295C294.7 297.5 290.3 298.2 286 299L14 299C9.7 298.2 5.3 297.5 3 295C0.7 292.5 0.3 288.2 0 284C-0.5 237.2 -1 190.3 0 168C0.3 160.4 3 156.3 6 150C9 143.7 13.3 136.3 18 130C22.7 123.7 29.7 116.7 34 112C37.8 107.9 41.8 105.3 44 102C46.2 98.7 47 95.2 47 92C47 88.8 46.5 85.9 44 83C41.2 79.7 34.5 75.3 30 72C25.5 68.7 20 66.3 17 63C14 59.7 12 55.7 12 52C12 48.3 14 44.2 17 41C20 37.8 24.8 34.8 30 33C35.2 31.2 42 29.7 48 30C54 30.3 60 32.8 66 35C72 37.2 78.8 42 84 43C89.2 44 92.7 43.5 97 41C101.3 38.5 106 32.3 110 28C114 23.7 117.5 19.2 121 15C124.5 10.8 128 5.5 131 3C133.6 0.8 136 -0.2 139 0C142 0.2 145.2 2 149 4C153.2 6.2 158.8 9.5 164 13C169.2 16.5 174.7 22.3 180 25C185.3 27.7 190.3 29.5 196 29C201.7 28.5 207.7 23.7 214 22C220.3 20.3 228 19.3 234 19C240 18.7 245.3 18.5 250 20C254.7 21.5 259 24.7 262 28C265 31.3 267.7 35.8 268 40C268.3 44.2 266.7 49.3 264 53C261.3 56.7 254.8 58.8 252 62C249.2 65.2 247.3 68.3 247 72C246.7 75.7 247.9 79.5 250 84C252.2 88.7 257 94.3 260 100C263 105.7 265.3 111.7 268 118C270.7 124.3 273.2 133.2 276 138C278.6 142.4 281.8 144.5 285 147C288.2 149.5 292.5 150.2 295 153C297.5 155.8 298.8 159.9 300 164Z',
  draw(k) {
    const part = (name, colour, ...line) => k.p(k.traced(ID, name), colour, ...line)
    const lines = (name, width = 2.200) => k.l(k.traced(ID, name), k.metal, width)
    const word = (words, x, y, h, w) => k.text(words, { x, y, h, w, font: 'cinzel-700', align: 'left', fill: k.struck, stroke: k.struck, strokeWidth: 0.8 })
    return [
      k.layer('Ground', k.p(this.cut, BLACK)),
      k.layer('Supporters', part('elk', BROWN), lines('elklines'), part('moose', BROWN), lines('mooselines')),
      k.layer('Plate', part('white', WHITE, k.metal, 2.600)),
      k.layer('Locomotive', part('loco', BLACK), k.c(45, 158, 19.500, 'none', k.metal, 2.400), k.c(45, 158, 13, 'none', k.metal, 2.200), k.c(45, 158, 6, k.metal), k.c(45, 158, 2.600, BLACK),
        k.l('M37 137V130H54V137M40 130V126H51V130M19 172H27M63 172H74M16 180H74M22 187H68M22 187L15 207M31 187L27 209M40 187L38 211M50 187L51 212M59 187L63 210M68 187L74 206M66 146L74 152V172', k.metal, 2.200)),
      k.layer('Truck', k.repeat(4, (row) => k.repeat(6, (i) => k.c(217 + i * 8 + (row % 2) * 4, 131 + row * 7, 3, BROWN, k.metal, 1.600))), part('cab', GREY, k.metal, 2.200), part('screen', BROWN, k.metal, 1.800), part('hood', GREY, k.metal, 2.200), k.l('M258 170V192M252 176V188M264 176V188', k.metal, 1.600), part('bumper', GREY, k.metal, 2)),
      k.layer('Trees', part('trees', GREEN, k.metal, 1.600)),
      k.layer('Shield', k.p('M117 84A29 30 0 0 1 175 84Z', k.metal), k.repeat(13, (i) => k.rot(-84 + i * 14, 146, 84, k.l('M146 65V56.500', k.struck, 2))),
        part('shield', CREAM, k.metal, 2.600), part('yellow', YELLOW, k.metal, 1.600), part('navy', NAVY), part('red', RED), part('green', GREEN), part('road', GREY, k.metal, 1.800), k.l('M146 77V128', k.metal, 2.200),
        part('flame', NAVY, k.metal, 1.600), part('flamein', BLACK, k.metal, 1.200), part('drum', k.metal), k.l(k.traced(ID, 'drumlines'), k.struck, 1.800)),
      k.layer('Ribbon', part('point', WHITE, k.metal, 2), part('folds', CREAM, k.metal, 2), part('ribbon', SKY, k.metal, 2.400), k.pathText('SUCCESS THROUGH EFFORT', { along: 'M90 206C112 212 130 197 152 197S194 206 206 203', h: 9.500, fit: true, font: 'archivo-narrow-700', fill: k.metal, stroke: k.metal, strokeWidth: 0.4 })),
      k.layer('Name', word('DISTRICT', 62, 240, 17, 134), word('OF', 206, 240, 17, 38), word('C', 17, 276, 27, 22), word('HETWYN', 42, 276, 20, 130), word('D', 175, 276, 27, 26), word(',', 204, 276, 24), word('B.', 214, 276, 27, 33), word('C.', 251, 276, 27, 30)),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 8))
    ]
  }
}
