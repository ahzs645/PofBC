// Save the exact comparison windows for the offline report, without the rest of each page.
import { copyFileSync, existsSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { createRequire } from 'node:module'
import { resolve } from 'node:path'
import { art, boxes, cache, vendor, circleBoxes } from './library.mjs'

if (!process.argv[2]) throw Error('Pass a destination directory for the report')
const dir = resolve(process.argv[2], 'references')
mkdirSync(dir, { recursive: true })
const { chromium } = createRequire(vendor + '/package.json')('playwright')
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM || chromium.executablePath() })
try {
  const tab = await browser.newPage()
  const read = path => JSON.parse(readFileSync(path))
  const sections = read(cache + '/signs.json')
  sections.find(s => s.id === 'pedestrian').signs.push(...read(art + '/pedestrian-index.json'))
  const windows = { ...boxes, ...read(new URL('./pedestrian-boxes.json', import.meta.url)) }
  for (const record of read(art + '/supplement.json')) {
    if (record.corners || record.diamond) {
      copyFileSync(cache + '/registered-' + record.id + '.png', dir + '/' + record.id.replace(/[^a-z0-9-]+/gi,'_') + '.png')
      continue
    }
    sections.find(s => s.id === record.section).signs.push(record)
    windows[record.id] = record.box
  }
  for (const section of sections) {
    const name = id => id.replace(/[^a-z0-9-]+/gi,'_') + '.png'
    const pages = new Set(section.signs.filter(s => !existsSync(dir + '/' + name(s.id))).map(s => s.page))
    for (const page of pages) {
      const image = readFileSync(cache + '/' + section.id + '-' + page + '.png')
      const list = section.signs.filter(s => s.page === page).map(s => [name(s.id), circleBoxes[s.id] ?? windows[s.id]])
      const images = await tab.evaluate(async ({ src, list }) => {
        const page = new Image()
        page.src = src
        await page.decode()
        const canvas = document.createElement('canvas')
        const ctx = canvas.getContext('2d')
        return list.map(([name,[x,y,w,h]]) => {
          canvas.width = w
          canvas.height = h
          ctx.drawImage(page,x,y,w,h,0,0,w,h)
          return [name,canvas.toDataURL().split(',')[1]]
        })
      }, { src: 'data:image/png;base64,' + image.toString('base64'), list })
      for (const [name, png] of images) writeFileSync(dir + '/' + name, Buffer.from(png, 'base64'))
    }
    console.log(section.id, section.signs.length)
  }
} finally {
  await browser.close()
}
