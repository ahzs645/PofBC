import { DIAGRAM_YEARS } from './diagramYears.js'
import { yearNumber } from './growth.js'
import { relatedBodyById } from '../government/relatedBodies.js'

// Match a diagram, never infer a predecessor or the start of a legal identity from its dates.
export const employerGovernment = (body, period) => {
  const year = yearNumber(period)
  if (!body || !Number.isInteger(year)) return null
  if (body === 'public-service') return { kind: 'overview', to: { view: 'government', year } }
  const to = { view: 'government', node: body, year }
  // Keep the existing URL. Government opens the current profile independently of its year.
  if (relatedBodyById(body)) return { kind: 'profile', to }
  if (!Object.hasOwn(DIAGRAM_YEARS, body)) return null
  const visible = (at) => DIAGRAM_YEARS[body].some(([first, last]) => first <= at && at <= last)
  if (visible(year)) return { kind: 'body', to }
  // One compiled schedule uses this name before the first diagram year that carries it.
  if (body === 'infrastructure-bc' && period === '2020/21' && visible(year + 1)) {
    return { kind: 'comparison', to: { ...to, year: year + 1 } }
  }
  return null
}
