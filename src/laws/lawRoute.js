// What a Laws address opens. Every address the view has ever written is read here (lawRoute.test.js):
// a law on its own is the law's page, and anything that names a place inside a law, or the state of a
// story, still opens that.
import { STORIES, storyOf } from './lawStories.js'

export const TABS = ['sections', 'references', 'administration', 'lean', 'rules', 'records']
/** The state of a story: a chosen plate, board, lot, district or amount. */
export const STORY_STATE = ['plate', 'area', 'body', 'forest', 'lawDistrict', 'districtCode', 'payKind', 'payCents']
const READING = ['section', 'lawTab', 'lawSection', 'lawMatch', 'lawLine', 'lawHistory', 'lawFrom', 'lawPoints', 'lawPlace',
  'lawMention', 'lawAgency', 'lawCode', 'lawListing', ...STORY_STATE]
/** The lists of the All laws page that come from its own light data. The others open in the reader. */
export const BASIC_KINDS = ['', 'All', 'Act', 'Regulation']
const KINDS = ['History', 'Federal', 'Constitution', 'Organizations', 'Records', 'Portfolio']

const DEFAULT_STORY = '293_2001'
const sectionOf = (params, key) => {
  const section = params.get('section') || (key === '213_99' && params.get('lawDistrict') === '93' ? 'body:3' : null)
  return section && !section.includes(':') ? 'body:' + section : section
}

function readingRoute(params) {
  if (params.has('portfolio')) return { page: 'ministry', code: params.get('portfolio') }
  const key = params.get('law') || DEFAULT_STORY
  if (params.has('law') && !READING.some((name) => params.has(name))) return { page: 'law', key }
  const story = storyOf(key)
  const tab = params.get('lawTab')
  if (tab === 'story' && !story) return { page: 'law', key }
  const section = sectionOf(params, key)
  const at = !section || section === story?.section || key === '137_2014' || (key === '371_93' && section === 'sch1:7')
  if (story && at && !params.has('lawSection') && (!tab || tab === 'story')) return { page: 'story', key }
  return { page: 'read', key }
}

export function lawRoute(search) {
  const params = new URLSearchParams(search)
  if (['law', 'portfolio', 'body', 'section'].some((name) => params.has(name))) return readingRoute(params)
  const scope = params.get('lawScope') || ''
  const kind = params.get('lawKind') || ''
  const query = (params.get('lawQuery') || '').trim()
  if (['points', 'places', 'maps'].includes(scope)) return { page: scope }
  if (['timeline', 'look', 'situations'].includes(scope)) return { page: scope }
  if (params.has('lawFor')) return { page: 'situation', id: params.get('lawFor'), place: params.get('lawIn') || 'most' }
  if (['sections', 'ministries'].includes(scope) || (!scope && kind === 'Headings')) return { page: 'library' }
  if (scope === 'laws' || kind) return { page: KINDS.includes(kind) ? 'library' : 'all' }
  if (params.has('lawArea')) return { page: 'area', id: params.get('lawArea') }
  return query ? { page: 'search' } : { page: 'map' }
}

/** Which of the four places in the toolbar a page belongs to. */
export const TAB_OF = { map: 'map', area: 'map', timeline: 'timeline', all: 'laws', library: 'look', look: 'look', points: 'look', places: 'look', maps: 'look', ministry: 'look' }
export const storyKeys = STORIES.map(({ law }) => law)
