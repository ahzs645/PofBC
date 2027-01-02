// Drawn units start at the top left. Depths are measured from the flat back.
// Each piece is a filled path with a 2D placement, a base Z and a positive rise.
export const circle = (x, y, r) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`
export function rect (x, y, w, h, r = 0) {
  return r ? `M${x + r} ${y}h${w - 2 * r}q${r} 0 ${r} ${r}v${h - 2 * r}q0 ${r} ${-r} ${r}h${2 * r - w}q${-r} 0 ${-r} ${-r}v${2 * r - h}q0 ${-r} ${r} ${-r}Z` : `M${x} ${y}h${w}v${h}h${-w}Z`
}

// The stepped moulding grows wider below the fasteners, while the field
// follows the innermost contour with an uninterrupted vertical edge.
export function shield (i) {
  const b = 980 - i * 1.09
  const rim = Math.max(0, 65 - i * 1.17)
  const x = 65 + i * 0.18
  const step = rim / 4
  const side = x - rim
  const edges = [290, 400, 510, 620]
  const down = edges.map((y, j) => `V${y + i * 1.4}l${step} 12`).join('')
  const up = edges.slice().reverse().map(y => `V${y + i * 1.4 + 12}l${step} -12`).join('')
  return `M${x + 54} ${i * 0.23}H${946 - x}q54 0 54 54${down}V750
    C${1000 - side} ${b - 44} 824 ${b - 132} 728 ${b - 62}
    C660 ${b - 16} 607 ${b} 500 ${b}
    C393 ${b} 340 ${b - 16} 272 ${b - 62}
    C176 ${b - 132} ${side} ${b - 44} ${side} 750${up}
    V${54 + i * 0.23}q0 -54 54 -54Z`
}

export function frame (add, family, ink) {
  if (family === 'rectangle') {
    add(rect(0, 0, 1000, 730), ink.rim, 0, 14)
    add(rect(5, 5, 990, 720), ink.shade, 14, 1)
    add(rect(8, 8, 984, 714), ink.rim, 15, 2)
    add(rect(17, 17, 966, 696), ink.green, 17, 1)
  } else if (family === 'panel') {
    // Twin arched ends, stepped shoulders and a proud bezel on each inset.
    const back = 'M0 160Q0 99 70 99H113Q136 80 177 80C296 80 282 0 500 0S704 80 823 80Q864 80 887 99H930Q1000 99 1000 160V1468Q1000 1622 812 1632C647 1632 650 1720 500 1720S353 1632 188 1632Q0 1622 0 1468Z'
    add(back, ink.shade, 0, 22)
    for (let j = 0; j < 3; j++) {
      add(back, ink.rim, 22 + 3 * j, 1.8, [j * 20 + 2, 2, 0.996 - j * 0.04, 0.994 - j * 0.022])
      add(back, ink.shade, 23.8 + 3 * j, 1.2, [j * 20 + 8, 4, 0.984 - j * 0.04, 0.99 - j * 0.022])
    }
    add(rect(66, 105, 868, 1315, 58), ink.rim, 31, 8)
    for (const [y, height] of [[363, 145], [589, 758]]) {
      add(rect(107, y - 18, 786, height + 36, 34), ink.shade, 39, 2)
      add(rect(112, y - 12, 776, height + 24, 30), ink.highlight, 41, 4)
      add(rect(120, y - 6, 760, height + 12, 26), '#203e3c', 45, 2)
      add(rect(127, y, 746, height, 19), ink.green, 47, 1)
    }
  } else {
    add(shield(0), ink.shade, 0, 13)
    for (const [j, step] of [2, 18, 34, 50].entries()) {
      add(shield(step), j ? ink.shade : ink.highlight, 13 + j * 2, 0.8)
      add(shield(step + 2), ink.rim, 13.8 + j * 2, 1.2)
    }
    add(shield(62), ink.green, 21, 1)
  }
}

// Cast dogwood. The offsets specify the asymmetrical five bracts of the
// field example. Leaves sit below the petals, with a raised vein and centre.
export function dogwood (add, cx, cy, scale, z, mono = false, flat = false) {
  const petal = 'M-3 2C-19 -8 -28 -21 -22 -40Q-18 -48 -6 -51L-1 -47L6 -52C28 -45 31 -19 6 2Z'
  const leaf = 'M-10 6C-27 -20 -22 -40 0 -67C5 -52 39 -30 12 4Z'
  const piece = (d, fill, depth, rise, angle) => add(d, fill, z + depth, rise, [cx, cy, scale, scale, angle])
  if (!flat) for (const a of [-69, 28, 112, 211]) {
    piece(leaf, mono ? '#898c88' : '#10462f', 0, 2.4, a)
    piece('M0 -63Q-7 -27 0 -1Q-21 -27 0 -63Z', mono ? '#b3b5af' : '#2c6a49', 2.4, 0.8, a)
  }
  for (const a of [-20, 52, 124, 196, 268]) {
    piece(petal, mono ? '#bdbcb6' : '#fff9df', flat ? 0 : 3.2, 2.9, a)
    piece('M-2 -4C-15 -14 -20 -28 -15 -42Q-16 -24 -2 -4ZM0 -4Q13 -33 6 -48C18 -40 22 -21 0 -4Z', mono ? '#9d9d96' : '#e3dfca', flat ? 2.9 : 6.1, 0.7, a)
  }
  piece(circle(0, 0, 10.5), mono ? '#75776f' : '#b49331', flat ? 3.6 : 6.8, 2, 0)
  for (let j = 0; j < 7; j++) piece(circle(0, j ? 6 : 0, 2.2), mono ? '#cccfc6' : '#ead161', flat ? 5.6 : 8.8, 1, j * 60)
}

// A reduced drawing of the particular inset relief, with inward-facing
// antlered supporters, conifers, Union device, waves and a rising sun.
export function crest (add) {
  const dark = '#616761', mid = '#a8aaa2', bright = '#d3d2c9'
  add('M177 148C331 148 307 41 500 41S669 148 823 148V213Q587 269 500 233Q413 269 177 213Z', dark, 39, 2)
  for (const dir of [1, -1]) {
    const put = (d, ink, depth, h) => add(d, ink, depth, h, [500, 0, dir, 1])
    for (const [x, y, k] of [[276, 154, 0.65], [238, 135, 0.96], [201, 118, 1.22]]) {
      add('M0 0L-21 33H-9L-29 54H-12L-32 75H-3V87H3V75H32L12 54H29L9 33H21Z', mid, 41, 4, [500 + dir * x, y, dir * k, k])
    }
    put('M124 101L105 87L134 83L147 70L164 86L159 113Q191 130 170 170L190 202L182 214L156 188L147 215L127 220L137 203L135 175L121 151L106 156L83 138L91 132L112 143L133 127L140 103Z', bright, 41, 5)
    put('M145 83Q116 68 112 49L118 46L126 58L128 38L135 37L136 64L151 73L156 35L163 40L164 63L179 53L186 38L191 45L187 61L162 80Z', mid, 41, 4)
    put('M149 119Q176 137 156 173L142 155Q153 147 149 119Z', mid, 46, 2)
    put(circle(137, 89, 3), dark, 46, 1)
  }
  add('M413 74H587V146Q587 199 500 222Q413 199 413 146Z', bright, 41, 5)
  add('M419 80H581V141H419Z', dark, 46, 1)
  add('M419 80H433L491 99V80H509V99L567 80H581V88L526 105H581V117H526L581 133V141H566L509 123V141H491V123L434 141H419V133L474 117H419V105H474L419 88Z', bright, 47, 2)
  for (const i of [0, 1]) add('M0 0Q19 -9 38 0T76 0T114 0T152 0V7Q133 -2 114 7T76 7T38 7T0 7Z', dark, 46, 1, [424 + 9 * i, 152 + i * 14, 1 - i * 0.12, 1])
  add('M449 188Q500 156 551 188Q500 236 449 188Z', mid, 47, 2)
  dogwood(add, 500, 236, 0.53, 46, true, true)
}

export function mule (add) {
  add('M368 130L567 121L612 153L631 192L374 192Z', '#dad6c4', 22, 3)
  add('M426 152L441 139L491 140L512 131L509 116L519 127L527 119L526 135L543 146L540 153L519 147L509 163L525 173L527 186L519 186L516 176L496 167L489 181L493 190L484 190L480 180L484 164L453 164L445 175L453 187L444 187L433 174L439 162L422 177L423 187L415 187L415 173L433 151L414 156L405 167L406 155Z', '#5b3623', 25, 3)
  add(rect(446, 132, 40, 24, 5), '#2a201e', 28, 3)
}
