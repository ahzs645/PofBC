// Retain the published cent precision while keeping whole-dollar disclosures uncluttered.
const wholeDollars = new Intl.NumberFormat('en-CA', {
  style: 'currency', currency: 'CAD', minimumFractionDigits: 0, maximumFractionDigits: 0
})
const dollarsAndCents = new Intl.NumberFormat('en-CA', {
  style: 'currency', currency: 'CAD', minimumFractionDigits: 2, maximumFractionDigits: 2
})

export const formatMoney = (value, missing = '—', currency = 'CAD') => {
  if (value === null || value === undefined || !Number.isFinite(value)) return missing
  if (currency === 'unverified') return `${value.toLocaleString('en-CA')} (currency unverified)`
  if (currency !== 'CAD') return new Intl.NumberFormat('en-CA', { style: 'currency', currency,
    currencyDisplay: 'symbol', minimumFractionDigits: Number.isInteger(value) ? 0 : 2, maximumFractionDigits: Number.isInteger(value) ? 0 : 2 }).format(value)
  return (Number.isInteger(value) ? wholeDollars : dollarsAndCents).format(value)
}

/** Median of monetary observations, rounded to the nearest cent only when the midpoint needs it. */
export const medianMoney = (values) => {
  if (!values.length) return null
  const sorted = [...values].sort((a, b) => a - b)
  const middle = Math.floor(sorted.length / 2)
  if (sorted.length % 2) return sorted[middle]
  const lowerCents = Math.round(sorted[middle - 1] * 100)
  const upperCents = Math.round(sorted[middle] * 100)
  return Math.round((lowerCents + upperCents) / 2) / 100
}

/**
 * A summary of many records (a median, an average) in whole dollars. Individual records keep the
 * cents they were published with; a statistic's cents are false precision.
 */
export const formatSummaryMoney = (value, missing = '—', currency = 'CAD') =>
  formatMoney(Number.isFinite(value) ? Math.round(value) : value, missing, currency)

/**
 * A summary amount for a tile: whole dollars below a million, then "$4.0M" and "$2.92B", so it is
 * never longer than "$999,999". The tile gives the exact amount in its title and to a screen reader.
 */
export const formatTileMoney = (value, missing = '—') => {
  if (!Number.isFinite(value)) return missing
  const size = Math.abs(value)
  const sign = value < 0 ? '-' : ''
  // Each limit is where the smaller unit would round up to 1,000 of itself.
  if (size >= 999.95e6) return `${sign}$${(size / 1e9).toFixed(size >= 99.995e9 ? 0 : 2)}B`
  if (size >= 999_999.5) return `${sign}$${(size / 1e6).toFixed(1)}M`
  return formatSummaryMoney(value)
}
