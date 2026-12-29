import catalogue from './catalogue.json'

// Placements are indexed by the one-based example in a street sign's URL. Keep the
// search index small and avoid drawing every coat of arms to find the marks in use.
export const icons = Object.entries(catalogue).map(([key, entry]) => ({ key, ...entry }))
export const iconByKey = new Map(icons.map((entry) => [entry.key, entry]))
const placements = new Map()
for (const { key, uses } of icons) {
  for (const [id, numbers] of Object.entries(uses)) {
    for (const n of numbers) {
      const pair = id + '/' + n
      if (!placements.has(pair)) placements.set(pair, [])
      placements.get(pair).push(key)
    }
  }
}

export const exampleIcons = (id, n) => placements.get(id + '/' + n) ?? []

export const iconTerms = (id, n) => {
  const keys = exampleIcons(id, n)
  if (!keys.length) return ''
  const terms = keys.map((key) => {
    const { title, family, uses } = iconByKey.get(key)
    const repeated = Object.values(uses).flat().length > 1
    return [title, family, repeated ? 'shared' : ''].join(' ')
  })
  return ' icon ' + terms.join(' ')
}

// The example can be edited. Read the marks actually drawn so the imprint on
// Robson Street disappears for Expo Boulevard and the two Langford inks switch.
export const drawnIcons = (svg) =>
  [...new Set(Array.from(svg.matchAll(/<g data-street-icon="([^"]+)"/g), (match) => match[1]))]
