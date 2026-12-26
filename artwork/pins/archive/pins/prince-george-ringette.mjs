const [NAVY, RED, WHITE, BLACK] = ['#1f2468', '#ad2226', '#dfe1ea', '#17151c']

export default {
  id: 'prince-george-ringette',
  title: 'Prince George Ringette',
  place: 'Prince George',
  topic: 'prince-george',
  listings: ['336892534051'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [155, 278], mm: 15, sizeFrom: 'usual', ground: NAVY,
  blurb: 'Mr. PG laces up and stabs at the ring in front of a blue map of British Columbia.',
  about: ['Ringette is a fast Canadian skating game played with a straight stick and a hollow rubber ring instead of a puck.', 'The Prince George Ringette Association put the city’s mascot in full red gear and a striped helmet, then sent him out across the map of the province.'],
  details: [
    { part: 'Mr. PG', label: 'Mr. PG', words: 'He leans on the stick with his weight over his skates, grinning under the helmet.' },
    { part: 'Stick', label: 'Stick and ring', words: 'The stick has no blade. Its tip drops into the middle of the ring to stop it and carry it.' },
    { part: 'British Columbia', label: 'The province', words: 'The blue is the shape of British Columbia, squared off at the bottom to make room for the name.' }
  ],
  links: [{ label: 'Prince George identity', to: { view: 'gallery', logos: 'collected-municipality-prince-george' } }],
  cut: 'M108 0Q134 1 140 24L143 47Q143 53 131 53Q124 61 119 68L120 84L114 111H132Q137 111 137 116V194L149 218L155 272Q155 278 150 278H34Q29 278 29 273V232L18 222Q12 180 16 158L3 127L0 106Q3 96 18 97L36 101L42 95L28 63Q29 56 55 49L82 43Q78 20 86 9Q95 0 108 0Z',
  draw(k) {
    const m = k.metal
    const red = (d) => k.p(d, RED, m, 2.800)
    const letter = (word, x, y) => k.rot(11, x, y - 13, k.text(word, { x, y, h: 25, w: 20, font: 'archivo-black-400', fill: WHITE, stroke: m, strokeWidth: 5 }) + k.text(word, { x, y, h: 25, w: 20, font: 'archivo-black-400', fill: WHITE }))
    return [
      k.layer('Ground', k.p(this.cut, m)),
      k.layer('British Columbia', k.p('M9 109L50 110V118H131V196L143 221L148 246L145 272H36V229L24 219Q18 180 22 158L19 140L11 135Z', NAVY)),
      k.layer('Mr. PG',
        red('M80 61L117 82L101 146L56 134L68 96Z'), red('M80 60L72 92L52 98L58 72Z'), red('M80 48L98 60L114 62L118 82L80 62Z'),
        red('M31 63L78 49L81 61L48 69Z'), red('M31 64L48 69L62 99L50 106Z'), k.p('M48 70L67 65L61 86Z', WHITE, m, 2.400), red('M52 116L58 128L56 134L50 124Z'),
        letter('P', 92, 101), letter('G', 84, 138),
        red('M58 134L74 138L73 180L60 212L50 206L62 176L63 160Z'), red('M105 118L117 122L111 162L98 160Z'), red('M96 184L109 190L96 226L85 221Z'),
        k.p('M48 208L68 215L69 224L64 229L42 218Z', BLACK, m, 2.600), k.l('M39 216L41 223L66 233L70 229M48 220L46 224M58 225L56 229', m, 2.400), k.p('M84 224L105 231L105 240L98 243L76 233Z', BLACK, m, 2.600), k.l('M70 232L73 238L95 247L99 242M82 236L80 240M91 240L89 244', m, 2.400),
        k.p('M85 25Q84 45 92 54Q104 62 116 58Q128 55 132 44Q112 30 85 25Z', WHITE, m, 2.800), k.l('M89 30Q86 27 88 24M100 34Q106 32 106 38M116 41Q121 42 119 47M94 45Q94 52 102 54Q112 55 118 50M108 42Q114 44 110 48', m, 2.200),
        k.p('M84 25Q87 5 108 4Q130 6 135 26L139 46L130 44Q112 30 84 25Z', RED, m, 2.800), k.p('M94 23Q98 12 106 9L102 25Z', WHITE, m, 2), k.p('M108 28Q110 16 114 11Q122 16 122 33Z', WHITE, m, 2), k.p('M127 35Q129 24 127 18Q134 28 133 40Z', WHITE, m, 2)),
      k.layer('Stick', k.l('M63 118L137 229', m, 8), k.l('M63 118L137 229', WHITE, 3.200), k.e(138, 230, 11.500, 6.500, NAVY, m, 6.500), k.e(138, 230, 11.500, 6.500, 'none', WHITE, 2),
        k.p('M54 106L64 101L70 114L66 124L58 121Z', WHITE, m, 2.400), k.l('M58 112L66 108M60 117L68 113', m, 1.500), k.p('M97 163L110 161L113 174L104 184L93 176Z', WHITE, m, 2.400), k.l('M99 169L109 168M97 175L106 176', m, 1.500)),
      k.layer('Name', k.text('PRINCE GEORGE', { x: 92, y: 257, h: 7.200, w: 90, font: 'jost-700', fill: m }), k.text('RINGETTE ASSOC.', { x: 93, y: 268.500, h: 7.200, w: 94, font: 'jost-700', fill: m })),
      k.layer('Rim', k.p(this.cut, 'none', m, 5))
    ]
  }
}
