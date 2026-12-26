const ID = 'hazelton-sternwheeler'
const [WHITE, BLUE, BLACK] = ['#e9e4dc', '#1c5488', '#17171c']

export default {
  id: ID,
  title: 'Hazelton’s sternwheeler',
  place: 'Hazelton',
  topic: 'north',
  listings: ['266412310994'],
  kind: 'enamel', enamel: 'hard', metal: 'copper',
  size: [300, 300], mm: 25, sizeFrom: 'usual', ground: WHITE,
  blurb: 'A black riverboat steams past the mountains, all drawn in copper line.',
  about: ['Sternwheelers once worked the Skeena River as far as Hazelton, and the village still carries one in its emblem.', 'The pin gives the boat black sides, a tall funnel and a paddlewheel at the stern, with the mountains rising behind and blue water breaking under the hull.'],
  details: [
    { part: 'Sternwheeler', label: 'The sternwheeler', words: 'Pilot house, tall black funnel and a spoked paddlewheel at the back.' },
    { part: 'Mountains', label: 'The mountains', words: 'Drawn in open copper lines on the white, the way a sketchbook would.' },
    { part: 'Water', label: 'The river', words: 'Curling blue waves to match the ring.' }
  ],
  links: [
    { label: 'Hazelton identity', to: { view: 'gallery', logos: 'collected-municipality-hazelton' } },
    { label: 'The Hazeltons tourism identity', to: { view: 'gallery', logos: 'collected-hazeltons-tourism' } }
  ],
  backing: { fitting: 'butterfly-clutch' },
  draw(k) {
    const water = k.traced(ID, 'water')
    const line = (d, w = 2.800) => k.l(d, k.metal, w)
    const black = (d) => k.p(d, BLACK, k.metal, 2.800)
    return [
      k.layer('Ground', k.c(150, 150, 151, BLUE), k.c(150, 150, 135.500, WHITE, k.metal, 3)),
      k.layer('Mountains', line('M45 144Q58 128 68 122L100 107Q112 92 120 72Q125 66 135 73Q141 66 148 73H157L166 97Q184 106 200 106Q208 104 215 96L258 145', 3.600),
        line('M136 74L127 100M123 111L112 128L117 125M95 113L88 130M152 74V80M157 106Q168 106 172 122V136M181 126Q194 121 196 133M168 145L174 151M183 145L189 151M193 141Q200 144 206 143M210 143H219V154M196 164L206 162', 3.600)),
      k.layer('Water', k.p(water, k.metal, k.metal, 5), k.p(water, BLUE)),
      k.layer('Sternwheeler', line('M35 174L78 192M63 154L78 194L82 218M78 140V165M108 208L110 215M139 212V222M182 212V218M213 210V218', 3),
        black('M79 163L99 169L102 198L78 194Z'), black('M102 171V148Q102 143 107 143H121Q126 143 126 148V175Z'), line('M103 153H125'),
        black('M136 177L147 120Q149 114 151 120L162 180Z'), black('M102 171Q160 182 215 181L218 199Q150 207 101 198Z'), black('M78 195Q150 212 236 197Q226 211 180 212Q120 213 82 201Z'),
        line('M102 183Q160 191 217 189M127 176L128 201M155 180L156 203M186 181L187 203'),
        k.c(238, 194, 21, 'none', k.metal, 3), k.repeat(4, (i) => k.rot(i * 45, 238, 194, k.l('M217 194H259', k.metal, 2.400)))),
      k.layer('Name', k.arcText('HAZELTON, B.C.', { cx: 150, cy: 150, r: 107.500, h: 21, at: 0, span: 157, font: 'libre-franklin-800', fill: BLACK, stroke: k.metal, strokeWidth: 3.200 })),
      k.layer('Rim', k.c(150, 150, 147.500, 'none', k.metal, 5))
    ]
  }
}
