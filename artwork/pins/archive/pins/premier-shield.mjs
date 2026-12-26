const NAVY = '#23246f'
const RED = '#a51c1f'
const WHITE = '#f3f0ea'
const SUN = '#cc5514'

export default {
  id: 'premier-shield',
  title: 'Premier of British Columbia, shield',
  place: 'British Columbia',
  topic: 'public',
  listings: ['387011230692'],
  kind: 'enamel', enamel: 'hard', metal: 'gold',
  size: [259, 300], mm: 22, sizeFrom: 'usual', ground: '#d6aa51',
  blurb: 'The province’s shield with a red setting sun, under a ribbon that says Premier.',
  about: [
    'The shield of British Columbia puts the Union flag above a sun sinking into the Pacific. This version belongs to the premier’s office and says so across the top.',
    'Gold does a lot of the work. It outlines every wave, spreads out in wavy flames round the sun and folds the ends of both ribbons.'
  ],
  details: [
    { part: 'Premier', label: 'Premier', words: 'Raised gold letters on a short blue ribbon bend over the top of the shield.' },
    { part: 'Flag', label: 'The Union flag', words: 'A small gold crown sits where the red bars cross.' },
    { part: 'Sun', label: 'The setting sun', words: 'The sun is a deep orange red, and its flames reach up through three lines of waves.' },
    { part: 'British Columbia', label: 'British Columbia', words: 'The lower ribbon is the widest part of the pin and carries the full name of the province.' }
  ],
  links: [{ label: 'Flag of the Province of British Columbia', to: { view: 'flags', flag: 'cha-1406-flag-2' } }],
  backing: { pattern: 'hammered', fitting: 'butterfly-clutch' }, backSeen: true,
  cut: 'M129.500 0Q94 1 62 13L55 25L26 41Q19 46 24 57L40 58L41 120L37 176L8 191Q2 195 8 200L19 208L2 225Q-1.500 229 2 233Q50 300 129.500 300Q209 300 257 233Q260.500 229 257 225L240 208L251 200Q257 195 251 191L222 176L218 120L219 58L235 57Q240 46 233 41L204 25L197 13Q165 1 129.500 0Z',
  draw(k) {
    const M = k.metal
    const words = { font: 'jost-500', fill: M, stroke: M, strokeWidth: 1.3 }
    const wave = (y) => { let d = `M42 ${y}`; for (let i = 0; i < 6; i++) d += 'q7.300 -5 14.600 0t14.600 0'; return d }
    // A flame: broad at the sun, bent once on its way to the tip.
    const flame = (a, reach, bend) => {
      const at = (r, off) => { const t = (a + off) * Math.PI / 180; return `${(129.500 + r * Math.sin(t)).toFixed(1)} ${(236 - r * Math.cos(t)).toFixed(1)}` }
      const mid = (44 + reach) / 2
      return `M${at(40, -9)}Q${at(mid - 6, -4 + bend)} ${at(mid + 8, -3)}Q${at(reach - 8, -2 - bend / 2)} ${at(reach, 0)}Q${at(reach - 6, 3 - bend / 2)} ${at(mid + 8, 4)}Q${at(mid - 6, 5 + bend)} ${at(40, 9)}Z`
    }
    const flames = [[-65, 84, 6], [-47, 88, 6], [-31, 92, 5], [-15, 100, 5], [1, 99, 4], [17, 100, -5], [33, 96, -5], [49, 90, -6], [66, 85, -6]]
    return [
      k.layer('Ground', k.p(this.cut, M)),
      k.layer('Folds', k.l('M58 26L66 42M30 45L62 34M201 26L193 42M229 45L197 34M12 195L36 184M22 206L38 198M247 195L223 184M237 206L221 198M84 41Q129.500 26 175 41M70 230Q95 246 124 250M189 230Q164 246 135 250M80 240Q100 250 122 254M179 240Q159 250 137 254', k.struck, 2)),
      k.layer('Premier', k.p('M66 15Q129.500 -4 193 15L184 39Q129.500 22 75 39Z', NAVY, M, 3), k.pathText('PREMIER', { along: 'M80 33Q129.500 18.500 179 33', h: 18, w: 106, ...words })),
      k.layer('Flag',
        k.p('M74 46H185L213 68V114H46V68Z', NAVY, M, 3.4), k.l('M75 47L118 70M184 47L141 70M47 112L118 86M212 112L141 86', M, 3.4),
        k.p('M119 46H140V114H119Z', RED, M, 3.6), k.p('M46 71H213V85.500H46Z', RED, M, 3.6), k.p('M120.800 69H138.200V88H120.800Z', RED),
        k.p('M116 83L114.500 73L121 77.500L125 71.500L129.500 76.500L134 71.500L138 77.500L144.500 73L143 83Z', M)),
      k.layer('Sea', k.p('M44 116H215V188Q212 214 188 226L168 232H91L71 226Q47 214 44 188Z', WHITE), k.l([130, 147, 164, 183].map(wave).join(''), M, 3.6)),
      k.layer('Sun', k.p(flames.map((f) => flame(...f)).join(''), M), k.p('M79 236A50.500 50.500 0 0 1 180 236Z', M), k.p('M92 232A37.700 37.700 0 0 1 167 232Q145 236 129.500 251Q114 236 92 232Z', SUN, k.struck, 1.500)),
      k.layer('British Columbia', k.p('M25 212Q72 261 129.500 262Q187 261 234 212L252 230Q202 292 129.500 293Q57 292 7 230Z', NAVY, M, 3), k.pathText('BRITISH COLUMBIA', { along: 'M18 228Q66 285 129.500 286Q193 285 241 228', h: 18.500, w: 246, ...words })),
      k.layer('Rim', k.p(this.cut, 'none', M, 6))
    ]
  }
}
