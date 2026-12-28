// Focused SSR of the real components. This checks routes/content/assets, not browser layout.
import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import React from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { createServer } from 'vite'
import react from '@vitejs/plugin-react'
import {
  BCER_ID, BCE_IDENTITY_ID, BCER_HANDBILL, BCER_GUIDE, BCER_SCRIPT_WORDMARK,
  BCE_SERVICES_EMBLEM, BCE_SCRIPT_LOGO, BCE_SCRIPT_CLEAN_LOGO, BCE_INITIALS_LOGO, BCE_RIGHT_INITIALS_LOGO
} from '../src/gallery/bcElectricRailway.js'
import { formatDate } from '../src/site/dates.js'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const base = '/PofBC/'
const sharedDefaults = [BCE_SERVICES_EMBLEM, BCE_SCRIPT_CLEAN_LOGO, BCE_INITIALS_LOGO, BCE_RIGHT_INITIALS_LOGO]
const defaults = [BCER_SCRIPT_WORDMARK, ...sharedDefaults]
const allAssets = [...defaults, BCE_SCRIPT_LOGO]
// A design with a redrawing opens on it; the published file stays selectable on the design's page.
// A design that names its own reconstruction opens on that one.
const shownFile = (asset) => asset.preferredReconstruction ? `identity-display/${asset.preferredReconstruction}.` : existsSync(resolve(root, 'public', `identity-display/redrawn-${asset.id}.light.svg`))
  ? `identity-display/redrawn-${asset.id}.` : asset.file
const REDRAWN_SCRIPT = shownFile(BCER_SCRIPT_WORDMARK)
const callbacks = { onHome() {}, onOpenSubject() {}, onOpenRegister() {}, onChooseCollection() {}, onOpenGovernment() {} }
const escaped = (value) => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;')
const imageFiles = new Set()
const downloadFiles = new Set()
let renders = 0
const validateAssets = (html, label) => {
  assert.doesNotMatch(html, /src="undefined"/, label)
  for (const [, url] of html.matchAll(/<img\b[^>]*\bsrc="([^"]+)"/g)) {
    assert.ok(url.startsWith(base), `${label}: image misses project base: ${url}`)
    const file = url.slice(base.length)
    assert.ok(existsSync(resolve(root, 'public', file)), `${label}: missing image ${file}`)
    imageFiles.add(file)
  }
  for (const [, attributes] of html.matchAll(/<a\b([^>]+)>/g)) {
    if (!/\bdownload(?:=|\s|$)/.test(attributes)) continue
    const url = attributes.match(/\bhref="([^"]+)"/)?.[1]
    assert.ok(url?.startsWith(base), `${label}: download misses project base: ${url}`)
    const file = url.slice(base.length)
    assert.ok(existsSync(resolve(root, 'public', file)), `${label}: missing download ${file}`)
    downloadFiles.add(file)
  }
  renders++
  return html
}
const artworkSection = (html) => {
  const section = html.match(/<section aria-labelledby="identity-artwork">([\s\S]*?)<\/section>/)
  assert.ok(section, 'missing artwork section')
  return section[1]
}
const assertRailway = (html) => {
  assert.match(html, /British Columbia Electric Railway Company Limited/)
  assert.match(html, /Raster specimen held/)
  assert.match(html, /Organization and salaries/)
  assert.equal((artworkSection(html).match(/class="identity-artwork"/g) ?? []).length, 1)
  // The card opens on the redrawing; the published advertisement stays selectable on its page.
  assert.ok(artworkSection(html).includes(REDRAWN_SCRIPT))
  assert.match(artworkSection(html), /Seen 19 November 1915/)
  assert.doesNotMatch(artworkSection(html), /identity-artifact/)
  assert.ok(html.indexOf('class="identity-historical-artifacts"') > html.indexOf('</section>', html.indexOf('aria-labelledby="identity-artwork"')), 'artifacts must be outside the artwork section')
  for (const artifact of [BCER_HANDBILL, BCER_GUIDE]) {
    assert.match(html, new RegExp(`datetime="${artifact.date}"`, 'i'), artifact.id)
    assert.ok(html.includes(`src="${base}${artifact.file}"`), artifact.id)
    assert.ok(html.includes(`href="${escaped(artifact.sourceUrl)}"`), `${artifact.id}: archival source`)
    assert.ok(html.includes(`href="${base}${artifact.file}" download`), `${artifact.id}: original download`)
  }
  assert.match(html, /Private-company period/)
  assert.match(html, /does not establish a standardized corporate logo or Crown-period use/)
  assert.match(html, /subject=bc-electric-historical-identity/)
}
const assertShared = (html) => {
  assert.equal((artworkSection(html).match(/class="identity-artwork"/g) ?? []).length, 4)
  for (const asset of sharedDefaults) {
    assert.ok(html.includes(`src="${base}${shownFile(asset)}`), asset.id)
    assert.ok(html.includes(formatDate(asset.specimenDate)), asset.id)
  }
  assert.match(html, /Seen 27 March 1952 and 24 March 1955/)
  assert.match(html, /Seen 1 March 1954 and 18 October 1957/)
  assert.doesNotMatch(html, /identity-historical-artifacts|Organization and salaries/)
  assert.ok(!html.includes(BCER_HANDBILL.file))
  assert.match(html, /not a separate legal corporation/)
  assert.match(html, /does not fill the Crown-period Electric Company/)
}
const assertParent = (html) => {
  assert.match(artworkSection(html), /class="identity-empty"/)
  assert.doesNotMatch(html, /identity-historical-artifacts/)
  for (const artifact of [BCER_HANDBILL, ...allAssets]) assert.ok(!html.includes(artifact.file))
}
const assertMark = (html, asset) => {
  // A design that opens on its redrawing says so.
  if (asset.reconstruction) {
    assert.ok(html.includes(`identity-display/${asset.id}.`), asset.id)
    assert.ok(html.includes(`href="${base}${asset.file}" download`), asset.id)
    if (asset.preliminary) {
      assert.match(html, /This drawing is an approximation/)
      assert.match(html, /Download preliminary drawing SVG/)
    } else {
      assert.match(html, /The download is the reconstruction, not original artwork\./)
    }
    return
  }
  assert.ok(html.includes(`src="${base}${asset.file}"`), asset.id)
  assert.ok(html.includes(`Seen ${formatDate(asset.specimenDate)}`), asset.id)
  assert.ok(html.includes(`href="${base}${asset.file}" download`), `${asset.id}: main download`)
  assert.ok(html.includes(`href="${escaped(asset.sourcePage)}"`), `${asset.id}: source publication`)
  assert.ok(html.includes(asset.sourceLocator), `${asset.id}: source locator`)
  for (const extra of asset.downloads) {
    assert.ok(html.includes(`href="${base}${extra.file}" download`), `${asset.id}: extra download`)
    assert.ok(html.includes(extra.label), extra.label)
  }
  assert.match(html, /(?:PNG|JPG) · Image/)
  assert.doesNotMatch(html, />(?:Adopted|Announced) | · Reconstruction| · Vector artwork/)
  if (asset.id === BCE_SCRIPT_CLEAN_LOGO.id) {
    assert.match(html, /Download source artwork PNG/)
    assert.match(html, /24 March 1955/)
    assert.match(html, /1955 report · cleaner specimen/)
    assert.match(html, /1952 report · earlier specimen/)
  } else if (asset.id === BCE_INITIALS_LOGO.id) {
    assert.match(html, /Download original PNG/)
    assert.match(html, /Download full guide cover JPG/)
    assert.match(html, /1 March 1954/)
  } else if (asset.id === BCER_SCRIPT_WORDMARK.id) {
    assert.match(html, /private period/)
    assert.match(html, /Download full company advertisement PNG/)
  } else if (asset.id === BCE_RIGHT_INITIALS_LOGO.id) {
    assert.match(html, /95 × 109 pixel/)
    assert.match(html, /left-facing transit insignia/)
  }
}

const server = await createServer({
  root, configFile: false, plugins: [react()], base,
  optimizeDeps: { noDiscovery: true, entries: [] },
  server: { middlewareMode: true, watch: null, ws: false }, appType: 'custom'
})
try {
  const { IdentitySubjectDetail } = await server.ssrLoadModule('/src/gallery/IdentityCoverage.jsx')
  const { identitySubjectById } = await server.ssrLoadModule('/src/gallery/identityCoverage.js')
  const checks = [[BCER_ID, assertRailway], [BCE_IDENTITY_ID, assertShared], ['bc-electric-company-crown', assertParent]]
  for (const [id, check] of checks) for (const theme of ['light', 'dark']) {
    const html = renderToStaticMarkup(React.createElement(IdentitySubjectDetail, { subject: identitySubjectById(id), theme, ...callbacks }))
    check(validateAssets(html, `${id}: ${theme}`))
  }
  const { GalleryView, CollectionCard } = await server.ssrLoadModule('/src/gallery/GalleryView.jsx')
  const { collectionById } = await server.ssrLoadModule('/src/gallery/collections.js')
  const sharedCollection = collectionById(`collected-${BCE_IDENTITY_ID}`)
  const railwayCollection = collectionById(`collected-${BCER_ID}`)
  for (const theme of ['light', 'dark']) {
    const card = validateAssets(renderToStaticMarkup(React.createElement(CollectionCard, {
      collection: railwayCollection, theme, onOpen() {}, href: `?view=gallery&logos=${railwayCollection.id}`
    })), `Railway collection card: ${theme}`)
    assert.ok(card.includes(REDRAWN_SCRIPT))
    assert.match(card, /2 artwork files/)
    assert.ok(!card.includes(BCER_HANDBILL.file))
  }
  for (const theme of ['light', 'dark']) {
    const card = validateAssets(renderToStaticMarkup(React.createElement(CollectionCard, {
      collection: sharedCollection, theme, onOpen() {}, href: `?view=gallery&logos=${sharedCollection.id}`
    })), `shared identity collection card: ${theme}`)
    assert.ok(card.includes(`src="${base}${shownFile(BCE_SCRIPT_CLEAN_LOGO)}`), 'collection cover must use the cleaner documented script specimen')
    assert.match(card, /9 artwork files/)
    assert.match(card, /Private-era specimens · 1946–1959/)
    assert.match(card, /href="\?view=gallery&amp;logos=collected-bc-electric-historical-identity"/)
    assert.ok(!card.includes(BCER_HANDBILL.file))
  }
  const renderGallery = (query) => {
    const previous = globalThis.location
    try {
      globalThis.location = new URL(`https://projects.ahmadjalil.com${base}${query}`)
      return validateAssets(renderToStaticMarkup(React.createElement(GalleryView, callbacks)), query)
    } finally {
      if (previous === undefined) delete globalThis.location
      else globalThis.location = previous
    }
  }
  for (const [id, check] of checks) check(renderGallery(`?view=gallery&subject=${id}`))
  const collectionQuery = `?view=gallery&logos=collected-${BCE_IDENTITY_ID}`
  const collection = renderGallery(collectionQuery)
  const railwayCollectionHtml = renderGallery(`?view=gallery&logos=collected-${BCER_ID}`)
  assert.ok(railwayCollectionHtml.includes(BCER_SCRIPT_WORDMARK.label))
  assert.ok(!railwayCollectionHtml.includes(BCER_HANDBILL.file))
  for (const asset of sharedDefaults) assert.ok(collection.includes(asset.label), asset.id)
  assert.match(collection, /subject=bc-electric-historical-identity/)
  assert.ok(!collection.includes(BCER_HANDBILL.file))
  const { CollectedMarkView } = await server.ssrLoadModule('/src/gallery/CollectedMarkView.jsx')
  const { collectedEntriesOf } = await server.ssrLoadModule('/src/gallery/collectedCollections.js')
  for (const entry of [...collectedEntriesOf(BCER_ID), ...collectedEntriesOf(BCE_IDENTITY_ID)]) {
    const direct = renderToStaticMarkup(React.createElement(CollectedMarkView, { entry }))
    assertMark(validateAssets(direct, entry.id), entry.asset)
    if (entry.id === BCE_INITIALS_LOGO.id) {
      const published = renderToStaticMarkup(React.createElement(CollectedMarkView, {
        entry, setup: { version: BCE_INITIALS_LOGO.id }
      }))
      assertMark(validateAssets(published, BCE_INITIALS_LOGO.id), BCE_INITIALS_LOGO)
    }
    const linked = renderGallery(`?view=gallery&logos=collected-${entry.owner}&mark=${entry.id}`)
    assertMark(linked, entry.asset)
    assert.ok(linked.includes(`subject=${entry.owner}`))
  }
  assert.ok(imageFiles.has(BCER_HANDBILL.file) && downloadFiles.has(BCER_HANDBILL.file))
  for (const asset of allAssets) for (const file of [asset.file, ...asset.downloads.map(({ file }) => file)]) {
    assert.ok(existsSync(resolve(root, 'public', file)), `${asset.id}: source or alternate download missing`)
  }
  console.log(`Rendered ${renders} focused subject, gallery and mark views; checked ${imageFiles.size} preview images and ${downloadFiles.size} visible downloads at ${base}, plus all alternate source files. Browser layout and interaction remain separate checks.`)
} finally {
  await server.close()
}
