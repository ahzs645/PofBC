const NAVY = '#16195c'
const WHITE = '#eeeae2'
const ID = 'vancouver-police-centennial-museum'

export default {
  id: ID,
  title: 'Vancouver Police Centennial Museum', place: 'Vancouver', topic: 'public',
  listings: ['336942944553'],
  kind: 'enamel', enamel: 'hard', metal: 'silver', size: [260, 300], mm: 22, sizeFrom: 'usual', ground: NAVY,
  cut: 'M130 0Q112 17 88 19Q62 18 46 1Q28 28 9 52Q21 78 20 100Q18 118 8 140Q0 160 0 182Q2 215 30 241Q60 266 100 282Q117 290 130 300Q143 290 160 282Q200 266 230 241Q258 215 260 182Q260 160 252 140Q242 118 240 100Q239 78 251 52Q232 28 214 1Q198 18 172 19Q148 17 130 0Z',
  blurb: 'A silver officer stands between two spoked wheels on a deep blue badge.',
  about: [
    'The museum’s name marks a hundred years of the Vancouver police, and its pin is cut in the shape of a police shield.',
    'An officer in an old white uniform stands in the middle with a big wire wheel on each side, drawn in raised silver.'
  ],
  details: [
    { part: 'Officer', label: 'The officer', words: 'White enamel fills the tunic and breeches. A row of raised buttons runs down the front.' },
    { part: 'Wheels', label: 'The wheels', words: 'Fine spokes run out from solid hubs, with the blue showing between them.' },
    { part: 'Name', label: 'The museum’s name', words: 'Vancouver Police arches over the officer, and Centennial Museum curves below.' }
  ],
  links: [
    { label: 'Vancouver Police Department identity', to: { view: 'gallery', logos: 'collected-vancouver-police' } },
    { label: 'Vancouver identity', to: { view: 'gallery', logos: 'collected-municipality-vancouver' } }
  ],
  draw(k) {
    const type = { font: 'nunito-700', fill: k.metal, stroke: k.metal, strokeWidth: 0.9, track: 0.12 }
    const wheel = (x, y, rx, ry) => [k.e(x, y, rx, ry, 'none', k.metal, 4), k.repeat(14, (i) => { const a = i * Math.PI / 7; return k.l(`M${x} ${y}L${(x + rx * Math.sin(a)).toFixed(1)} ${(y - ry * Math.cos(a)).toFixed(1)}`, k.metal, 2) }), k.e(x, y, rx * 0.32, ry * 0.32, k.metal)]
    return [
      k.layer('Ground', k.p(this.cut, NAVY)),
      k.layer('Name',
        k.arcText('VANCOUVER', { cx: 131, cy: 329, r: 286, h: 17, at: 0, span: 35.500, ...type }), k.arcText('POLICE', { cx: 133, cy: 352, r: 286, h: 16, at: 0, span: 21, ...type }),
        k.arcText('CENTENNIAL', { cx: 135, cy: -5, r: 250, h: 17, at: 180, inside: true, span: 42.500, ...type }), k.arcText('MUSEUM', { cx: 132.500, cy: 17, r: 250, h: 16, at: 180, inside: true, span: 28.500, ...type })),
      k.layer('Wheels', wheel(92, 186.500, 23, 26.500), wheel(177.500, 185.500, 25, 28.500),
        k.l('M113 165L127 178L152 172M112 200H126M150 196L160 205', k.metal, 4)),
      k.layer('Officer',
        k.l('M139 95L166 163', k.metal, 3),
        k.p('M122 67Q131 65 134 76L136 83L133 87L132 94L141 96L147 106L150 132L151 156L153 174L150 184L157 201Q158 208 151 208L145 207L139 184L134 170L133 186Q136 198 133 203Q137 213 123 214Q113 212 118 202L117 190L119 172L108 158L112 146Q99 144 97 130Q94 118 102 106Q108 96 119 94L118 88Q112 80 116 72Z', k.metal),
        k.p('M112 101L125 98V129L113 131Q115 116 112 101ZM132 98L139 99L137 131H129L127 133L128 99ZM115 137L144 134V144H114ZM118 150H143L142 169Q136 170 134 161L129 160L126 171Q120 170 118 150ZM103 109L106 113Q104 121 105 132Q99 126 103 109ZM141 177L146 176L149 202L145 201Z', WHITE, k.struck, 0.8),
        k.repeat(7, (i) => k.c(129.500, 101.500 + i * 4.600, 1.900, k.metal)), k.l('M113 147H146', k.metal, 3), k.l('M107 158Q110 150 114 146M107 124L110 132M120 176L131 177M119 186L131 188M120 197L131 199M134 170V186', k.struck, 1), k.l('M121 71L130 74M121 78H134M119 83H133', k.struck, 1.2)),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 10))
    ]
  }
}
