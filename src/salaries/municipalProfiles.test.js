import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { councilMunicipalities } from './councilPay.js'
import { councilForEmployer, hasCouncilEmployer } from './municipalProfiles.js'

const read = (path) => JSON.parse(readFileSync(new URL('../../public/salaries/' + path, import.meta.url), 'utf8'))

test('council and salary links agree with the published employer catalogue in both directions', () => {
  const { employers, aliases } = read('employers/index.json')
  const councils = councilMunicipalities(read('council-pay.json'))
  const slugs = new Set(employers.map((entry) => entry.slug))
  const matched = new Map()
  for (const council of councils) {
    const slug = aliases[council.employerSlug] ?? council.employerSlug
    assert.equal(hasCouncilEmployer(council), slugs.has(slug), council.name)
    if (!slugs.has(slug)) continue
    assert.ok(!matched.has(slug), slug)
    matched.set(slug, council.name)
  }
  for (const { slug } of employers) assert.equal(councilForEmployer(slug), matched.get(slug) ?? null, slug)
})
