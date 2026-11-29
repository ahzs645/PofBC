// Dump the atlas's ministry episodes with their years, for supplier rows paid to a ministry:
//   node research/finance/scripts/dump_episodes.mjs <out.json>
// Run from the repository root. bodies.json (dump_bodies.mjs) does not hold ministries, which the
// atlas keeps as episodes: one ministry under one name, from the year it took the name to the year it
// lost it (`to` is null for a ministry standing today). build_suppliers.py reads this file so that a
// hand decision can name an episode, and checks that the episode stood in the schedule's period.
import { writeFileSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
import { resolve } from 'node:path'

const { MINISTRY_EPISODES } = await import(pathToFileURL(resolve('src/government/episodes.js')).href)
const out = MINISTRY_EPISODES.map((episode) => ({ id: episode.id, name: episode.name, from: episode.from ?? null, to: episode.to ?? null }))
writeFileSync(process.argv[2] ?? 'episodes.json', JSON.stringify(out))
console.error(`${out.length} ministry episodes`)
