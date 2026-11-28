// Every publication on the site: each folder under books/ with a book.json is one, found at build
// time, so a new book is a new folder and nothing else. The records are small; their artwork is
// only named here (assets.js), and fetched when a card or a book needs it.

import { compareRecords, normaliseRecord } from './catalogue.js'

const FILES = import.meta.glob('./books/*/book.json', { eager: true, import: 'default' })

/** Every record, by id (the folder's name). */
export const PUBLICATIONS = Object.fromEntries(Object.entries(FILES).map(([path, raw]) => {
  const id = path.split('/').at(-2)
  return [id, normaliseRecord(id, raw)]
}))

/** The listed records, in the default order. An `unlisted` record opens from its address only. */
export const LISTED = Object.values(PUBLICATIONS).filter((record) => !record.unlisted).sort(compareRecords)
