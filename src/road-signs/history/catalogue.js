// A year on a manual identifies the edition. Only the 1927 approval, legislation and
// explicit catalogue notices below give dates for decisions.
import { signs1927 } from './1927.js'
import { signsEarly } from './early.js'
import { signs2000 } from './2000.js'
import games from './games.json'
import retired from './retired.json'
import earlyScores from './early-scores.json'
import comparisons from './2000-overlap.json'
import { formatDate } from '../../site/dates.js'

const library = (key, page) => `https://digitalcollectionsrepository.llbc.leg.bc.ca/server/api/core/bitstreams/${key}/content#page=${page}`
const sources = {
  '1927': ['Standard Highway Signs', 'b0d51c8a-c649-40d2-b863-ea2b66860681'],
  '1938': ['Motor-vehicle driver’s manual', 'bc4b0ff8-3e38-49f2-93b1-d365bf8f4eca'],
  '1949': ['Motor-vehicle driver’s manual', '86030341-0617-41db-adfc-a2edd2d8291b'],
  '1950': ['Motor-vehicle driver’s manual', '3a1f6481-24ee-472c-86b5-a235d3ee8cf1'],
  '1957': ['Motor-vehicle driver’s manual', '83f93555-0bdc-495c-8c60-2073e43d3d32'],
  '1977': ['Visual Identity Program Sign Manual', '5eefe012-ab0e-4142-b62c-fbd6b9ce9ad8'],
  '1994': ['Pedestrian Crossing Control Manual for British Columbia', '1c601bf1-4a8d-4874-8f40-68ba8c6fa84b'],
  '1999': ['Traffic Control Manual for Work on Roadways', '2e2d9b26-d60f-4e7d-9075-50658170dfbd'],
  '2000': ['Manual of Standard Traffic Signs & Pavement Markings', '51d15a2f-aad0-40af-93ad-d445dda72d69'],
  '2004': ['RoadSense for Drivers', '8b16ad27-115f-4895-aee1-75471a0df4c8'],
  '2015': ['Traffic Management Manual for Work on Roadways', '414ef867-797d-4ea7-9a9a-07225d40117f']
}
function source(year, page) {
  const [title, key] = sources[year]
  return { title: `${title}, PDF page ${page}`, url: library(key, page) }
}

function historic({ year, code, page, name, svg, note, comparison, sizeCm, match, source: reference, eventDate }) {
  const id = `${year}-${code}`
  const [, w, h] = svg.match(/width="([\d.]+)" height="([\d.]+)"/)
  const size = sizeCm ? { width: sizeCm[0]*10, height: sizeCm[1]*10 } : { width: +w, height: +h }
  return {
    id, kind: 'sign', key: 'sign:' + id, name, year, eventDate,
    number: year === '1927' ? `${formatDate(year)} · No. ${code}`
      : eventDate || year === '2000' ? `${formatDate(year)} · ${code}` : formatDate(year),
    text: [year, code, name, note, comparison].join(' ').toLowerCase(),
    description: note, related: comparison, match, measured: Boolean(sizeCm) || eventDate === '2010-02-04',
    fields: [], example: {}, draw: () => svg, fonts: () => [], size: () => size,
    sources: [reference ?? source(year, page)]
  }
}

const earlier = { 1: 'R-001-u', 5: 'PS-001', 6: 'W-010-1xxxx', 11: 'W-010-1xxxx' }
export const historySigns = [
  ...signs1927.map(({ no, title, svg, page, note }) => historic({
    year: '1927', code: String(no), name: title, svg, page, note, comparison: earlier[no]
  })),
  ...signsEarly.map(({ year, slug, title, svg, page, note, comparison }) => historic({
    year, code: slug, name: title, svg, page, note, comparison, match: { overlap: earlyScores[slug].iou }
  })),
  ...signs2000.map(({ historic: code, title, svg, page, sizeCm, comparison }) => historic({
    year: '2000', code, name: title, svg, page, sizeCm, comparison,
    note: 'The September edition shows this design. Related signs are grouped by purpose, even when their numbers differ.',
    match: comparisons[code]
  })),
  ...games.map(historic),
  ...retired.map(historic)
]

export const atEvent = event => historySigns.filter(item => item.eventDate
  ? item.eventDate === event.date : item.year === event.edition)

const ministry = 'https://www2.gov.bc.ca'
const base = ministry + '/assets/gov/driving-and-transportation/transportation-infrastructure/engineering-standards-and-guidelines/'
const guides = base + 'traffic-engineering-and-safety/traffic-engineering/traffic-signs-and-pavement-markings/standard-traffic-signs/field-guides/'
const school = page => ({
  title: 'Pedestrian and School Signs, PDF page ' + page,
  url: guides.replace('field-guides/', 'standard-traffic-signs/pedestrian_and_school_signs.pdf#page=' + page)
})
const updates = { title: 'Ministry catalogue updates', url: ministry + '/gov/content/transportation/transportation-infrastructure/engineering-standards-guidelines/traffic-engineering-safety/traffic-signs-markings/updates' }
const standard = page => ({ title: 'Standard sign index, PDF page ' + page, url: guides + 'standard_graphic_index.pdf#page=' + page })
const supplemental = page => ({ title: 'Supplemental sign index, PDF page ' + page, url: guides + 'supplemental_graphic_index.pdf#page=' + page })
const schedule = { title: 'Motor Vehicle Act Regulations, Schedule 5', url: 'https://www.bclaws.gov.bc.ca/civix/document/id/complete/statreg/26_58_pit#Schedule5' }

const entry = (date, title, body, sources, options = {}) => ({
  date, title, body, sources, dateNote: 'Illustrated in print', related: [], ...options
})

export const signEvents = [
  entry('1927-06-27', 'A round STOP and a triangular SCHOOL',
    'Public Works approved eleven sign assemblies. The warning boards used lemon-chrome yellow. The school triangle carried a separate 10 miles per hour tab.',
    [source(1927,2), source(1927,4), source(1927,5), source(1927,8)],
    { edition: '1927', dateNote: 'Standard approved' }),
  entry('1938', 'The speed moves into the triangle',
    'The driver’s manual puts 15 miles per hour above SCHOOL on one board. The STOP examples have eight sides and a horizontal band. This edition is monochrome.',
    [source(1938,24), source(1938,25)], { edition: '1938', related: ['PS-001','R-001-u'] }),
  entry('1949', 'Two triangular warnings',
    'The guide still pairs an upright school triangle with an inverted LOGGING triangle.', [source(1949,15)], { related: ['PS-001'] }),
  entry('1950', 'A diamond for playgrounds',
    'SLOW PLAYGROUND AHEAD appears alongside the school warning. A separate plate tells drivers to stop at an occupied pedestrian crossing.',
    [source(1950,14),source(1950,15),source(1950,16)], { edition: '1950', related: ['PS-006','PS-003-L'] }),
  entry('1957', 'The school triangle remains in print',
    'The 15 mph school triangle and the playground diamond appear among 33 illustrations. The date of the first pentagon is still uncertain.',
    [source(1957,24)], { related: ['PS-001','PS-006'] }),
  entry('1977', 'A separate system for provincial facilities',
    'The visual identity manual places picnic tables, tents and arrows on a grid. The brown park panel and its Helvetica lettering belong to the facilities programme.',
    [source(1977,9),source(1977,22)], { related: ['SA-018','SA-032-u'] }),
  entry('1990', 'Construction signs shift from yellow to orange',
    'The ministry described a phased change for signs at work sites.',
    [{ title: 'Technical Circular T-8/90', url: base + 'technical-circulars/1990/t08-90.pdf' }],
    { dateNote: 'Ministry circular', related: ['C-001-1','C-002-3'] }),
  entry('1994-04', 'White figures on blue',
    'The crossing manual pairs Canadian code WC-1 with BC code SP-001 and specifies white school figures on a blue pentagon.',
    [source(1994,48), source(1994,55)], { dateNote: 'Colour specified', related: ['PS-001'] }),
  entry('1999', 'Work zones in colour',
    'The manual reproduces 1995 plates including the worker, surveyor and wet-paint cone. Several numbers changed in later editions.',
    [source(1999,55),source(1999,60)], { related: ['C-001-1','C-002-3'] }),
  entry('2000-09', 'Seventeen school and pedestrian signs',
    'SP-1 still has white figures on blue. The manual anticipates black figures on fluorescent yellow-green for the school warning and the crossing ahead.',
    [source(2000,143), source(2000,148)], { edition: '2000' }),
  entry('2004', 'Two school colours in one guide',
    'ICBC illustrates both pentagons with and without speed tabs. This documents both colours in print, without establishing a province-wide replacement date.',
    [source(2004,29)], { related: ['PS-001','PS-001-Ta','PS-001-Tb'] }),
  entry('2010-01', 'PS-001 in the field guide',
    'The ministry index illustrates the fluorescent school sign and its speed tabs under the newer numbers.',
    [standard(8)], { related: ['PS-001','PS-001-Ta','PS-001-Tb'] }),
  entry('2010-02-04', 'Temporary Olympic and Paralympic lanes',
    'Schedule 5 introduced three bilingual lane signs and five supplementary tabs.', [schedule], { dateNote: 'Regulation enacted' }),
  entry('2010-04-01', 'The Games schedule ends', 'The province repealed the temporary schedule.', [schedule], { dateNote: 'Regulation repealed' }),
  entry('2015-12', 'New numbers for work-zone signs',
    'The interim manual lists C-003 for the survey crew and C-041-xx for wet paint.', [source(2015,542),source(2015,559)], { related: ['C-003','C-041-xx'] }),
  entry('2020-03-06', 'Farm Tour leaves the catalogue',
    'The earlier index preserves the barn symbol, farm count tabs, panels and overlays.', [supplemental(8),updates], { dateNote: 'Section removed' }),
  entry('2021-04-22', 'A rest-area number changes meaning',
    'The earlier index uses I-019-1a for washrooms. The revised catalogue uses it for Wi-Fi.', [standard(25),updates],
    { dateNote: 'Catalogue update', related: ['I-019-1a'] }),
  entry('2021-07-23', 'Coast Cariboo route tab removed',
    'The former CR-001-Td appears in the supplemental index. The current CR-001-Ti reads Discovery Coast.', [supplemental(12),updates],
    { dateNote: 'Catalogue update', related: ['CR-001-Ti'] }),
  entry('2021-07-27', 'Two wide chevron boards retired',
    'The ministry removed Rb-R-500-5 and Rb-R-500-6 from the roundabout series.', [standard(12),updates],
    { dateNote: 'Catalogue update', related: ['Rb-R-500-1','Rb-R-500-2','Rb-R-500-3','Rb-R-500-4'] }),
  entry('2026-05-01', 'The phone number joins the parent sign',
    'The ministry incorporated the separate CV-140 telephone tab into the main board.', [standard(14),updates], { dateNote: 'Catalogue update', related: ['CV-140u'] }),
  entry('2026-09', 'The school zone has an end sign',
    'The pedestrian and school catalogue shows the fluorescent pentagon for the approach and a white pentagon with a schoolhouse for the end of the zone.',
    [school(7),school(10)],
    { related: ['PS-001','PS-001-2'] })
]
