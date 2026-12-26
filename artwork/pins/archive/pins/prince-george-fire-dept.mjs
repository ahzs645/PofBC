const RED = '#a5182c'
const BLUE = '#1b4fa6'
const BLACK = '#17171b'

export default {
  id: 'prince-george-fire-dept',
  title: 'Prince George Fire Dept.',
  place: 'Prince George',
  topic: 'prince-george',
  listings: ['183747150316'],
  kind: 'enamel', enamel: 'soft', metal: 'silver',
  size: [290, 300], mm: 14, sizeFrom: 'usual', ground: RED,
  blurb: 'Helmet, ladder and flames packed onto a pin smaller than a fingertip.',
  about: ['The Prince George fire department fits its whole kit on this tiny pin: a black helmet, a ladder, an axe and a hose nozzle, with flames leaping up behind.', 'Two ribbons tie it all together, red for the city and blue for the department. The red enamel is full of glitter.'],
  details: [
    { part: 'Helmet', label: 'The helmet', words: 'A traditional leather-style helmet with a high ridged crown and a broad brim.' },
    { part: 'Flames', label: 'The flames', words: 'The points of the fire make the ragged top edge of the pin.' },
    { part: 'City', label: 'Prince George', words: 'The red ribbon waves across the middle, with small silver capitals.' },
    { part: 'Department', label: 'Fire Dept.', words: 'The blue ribbon swings underneath and curls at the end.' }
  ],
  links: [{ label: 'Prince George identity', to: { view: 'gallery', logos: 'collected-municipality-prince-george' } }],
  backing: { pattern: 'smooth', text: [{ lines: ['made', 'in B.C.'], x: 0, y: -0.26, style: 'raised' }] }, backSeen: true,
  cut: 'M55 31Q62 24 70 31L79 15Q86 9 94 16L103 4Q112 -2 119 4L129 16L148 4Q156 -2 163 5L171 13L191 16L206 24L219 12Q227 6 232 16L234 27L249 27Q257 30 255 39L250 58L261 73L279 80Q286 88 281 100L278 106Q289 116 290 132V164L285 188Q290 196 289 212L286 262Q286 268 279 270Q230 283 170 280L150 279L134 296Q128 301 117 299L80 277L69 253L36 251Q24 243 23 222L6 206Q-1 202 1 194L19 150L49 106L58 92L52 60Z',
  draw(k) {
    const m = k.metal
    const part = (d, fill, w = 3) => k.p(d, fill, m, w)
    const words = (text, along, h, w) => k.pathText(text, { along, h, w, font: 'jost-700', fill: m, stroke: m, strokeWidth: 0.600 })
    return [
      k.layer('Ground', k.p(this.cut, m)),
      k.layer('Flames',
        k.p('M61 38L74 44L86 20L98 34L111 9L122 28L138 26L155 8L163 24L160 46L118 60L100 96L66 98Z', RED), k.p('M174 23L190 24L206 36L222 17L226 36L247 35L240 60L247 74L212 98L178 56Z', RED), k.l('M86 24L92 52M111 14L114 44M154 14L146 40M206 40L204 62M224 22L222 52', m, 2.400)),
      k.layer('Ladder', k.p('M226 82L266 94L262 101L222 90ZM220 97L258 108L254 115L216 104Z', BLACK), k.p('M66 200L30 208V222L96 236L108 230Z', BLACK), k.p('M27 214L92 222V230L29 225Z', RED, m, 3), k.p('M84 254L112 240L122 254L96 268ZM104 272L130 256L140 262L118 286Z', BLACK, m, 3.400)),
      k.layer('Axe', part('M118 193L232 166L246 182L250 204Q236 220 252 233Q170 236 118 193Z', BLACK), k.l('M132 200L214 178M150 214L222 196M176 226L236 214', m, 5), part('M214 176L232 174L242 210L220 212Z', RED), k.p('M160 205L212 194V199L164 210Z', RED)),
      k.layer('Helmet',
        part('M48 124Q50 104 76 104L98 122L134 128Q108 148 78 146Q48 142 48 124Z', BLACK), part('M124 120Q132 74 150 54Q162 44 174 58L218 114Q176 116 126 136Z', BLACK), k.l('M154 66L132 126M156 68L150 122M158 68L172 114M164 64L198 112', m, 2.600),
        k.p('M98 122L110 66Q120 50 136 56L118 126Z', m, k.struck, 1.600), k.p('M108 104L116 72L124 68L114 112Z', BLACK), k.p('M212 98Q225 88 232 96L222 114Z', m)),
      k.layer('City', part('M22 150Q42 142 68 155L58 164L26 166Z', BLUE), part('M226 168Q260 162 283 180Q260 192 238 184Z', BLACK), part('M19 160Q80 160 140 136Q200 113 262 119Q284 122 286 134V177Q230 162 170 179Q100 205 6 195Z', RED), words('PRINCE GEORGE', 'M22 187Q90 187 145 165T282 153', 18, 246)),
      k.layer('Department', part('M74 205L117 194Q160 233 215 234Q245 235 257 231Q240 216 254 203Q268 195 279 207V259Q235 271 185 263Q120 246 74 205Z', BLUE), words('FIRE DEPT.', 'M101 211Q160 260 272 252', 17.500, 162)),
      k.layer('Rim', k.p(this.cut, 'none', m, 6))
    ]
  }
}
