// The pins hang together as the signs do: every series lists real pins, every part sits on its
// drawing and names layers the drawing has (the society's drawings as the stage prefixes them),
// every story chapter is short, and every link lands somewhere that exists.

import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { EVENTS } from '../events/events.js'
import { PINS, PIN_RECORDS, PIN_SERIES, pinIds } from './catalogue.js'
import { INTERIOR_UNIVERSITY_PINS } from './interior-university/pins.js'
import { NOVELTY_PINS } from './novelty/pins.js'
import { FOREST_BRANCH_PINS } from './forest-branch/pins.js'
import { ENVIRONMENT_YOUTH_TEAM_PINS } from './environment-youth-team/pins.js'
import { initiativeById } from '../initiatives/initiatives.js'
import { prefixIds } from './prefixIds.js'
import { ENAMELS, constructionProblems, diameterWords, enamelPin, ovalButton, recessedButton, roundButton } from './construction.js'
import { archiveConstruction } from './archivePin.js'
import { blankGeometry, centroid, enamelFacePoint, openingsMm, outlineMm, outlinePoints } from './enamelPin.js'
import { buttonProfile, ovalPlacer, profileNormals } from './buttonProfile.js'
import { POSTERS } from '../posters/catalogue.js'
import { SIGNS } from '../signs/catalogue.js'
import { CARDS } from '../cards/catalogue.js'
import { resolveInternalPlace } from '../internal/internalPlaces.js'
import { GALLERY_COLLECTIONS } from '../gallery/collections.js'
import { IDENTITY_SUBJECTS } from '../gallery/identitySubjects.js'

const read = (path) => readFileSync(new URL(path, import.meta.url), 'utf8')
const RECORDS = JSON.parse(read('../../public/unbc-origins/assets.json'))
const DRAWINGS = Object.fromEntries(pinIds().map((id) => {
  const { construction, file, prefix } = PIN_RECORDS[id]
  const { series } = PINS[id]
  const path = series === 'interior-university' ? `../../public/unbc-origins/svg/${file}`
    : file ? `../../public/${file}` : `./${series}/${construction.face.svg}`
  const svg = read(path)
  return [id, prefix ? prefixIds(svg, prefix) : svg]
}))
const PREFIXES = { 'welcome-bc-pattison': 'wbc-', 'forest-branch-campfires': 'fbc-', 'bc-e-team': 'ect-', 'three-billionth-tree-1993': 'tbt-', 'forest-service-75-years-1987': 'fs75-' }
const GOVERNMENT = read('../government/historyData.js')
const GALLERIES = new Set(GALLERY_COLLECTIONS.map(({ id }) => id))
const SUBJECTS = new Set(IDENTITY_SUBJECTS.map(({ id }) => id))
const idsIn = (selector) => [...selector.matchAll(/#([\w-]+)/g)].map((m) => m[1])
// A sentence ends at a stop after a lowercase letter or a figure, so initials do not end one.
const sentences = (text) => text.split(/(?<=[a-z0-9)][.!?]”?)\s+(?=[A-Z“])/).length

test('every series lists pins that exist, each in the series it names', () => {
  const listed = pinIds()
  assert.equal(new Set(listed).size, listed.length)
  assert.deepEqual([...listed].sort(), Object.keys(PINS).sort())
  for (const series of PIN_SERIES) for (const id of series.pins) {
    assert.equal(PINS[id].series, series.id)
    assert.equal(PIN_RECORDS[id].id, id)
  }
  assert.deepEqual(Object.keys(PIN_RECORDS).sort(), pinIds().sort())
})

test('every part sits on its drawing and names layers the drawing has', () => {
  for (const [id, { parts, order, regions }] of Object.entries(PIN_RECORDS)) {
    const { view } = PINS[id]
    const viewBox = /viewBox="([^"]+)"/.exec(DRAWINGS[id])[1].split(/[\s,]+/).map(Number)
    assert.deepEqual(viewBox, [view.x, view.y, view.w, view.h], `${id}: viewBox`)
    assert.equal(order[0], 'overview')
    assert.deepEqual([...order].sort(), Object.keys(parts).sort())
    assert.deepEqual([...regions].sort(), order.filter((part) => part !== 'overview').sort())
    for (const partId of order) {
      const { box, layer, panel } = parts[partId]
      assert.ok(box.x >= view.x - 1 && box.y >= view.y - 1 && box.x + box.w <= view.x + view.w + 1 && box.y + box.h <= view.y + view.h + 1, `${id}/${partId}: box`)
      assert.ok(panel?.heading && panel.lede, `${id}/${partId}: panel`)
      if (partId === 'overview') continue
      for (const name of idsIn(layer)) assert.ok(DRAWINGS[id].includes(`id="${name}"`), `${id}/${partId}: no #${name}`)
    }
  }
})

test('every drawing has its ids prefixed and a plain title', () => {
  for (const [id, drawing] of Object.entries(DRAWINGS)) {
    const prefix = PIN_RECORDS[id].prefix ?? PREFIXES[id] ?? drawing.match(/ id="([\w]+-)/)?.[1]
    assert.ok(prefix, `${id}: missing SVG ID prefix`)
    for (const [, name] of drawing.matchAll(/ id="([^"]+)"/g)) assert.ok(name.startsWith(prefix), `${id}: ${name}`)
    for (const [, names] of drawing.matchAll(/aria-labelledby="([^"]+)"/g)) for (const name of names.split(' ')) assert.ok(drawing.includes(`id="${name}"`), `${id}: ${name}`)
    assert.ok(!/<title[^>]*>[^<]*(—| - )/.test(drawing), id)
  }
})

test('the society’s pins are the gallery’s files, and their panels say they are reconstructions', () => {
  for (const [id, { file, parts }] of Object.entries(INTERIOR_UNIVERSITY_PINS)) {
    const record = RECORDS.find((asset) => asset.svg === `svg/${file}`)
    assert.equal(record?.id, id, `${file}: no record`)
    assert.equal(record.status, 'Reconstructed')
    const facts = Object.fromEntries(parts.overview.panel.blocks.find((block) => block.facts).facts)
    assert.match(facts.Status, /reconstruction/)
    const links = parts.overview.panel.blocks.flatMap((block) => block.links ?? [])
    assert.ok(links.some(({ to }) => to.view === 'gallery' && to.subject === 'university-of-northern-bc'), `${id}: no UNBC link`)
    assert.ok(links.some(({ to }) => to.view === 'gallery' && to.logos === 'collected-interior-university-society'), `${id}: no IUS link`)
  }
})

test('every part tells the story in a few sentences, and its sources are named', () => {
  for (const [id, { parts, order }] of Object.entries(PIN_RECORDS)) {
    for (const partId of order) {
      const { story, storySources = [] } = parts[partId]
      assert.ok(Array.isArray(story) && story.length, `${id}/${partId}: no story`)
      const count = story.reduce((n, paragraph) => n + sentences(paragraph), 0)
      assert.ok(count >= 1 && count <= 3, `${id}/${partId}: ${count} sentences`)
      for (const source of storySources) {
        assert.ok(source.label, `${id}/${partId}: unnamed source`)
        if (source.href) assert.match(source.href, /^https:\/\//)
      }
    }
  }
})

test('every link lands somewhere that exists, and no text has an em dash', () => {
  for (const [id, { parts, variations }] of Object.entries(PIN_RECORDS)) {
    for (const option of variations?.options ?? []) assert.ok(!`${option.label} ${option.note}`.includes('—'), `${id}: ${option.label}`)
    for (const [partId, { panel, story, storySources, label, hint }] of Object.entries(parts)) {
      const words = [label, hint, panel.eyebrow, panel.heading, panel.em, panel.lede, ...story, ...(storySources ?? []).map((s) => s.label)]
      for (const block of panel.blocks ?? []) {
        if (typeof block === 'string') words.push(block)
        if (block.h) words.push(block.h)
        if (block.note) words.push(block.note)
        for (const row of block.facts ?? []) words.push(...row)
        for (const link of block.links ?? []) words.push(link.label, link.note)
        for (const source of block.sources ?? []) words.push(source.label)
      }
      for (const text of words.filter(Boolean)) assert.ok(!text.includes('—') && !text.includes(' - '), `${id}/${partId}: ${text}`)
      for (const block of panel.blocks ?? []) {
        for (const { to } of block.links ?? []) {
          if (to.view === 'initiatives') assert.ok(initiativeById(to.initiative), `${id}/${partId}: no initiative ${to.initiative}`)
          else if (to.view === 'events') assert.ok(EVENTS.some(({ id }) => id === to.event), `${id}/${partId}: no event ${to.event}`)
          else if (to.view === 'posters') assert.ok(POSTERS[to.poster], `${id}/${partId}: no poster ${to.poster}`)
          else if (to.view === 'signs') assert.ok(SIGNS[to.sign], `${id}/${partId}: no sign ${to.sign}`)
          else if (to.view === 'cards') assert.ok(CARDS[to.card], `${id}/${partId}: no card ${to.card}`)
          else if (to.view === 'internal') assert.ok(to.internal === 'forests' && to['internal-logo'] &&
            resolveInternalPlace(to).mark === to['internal-logo'], `${id}/${partId}: no logo ${to['internal-logo']}`)
          else if (to.view === 'government') assert.ok(GOVERNMENT.includes(`"${to.node}"`) && to.year >= 1871, `${id}/${partId}: no body ${to.node}`)
          else if (to.view === 'gallery' && to.logos) assert.ok(GALLERIES.has(to.logos), `${id}/${partId}: no logo collection ${to.logos}`)
          else if (to.view === 'gallery' && to.subject) assert.ok(SUBJECTS.has(to.subject), `${id}/${partId}: no subject ${to.subject}`)
          else assert.fail(`${id}/${partId}: unexpected link ${JSON.stringify(to)}`)
        }
      }
    }
  }
})

test('the welcome button is the package’s drawing, with a white face to switch to', () => {
  const drawing = DRAWINGS['welcome-bc-pattison']
  const master = read('../../artwork/pins/welcome-bc-pattison/welcome-bc-pin.svg')
  const white = read('../../artwork/pins/welcome-bc-pattison/welcome-bc-pin-white.svg')
  const paths = (svg) => [...svg.matchAll(/ d="([^"]+)"/g)].map(([, d]) => d)
  assert.deepEqual(paths(drawing), paths(master))
  const [[from, to]] = NOVELTY_PINS['welcome-bc-pattison'].variations.options[1].swap
  assert.equal(master.replace(from, to), white)
})

test('the welcome button has a printed-button recipe that says what is illustrative', () => {
  const recipe = NOVELTY_PINS['welcome-bc-pattison'].construction
  assert.deepEqual(constructionProblems(recipe), [])
  assert.equal(recipe.kind, 'printed-button')
  assert.equal(recipe.diameterStatus, 'illustrative')
  assert.equal(recipe.fittingStatus, 'generic')
  assert.ok(recipe.dome >= 0 && recipe.dome <= 0.15, `dome ${recipe.dome}`)
  // The face prints the pin's own drawing, and the edge carries that drawing's ground colour.
  assert.equal(recipe.face.svg, 'welcome-bc-pattison.svg')
  assert.ok(DRAWINGS['welcome-bc-pattison'].includes(`fill="${recipe.face.background}"`))
  for (const line of recipe.evidence) assert.ok(!line.includes('—'), line)
  // Its facts say so too.
  const facts = Object.fromEntries(NOVELTY_PINS['welcome-bc-pattison'].parts.overview.panel.blocks.find((block) => block.facts).facts)
  assert.match(facts['Size in 3D'], /^About 38 mm \(1½ in\)$/)
  assert.match(facts['Back in 3D'], /generic/)
  // Every recipe a pin has is sound; pins without one simply have no 3D view.
  for (const [id, { construction }] of Object.entries(PIN_RECORDS)) if (construction) assert.deepEqual(constructionProblems(construction), [], id)
})

test('the rolled edge never folds back through the face, including on the thin profiles', () => {
  for (const [id, { construction: recipe }] of Object.entries(PIN_RECORDS)) {
    if (recipe.kind !== 'printed-button') continue
    const { points } = buttonProfile(recipe)
    for (let i = 1; i < points.length; i++) {
      assert.ok(points[i].z <= points[i - 1].z + 1e-9, id)
    }
  }
})

test('a printed button’s profile stays within its diameter and closes to the back', () => {
  for (const diameterMm of [32, 38, 57]) {
    for (const dome of [0, 0.02, 0.06]) {
      const profile = buttonProfile({ diameterMm, dome })
      const { points, radius, shoulder, backZ, lipRadius } = profile
      assert.equal(points[0].r, 0)
      assert.ok(Math.abs(points[0].z - dome * diameterMm) < 1e-9, 'the face rises by the dome')
      for (const { r } of points) assert.ok(r >= 0 && r <= diameterMm / 2 + shoulder + 1e-9, `r ${r}`)
      assert.ok(Math.abs(Math.max(...points.map(({ r }) => r)) - radius) < 1e-9, 'the edge is the diameter')
      // The front is everything seen straight on, and nothing behind it is printed.
      const firstBack = points.findIndex(({ printed }) => !printed)
      assert.ok(firstBack > 0 && points.slice(firstBack).every(({ printed }) => !printed))
      for (let i = 1; i < firstBack; i++) assert.ok(points[i].z <= points[i - 1].z + 1e-9, 'the face only falls away to the rim')
      // It closes to the back: the last point is on the back plane, inside the rim, at the lip.
      const last = points[points.length - 1]
      assert.ok(Math.abs(last.z - backZ) < 1e-9 && Math.abs(last.r - lipRadius) < 1e-9 && last.r < radius)
      assert.ok(profile.plateZ > backZ && profile.plateRadius > lipRadius && profile.plateRadius < radius, 'the tin back sits behind the lip')
      // The normals face out: up from the face, out from the side, back from the lip.
      const normals = profileNormals(points)
      assert.ok(normals[0].nz > 0.999 && normals[normals.length - 1].nz < -0.999)
      assert.ok(normals[points.findIndex(({ r }) => r === radius)].nr > 0.999)
    }
  }
  assert.throws(() => buttonProfile({ diameterMm: 38, dome: 0.2 }), RangeError)
})

test('the Forest Branch oval is the package’s drawing, less its metadata, with the credit in red to switch to', () => {
  const drawing = DRAWINGS['forest-branch-campfires']
  const master = read('../../artwork/pins/forest-branch-campfires/forest-fire-sign.svg')
  const paths = (svg) => [...svg.matchAll(/ d="([^"]+)"/g)].map(([, d]) => d)
  assert.equal(paths(drawing).length, 129)
  assert.deepEqual(paths(drawing), paths(master))
  // The site copy drops the package's metadata, which names the source photograph's file.
  assert.ok(!/<metadata|\.jpg/.test(drawing))
  assert.ok(drawing.includes('<ellipse cx="720" cy="440" rx="711" ry="426" fill="#E4D02B"/>'))
  const [[from, to]] = FOREST_BRANCH_PINS['forest-branch-campfires'].variations.options[1].swap
  assert.ok(drawing.includes(`fill="${from}"`) && drawing.includes(`fill="${to}"`))
  // Dated as the site dates the Lands Department's other pieces.
  assert.match(PINS['forest-branch-campfires'].when, /1912–1945/)
})

test('the Forest Branch oval leads to the card, the seal, the department and the fire-prevention pieces', () => {
  const { parts } = FOREST_BRANCH_PINS['forest-branch-campfires']
  const links = parts.overview.panel.blocks.flatMap((block) => block.links ?? []).map(({ to }) => to)
  assert.ok(links.some((to) => to.view === 'cards' && to.card === 'england-expects'))
  assert.ok(links.some((to) => to.view === 'internal' && to['internal-logo'] === 'forest-service-lands-department'))
  assert.ok(links.some((to) => to.view === 'government' && to.node === 'department-of-lands-1908'))
  assert.ok(links.some((to) => to.view === 'posters' && to.poster === 'be-careful'))
  assert.ok(links.some((to) => to.view === 'posters' && POSTERS[to.poster]?.series === 'fire-prevention' && to.poster !== 'be-careful'))
  assert.ok(links.some((to) => to.view === 'signs' && to.sign === 'lookout'))
  // The whetstone reading is offered as possible, never as settled.
  const oval = parts.oval
  assert.match(oval.panel.blocks.find((block) => block.note).note, /possible, not established/)
  assert.ok(oval.storySources.some(({ href }) => href === 'https://www.for.gov.bc.ca/hfd/library/documents/bib30294.pdf'))
})

test('the Forest Branch oval has an oval, celluloid recipe that says the back is unknown', () => {
  const recipe = FOREST_BRANCH_PINS['forest-branch-campfires'].construction
  assert.deepEqual(constructionProblems(recipe), [])
  assert.equal(recipe.shape, 'oval')
  assert.equal(recipe.finish, 'celluloid')
  assert.equal(recipe.diameterStatus, 'illustrative')
  assert.equal(recipe.fittingStatus, 'generic')
  // Its aspect is the drawn rim's, and the rim is the drawing's own ellipse inside its viewBox.
  const { rim, view } = recipe.face
  assert.equal(recipe.aspect, rim.rx / rim.ry)
  assert.ok(DRAWINGS['forest-branch-campfires'].includes(`<ellipse cx="${rim.cx}" cy="${rim.cy}" rx="${rim.rx}" ry="${rim.ry}" fill="${recipe.face.background}"/>`))
  assert.deepEqual([view.w, view.h], [PINS['forest-branch-campfires'].view.w, PINS['forest-branch-campfires'].view.h])
  // The glare in the reference supports a higher dome than the welcome button.
  assert.ok(recipe.dome > NOVELTY_PINS['welcome-bc-pattison'].construction.dome)
  assert.equal(recipe.dome, 0.025)
  assert.match(recipe.note, /whetstone/)
  const facts = Object.fromEntries(FOREST_BRANCH_PINS['forest-branch-campfires'].parts.overview.panel.blocks.find((block) => block.facts).facts)
  assert.equal(facts['Size in 3D'], 'About 70 × 42 mm (2¾ × 1⅝ in)')
  assert.match(facts['Back in 3D'], /generic.*unknown.*whetstone/)
  for (const line of [...recipe.evidence, recipe.note]) assert.ok(!line.includes('—') && !line.includes(' - '), line)
})

test('an oval recipe needs a sound aspect and rim, and a round one has neither', () => {
  const oval = FOREST_BRANCH_PINS['forest-branch-campfires'].construction
  const round = NOVELTY_PINS['welcome-bc-pattison'].construction
  assert.deepEqual(constructionProblems({ ...oval, aspect: 2.5 }), ['aspect out of range', 'aspect is not the drawn rim\'s'])
  assert.deepEqual(constructionProblems({ ...oval, aspect: 1.5 }), ['aspect is not the drawn rim\'s'])
  assert.deepEqual(constructionProblems({ ...oval, face: { ...oval.face, rim: undefined } }), ['face rim'])
  assert.deepEqual(constructionProblems({ ...oval, face: { ...oval.face, view: { w: 1000, h: 880 } } }), ['face rim outside the drawing'])
  assert.deepEqual(constructionProblems({ ...round, aspect: 1.2 }), ['aspect on a round button'])
  assert.deepEqual(constructionProblems({ ...round, shape: 'square' }), ['unknown shape square'])
  assert.deepEqual(constructionProblems({ ...round, finish: 'enamel' }), ['unknown finish enamel'])
  assert.equal(diameterWords(round), 'About 38 mm (1½ in)')
})

test('an oval button keeps its aspect, an even rim and an unfolded face', () => {
  const recipe = FOREST_BRANCH_PINS['forest-branch-campfires'].construction
  for (const aspect of [0.5, 0.68, 1, 1.25, recipe.aspect, 2]) {
    for (const dome of [0, 0.02, 0.06]) {
      const profile = buttonProfile({ diameterMm: recipe.diameterMm, dome })
      const place = ovalPlacer({ radius: profile.radius, aspect })
      const turns = Array.from({ length: 96 }, (_, j) => (j / 96) * Math.PI * 2)
      const placed = profile.points.flatMap(({ r }) => turns.map((t) => place(r, t)))
      const width = 2 * Math.max(...placed.map(([x]) => Math.abs(x)))
      const height = 2 * Math.max(...placed.map(([, y]) => Math.abs(y)))
      assert.ok(Math.abs(width / height - aspect) < 1e-9, `aspect ${aspect}: ${width} × ${height}`)
      assert.ok(Math.abs(height - recipe.diameterMm) < 1e-9)
      // The rim is the same width at the ends as at the sides: the lip sits as far in from the edge.
      const { lipRadius, radius } = profile
      assert.ok(Math.abs((radius * aspect - place(lipRadius, 0)[0]) - (radius - place(lipRadius, Math.PI / 2)[1])) < 1e-9)
      // Out from the centre along either axis, every point is further out than the one before.
      for (const t of [0, Math.PI / 2]) {
        const along = profile.points.slice(0, profile.points.findIndex(({ printed }) => !printed)).map(({ r }) => Math.hypot(...place(r, t)))
        for (let i = 1; i < along.length; i++) assert.ok(along[i] > along[i - 1], `aspect ${aspect}, t ${t}, point ${i}`)
      }
      // With no stretch, it is the round button exactly.
      if (aspect === 1) for (const { r } of profile.points) for (const t of turns) {
        const [x, y] = place(r, t)
        assert.ok(Math.abs(x - r * Math.cos(t)) < 1e-9 && Math.abs(y - r * Math.sin(t)) < 1e-9)
      }
    }
  }
  assert.throws(() => ovalPlacer({ radius: 21, aspect: 2.5 }), RangeError)
})

test('every pin has a 3D view, so every story can be told on the object', () => {
  for (const id of pinIds()) assert.ok(PIN_RECORDS[id].construction, `${id}: no construction`)
})

test('the society’s buttons have printed-button recipes whose edge carries their drawn ground', () => {
  for (const id of ['northern-u-button', 'say-yes-button']) {
    const recipe = INTERIOR_UNIVERSITY_PINS[id].construction
    assert.deepEqual(constructionProblems(recipe), [], id)
    assert.equal(recipe.kind, 'printed-button')
    assert.equal(recipe.diameterStatus, 'illustrative')
    assert.equal(recipe.face.svg, INTERIOR_UNIVERSITY_PINS[id].file)
    // The outermost circle of the drawing is painted in the recipe's ground colour.
    assert.match(DRAWINGS[id], new RegExp(`fill="${recipe.face.background}" d="M10 500a490 490`), id)
    const facts = Object.fromEntries(INTERIOR_UNIVERSITY_PINS[id].parts.overview.panel.blocks.find((block) => block.facts).facts)
    assert.equal(facts['Size in 3D'], 'About 57 mm (2¼ in)')
    assert.match(facts['Back in 3D'], /generic/)
  }
})

test('the society’s enamel pin is cut to its drawing’s own outline, with its metal colour', () => {
  const recipe = INTERIOR_UNIVERSITY_PINS['ius-enamel-pin'].construction
  assert.deepEqual(constructionProblems(recipe), [])
  assert.equal(recipe.kind, 'enamel-pin')
  assert.equal(recipe.sizeStatus, 'illustrative')
  assert.ok(ENAMELS.includes(recipe.enamel))
  const drawing = DRAWINGS['ius-enamel-pin']
  // The outline is the metal body's path, inside the artwork group's offset, painted the metal colour.
  assert.ok(drawing.includes(`<path id="iusp-metal-body" d="${recipe.face.outline.d}" fill="${recipe.face.metal}"/>`))
  assert.ok(drawing.includes(`<g id="iusp-artwork" transform="translate(${recipe.face.outline.x} ${recipe.face.outline.y})"`))
  assert.deepEqual([recipe.face.view.w, recipe.face.view.h], [PINS['ius-enamel-pin'].view.w, PINS['ius-enamel-pin'].view.h])
  // The metal lines are that colour: the letters' surrounds and the bars' outlines.
  assert.ok(drawing.includes(`stroke="${recipe.face.metal}" stroke-width="15"`))
  assert.ok(drawing.includes(`stroke="${recipe.face.metal}" stroke-width="9"`))
  const facts = Object.fromEntries(INTERIOR_UNIVERSITY_PINS['ius-enamel-pin'].parts.overview.panel.blocks.find((block) => block.facts).facts)
  assert.equal(facts['Size in 3D'], 'About 25 × 19 mm (1 × ¾ in)')
  assert.match(facts['Back in 3D'], /generic.*clutch/)
  for (const line of [...recipe.evidence, recipe.note]) assert.ok(!line.includes('—') && !line.includes(' - '), line)
  // An enamel pin's recipe is checked as one.
  assert.deepEqual(constructionProblems({ ...recipe, enamel: 'cloisonne' }), ['unknown enamel cloisonne'])
  assert.deepEqual(constructionProblems({ ...recipe, thicknessMm: 5 }), ['thicknessMm out of range'])
  assert.deepEqual(constructionProblems({ ...recipe, face: { ...recipe.face, outline: { d: 'nonsense', x: 0, y: 0 } } }), ['face outline'])
})

test('an outline is read from its path, curves sampled, and closes on itself', () => {
  assert.deepEqual(outlinePoints('M0 0H10V10H0Z'), [{ x: 0, y: 0 }, { x: 10, y: 0 }, { x: 10, y: 10 }, { x: 0, y: 10 }])
  assert.deepEqual(outlinePoints('m1 1l9 0v9h-9z'), [{ x: 1, y: 1 }, { x: 10, y: 1 }, { x: 10, y: 10 }, { x: 1, y: 10 }])
  const curved = outlinePoints('M0 0Q10 0 10 10L0 10Z', { steps: 4 })
  assert.equal(curved.length, 6)
  assert.deepEqual(curved[4], { x: 10, y: 10 })
  assert.throws(() => outlinePoints('M0 0H1V1ZM5 5H6V6Z'), /more than one contour/)
})

const areaOf = (geometry, group) => {
  const { start, count } = geometry.groups[group]
  const at = geometry.getAttribute('position')
  let sum = 0
  for (let i = start; i < start + count; i += 3) {
    const [ax, ay, bx, by, cx, cy] = [0, 1, 2].flatMap((k) => [at.getX(i + k), at.getY(i + k)])
    sum += Math.abs((bx - ax) * (cy - ay) - (cx - ax) * (by - ay)) / 2
  }
  return sum
}

test('an opening goes right through the blank, front and back', () => {
  const pin = (openings) => ({ widthMm: 20, thicknessMm: 1.35, face: { view: { w: 100, h: 100 }, outline: { d: 'M0 0H100V100H0Z', x: 0, y: 0, openings } } })
  const area = (recipe, group) => areaOf(blankGeometry(recipe), group)
  // Whichever way round the opening is drawn: 10 mm by 10 mm, a little wider where its edge rounds.
  for (const hole of ['M25 25H75V75H25Z', 'M25 25V75H75V25Z']) {
    for (const group of [0, 2]) {
      const lost = area(pin(), group) - area(pin([hole]), group)
      assert.ok(lost > 98 && lost < 112, `${hole}: ${lost} mm²`)
    }
  }
})

test('no archive pin’s opening is bridged over, front or back', () => {
  for (const { id } of JSON.parse(read('../../public/pins/archive.json'))) {
    const record = JSON.parse(read(`../../public/pins/archive/${id}.json`))
    const recipe = archiveConstruction(record)
    const holes = recipe.kind === 'enamel-pin' ? openingsMm(recipe) : []
    if (!holes.length) continue
    const bevel = 0.18
    const rings = [outlineMm(recipe), ...holes]
    const round = rings.flatMap((ring) => ring.map((p, i) => Math.hypot(p.x - ring[(i + 1) % ring.length].x, p.y - ring[(i + 1) % ring.length].y))).reduce((a, b) => a + b, 0)
    const flat = centroid(rings[0]).area - holes.reduce((sum, ring) => sum + centroid(ring).area, 0) - bevel * round
    const back = areaOf(blankGeometry(recipe, { bevel }), 2)
    assert.ok(back < flat * 1.015 && back > flat * 0.985, `${id}: its back is ${back.toFixed(1)} mm², not ${flat.toFixed(1)}`)
  }
})

test('the enamel pin’s blank is its size, faces forward, and its face maps back onto the drawing', () => {
  const recipe = INTERIOR_UNIVERSITY_PINS['ius-enamel-pin'].construction
  const { view } = recipe.face
  const outline = outlineMm(recipe)
  const xs = outline.map(({ x }) => x)
  const ys = outline.map(({ y }) => y)
  const s = recipe.widthMm / view.w
  // The body is the drawing less its 4-unit margin all round.
  assert.ok(Math.abs(Math.max(...xs) - Math.min(...xs) - 1000 * s) < 1e-9)
  assert.ok(Math.abs(Math.max(...ys) - Math.min(...ys) - 740 * s) < 1e-9)
  // The cut corner pulls the centre of area up and to the right.
  const { x, y } = centroid(outline)
  assert.ok(x > 0 && y > 0)
  const geometry = blankGeometry(recipe)
  geometry.computeBoundingBox()
  const box = geometry.boundingBox
  assert.ok(Math.abs(box.max.z) < 1e-6 && Math.abs(box.min.z + recipe.thicknessMm) < 1e-6, 'face at 0, back at the thickness')
  assert.ok(Math.abs(box.max.x - Math.max(...xs)) < 1e-4 && Math.abs(box.min.y - Math.min(...ys)) < 1e-4, 'the edge is the outline')
  // Group 0 (the face) faces forward; together the groups are the whole blank.
  const [front, side, reverse] = geometry.groups
  assert.equal(front.materialIndex, 0)
  assert.equal(front.count + side.count + reverse.count, geometry.getAttribute('position').count)
  const normal = geometry.getAttribute('normal')
  for (let i = front.start; i < front.start + front.count; i++) assert.ok(normal.getZ(i) > -1e-6)
  for (let i = reverse.start; i < reverse.start + reverse.count; i++) assert.ok(normal.getZ(i) < -0.999)
  // A face vertex's texture coordinate is where its point is in the drawing.
  const position = geometry.getAttribute('position')
  const uv = geometry.getAttribute('uv')
  for (let i = 0; i < front.count; i += 97) {
    const px = view.w * uv.getX(i)
    const py = view.h * (1 - uv.getY(i))
    const back = enamelFacePoint(recipe, { x: 0, y: 0, ...view }, px, py)
    assert.ok(Math.abs(back.x - position.getX(i)) < 1e-4 && Math.abs(back.y - position.getY(i)) < 1e-4)
  }
})

test('shared construction profiles apply defaults without overriding specimen evidence', () => {
  const face = { svg: 'piece.svg', background: '#fcfcfc' }
  const evidence = ['Front photograph']
  const first = roundButton({ face, evidence, dome: 0.034, diameterMm: 44, diameterStatus: 'measured' })
  const second = roundButton({ face, evidence })
  assert.equal(first.dome, 0.034)
  assert.equal(first.diameterMm, 44)
  assert.equal(first.diameterStatus, 'measured')
  assert.equal(second.dome, 0.012)
  assert.equal(second.diameterStatus, 'illustrative')
  assert.equal(second.fittingStatus, 'generic')
  const recessed = recessedButton({ face, evidence, fittingStyle: 'brooch-pin', fittingStatus: 'seen' })
  assert.equal(recessed.backStyle, 'recessed-well')
  assert.equal(recessed.fittingStatus, 'seen')
  const oval = ovalButton({ face: { ...face, view: { w: 120, h: 80 }, rim: { cx: 60, cy: 40, rx: 57, ry: 38 } }, evidence })
  assert.equal(oval.aspect, 1.5)
  const enamel = enamelPin({ face: ENVIRONMENT_YOUTH_TEAM_PINS['bc-e-team'].construction.face, evidence })
  assert.equal(enamel.enamel, 'soft')
  assert.equal(enamel.backing, undefined)
  assert.equal(enamel.thicknessMm, 1)
  assert.equal(enamelPin({ face: enamel.face, evidence, thicknessMm: 1.25 }).thicknessMm, 1.25)
  for (const [recipe, fraction] of [[second, 0.072], [recessed, 0.085], [oval, 0.085]]) {
    const { rise, backZ } = buttonProfile(recipe)
    assert.ok(Math.abs(rise - backZ - recipe.diameterMm * fraction) < 1e-8)
  }
  for (const recipe of [first, second, recessed, oval, enamel]) assert.deepEqual(constructionProblems(recipe), [])
})

test('every card has a distinct sourced opening and the right format for its model', () => {
  const openings = new Set()
  for (const [id, { parts, order, construction }] of Object.entries(PIN_RECORDS)) {
    const title = parts.overview.story[0]
    assert.ok(parts.overview.storySources?.length, id)
    assert.ok(!openings.has(title) && title !== parts.overview.panel.lede, id)
    openings.add(title)
    assert.ok(order.length > 1 && PINS[id].title && PINS[id].blurb, id)
    const expected = construction.kind === 'enamel-pin' ? 'Enamel pin' : construction.shape === 'oval' ? 'Oval button' : 'Round button'
    assert.equal(PINS[id].format, expected)
    const reverse = order.filter(key => parts[key].storyCamera === 'back')
    assert.equal(reverse.length, construction.fittingStatus === 'seen' ? 1 : 0, id)
  }
})
