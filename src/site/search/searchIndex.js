// The loaded records of the site-wide search, kept for the life of the page: the palette can be
// closed and reopened without loading a catalogue twice. Sources load side by side and the palette
// shows what has arrived, so a slow catalogue never holds up a fast one.

import { prepareRecord } from './searchModel.js'
import { SEARCH_SOURCES } from './searchSources.js'

const listeners = new Set()
let started = false
let records = []
let pending = SEARCH_SOURCES.length
const failed = []
let snapshot = { records, pending, failed, total: SEARCH_SOURCES.length }

const publish = () => {
  snapshot = { records, pending, failed: [...failed], total: SEARCH_SOURCES.length }
  for (const listener of listeners) listener()
}

/** Starts every source loading, once. A source that cannot load is named, and the rest go on. */
export const loadSearchIndex = () => {
  if (started) return
  started = true
  for (const source of SEARCH_SOURCES) {
    Promise.resolve().then(() => source.load()).then((loaded) => {
      const seen = new Set()
      const prepared = []
      for (const record of loaded) {
        if (!record?.title || seen.has(record.id)) continue
        seen.add(record.id)
        prepared.push(prepareRecord({ ...record, type: source.id }))
      }
      records = records.concat(prepared)
    }).catch((error) => {
      failed.push(source.id)
      console.error(`Search: ${source.label} did not load`, error)
    }).finally(() => {
      pending -= 1
      publish()
    })
  }
}

export const subscribeSearchIndex = (listener) => {
  listeners.add(listener)
  return () => listeners.delete(listener)
}
export const searchIndexSnapshot = () => snapshot
