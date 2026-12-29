// The upstream kit reserves arrow space as it measures each row. Preserve that
// calculation. Its arrow is the only 16-point polygon in these four recipes.
export function guideArrows(d, keys) {
  const arrows = d.items.filter((item) => item.kind === 'path' && /^M[-.\d]+,[-.\d]+( [-.\d]+,[-.\d]+){15}Z$/.test(item.d))
  if (arrows.length !== keys.length) throw new Error('Check street guide arrow positions')
  arrows.forEach((item, i) => {
    const key = keys[i]
    if (key !== 'arrow-kelowna-large') {
      item.guideIcon = key
      return
    }
    const points = item.d.slice(1, -1).split(' ').map((pair) => pair.split(',').map(Number))
    const [xs, ys] = [0, 1].map((axis) => points.map((p) => p[axis]))
    const mid = (values) => (Math.min(...values) + Math.max(...values)) / 2
    const width = (Math.max(...xs) - Math.min(...xs)) * 1.046
    Object.assign(item, { kind: 'icon', key, x: mid(xs), y: mid(ys), width, height: width })
  })
  return d
}
