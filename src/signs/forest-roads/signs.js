import { datesInText, formatDateRange } from '../../site/dates.js'
import { families, sources } from './evidence.js'
import { studies } from './records.js'

export const FOREST_ROADS = 'forest-roads'
export const forestSeries = {
  id: FOREST_ROADS, title: 'Forest Service roads', kind: 'Interpretation, identification and radio signs · 2D and 3D',
  signs: studies.map(s => s.id)
}
const reference = { label: 'Forest road timeline and catalogue', to: { view: 'road-signs', section: FOREST_ROADS } }
export const caution = 'Historical reconstruction. For travel, consult current district notices and posted signs.'
export const evidenceFor = (site, board) => [...new Set([...site.sources, ...(board?.sources ?? [])])].map(id => sources[id])
export const comparisonText = ([row, y]) =>
  `Divider at ${Math.round(y / 6)}% of the panel height. The manual places it at ${+(row * 100 / 6).toFixed(1)}%.`

export const dimensions = ({ boards }) => {
  const w = Math.max(...boards.map(b => b.x + b.w))
  const h = Math.max(...boards.map(b => b.y + b.h))
  return { w, h, view: { x: 0, y: 0, w, h: h + Math.round(w * 0.135) } }
}
export const cards = Object.fromEntries(studies.map(site => {
  const { view } = dimensions(site)
  return [site.id, {
    id: site.id, series: FOREST_ROADS, title: site.title, when: site.when, view, subject: [site.place, ...site.boards.map(b => b.label + ' ' + (b.code ?? ''))].join(' '),
    page: { w: view.w / 100, h: view.h / 100 }, background: null
  }]
}))

function study(site) {
  const { w, h, view } = dimensions(site)
  const { title, boards, posts, id, place, confidence, clearance } = site
  const grid = boards.some(b => b.grid)
  const related = id === 'harrison-east' ? 'harrison-zero' : id === 'harrison-zero' ? 'harrison-east' : null
  const links = [reference]
  if (related) links.push({ label: 'Compare ' + cards[related].title, to: { view: 'signs', sign: related } })
  const facts = [['Location', place], ['Evidence', confidence], ['Installation', 'Unknown']]
  const parts = {
    overview: {
      label: 'Whole sign', box: view, pad: 0.06, story: [site.text], storySources: evidenceFor(site),
      panel: {
        eyebrow: 'Forest Service roads · reconstruction', heading: title, lede: site.text,
        blocks: [
          { facts }, { note: caution },
          'The model uses representative materials, supports, fasteners and clearances. The evidence dates describe the design, a record or a change in use. The actual installation dates are unknown.',
          { h: 'Explore the evidence' }, { links }, { sources: evidenceFor(site) }
        ]
      }
    }
  }
  for (const b of boards) {
    const { label, note, family, date, until, x, y, w, h, basis } = b
    const hint = b.code ?? families[family]
    const evidence = evidenceFor(site, b)
    const details = [
      ['Evidence', confidence], ...(b.code ? [['Comparison', b.code]] : []),
      [basis, date ? formatDateRange(date, until) : 'Undated'],
      ['Face in model', `${w} × ${h} mm`], ['Size basis', b.size],
      ['Model material', b.material], ['Installation', 'Unknown']
    ]
    if (b.grid) details.push(['Grid', comparisonText(b.grid)])
    parts[b.id] = {
      label, hint, box: { x, y, w, h }, layer: '#face-' + b.id, pad: 0.12,
      story: [datesInText(note)], storySources: evidence,
      panel: {
        heading: label, eyebrow: families[family], lede: datesInText(note),
        blocks: [
          { facts: details },
          { note: caution },
          { sources: evidence }, { links }
        ]
      }
    }
  }
  const regions = boards.map(b => b.id)
  return {
    parts, id, order: ['overview', ...regions], regions, spotlight: { keep: ['grid'], dim: 0.25 },
    variations: grid ? { toolbar: true, drawingOnly: true, label: 'Drawing guides', options: [
      { id: 'face', label: 'Sign face' },
      { id: 'grid', label: '1977 grid', show: '#grid', note: 'Cyan lines mark the manual grid. The red dashed line marks the expected divider.' }
    ] } : undefined,
    spec: {
      id, svgWidth: w, svgHeight: h, scale: 0.001, clearance, posts, boards, labels: [], mechanism: 'fixed',
      mechanismLabel: 'Reconstructed mounting', scaleNote: 'Sizes and fittings are illustrative. Installation dates unknown.'
    }
  }
}

export const forestSigns = Object.fromEntries(studies.map(site => [site.id, study(site)]))

// Search individual boards as well as the site, retaining the drill-down target.
export function forestMatches(query, family) {
  const fold = text => text.toLowerCase().replace(/[-.]/g, '')
  const words = fold(query).split(/\s+/).filter(Boolean)
  return studies.flatMap(site => {
    const matches = site.boards.filter(b => {
      if (family && b.family !== family) return false
      const text = fold([site.title, site.place, site.when, site.text, families[b.family], b.label, b.code, b.date, b.note].join(' '))
      return words.every(word => text.includes(word))
    })
    return matches.length ? [{ site, matches }] : []
  })
}

const csvField = value => '"' + String(value ?? '').replaceAll('"', '""') + '"'
export function registerCsv() {
  const rows = [['Study', 'Location', 'Panel', 'Part ID', 'Family', 'Comparison', 'Evidence', 'Record date', 'Record end', 'Meaning of date', 'Installed', 'Model width mm', 'Model height mm', 'Dimension basis', 'Model material', 'Divider comparison', 'Notes', 'Sources']]
  for (const s of studies) for (const b of s.boards) rows.push([
    s.title, s.place, b.label, s.id + '/' + b.id, families[b.family], b.code, s.confidence, b.date, b.until, b.basis,
    b.installed ?? 'Unknown', b.w, b.h, b.size, b.material, b.grid && comparisonText(b.grid), b.note, evidenceFor(s, b).map(entry => new URL(entry.href, 'https://projects.ahmadjalil.com/PofBC/').href).join(' | ')
  ])
  return rows.map(row => row.map(csvField).join(',')).join('\r\n') + '\r\n'
}
