import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { gunzipSync } from 'node:zlib'
import { createHash } from 'node:crypto'

const sha = (bytes) => createHash('sha256').update(bytes).digest('hex')
const json = (path) => JSON.parse(readFileSync(path, 'utf8'))

/** Collections whose manifests retire a published compiled group (retiredPublishedCompiledGroups). */
export const compiledCorrectionCollections = (root) => {
  const research = join(root, 'research/salaries')
  const config = join(research, 'collections.json')
  if (!existsSync(config)) return []
  return json(config).collections.map((name) => json(join(research, name, 'sources.json')))
    .filter((manifest) => manifest.retiredPublishedCompiledGroups?.length)
}

/**
 * The people-index rows as they stood before those corrections: the retired compiled rows back from
 * the immutable snapshot, and the schedules that replaced them left out. Reviews made earlier pin
 * whole cohorts and name histories, so they are re-checked against this, never against edited pins.
 * `rows` and `index` are the live people index's; the result uses the live index's positions.
 */
export const rowsBeforeCompiledCorrections = (rows, index, root) => {
  const collections = compiledCorrectionCollections(root)
  if (!collections.length) return rows
  const research = join(root, 'research/salaries')
  const reference = json(join(research, 'baseline-manifest.json'))
  const packed = readFileSync(join(research, reference.file))
  if (sha(packed) !== reference.sha256) throw new Error('Compiled snapshot changed')
  const snapshot = JSON.parse(gunzipSync(packed))
  const later = new Set(collections.flatMap((manifest) => (manifest.sources ?? []).map((source) => source.id)))
  const restored = []
  for (const group of collections.flatMap((manifest) => manifest.retiredPublishedCompiledGroups)) {
    const employer = index.employers.findIndex((entry) => entry[3] === group.employerSlug), year = index.years.indexOf(group.year)
    if (employer < 0 || year < 0) throw new Error(`Retired compiled group has no employer or period: ${group.employerSlug} ${group.year}`)
    if (rows.some((row) => row[4] === employer && row[5] === year && row[6] === group.sourceId)) throw new Error(`Retired compiled rows are still published: ${group.employerSlug} ${group.year}`)
    const selected = (snapshot.employers.find((entry) => entry.slug === group.employerSlug)?.rows ?? [])
      .filter((row) => snapshot.years[row[4]] === group.year).map((row) => row.slice(0, 4))
    if (selected.length !== group.rows || sha(JSON.stringify(selected)) !== group.selectedRowsSha256) throw new Error(`Retired compiled rows changed: ${group.employerSlug} ${group.year}`)
    for (const row of selected) if (row[0]) restored.push([...row, employer, year, group.sourceId, null])
  }
  return [...rows.filter((row) => !later.has(row[6])), ...restored]
}
