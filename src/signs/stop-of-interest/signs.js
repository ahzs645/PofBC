import { datesInText, formatDate } from '../../site/dates.js'
import records from './records.json' with { type: 'json' }
import { families, historical, idFor, isPanel, markFor, provincial, size, statusFor } from './design.js'

export const plaques = Object.fromEntries(records.map(r => [idFor(r.key), r]))
const seriesId = 'stop-of-interest'
const order = Object.keys(families)
const priority = r => r.key === '37' ? -2 : r.key === '57' ? -1 : order.indexOf(r.family)
export const plaqueSeries = {
  id: seriesId, title: 'Stop of Interest',
  kind: 'British Columbia · cast plaques in 2D and 3D',
  signs: [...records].sort((a, b) => priority(a) - priority(b)).map(r => idFor(r.key))
}

export const plaqueCards = Object.fromEntries(Object.entries(plaques).map(([id, r]) => {
  const { w, h } = size(r)
  const when = [r.face && 'Face ' + formatDate(r.face), r.status !== 'Unflagged' && r.status,
    !r.text && 'Title only', r.reading === 'partial' && 'Partial text'].filter(Boolean).join(' · ')
  return [id, {
    id, series: seriesId, title: r.title, format: families[r.family], when: when || 'Reconstruction',
    plaqueDesign: families[r.family], subject: [r.key, r.place, r.region, r.text, r.note, r.old && '2015 no. ' + r.old].join(' '),
    page: { w: w / 100, h: h / 100 }, view: { x: 0, y: 0, w, h }, background: null
  }]
}))

const reading = {
  missing: 'Title only. The inventory has no inscription and the available evidence does not support a transcription.',
  partial: 'Partial transcription. The closing words are unclear and are marked with an ellipsis.',
  dataset: 'Provincial catalogue text. The installed face may differ.',
  inventory: 'Historical text from the 2015 inventory. The current installation is unconfirmed.',
  transcription: 'Provisional reading from the pictured edition. Check spelling and punctuation against the source.',
  adjusted: 'Catalogue wording with corrections. The inventory text is retained for comparison.'
}
export function describe (r, drawing) {
  const id = idFor(r.key)
  const { w, h, scale, sections } = drawing
  const sources = [
    r.photo && { label: 'TranBC · field photograph', href: r.photo },
    r.source && { label: 'Additional evidence', href: r.source },
    r.point && { label: 'B.C. Stop of Interest Signs · provincial dataset', href: provincial },
    r.page && { label: '2015 inventory · page ' + r.page, href: historical + '#page=' + r.page },
    r.point && { label: 'Map · reported position', href: 'https://www.google.com/maps/search/?api=1&query=' + r.point[1] + ',' + r.point[0] }
  ].filter(Boolean)
  const note = markFor(r)
  const scaleNote = `Approximate size ${Math.round(w * scale * 1000)} × ${Math.round(h * scale * 1000)} mm. Flat back, estimated relief. No support structure.`
  const type = r.key === '37'
    ? 'The heading is redrawn for Crowsnest Pass. The body uses Noto Serif ExtraBold with a lower x-height and spacing fitted to the eleven photographed lines. Tinos supplies the smaller credits.'
    : isPanel(r) || ['bc150', 'sunrise'].includes(r.family)
      ? 'Tinos Bold approximates the serif lettering. Size, spacing and wrapping are reconstructed.'
      : 'The raised lettering uses fitted Noto Serif ExtraBold. Smaller credits use Tinos where present.' + (r.key === '47' ? ' The subtitle uses Noto Serif CJK Traditional Chinese Bold.' : '')
  const copy = reading[r.reading]
  const facts = [
    ['Location', r.place], ['Model', families[r.family]], ['Status', statusFor(r)],
    r.point && ['Province ID', r.key], r.old && ['2015 inventory', r.old],
    r.face && ['Date on face', formatDate(r.face)], r.listed && ['Inventory year', formatDate(r.listed)],
    r.posted && ['Posted', formatDate(r.posted)]
  ].filter(Boolean)
  const links = ['37', '3', '57', '34', '127', '132', '151'].filter(k => k !== r.key).map(k =>
    ({ label: plaques[idFor(k)].title, to: { view: 'signs', sign: idFor(k) } }))
  const summary = r.family === 'unknown' ? note + ' ' + copy : datesInText(r.note || r.place) + ' ' + copy
  const parts = {
    overview: {
      label: 'Whole plaque', box: plaqueCards[id].view, pad: 0.06,
      story: [summary], storySources: sources,
      panel: {
        eyebrow: 'Stop of Interest · reconstruction', heading: r.title, lede: summary,
        blocks: [{ facts }, { note: scaleNote }, r.family === 'unknown' && r.note && datesInText(r.note),
          { h: 'Compare other forms' }, { links }, { sources }].filter(Boolean)
      }
    }
  }
  const descriptions = {
    name: type + ' The original typeface is unconfirmed.',
    blank: scaleNote + ' The outline and colours are visual estimates.',
    inscription: copy, footer: note, crest: note,
    insert: 'The small pack mule at Jackass Mountain is a simplified relief drawing.',
    fasteners: 'Modelled bolt heads and washers. Exact positions, threads and hole diameters are unmeasured.'
  }
  const regions = []
  for (const { id: key, label, box, boxes } of sections) {
    const blocks = key === 'inscription' ? [r.text, ...(r.catalogueText ? [{ h: 'Catalogue reading' }, r.catalogueText] : [])] : []
    const lede = descriptions[key]
    parts[key] = {
      label, box, boxes, layer: '#plaque-' + key, pad: 0.1, story: [lede], storySources: sources,
      panel: { heading: label, eyebrow: r.title, lede, blocks: [...blocks, { sources }] }
    }
    regions.push(key)
  }
  // Place the large profile region last so its frame does not hide the inscription.
  regions.push(regions.shift())
  const spec = {
    id, key: r.key, family: r.family, reading: r.reading, evidence: sources.map(s => s.href), drawing,
    labels: [], mechanism: 'fixed', mechanismLabel: 'Flat plaque with raised relief', scaleNote
  }
  return { id, spec, parts, order: ['overview', ...regions], regions, spotlight: { dim: 0.2 }, defaultView: 'model' }
}
