// Build a portable catalogue from the very records, geometry and scores served by the app.
import { build } from 'esbuild'
import { cpSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { vendor } from './library.mjs'
import { formatDate } from '../../src/site/dates.js'

if (!process.argv[2]) throw Error('Pass a destination directory for the report')
const destination = resolve(process.argv[2])
const path = file => resolve(destination, file)
const { outputFiles: [entry] } = await build({
  stdin: { contents: `
    export * from './src/road-signs/catalogue.js'
    export { atEvent, signEvents } from './src/road-signs/history/catalogue.js'
  `, resolveDir: process.cwd() },
  alias: { 'sheetmetalsigns/roads': vendor + '/src/roads.ts', 'sheetmetalsigns/bc': vendor + '/src/british-columbia.ts' },
  loader: { '.svg': 'text' },
  bundle: true, format: 'esm', write: false
})
const { ROAD_GROUPS, STREET_SIGNS, signEvents, atEvent, openIn } = await import('data:text/javascript;base64,' + Buffer.from(entry.contents).toString('base64'))
const street = JSON.parse(readFileSync('src/road-signs/streetScores.json'))
mkdirSync(path('svg'), { recursive: true })
cpSync('public/road-signs/overlaps', path('overlaps'), { recursive: true })
cpSync('research/road-signs', path('research'), { recursive: true })
for (const face of ['arimo', 'tinos', 'noto-sans', 'overpass', 'archivo-narrow', 'MetroSong']) {
  cpSync(vendor + '/fonts/' + face + '-OFL.txt', path('licences/' + face + '-OFL.txt'))
}
cpSync(vendor + '/fonts/roboto-slab-Apache.txt', path('licences/roboto-slab-Apache.txt'))
cpSync('src/road-signs/fonts/noto-sans-gurmukhi-OFL.txt', path('licences/noto-sans-gurmukhi-OFL.txt'))
cpSync(vendor + '/LICENSE', path('licences/sheetmetalsigns.txt'))

function csv(file, rows) {
  const quote = item => '"' + String(item ?? '').replaceAll('"','""') + '"'
  writeFileSync(path(file), rows.map(row => row.map(quote).join(',')).join('\n') + '\n')
}

const records = []
const ids = new Set()
const areas = [['id', 'kind', 'label', 'previous_overlap', 'overlap', 'left', 'top', 'right', 'bottom', 'source']]
const gaps = [['section','number','title','reason']]
const signs = [['id','title','section','method','width_mm','height_mm','previous_overlap','overlap','common_ink','union_ink','source','svg','difference_map']]
async function save(record, collection) {
  await record.load?.()
  const { name, id, match, sources, year, related } = record
  const values = match?.sample ?? record.example
  const renderer = match?.renderer ?? record
  let svg = renderer.draw(values)
  const fonts = renderer.fonts(values)
  if (fonts.length) {
    const rules = fonts.map(font => {
      const local = resolve('src/road-signs/fonts', font.file)
      const base64 = readFileSync(existsSync(local) ? local : vendor + '/fonts/' + font.file).toString('base64')
      return `@font-face{font-family:"${font.family}";font-weight:${font.weight};src:url(data:font/woff2;base64,${base64}) format("woff2")}`
    })
    svg = svg.replace(/<svg\b[^>]*>/, x => x + '<style>' + rules.join('') + '</style>')
  }
  const file = 'svg/' + (match?.file?.slice(0,-4) || id.replace(/[^a-z0-9-]+/gi, '_')) + '.svg'
  if (ids.has(file)) throw Error('Duplicate file ' + file)
  ids.add(file)
  writeFileSync(path(file), svg)
  const ref = record.kind === 'street' ? street[id] : null
  const row = {
    id, name, collection, year, related, svg: file, source: ref?.source ?? sources[0].url,
    note: ref ? record.limitations : record.description ?? record.note, example: ref && Object.values(ref.sample).join(' / '),
    before: match?.before ?? ref?.beforeOverlap, now: match?.overlap, marks: match?.marks,
    method: match?.method ?? ref?.sourceType ?? record.evidence ?? (year === '2000' ? 'vector' : 'reconstruction')
  }
  records.push(row)
  if (!match?.file) return
  row.map = 'overlaps/' + match.file
  const reference = 'references/' + match.file
  if (existsSync(path(reference))) row.reference = reference
  const { width, height } = record.measured === false ? {} : record.size(values)
  signs.push([id, name, collection, match.method, width, height, match.before, match.overlap, match.common, match.union, row.source, file, row.map])
  for (const mark of match.marks) areas.push([id,...mark,row.source])
}

for (const group of ROAD_GROUPS) {
  for (const record of group.records) await save(record, group.label)
  for (const gap of group.gaps) for (const item of gap.signs) gaps.push([group.label, item.number, item.title, gap.label])
}
for (const record of STREET_SIGNS) await save(record, 'Street names')
const events = []
const timeline = [['date', 'evidence','event','description','drawings','related_signs','sources']]
const historical = [['id','edition','event_date','name','method','overlap','comparison','notes','source','file']]
for (const event of signEvents) {
  const drawings = atEvent(event)
  for (const record of drawings) {
    await save(record, 'Historical signs')
    const r = records.at(-1)
    historical.push([r.id,r.year,event.date,r.name,r.method,r.now,r.related,r.note,r.source,r.svg])
  }
  const { date, title, body, dateNote, sources } = event
  const plates = drawings.map(x => x.id)
  const links = event.related.filter(sign => openIn({ sign }))
  events.push({ date: formatDate(date), title, body, dateNote, sources, plates, links })
  timeline.push([date, dateNote, title, body, plates.join(' | '), links.join(' | '), sources.map(s => s.url).join(' | ')])
}
csv('signs.csv', signs)
csv('areas.csv', areas)
if (gaps.length > 1) csv('undrawn.csv', gaps)
csv('review.csv', [signs[0],...signs.slice(1).filter(r => r[7] < .80).sort((a,b) => a[7]-b[7])])
csv('timeline.csv', timeline)
csv('history.csv', historical)
const template = readFileSync(new URL('./report.html',import.meta.url),'utf8')
const data = JSON.stringify({ records, events }).replaceAll('<','\\u003c')
writeFileSync(path('index.html'), template.replace('/*DATA*/', () => data))
console.log('Exported', records.length, 'drawings,', areas.length-1, 'areas and', events.length, 'timeline entries')

// A single-file history keeps every plate and its present-day counterpart available offline.
const included = new Set(events.flatMap(e => [...e.plates,...e.links]))
for (const r of records) if (r.related) included.add(r.related)
const illustrations = records.filter(r => included.has(r.id)).map(({ id, year, name, method, svg, related, source, note }) => [
  id, { year, name, method, svg, related, source, note, image: 'data:image/svg+xml;base64,' + readFileSync(path(svg)).toString('base64') }
])
const historyData = JSON.stringify({ events, signs: Object.fromEntries(illustrations) }).replaceAll('<','\\u003c')
const historyTemplate = readFileSync(new URL('./timeline.html',import.meta.url),'utf8')
writeFileSync(path('timeline.html'), historyTemplate.replace('/*DATA*/', () => historyData))
