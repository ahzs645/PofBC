// What a long group (a family of plates, an organization's patches) shows before it is opened with
// ShowAll (Directory.jsx). No React, so it can be tested alone.

/** How many records a group shows at first. */
export const GROUP_PREVIEW = 6

/** A group with only one more record than that shows it, rather than a button to ask for it. */
export const previewCount = (total, first = GROUP_PREVIEW) => (total <= first + 1 ? total : first)

/**
 * The start of a group that is itself in sections: the first section with records, cut short if it
 * is long, then each one after it that fits whole. A section is not left with a card or two of many.
 */
export const previewSections = (sections, first = GROUP_PREVIEW) => {
  const total = sections.reduce((sum, { cards }) => sum + cards.length, 0)
  if (previewCount(total, first) === total) return sections
  const shown = []
  let left = first
  for (const section of sections) {
    if (left === 0 || (left < first && section.cards.length > left)) break
    const cards = section.cards.slice(0, left)
    shown.push(cards.length === section.cards.length ? section : { ...section, cards })
    left -= cards.length
  }
  return shown
}
