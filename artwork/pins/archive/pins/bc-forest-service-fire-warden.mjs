const PATINA = '#43362f'

export default {
  id: 'bc-forest-service-fire-warden',
  title: 'BC Forest Service Fire Warden',
  place: 'British Columbia',
  topic: 'public',
  listings: ['147687046141'],
  kind: 'enamel', enamel: 'soft', metal: 'copper',
  size: [300, 290], mm: 45, sizeFrom: 'usual', ground: PATINA,
  blurb: 'A dark copper shield worn by the people who watched for smoke.',
  about: ['Fire wardens were the Forest Service’s eyes and authority in fire season, and this copper shield told people so.', 'The words and the tree stand up in bare copper from a surface that has gone nearly black.'],
  details: [
    { part: 'Title', label: 'Fire Warden', words: 'The two words are set wide apart, one above the emblem and one curving below.' },
    { part: 'Emblem', label: 'The Forest Service tree', words: 'An older, simpler evergreen than the one on later signs, in an oval with the service’s name.' }
  ],
  uses: [],
  links: [{ label: 'BC Forest Service identity', to: { view: 'gallery', logos: 'collected-sub-bc-forest-service' } }, { label: 'Forest Fire Hazard Rating / Ranger Station', to: { view: 'signs', sign: 'archival-five-class' } }],
  backing: { pattern: 'smooth' }, backSeen: true,
  cut: 'M150 0Q160 8 188 11Q222 13 246 5L289 40Q268 62 270 88Q272 110 284 135Q300 165 300 190Q298 232 268 255Q240 274 200 277Q164 279 150 290Q136 279 100 277Q60 274 32 255Q2 232 0 190Q0 165 16 135Q28 110 30 88Q32 62 11 40L54 5Q78 13 112 11Q140 8 150 0Z',
  draw(k) {
    const metal = { font: 'jost-700', fill: k.metal }
    return [
      k.layer('Ground', k.p(this.cut, PATINA)),
      k.layer('Title',
        k.arcText('FIRE', { cx: 153, cy: 231, r: 174, h: 22, at: 0.500, span: 39, ...metal }),
        k.arcText('WARDEN', { cx: 155, cy: 162, r: 111, h: 23, at: 180, inside: true, span: 120, ...metal })),
      k.layer('Emblem', k.p(k.ellipse(147, 148.500, 62.500, 79.500), 'none', k.metal, 2.6),
        k.arcText('BRITISH COLUMBIA', { cx: 147, cy: 148.500, r: 46.500, ry: 62.500, h: 10.500, at: 1, span: 168, ...metal, stroke: k.metal, strokeWidth: 0.4 }),
        k.arcText('FOREST SERVICE', { cx: 147, cy: 148.500, r: 57, ry: 73, h: 10.500, at: 180, inside: true, span: 138, ...metal, stroke: k.metal, strokeWidth: 0.4 }),
        k.e(96.500, 151, 3.6, 4.6, k.metal), k.e(196, 153, 3.6, 4.6, k.metal),
        k.p('M147 93L149.500 101L154 103L149.500 108L152 113L161 116L154 121L152 127L156 133L160.500 138L153 140L156 148L164 155L155 157L157 162L164 164L156 168L159 176L169 181L158 184L161 190L149.500 188L148.500 197L151.500 207L147 204L143 209L139.500 207L143 197L143.500 188L126 189L134 182L126 182L136 174L127 171L138 166L131 165L140 157L131 156L141 147L136 147L142 141L127.500 140L139 134L143 127L134 119L143 115L145 109L140.500 105L145 101.500Z', k.metal, k.metal, 1)),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 11))
    ]
  }
}
