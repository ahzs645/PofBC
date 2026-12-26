// Where an archive pin can lead on this site, and which site drawings it could be made from.
//
//   node scripts/pins/archive/links.mjs penticton        places to link to and drawings to reuse
//   node scripts/pins/archive/links.mjs --look FILE [OUT.png]   a drawing's colours, the bounds of its ink, and a picture

import { existsSync, readFileSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
import { GALLERY_COLLECTIONS } from '../../../src/gallery/collections.js'
import { EVENTS } from '../../../src/events/events.js'
import { INITIATIVES } from '../../../src/initiatives/initiatives.js'
import { POSTERS } from '../../../src/posters/catalogue.js'
import { SIGNS } from '../../../src/signs/catalogue.js'

const catalogue = JSON.parse(readFileSync(new URL('../../../public/flags/catalogue.json', import.meta.url), 'utf8'))
const plain = (text) => String(text ?? '').replace(/\s+—\s+/g, ', ').replace(/ - /g, ', ')
const strings = (value, found = []) => {
  if (typeof value === 'string') found.push(value)
  else if (value && typeof value === 'object') for (const inner of Object.values(value)) strings(inner, found)
  return found
}

const places = []
const byFile = new Map()
const add = (label, to, words, files = []) => {
  const place = { label: plain(label), to }
  places.push({ ...place, words: words.join(' ').toLowerCase() })
  for (const file of files) if (!byFile.has(file)) byFile.set(file, place)
}
const isDrawing = (text) => /^[\w./-]+\.svg$/.test(text)
for (const collection of GALLERY_COLLECTIONS) {
  const entries = [...(collection.entries ?? []), ...(collection.eras ?? []).flatMap((era) => era.entries ?? [])]
  add(collection.label + ' identity', { view: 'gallery', logos: collection.id }, [collection.id, collection.label, collection.body ?? '', ...entries.map(({ label }) => label ?? '')],
    strings(collection).filter(isDrawing).flatMap((file) => [file, 'public/' + file]))
}
for (const flag of catalogue.flags ?? catalogue.records ?? catalogue.items ?? []) {
  add(flag.title, { view: 'flags', flag: flag.id }, [flag.id, flag.title], strings(flag).filter(isDrawing).flatMap((file) => ['public/' + file, 'public/flags/' + file]))
}
for (const event of EVENTS) add(event.title ?? event.name, { view: 'events', event: event.id }, [event.id, event.title ?? event.name ?? ''])
for (const initiative of INITIATIVES) add(initiative.title ?? initiative.name, { view: 'initiatives', initiative: initiative.id }, [initiative.id, initiative.title ?? initiative.name ?? ''])
for (const [id, poster] of Object.entries(POSTERS)) add(poster.title, { view: 'posters', poster: id }, [id, poster.title])
for (const [id, sign] of Object.entries(SIGNS)) add(sign.title, { view: 'signs', sign: id }, [id, sign.title])

// The patches: Patcher's library when it is checked out, and the ones PofBC adds to it.
const local = (path) => new URL('../../../' + path, import.meta.url)
for (const file of ['vendor/patcher/library/manifest.json', 'src/patches/additions/additions.json']) {
  if (!existsSync(local(file))) continue
  for (const patch of Object.values(JSON.parse(readFileSync(local(file), 'utf8')).orgs).flatMap((org) => org.patches ?? org)) {
    add(patch.label + ' patch', { view: 'patches', patch: patch.id }, [patch.id, patch.label])
  }
}

const same = (a, b) => JSON.stringify(a) === JSON.stringify(b)
export const isPlace = (to) => to?.view === 'pins' ? typeof to.pin === 'string' : places.some((place) => same(place.to, to))

/** Links to the records whose drawings a pin was made from, less the ones it already names. */
export const linksForSources = (files, named = []) => {
  const found = files.map((file) => byFile.get(file)).filter(Boolean)
  return found.filter((place, i) => !named.some(({ to }) => same(to, place.to)) && found.findIndex(({ to }) => same(to, place.to)) === i)
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const [first, ...rest] = process.argv.slice(2)
  if (first === '--look') {
    const { lookAt, picture } = await import('./kit.mjs')
    const [file, out] = rest
    console.log(JSON.stringify(lookAt(file)))
    if (out) picture(file, out)
  } else {
    const wanted = [first, ...rest].join(' ').toLowerCase().split(/\s+/)
    const has = (text) => wanted.every((word) => text.includes(word))
    console.log('Links')
    for (const { label, to, words } of places.filter(({ words }) => has(words)).slice(0, 25)) console.log(`  { label: ${JSON.stringify(label)}, to: ${JSON.stringify(to)} }`)
    const { execFileSync } = await import('node:child_process')
    const files = execFileSync('git', ['ls-files', '*.svg'], { encoding: 'utf8', maxBuffer: 1e8 }).split('\n').filter((file) => has(file.toLowerCase()))
    console.log(`Drawings (${files.length})`)
    for (const file of files.slice(0, 40)) console.log('  ' + file)
  }
}
