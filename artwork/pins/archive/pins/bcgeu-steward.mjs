const WHITE = '#e6e9ee'
const BLUE = '#1f4f92'
// The five figures' heads and shoulders joined into one flower.
const FLOWER = 'M87.65 69.47L121.36 44.04Q124.49 41.53 121.98 37.15A14.41 14.41 0 1 1 137.02 37.15Q134.51 41.53 137.64 44.04L171.35 69.47 172.97 78.11L181.75 77.03L216.35 101.22Q219.7 103.42 223.1 99.69A14.41 14.41 0 1 1 227.74 113.98Q222.8 112.96 221.38 116.71L207.61 156.62 199.89 160.84L203.63 168.85L191.32 209.23Q190.26 213.1 194.86 215.17A14.41 14.41 0 1 1 182.7 224.01Q182.15 218.99 178.14 218.8L135.93 218.04 129.53 212L123.07 218.04L80.86 218.8Q76.85 218.99 76.3 224.01A14.41 14.41 0 1 1 64.14 215.17Q68.74 213.1 67.68 209.23L55.37 168.85 59.13 160.9L51.39 156.62L37.62 116.71Q36.2 112.96 31.26 113.98A14.41 14.41 0 1 1 35.9 99.69Q39.3 103.42 42.65 101.22L77.25 77.03 85.98 78.15Z'

export default {
  id: 'bcgeu-steward',
  title: 'BCGEU steward',
  place: 'British Columbia',
  topic: 'public',
  listings: ['298474763326'],
  kind: 'enamel', enamel: 'hard', metal: 'gold',
  size: [264.8, 299.8], mm: 17, sizeFrom: 'ruler', ground: WHITE,
  blurb: 'The union’s dogwood of people, cut to shape and standing on a steward’s bar.',
  about: [
    'Here the union’s ring of five people stops being a drawing and becomes the pin itself. Five round heads stick out as the tips of a white dogwood.',
    'The flower stands on a blue bar that says STEWARD, the member who speaks up for the others at work. A slot cut through the metal separates the two.'
  ],
  details: [
    { part: 'Dogwood', label: 'The dogwood of people', words: 'Short gold lines reach in from the edge and mark where one person’s arm ends and the next begins.' },
    { part: 'Middle', label: 'The gold middle', words: 'A plain disc of polished gold, as in the union’s printed badges.' },
    { part: 'Steward', label: 'Steward', words: 'The title is raised in gold on a deep blue bar.' }
  ],
  links: [],
  backing: { pattern: 'stippled', fitting: 'butterfly-clutch', text: [{ lines: ['SEIU'], x: 0, y: -0.2, style: 'sunk' }] }, backSeen: true,
  cut: 'M39.3 299.7C39.0 299.3 39.0 299.1 39.0 274.6L39.0 249.8L39.4 249.4L39.8 249.0L44.4 249.0C50.4 249.0 50.3 249.1 47.9 246.7C41.6 240.0 39.5 230.4 42.4 221.8C44.7 214.8 49.6 209.5 56.5 206.5C58.1 205.8 58.3 205.7 58.3 205.3C58.3 205.0 56.1 197.5 53.2 188.0C47.7 169.7 47.7 169.7 48.0 167.5C48.3 165.4 48.3 165.5 47.1 164.1C46.4 163.4 45.7 162.5 45.4 161.9C44.9 161.2 35.8 135.2 33.3 127.8C33.0 126.8 32.8 126.8 30.7 127.2C23.4 128.9 16.4 127.5 10.4 123.3C1.6 117.1 -2.2 105.5 1.3 95.2C4.5 85.3 13.6 78.6 23.8 78.2C32.0 77.9 39.0 81.1 44.5 87.6C45.1 88.3 45.2 88.4 45.6 88.3C45.8 88.2 52.2 83.8 59.8 78.5C67.4 73.2 74.1 68.5 74.7 68.2C75.8 67.5 78.0 66.7 78.9 66.7C80.1 66.7 80.4 66.4 81.3 64.8C82.4 62.5 83.0 62.0 97.6 51.1C105.0 45.5 111.3 40.7 111.6 40.4C112.3 39.8 112.3 39.6 111.6 38.4C103.6 25.3 108.1 9.3 121.5 2.5C127.3 -0.4 134.9 -0.8 141.1 1.5C156.0 7.0 162.0 25.0 153.4 38.4C152.7 39.5 152.7 39.8 153.4 40.4C153.7 40.7 160.0 45.5 167.4 51.1C182.0 62.0 182.6 62.5 183.7 64.8C184.6 66.4 184.7 66.5 186.4 66.7C188.9 67.0 187.8 66.3 205.1 78.5C212.8 83.8 219.2 88.2 219.4 88.3C219.9 88.4 220.0 88.3 221.4 86.6C224.7 82.7 230.2 79.5 235.5 78.6C238.2 78.1 243.0 78.1 245.5 78.7C260.1 82.1 268.4 96.9 263.6 111.1C259.6 123.3 247.1 130.1 234.3 127.2C232.2 126.8 232.0 126.8 231.7 127.8C229.2 135.3 220.1 161.2 219.6 161.9C219.3 162.5 218.6 163.4 217.9 164.1C216.7 165.5 216.7 165.4 217.0 167.5C217.3 169.7 217.3 169.7 211.8 188.0C208.8 197.6 206.7 205.0 206.7 205.3C206.7 205.7 206.9 205.8 208.5 206.5C224.8 213.6 229.1 234.0 217.1 246.7C214.8 249.1 214.6 249.0 220.4 249.0C225.1 249.0 225.4 249.1 225.8 249.9C226.2 250.8 226.1 299.3 225.7 299.7C225.3 300.0 225.1 300.0 132.5 300.0C39.9 300.0 39.7 300.0 39.3 299.7Z',
  openings: ['M99 227Q96 227 97 229.500L101 241.500Q102 244 104.500 244H160.500Q163 244 164 241.500L168 229.500Q169 227 166 227Z'],
  draw(k) {
    const arm = 'M-33 -54L-20.200 -36.600M33 -54L20.200 -36.600'
    return [
      k.layer('Ground', k.p(this.cut, k.metal)),
      k.layer('Dogwood', k.p(k.shift(FLOWER, { x: 3, y: 0 }), WHITE, k.metal, 3), k.l([0, 72, 144, 216, 288].map((turn) => k.shift(arm, { turn, scale: 1.253, x: 132.5, y: 138 })).join(''), k.metal, 6)),
      k.layer('Middle', k.c(132.5, 138, 30.500, k.metal), k.c(132.5, 138, 2, k.struck)),
      k.layer('Bar', k.p(k.rect(176, 36, 1, 44.5, 257.5), BLUE)),
      k.layer('Steward', k.text('STEWARD', { x: 132.5, y: 287, h: 21, w: 138, font: 'arimo-700', fill: k.metal })),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 7), k.p(this.openings[0], 'none', k.metal, 5))
    ]
  }
}
