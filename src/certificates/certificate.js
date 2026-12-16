// All measurements are in the 722 × 550 coordinate system of the registered specimen.
export const SAMPLE = { recipient: 'J. P. GIBAULT', day: '18th', month: 'May', year: '1961', minister: '' }
const ns = 'http://www.w3.org/2000/svg'

// Work in integer font units. The SVG transform scales the pen strokes and their spacing
// together, and the exported lettering stays portable without an installed typeface.
function line(font, value, centre, baseline, size, width) {
  const units = font.unitsPerEm
  const advance = font.getAdvanceWidth(value, units)
  const scale = Math.min(size / units, width / advance)
  const d = font.getPath(value, 0, 0, units).toPathData({ flipY: false })
  return { d, x: centre - advance * scale / 2, baseline, scale }
}

function dayParts(font, day) {
  const ordinal = day.match(/^(\d{1,2})(st|nd|rd|th)$/i)
  if (!ordinal) return [line(font, day, 329, 398, 21, 61)]
  const [, number, suffix] = ordinal
  const suffixWidth = font.getAdvanceWidth(suffix, 11)
  const digits = line(font, number, 329 - (suffixWidth + 2) / 2, 398, 21, 44)
  const ending = line(font, suffix, 329 + (font.getAdvanceWidth(number, 21) + 2) / 2, 389, 11, 14)
  const underline = { ...ending, d: `M0 100H${font.getAdvanceWidth(suffix, font.unitsPerEm)}V220H0Z` }
  return [digits, ending, underline]
}

// Leave the archived reconstruction intact. The comma and pre-printed "19" share one
// outline in its date line. Keep just the comma for a blank or a different century.
export function fillCertificate(template, font, values) {
  const fields = Object.fromEntries(Object.entries(values).map(([key, value]) => [key, value.trim().normalize('NFC')]))
  const missing = [...new Set(Object.values(fields).join(''))].filter((ch) => !font.charToGlyphIndex(ch))
  if (missing.length) throw new Error(`Victoria Pen has no glyph for ${missing.join(' ')}. Change those characters to export.`)

  const doc = template.cloneNode(true)
  // The border is nested groups of <use> elements. Browsers infer their bounds, but
  // svg2pdf otherwise clips each repeated group to a zero-height PDF form.
  for (const use of Array.from(doc.getElementsByTagName('use'))) {
    use.setAttribute('width', doc.documentElement.getAttribute('width'))
    use.setAttribute('height', doc.documentElement.getAttribute('height'))
  }
  const entries = doc.getElementById('historic-recipient-and-date')
  const printed = doc.getElementById('printed-lettering')
  const prefix = Array.from(printed.getElementsByTagName('g')).find((g) => g.getAttribute('aria-label') === ', 19')
  if (!entries || !prefix) throw new Error('The certificate template is missing its lettering.')
  const historic = /^19\d\d$/.test(fields.year)
  if (!historic) {
    const path = prefix.getElementsByTagName('path')[0]
    path.setAttribute('d', path.getAttribute('d').split('Z')[0] + 'Z')
    prefix.setAttribute('aria-label', ',')
  }
  doc.getElementsByTagName('title')[0].textContent = 'Certificate of Training · Historical reconstruction'
  doc.getElementsByTagName('desc')[0].textContent = 'Personalized reconstruction of the 1961 form, with Victoria Pen lettering. Not an original certificate.'
  entries.setAttribute('id', 'personalized-lettering')
  entries.setAttribute('fill', '#222720')
  while (entries.firstChild) entries.removeChild(entries.firstChild)

  function add(key, parts) {
    if (!fields[key]) return
    const group = doc.createElementNS(ns, 'g')
    group.setAttribute('aria-label', fields[key])
    group.setAttribute('data-field', key)
    for (const { d, x, baseline, scale } of parts) {
      const path = doc.createElementNS(ns, 'path')
      path.setAttribute('d', d)
      path.setAttribute('transform', `translate(${x} ${baseline}) scale(${scale})`)
      group.appendChild(path)
    }
    entries.appendChild(group)
  }

  add('recipient', [line(font, fields.recipient, 362, 229, 26, 374)])
  add('day', dayParts(font, fields.day))
  add('month', [line(font, fields.month, 452, 398, 21, 111)])
  add('year', [historic
    ? line(font, fields.year.slice(2), 536, 399, 16, 14)
    : line(font, fields.year, 534, 399, 16, 36)])
  add('minister', [line(font, fields.minister, 458, 437, 17, 182)])
  return doc.documentElement
}
