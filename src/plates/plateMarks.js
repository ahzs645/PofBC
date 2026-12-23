// Plates that carry a mark the Logo Gallery holds, read both ways: a plate leads to the logo, and the
// logo's page to its plates. `lettering` says how closely the two are tied.

export const PLATE_MARKS = [
  {
    label: 'BC Parks logo',
    // The plate prints the logo's name alone: PlateForge draws it from the letters of the same file
    // (artwork/bc-parks/supplied), and plateMarks.test.js checks that they still match.
    note: '“BC Parks” on this plate is drawn from the logo’s own letters.',
    collection: 'bc-parks',
    marks: ['bcp-2023', 'bcp-2023-vertical'],
    plates: ['parks-kermode', 'parks-purcell', 'parks-porteau', 'parks-prototype']
  }
]

/** The mark a plate carries: { label, note, to }, or undefined. */
export const markOnPlate = (id) => {
  const tie = PLATE_MARKS.find(({ plates }) => plates.includes(id))
  return tie && { label: tie.label, note: tie.note, to: { view: 'gallery', logos: tie.collection, mark: tie.marks[0] } }
}

/** The plates that carry a collection's mark, or one mark of it. */
export const platesWithMark = (collection, mark) =>
  PLATE_MARKS.filter((tie) => tie.collection === collection && (!mark || tie.marks.includes(mark))).flatMap(({ plates }) => plates)
