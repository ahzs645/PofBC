// Where each organization on the Careers page is described on this site: its own page, and the
// salaries it discloses. The modules that know are large (the atlas, the identity register, the
// salary index), so the answer is written out as a small file the page can carry.
//
//   node scripts/build-career-links.mjs          write the two files below
//   node scripts/build-career-links.mjs --check  fail if either is out of date
//
// src/careers/organizationPlaces.json   each organization's page and salaries
// src/airports/airportCareers.json      the other way for airports: the name each is found by on Careers
import { readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { CAREER_PAGES, JOB_SEARCHES } from '../src/careers/directory.js'
import { CURRENT_BODIES } from '../src/government/currentData.js'
import { HISTORICAL_BODIES, SUB_AGENCIES } from '../src/government/historyData.js'
import { MINISTRY_EPISODES } from '../src/government/episodes.js'
import { relatedBodyPlace } from '../src/government/relatedBodies.js'
import { SALARY_INDEX } from '../src/government/salaryIndex.js'
import { PUBLIC_SERVICE, salaryEmployerOf } from '../src/government/salaries.js'
import { identitySubjectById } from '../src/gallery/identityCoverage.js'
import { GALLERY_COLLECTIONS } from '../src/gallery/collections.js'
import facilities from '../src/airports/facilities.json' with { type: 'json' }

const root = fileURLToPath(new URL('../', import.meta.url))

const ministries = new Set(MINISTRY_EPISODES.map(({ id }) => id))
const atlas = new Set([...CURRENT_BODIES, ...HISTORICAL_BODIES, ...SUB_AGENCIES].map(({ id }) => id)
  .concat([...ministries], 'legislative-assembly', 'premier'))
const collections = new Set(GALLERY_COLLECTIONS.map(({ id }) => id))

const airports = new Set(facilities.map(({ code }) => code))
const airportCode = (id) => id.startsWith('airport-') ? id.slice('airport-'.length).toUpperCase() : null

const pageOf = (id) => {
  if (airports.has(airportCode(id))) return { view: 'airports', airport: airportCode(id) }
  if (atlas.has(id)) return { view: 'government', node: id }
  if (relatedBodyPlace(id)) return relatedBodyPlace(id)
  if (identitySubjectById(id)) return { view: 'gallery', subject: id }
  const logos = `collected-${id}`
  return collections.has(logos) ? { view: 'gallery', logos } : null
}

// An employer in the disclosures is matched by its reviewed link to a body, or by exactly the same
// name. Anything looser is left unlinked: a wrong employer is worse than none.
const fold = (name) => name.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim()
const { employers } = JSON.parse(readFileSync(resolve(root, 'public/salaries/employers/index.json'), 'utf8'))
const slugs = new Set(employers.map(({ slug }) => slug))
const byName = new Map(employers.flatMap(({ slug, names }) => names.map((name) => [fold(name), slug])))
const salariesOf = ({ id, name }) => {
  if (ministries.has(id)) return PUBLIC_SERVICE
  const slug = SALARY_INDEX[id] ? salaryEmployerOf(id) : byName.get(fold(name))
  return slug && slugs.has(slug) ? slug : null
}

export const careerPlaces = () => {
  const organizations = new Map([...CAREER_PAGES, ...JOB_SEARCHES].flatMap((page) => page.organizations.map((entry) => [entry.id, entry])))
  return Object.fromEntries([...organizations.values()].sort((a, b) => a.id < b.id ? -1 : 1).flatMap((entry) => {
    const page = pageOf(entry.id)
    const salaries = salariesOf(entry)
    return page || salaries ? [[entry.id, { ...(page && { page }), ...(salaries && { salaries }) }]] : []
  }))
}

export const airportCareers = () => Object.fromEntries(CAREER_PAGES.flatMap(({ organizations }) => organizations)
  .filter(({ id }) => airports.has(airportCode(id)))
  .map(({ id, name }) => [airportCode(id), name]).sort(([a], [b]) => a < b ? -1 : 1))

const linesOf = (record) => `{\n${Object.entries(record).map(([id, value]) => `  ${JSON.stringify(id)}: ${JSON.stringify(value)}`).join(',\n')}\n}\n`

export const careerLinkFiles = () => ({
  'src/careers/organizationPlaces.json': linesOf(careerPlaces()),
  'src/airports/airportCareers.json': linesOf(airportCareers())
})

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  for (const [file, text] of Object.entries(careerLinkFiles())) {
    if (!process.argv.includes('--check')) writeFileSync(resolve(root, file), text)
    else if (readFileSync(resolve(root, file), 'utf8') !== text) {
      console.error(`${file} is out of date: run npm run build:career-links`)
      process.exitCode = 1
    }
  }
}
