import { objects } from '../gallery/designObjects.js'
import { RESWEST_SOURCES } from '../gallery/resWest.js'
import { SERIES } from '../posters/catalogue.js'
import { EXPO_86_PLACE, ROYAL_TOURS_PLACE } from './eventPlaces.js'

const fair = {
  title: 'Bureau International des Expositions · Vancouver 1986',
  url: 'https://www.bie-paris.org/site/en/1986-vancouver',
  note: 'Dates, location and transportation theme of the exposition.'
}
const corporation = {
  title: 'BC Archives · Expo 86 Corporation',
  url: 'https://search-bcarchives.royalbcmuseum.bc.ca/expo-86-corporation'
}
const trademark = {
  title: 'Canadian Intellectual Property Office · Official mark 901519',
  url: 'https://ised-isde.canada.ca/cipo/trademark-search/901519',
  note: 'The filing date documents this drawing. The symbol was already in use.'
}
const leaflet = {
  title: 'Expo 86 Corporation · Time is running out!',
  url: 'https://www.worldsfairphotos.com/expo86/booklets/time-is-running-out.pdf',
  note: 'A horizontal version of the wordmark printed in white on red in 1986.'
}
const symbol = {
  title: 'Mwtoews · Expo 86 symbol, Wikimedia Commons',
  url: 'https://commons.wikimedia.org/wiki/File:Expo86logo.svg'
}
const plates = { title: 'BCpl8s · Expo 86 licence plates', url: 'https://www.bcpl8s.ca/Expo-86.htm' }
const accommodation = RESWEST_SOURCES[1]

export const expoPosters = SERIES.find(({ id }) => id === 'expo-86').posters
export const expoPins = objects.filter(({ event }) => event === EXPO_86_PLACE.event)
export const expoMarks = [
  { id: 'expo86-cipo-1982-rebuilt', title: 'Official mark', note: '1982 filing and reconstruction' },
  { id: 'expo86-1986-wordmark-rebuilt', title: 'Leaflet wordmark', note: '1986 print and reconstruction' },
  { id: 'source-expo-86-corporation-expo86-symbol-svg', title: 'Stacked symbol', note: 'Reconstruction from souvenirs' },
  { id: 'source-expo-86-corporation-expo86-wordmark-svg', title: '86 numerals', note: 'Wikimedia drawing, 2008; without the word EXPO' }
]
export const expoPatches = [
  { id: 'S56-O23', title: 'Emergency Service', image: new URL('../../vendor/patcher/library/supplied/expo-emergency-service/preview-S56-O23.webp', import.meta.url).href },
  { id: 'S56-O24', title: 'Security', image: new URL('../../vendor/patcher/library/supplied/expo-emergency-service/preview-S56-O24.webp', import.meta.url).href }
]
const logoCollection = { view: 'gallery', logos: 'collected-expo-86-corporation' }

export const expo86 = {
  id: EXPO_86_PLACE.event,
  place: EXPO_86_PLACE,
  type: 'fair',
  title: 'Expo 86',
  date: '2 May – 13 October 1986',
  dateTime: '1986-05-02',
  location: 'Vancouver, British Columbia',
  teaser: 'The linked 86 on Vancouver’s world’s fair posters, pins, patches and licence plates.',
  summary: 'Three rings and a diagonal stroke turned the year into a symbol for Vancouver’s world’s fair. Follow the 86 from art posters to lapel pins, uniform patches and licence plates.',
  artwork: {
    svg: (import.meta.env?.BASE_URL ?? '/') + 'identity-collected/expo-86-corporation/expo86-symbol.svg',
    displayId: 'source-expo-86-corporation-expo86-symbol-svg',
    filename: 'expo-86-symbol',
    width: 263, height: 347,
    alt: 'EXPO stacked above a blue 86 formed by three linked circles.',
    caption: 'Mwtoews reconstructed the stacked symbol from souvenir photographs.',
    gallery: logoCollection
  },
  context: 'From Transpo 86 to Expo 86',
  timeline: [
    {
      key: 'symbol', date: '1980', dateTime: '1980', title: 'A symbol for transportation',
      description: 'Ian MacLeod designed the linked numerals with creative director Frank Mayrs while the fair was still called Transpo 86.',
      references: expoPins.map(({ source }) => source)
    },
    {
      key: 'mark', date: '16 August 1982', dateTime: '1982-08-16', title: 'The stacked mark goes on file',
      description: 'The official mark drawing places EXPO above the numerals. The same elements take a different shape on the round pinback button, with the name circling the rim.',
      references: [trademark, expoPins[0].source]
    },
    {
      key: 'visitors', date: '1985', dateTime: '1985', title: 'Visitors plan their trips',
      description: 'The fair’s U.S. brochure directed visitors to ResWest, the official accommodation agency, to book a room anywhere in British Columbia.',
      references: [accommodation]
    },
    {
      key: 'fair', date: '2 May – 13 October 1986', dateTime: '1986-05-02', title: 'Vancouver hosts the world’s fair',
      description: 'The Expo 86 Corporation staged the exposition on transportation and communication. Its printed materials ranged from the official art posters to a last-chance ticket leaflet.',
      references: [fair, corporation, leaflet]
    }
  ],
  related: [
    { title: 'Expo 86 Corporation', section: 'Government', to: { view: 'government', year: 1986, node: 'expo-86-corporation' } },
    { title: 'B.C. Pavilion badge', section: 'Posters', to: { view: 'posters', poster: 'our-british-columbia', part: 'pavilion' } },
    { title: 'BC Place and the False Creek site', section: 'Government', to: { view: 'government', year: 1986, node: 'bc-place-ltd' } },
    { title: 'ResWest reservations', section: 'Logos', to: { view: 'gallery', logos: 'reswest' } },
    { title: 'SuperHost hospitality training', section: 'Logos', to: { view: 'gallery', logos: 'superhost' } },
    { title: 'Royal tours', section: 'Events', to: ROYAL_TOURS_PLACE },
    { title: 'Welcome to B.C. · Jim Pattison', section: 'Pins · Possible connection, undated', to: { view: 'pins', pin: 'welcome-bc-pattison' } }
  ],
  sources: [fair, corporation, trademark, accommodation, leaflet, symbol, ...expoPins.map(({ source }) => source), plates]
}
