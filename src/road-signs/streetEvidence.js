import faces from './streetFaces.json' with { type: 'json' }
import scores from './streetScores.json' with { type: 'json' }
import { guideSpecimen } from './streets/icons/arrows.js'

/** Attach a whole-sign score only to the artwork and wording used in the audit. */
export function withStreetEvidence(record, original) {
  const item = scores[record.id]
  if (!item) return record
  const { source, sourceType, sample, overlap, letters, status } = item
  const face = faces[record.id]
  const specimen = face && guideSpecimen(record.id, face)
  const fits = (values) => Object.keys({ ...sample, ...values }).every(
    key => String(sample[key] ?? '') === String(values[key] ?? '').trim()
  )
  const measured = status !== 'unverified'
  const wording = Object.values(sample).join(' / ')
  const context = measured ? 'Whole-sign overlap was measured for ' + wording + '.' : item.note
  const caveat = face
    ? 'The measured example follows the ministry artwork. Edited wording uses the library’s lettering and spacing.'
    : measured && sourceType === 'photo' ? 'The angle, lighting and resolution of the photograph affect this comparison.' : ''
  const sources = record.sources.some(ref => ref.url === source)
    ? record.sources
    : [...record.sources, { title: measured ? 'Reference for ' + wording : 'Source for this design', url: source }]

  // An illustrated revision can have exactly the same words as the older drawing.
  // Keep that measured version and the four Kelowna calibration samples available
  // separately, without changing the numbered examples used by links and icon counts.
  const extraSample = measured && (Boolean(original) || !record.examples.some(fits))
  const renderer = original ?? { draw: record.draw, fonts: record.fonts, size: record.size }
  const audited = face ? {
    ...renderer,
    draw: values => fits(values) ? face : renderer.draw(values),
    fonts: values => fits(values) ? [] : renderer.fonts(values)
  } : renderer
  const limitations = face && !extraSample && record.id !== 'bc-creek-1955' ? '' : record.limitations ?? ''
  const note = original && measured ? 'The whole-sign score applies to the earlier drawing of this design.' : ''
  return {
    ...record,
    // Empty, unverified entries have no earlier specimen to display.
    ...(measured && !extraSample ? audited : {}),
    ...(extraSample && specimen ? {
      draw: values => fits(values) ? specimen : record.draw(values),
      fonts: values => fits(values) ? [] : record.fonts(values)
    } : {}),
    sources, extraSample,
    limitations: [measured ? limitations.replace(/, not overlaid\./g, '.') : limitations, context, caveat, note].filter(Boolean).join(' '),
    match: measured ? { overlap, letters, sample, beforeOverlap: item.beforeOverlap, renderer: audited } : null,
    fitsSample: values => measured && fits(values)
  }
}
