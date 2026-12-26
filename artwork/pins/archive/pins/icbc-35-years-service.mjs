const BADGE = 'artwork/icbc/02-serif-road-reconstructed.svg'

export default {
  id: 'icbc-35-years-service',
  title: 'ICBC, 35 years of service', place: 'British Columbia', topic: 'public',
  listings: ['134458946109'],
  kind: 'enamel', enamel: 'hard', metal: 'gold',
  size: [225, 300], mm: 12, sizeFrom: 'usual', ground: '#d6aa51', maker: 'Williams',
  blurb: 'A tiny gold tablet for thirty-five years at the Insurance Corporation of British Columbia.',
  about: [
    'This is a long service award from ICBC, the province’s public auto insurer. It is gold filled, very small, and has no colour at all.',
    'The corporation’s old badge does all the work: four letters above a road that sweeps in from the right and widens towards you. A separate bar below counts the years.'
  ],
  details: [
    { part: 'Badge', label: 'The road badge', words: 'The road and the letters stand up in polished gold from a sunken panel. Fine curved lines follow the bend.' },
    { part: 'Years', label: '35 years', words: 'The years of service sit under a double groove, pressed into the metal.' }
  ],
  uses: [BADGE],
  links: [{ label: 'ICBC identity', to: { view: 'gallery', logos: 'icbc' } }],
  backing: { pattern: 'stippled', fitting: 'locking-clutch', text: [{ lines: ['WILLIAMS', '1/10 GF'], x: 0, y: -0.26, style: 'sunk' }] }, backSeen: true,
  cut: 'M18 0H207Q225 0 225 18V282Q225 300 207 300H18Q0 300 0 282V18Q0 0 18 0Z',
  draw(k) {
    return [
      k.layer('Ground', k.p(this.cut, k.metal)),
      k.layer('Badge', k.p('M30 14H203Q213 14 213 24V212H12V32Q12 14 30 14Z', k.struck), k.p('M54.500 212Q28 172 63 129Q92 101 213 101V115Q145 118 149 147Q155 180 213 212Z', k.metal),
        k.l('M75 211Q58 170 88 137Q114 113 168 107M96 211Q82 172 107 143Q126 122 160 113M117 211Q105 176 125 149Q136 132 156 122M139 211Q128 178 141 154M162 211Q147 185 147 166', k.struck, 1.3),
        k.text('ICBC', { x: 113, y: 87, h: 47, w: 164, font: 'rokkitt-800', fill: k.metal, stroke: k.metal, strokeWidth: 2 })),
      k.layer('Years', k.l('M0 226H225M0 234H225', k.struck, 2.600), k.text('35 YEARS', { x: 112.500, y: 286, h: 36, w: 196, font: 'arimo-700', fill: k.struck, stroke: k.struck, strokeWidth: 1.500 })),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 7))
    ]
  }
}
