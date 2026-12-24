// The plates' timeline arithmetic, apart from React so Node's test runner can check it
// (plates.test.js). A design's `period` is PlateForge's [first, last] year, inclusive: the years it
// was issued or valid. A few plates bear no date and none is known: they have no `period`, and are
// shown with their family but never on a timeline, in a year or in a decade.
export const dated = (formats) => formats.filter((format) => format.period)

/** The years every design together spans: the axis both timelines share. */
export const spanOf = (formats) => [
  Math.min(...dated(formats).map((format) => format.period[0])),
  Math.max(...dated(formats).map((format) => format.period[1]))
]

/** Whether a design was issued or valid in `year`. */
export const inUse = (format, year) => Boolean(format.period) && format.period[0] <= year && year <= format.period[1]

// A renewed design can remain on the road in the next decade.
export const inDecade = ({ period }, decade) => Boolean(period) && period[0] <= decade + 9 && period[1] >= decade

/** The designs packed into as few lanes as never overlap, oldest first. */
export const lanesOf = (formats) => {
  const lanes = []
  for (const format of dated(formats).sort((a, b) => a.period[0] - b.period[0] || a.period[1] - b.period[1])) {
    const lane = lanes.find((candidate) => candidate.end < format.period[0])
    if (lane) { lane.formats.push(format); lane.end = format.period[1] } else lanes.push({ formats: [format], end: format.period[1] })
  }
  return lanes.map((lane) => lane.formats)
}

/** The years worth stopping at: a design began, or the year after one ended. */
export const changeYears = (formats, [first, last]) => [...new Set(dated(formats).flatMap((format) => [format.period[0], format.period[1] + 1]))]
  .filter((year) => year >= first && year <= last)
  .sort((a, b) => a - b)

/** PlateForge's prose joins clauses with a spaced em dash; the site's displayed text does not. */
export const undash = (text) => text?.replace(/\s+—\s+/g, '; ') ?? text
