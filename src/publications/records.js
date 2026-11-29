// Every publication on the site: each folder under books/ with a book.json is one, found at build
// time, so a new book is a new folder and nothing else. What a series' members share is in
// series/<id>.json. The records are small; their artwork is only named here (assets.js), and
// fetched when a card or a book needs it.

import { compareRecords, normaliseRecord } from './catalogue.js'

const FILES = import.meta.glob('./books/*/book.json', { eager: true, import: 'default' })
const SERIES_FILES = import.meta.glob('./series/*.json', { eager: true, import: 'default' })

/** Every series file, by id (the file's name): what its members share. */
export const SERIES = Object.fromEntries(Object.entries(SERIES_FILES).map(([path, raw]) => [path.split('/').at(-1).replace(/\.json$/, ''), raw]))

/** Every record, by id (the folder's name), with its series' defaults filled in. */
export const PUBLICATIONS = Object.fromEntries(Object.entries(FILES).map(([path, raw]) => {
  const id = path.split('/').at(-2)
  return [id, normaliseRecord(id, raw, SERIES)]
}))

/** The listed records, in the default order. An `unlisted` record opens from its address only. */
export const LISTED = Object.values(PUBLICATIONS).filter((record) => !record.unlisted).sort(compareRecords)
