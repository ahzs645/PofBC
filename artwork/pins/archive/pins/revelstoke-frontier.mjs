const ID = 'revelstoke-frontier'
const BROWN = '#64211a'
const BLUE = '#1c2a94'
const YELLOW = '#e2da4e'
const SKIN = '#a8674b'
const WHITE = '#f0f1f7'
const FEATHER = '#cfd08c'
const PINK = '#b98c80'
const BLACK = '#2a2019'

export default {
  id: ID,
  title: 'The Frontier, Revelstoke', place: 'Revelstoke', topic: 'towns',
  listings: ['325664548384'],
  kind: 'enamel', enamel: 'hard', metal: 'gold',
  size: [206, 300], mm: 16.500, sizeFrom: 'ruler', ground: BLUE,
  blurb: 'A cowboy in an enormous feathered hat holds up a tattered sign.',
  about: [
    'The Frontier in Revelstoke is known to travellers on the Trans-Canada Highway, and its pin sends out a cowboy to wave them in.',
    'He tips a huge brown hat over his nose, tucks his thumbs near a big belt buckle and carries a weathered white signboard with nicks along every edge.'
  ],
  details: [
    { part: 'Hat', label: 'The hat', words: 'The crown splits in two over a cluster of curls, with a long striped feather at the back.' },
    { part: 'Clothes', label: 'Vest and jeans', words: 'A blue vest over a yellow shirt, with stitched pockets on the jeans.' },
    { part: 'Sign', label: 'The sign', words: 'Gold letters give the name and the town.' },
    { part: 'Boots', label: 'The boots', words: 'Tall brown riding boots with a pale spur at each ankle.' }
  ],
  links: [{ label: 'Revelstoke identity', to: { view: 'gallery', logos: 'collected-municipality-revelstoke' } }],
  backing: { pattern: 'waffle', fitting: 'butterfly-clutch' }, backSeen: true,
  cut: 'M1 6C1 0 5 -1 8 2L25 13C29 14 32 8 37 5C44 0 50 -1 55 3C63 8 68 18 71 32C73 41 82 41 88 45L102 57C105 61 104 65 101 69L88 91C86 95 85 98 86 100C95 102 101 110 107 121C112 124 116 121 121 119.500C127 118 134 123 141 122.500C157 124 180 128 201 128Q206 128.500 206 133V152L204 159L205.500 208Q205 213 200 212.500C185 211 150 216 118 214C108 212 98 212 93 216C89 219 91 240 89 252C88 262 84 270 83 279C88 284 95 286 95 291C95 297 88 299 80 299C71 300 62 300 59 295C57 289 55 282 51 279C45 277 40 281 37 286C34 292 30 294.500 22 295H6C0 295 -1 289 2 285C5 280 10 280 9 275C6 268 3 262 5 256C8 251 12 250 12 243L12 198C10 190 4 186 5 178C6 172 12 169 13 162C12 146 13 124 17 108C12 102 12 97 14 94C10 90 6 84 7 77C9 66 15 58 20 50C17 43 11 37 7 28C3 20 1 14 1 6Z',
  draw(k) {
    const M = k.metal
    const t = (name) => k.traced(ID, name)
    const letters = { font: 'arimo-700', fill: M, stroke: M, strokeWidth: 0.7 }
    const ring = (x, y) => k.c(x, y, 2.600, BROWN, M, 1.500)
    return [
      k.layer('Ground', k.p(this.cut, M)),
      k.layer('Sign', k.p('M103 131L112 130.500L113 134L115 130L148 129L170 131.500H191L192 135.500L194 131.500L201 132V150L197 153L201 156L200 207.500L175 207L173.500 203L171.500 207.500L151 208.500L148 199L145 208.500L117 207.500L114 203.500L111 207.500L97 208C94 196 97 180 98 162L103 149Z', WHITE),
        k.text('THE', { x: 149, y: 156.500, h: 15, w: 37, ...letters }), k.text('FRONTIER', { x: 146, y: 177, h: 15, w: 91, ...letters }), k.text('REVELSTOKE', { x: 148, y: 194.500, h: 13, w: 93, ...letters })),
      k.layer('Hat', k.p('M32.500 18C33 12 42 9 49 7.500C58 13 66 24 69.500 36L64 40L60 51C56 45 52 41.500 47 37.500L48 28C42 26 36 25 32.500 18Z', BROWN), k.p('M12 78C13 68 18 58 25 51C31 45.500 38 43 44 44.500C50 48 55 53 58 58C51 57.500 47 61 45.500 69.500C38 70 32 70 28.500 73C28 78 25 81 24 87C19 85 14 82 12 78Z', BROWN), k.p('M62.500 57L70 43C80 45 90 52 98.500 60.500C95 69 89 79 81.500 87C82 80 79.500 75 74.500 73C75 65 70 59 62.500 57Z', BROWN), k.p('M12.500 86C17 88 21 89 24.500 91L21 97L14 96Z', BROWN),
        k.p('M5 6C10 9 13 12 16.500 14.500L12 27C7 20 5 14 5 6ZM12 30L19 21L22 26L21 41ZM22.500 44L25 37L27 41L24.500 46Z', FEATHER), k.p('M17.500 17L24 21.500L23 25ZM25 28L28 27L30 33L28 37ZM35 30L41 30.500L42.500 37.500L36 38Z', BROWN),
        k.c(53.500, 65, 4, PINK), k.c(67, 65.500, 3.800, WHITE), k.e(55, 75, 4, 3.200, WHITE), k.e(64.200, 77.500, 2.300, 4, WHITE), k.e(38, 79, 7, 4.500, PINK), k.e(47.500, 83.500, 3.500, 2.200, PINK), k.e(57, 85, 3.500, 3, PINK), k.e(67, 86, 3.200, 3, PINK), k.e(75, 80, 2.800, 3, PINK),
        k.l('M46 69C44 62 50 58 55 59.500Q60 61 60.500 66C61 60 70 57 73.500 63Q75.500 69 72.500 73M60.500 66Q55 69 47 70M60.500 66L59.500 73Q53 69 49 73Q47 78 52 81Q58 81 60 75M61 72Q68 69 69 77Q69 84 64 84Q59 82 59.500 75M45.500 72Q35 70 30 76Q29 84 36 86Q44 86 47 79M53 83Q52 90 57 91Q62 90 61 84M70 84Q74 87 79 83Q81 77 76 75Q71 75 71 80', k.struck, 1.300)),
      k.layer('Face', k.p('M22.500 104L39 101C39 111 45 121.500 54 123.500C64 123 70 114 71.500 105L78 108C80.500 117 79 126 76 134L74 148C67 143 62 137 55 133.500C46 131 38 127 33 121C27 114 23 111 22.500 104Z', BROWN), k.p('M41 100C45 100 48 102 52 107.500C56 103 62 102 69 102.500C69.500 109 67 116 61 120C54 122 46.500 119 42.500 112C40.500 107 40.500 103 41 100Z', SKIN), k.p('M46 100L59 102L52 106Z', BLACK), k.c(53.300, 115.500, 1.600, M),
        [[31, 106], [33, 116], [47, 125.500], [58, 130.500], [67.500, 124], [75, 117], [70, 135], [72, 109]].map(([x, y]) => ring(x, y)), k.p('M25.500 95.500C32 91.500 40 89.500 47 91.500C55 94 62 95.500 68 97.500C73 100 77 99.500 80 100.500C70 102 60 101 52 98C43 94.500 34 93.500 25.500 95.500Z', WHITE)),
      k.layer('Clothes', k.p(t('blue'), BLUE), k.p(t('yellow'), YELLOW), k.p('M80 187.500C84 185.500 90 186 93 189L91 199C86 202 81 199 78 194Z', SKIN),
        k.p('M10 181L30 184.500L29 191L14 190ZM33 189.500L41.500 193.500L43 199.500L34 196.500ZM51 197L57.500 197.500V203.500H52ZM66 199L72 200L71 205L65.500 206Z', BROWN)),
      k.layer('Boots', k.p('M12 262C16 262 20 260 23 258L22 275L13 276ZM26 259L34 254.500L33.500 261L25.500 262ZM5.500 286L12 281L21 283L31 281L30 288L7 289ZM58.500 256L64 252L71 258L79.500 254.500L78 265L70 270L59 264ZM70 274L78 270L77.500 279H71ZM61 285L68 281L77 284L86 289L61 290.500Z', BROWN), k.p('M30 267L36 266L37 270L32 271ZM60 272L66 270L66 276L61 276Z', FEATHER))
    ]
  }
}
