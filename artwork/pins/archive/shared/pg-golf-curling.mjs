// The Prince George Golf & Curling Club's mark: curling rings with a golf ball on a tee.
// Drawn round 0, 0 with an outer radius of 100. `band` widens the dark ring to carry lettering.
export function rings (k, { navy = '#20277f', red = '#c4261f', white = '#eeebe2', inner = 65, ball = 29, up = 0, w = 3 } = {}) {
  const s = inner / 65
  const tee = (d) => k.shift(d, { scale: s, y: -up })
  return [
    k.c(0, 0, 100, navy, k.metal, w), k.c(0, -up, inner, white, k.metal, w),
    k.p(tee('M-28.500 24H28.500L16 64.500Q0 68 -16 64.500Z'), navy), k.l(tee('M-16 63.500L-28.500 24H28.500L16 63.500'), k.metal, w),
    k.p(tee('M-18.500 30.500H18.500L3.500 86Q0 93 -3.500 86Z'), white, k.metal, w),
    k.c(0, -up - 1, ball, red, k.metal, 1.6 * w)
  ].join('')
}
