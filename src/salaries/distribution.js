import { inPeriodDollars } from './inflation.js'

// One set of edges across periods and employers. The tails stay open so that every
// record is counted, including thresholds outside the usual range and negative amounts.
export const edges = [75000, 100000, 125000, 150000, 175000, 200000, 225000, 250000]

export const binCounts = (values) => {
  const counts = Array(edges.length + 1).fill(0)
  for (const value of values) {
    const at = edges.findIndex((edge) => value < edge)
    counts[at < 0 ? edges.length : at]++
  }
  return counts
}

// Linear interpolation between adjacent ordered payments (inclusive, type 7).
export const percentile = (sorted, p) => {
  if (!sorted.length) return null
  const at = (sorted.length - 1) * p / 100
  const left = Math.floor(at)
  return sorted[left] + (sorted[Math.ceil(at)] - sorted[left]) * (at - left)
}

export const distribution = (sorted, label, start, end) => ({
  ...Object.fromEntries([10, 25, 75, 90].map((p) => ['p' + p, Math.round(percentile(sorted, p) * 100) / 100])),
  bins: binCounts(sorted),
  // Adjust each observation before placing it in a band. Scaling counts or
  // relabelling the ticks would not describe the distribution in constant dollars.
  realBins: binCounts(sorted.map((value) => inPeriodDollars(value, label, start, end)))
})

export const sameWindow = (a, b) => a.start === b.start && a.end === b.end
export const consecutive = (before, after) => Date.parse(after.start) - Date.parse(before.end) === 86400000

// Index by date boundaries: a school district and a health authority can have
// the same year label while covering different months.
export const sharedPeriods = (series) => (series[0] ?? []).flatMap((first) => {
  const cells = series.map((list) => list.find((cell) => sameWindow(first, cell)))
  return cells.every(Boolean) ? [{ year: first.year, start: first.start, end: first.end, cells }] : []
})

export const valueOf = (cell, measure, years, real) => real
  ? inPeriodDollars(cell[measure], years[cell.year], cell.start, cell.end) : cell[measure]
