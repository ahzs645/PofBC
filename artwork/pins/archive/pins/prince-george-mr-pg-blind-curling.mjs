const [PURPLE, BLUE, RED, BLACK, WHITE] = ['#3b1ea6', '#2448c4', '#c81f2e', '#1d1613', '#e3e6ef']

export default {
  id: 'prince-george-mr-pg-blind-curling',
  title: 'Mr. PG, Blind Curling',
  place: 'Prince George',
  topic: 'prince-george',
  listings: ['237093161906'],
  kind: 'enamel', enamel: 'soft', metal: 'silver',
  size: [295, 300], mm: 25, sizeFrom: 'usual', ground: PURPLE,
  blurb: 'Mr. PG in dark glasses, with a broom, a delivery stick and a curling stone at his toe.',
  about: ['Prince George’s man of logs is ready for a game of blind curling. He stands on the house itself, the target at the end of a sheet of curling ice, with its rings in purple, blue and red.', 'The sport is played by curlers who are blind or partly sighted, with a sighted guide on the ice to help them line up each shot.'],
  details: [
    { part: 'Mr. PG', label: 'Mr. PG', words: 'His head and his back foot step right over the edge of the pin.' },
    { part: 'House', label: 'The house', words: 'Curlers aim for the button, the small red circle at the very middle.' },
    { part: 'Broom and stick', label: 'Broom and stick', words: 'A curling broom leans from one hand. The long stick in the other lets a player slide the stone while standing up.' },
    { part: 'Blind Curling', label: 'Blind Curling', words: 'The name follows the outer ring in raised silver letters.' }
  ],
  links: [{ label: 'Prince George identity', to: { view: 'gallery', logos: 'collected-municipality-prince-george' } }],
  backing: { pattern: 'stippled', text: [{ lines: ['AT'], x: 0, y: -0.26, style: 'raised' }] }, backSeen: true,
  cut: 'M0 153A147 147 0 0 1 77 25Q81 3 104 0Q121 0 128 7.500A147.500 147.500 0 1 1 86 287Q70 288 60 270A147 147 0 0 1 0 153Z',
  draw(k) {
    const m = k.metal
    const log = (d) => k.p(d, BLACK, m, 3)
    const word = { cx: 148, cy: 152, r: 105, h: 20, font: 'arimo-700', fill: m, stroke: m, strokeWidth: 0.8 }
    return [
      k.layer('Ground', k.p(this.cut, m)),
      k.layer('House', k.c(148, 153, 135.5, PURPLE), k.c(148, 150, 89, BLUE, m, 4), k.c(147, 151, 46, RED, m, 3.500)),
      k.layer('Blind Curling', k.arcText('Blind', { ...word, at: 16.5, span: 38 }), k.arcText('Curling', { ...word, at: 73, span: 54 })),
      k.layer('Mr. PG',
        log('M84 74L88 95L65 105L43 98Q45 93 51 90Z'), log('M43 98L65 105L68 131L58 136L48 117Z'),
        log('M89 175H108L105 200L99 252H87L83 214L88 197Z'), log('M84 252L103 257L100 267L78 278Q66 277 65 269Z'),
        log('M112 176H131L167 195L164 211L119 200L108 187Z'), log('M151 206L167 196L163 237H152Z'),
        log('M129 77L136 83L147 117L139 126L129 128Z'), log('M138 118H171V131H132Z'),
        k.p('M98 62H114V70H98Z', WHITE, m, 2.600), log('M86 69H128V173H86Z'), k.p('M96 74H122V153H96Z', BLACK, m, 3.600),
        k.text('P', { x: 109.5, y: 111.500, h: 26, w: 15, font: 'nunito-900', fill: m }), k.text('G', { x: 109, y: 141.500, h: 25, w: 17, font: 'nunito-900', fill: m }),
        k.c(106, 41, 22.500, WHITE, m, 3), k.l('M90 47Q104 64 121 48', m, 3), k.p('M100 42Q105 36 110 42V52Q105 57 100 52Z', m),
        k.p('M84 40Q91 37 96 32Q106 36 114 31L125 36Q123 45 113 44Q106 36 101 40Q98 47 90 45Z', BLACK, m, 2),
        k.p('M85 30Q87 13 104 11Q121 11 127 22L136 32Q124 27 112 27Q97 27 85 30Z', RED, m, 3)),
      k.layer('Stone', k.p('M150 238H178L183 245L176 251H147Z', BLACK, m, 3), k.p('M151 268Q152 253 171 253Q191 255 191 268Q190 280 171 280Q152 280 151 268Z', WHITE, m, 3), k.p('M152 267Q171 274 190 267Q189 277 171 277.500Q153 277 152 267Z', BLACK), k.e(171, 260, 13, 3.600, BLACK)),
      k.layer('Broom and stick',
        k.p('M34 117L43 111L139 249L131 254Z', WHITE, m, 2.800), k.p('M34 117L43 111L50 121L41 127Z', BLACK, m, 2.800), k.p('M54 138L64 132L71 142L62 158L53 151Z', m),
        k.p('M115 259L121 253L146 255L151 263L146 270H122Z', BLACK, m, 3), k.p('M120 253L146 255L149 260.500L117 258Z', RED, m, 1.800),
        k.p('M176 74H188V112H176Z', BLACK, m, 3), k.p('M180 136H188V149H180Z', BLACK, m, 2.600), k.p('M180 149H188L189 226H182Z', WHITE, m, 2.800), k.p('M182 226H191L190 261H183Z', BLACK, m, 2.800),
        k.p('M176 112L183 107L191 116L192 131L186 138L177 134L170 128V120Z', m), k.l('M182 117L190 120M181 122L190 125M181 127L189 130', k.struck, 1.600)),
      k.layer('Rim', k.p(this.cut, 'none', m, 7))
    ]
  }
}
