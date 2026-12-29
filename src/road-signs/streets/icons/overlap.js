// Each 512-square binary mask starts with a gap. A byte of 255 continues
// the current run. All other bytes finish the run and toggle gap/ink.
export const SIDE = 512
export const unpack = (encoded) => {
  const data = atob(encoded)
  const bitmap = new Uint8Array(SIDE * SIDE)
  let start = 0
  let ink = false
  for (let i = 0; i < data.length; i++) {
    const length = data.charCodeAt(i)
    const end = start + length
    if (ink) bitmap.fill(1, start, end)
    start = end
    if (length < 255) ink = !ink
  }
  if (start > bitmap.length || ink) throw new Error('Invalid street icon mask')
  return bitmap
}

// A silhouette can be a close match despite very different edge detail. For each
// inner edge pixel, look for the other boundary within a four-pixel circle.
// All masks have a 16-pixel blank margin after the 480-pixel fit.
const offsets = []
for (let y = -4; y <= 4; y++) {
  for (let x = -4; x <= 4; x++) {
    if (x * x + y * y <= 16) offsets.push(y * SIDE + x)
  }
}

export const edgeAgreement = (regions) => {
  const edges = new Uint8Array(regions.length)
  for (let i = SIDE + 1; i < regions.length - SIDE - 1; i++) {
    if (!regions[i]) continue
    const inside = regions[i - 1] & regions[i + 1] &
      regions[i - SIDE - 1] & regions[i - SIDE] & regions[i - SIDE + 1] &
      regions[i + SIDE - 1] & regions[i + SIDE] & regions[i + SIDE + 1]
    edges[i] = regions[i] & ~inside
  }
  let a = 0, b = 0, matchA = 0, matchB = 0
  for (let i = 0; i < edges.length; i++) {
    if (!edges[i]) continue
    let near = 0
    for (const delta of offsets) {
      near |= edges[i + delta]
      if (near === 3) break
    }
    if (edges[i] & 1) {
      a++
      if (near & 2) matchA++
    }
    if (edges[i] & 2) {
      b++
      if (near & 1) matchB++
    }
  }
  // Harmonic mean of the matching fractions in the two directions, in percent.
  const total = b * matchA + a * matchB
  return total ? 200 * matchA * matchB / total : 0
}

export const compare = (first, second, reflect = false) => {
  const regions = new Uint8Array(SIDE * SIDE)
  const counts = [0, 0, 0, 0]
  for (let i = 0; i < regions.length; i++) {
    // Flipping the low nine bits reverses just the x coordinate.
    const label = first[i] + 2 * second[reflect ? i ^ (SIDE - 1) : i]
    regions[i] = label
    counts[label]++
  }
  const union = counts[1] + counts[2] + counts[3]
  return { regions, overlap: union ? 100 * counts[3] / union : 0, counts }
}
