const RED = '#c4161c'
const BLACK = '#17161a'
const WHITE = '#efe9d8'
const DARK = '#3a2f22'

// The letters round the edge, each on its own bump: degrees clockwise from the top.
const LETTERS = [['C', 299], ['A', 287.500], ['F', 276], ['C', 263.500], ['V', 243], ['A', 230.500], ['N', 215.500], ['C', 199.500], ['O', 182.500], ['U', 167], ['V', 151], ['E', 134.500], ['R', 119], ['1', 105.500], ['9', 94.500], ['8', 81], ['4', 68]]

export default {
  id: 'vancouver-fire-chiefs-1984',
  title: 'Fire chiefs in Vancouver, 1984', place: 'Vancouver',
  topic: 'public',
  listings: ['358154076118'],
  kind: 'enamel', enamel: 'soft', metal: 'brass', when: '1984',
  size: [272, 300], mm: 22, sizeFrom: 'ruler', ground: DARK,
  blurb: 'An orca leaps over a fire service cross, in dark old brass.',
  about: ['The initials CAFC belong to the Canadian Association of Fire Chiefs, and the pin places them in Vancouver in 1984.', 'A red cross with a fire service badge at its heart sits on a rough bronze ground, and an orca curls over the top to say which coast this is.'],
  details: [
    { part: 'Orca', label: 'The orca', words: 'It arches along the top edge, and its tail drops down beside the year.' },
    { part: 'Cross', label: 'The cross', words: 'Four red arms, the old sign of the firefighter, with rays between them.' },
    { part: 'Badge', label: 'The badge', words: 'Crossed speaking trumpets, once used to shout orders at a fire, inside a ring in English and French.' },
    { part: 'Letters', label: 'CAFC Vancouver 1984', words: 'Every letter stands on a bump of its own, so the edge ripples like a rope.' }
  ],
  links: [{ label: 'Vancouver identity', to: { view: 'gallery', logos: 'collected-municipality-vancouver' } }],
  backing: { pattern: 'smooth', fitting: 'butterfly-clutch' }, backSeen: true, backStory: 'The clutch is stamped BALLOU REG’D.',
  cut: 'M48.9 257.7C49.9 259.9 49.3 262.6 49.8 265.0C51.6 272.9 59.1 278.6 67.2 278.1C70.8 277.9 74.9 275.0 77.9 275.3C79.4 277.6 79.2 280.6 80.3 283.1C83.8 291.4 93.6 295.2 101.9 292.1C105.6 290.7 108.7 286.1 112.1 285.7C115.0 287.3 116.2 292.8 119.1 295.4C125.4 301.1 135.4 301.3 141.8 295.7C143.8 293.9 145.0 291.4 147.1 289.8C150.2 290.4 153.1 294.6 156.6 295.9C164.4 298.7 173.5 295.6 177.5 288.3C178.8 286.0 178.9 283.0 180.8 281.2C183.4 281.3 185.6 283.4 188.0 284.2C195.9 286.9 205.1 283.4 208.8 275.9C210.6 272.3 209.6 266.5 211.8 263.9C215.3 262.9 219.4 265.2 223.2 264.7C231.5 263.6 238.0 256.3 237.9 247.9C237.9 245.4 236.6 242.8 237.2 240.2C240.1 238.6 244.0 239.3 247.2 237.9C253.5 235.2 257.6 228.6 257.1 221.7C257.0 219.3 256.0 217.0 255.8 214.5C257.8 211.2 262.9 210.3 265.8 205.1C267.8 201.4 268.3 197.0 267.2 192.9C266.8 191.6 266.2 190.2 266.3 188.8C266.6 185.6 271.6 182.3 271.8 175.4C272.1 166.7 266.9 165.8 265.5 160.6C266.2 158.7 267.7 157.2 268.6 155.4C271.5 150.2 271.3 143.4 268.0 138.4C266.2 135.7 262.8 134.1 261.4 131.2C261.6 129.4 262.4 127.8 262.9 126.1C264.1 121.5 263.2 116.5 260.6 112.5C259.2 110.6 257.0 109.2 256.2 106.9C258.2 104.4 262.1 104.8 263.3 101.4C264.8 97.0 260.2 93.7 257.6 91.1C254.0 87.6 250.0 82.0 245.2 80.4C240.6 78.8 232.4 79.7 228.6 76.9C223.4 73.1 216.4 51.2 210.8 45.2C206.4 40.7 194.3 30.8 188.7 28.2C184.9 26.5 174.6 23.3 172.8 19.7C173.3 14.5 181.0 6.2 176.3 1.6C175.2 0.5 173.7 0.0 172.2 0.0C168.1 -0.0 152.4 3.7 148.3 5.2C146.2 6.0 144.3 7.3 142.4 8.4C138.4 10.8 134.4 14.0 130.0 15.5C125.4 17.1 119.9 16.3 115.1 16.9C109.0 17.8 102.6 19.9 96.8 21.7C88.0 24.5 69.5 36.3 61.2 41.6C56.4 44.7 46.6 57.1 46.6 62.9C46.6 67.0 46.8 71.5 47.6 75.5C47.9 77.0 48.9 78.6 48.9 80.1C48.9 80.9 48.6 81.6 48.1 82.3C46.5 84.5 40.5 92.0 38.2 92.7C36.4 93.3 34.3 92.4 32.5 92.3C26.3 91.8 20.1 94.9 16.8 100.3C12.9 106.6 15.8 111.0 14.3 114.4C13.0 117.7 7.5 119.1 5.5 125.9C4.0 131.2 7.1 137.5 6.3 139.8C5.8 141.1 4.7 142.0 3.8 143.0C1.4 146.0 -0.0 149.8 0.0 153.7C0.1 159.7 4.4 163.4 4.6 166.2C4.8 170.3 -2.8 174.3 1.3 185.0C5.4 195.6 16.5 194.0 18.3 198.9C18.9 200.4 19.7 202.5 19.4 204.1C18.6 208.5 11.6 210.4 12.5 220.4C13.0 226.1 16.3 231.1 21.4 233.8C22.7 234.5 24.6 234.9 25.7 236.0C27.3 237.7 25.8 246.1 31.0 251.8C38.4 259.7 44.7 255.3 48.9 257.7Z',
  draw(k) {
    const M = k.metal
    const [x, y] = [135.500, 162.500]
    const at = (a, r) => [x + r * Math.sin(a * Math.PI / 180), y - r * Math.cos(a * Math.PI / 180)]
    const four = (d) => [0, 90, 180, 270].map((turn) => k.shift(d, { turn, about: [x, y] }))
    const ring = (words, o) => k.arcText(words, { cx: x, cy: y, font: 'arimo-700', fill: M, ...o })
    const orca = 'M53 72C50 60 60 45 78 34C96 22 114 19 130 19L148 8L168 4Q158 13 159 22C186 31 205 47 214 66L221 80C234 80 248 86 253 96C240 92 226 94 220 92L214 98L196 101L212 86C206 72 186 62 154 61.500Z'
    const trumpet = 'M133 156L134.500 132H136.500L138 156Q139 172 144 181H127Q132 172 133 156Z'
    return [
      k.layer('Ground', k.p(this.cut, DARK)),
      k.layer('Rim', k.p(this.cut, 'none', M, 8)),
      k.layer('Rays', k.l([45, 135, 225, 315].flatMap((a) => [-16, -9.500, -3.200, 3.200, 9.500, 16].map((b, i) => {
        const r = i === 0 || i === 5 ? 68 : 75
        return `M${at(a + b, 57).map((v) => v.toFixed(1)).join(' ')}L${at(a + b, r).map((v) => v.toFixed(1)).join(' ')}`
      })).join(''), M, 2.4)),
      k.layer('Cross', four(`M${x - 17} ${y - 44}L${x - 34.500} ${y - 84}L${x} ${y - 69}L${x + 34.500} ${y - 84}L${x + 17} ${y - 44}Z`).map((d) => k.p(d, RED, M, 4))),
      k.layer('Badge',
        k.c(x, y, 50.5, BLACK, M, 3.6), ring('FIRE DEPARTMENT', { r: 40, h: 8.6, at: 3, span: 142 }), ring('SERVICE D’INCENDIE', { r: 48.5, h: 8.6, at: 178, inside: true, span: 164 }), k.c(...at(-83, 44), 1.7, M), k.c(...at(83, 44), 1.7, M),
        k.c(x, y, 36.5, DARK, M, 3),
        [-52, 52, -100, 100, 0].map((a) => k.rot(a, x, y, k.move(0, 8, k.p(trumpet, M, BLACK, 1.6) + k.l('M133.500 146H137.500M132 160H139M128 178.500H143', BLACK, 1.3))))),
      k.layer('Letters', LETTERS.map(([s, a]) => k.arcText(s, { cx: x - 1.500, cy: y - 0.500, r: 128.500, h: 21, at: a, inside: true, font: 'arimo-700', fill: M, stroke: M, strokeWidth: 1.2 }))),
      k.layer('Orca', k.p(orca, BLACK, M, 4.4),
        k.p('M58 76C68 66 76 62 90 60C100 58 106 54 114 54L118 57.500C130 55 142 58 153 64Q154 69 148 69.500C136 70 126 67 118 63C104 70 80 79 58 76Z', WHITE, M, 3),
        k.p('M83 46C90 40 102 38 108 41Q109 46 104 52Q94 55 85 54Q82 50 83 46Z', WHITE, M, 2.6), k.c(79.5, 53.5, 2.6, BLACK, M, 2),
        k.p('M162 60C172 54 172 46 182 45C192 46 195 52 194 58Q184 60 176 57Q168 58 162 60Z', WHITE, M, 2.6))
    ]
  }
}
