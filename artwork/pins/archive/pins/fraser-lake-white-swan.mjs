const ID = 'fraser-lake-white-swan'
const [BLUE, WHITE, GREEN] = ['#12479a', '#f1f1f2', '#1c5a37']

export default {
  id: ID,
  title: 'Fraser Lake, White Swan Capital of the World',
  place: 'Fraser Lake',
  topic: 'north',
  listings: ['198069423183'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [300, 300], mm: 19, sizeFrom: 'ruler', ground: BLUE,
  blurb: 'A white swan climbs away from the lakeshore over a very confident slogan.',
  about: ['Fraser Lake calls itself the White Swan Capital of the World, and the pin puts one in the air to prove it.', 'The bird stretches from one side of the disc to the other, wings up and feet trailing, above a single green hill on the water.'],
  details: [
    { part: 'Swan', label: 'The swan', words: 'Long neck out in front, with gold lines for the feathers and the tucked feet.' },
    { part: 'Hill', label: 'The shore', words: 'A round green hill on a gold waterline.' },
    { part: 'Lettering', label: 'The slogan', words: 'It takes the whole lower half of the rim to fit the claim in.' }
  ],
  links: [{ label: 'Fraser Lake identity', to: { view: 'gallery', logos: 'collected-municipality-fraser-lake' } }],
  backing: { pattern: 'smooth', fitting: 'bare-post' }, backSeen: true,
  draw(k) {
    const type = { cx: 150, cy: 150, font: 'arimo-400', fill: k.metal, stroke: k.metal, strokeWidth: 1.500 }
    const swan = 'M77 100Q80 93 88 94Q96 95 102 102Q112 110 124 113Q142 118 161 121Q157 104 139 84Q136 78 138 60L136 42L142 53L146 44L150 55L154 46L157 57L162 50L164 60L170 54L171 65L178 62Q176 84 181 95L191 108Q207 100 212 84Q217 78 216 70L222 83L227 79L228 90L236 87L234 97L240 97L236 106L238 112Q232 128 215 145Q235 155 246 179L240 183Q220 174 212 173Q185 173 160 158Q148 142 140 131Q124 117 100 115Q86 113 82 106Z'
    return [
      k.layer('Ground', k.c(150, 150, 151, BLUE)),
      k.layer('Hill', k.p(k.traced(ID, 'hill'), k.metal, k.metal, 6), k.p(k.traced(ID, 'hill'), GREEN), k.l('M68 217.500L229 223.500', k.metal, 3.200)),
      k.layer('Swan', k.p(swan, k.metal, k.metal, 6), k.l('M82 99L63 97.500', k.metal, 4), k.p(swan, WHITE),
        k.l('M161 121L165 136M164 124Q180 117 191 109M204 148L216 145M216 168Q224 184 236 192M218 172L222 190', k.metal, 3),
        k.l('M151 63V72M160 70L162 78M165 77L168 85M168 83L172 91M172 91L175 99', k.metal, 2.500), k.c(88.500, 100, 1.900, k.metal)),
      k.layer('Lettering', k.arcText('FRASER LAKE B.C.', { ...type, h: 17, r: 116, span: 121 }), k.arcText('WHITE SWAN CAPITAL OF THE WORLD', { ...type, h: 17, r: 136, at: 180.500, inside: true, span: 191 })),
      k.layer('Rim', k.c(150, 150, 148, 'none', k.metal, 5))
    ]
  }
}
