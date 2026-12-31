// Records as CSV, for a spreadsheet. Cells that a spreadsheet would run as a formula are prefixed
// with an apostrophe; amounts stay numbers.

const cell = (value) => {
  if (value === null || value === undefined) return ''
  if (typeof value === 'number') return Number.isFinite(value) ? String(value) : ''
  const text = String(value)
  return `"${(/^[=+\-@\t\r]/.test(text) ? `'${text}` : text).replaceAll('"', '""')}"`
}

export const csvRows = rows => rows.map((row) => row.map(cell).join(',')).join('\r\n') + '\r\n'

export const csvText = (header, rows) => csvRows([header, ...rows])
