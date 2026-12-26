// Shared by the builds that add patches to the library (bc-ferries, crews-and-clubs): writes the
// drawings into src/patches/additions and keeps additions.json, which src/patches/library.js reads.
// Each build replaces its own records and leaves the other builds' alone.

import { createHash } from 'node:crypto'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

export const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '../..')
export const ADDITIONS = join(ROOT, 'src/patches/additions')

export const hashOf = (svg) => ({ sha256: createHash('sha256').update(svg).digest('hex'), bytes: Buffer.byteLength(svg) })

const without = (list = [], ids) => list.filter((item) => !ids.has(item.id ?? item))

/**
 * @param {Record<string, string>} drawings  patch id → SVG
 * @param {object} records
 *   orgs      organization id → its added records (hashes are filled in here)
 *   newOrgs   organizations the library does not have: { id, name, sector, description }
 *   variants  new variant groups
 *   joins     library variant group id → added members { id, name }
 *   families  library template family id → added patch ids
 */
export function saveAdditions(drawings, { orgs = {}, newOrgs = [], variants = [], joins = {}, families = {} }) {
  const file = join(ADDITIONS, 'additions.json')
  const saved = JSON.parse(readFileSync(file, 'utf8'))
  const ids = new Set(Object.keys(drawings))
  const merge = (before = {}, now) => {
    const out = {}
    for (const key of new Set([...Object.keys(before), ...Object.keys(now)])) {
      const list = [...without(before[key], ids), ...(now[key] ?? [])]
      if (list.length) out[key] = list
    }
    return out
  }
  const withHashes = Object.fromEntries(Object.entries(orgs).map(([org, list]) => [org, list.map((record) => ({ ...record, ...hashOf(drawings[record.id]) }))]))
  mkdirSync(ADDITIONS, { recursive: true })
  for (const [id, svg] of Object.entries(drawings)) writeFileSync(join(ADDITIONS, `${id}.svg`), svg)
  writeFileSync(file, JSON.stringify({
    note: 'Patches drawn in PofBC that are not in the Patcher library, written by the builds in artwork/patches (additions.mjs).',
    newOrgs: [...without(saved.newOrgs, new Set(newOrgs.map((org) => org.id))), ...newOrgs],
    orgs: merge(saved.orgs, withHashes),
    families: merge(saved.families, families),
    joins: merge(saved.joins, joins),
    variants: [...without(saved.variants, new Set(variants.map((group) => group.id))), ...variants]
  }, null, 2) + '\n')
}
