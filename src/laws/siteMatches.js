// What a search finds beyond the titles and headings of current laws. OtherMatches.jsx shows it.
import { schoolNumber, topicChoice, topicNames } from './discover.js'
import { byKey, normalize } from './laws.js'
import { pointsTopic } from './drivingPoints.js'
import { placeTopics } from './places.js'
import { mapTopic } from './treatyMaps.js'
import { codeMatches, codeNumber } from './criminalCode.js'
import { findDocuments } from './directory.js'
import { sectionQuery } from './headings.js'
import { findForms } from './forms.js'
import { searchOrganizations } from './organizationSearch.js'
import { SHELVES, storyLink, storyOf } from './lawStories.js'

/** A topic names a story, a choice in it, or a place in its law. With nothing chosen it is the story. */
export const aimAt = (key, query) => {
  const target = topicChoice(key, query)
  return target && Object.values(target).filter(Boolean).length > 2 ? target : storyLink(key)
}

export function matchingTopics(query) {
  const terms = normalize(query).split(' ').filter(Boolean)
  return SHELVES.flatMap(([group, keys]) => keys.filter((key) => {
    if (schoolNumber(query)) return key === '213_99' && topicChoice(key, query)
    const law = byKey.get(key)
    const { title, question } = storyOf(key)
    const words = normalize([group, title, question, law.title, law.feature?.keywords, law.printed, topicNames(key)].join(' '))
    return topicChoice(key, query) || (terms.some(term => term.length > 2) && terms.every(term => words.includes(term)))
  }))
}

/** Everything the site can find for a search, by the page that would open. Tested in lawSearch.test.js. */
export function siteMatches(query, shown = new Set()) {
  const code = codeNumber(query)
  if (code) return { code, rows: codeMatches(code, 'All') }
  const forms = findForms(query, false)
  const section = !forms && sectionQuery(query) && !topicChoice('262_2023', query)
  const treaty = !forms && (!section || /\bappendix\b/i.test(query)) && mapTopic(query)
  if (forms) return { forms }
  if (section) return { section: true, treaty }
  return {
    treaty, stories: matchingTopics(query), district: topicChoice('23015', query), points: pointsTopic(query), places: placeTopics(query),
    organizations: searchOrganizations(query, true),
    // A current Act or regulation is found by its title already. This adds the ones that are not, and
    // current ones found by a connection: a federal Act, a ministry, a bulletin.
    laws: findDocuments(query, 'All').filter(({ key }) => !shown.has(key))
  }
}
