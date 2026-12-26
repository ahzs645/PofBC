// Mr. PG, Prince George's man of squared logs, for every pin he stands on.
//   head(k, style)      his face in the hard hat, 68 wide, drawn at x 55 to 123, y 1 to 77
//   waving(k, style)    the city's classic pose: one boot on a stump, axe at his side, arm up.
//                       227 by 300, body x 28 to 182, y 1 to 246. Place it with k.move(x, y, markup, scale)
//   axe, stump, spruce, letters   his things, each at the place the classic pose has them
//   timber(k, d, fill)  one log: enamel inside a raised metal line, which lies outside the shape
// Styles name the colours: { line, front, side, face, cap, nose, letter, blade, wood, bark }.

const style = (k, given) => {
  const line = given.line ?? k.metal
  const side = given.side ?? '#8a3840'
  const front = given.front ?? '#e6d39a'
  return { line, front, side, face: front, cap: '#14182b', nose: side, letter: side, blade: '#e9ebea', handle: side, bark: front, wood: side, w: 2.4, ...given }
}
export const timber = (k, d, fill, line = k.metal, w = 2.4) => k.p(d, line, line, 2 * w) + k.p(d, fill)
const HAT = 'M57.5 41C58 22 70 6.500 90 6.200C107 6.500 117.500 20 118 36.500Q115.500 27 108 23Q99 18.800 90 18.800Q77 18.800 71 26.500Q66 34 57.500 41Z'

export function head(k, given = {}) {
  const s = style(k, given)
  const ink = s.ink ?? s.cap
  return [
    k.p('M80 76C69 72 63 66 60.500 58.500C55 59 53.500 53 55 47Q55.300 43.500 57 42C56 18 71 3 89.500 2.500C108 2.500 119 17 119.800 36Q124 41 122.500 50Q121 57.500 116 57C113.500 65 107 73 98 76.500Z', s.face, s.line, s.w),
    timber(k, HAT, s.cap, s.line, 0.7 * s.w),
    k.p('M88 5.500V12M94 5.500V12', 'none', s.line, 2.4),
    k.p('M71.500 28Q79 21.500 90 21.500Q101 21.500 109 26.500Q91 32 71.500 28Z', s.cap, s.line, 1.4),
    k.p('M75 39.200C76 33.500 80.500 31.200 87.500 31.700L86.500 34.300C81.500 34.300 79 36 77.500 39.400ZM101.500 33C106.500 31.500 110 34 110.500 38.200L107.300 37.600C106.500 35.500 105 35 101.800 35.500Z', ink),
    k.c(85, 43.5, 4.6, ink), k.c(102.5, 42.3, 4.1, ink), k.c(83.7, 41.6, 1.4, s.glint ?? s.face), k.c(101.2, 40.8, 1.3, s.glint ?? s.face),
    k.p('M91 49.500L102 47.500V53L91 55ZM104.500 47.200L108.700 47V52L104.500 52.700Z', s.nose, s.nose, 1),
    k.p('M71.500 62.500L81 55.500Q80.500 58.500 83 60.500C91 64 98 62.500 105 58.200C103 65 98 67.500 91 67.300C85 66.500 81.500 64 79.500 60.800Z', ink)
  ].join('')
}

/** P over G, in the cut-log letters he wears down his front. */
export const letters = (k, fill) => k.p('M86.500 92H104.200V106L99 110.300H92.300V121H86.500ZM92 97V105.500H97.500Q99.300 101 97.500 97ZM87 131Q90 126.300 97 126.500Q102.500 126.500 102.500 129.500L101.500 133.500H94.500Q92 134 92 138V149.500H97.500V143H95V139H102V151.500L98 155H87Z', fill)

export const spruce = (k, x, y, h, fill) => k.move(x, y, k.p('M0 0L5 11H2.800L9 23H5.500L12 36H3V42H-3V36H-12L-5.500 23H-9L-2.800 11H-5Z', fill), h / 42)

export function axe(k, given = {}) {
  const s = style(k, given)
  return timber(k, 'M49.500 166H58L52.500 211H43.500Z', s.handle, s.line, s.w) + k.p('M35.500 202L42.500 210L56 214.500Q59 226 52 240Q44 228.500 31 226.500Q28.500 212 35.500 202Z', s.blade, s.line, s.w)
}

export function stump(k, given = {}) {
  const s = style(k, given)
  return [
    k.p('M94 206Q99 202 103 208L110 214L144 211L145.500 222L152 245L131 246L117 242.500L96 245L76 237Z', s.bark, s.line, s.w),
    k.p('M93 215.500L112.500 220.500L104.500 236L98.500 232.500L94 241L78.500 236Z', s.wood),
    k.p('M117.500 221.500L119.500 233L116 242H108.500L114 231ZM123.500 222H129L133 230H138.500L143.500 241L138.500 242.500L136 234.500L134.500 243.500L130.500 241Z', s.wood),
    k.p('M94 211Q98 206 101.500 210L107 215.500H141.500Q132 221 117 220.500Q101 219 94 211Z', s.wood)
  ].join('')
}

const FRONT = {
  raised: 'M98 77.500L130 70.500L147.500 37L149.200 15.500L157.500 14L167 10Q176.500 9.500 180.800 20.500L173 37L163.500 43.500L143.500 80L113 92L77 88.500Z',
  thigh: 'M112 144.500L132 148.500L142 159.500L140 165H77V158H112Z',
  shin: 'M118 163H140L121.500 201L138.500 204.500L143 211.500Q129 218 111 215.500L102.500 207Z',
  leg: 'M61 167L68 160L88 161L74.500 237.500L57.500 237L59.500 220Z',
  torso: 'M76.500 86.500L112 81L113 92L112 164H77Z',
  hip: 'M62 86L74 90.500L75.500 102L62 111L61 130L58.500 141Q63 158 51 166L44.500 161L43.500 151L51 143L30 115.500Z'
}
const SIDE = {
  shoulders: 'M64 82.500L80 78Q89 86.500 98 78L109.500 80.500L77 87.500Z', collar: 'M80.500 76H97.500Q89 83.500 80.500 76Z',
  upper: 'M107.500 79.500L130 73L134 76L110 83.500Z', fore: 'M131.500 70L148.800 36.500L151 17.500L154 17Q153.500 21.500 158 21L169.500 13.500Q174 15.500 171.500 21.500Q167 29.500 160.500 33L155 38L136.500 74Z',
  thigh: 'M112.500 148.500L131 151.500L138.500 158.500H112.500Z', shin: 'M118.500 166H128L109.500 208.500L103 205.500Z', boot: 'M119.500 203L136 206L134.500 208.800L119 206.500Z',
  leg: 'M61.500 168L68 162.500L74.500 167.500L68.500 216L66 222L59.500 220.500Z',
  flank: 'M75.500 90.500V160L70 159.500L69 151.500L62 137V111L75 102.500Z',
  arm: 'M62 87L72.500 91L41.500 113.500L31.500 115Z', wrist: 'M31.500 116.500L41 117L53.500 141L58.500 146.500Q56.500 152 52 153.500L51 162L47 162.500Q43 156 46 151L52.500 143Z'
}

export function waving(k, given = {}) {
  const s = style(k, given)
  const front = (name) => k.p(FRONT[name], s.front, s.line, s.w)
  const side = (name) => timber(k, SIDE[name], s.side, s.line, 0.75 * s.w)
  return [
    axe(k, s), front('leg'), side('leg'), stump(k, s), front('thigh'), front('shin'), side('thigh'), side('shin'), side('boot'),
    front('raised'), side('upper'), side('fore'), front('torso'), side('flank'), side('shoulders'), side('collar'),
    front('hip'), side('arm'), side('wrist'), letters(k, s.letter), head(k, s)
  ].join('')
}
