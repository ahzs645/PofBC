// The arithmetic of the map (LawMap.jsx): a squarified treemap, and which names fit their blocks.

/** `items` are [id, value]. Returns [id, x, y, width, height] for each, filling the box. */
export function squarify(items, x, y, width, height) {
  const out = []
  const total = items.reduce((sum, [, value]) => sum + value, 0)
  if (!total || width <= 0 || height <= 0) return items.map(([id]) => [id, x, y, 0, 0])
  const list = items.map(([id, value]) => [id, value * width * height / total]).sort((a, b) => b[1] - a[1])
  let at = 0
  while (at < list.length) {
    const side = Math.min(width, height)
    const row = []
    let sum = 0, worst = Infinity
    while (at < list.length) {
      const next = list[at][1], all = sum + next
      const high = Math.max(next, row[0]?.[1] ?? 0)
      const ratio = Math.max(side * side * high / (all * all), all * all / (side * side * next))
      if (ratio > worst) break
      worst = ratio
      row.push(list[at++])
      sum = all
    }
    const depth = sum / side
    let along = 0
    for (const [id, share] of row) {
      const length = share / depth
      out.push(width >= height ? [id, x, y + along, depth, length] : [id, x + along, y, length, depth])
      along += length
    }
    if (width >= height) { x += depth; width -= depth } else { y += depth; height -= depth }
  }
  return out
}

let pen
/** The width of `text` in the page's own font. */
export const textWidth = (text, size, weight = 400) => {
  pen ??= document.createElement('canvas').getContext('2d')
  pen.font = `${weight} ${size}px Inter, system-ui, sans-serif`
  return pen.measureText(text).width
}
const longest = new Map()
/** The widest word of a name: a name is drawn only where that fits, so no word is ever broken. */
export const widestWord = (text, size, weight = 400) => {
  const key = size + '/' + weight + '/' + text
  if (!longest.has(key)) longest.set(key, Math.max(...text.split(/\s+/).map((word) => textWidth(word, size, weight))))
  return longest.get(key)
}

/** How many lines a name takes in `width`. */
export const linesOf = (text, size, weight, width) => {
  const space = textWidth(' ', size, weight)
  let lines = 1, along = 0
  for (const word of text.split(/\s+/)) {
    const wide = textWidth(word, size, weight)
    if (along && along + space + wide > width) { lines++; along = wide } else along += (along ? space : 0) + wide
  }
  return lines
}

/** The block the arrow key moves to: the nearest one mostly in that direction. */
export const neighbour = (boxes, from, [dx, dy]) => {
  const centre = ([, x, y, width, height]) => [x + width / 2, y + height / 2]
  const start = boxes.find(([id]) => id === from)
  if (!start) return null
  const [x, y] = centre(start)
  let best = null, least = Infinity
  for (const box of boxes) {
    if (box === start) continue
    const [u, v] = centre(box)
    const ahead = (u - x) * dx + (v - y) * dy
    if (ahead <= 2) continue
    const far = ahead + Math.abs((u - x) * dy + (v - y) * dx) * 2.2
    if (far < least) { least = far; best = box[0] }
  }
  return best
}
