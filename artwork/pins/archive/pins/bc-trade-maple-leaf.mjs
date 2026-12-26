const NAVY = '#1d1f5e'
const RED = '#d8202b'
const SUN = '#f3df45'
const SITE = 'public/identity-collected/bc-trade/bc-trade-1991-rebuilt.svg'

export default {
  id: 'bc-trade-maple-leaf',
  title: 'BC Trade',
  place: 'British Columbia',
  topic: 'public',
  listings: ['227272588434'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [256.4, 299.2], mm: 25, sizeFrom: 'usual', ground: '#d6aa51',
  blurb: 'A red maple leaf grows out of a waving British Columbia flag.',
  about: [
    'BC Trade was the province’s trade development corporation, and its pin puts the whole job in one picture. British Columbia’s flag waves in front, with the maple leaf of Canada rising behind it.',
    'The leaf decides the outline of the pin, all points and notches, until it meets the leaning block of the flag.'
  ],
  details: [
    { part: 'Maple leaf', label: 'The maple leaf', words: 'Bright red enamel fills the leaf, and a wide gold edge follows every point.' },
    { part: 'Flag', label: 'The flag', words: 'The flag’s lower edge is cut off straight, so the sun seems to rise from behind the lettering.' },
    { part: 'Name', label: 'BC Trade', words: 'BC is blue and TRADE is red, in strong slab letters. The strokes of TRADE are left open, like a stencil on a crate.' }
  ],
  uses: [SITE],
  backing: { pattern: 'smooth' },
  cut: 'M0.7 299.1C0.4 299.0 0.2 298.7 0.1 298.4C0.0 298.1 2.6 274.7 8.7 219.8C13.4 176.9 17.3 141.4 17.3 141.0C17.3 139.9 17.0 139.6 13.2 136.8C11.4 135.5 9.5 134.0 8.9 133.4C5.4 129.9 5.3 124.4 8.7 120.8C10.5 118.8 12.0 118.1 16.0 117.4C19.8 116.8 20.2 116.6 19.9 115.5C19.9 115.2 17.8 109.5 15.2 102.7C12.7 96.0 10.5 90.0 10.4 89.4C9.1 83.7 13.2 78.3 19.1 78.0C21.3 77.9 20.9 77.8 38.2 82.8C46.7 85.2 53.9 87.2 54.1 87.2C55.2 87.2 55.2 87.1 56.3 78.5C56.8 73.8 57.1 72.0 57.4 71.1C59.3 65.7 65.5 63.2 70.7 65.7C72.4 66.5 72.0 66.2 84.1 77.7C95.1 88.2 95.8 88.8 96.3 88.6C96.8 88.4 96.4 86.7 90.9 65.3C87.8 53.6 85.3 43.5 85.2 42.8C84.4 37.1 89.4 32.0 95.2 32.4C97.1 32.5 97.6 32.7 106.0 36.3C114.4 39.8 114.4 39.8 115.1 39.4C115.4 39.2 120.2 32.5 128.1 21.4C134.9 11.6 140.9 3.3 141.3 2.9C145.8 -1.7 153.8 -0.6 156.7 5.0C157.5 6.5 157.5 6.4 160.8 23.4C162.5 31.7 163.9 38.7 164.1 38.9C164.6 39.7 165.0 39.6 169.4 38.1C185.7 32.4 187.7 31.9 190.6 32.6C196.3 33.8 199.5 39.4 197.6 44.8C197.4 45.5 193.2 52.8 185.7 65.7C172.0 89.3 172.7 88.0 173.4 88.3C173.9 88.4 174.9 87.8 188.1 78.5C195.3 73.4 201.6 69.1 202.2 68.8C207.4 66.4 213.5 68.8 215.5 74.1C216.1 75.7 216.1 77.8 215.6 81.6C214.9 86.4 215.0 87.0 216.3 87.0C216.6 87.0 223.0 85.9 230.6 84.7C245.5 82.1 247.0 81.9 249.1 82.4C255.1 83.8 258.2 90.5 255.2 95.9C254.9 96.5 251.5 101.2 247.7 106.4C240.0 116.7 240.3 116.2 240.3 116.9C240.3 117.5 240.7 117.7 242.7 118.2C249.9 120.3 252.4 128.6 247.3 133.8C246.7 134.3 244.8 135.8 242.9 137.2C238.8 140.2 238.7 140.4 238.4 141.8C238.4 142.1 234.9 177.4 230.7 220.2C226.4 262.9 222.9 298.1 222.8 298.4C222.7 298.6 222.4 299.0 222.2 299.1C221.5 299.4 1.3 299.5 0.7 299.1Z',
  draw(k) {
    const inks = { '#b22c20': RED, '#17447f': NAVY, '#edc445': SUN, '#ffffff': k.metal }
    const piece = (crop, colours, [a, b, c, d, e, f]) => `<g transform="matrix(${a} ${b} ${c} ${d} ${e - 6.2} ${f - 0.7})">${k.reuse(SITE, { crop, x: crop[0], y: crop[1], w: crop[2], h: crop[3], colours })}</g>`
    return [
      k.layer('Ground', k.p(this.cut, k.metal)),
      k.layer('Maple leaf', piece([67, 52, 660, 370], inks, [0.357, 0, 0, 0.348, -4.8, -8.1])),
      k.layer('Flag',
        k.p(k.shift('M47.500 152.200C60.800 149.800 75.500 145.700 85.100 147.100C97.700 148.100 104.500 153.900 102.700 166.500C102.300 168.900 102.300 170.200 104.500 168.900C122.400 158.700 141.700 143.400 157.400 142C169.600 140 180 143.400 183.200 150.500C184.600 153.900 185 155.900 184.600 158.300C184.300 160.400 184.300 161.400 186.400 160.400C204 151.500 221.900 146.400 239.100 145.100', { x: -6.2, y: -0.7 }), 'none', k.metal, 8),
        piece([60, 402, 640, 335], inks, [0.358, 0, 0, 0.340, -3.3, 2.6])),
      k.layer('Name',
        piece([64, 745, 158, 80], { '#111111': NAVY }, [0.366, 0, 0.0531, 0.36, -48.2, -12]),
        piece([224, 745, 380, 80], { '#111111': RED }, [0.397, 0, 0.0576, 0.36, -58.4, -12])),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 7))
    ]
  }
}
