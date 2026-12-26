const ID = 'fort-nelson-resourcefull-raven'
const [WHITE, BLACK, RED] = ['#eceef4', '#15161a', '#a81d23']

export default {
  id: ID,
  title: 'Resourcefull Fort Nelson',
  place: 'Fort Nelson',
  topic: 'north',
  listings: ['296872248262'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [288, 300], mm: 16, sizeFrom: 'ruler', ground: WHITE,
  blurb: 'A raven in a red vest leans on a map of B.C. and waves hello.',
  about: ['This raven is dressed for business, in a red vest and gold trousers, and it is standing just where the coast of the province should be.', 'The rest of the pin is a white map of British Columbia with a red dot for Fort Nelson. Along the top runs RESOURCEFULL, spelled with a double L on purpose: a town full of resources.'],
  details: [
    { part: 'Raven', label: 'The raven', words: 'Beak open, one wing raised in a wave and both feet planted off the edge of the map.' },
    { part: 'Fort Nelson', label: 'Fort Nelson', words: 'The red dot sits in the far northeast corner of the province.' },
    { part: 'Resourcefull', label: 'Resourcefull', words: 'Black letters stand on a gold bar along the northern border.' }
  ],
  links: [{ label: 'Tourism Northern Rockies identity', to: { view: 'gallery', logos: 'collected-tourism-northern-rockies' } }],
  backing: { pattern: 'smooth', fitting: 'butterfly-clutch' }, backSeen: true, post: { x: 0.05, y: -0.1 },
  cut: 'M18 5Q19 0 25 0H198Q203 0 203 6V16H212V30H209.500V170Q212 190 245 200V208L262 212L264 222L270 226L276 236L286 242L288 280H165L163 290Q155 300 140 300Q125 298 118 285L112 280Q95 279 88 288Q72 292 65 285L62 275Q62 266 75 264L92 266L95 250L84 238L72 228L70 195Q74 186 82 183L78 176Q60 176 47 171Q48 168 52 168L80 162L62 152Q45 145 37 142Q45 134 62 132L64 126L52 118L54 104L46 88L38 58L34 48Q20 54 8 46L0 34Q-1 18 16 16Z',
  draw(k) {
    const t = (name, fill) => k.p(k.traced(ID, name), k.metal, k.metal, 5) + k.p(k.traced(ID, name), fill)
    const type = { font: 'arimo-400', fill: k.metal, stroke: k.metal, strokeWidth: 2 }
    return [
      k.layer('Ground', k.p(this.cut, WHITE)),
      k.layer('Coast', k.p('M0 14H18L22 34H42L50 62L62 94L78 112V132H56L44 110L36 60L28 54H0Z', k.metal), k.l('M4 22Q6 40 18 42L36 40L44 62L52 90L62 108M12 46Q30 48 34 46M66 110L70 126', k.struck, 2), k.p('M160 264H288V280H160Z', k.metal), k.l('M165 270H284M165 275.500H284', k.struck, 1.600)),
      k.layer('Resourcefull', k.p('M17 0H213V31H22Z', k.metal), k.text('RESOURCEFULL', { x: 110, y: 22, h: 16.500, w: 180, font: 'archivo-black-400', fill: BLACK, stroke: BLACK, strokeWidth: 0.8 }), k.l('M24 27.500H208', k.struck, 1.800)),
      k.layer('Fort Nelson', k.text('FORT', { ...type, x: 107, y: 77, h: 19, w: 70 }), k.c(163, 65, 8.500, RED, k.metal, 3), k.text('NELSON', { ...type, x: 141, y: 103, h: 19.500, w: 112 })),
      k.layer('Raven', k.p('M112 238L134 230L166 268L160 280H112L100 248Z', k.metal), k.l('M126 240L154 272M112 246L124 272L156 276', k.struck, 2), t('black', BLACK), t('red', RED),
        k.c(102, 145, 7.500, 'none', k.metal, 2.600), k.c(102, 146, 1.800, k.metal), k.l('M101 153Q100 161 104 168M107 151Q112 156 118 156M96 132Q120 134 128 150Q136 168 125 185M151 146L151 153Q160 158 172 157M157 164Q151 172 153 186L143 202M74 192Q82 206 84 226L103 233L108 246M130 222Q144 212 158 214M162 221Q168 230 172 244M70 275Q74 266 80 268Q74 274 78 279M80 284Q84 273 91 276Q84 282 88 287M131 296Q132 284 138 286Q133 292 137 297M146 296Q144 284 149 283Q154 288 152 294', k.metal, 2.400)),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 6))
    ]
  }
}
