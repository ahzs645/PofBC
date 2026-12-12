import * as patcher from 'patcher/library'
import { studyCatalogue } from './studyCatalogue.js'

const files = import.meta.glob('./study-bases/*.svg', { query: '?no-inline&url', import: 'default', eager: true })
export const LIBRARY = studyCatalogue(patcher.LIBRARY, files)
export const orgsBySector = (collection) => patcher.orgsBySector(collection, LIBRARY)
const designs = new Map(LIBRARY.orgs.flatMap((o) => o.patches.map((p) => [p.id, p])))
const groups = new Map(LIBRARY.variants.map((v) => [v.id, v]))
export const findPatch = (id) => designs.get(id) ?? designs.get(patcher.findPatch(id)?.id)
export const cardOf = (p) => designs.get(groups.get(p.group)?.members[0].id) ?? p
export const isCard = (p) => cardOf(p).id === p.id
export const cardLabel = (p) => groups.get(p.group)?.label ?? p.label
export function variantsOf(patch) {
  const group = groups.get(patch.group)
  return group ? { group, members: group.members.map((m) => ({ ...designs.get(m.id), variant: m.name })) } : null
}

export async function loadPatchSvg(patch) {
  if (!patch.archived) return patcher.loadPatchSvg(patch)
  const response = await fetch(patch.fileUrl)
  if (!response.ok) throw new Error(`${patch.id}: HTTP ${response.status}`)
  const bytes = await response.arrayBuffer()
  const hash = await crypto.subtle.digest('SHA-256', bytes)
  const hex = Array.from(new Uint8Array(hash), (v) => v.toString(16).padStart(2, '0')).join('')
  if (hex !== patch.sha256) throw new Error(`${patch.id}: unexpected study base`)
  return new TextDecoder().decode(bytes)
}
