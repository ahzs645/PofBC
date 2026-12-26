const ID = 'chetwynd-lions-lumberjack'
const [MAROON, NAVY, SKIN, AMBER, BLACK, GREY] = ['#7a1420', '#232c52', '#b8836a', '#b96a27', '#141316', '#7f949c']

export default {
  id: ID,
  title: 'Chetwynd Lions lumberjack',
  place: 'Chetwynd',
  topic: 'north',
  listings: ['187833414589'],
  kind: 'enamel', enamel: 'hard', metal: 'gold',
  size: [166, 300], mm: 23, sizeFrom: 'ruler', ground: BLACK,
  blurb: 'A bearded lumberjack with a golden axe stands astride the Lions emblem.',
  about: ['The Lions Club of Chetwynd took the town’s lumberjack and made him tall.', 'He stands with one hand on his hip and a golden axe in the other, in a maroon shirt, blue jeans and laced boots. The Lions emblem fills the space between his feet.'],
  details: [
    { part: 'Lumberjack', label: 'The lumberjack', words: 'Rolled sleeves, a proper beard and a good belt buckle.' },
    { part: 'Axe', label: 'The axe', words: 'The whole axe is polished metal, and its handle sticks out past his hip.' },
    { part: 'Emblem', label: 'The Lions emblem', words: 'A gold L on dark blue, set in glowing amber.' },
    { part: 'Name', label: 'Chetwynd Lions Club', words: 'Fine gold lettering on a black block.' }
  ],
  links: [{ label: 'Chetwynd identity', to: { view: 'gallery', logos: 'collected-municipality-chetwynd' } }],
  backing: { pattern: 'stippled', fitting: 'bar-pin' }, backSeen: true,
  cut: 'M102 31L112 40C117.3 42.3 122.7 44.7 126 48C129.3 51.3 130.7 56 132 60C133.3 64 133.7 68 134 72C134.5 79 135 86 134 92C133 98 130.5 103 128 108L125 120L152 162L151 168L144 172L138 164L129 166C129.6 172.7 130.2 179.3 131 185C131.8 190.7 133 194 134 200C135 206.2 135.3 216.8 137 222C138.4 226.3 141.2 228.7 144 231C146.7 229.2 149.3 227.5 152 228C154.7 228.5 158.7 231.8 160 234C161.3 236.2 160.7 238.6 160 241L166 242L166 300L0 300L0 240L9 238C8.8 233.5 8.5 229 10 226C11.5 223 15 220.8 18 220C21 219.2 24.5 220.1 28 221C29.8 217.8 31.5 214.6 33 210C34.7 204.8 35.8 197.5 38 190C40.2 182.5 43.3 174.2 46 165C48.7 155.8 51.7 142.8 54 135C56.1 128.1 58 123 60 118C57 115 54 112 50 108C45.3 103.3 36.8 95 32 90C27.5 85.3 24.2 81.7 21 78C24.2 71.8 27.5 65.5 30 62C31.8 59.5 33.9 58.2 36 57C40.2 52.2 44.3 47.3 50 44C55.7 40.7 62.8 38.8 70 37L75 31C72.2 23.8 69.5 16.7 70 12C70.5 7.3 75 5 78 3C81 1 84.7 0 88 0C91.3 0 95.2 1 98 3C100.8 5 103.5 8.5 105 12C106.5 15.5 107.5 20.8 107 24C106.5 27.2 104.2 29.1 102 31Z',
  draw(k) {
    const part = (name, colour, width = 2.600) => k.p(k.traced(ID, name), colour, k.metal, width)
    const lines = (name, width = 1.800) => k.l(k.traced(ID, name), k.metal, width)
    const word = (words, x, y, w) => k.text(words, { x, y, h: 13.500, w, align: 'left', font: 'jost-400', fill: k.metal, stroke: k.metal, strokeWidth: 0.7 })
    return [
      k.layer('Ground', k.p(this.cut, BLACK)),
      k.layer('Amber', part('between', AMBER), part('gap', AMBER)),
      k.layer('Lumberjack', part('jeans', NAVY), part('boots', BLACK), lines('laces'), part('arms', SKIN), part('neck', SKIN), part('vest', GREY, 1.800), part('shirt', MAROON), part('cuffs', MAROON, 2), lines('collar', 2),
        k.p(k.rect(36, 9, 1, 73, 101), k.metal), k.l('M78 103V108M82 103V108M103 103V108M86 103H97V108H86Z', k.struck, 1.800), k.e(88, 20, 17.500, 19.500, BLACK, k.metal, 2), part('face', SKIN, 1.800), k.p(k.traced(ID, 'lips'), SKIN),
        k.l('M81 17H85M91 17H95M88 17V24H91', k.metal, 1.600)),
      k.layer('Axe', k.p(k.traced(ID, 'axe'), k.metal, BLACK, 1)),
      k.layer('Hands', part('hands', SKIN, 2), lines('knuckles', 1.600)),
      k.layer('Emblem', k.p(k.traced(ID, 'crest'), k.metal), k.repeat(20, (i) => k.rot(i * 18, 86, 208.500, k.l('M86 194V190.500', k.struck, 1.400))), k.c(86, 208.500, 12, NAVY, k.struck, 1.600), k.text('L', { x: 86.500, y: 215, h: 13, font: 'rokkitt-800', fill: k.metal })),
      k.layer('Name', k.p('M0 241H166', 'none', k.metal, 2.600), word('CHETWYND', 14, 258, 137), word('LIONS CLUB', 14, 275.500, 137), word('B.C.', 14, 293, 40), word('CANADA', 76, 293, 76)),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 5))
    ]
  }
}
