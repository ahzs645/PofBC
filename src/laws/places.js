import { formatDate, datesInText } from '../site/dates.js'
import maps from './mapReferences.json' with { type: 'json' }
import { normalize } from './laws.js'
import { lawLink } from './links.js'
import { storyLink, storyOf } from './lawStories.js'

// Points are municipal reference locations, Bay A and the creek mouth.
// Do not infer property boundaries, pit locations or areas of harvest.
export const markers = {
  road: [['Prince George', -122.745278, 53.913056], ['Victoria', -123.364722, 48.428333]],
  stops: [['UNBC Exchange', -122.81364, 53.89128]],
  wells: [['Wells', -121.5725, 53.104444]],
  watershed: [['Bivouac Creek', -125.569722, 55.076111]],
  dry: [['Greenwood', -118.676389, 49.088333]]
}

// The places illustrate different questions. Only the referenced sections
// are linked, and an example never identifies the law for a parcel or date.
const visits = {
  road: {
    title: 'Prince George and Victoria',
    label: 'Roads in 1921',
    question: 'Which side did BC drive on in 1921?',
    answer: datesInText('BC changed sides in two stages. Prince George switched to the right on 15 July 1920. In Victoria, drivers kept left until six in the morning on 1 January 1922.'),
    comparison: [['Prince George', 'Keep right'], ['Victoria', 'Keep left']],
    captions: ['Today’s rule for keeping right'],
    action: 'See how traffic changed',
    story: 'Compare 1920, 1921 and 1922',
    terms: ['1921 traffic', 'bc road', 'driving on the left', 'rule of the road']
  },
  stops: {
    title: 'UNBC Exchange, Prince George',
    label: 'UNBC Exchange',
    question: 'Does every bus that arrives take passengers onward?',
    answer: datesInText('BC Transit scheduled 32 Route 15 arrivals at Bay A between 10 a.m. and 6 p.m. on 26 December 2026. Half of those trips ended there. Passengers could board 16 departures.'),
    comparison: [['Arrivals', '32'], ['Onward trips', '16']],
    note: 'The transit test for housing also depends on the service schedule, the parcel and any exemptions.',
    captions: ['Bus frequency and lot size', 'Zoning near a bus stop'],
    action: 'Open the transit map',
    story: 'Try a different lot size',
    terms: ['route 15', 'bay a', 'bus stop', 'bus frequency', 'unbc bus', 'prince george transit', 'bus service']
  },
  wells: {
    title: 'Wells',
    label: 'Wells',
    question: 'Which rules cover a gravel pit and its road?',
    answer: datesInText('Imagine a pit and an access road near Wells. Both sample areas fall outside the mapped Agricultural Land Reserve. If the land were in the reserve, you’d check two separate rules.'),
    comparison: [['The pit', 'Section 26'], ['The road', 'Section 18']],
    note: 'Check the land status and any approvals for each area.',
    caption: 'The dot marks the town of Wells.',
    captions: ['Removing gravel', 'Building or upgrading a road'],
    action: 'Open the Wells example',
    warning: 'Opening the example may add two cases to your saved review in this browser.',
    terms: ['gravel pit', 'aggregate removal', 'wells road']
  },
  watershed: {
    title: 'Bivouac Creek',
    label: 'Bivouac Creek',
    question: 'Which number identifies the creek?',
    answer: datesInText('Bivouac Creek flows into the south end of Takla Lake. Both watershed units carry F-7-010. Page 5 of the order uses that number in its heading, but its table gives a different number.'),
    comparison: [['Heading', 'F-7-010'], ['Table 1', 'F-7-009']],
    note: 'The area calculation covers both units. A separate restriction on harvesting applies to Unit 1.',
    caption: 'The dot marks the mouth of Bivouac Creek.',
    captions: ['How a watershed is designated'],
    action: 'Open the watershed tool',
    warning: 'Choose Orders, then Bivouac Creek · F-7-010.',
    terms: ['fort st james', 'bivouac unit 1', 'watershed', 'F-7-009', 'F-7-010']
  },
  // The harvest area in this comparison is a trial value.
  dry: {
    title: 'Dry Creek',
    label: 'Dry Creek',
    question: 'What changes when you change the date?',
    answer: datesInText('Try the same forest cutblock on two dates. The example has no rule to compare for the earlier date. On the later date it compares the area with 40 hectares. An exception could still apply.'),
    comparison: [[formatDate('2013-06-24', { short: true }), 'No comparison'], [formatDate('2014-09-17', { short: true }), '40 ha test']],
    caption: 'The Dry Creek cutblock was about 20 km north of Greenwood.',
    note: 'The example uses a trial area. It cannot tell you whether the actual harvest complied.',
    captions: ['Maximum cutblock size', 'The Forest Practices Board'],
    action: 'Compare the dates',
    terms: ['cutblock size', 'dry creek forest', 'Greenwood']
  }
}

export const places = maps.trails.map(trail => {
  const { id, origin, related, pgmaps, collectionLink, collection } = trail
  const visit = visits[id]
  const sections = [origin, related].filter(Boolean).map(({ key, site }, i) => ({
    label: visit.captions[i], to: lawLink(key, site, { lawTab: 'sections', lawFrom: 'place-' + id })
  }))
  const object = id === 'road'
    ? { label: '1921 plate', to: { view: 'plates', plate: '1921-tab' } }
    : { label: collection, to: collectionLink }
  return { ...visit, id, sections, object, url: pgmaps, topic: visit.story && (storyOf(origin.key) ? storyLink(origin.key) : lawLink(origin.key)) }
})

export const placesPage = (id = '') => ({ view: 'laws', lawScope: 'places', lawPlace: id })
export const placeById = id => places.find(item => item.id === id)
export const placeHere = (law, section) => places.find(item =>
  item.sections.some(({ to }) => to.law === law && to.section === section))

export function placeTopics(query) {
  const phrase = normalize(query)
  if (['places', 'explore by place', 'places in bc'].includes(phrase)) return places
  if (phrase.length < 4) return []
  return places.filter(({ title, label, terms }) =>
    [title, label, ...terms].some(name => (' ' + normalize(name)).includes(' ' + phrase)))
}
