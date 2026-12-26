const SKY = '#9cc0c9'
const RIDGE = '#253d62'
const SNOW = '#e3dfd9'
const DOME = '#ece1c6'
const RIB = '#8f8674'
const STEEL = '#8e8c88'
const NIGHT = '#1f1e22'
const WATER = '#3f5c84'
const YELLOW = '#f0e22c'
const ID = 'vancouver-expect-the-world'

export default {
  id: ID,
  title: 'Expect the World, B.C. Place', place: 'Vancouver', topic: 'festivals',
  listings: ['386798436044'],
  kind: 'round', size: [300, 300], mm: 57, sizeFrom: 'usual', ground: RIDGE,
  blurb: 'The puffy white dome of B.C. Place, with the North Shore mountains behind it.',
  about: [
    '“Expect the world” was a confident promise. The button backs it up with the view across False Creek: snowy mountains, a forest of masts and the great white roof of B.C. Place.',
    'That roof was held up by air alone from 1983 until 2010, when it was let down to make way for one that opens.'
  ],
  details: [
    { part: 'Dome', label: 'The air-supported roof', words: 'Steel cables crossed over the fabric and gave it the look of a quilted cushion.' },
    { part: 'Marina', label: 'Boats on False Creek', words: 'Sailboats and cruisers are tied up along the shore, under a thicket of masts.' },
    { part: 'Sun Tower', label: 'The old tower', words: 'The domed tower at the left edge is one of the city’s early landmarks.' },
    { part: 'Mountains', label: 'The North Shore', words: 'The peaks are still streaked with snow.' }
  ],
  links: [{ label: 'BC Place identity', to: { view: 'gallery', logos: 'collected-sub-bc-place' } }],
  draw(k) {
    const arc = (words, how) => k.arcText(words, { cx: 150, cy: 150, h: 20.5, font: 'jost-700', fill: YELLOW, ...how })
    const box = (x, y, w, h, fill) => k.p(k.rect(w, h, 0, x, y), fill)
    const boat = (x, y, s, trim) => k.move(x, y, k.p('M0 0H26L23 6H3Z', SNOW) + k.p('M5 0L8 -5H16L19 0Z', SNOW) + k.p('M9 -1L10.500 -3.800H15L16.500 -1Z', trim), s, s)
    return [
      k.layer('Ground', k.p(k.rect(312, 312, 0, -6, -6), RIDGE)),
      k.layer('Sky', k.p('M-6 -6H306V68Q286 58 268 57L236 51L212 50L200 42L186 41L174 45L160 41H144L128 38L118 40L112 50L96 54L68 58L48 60L30 66L-6 76Z', SKY)),
      k.layer('Mountains', k.p('M96 54L112 50L118 40L128 38L144 41H160L174 45L186 41L200 42L212 50L236 51L262 56L244 57L226 62L220 58L212 62L200 53L190 52L186 59L178 53L172 62L164 53L154 48L144 51L138 49L131 55L124 52L121 62L118 68L113 60L108 68L104 59L100 68L92 73L96 62L86 66L80 60Z', SNOW),
        k.p('M96 72L99 84L94 80ZM89 72L84 88L81 87ZM147 69L149 80L146 79ZM70 99L66 114L64 112ZM108 74L110 82L106 79ZM58 118L55 128L53 126ZM137 62L143 66L138 68Z', SNOW)),
      k.layer('Sun Tower', box(10, 136, 16, 44, '#4a4244'), box(9, 133, 18, 4, '#b39c80'), k.p('M11 133V127Q12 122 18 121Q24 122 25 127V133Z', '#d2bd98'), k.p('M16 122L17.500 115H18.700L20 122Z', '#d2bd98'), k.repeat(4, (i) => k.repeat(3, (j) => box(12 + 4.500 * j, 140 + 8 * i, 2.500, 4.500, '#8d7a6c')))),
      k.layer('Stadium', k.p('M-6 178L14 168L30 170L44 160H262L306 172V226H-6Z', NIGHT), k.p('M38 152H269L262 163.500H46Z', STEEL), k.p('M46 163.500H262L258 167H50Z', '#5a5856'),
        box(74.500, 160, 17, 7, DOME), box(178.500, 158.500, 17.500, 7, DOME), box(72.500, 173.500, 10, 8, DOME), box(85, 171.500, 21, 12, '#56595f'), box(158, 170, 61, 13, '#56595f'), box(120, 174, 30, 1.800, STEEL),
        k.p('M29 191L41 173L47 172L61 194L55 195L45 180L36 189.500Z', '#dc5630')),
      k.layer('Dome', k.p('M38 153C66 128 112 115 160 114C208 114.500 246 128 269 148.500L268 152Q150 147 40 155Z', DOME),
        k.l('M109 150.500Q128 132 155 121.500M92 151Q112 130 140 120M76 151.500Q96 130 126 119.500M62 152Q80 133 112 121M49 153Q68 135 94 124M160 149.700Q148 136 128 124L118 121M194 149.500Q176 130 144 119.500M226 149.500Q208 128 170 117M248 149.500Q228 128 192 117.500M261 149Q246 132 216 121.500', RIB, 1.500), k.l('M38 153.500Q150 147 269 150.500', RIB, 1.800)),
      k.layer('Marina', k.p('M-6 222Q150 218 306 224V306H-6Z', WATER), k.p('M-6 262Q80 254 150 262T306 256V306H-6Z', '#4f7099'), k.p('M20 224H262V230Q140 237 20 231Z', '#26334b'),
        k.l('M64.0 181.0V218.8M66.4 194.0V219.4M76.8 181.0V217.5M82.0 176.0V219.4M85.6 186.0V221.8M94.0 176.0V218.3M101.0 172.0V219.2M112.0 181.0V222.0M122.4 186.0V218.3M125.6 176.0V222.0M131.0 186.0V221.8M140.0 181.0V218.0M144.4 186.0V220.8M148.4 194.0V222.8M152.0 186.0V217.5M161.6 172.0V219.0M171.6 190.0V220.0M180.0 181.0V218.5M189.6 186.0V217.5M193.0 172.0V222.0M202.0 176.0V222.5M207.0 172.0V221.2M215.0 186.0V222.1M223.0 172.0V218.2M230.0 190.0V220.6M237.0 190.0V219.7M242.0 181.0V218.8M248.0 176.0V217.5M252.4 190.0V220.8', '#b8b2a8', 0.900), k.l('M109 155L121 195', '#c23a4a', 1.300),
        boat(68, 225, 0.8, '#c8452f'), boat(94, 226, 1, RIDGE), boat(134, 225, 1.1, RIDGE), boat(164, 226, 0.8, '#c8452f'), boat(190, 226, 1, '#c8452f'), boat(214, 226, 0.8, RIDGE), boat(238, 225, 0.9, RIDGE)),
      k.layer('Lettering', arc('EXPECT THE WORLD', { r: 110, at: -1, span: 129 }), arc('B.C.', { r: 134, at: 256, span: 26, inside: true }), arc('PLACE,', { r: 134, at: 213, span: 46, inside: true }), arc('VANCOUVER', { r: 134, at: 131, span: 85, inside: true }))
    ]
  }
}
