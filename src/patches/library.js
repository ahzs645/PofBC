// PofBC's view of Patcher's library ('patcher/library'). The library is a submodule PofBC does not
// edit, so the site's own corrections live here:
// - Designs that are retired or moved elsewhere (see retiredPatches.js) are hidden everywhere the
//   catalogue lists, finds or groups designs. Their old links are redirected by App.
// - Wildfire Management and Fire Control are drawn on the base Forest Service oval, recoloured to
//   their sewn patches, and Airtanker Operations on the sewn patch's backing and threads
//   (artwork/patches/forest-oval-cloth/build.py). The library draws the first two with a narrow
//   historic conifer the patches do not have, and the third as the aircraft decal.
// - S56-O37 (British Columbia / Ferries) is redrawn to its collector-board crop, and three BC Ferries
//   designs the library does not hold are added (additions/additions.json): the Ferry Corporation
//   arch and the green and dark green dogwood roundels (artwork/patches/bc-ferries/build.mjs).
// - Nine more patches of forest crews, the BC Rail Police and a wildlife club are added the same way
//   (artwork/patches/crews-and-clubs/build.mjs). Additions can bring an organization the library does
//   not have (`newOrgs`) and join one of its variant groups (`joins`: Compliance & Enforcement is
//   another edition of the Forest Service tree oval).
// Everything else passes through unchanged.

import * as library from 'patcher/library'
import { RETIRED_PATCHES } from './retiredPatches.js'
import OVERRIDE_RECORDS from './overrides/overrides.json'
import ADDITIONS from './additions/additions.json'

const overrideSvgs = import.meta.glob('./overrides/*.svg', { query: '?no-inline&url', import: 'default', eager: true })
const overridePreviews = import.meta.glob('./overrides/*.webp', { query: '?no-inline&url', import: 'default', eager: true })
const additionSvgs = import.meta.glob('./additions/*.svg', { query: '?no-inline&url', import: 'default', eager: true })
const additionPreviews = import.meta.glob('./additions/*.webp', { query: '?no-inline&url', import: 'default', eager: true })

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
  const { fileUrl, previewUrl, sha256, bytes, limitations, medium = patch.medium, label = patch.label, quality = patch.quality } = override
  return { ...patch, label, quality, fileUrl, previewUrl, sha256, bytes, limitations, medium, redrawn: true }
}

/** Designs PofBC adds to an organization, served from additions/ like the library's own. */
const ADDED = new Map(Object.entries(ADDITIONS.orgs).flatMap(([orgId, patches]) => patches.map((patch) => [patch.id, {
  ...patch,
  orgId,
  blocks: [],
  bundles: [],
  fileUrl: additionSvgs[`./additions/${patch.id}.svg`],
  previewUrl: additionPreviews[`./additions/${patch.id}.webp`] ?? null,
  added: true
}])))
const addedTo = (org) => [...ADDED.values()].filter((patch) => patch.orgId === org.id)
const joinsOf = (groupId) => ADDITIONS.joins?.[groupId] ?? []
const NEW_ORGS = (ADDITIONS.newOrgs ?? []).map((org) => ({ ...org, counts: { patches: 0, badges: 0 }, patches: [] }))
const countsOf = (patches) => patches.reduce((counts, p) => ({ ...counts, [p.collection]: (counts[p.collection] ?? 0) + 1 }), {})

export const LIBRARY = {
  ...library.LIBRARY,
  orgs: [...library.LIBRARY.orgs, ...NEW_ORGS].map((org) => {
    const patches = [...org.patches.filter((p) => !hidden(p.id)).map(resolve), ...addedTo(org)]
    return addedTo(org).length ? { ...org, counts: { ...org.counts, ...countsOf(patches) }, patches } : { ...org, patches }
  }),
  variants: [...library.LIBRARY.variants.map((group) => ({ ...group, members: [...group.members, ...joinsOf(group.id)] })), ...ADDITIONS.variants]
}

/** The library's template families, with the added designs that share a family's layout. */
export const TEMPLATE_FAMILIES = library.TEMPLATE_FAMILIES.map((family) =>
  ADDITIONS.families?.[family.id] ? { ...family, members: [...family.members, ...ADDITIONS.families[family.id]] } : family)
const familyOf = new Map(TEMPLATE_FAMILIES.flatMap((family) => family.members.map((id) => [id, family])))
export const templateFamilyOf = (patch) => familyOf.get(patch.id) ?? null

const byId = new Map(LIBRARY.orgs.flatMap((org) => org.patches.map((p) => [p.id, p])))
const addedGroups = new Map(ADDITIONS.variants.map((group) => [group.id, group]))

export const findOrg = (id) => LIBRARY.orgs.find((org) => org.id === id)
/** A design by id, or by an atlas id absorbed into it. A hidden design is not found. */
export const findPatch = (id) => {
  if (hidden(id)) return undefined
  const found = library.findPatch(id)
  return found ? byId.get(found.id) : ADDED.get(id)
}

/** A variant group of added designs, its members resolved as the library resolves its own. */
const addedVariantsOf = (patch) => {
  const group = addedGroups.get(patch.group)
  return group && { group, members: group.members.map((m) => ({ ...ADDED.get(m.id), variant: m.name })) }
}

/** The variant group with its hidden members left out, or null when nothing else is left in it. */
export function variantsOf(patch) {
  if (addedGroups.has(patch.group)) return addedVariantsOf(patch)
  const variants = library.variantsOf(patch)
  if (!variants) return null
  const joined = joinsOf(patch.group)
  const members = [
    ...variants.members.filter((m) => !hidden(m.id)).map((m) => ({ ...resolve(m), variant: m.variant })),
    ...joined.map((m) => ({ ...ADDED.get(m.id), variant: m.name }))
  ]
  if (members.length < 2 && members.every((m) => m.id === patch.id)) return null
  return { group: { ...variants.group, members: [...variants.group.members.filter((m) => !hidden(m.id)), ...joined] }, members }
}

const firstShown = (patch) => (addedGroups.has(patch.group) ? addedVariantsOf(patch) : library.variantsOf(patch))?.members.find((m) => !hidden(m.id))
export const isCard = (patch) => !patch.group || firstShown(patch)?.id === patch.id
export const cardLabel = (patch) => (addedGroups.has(patch.group) ? addedGroups.get(patch.group).label : library.cardLabel(patch))
export const cardOf = (patch) => (patch.group ? byId.get(firstShown(patch)?.id) ?? patch : patch)

export function collectionOrgs(collection = 'patches', lib = LIBRARY) {
  return library.collectionOrgs(collection, lib)
}

export function orgsBySector(collection = 'patches', lib = LIBRARY) {
  return library.orgsBySector(collection, lib)
}

const drawings = new Map()

/** The drawing: a redrawn or added design's own SVG, otherwise the library's joined and checked drawing. */
export function loadPatchSvg(patch) {
  const override = patch.photo && patch.fileUrl ? patch : OVERRIDES.get(patch.id) ?? ADDED.get(patch.id)
  if (!override) return library.loadPatchSvg(patch)
  if (!drawings.has(patch.id)) {
    drawings.set(patch.id, fetch(override.fileUrl).then((res) => {
      if (!res.ok) throw new Error(`${patch.id}: HTTP ${res.status}`)
      return res.text()
    }).catch((err) => { drawings.delete(patch.id); throw err }))
  }
  return drawings.get(patch.id)
}
