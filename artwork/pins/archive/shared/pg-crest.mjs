// The City of Prince George's quartered crest from its service pins: a spruce, an engine, crossed
// tools and a hearth. Drawn round 0, 0 with a radius of 73.
export function crest (k, { red = '#9c1622', white = '#e9e8ee', green = '#17382b' } = {}) {
  const m = k.metal
  const line = (d, w = 2.600) => k.l(d, m, w)
  const quarter = (a, b, fill) => k.p(`M0 0V${73 * b}A73 73 0 0 ${a === b ? 0 : 1} ${73 * a} 0Z`, fill, m, 2.600)
  return [
    quarter(-1, -1, red), quarter(1, -1, white), quarter(-1, 1, white), quarter(1, 1, red),
    // Spruce
    k.p('M-28 -64L-38 -45L-34 -46L-43 -28L-38 -30L-46 -13H-41L-49 0H-7L-15 -13H-11L-18 -30L-13 -28L-22 -46L-18 -45Z', green, m, 3),
    // Engine
    line('M17 -37V-55H29V-37M11 -20V-29Q12 -36 19 -36H38L42 -30H54M37 -48H59V-20M43 -44H54V-31H43ZM59 -43L72 -22M64 -34V-20'), k.p('M3 -4L10 -20H70L72 -4Z', m),
    k.p('M16 -14H24V-12H16ZM30 -16H38V-13H30ZM44 -14H50V-11H44ZM55 -17H59V-9H55ZM63 -17H67V-9H63Z', white),
    // Pick, shovel and wheel
    line('M-52 3L-43 8L-11 43M-12 6L-48 47', 3.200), k.c(-30, 22, 11, white, m, 3.200), line('M-37 14L-23 30M-23 14L-37 30', 2.400), line('M-58 28Q-56 44 -38 48', 4.400), k.p('M-22 39L-13 34L-5 52Q-15 53 -22 45Z', m),
    // Hearth
    line('M3 54Q9 47 13 50L26 46L51 44M29 46V34L20 28V21L28 12L41 3L55 12L57 20L49 33L50 44M29 36H48', 3), line('M44 27Q37 26 38 19Q43 13 48 19', 3.200),
    k.l('M-73 0H73M0 -73V73', m, 4), k.c(0, 0, 73, 'none', m, 3)
  ].join('')
}
