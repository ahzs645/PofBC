// The search on a shelf (ShelfView.jsx): what is looked in for one card. No React, so it can be
// tested alone.

const plain = (text) => String(text ?? '').normalize('NFD').replace(/[\u0300-\u036f.’']/g, '').toLowerCase()

/** The words of a card, its series and any variants shown under it, as one string to look in. */
export const shelfText = (id, items, series) => {
  const cards = [items[id], ...Object.values(items).filter((item) => item.variantOf === id)]
  const text = plain([
    series?.title, series?.kind,
    ...cards.flatMap((item) => [item.id, item.title, item.viewerTitle, item.when, item.format, item.issuer, item.subject, item.blurb, item.variantLabel])
  ].filter(Boolean).join(' '))
  // "TO-DAY" is found as "to day" and as "today".
  return `${text.replace(/[^\p{L}\p{N}]+/gu, ' ')} ${text.replace(/-/g, '')}`
}

/** Whether every word searched for is in the text. */
export const matchesText = (text, query) =>
  plain(query).split(/[^\p{L}\p{N}]+/u).filter(Boolean).every((word) => text.includes(word))
