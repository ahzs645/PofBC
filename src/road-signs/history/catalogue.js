// A publication dates an illustration. A notice, circular or law can
// separately establish a decision, change or effective date.
import notices from '../../../research/road-signs/updates.json'
import changes from '../../../research/road-signs/renumbering.json'
import { circleRoutes } from '../circleRoutes.js'
import { editions, plateArtwork, plateSource } from './plateIndex.js'
import { signs1927 } from './1927.js'
import { signsEarly } from './early.js'
import { signs2000 } from './2000.js'
import games from './games.json'
import retired from './retired.json'
import earlyScores from './early-scores.json'
import comparisons from './2000-overlap.json'
import { formatDate } from '../../site/dates.js'

const ministry = 'https://www2.gov.bc.ca'
const base = ministry + '/assets/gov/driving-and-transportation/transportation-infrastructure/engineering-standards-and-guidelines/'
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

function historic({ year, code, number = code, page, name, svg, note, comparison, sizeCm, match,
  source: reference, eventDate, native = false, bounds, load, draw }) {
  const id = year + '-' + code
  const [w, h] = bounds ?? svg.match(/width="([\d.]+)" height="([\d.]+)"/).slice(1)
  const size = sizeCm ? { width: sizeCm[0] * 10, height: sizeCm[1] * 10 } : { width: +w, height: +h }
  return {
    id, kind: 'sign', key: 'sign:' + id, name, year, eventDate, native,
    number: year === '1927' ? formatDate(year) + ' · No. ' + number
      : (eventDate || native) && number ? formatDate(year) + ' · ' + number : formatDate(year),
    text: [year, code, number, name, note, comparison].join(' ').toLowerCase(),
    description: note, related: comparison, match, measured: Boolean(sizeCm) || eventDate === '2010-02-04',
    fields: [], example: {}, load, draw: draw ?? (() => svg), fonts: () => [], size: () => size,
    sources: [reference ?? source(year, page)]
  }
}

function illustration(edition, { page, box, code, name, comparison, sizeCm, number, note, lamps }) {
  let artwork
  return historic({
    year: edition, eventDate: editions[edition].date(page), code, number, name, comparison, sizeCm,
    bounds: [box[2] - box[0], box[3] - box[1]], native: !lamps, source: plateSource(edition, page),
    note, load: async () => {
      const [w, h, paths] = await plateArtwork(edition, code)
      artwork = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${paths}</svg>`
    },
    draw: () => artwork
  })
}

function reconstruction(row) {
  let svg
  return historic({
    ...row,
    bounds: row.sizeCm,
    load: async () => {
      const { default: draw } = await import('./reconstructions.js')
      svg = draw(row.year + '-' + row.code)
    },
    draw: () => svg
  })
}

const earlier = { 1: 'R-001-u', 5: 'PS-001', 6: 'W-010-1xxxx', 11: 'W-010-1xxxx' }
export const historySigns = [
  ...signs1927.map(({ no, title, svg, page, note }) => historic({
    year: '1927', code: String(no), name: title, svg, page, note, comparison: earlier[no]
  })),
  ...signsEarly.map(({ year, slug, title, svg, page, note, comparison }) => historic({
    year, code: slug, name: title, svg, page, note, comparison, match: { overlap: earlyScores[slug].iou }
  })),
  reconstruction({
    year: '1994', eventDate: '1994-07-22', code: 'towing', number: null, comparison: 'I-109',
    name: 'Vehicle towing two trailers under 11 000 kg G.V.W. prohibited in B.C.',
    sizeCm: [240,120], source: circular('T-9/94','1994/t09-94',2),
    note: 'The drawing is marked SPECIAL. Its dimensions specify a 25 mm border, 150 mm corner radius and four lines of 200 mm lettering.'
  }),
  reconstruction({
    year: '2000', eventDate: '2000-09', code: 'R-58', comparison: 'R-058-1',
    name: 'No trespassing, Ministry of Transportation and Highways',
    sizeCm: [45,30], page: 54,
    note: 'The printed sign is missing letters. The heading beside it supplies the wording. The lower two lines are approximate.'
  }),
  ...signs2000.map(({ historic: code, title, svg, page, sizeCm, comparison }) => historic({
    year: '2000', native: true, code, name: title, svg, page, sizeCm, comparison,
    note: 'The September edition shows this design. Related signs are grouped by purpose, even when their numbers differ.',
    match: comparisons[code]
  })),
  ...Object.entries(editions).flatMap(([year, { records }]) => records.map(plate => illustration(year, plate))),
  ...games.map(historic),
  ...retired.map(historic)
]

export const atEvent = event => historySigns.filter(item => item.eventDate
  ? item.eventDate === event.date : item.year === event.edition)

const signs = base + 'traffic-engineering-and-safety/traffic-engineering/traffic-signs-and-pavement-markings/'
const guides = signs + 'standard-traffic-signs/field-guides/'
const circle = page => ({
  title: 'Circle Route Signs, PDF page ' + page,
  url: signs + 'standard-traffic-signs/supplemental-traffic-signs/circle_route_signs.pdf#page=' + page
})
function circular(number, file, page = 1) {
  return {
    title: 'Technical Circular ' + number + ', PDF page ' + page,
    url: base + 'technical-circulars/' + file + '.pdf#page=' + page
  }
}
export const numbering = signs + 'standard-traffic-signs/standard-traffic-signs/appendix_1_sign_number_alterations.pdf'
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

// Published examples clarify what an update changed or removed.
const references = {
  '2010-01-08': [{ title: 'Appendix 1, Sign Number Alterations', url: numbering }],
  '2020-03-06': [supplemental(8)],
  '2021-04-22': [standard(25)],
  '2021-07-23': [supplemental(12), circle(4), circle(8)],
  '2021-07-27': [standard(12)],
  '2026-05-01': [standard(14)]
}

const catalogueUpdates = notices.map(({ date, title, body, related, rows }) =>
  entry(date, title, body, [updates, ...(references[date] ?? [])], {
    dateNote: 'Catalogue update', related, rows,
    changes: date === '2010-01-08' ? changes : []
  }))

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
  entry('1990-11-19', 'From yellow to orange at work sites',
    'The ministry approved a three-year change to black on orange. The circular issued on 1990-12-24 tells crews to use up existing stocks first. Permanent warnings kept their yellow background.',
    [circular('T-8/90', '1990/t08-90')], { dateNote: 'Phase-in approved', related: ['C-001-1','C-002-3'] }),
  entry('1994-04', 'White figures on blue',
    'The crossing manual pairs Canadian code WC-1 with BC code SP-001 and specifies white school figures on a blue pentagon.',
    [source(1994,48), source(1994,55)], { dateNote: 'Colour specified', related: ['PS-001'] }),
  entry('1994-07-22', 'A warning at the Alberta border',
    'The ministry directed districts to post a sign at seven entry points. It spelled out the B.C. prohibition on a vehicle towing two trailers under 11,000 kg gross vehicle weight. The later I-109 refers to three vehicle units.',
    [circular('T-9/94', '1994/t09-94'), circular('T-9/94', '1994/t09-94', 2)],
    { dateNote: 'Ministry circular', related: ['I-109'] }),
  entry('1994-09-21', '9-1-1 at regional district boundaries',
    'Where the emergency telephone service was available, I-20T went below the existing regional district sign. The ministry intended to remove the tabs once coverage reached the whole province.',
    [circular('T-13/94', '1994/t13-94')], { dateNote: 'Ministry circular', related: ['I-034-2','I-034-T'] }),
  entry('1998-08-01', 'Signs and pavement markings share a manual',
    'The interim edition replaced the 1988 sign manual. The ministry’s 1998-06-24 circular set the date for new signing and marking work to follow the combined rules.',
    [circular('T-3/98', '1998/t03-98')], { dateNote: 'Policy in effect' }),
  entry('1999', 'Work zones in colour',
    'The manual reproduces 1995 plates including the worker, surveyor and wet-paint cone. Several numbers changed in later editions.',
    [source(1999,55),source(1999,60)], { related: ['C-001-1','C-002-3'] }),
  entry('2000-09', 'The provincial manual in colour',
    'The manual illustrates regulatory, warning, guide, pedestrian, school and information signs. SP-1 still has white figures on blue. The manual anticipates black figures on fluorescent yellow-green for the school warning and the crossing ahead.',
    [28,70,116,143,148,152,163].map(page => source(2000,page)), { edition: '2000' }),
  entry('2000-10-01', 'The new provincial manual takes effect',
    'The circular issued on 2000-09-05 sets out the changes from the interim manual. It lists the new W-17 roundabout warning, SP-9 for no pedestrian crossing and I-180 through I-183 for drivers entering B.C.',
    [1,2,3].map(page => circular('T-15/00', '2000/t15-00', page)),
    { dateNote: 'Policy in effect', related: ['PS-012-Lu','Rb-W-500','I-109'] }),
  entry('2001-12', 'Circle Tour signs in the supplemental policy',
    'The policy describes blue and white signs with CIRCLE above TOUR, a route name or logo, then an arrow. Rural signs were 90 cm wide and up to 180 cm deep. Urban signs were 60 cm wide and up to 120 cm deep. The policy does not establish when the later sunrise badge appeared.',
    [57,58].map(page => ({ title: 'Policy Manual for Supplemental Signs, PDF page ' + page, url: signs + 'policy_supplemental_signs.pdf#page=' + page })),
    { dateNote: 'Policy manual', related: ['CR-001'] }),
  entry('2004', 'Two school colours in one guide',
    'ICBC illustrates both pentagons with and without speed tabs. The guide also shows signs for driving rules, lane use, construction and destinations. The 3-series numbers identify illustrations in chapter 3.',
    [27,29,31,33,34].map(page => source(2004,page)), { related: ['PS-001','PS-001-Ta','PS-001-Tb'] }),
  entry('2008-11-14', 'B.C. is idle free',
    'Four P-081 signs show cars or trucks with a request to turn off the engine or avoid idling. Three tabs cover line-ups, daylight hours and refrigeration units.',
    [circular('T-08/08', '2008/t08-08')], { dateNote: 'Ministry circular', related: ['1','2','3','4','Ta','Tb','Tc'].map(suffix => 'P-081-' + suffix) }),
  entry('2010-01', 'School warnings and Circle Route tabs in the field guides',
    'The standard index shows fluorescent PS-001 and its speed tabs. The supplemental index shows CR-001, Hot Springs and the former Coast Cariboo tab CR-001-Td. The index groups each route’s directions under one tab series.',
    [standard(8), supplemental(12)], { related: ['PS-001','PS-001-Ta','PS-001-Tb', ...circleRoutes.filter(id => !id.startsWith('CR-001-Ti'))] }),
  entry('2010-02-04', 'Temporary Olympic and Paralympic lanes',
    'Schedule 5 introduced three bilingual lane signs and five supplementary tabs.', [schedule], { dateNote: 'Regulation enacted' }),
  entry('2010-04-01', 'The Games schedule ends', 'The province repealed the temporary schedule.', [schedule], { dateNote: 'Regulation repealed' }),
  entry('2015-12', 'New numbers for work-zone signs',
    'The interim manual lists C-003 for the survey crew and C-041-xx for wet paint.', [source(2015,542),source(2015,559)], { related: ['C-003','C-041-xx'] }),
  entry('2016-11', 'Warning signs in the graphic index',
    'These four pages show the warning series in use in the index, including wildlife, curves and grade warnings. The date comes from the page footers.',
    [16,17,18,19].map(standard)),
  entry('2016-12', 'Route markers and direction signs',
    'The guide index groups shields, destinations, exits and arrow tabs. Labels identify series that could be ordered in several sizes.',
    [standard(30), standard(31)]),
  entry('2021-06', 'The Circle Route badge and its 44 tabs',
    'The June sheets show the B.C. sunrise badge, nine route names with plain, ahead, left and right versions, and eight ferry or highway directions. Hot Springs with a left arrow is CR-001-TaL. The square badge CR-001 is ordered separately.',
    [3,4,5,7,8].map(circle), { related: circleRoutes }),
  entry('2026-09', 'The school zone has an end sign',
    'The pedestrian and school catalogue shows the fluorescent pentagon for the approach and a white pentagon with a schoolhouse for the end of the zone.',
    [school(7),school(10)],
    { related: ['PS-001','PS-001-2'] }),
  ...catalogueUpdates
].sort((a, b) => a.date.localeCompare(b.date))
