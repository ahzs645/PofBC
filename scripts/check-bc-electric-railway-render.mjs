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
  BCER_ID, BCE_IDENTITY_ID, BCER_HANDBILL, BCER_GUIDE, BCE_SCRIPT_LOGO, BCE_INITIALS_LOGO
} from '../src/gallery/bcElectricRailway.js'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const base = '/PofBC/'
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
  assert.match(html, /Shares another identity/)
  assert.match(html, /Organization and salaries/)
  assert.match(artworkSection(html), /class="identity-empty"/)
  assert.match(artworkSection(html), /Shared branding\./)
  assert.match(artworkSection(html), /subject=bc-electric-historical-identity/)
  assert.match(artworkSection(html), /Still to find:/)
  assert.doesNotMatch(artworkSection(html), /<img\b|identity-artifact/)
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
  assert.equal((artworkSection(html).match(/class="identity-artwork"/g) ?? []).length, 2)
  for (const asset of [BCE_SCRIPT_LOGO, BCE_INITIALS_LOGO]) {
    assert.ok(html.includes(`src="${base}${asset.file}"`), asset.id)
    assert.ok(html.includes(`Seen ${asset.specimenDate}`), asset.id)
  }
  assert.doesNotMatch(html, /identity-historical-artifacts|Organization and salaries/)
  assert.ok(!html.includes(BCER_HANDBILL.file))
  assert.match(html, /not a separate legal corporation/)
  assert.match(html, /does not fill the Crown-period Electric Company/)
}
const assertParent = (html) => {
  assert.match(artworkSection(html), /class="identity-empty"/)
  assert.doesNotMatch(html, /identity-historical-artifacts/)
  for (const artifact of [BCER_HANDBILL, BCE_SCRIPT_LOGO, BCE_INITIALS_LOGO]) assert.ok(!html.includes(artifact.file))
}
const assertMark = (html, asset) => {
  assert.ok(html.includes(`src="${base}${asset.file}"`), asset.id)
  assert.ok(html.includes(`Seen ${asset.specimenDate}`), asset.id)
  assert.ok(html.includes(`href="${base}${asset.file}" download`), `${asset.id}: main download`)
  assert.ok(html.includes(`href="${escaped(asset.sourcePage)}"`), `${asset.id}: source publication`)
  assert.ok(html.includes(asset.sourceLocator), `${asset.id}: source locator`)
  for (const extra of asset.downloads) {
    assert.ok(html.includes(`href="${base}${extra.file}" download`), `${asset.id}: extra download`)
    assert.ok(html.includes(extra.label), extra.label)
  }
  assert.match(html, /(?:PNG|JPG) · Image/)
  assert.doesNotMatch(html, />(?:Adopted|Announced) | · Reconstruction| · Vector artwork/)
  if (asset.id === BCE_SCRIPT_LOGO.id) {
    assert.match(html, /Download source artwork PNG/)
    assert.match(html, /27 March 1952; 1951 is the reporting year/)
    assert.match(html, /neither date establishes the logo’s adoption or exact publication day/)
  } else {
    assert.match(html, /Download original JPG/)
    assert.match(html, /57 × 75 pixels/)
    assert.match(html, /native-resolution crop/)
  }
}

const server = await createServer({
  root, configFile: false, plugins: [react()], base,
  optimizeDeps: { noDiscovery: true, entries: [] },
  server: { middlewareMode: true }, appType: 'custom'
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
  for (const theme of ['light', 'dark']) {
    const card = validateAssets(renderToStaticMarkup(React.createElement(CollectionCard, {
      collection: sharedCollection, theme, onOpen() {}, href: `?view=gallery&logos=${sharedCollection.id}`
    })), `shared identity collection card: ${theme}`)
    assert.ok(card.includes(`src="${base}${BCE_SCRIPT_LOGO.file}"`), 'collection cover must use the documented script design')
    assert.match(card, /2 artwork files/)
    assert.match(card, /Private-era specimens · 1952 and 1957/)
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
  for (const asset of [BCE_SCRIPT_LOGO, BCE_INITIALS_LOGO]) assert.ok(collection.includes(asset.label), asset.id)
  assert.match(collection, /subject=bc-electric-historical-identity/)
  assert.ok(!collection.includes(BCER_HANDBILL.file))
  const { CollectedMarkView } = await server.ssrLoadModule('/src/gallery/CollectedMarkView.jsx')
  const { collectedEntriesOf } = await server.ssrLoadModule('/src/gallery/collectedCollections.js')
  for (const entry of collectedEntriesOf(BCE_IDENTITY_ID)) {
    const direct = renderToStaticMarkup(React.createElement(CollectedMarkView, { entry }))
    assertMark(validateAssets(direct, entry.id), entry.asset)
    const linked = renderGallery(`${collectionQuery}&mark=${entry.id}`)
    assertMark(linked, entry.asset)
    assert.match(linked, /subject=bc-electric-historical-identity/)
  }
  assert.deepEqual([...imageFiles].sort(), [BCER_HANDBILL.file, BCE_SCRIPT_LOGO.file, BCE_INITIALS_LOGO.file].sort())
  assert.deepEqual([...downloadFiles].sort(), [BCER_HANDBILL.file, ...[BCE_SCRIPT_LOGO, BCE_INITIALS_LOGO].flatMap((asset) => [asset.file, ...asset.downloads.map(({ file }) => file)])].sort())
  console.log(`Rendered ${renders} focused subject, gallery and mark views; checked 3 preview images and all 5 local downloads at ${base}. Browser layout and interaction remain separate checks.`)
} finally {
  await server.close()
}
