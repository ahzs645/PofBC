const COAST = 'M31 113Q38 121 41 136Q50 158 51.500 176Q48 196 48 229Q62 236 73 250Q86 268 88 297'

export default {
  id: 'bc-ten-year-service',
  title: 'Ten years of service',
  place: 'British Columbia',
  topic: 'public',
  listings: ['820312580529'],
  kind: 'enamel', enamel: 'soft', metal: 'brass',
  size: [258, 300], mm: 25, sizeFrom: 'usual', ground: '#62442c',
  blurb: 'A map of the province in antiqued brass, given for ten years on the job.',
  about: [
    'British Columbia makes a good pin all by itself. The slanting northern border, the long coast and the two big islands give this one its outline.',
    'There is no colour at all, only raised brass over a dark, rough field, with the words 10 Year service standing up in the middle of the map.'
  ],
  details: [
    { part: 'Border', label: 'The borders', words: 'A rounded brass ridge follows the Rockies down the right side and the 49th parallel along the foot.' },
    { part: 'Coast', label: 'The coast and islands', words: 'Haida Gwaii and Vancouver Island are drawn as leaf shapes tucked against the mainland.' },
    { part: 'Words', label: '10 Year service', words: 'The number is the largest thing on the pin, in heavy plain figures.' }
  ],
  links: [{ label: 'Flag of the Province of British Columbia', to: { view: 'flags', flag: 'cha-1406-flag-2' } }],
  backing: { pattern: 'hammered', fitting: 'butterfly-clutch' }, backSeen: true,
  cut: 'M9 2Q11 0 15 0.500L190 40Q198 42 197 51L188 96C184 118 178 136 177 156Q176 172 188 186Q208 206 224 221Q240 236 249 257Q258 276 258 288Q257 295 248 295.500L102 298Q88 300 78 300Q62 300 48 283C38 268 30 254 18 246Q9 240 10.500 234Q13 226 27 224.500L41.500 224Q41 200 43.500 178Q34 178 27 167C20 154 14 141 5 130Q-1 122 0.500 117Q3 111 14 110.500L30.500 112Q31 99 38 90Q45 80 37 71Q25 62 22 48Q18 26 9 10Q6 5 9 2Z',
  draw(k) {
    const words = { font: 'arimo-700', fill: k.metal, stroke: k.metal, strokeWidth: 1.6 }
    return [
      k.layer('Ground', k.p(this.cut, k.struck)),
      k.layer('Coast', k.l(COAST, k.metal, 8)),
      k.layer('Words', k.text('10', { x: 110, y: 125, h: 40, w: 58, ...words }), k.text('Year', { x: 117, y: 191, h: 25, w: 78, ...words }), k.text('service', { x: 123, y: 233, h: 26, w: 126, ...words })),
      k.layer('Border', k.p(this.cut, 'none', k.metal, 15))
    ]
  }
}
