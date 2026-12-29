import faces from './streetFaces.json' with { type: 'json' }
import scores from './streetScores.json' with { type: 'json' }

/** Resolve a complete street record after its editable renderer has been attached. */
export function withStreetEvidence(record) {
  const item = scores[record.id]
  if (!item) return record
  const { source, sourceType, sample, overlap, letters, status } = item
  const face = faces[record.id]
  const fits = (values) => Object.keys({ ...sample, ...values }).every(
    key => String(sample[key] ?? '') === String(values[key] ?? '').trim()
  )
  const measured = status !== 'unverified'
  const wording = Object.values(sample).join(' / ')
  const context = measured ? 'Overlap was measured for ' + wording + '.' : item.note
  const caveat = face
    ? 'This example follows the Ministry artwork. Edited wording uses the library’s lettering and spacing.'
    : measured && sourceType === 'photo' ? 'The angle, lighting and resolution of the photograph affect this comparison.' : ''
  const original = face && record.id !== 'bc-creek-1955' ? '' : record.limitations ?? ''
  const limitations = measured ? original.replace(/, not overlaid\./g, '.') : original
  const sources = record.sources.some(ref => ref.url === source)
    ? record.sources
    : [{ title: measured ? 'Reference for ' + wording : 'Source for this design', url: source }, ...record.sources]
  const examples = measured && !record.examples.some(fits) ? [...record.examples, sample] : record.examples
  return {
    ...record,
    example: face ? sample : record.example,
    examples,
    sources,
    limitations: [limitations, context, caveat].filter(Boolean).join(' '),
    match: measured ? { overlap, letters, sample, beforeOverlap: item.beforeOverlap } : null,
    fitsSample: values => measured && fits(values),
    draw: values => face && fits(values) ? face : record.draw(values),
    fonts: values => face && fits(values) ? [] : record.fonts(values)
  }
}
