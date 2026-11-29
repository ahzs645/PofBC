// The Money flows mode's geometry, kept apart from React so it can be tested.
//
// A flow here is bipartite: the chosen organization's bar on one side and its counterparts' bars on
// the other, a ribbon for each reported relationship. The counterparts are the page's own rows
// (MoneyFlowsParts.jsx FlowRows): the ribbons are drawn to the rows as laid out and measured, so a
// row's label, amount and band are one thing. Nothing passes through the organization to
// somewhere else (rule C of the feature's contract): what it received and what it paid are drawn in
// separate diagrams, never as one stream through a hub. Band thickness is proportional to the amount
// within one diagram only; each diagram has its own scale and says so.
//
// A band too thin to see at its scale is not fattened into one that looks to scale: it is drawn as a
// line along the band's middle (`thin`, `line`), in a style the page says means "too small to draw
// to scale".
//
// The accounts perspective uses the same rows-and-ribbons drawing twice, as two separate stacks
// (AccountsFlow): revenue a body recognized and expense it recorded are lines of one statement, not
// payments to anyone, and no line of one side is tied to a line of the other. The two stacks share
// one money scale (`scale`), so their heights compare.

// The ribbon is the Budget mode's (budgetLayout.js), restated here so this mode's chunk does not
// carry the Budget mode's statements with it.

/** Below this thickness, in pixels, a band is drawn as a line instead (see `layoutRibbons`). */
export const THIN = 2

/** A ribbon of constant thickness from (x0, y0) to (x1, y1), its top edges at those points. */
export const ribbon = (x0, y0, x1, y1, thickness) => {
  const mid = (x0 + x1) / 2
  return `M${x0},${y0}C${mid},${y0} ${mid},${y1} ${x1},${y1}L${x1},${y1 + thickness}C${mid},${y1 + thickness} ${mid},${y0 + thickness} ${x0},${y0 + thickness}Z`
}

/** The middle line of a ribbon from (x0, y0) to (x1, y1): what a band too thin to see is drawn as. */
export const ribbonLine = (x0, y0, x1, y1) => {
  const mid = (x0 + x1) / 2
  return `M${x0},${y0}C${mid},${y0} ${mid},${y1} ${x1},${y1}`
}

/**
 * How thick each counterpart's bar is: its amount at the diagram's scale, where the organization's
 * bar is `hubHeight` tall and holds every row drawn. The page gives each row at least this much
 * height (and its label's), so a bar always fits inside its own row.
 */
export const barSizes = (rows, hubHeight) => {
  const total = rows.reduce((sum, row) => sum + row.amount, 0)
  const scale = total > 0 ? hubHeight / total : 0
  return rows.map((row) => row.amount * scale)
}

/**
 * Ribbons for a bipartite flow whose rows the page has laid out: `slots` are the rows as measured
 * (`{ key, amount, top, height }`, in the figure's pixels, in order, positive amounts), and the
 * ribbons are drawn in a strip `width` wide beside them. Each counterpart's bar sits centred in its
 * own row, at the strip's edge next to the row; the organization's bar is at the far edge, centred,
 * holding the bands in order without gaps.
 *
 * The organization's bar is `hubHeight` tall (never taller than the rows), and the bands share it
 * out; or, given `scale` (pixels per dollar), each band is its amount at that scale and the bar is
 * their sum, so two diagrams drawn at one scale can be compared by height. The bar is centred on
 * the rows, or with `align` 'top' starts at their top, so two such bars side by side start level.
 *
 * A band thinner than `thin` pixels is marked `thin`, with `line`, the path along its middle from
 * bar to bar: the page draws that line instead of the band. Its `size` stays the true thickness.
 *
 * `side` 'in' puts the rows (the payers) on the left of the strip and the organization on its
 * right; 'out' puts the organization on the left and the rows (the payees) on the right. Nothing
 * passes through the organization: what it received and what it paid are separate diagrams.
 */
export const layoutRibbons = ({ slots, side = 'out', width, hubHeight, scale = null, align = 'center', node = 10, thin = THIN }) => {
  const total = slots.reduce((sum, slot) => sum + slot.amount, 0)
  const height = slots.reduce((bottom, slot) => Math.max(bottom, slot.top + slot.height), 0)
  const hub = scale !== null ? total * scale : Math.min(hubHeight, height)
  const factor = scale !== null ? scale : total > 0 ? hub / total : 0
  const xRow = side === 'in' ? 0 : width - node
  const xHub = side === 'in' ? width - node : 0
  const hubTop = align === 'top' ? 0 : (height - hub) / 2
  let along = hubTop
  const rows = slots.map((slot) => {
    const size = slot.amount * factor
    const y = slot.top + (slot.height - size) / 2
    const entry = { ...slot, x: xRow, y, size, hubY: along, thin: size < thin }
    entry.path = side === 'in'
      ? ribbon(xRow + node, y, xHub, along, size)
      : ribbon(xHub + node, along, xRow, y, size)
    // The line runs the whole way from the organization's bar to the row, through where the row's bar would be.
    entry.line = side === 'in'
      ? ribbonLine(xRow, y + size / 2, xHub, along + size / 2)
      : ribbonLine(xHub + node, along + size / 2, xRow + node, y + size / 2)
    along += size
    return entry
  })
  return { rows, total, height, node, hub: { x: xHub, y: hubTop, size: hub } }
}

/** A sensible height for the organization's bar: taller with more rows, within bounds. */
export const hubHeightFor = (count, { min = 120, max = 340, per = 30 } = {}) => Math.max(min, Math.min(max, count * per))

/**
 * Two stacks for one statement of operations, revenue and expense, at one scale (`columnHeight` for
 * the larger total), never joined. Each segment keeps its printed amount; negatives are left out of
 * the drawing and listed as rows that say so. `scale` is the pixels per dollar both stacks use.
 */
export const layoutStacks = ({ revenue, expense, columnHeight, top = 8 }) => {
  const positive = (lines) => lines.filter((line) => line.amount > 0)
  const sum = (lines) => positive(lines).reduce((total, line) => total + line.amount, 0)
  const largest = Math.max(sum(revenue), sum(expense))
  const scale = largest > 0 ? columnHeight / largest : 0
  const stack = (lines) => {
    let y = top
    return positive(lines).map((line) => {
      const size = line.amount * scale
      const placed = { ...line, y, size }
      y += size
      return placed
    })
  }
  return { revenue: stack(revenue), expense: stack(expense), scale, height: top + columnHeight }
}
