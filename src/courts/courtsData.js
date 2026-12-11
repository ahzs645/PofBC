import { CORE_BODIES, CORE_ROUTES, CORE_SCENARIOS, CORE_SOURCES } from './courtCoreData.js'
import { TRIBUNAL_BODIES, TRIBUNAL_ROUTES, TRIBUNAL_SCENARIOS, TRIBUNAL_SOURCES } from './tribunalData.js'
import { governmentIdForCourt } from './courtBodyLinks.js'

/** Date the cited sources were checked, not a guarantee about later changes. */
export const REVIEWED_AT = '2026-12-11'

const aliases = {
  'bc-provincial': ['BCPC'], 'bc-supreme': ['BCSC'], 'bc-appeal': ['BCCA'], 'supreme-canada': ['SCC'],
  crt: ['BCCRT'], 'bc-human-rights': ['BCHRT'], 'residential-tenancy': ['RTB'],
  worksafebc: ['WCB'], 'worksafe-review': ['Review Division'], wcat: ['WCAT'],
  'employment-standards-branch': ['ESB'], 'employment-standards-tribunal': ['EST'],
  'labour-relations': ['LRB'], 'environmental-appeal': ['EAB'], 'forest-appeals': ['FAC'],
  'assessment-review-panel': ['PARP'], 'assessment-appeal-board': ['PAAB'],
  'farm-industry': ['BCFIRB', 'FIRB'], 'mental-health-review': ['MHRB'],
  'bc-securities': ['BCSC'], 'bc-review-board': ['BCRB'],
  'federal-court': ['FC'], 'federal-appeal': ['FCA'], 'tax-court': ['TCC'],
  'canadian-human-rights': ['CHRT'], 'canada-industrial-relations': ['CIRB'],
  'immigration-refugee': ['IRB'], 'court-martial-appeal': ['CMAC']
}

export const SOURCES = { ...CORE_SOURCES, ...TRIBUNAL_SOURCES }
export const COURT_BODIES = [...CORE_BODIES, ...TRIBUNAL_BODIES].map((body) => ({
  ...body, aliases: aliases[body.id] ?? [], relatedBodyId: governmentIdForCourt(body.id)
}))
export const COURT_ROUTES = [...CORE_ROUTES, ...TRIBUNAL_ROUTES]
export const COURT_SCENARIOS = [...CORE_SCENARIOS, ...TRIBUNAL_SCENARIOS]
