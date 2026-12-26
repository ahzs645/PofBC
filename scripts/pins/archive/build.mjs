// Draw the archive's pins: artwork/pins/archive/pins/<id>.mjs to public/pins/archive/<id>.svg and
// <id>.json, and the shelf's index, public/pins/archive.json.
//
//   npm run build:pin-archive              everything, and the index
//   npm run build:pin-archive -- id id     only those, for someone drawing; the index is left alone
//   npm run build:pin-archive -- --check   say what is out of date, and write nothing

import { mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
import { Resvg } from '@resvg/resvg-js'
import * as T from 'three'
import { buildDieCutPin } from '../../../src/pins/dieCutPin.js'
import { buildEnamelPin, openingsMm, outlinePoints, postPlace } from '../../../src/pins/enamelPin.js'
import { ARCHIVE_KINDS, archiveConstruction, archivePinModule } from '../../../src/pins/archivePin.js'
import { constructionProblems } from '../../../src/pins/construction.js'
import { TOPICS } from '../../../src/pins/archiveShelf.js'
import { ARCHIVE, METALS, REPO, partId } from './kit.mjs'
import * as kit from './kit.mjs'
import { isPlace, linksForSources } from './links.mjs'

const OUT = REPO + 'public/pins/archive/'
const LIMIT = 90_000
const escape = (text) => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;')
const wrap = ({ w, h }, body, head = '') =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" stroke-linejoin="round" stroke-linecap="round">${head}${body}</svg>`

const within = ({ x, y }, ring) => ring.reduce((inside, a, i) => {
  const b = ring[(i + 1) % ring.length]
  return (a.y > y) !== (b.y > y) && x < (b.x - a.x) * (y - a.y) / (b.y - a.y) + a.x ? !inside : inside
}, false)

export async function drawPin(id) {
  const { default: pin } = await import(pathToFileURL(`${ARCHIVE}pins/${id}.mjs`).href)
  const problems = []
  const need = (ok, words) => { if (!ok) problems.push(words) }
  need(pin.id === id && /^[a-z0-9]+(-[a-z0-9]+)*$/.test(id), 'id must be its file name, in lower case with hyphens')
  need(ARCHIVE_KINDS[pin.kind], `kind ${pin.kind}`)
  need(TOPICS.some(({ id: topic }) => topic === pin.topic), `topic ${pin.topic}`)
  need(pin.mm >= 10 && pin.mm <= 110, 'mm')
  need(['ruler', 'usual'].includes(pin.sizeFrom), 'sizeFrom is ruler or usual')
  need(Array.isArray(pin.listings) && pin.listings.length && pin.listings.every((n) => /^\d{12}$/.test(n)), 'listings')
  need(/^#[0-9a-f]{6}$/i.test(pin.ground ?? ''), 'ground')
  const [w, h] = pin.size
  const metal = METALS[pin.metal]
  const openings = typeof pin.openings === 'function' ? pin.openings(kit) : pin.openings
  if (pin.kind === 'enamel') { need(metal, `metal ${pin.metal}`); need(['soft', 'hard', 'printed'].includes(pin.enamel), 'enamel') }
  need(!pin.sculpted || (pin.kind === 'enamel' && pin.enamel === 'soft'), 'only a soft enamel pin is sculpted')
  if (['round'].includes(pin.kind)) need(w === h && !pin.cut, 'a round button is drawn in a square, with no cut')
  if (pin.cut) {
    const points = outlinePoints(pin.cut)
    const [xs, ys] = [points.map(({ x }) => x), points.map(({ y }) => y)]
    const reach = [Math.min(...xs), Math.min(...ys), Math.max(...xs) - w, Math.max(...ys) - h]
    need(reach.every((v) => Math.abs(v) <= 1.5), `the cut must reach all four sides of the drawing; it is off by ${reach.map((v) => v.toFixed(1))}`)
  } else if (['plaque', 'brooch', 'square'].includes(pin.kind) || (pin.kind === 'enamel' && w !== h)) need(false, 'cut')
  for (const d of openings ?? []) {
    need(pin.cut && pin.kind !== 'round', 'openings need a cut')
    const across = pin.mm / w
    const points = outlinePoints(d)
    const [xs, ys] = [points.map(({ x }) => x), points.map(({ y }) => y)]
    need(Math.min(Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys)) * across >= 0.5, `opening "${d.slice(0, 30)}" is under half a millimetre across; paint it instead`)
  }
  kit.startDrawing()
  const layers = pin.draw({ ...kit, w, h, metal: metal?.line, struck: metal?.struck }).flat(Infinity)
  need(layers.every((part) => /^<g id="pa-/.test(part)), 'draw returns a list of layers and nothing else')
  const names = layers.map((part) => /^<g id="([^"]+)"/.exec(part)?.[1])
  need(new Set(names).size === names.length, 'two layers share a name')
  need(names[0] === 'pa-ground', 'the first layer is called Ground and covers the whole face')
  const body = layers.join('')
  need(!/<text|<image|<style|NaN|undefined/.test(body), 'text, images, styles and broken numbers are not allowed in a drawing')
  const details = pin.details.map(({ part, label, words }) => {
    const at = names.indexOf(partId(part))
    need(at > 0, `detail "${part}" is not a layer above the ground`)
    const ink = at > 0 && new Resvg(wrap({ w, h }, layers[at])).getBBox()
    need(ink, `layer "${part}" draws nothing`)
    const [x, y] = [Math.max(0, ink?.x ?? 0), Math.max(0, ink?.y ?? 0)]
    return { key: partId(part), label, words, box: { x: +x.toFixed(1), y: +y.toFixed(1), w: +(Math.min(w, (ink?.x ?? 0) + (ink?.width ?? 0)) - x).toFixed(1), h: +(Math.min(h, (ink?.y ?? 0) + (ink?.height ?? 0)) - y).toFixed(1) } }
  })
  need(details.length >= 1 && details.length <= 4, 'one to four details')
  for (const { label, to } of pin.links ?? []) need(label && isPlace(to), 'no such place: ' + JSON.stringify(to))
  const copy = [pin.title, pin.place, pin.blurb, ...pin.about, ...details.flatMap(({ label, words }) => [label, words]), pin.maker, pin.when, pin.backStory].filter((text) => text !== undefined)
  need(copy.every((text) => typeof text === 'string' && text.trim()), 'empty copy')
  for (const text of copy) need(!/—| - |eBay|listing|seller|photograph|\bphoto\b|reconstruct|frame \d/i.test(text), `showcase copy: "${text}"`)
  need(pin.about.length >= 1 && pin.about.length <= 3 && pin.blurb.length <= 110, 'about is one to three paragraphs, blurb up to 110 characters')
  // The drawing is trimmed to the pin's own edge. A button's paper runs on under the rim (`ground`).
  const face = `<clipPath id="pin-edge"><path clip-rule="evenodd" d="${[pin.cut ?? kit.ellipse(w / 2, h / 2, w / 2, h / 2), ...(openings ?? [])].join('')}"/></clipPath><g clip-path="url(#pin-edge)">${body}</g>`
  const svg = wrap({ w, h }, face, `<title>${escape(pin.title)}</title>`)
  need(svg.length < LIMIT, `the drawing is ${svg.length} characters, over ${LIMIT}`)
  const used = [...new Set([...body.matchAll(/(?:fill|stroke)="(#[0-9a-f]{6})"/gi)].map(([, hex]) => hex.toLowerCase()))]
  const plate = metal && [metal.line, metal.struck]
  const record = {
    id, kind: pin.kind, title: pin.title, place: pin.place, topic: pin.topic, when: pin.when, maker: pin.maker, blurb: pin.blurb, about: pin.about, details,
    links: [...(pin.links ?? []), ...linksForSources(pin.uses ?? [], pin.links)], view: { w, h }, mm: pin.mm, sizeFrom: pin.sizeFrom, ground: pin.ground, cut: pin.cut, openings,
    enamel: pin.enamel, sculpted: pin.sculpted, metal: pin.metal, plating: metal?.line, fittingColor: pin.fittingColor,
    palette: metal && { metals: used.includes(plate[0]) ? [plate[0]] : [], struck: used.includes(plate[1]) ? [plate[1]] : [], enamels: used.filter((hex) => !plate.includes(hex)) },
    backSeen: Boolean(pin.backSeen), backing: pin.backing, post: pin.post, wire: pin.wire, clutch: pin.clutch, backColor: pin.backColor, ports: pin.ports, edgeText: pin.edgeText, backStory: pin.backStory
  }
  if (pin.kind === 'enamel' && pin.enamel !== 'printed') need(record.palette.metals.length, 'enamel needs raised metal lines painted with k.metal')
  if (!problems.length) {
    const recipe = archiveConstruction(record)
    problems.push(...constructionProblems(recipe))
    if (!problems.length) {
      const map = new T.Texture()
      if (openings && recipe.kind === 'enamel-pin') {
        const post = postPlace(recipe)
        for (const ring of openingsMm(recipe)) need(!within(post, ring), 'the post would stand in an opening; give the pin a `post`')
      }
      if (recipe.kind === 'enamel-pin') buildEnamelPin(recipe, { map, relief: { normal: map, finish: map } })
      else if (recipe.kind !== 'printed-button') buildDieCutPin(recipe, { map })
      archivePinModule(record, svg)
      // A cut that turns back on itself, or a layer that covers nothing, shows as holes in the picture.
      const { pixels, width, height } = new Resvg(svg, { fitTo: { mode: 'width', value: 100 } }).render()
      const seen = pixels.filter((value, i) => i % 4 === 3 && value > 128).length
      if (seen < 0.2 * width * height) problems.push(`the drawing is nearly empty (${Math.round(100 * seen / width / height)}% of its box)`)
    }
  }
  if (problems.length) throw Error(`${id}: ${problems.join('; ')}`)
  return { record: JSON.parse(JSON.stringify(record)), svg, listings: pin.listings, lot: Boolean(pin.lot), uses: pin.uses ?? [] }
}

const cardOf = ({ record: { id, kind, title, place, topic, when, maker, blurb, about, details, view, mm, metal } }) => ({
  id, kind, title, place, topic, when, blurb, view, mm, metal,
  words: [maker, ...about, ...details.map(({ label }) => label)].filter(Boolean).join(' ')
})

export const pinFiles = () => readdirSync(ARCHIVE + 'pins').filter((name) => name.endsWith('.mjs')).map((name) => name.slice(0, -4)).sort()

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const args = process.argv.slice(2)
  const check = args.includes('--check')
  const only = args.filter((arg) => !arg.startsWith('--'))
  const made = []
  const failed = []
  for (const id of only.length ? only : pinFiles()) await drawPin(id).then((pin) => made.push(pin), (error) => failed.push(error.message))
  const files = made.flatMap(({ record, svg }) => [[`archive/${record.id}.svg`, svg], [`archive/${record.id}.json`, JSON.stringify(record)]])
  if (!only.length) {
    files.push(['archive.json', '[\n' + made.map((pin) => JSON.stringify(cardOf(pin))).join(',\n') + '\n]\n'])
    const taken = new Map()
    // One archive record is one design, unless the record was a lot of several pins.
    for (const { record, listings, lot } of made) for (const n of listings) {
      if (taken.has(n) && !lot) failed.push(`${record.id} and ${taken.get(n)} both claim listing ${n}`)
      taken.set(n, record.id)
    }
  }
  mkdirSync(OUT, { recursive: true })
  for (const [name, text] of files) {
    const path = REPO + 'public/pins/' + name
    let now = null
    try { now = readFileSync(path, 'utf8') } catch { /* not drawn yet */ }
    if (now === text) continue
    if (check) failed.push(`${name} is out of date`)
    else writeFileSync(path, text)
  }
  console.log(`${made.length} pins drawn`)
  if (failed.length) { console.error(failed.join('\n')); process.exitCode = 1 }
}
