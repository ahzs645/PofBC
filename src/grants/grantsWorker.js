// Parsing, matching and exports stay off the main thread. Only the visible rows cross back.
import { loadJson } from '../site/loadJson.js'
import { catalogue, grantCsv } from './grants.js'

let index
let previous
let latestSearch
self.onmessage = async ({ data }) => {
  const { id, request } = data
  const { grant, filters, query, limit, download } = request
  if (!download) latestSearch = id
  try {
    const rows = await loadJson('grants/index.json.gzip')
    if (!download && id !== latestSearch) return
    index ??= catalogue(rows)
    if (grant) {
      const match = index.find(grant)
      if (!match) return self.postMessage({ id, result: { missing: true } })
      const details = await loadJson('grants/' + match.row.department + '.json.gzip')
      const detail = details[match.row.ref]
      const version = detail?.history.at(-1)
      if (!version || detail.ids.length !== (match.row.recordCount ?? 1) ||
        version[0] !== match.row.amendment || version[2] !== match.row.start || version[4] !== match.row.cents) {
        throw new Error('Inconsistent disclosure files')
      }
      self.postMessage({ id, result: { ...match, detail } })
      return
    }
    const key = JSON.stringify([filters, query])
    if (previous?.key !== key) previous = { key, ...index.search(filters, query) }
    const { results, counts } = previous
    const result = download ? { file: grantCsv(results) } : { rows: results.slice(0, limit), total: results.length, counts }
    self.postMessage({ id, result })
  } catch (error) {
    self.postMessage({ id, error: error.message })
  }
}
