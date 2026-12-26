// What a pin's drawing says about its surface: which of its colours are plated metal and which are
// enamel or ink, and from that the relief and the finish of every point of the face. Pure pixels,
// so the 3D view (from a canvas) and the catalogue's GLBs (from a script) make the same surface.

/** Metal as the photographed pins' drawings paint it, and the darker lines struck into that metal. */
const PLATED = ['#d6aa51', '#d3ac63', '#bc913b', '#e6bb5c', '#ffe097', '#a47830', '#b39459', '#dab34d', '#ddc379', '#e9cb8d', '#d6c9ab']
const STRUCK = ['#7d5721', '#765224', '#846024', '#9f713b', '#79542c', '#62442c', '#4e4437', '#524636']

/** A drawing's colours, sorted into plated metal, lines struck into it, and everything else. */
export function facePalette (svg) {
  const body = svg.replace(/<defs>[\s\S]*?<\/defs>/g, '')
  const colours = [...new Set([...body.matchAll(/(?:fill|stroke)="(#[0-9a-f]{6})"/gi)].map(([, hex]) => hex.toLowerCase()))]
  return {
    metals: colours.filter((hex) => PLATED.includes(hex)),
    struck: colours.filter((hex) => STRUCK.includes(hex)),
    enamels: colours.filter((hex) => !PLATED.includes(hex) && !STRUCK.includes(hex))
  }
}

const rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16))
const nearest = (colours, r, g, b) => {
  let best = Infinity
  for (const [cr, cg, cb] of colours) {
    const d = (r - cr) ** 2 + (g - cg) ** 2 + (b - cb) ** 2
    if (d < best) best = d
  }
  return Math.sqrt(best)
}

/** Two passes of a box blur: the soft shoulder where enamel meets a line. */
function soften (field, width, height, radius) {
  let from = field
  for (let pass = 0; pass < 2; pass++) {
    const across = new Float32Array(from.length)
    for (let y = 0; y < height; y++) {
      const row = y * width
      const at = (x) => from[row + Math.max(0, Math.min(width - 1, x))]
      let sum = 0
      for (let x = -radius; x <= radius; x++) sum += at(x)
      for (let x = 0; x < width; x++) { across[row + x] = sum; sum += at(x + radius + 1) - at(x - radius) }
    }
    const down = new Float32Array(from.length)
    const size = (2 * radius + 1) ** 2
    for (let x = 0; x < width; x++) {
      const at = (y) => across[Math.max(0, Math.min(height - 1, y)) * width + x]
      let sum = 0
      for (let y = -radius; y <= radius; y++) sum += at(y)
      for (let y = 0; y < height; y++) { down[y * width + x] = sum / size; sum += at(y + radius + 1) - at(y - radius) }
    }
    from = down
  }
  return from
}

/**
 * How far every point of a sculpted face swells, 0 at the struck line round a part to 1 on its
 * crown. A line with the same part on both sides is modelling (fur, a fold) and is only cut into it.
 * @param {Uint8Array} lines  1 where the drawing has a struck line.
 * @param {number} reach      Pixels from a part's edge to its crown.
 */
export function swell (lines, width, height, reach) {
  const count = lines.length
  const piece = new Int32Array(count)
  const stack = []
  let pieces = 0
  const edge = [] // for each piece, whether it is a line that parts two others
  for (const line of [0, 1]) {
    for (let s = 0; s < count; s++) {
      if (lines[s] !== line || piece[s]) continue
      const id = ++pieces
      let beside = 0; let parts = false
      piece[s] = id; stack.push(s)
      while (stack.length) {
        const i = stack.pop(); const x = i % width
        for (const j of [x ? i - 1 : -1, x < width - 1 ? i + 1 : -1, i - width, i + width]) {
          if (j < 0 || j >= count) continue
          if (lines[j] === line) { if (!piece[j]) { piece[j] = id; stack.push(j) } } else if (line) {
            if (!beside) beside = piece[j]
            else if (beside !== piece[j]) parts = true
          }
        }
      }
      edge[id] = parts
    }
  }
  // Distance to the nearest parting line, in two sweeps.
  const far = new Float32Array(count)
  for (let i = 0; i < count; i++) far[i] = edge[piece[i]] ? 0 : reach
  const step = (i, j, d) => { if (far[j] + d < far[i]) far[i] = far[j] + d }
  for (let y = 0; y < height; y++) for (let x = 0; x < width; x++) {
    const i = y * width + x
    if (x) step(i, i - 1, 1)
    if (y) { step(i, i - width, 1); if (x) step(i, i - width - 1, Math.SQRT2); if (x < width - 1) step(i, i - width + 1, Math.SQRT2) }
  }
  for (let y = height - 1; y >= 0; y--) for (let x = width - 1; x >= 0; x--) {
    const i = y * width + x
    if (x < width - 1) step(i, i + 1, 1)
    if (y < height - 1) { step(i, i + width, 1); if (x) step(i, i + width - 1, Math.SQRT2); if (x < width - 1) step(i, i + width + 1, Math.SQRT2) }
  }
  return far.map((d) => Math.sqrt(1 - (1 - d / reach) ** 2))
}

/**
 * The face's normal map and finish map (green roughness, blue metalness, as three.js and glTF read
 * them), as RGBA bytes.
 * @param {Uint8Array|Uint8ClampedArray} pixels  The drawing, RGBA.
 * @param {{ metals: string[], struck?: string[], enamels?: string[] }} palette
 * @param {{ pixelsPerMm: number, depth: number, roughness: number }} surface  How far the lines stand
 *   above the enamel, in mm, and the enamel's roughness. `sculpt` rounds up each part a struck line
 *   encloses: `{ reach, rise }`, how far in from the line its crown is and how high, in mm.
 */
export function reliefPixels (pixels, width, height, { metals, struck = [], enamels = [] }, { pixelsPerMm, depth, roughness, sculpt }) {
  const [raised, sunk, flat] = [metals, struck, enamels].map((colours) => colours.map(rgb))
  let level = new Float32Array(width * height)
  const finish = new Uint8Array(width * height * 4)
  const normal = new Uint8Array(width * height * 4)
  const lines = sculpt && new Uint8Array(width * height)
  let last = -1; let metal = 0; let up = 0; let rough = roughness; let cut = 0
  for (let i = 0; i < level.length; i++) {
    const k = i * 4
    const key = (pixels[k] << 16) | (pixels[k + 1] << 8) | pixels[k + 2]
    // Flat colour runs for hundreds of pixels at a time.
    if (key !== last) {
      last = key
      const plated = nearest(raised, pixels[k], pixels[k + 1], pixels[k + 2])
      const line = nearest(sunk, pixels[k], pixels[k + 1], pixels[k + 2])
      const near = Math.min(plated, line)
      // Within 20 of a metal is metal and past 60 is not, with anti-aliased edges in between; a
      // colour closer to one of the enamels is that enamel.
      metal = nearest(flat, pixels[k], pixels[k + 1], pixels[k + 2]) < near ? 0 : Math.max(0, Math.min(1, (60 - near) / 40))
      up = line < plated ? metal * 0.45 : metal
      cut = line < plated && metal > 0.5 ? 1 : 0
      rough = roughness + ((line < plated ? 0.5 : 0.33) - roughness) * metal
    }
    level[i] = up
    if (lines) lines[i] = cut
    finish.set([255, Math.round(255 * rough), Math.round(255 * metal), 255], k)
  }
  if (depth > 0) level = soften(level, width, height, Math.max(1, Math.round(0.06 * pixelsPerMm)))
  if (sculpt) {
    // Softened twice: once so the crown has no crease along its middle, and once over the cuts.
    const round = soften(swell(lines, width, height, sculpt.reach * pixelsPerMm), width, height, Math.max(1, Math.round(0.13 * pixelsPerMm)))
    for (let i = 0; i < level.length; i++) level[i] += round[i] * sculpt.rise / depth
  }
  const slope = depth * pixelsPerMm / 2
  for (let y = 0; y < height; y++) for (let x = 0; x < width; x++) {
    const i = y * width + x
    const dx = (level[x < width - 1 ? i + 1 : i] - level[x ? i - 1 : i]) * slope
    const dy = (level[y < height - 1 ? i + width : i] - level[y ? i - width : i]) * slope
    const n = 127 / Math.hypot(dx, dy, 1)
    normal.set([128 - dx * n, 128 + dy * n, 128 + n, 255], i * 4)
  }
  return { normal, finish }
}
