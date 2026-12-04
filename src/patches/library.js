// PofBC's view of Patcher's library ('patcher/library'). The library is a submodule PofBC does not
// edit, so the site's own corrections live here:
// - Designs that are retired or moved elsewhere (see retiredPatches.js) are hidden everywhere the
//   catalogue lists, finds or groups designs. Their old links are redirected by App.
// - Wildfire Management and Fire Control are drawn on the base Forest Service oval, recoloured to
//   their sewn patches, and Airtanker Operations on the sewn patch's backing and threads
//   (artwork/patches/forest-oval-cloth/build.py). The library draws the first two with a narrow
//   historic conifer the patches do not have, and the third as the aircraft decal.
// Everything else passes through unchanged.

import * as library from 'patcher/library'
import { RETIRED_PATCHES } from './retiredPatches.js'
import OVERRIDE_RECORDS from './overrides/overrides.json'

const overrideSvgs = import.meta.glob('./overrides/*.svg', { query: '?no-inline&url', import: 'default', eager: true })
const overridePreviews = import.meta.glob('./overrides/*.webp', { query: '?no-inline&url', import: 'default', eager: true })

export const { TEMPLATE_FAMILIES, templateFamilyOf } = library

const hidden = (id) => Object.hasOwn(RETIRED_PATCHES, id)

const OVERRIDES = new Map(Object.entries(OVERRIDE_RECORDS).map(([id, record]) => [id, {
  ...record,
  fileUrl: overrideSvgs[`./overrides/${id}.svg`],
  previewUrl: overridePreviews[`./overrides/${id}.webp`]
}]))

/** The patch as PofBC shows it: a redrawn design gets its own file, preview, hash and limitations. */
const resolve = (patch) => {
  const override = patch && OVERRIDES.get(patch.id)
  if (!override) return patch
  const { fileUrl, previewUrl, sha256, bytes, limitations, medium = patch.medium } = override
  return { ...patch, fileUrl, previewUrl, sha256, bytes, limitations, medium, redrawn: true }
}

export const LIBRARY = {
  ...library.LIBRARY,
  orgs: library.LIBRARY.orgs.map((org) => ({ ...org, patches: org.patches.filter((p) => !hidden(p.id)).map(resolve) }))
}

const byId = new Map(LIBRARY.orgs.flatMap((org) => org.patches.map((p) => [p.id, p])))

export const findOrg = (id) => LIBRARY.orgs.find((org) => org.id === id)
/** A design by id, or by an atlas id absorbed into it. A hidden design is not found. */
export const findPatch = (id) => {
  if (hidden(id)) return undefined
  const found = library.findPatch(id)
  return found && byId.get(found.id)
}

/** The variant group with its hidden members left out, or null when nothing else is left in it. */
export function variantsOf(patch) {
  const variants = library.variantsOf(patch)
  if (!variants) return null
  const members = variants.members.filter((m) => !hidden(m.id)).map((m) => ({ ...resolve(m), variant: m.variant }))
  if (members.length < 2 && members.every((m) => m.id === patch.id)) return null
  return { group: { ...variants.group, members: variants.group.members.filter((m) => !hidden(m.id)) }, members }
}

const firstShown = (patch) => library.variantsOf(patch)?.members.find((m) => !hidden(m.id))
export const isCard = (patch) => !patch.group || firstShown(patch)?.id === patch.id
export const cardLabel = library.cardLabel
export const cardOf = (patch) => (patch.group ? byId.get(firstShown(patch)?.id) ?? patch : patch)

export function collectionOrgs(collection = 'patches', lib = LIBRARY) {
  return library.collectionOrgs(collection, lib)
}

export function orgsBySector(collection = 'patches', lib = LIBRARY) {
  return library.orgsBySector(collection, lib)
}

const drawings = new Map()

/** The drawing: a redrawn design's own SVG, otherwise the library's joined and checked drawing. */
export function loadPatchSvg(patch) {
  const override = OVERRIDES.get(patch.id)
  if (!override) return library.loadPatchSvg(patch)
  if (!drawings.has(patch.id)) {
    drawings.set(patch.id, fetch(override.fileUrl).then((res) => {
      if (!res.ok) throw new Error(`${patch.id}: HTTP ${res.status}`)
      return res.text()
    }).catch((err) => { drawings.delete(patch.id); throw err }))
  }
  return drawings.get(patch.id)
}
