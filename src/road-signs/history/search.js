import { formatDate } from '../../site/dates.js'
import { atEvent, signEvents } from './catalogue.js'

// Use the catalogue's own index for names, sizes and wording. Keep previous
// numbers scoped to a specific drawing or appendix row. A number that has
// been reassigned must never turn into a modern address automatically.
export const indexHistory = (fold, openIn) => {
  const current = id => id && openIn({ sign: id })
  const indexed = signEvents.map(event => {
    const { date, title, body, sources, dateNote } = event
    const shared = fold([date, formatDate(date), title, body, dateNote, ...sources.map(s => s.title)].join(' '))
    const items = [
      ...atEvent(event).map(item => ({
        field: 'records', item, subject: item.related,
        terms: fold([item.id, item.text, current(item.related)?.text].join(' '))
      })),
      ...event.related.map(id => ({
        field: 'related', item: current(id), subject: id, terms: current(id).text
      })),
      ...(event.changes ?? []).map(item => ({
        field: 'changes', item, subject: item.comparison,
        terms: fold([item.section, item.previous, item.revised, item.description, current(item.comparison)?.text].join(' '))
      }))
    ]
    return { event, shared, items }
  })

  return (query = '', record, filter) => {
    const words = fold(query).split(/\s+/).filter(Boolean)
    const subject = record?.year ? record.related : record?.id
    return indexed.flatMap(({ event, shared, items }) => {
      if (filter === 'illustrated' && !items.some(item => item.field === 'records')) return []
      if (filter === 'updates' && !event.rows) return []
      if (filter === 'decisions' && (event.rows || ['Illustrated in print', 'Policy manual'].includes(event.dateNote))) return []
      const relevant = record
        ? items.filter(row => row.item === record || (subject && row.subject === subject))
        : items
      const repeal = record?.eventDate === '2010-02-04' && event.date === '2010-04-01'
      if (record && !relevant.length && !repeal) return []

      // Date and document terms can apply to the whole page. All remaining
      // terms must occur on the SAME record. Prefer a specific number even
      // when the introductory paragraph also happens to mention that number.
      const required = words.filter(word => !shared.includes(word))
      const matches = relevant.filter(({ terms }) => required.every(word => terms.includes(word)))
      if (required.length && !matches.length) return []
      const onSigns = words.filter(word => relevant.some(row => row.terms.includes(word)))
      const specific = onSigns.length ? matches.filter(row => onSigns.every(term => row.terms.includes(term))) : []
      if (required.length && !specific.length && onSigns.length > required.length) return []
      const result = { ...event, records: [], related: [], changes: [] }
      for (const { item, field } of specific.length ? specific : matches) {
        if (!record || field !== 'related') result[field].push(item)
      }
      return [result]
    })
  }
}
