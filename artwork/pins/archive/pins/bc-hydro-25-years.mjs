export default {
  id: 'bc-hydro-25-years',
  title: 'BC Hydro, 25 years’ service',
  place: 'British Columbia',
  topic: 'public',
  listings: ['137034218337'],
  kind: 'enamel', enamel: 'soft', metal: 'silver',
  size: [300, 300], mm: 12, sizeFrom: 'usual', ground: '#5b6167',
  blurb: 'BC Hydro’s symbol in sterling silver, for a quarter century of work.',
  about: ['Someone gave BC Hydro twenty five years and was thanked with this small square of sterling silver.', 'It is the utility’s symbol and almost nothing else: polished points reaching up and down from a bright bar, over a sunken frosted ground.'],
  details: [
    { part: 'Symbol', label: 'The BC Hydro symbol', words: 'The same rounded square of points BC Hydro wore in green and blue, here in plain metal.' },
    { part: 'Years', label: '25', words: 'The years of service are tucked into the bottom corner.' }
  ],
  links: [{ label: 'BC Hydro identity', to: { view: 'gallery', logos: 'bc-hydro' } }],
  backing: { pattern: 'smooth', fitting: 'bare-post', text: [{ lines: ['IGO', 'STER'], x: 0, y: -0.26, style: 'sunk' }] },
  backSeen: true,
  cut: 'M30 0H270Q300 0 300 30V270Q300 300 270 300H30Q0 300 0 270V30Q0 0 30 0Z',
  draw(k) {
    return [
      k.layer('Ground', k.p(this.cut, k.struck)),
      k.layer('Symbol',
        k.p('M0 138H40Q74 136 82 112L98 30Q101 21 108 21Q115 21 117 30L131 120Q134 133 149 133Q164 133 166 120L183 30Q185 21 191 21Q199 21 201 30L220 112Q229 135 258 137H300V160H258Q224 162 216 190L203 270Q201 279 194 279Q187 279 185 270L167 176Q163 159 149 159Q135 159 131 180L119 270Q117 279 110 279Q103 279 100 270L85 206Q78 162 40 160H0Z', k.metal)),
      k.layer('Years', k.text('25', { x: 246, y: 274, h: 38, w: 62, font: 'rokkitt-800', fill: k.metal })),
      k.layer('Rim', k.p('M30 0H270Q300 0 300 30V270Q300 300 270 300H30Q0 300 0 270V30Q0 0 30 0ZM36 14Q14 14 14 36V264Q14 286 36 286H264Q286 286 286 264V36Q286 14 264 14Z', k.metal))
    ]
  }
}
