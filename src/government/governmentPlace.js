import { canonicalId, episodeById, standsIn } from './episodes.js'
import { instrumentById } from './instruments.js'
import { relatedBodyById } from './relatedBodies.js'
import { FIRST_YEAR, PRESENT_YEAR } from './snapshot.js'

const validYear = (value) => Number.isInteger(value) && value >= FIRST_YEAR && value <= PRESENT_YEAR

/** Read a shared government link, including older gallery/salary links that only specify a node. */
export const readGovernmentPlace = (search = '') => {
  const params = new URLSearchParams(search)
  const year = Number(params.get('year'))
  const compare = Number(params.get('compare'))
  const oldNode = params.get('node')
  const trust = oldNode === 'southern-interior-development-initiative-trust' || oldNode === 'etsi-bc'
  const drive = oldNode === 'drivebc'
  const node = trust ? 'etsi-bc' : drive ? 'sub-drivebc' : oldNode && canonicalId(oldNode)
  // Older related-body bookmarks open the organization’s timeline.
  const mode = (trust || drive) && params.get('mode') === 'related' ? 'graph' : params.get('mode')
  // The Money flows mode (MoneyFlowsView.jsx) reads its own place (moneyFlows.js readMoneyPlace);
  // any organization it names, a related body among them, stays in that mode.
  const money = mode === 'money'
  const related = !money && (mode === 'related' || Boolean(relatedBodyById(params.get('node'))))
  const episode = episodeById(node)
  let selectedYear = validYear(year) ? year : PRESENT_YEAR
  // Saved links to a retired ministry open its last visible annual snapshot.
  if (episode?.to && selectedYear >= episode.to && !standsIn(episode, selectedYear)) {
    selectedYear = Math.max(episode.from, episode.to - 1)
  }
  return {
    // The related catalogue describes current governance, even when a salary disclosure link
    // supplies its reporting year. It does not project that description into the historical graph.
    year: related ? PRESENT_YEAR : selectedYear,
    // Preserve links made before an episode's name was corrected.
    node,
    mode: related ? 'related' : ['graph', 'list', 'compare', 'budget', 'money'].includes(mode) ? mode : 'graph',
    compare: validYear(compare) ? compare : null,
    undated: params.get('undated') !== '0',
    local: params.get('local') === '1',
    instrument: instrumentById(params.get('instrument') ?? '') ? params.get('instrument') : null
  }
}
