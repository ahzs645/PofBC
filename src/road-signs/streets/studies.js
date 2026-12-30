import { drawing, lettering, path, put, rect, white } from './layout.js'
import { metroSong, punjabi } from './lettering.js'
import { mark } from './icons/marks.js'
import { formats } from './records.js'
import studies from './studies.json' with { type: 'json' }

// Measurements belong to one documented inscription. The general-purpose
// drawing remains available for edited signs and the earlier audit samples.
const entries = new Map(formats.filter(({ id }) => studies[id]).map(({ id, examples, fields }) => {
  const keys = ['name', ...fields.map(({ key }) => key)]
  const match = (values) => JSON.stringify(keys.map(key => String(values[key] ?? '').trim().normalize('NFC')))
  const samples = new Map(examples.map((sample, i) => [match(sample), studies[id][i]]))
  return [id, input => samples.get(match(input))]
}))

// A line gives the text, face, cap height, left edge, baseline, advance and
// optional tracking and ink. Fit the advance without stretching verticals.
// Keep joined scripts together for shaping in the browser and the SVG export.
export function inscription(d, [text, face, cap, left, baseline, advance, tracking = 0, ink = white]) {
  const run = face === 'punjabi' ? punjabi(text, cap)
    : face === 'metroSong' ? metroSong(text, cap)
      : lettering(text, face, cap, tracking)
  if (!run.width) return
  const stretch = advance / run.width
  // The measured origin already includes the bearing. A fallback font can
  // report a different overhang before the browser loads the supplied face.
  put(d, { ...run, overhang: 0, stretch, width: advance }, left, baseline, ink)
}

export const hasStudy = (id) => entries.has(id)

export function study(id, input) {
  const data = entries.get(id)?.(input)
  if (!data) return
  const { size: [w, h, mm = h], panels, marks, lines, paths } = data
  const d = drawing(w, h, mm / 1000)
  for (const box of panels ?? []) rect(d, ...box)
  for (const shape of paths ?? []) path(d, ...shape)
  for (const symbol of marks ?? []) mark(d, ...symbol)
  for (const line of lines ?? []) inscription(d, line)
  return d
}
