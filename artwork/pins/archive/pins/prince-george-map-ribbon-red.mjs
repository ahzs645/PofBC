const [WHITE, RED] = ['#f0f0ed', '#8c1626']

export default {
  id: 'prince-george-map-ribbon-red',
  title: 'Prince George on the map, red ribbon',
  place: 'Prince George',
  topic: 'prince-george',
  listings: ['137971573571'],
  kind: 'enamel', enamel: 'hard', metal: 'gold',
  size: [300, 200], mm: 26, sizeFrom: 'ruler', ground: WHITE, maker: 'Aalco',
  blurb: 'Two red arrows meet on a white map, right where Prince George is.',
  about: ['One arrow flies in from the coast and the other from the Rockies, and their points touch at Prince George, in the middle of British Columbia.', 'The city gave out the same picture as a big cream plastic badge. This is the dressy version, small and heavy, in white and deep red with polished gold edges.'],
  details: [
    { part: 'Arrows', label: 'The arrows', words: 'PRINCE comes from one side and GEORGE from the other, and it takes both to make the name.' },
    { part: 'Map', label: 'The province', words: 'White enamel, with Haida Gwaii and Vancouver Island standing off the coast on bare gold.' },
    { part: 'Lettering', label: 'The lettering', words: 'Split, theatre style capitals in raised gold.' }
  ],
  links: [{ label: 'Prince George identity', to: { view: 'gallery', logos: 'collected-municipality-prince-george' } }],
  backing: { pattern: 'stippled', boxes: [{ x: 0, y: -0.26, w: 0.44, h: 0.22 }], text: [{ lines: ['AALCO'], style: 'raised' }] }, backSeen: true,
  cut: 'M20 0L161 7Q165 7 166 11Q172 62 180 104L206 126Q245 130 279 119Q284 118 285 122L300 165Q301 168 297 169Q265 175 236 178L166 188L160 197Q156 201 150 200Q118 190 98 162Q96 158 101 155L105 150Q98 130 82 124L77 135Q74 139 69 136Q52 122 51 101Q51 97 55 97H72Q83 90 82 71Q48 72 20 79Q16 80 14 76L0 36Q0 33 4 32L24 28L25 20L17 4Q16 0 20 0Z',
  draw(k) {
    const m = k.metal
    const ribbon = (d) => k.p(d, RED, m, 4.600)
    return [
      k.layer('Ground', k.p(this.cut, m)),
      k.layer('Map', k.p('M29 5L40 10L30 18L24 10ZM48 8L160 12Q167 62 176 106L206 131L250 176L167 184L152 170L142 168L138 160L127 157L119 151L108 146L104 132L97 126L91 116L83 107L82 98L86 88V72L54 30L56 20Z', WHITE, m, 2.600), k.p('M56 102L66 101L65 113L70 130L62 123Q56 113 56 102Z', WHITE), k.p('M102 161L113 163L126 170L135 180L153 190L152 196Q120 185 102 161Z', WHITE), k.l('M72 103Q78 112 80 120M108 156L122 160L132 168L141 178L158 186', k.struck, 2.200)),
      k.layer('Arrows',
        ribbon('M4.500 34Q70 22 105 40Q140 60 150 87L162 81L152 103L131 92L142 88Q122 67 85 67Q48 69 17 76Z'),
        ribbon('M152 104L175 117L166 121Q190 133 225 131Q255 129 281 122L295 164Q260 170 225 170Q160 165 149 122L140 125Z')),
      k.layer('Lettering',
        k.pathText('PRINCE', { along: 'M18 67.500Q66 57 117 68.500', h: 22.500, w: 97, font: 'limelight-400', fill: m, stroke: m, strokeWidth: 1.400 }),
        k.pathText('GEORGE', { along: 'M178 155.500Q230 168.500 286 159', h: 22.500, w: 102, font: 'limelight-400', fill: m, stroke: m, strokeWidth: 1.400 })),
      k.layer('Rim', k.p(this.cut, 'none', m, 5))
    ]
  }
}
