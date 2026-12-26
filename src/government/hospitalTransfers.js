import { formatDate } from '../site/dates.js'

// Transfers of property and obligations do not establish succession or accountability.
const assets = {
  assets_and_liabilities_transferred_to: 'Assets and liabilities',
  assets_transferred_to: 'Assets',
  partial_assets_transfer_directed: 'Part of the assets',
  assets_transfer_directed: 'Assets',
  assets_rights_and_liabilities_transferred_to: 'Assets, rights and liabilities'
}

export const transferClaim = ({ subject, recipient, date, deadline, scope, conditions }) => {
  const when = deadline ? `due by ${formatDate(deadline)}` : `on ${formatDate(date)}`
  return `${subject} to ${recipient.name} ${when}${scope ? ` (${scope})` : ''}${conditions ? `. ${conditions}` : ''}`
}

// Use only registered local IDs or a reviewed health body with the exact recorded
// name in the transfer year. Never resolve a body from today's spelling or geography.
export const indexHospitalTransfers = (districts, historical, { dayOf, startOf, lifespanOf }) => {
  const local = new Map(districts.map((record) => [record.id, record]))
  const health = new Map(historical.filter((record) => record.kind === 'health-authority').map((record) => [record.id, record]))
  const rows = new Map()
  const add = (id, row) => {
    if (!rows.has(id)) rows.set(id, [])
    rows.get(id).push(row)
  }

  // A link selects a whole diagram year. A recipient must be identified on the
  // dated instrument and still be visible at the end of that year with unknowns hidden.
  const party = (body, year, date) => {
    if (!body) return null
    const day = dayOf(year)
    const life = lifespanOf(body)
    if (Number(day.slice(0, 4)) !== year || !life.from || startOf(life.from) > (date ?? day)) return null
    if (life.to && startOf(life.to) <= day) return null
    if (life.toKind === 'untraced' && year > Number((life.lastSeen ?? life.from).slice(0, 4))) return null
    if (life.toKind === 'occurred_date_unknown') return null
    const nameAt = (at) => body.names?.find(([, from, to]) =>
      (!from || startOf(from) <= at) && (!to || startOf(to) > at))?.[0]
    const name = nameAt(day)
    if (!name || (date && nameAt(date) !== name)) return null
    return { name, place: { view: 'government', year, node: body.id, ...(local.has(body.id) && { local: 1 }) } }
  }

  for (const district of districts) {
    for (const [to, type, date, scope, conditions, source, locator, deadline, recipientId] of district.transfers ?? []) {
      const year = Number((deadline ?? date).slice(0, 4))
      const body = recipientId ? health.get(recipientId) : local.get(to)
      const candidate = party(body, year, deadline ?? date)
      const verified = candidate && (!recipientId || candidate.name === to)
      const recipient = verified ? candidate : { name: local.get(to)?.name ?? to }
      const transfer = { subject: assets[type], recipient, date, deadline, scope, conditions, source, locator }
      add(district.id, { ...transfer, direction: 'To', other: recipient })
      if (!verified) continue
      // A dissolved sender is usually absent from the diagram in the year of transfer.
      const fromYear = district.ended ? Math.min(year, Number(district.ended.slice(0, 4)) - 1) : year
      const sender = party(district, fromYear)
      if (sender) add(body.id, { ...transfer, direction: 'From', other: sender })
    }
  }
  return (id) => rows.get(id) ?? []
}
