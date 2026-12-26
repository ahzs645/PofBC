const DARK = '#7d5721'

export default {
  id: 'bc-ambulance-paramedic-week-2008',
  title: 'BC Ambulance Service, Paramedic Appreciation Week',
  place: 'British Columbia',
  topic: 'public',
  listings: ['336927561219'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [300, 287], mm: 22, sizeFrom: 'ruler', ground: DARK, when: '2008',
  blurb: 'The provincial arms in solid gold tone, with a thank you to paramedics.',
  about: ['Paramedic Appreciation Week thanks the people who answer the call. This pin carried the message in 2008.', 'It is all metal, with no colour. The arms, the rings and the letters are polished bright above a sandblasted ground.'],
  details: [
    { part: 'Arms', label: 'The arms of British Columbia', words: 'A stag and a ram hold up the shield, with the crowned lion on top and dogwood flowers round the motto, “Splendor sine occasu”.' },
    { part: 'Name', label: 'British Columbia Ambulance Service', words: 'The name circles the arms in bold book lettering, as on the service’s round badge.' },
    { part: 'Banner', label: 'Paramedic Appreciation Week 2008', words: 'A polished band is wrapped round the lower edge with the week and the year.' }
  ],
  links: [{ label: 'BC Ambulance Service identity', to: { view: 'gallery', logos: 'collected-bc-ambulance-service' } }, { label: 'The Coat of Arms of British Columbia', to: { view: 'posters', poster: 'coat-of-arms' } }],
  cut: 'M281 157L292 165Q301 170 299.500 180A158 158 0 0 1 0.500 180Q-1 170 8 165L19 157A133 133 0 1 1 281 157Z',
  draw(k) {
    const metal = { fill: k.metal, font: 'tinos-700' }
    const line = (d, width) => k.p(d, 'none', k.metal, width)
    return [
      k.layer('Ground', k.p(this.cut, k.struck)),
      k.layer('Banner', k.p(this.cut, k.metal), k.c(150, 133, 134.500, k.struck),
        k.arcText('PARAMEDIC APPRECIATION WEEK 2008', { cx: 150, cy: 133, r: 152.500, h: 11.500, at: 180, inside: true, span: 134, font: 'archivo-narrow-700', fill: k.struck })),
      k.layer('Name', k.c(150, 133, 130, 'none', k.metal, 5), k.c(150, 133, 99.500, 'none', k.metal, 4.500), k.c(150, 133, 94, 'none', k.metal, 1.600),
        k.arcText('BRITISH COLUMBIA', { cx: 150, cy: 133, r: 106.500, h: 18, at: 0, span: 112, ...metal, stroke: k.metal, strokeWidth: 0.8 }),
        k.arcText('AMBULANCE SERVICE', { cx: 150, cy: 133, r: 123.500, h: 18, at: 180, inside: true, span: 114, ...metal, stroke: k.metal, strokeWidth: 0.8 })),
      k.layer('Arms', k.p(k.traced(this.id, 'crest'), k.metal),
        line('M120 119.500H174M147 111V129M121 112.500L139 118M173 112.500L155 118M121 127.500L139 122M173 127.500L155 122', 2),
        k.text('SPLENDOR', { x: 118.500, y: 183.500, h: 7, w: 37, turn: -20, ...metal }), k.text('SINE', { x: 147, y: 191, h: 6.500, w: 22, ...metal }), k.text('OCCASU', { x: 179, y: 183.500, h: 7, w: 34, turn: 20, ...metal }))
    ]
  }
}
