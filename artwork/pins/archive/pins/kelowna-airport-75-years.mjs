const WHITE = '#f2f3f6'
const BLACK = '#17171a'
const SITE = 'public/identity-airports/cylw/signature-vector.svg'

export default {
  id: 'kelowna-airport-75-years',
  title: 'YLW, 75 years', place: 'Kelowna', topic: 'towns',
  listings: ['366865158238'],
  kind: 'enamel', enamel: 'printed', metal: 'silver',
  size: [300, 300], mm: 25, sizeFrom: 'usual', ground: WHITE, when: '2022',
  blurb: 'Kelowna’s airport turns 75 on a square with soft corners.',
  about: [
    'Kelowna International Airport goes by its code, YLW, and shares the city’s ring of coloured triangles.',
    'For its 75th anniversary the figures are sliced by the word “years”, which runs straight through the leg of the 7.'
  ],
  details: [
    { part: 'YLW', label: 'YLW', words: 'The three letters on every baggage tag, beside the ring that the airport shares with the City of Kelowna.' },
    { part: 'Seventy-five', label: 'Celebrating 75 years', words: 'A leaning 7 and a round 5 share one top line. The word “years” fills the gap cut out of them.' }
  ],
  uses: [SITE],
  links: [
    { label: 'Kelowna International Airport identity', to: { view: 'gallery', logos: 'collected-airport-cylw' } },
    { label: 'Kelowna identity', to: { view: 'gallery', logos: 'collected-municipality-kelowna' } }
  ],
  backing: { pattern: 'stippled', fitting: 'bare-post' }, backSeen: true,
  cut: 'M54 0H246Q300 0 300 54V246Q300 300 246 300H54Q0 300 0 246V54Q0 0 54 0Z',
  draw(k) {
    return [
      k.layer('Ground', k.p(this.cut, WHITE)),
      k.layer('YLW', k.reuse(SITE, { x: 44, y: 36, w: 212, h: 89 })),
      k.layer('Rule', k.p(k.rect(78, 1.800, 0, 115, 137), BLACK)),
      k.layer('Seventy-five',
        k.text('CELEBRATING', { x: 161, y: 168, h: 11.500, w: 104, font: 'libre-franklin-500', fill: BLACK, stroke: BLACK, strokeWidth: 0.4 }),
        k.p('M109 175.500H165.500L147 217H128.500L142 188.500H107ZM114 243H129L118 268H99Z', BLACK),
        k.p('M168.500 175.500H211L208 188.500H179.500L177.500 199C194 199 204 208 203.500 224C203 246 187 258.500 165 258.500Q157 258.500 151 256V242.500Q158 245.500 166 245.500C179 245.500 187 238 187 226C187 216 180 211.500 170 211.500H160Z', BLACK),
        k.text('YEARS', { x: 109, y: 237.500, h: 14.500, w: 63, align: 'left', font: 'libre-franklin-500', fill: BLACK, stroke: WHITE, strokeWidth: 6 }),
        k.text('YEARS', { x: 109, y: 237.500, h: 14.500, w: 63, align: 'left', font: 'libre-franklin-500', fill: BLACK, stroke: BLACK, strokeWidth: 0.5 })),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 22))
    ]
  }
}
