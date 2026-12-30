// Compare the old rendition and the published face in the same browser, on the same crop.
// Requires the sheetmetalsigns dev dependencies for Playwright.
import { mkdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs'
import { createRequire } from 'node:module'
import { Resvg } from '@resvg/resvg-js'
import { library, vendor, boxes, cache, art, circleBoxes } from './library.mjs'
import { pedestrianAreas } from './pedestrian-areas.mjs'
import { measure } from './measure.mjs'

const { chromium } = createRequire(vendor + '/package.json')('playwright')
const { roadSections, roadSignSVG, faceSVG, findRoadSign, loadArtwork } = await library()
const target = 'public/road-signs/overlaps'
mkdirSync(target, { recursive: true })
const args = process.argv.slice(2)
const extra = {
  id: 'pedestrian-extra', source: 'pedestrian',
  signs: JSON.parse(readFileSync(art + '/pedestrian-index.json'))
}
const extraBoxes = JSON.parse(readFileSync(new URL('./pedestrian-boxes.json', import.meta.url)))
const additional = JSON.parse(readFileSync(art + '/supplement.json'))
const additions = roadSections.map(({ id }) => ({
  id: 'additional-' + id, source: id, signs: additional.filter(s => s.section === id)
})).filter(section => section.signs.length)
const sections = [...roadSections, extra, ...additions]
const selected = sections.filter(s => !args.length || args.includes(s.id) || args.includes(s.source))
if (!selected.length) throw new Error('No matching sections')

// Use the established positions of individual marks, including those on a smaller inset sign.
// Retain breathing room around the old mark so a shift is counted in both directions.
function regions(sign) {
  if (!sign.items.length) return pedestrianAreas(sign.id)
  const list = []
  function visit(s, left, top, scale) {
    // Measure primitive shapes that form one symbol (such as a crossroad) together.
    const composite = !s.items.some(i => i.s || i.p || i.f || i.arrow || i.sign)
    for (const item of composite ? [{ s: s.title }] : s.items) {
      if (item.sign) {
        const child = findRoadSign(item.sign)
        const [x,y,width] = item.at, k = width / child.width
        visit(child, left + (x-width/2)*scale, top + (y-child.height*k/2)*scale, scale*k)
        continue
      }
      if (!(item.s || item.p || item.f || item.arrow || item.no || item.bar || item.d)) continue
      const svg = roadSignSVG({ ...s, blank: 'set', items: composite ? s.items : [item] })
      const bounds = new Resvg(svg, { font: { loadSystemFonts: false } }).getBBox()
      if (!bounds) throw Error(sign.id + ': missing ink')
      const { x,y,width,height } = bounds, pad = .08 * Math.min(width,height)
      const name = item.s || item.p || (item.f ? 'text ' + item.t : item.no ? 'prohibition' : item.bar ? 'bar' : item.d ? 'outline' : 'arrow')
      const box = [(left+(x-pad)*scale)/sign.width, (top+(y-pad)*scale)/sign.height,
        (left+(x+width+pad)*scale)/sign.width, (top+(y+height+pad)*scale)/sign.height]
      list.push({ name, box: box.map(v => Math.max(0, Math.min(1,v))), kind: item.f ? 'lettering' : item.s ? 'pictogram' : 'geometry' })
    }
  }
  visit(sign, 0, 0, 1)
  return list
}

// Keep coordinates compact unless rounding would add or drop a row or column
// of pixels when the exported window is read back against the comparison map.
function savedBox(box, [, , width, height]) {
  return box.map((value, edge) => {
    const size = edge % 2 ? height : width
    const pixel = edge < 2 ? Math.floor : Math.ceil
    const rounded = +value.toFixed(4)
    return pixel(rounded * size) === pixel(value * size) ? rounded : value
  })
}

const browser = await chromium.launch({ executablePath: process.env.CHROMIUM || chromium.executablePath() })
try {
  const tabs = await Promise.all([browser.newPage(),browser.newPage()])
  for (const section of selected) {
    const faces = Object.fromEntries(await Promise.all(section.signs.map(async sign =>
      [sign.id, await loadArtwork(section.source ?? section.id, sign)])))
    const all = {}
    const pages = [...new Set(section.signs.map(s => s.page))]
    await Promise.all(tabs.map(async tab => {
      while (pages.length) {
        const page = pages.shift()
        const image = readFileSync(cache + '/' + (section.source ?? section.id) + '-' + page + '.png')
        const drawings = section.signs.filter(s => s.page === page).map(s => ({
          id: s.id, box: s.corners ? [0,0,s.width,s.height] : circleBoxes[s.id] ?? s.box ?? extraBoxes[s.id] ?? boxes[s.id],
          registered: s.corners || s.diamond ? 'data:image/png;base64,' + readFileSync(cache + '/registered-' + s.id + '.png').toString('base64') : null,
          old: section.source ? null : roadSignSVG(s), current: faceSVG(s,faces[s.id]), regions: regions(s)
        }))
        const data = await tab.evaluate(measure, { picture: 'data:image/png;base64,' + image.toString('base64'), drawings })
        for (const [index, { id, before, after, image }] of data.entries()) {
          if ((before && !before.score) || !after.score) throw new Error(id + ': empty comparison')
          const marks = after.details.map(({name, match}, i) => {
            const { kind, box } = drawings[index].regions[i]
            return [kind, name, before?.details[i].match ?? null, match, ...savedBox(box, drawings[index].box)]
          })
          const file = id.replace(/[^a-z0-9-]+/gi,'_') + '.png'
          writeFileSync(target + '/' + file, Buffer.from(image, 'base64'))
          all[id] = { method: typeof faces[id] === 'function' ? 'reconstruction' : faces[id][2], before: before?.score, overlap: after.score, common: after.common, union: after.union, file, marks }
        }
      }
    }))
    const rows = section.signs.map(s => [s.id,all[s.id]])
    writeFileSync(cache + '/audit-' + section.id + '.json', JSON.stringify(Object.fromEntries(rows)))
    console.log(section.id, rows.length, rows.sort((a,b) => a[1].overlap-b[1].overlap).slice(0,4).map(([id,s]) => [id,s.before,s.overlap]))
  }
} finally {
  await browser.close()
}
const data = sections.map(s => cache + '/audit-' + s.id + '.json')
if (data.every(path => existsSync(path))) {
  const rows = data.flatMap(path => Object.entries(JSON.parse(readFileSync(path))))
  if (new Set(rows.map(([,s]) => s.file)).size !== rows.length) throw Error('Ambiguous filenames')
  writeFileSync(art + '/scores.json', '{\n' + rows.map(([id,row]) => '  ' + JSON.stringify(id) + ': ' + JSON.stringify(row)).join(',\n') + '\n}\n')
}
