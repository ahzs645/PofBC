import { percentile } from './distribution.js'
import { medianMoney } from './money.js'
import { isCadEmployer } from './recordAnnotations.js'

// Counts are additive, percentiles are not. Reconcile each source slice with
// its published summary before pooling amounts from the exact same period.
export const combinePeriods = (periods, slugs, files, years, sources) => {
  const groups = periods.map(() => [])
  for (const [i, slug] of slugs.entries()) {
    const indexes = new Map(periods.map(({ cells }, at) => [cells[i].year, at]))
    const counts = periods.map(() => 0)
    const cents = periods.map(() => 0)
    for (const row of files[i]) {
      const at = indexes.get(row[4])
      if (at === undefined || !Number.isFinite(row[2]) || !periods[at].cells[i].sourceIds.includes(row[5])
        || !isCadEmployer(row, slug, years, sources)) continue
      groups[at].push(row[2])
      counts[at]++
      cents[at] += Math.round(row[2] * 100)
    }
    for (const [at, period] of periods.entries()) {
      const cell = period.cells[i]
      if (counts[at] !== cell.count || cents[at] !== Math.round(cell.total * 100)) {
        throw new Error('Employer data and published summary differ')
      }
    }
  }
  return periods.map((period, at) => {
    const pay = groups[at].sort((a, b) => a - b)
    const sum = (read) => period.cells.reduce((total, cell) => total + read(cell), 0)
    const bins = (key) => period.cells[0][key].map((_, i) => sum((cell) => cell[key][i]))
    return { ...period, cells: [{
      year: period.year, start: period.start, end: period.end, count: pay.length,
      mean: Math.round(sum((cell) => Math.round(cell.total * 100)) / pay.length) / 100,
      median: medianMoney(pay), bins: bins('bins'), realBins: bins('realBins'),
      ...Object.fromEntries([10, 25, 75, 90].map((p) => ['p' + p, Math.round(percentile(pay, p) * 100) / 100]))
    }] }
  })
}
