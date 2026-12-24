// What each event is connected to elsewhere on the site, so the pages for those things can link back
// to it. Kept apart from the event records (events.js), which carry artwork these pages do not need.
// events.test.js checks that every id exists and that the event's own page links to it in return.
//
//   nodes         government pages          (?view=government&node=)
//   related       related organizations     (?view=government&mode=related&node=)
//   flags         flags                     (?view=flags&flag=)
//   collections   logo collections          (?view=gallery&logos=)
//   marks         provincial marks          (?view=gallery&logos=bc-mark&mark=)
//   initiatives   campaigns                 (?view=initiatives&initiative=)
//   plates        licence plates            (?view=plates&plate=), drawn on the event's page
//   sections      where the event's page shows one of these under a tab of its own
import {
  BC150_PLACE, BC_CENTENARY_PLACE, CONFEDERATION_CENTENNIAL_PLACE, EXPO_86_PLACE, FOREST_SERVICE_CENTENARY_PLACE,
  ROYAL_TOURS_PLACE, WINTER_GAMES_2010_PLACE
} from './eventPlaces.js'

export const EVENT_LINKS = [
  {
    title: 'Royal tours', place: ROYAL_TOURS_PLACE,
    plates: ['events-royal-1951', 'events-royal-1987', 'events-royal-1994', 'events-royal-1994-prototype', 'events-royal-crown']
  },
  {
    title: 'BC Forest Service Centenary', place: FOREST_SERVICE_CENTENARY_PLACE,
    nodes: ['sub-bc-forest-service']
  },
  {
    title: '2010 Olympic and Paralympic Winter Games', place: WINTER_GAMES_2010_PLACE,
    nodes: ['sub-actnow-bc', 'sub-bc-place'], flags: ['spirit-of-bc-campaign-flag'], initiatives: ['spirit-of-2010'],
    plates: ['olympic-passenger', 'olympic-truck', 'olympic-farm', 'olympic-trailer', 'olympic-motorcycle', 'olympic-utility']
  },
  {
    title: 'BC150', place: BC150_PLACE,
    nodes: ['sub-bc-arts-and-culture-endowment'], flags: ['bc150-anniversary-flag'], marks: ['bc-150-years']
  },
  {
    title: 'Expo 86', place: EXPO_86_PLACE,
    nodes: ['expo-86-corporation', 'bc-place-ltd'], collections: ['collected-expo-86-corporation', 'reswest', 'superhost'],
    plates: ['events-expo86-presentation', 'events-expo86-booster', 'events-expo86-booster-aamva', 'events-expo86-prototype',
      'events-expo86-souvenir', 'events-expo86-stencil', 'events-expo86-concours', 'events-expo86-nwt'],
    sections: { plates: 'plates', 'collected-expo-86-corporation': 'logos' }
  },
  {
    title: 'B.C. Confederation Centennial', place: CONFEDERATION_CENTENNIAL_PLACE,
    flags: ['bc-confederation-centennial-1971']
  },
  {
    title: 'B.C. Centenary', place: BC_CENTENARY_PLACE,
    related: ['bc-womens-institute'],
    plates: ['1958', 'commercial-1958', 'trade-dealer-1958']
  }
]

/** The events a thing belongs to: `kind` is one of the lists above. */
export const eventsFor = (kind, id) => EVENT_LINKS.filter((event) => event[kind]?.includes(id)).map(({ title, place, sections }) => {
  const section = sections?.[id] ?? sections?.[kind]
  return { title, to: section ? { ...place, section } : place }
})

/** The plates an event's page draws. */
export const platesOf = (eventId) => EVENT_LINKS.find(({ place }) => place.event === eventId)?.plates ?? []
