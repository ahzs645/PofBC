// Which years along a row of bars get a label, from the row's measured width (parts.jsx).

/** A year's label at 10px ("23/24", the widest), the space the step leaves between two, and the least
    there may be where one is set against an end. */
const LABEL_WIDTH = 28
const LABEL_STEP = 10
const LABEL_GAP = 5

/**
 * Which of `count` columns across `width` pixels carry a year label: every so many, as many as fit,
 * counted from `chosen` so that it always has one and the rest keep an even step from it. `pointed`,
 * the column under the pointer or the keyboard, has one while it is. A label that centred under its
 * column would run past either end of the chart is set against that end instead, and any label that
 * would then touch one already placed (the pointed one first, then the chosen) is left out. Before the
 * width is known every label is shown, centred.
 */
export const labelPlan = (count, width, chosen = -1, gap = 0, pointed = -1) => {
  if (!width) return Array.from({ length: count }, () => ({ shown: true }))
  const column = (width - gap * (count - 1)) / count
  const stride = Math.max(1, Math.ceil((LABEL_WIDTH + LABEL_STEP) / Math.max(column + gap, 1)))
  const plan = Array.from({ length: count }, (_, at) => {
    const start = at * (column + gap)
    const centre = start + column / 2
    const edge = centre < LABEL_WIDTH / 2 ? 'start' : width - centre < LABEL_WIDTH / 2 ? 'end' : undefined
    const left = edge === 'start' ? start : edge === 'end' ? start + column - LABEL_WIDTH : centre - LABEL_WIDTH / 2
    return { shown: false, edge, left }
  })
  const placed = []
  const place = (at) => {
    const { left } = plan[at]
    if (placed.some((other) => Math.abs(other - left) < LABEL_WIDTH + LABEL_GAP)) return
    placed.push(left)
    plan[at].shown = true
  }
  const inside = (at) => at >= 0 && at < count
  if (inside(pointed)) place(pointed)
  if (inside(chosen)) place(chosen)
  for (let at = inside(chosen) ? chosen % stride : 0; at < count; at += stride) if (!plan[at].shown) place(at)
  return plan.map(({ shown, edge }) => ({ shown, edge }))
}
