import { BC150_PLACE, EXPO_86_PLACE, WINTER_GAMES_2010_PLACE } from './eventPlaces.js'

const olympics = {
  title: 'Olympedia · 2010 Winter Olympics',
  url: 'https://www.olympedia.org/editions/57',
  note: 'The host vote, the dates of the Games and the number of athletes and countries.'
}
const paralympics = {
  title: 'International Paralympic Committee · Vancouver 2010',
  url: 'https://www.paralympic.org/vancouver-2010',
  note: 'The dates, athletes, countries and venues of the Paralympic Games.'
}
const plates = {
  title: 'BCpl8s · Olympic licence plates',
  url: 'https://www.bcpl8s.ca/Olympics.htm',
  note: 'When the plates were sold, the kinds made and how many of each were bought.'
}
const resort = {
  title: 'British Columbia Resort Strategy and Action Plan',
  url: 'https://www2.gov.bc.ca/assets/gov/farming-natural-resources-and-industry/natural-resource-use/all-seasons-resorts/actionplan.pdf',
  locator: '2004, front cover',
  note: 'Prints the Spirit of 2010 square this artwork is drawn from.'
}
const actNow = {
  title: 'B.C. communities act now to meet the 2010 challenge',
  url: 'https://archive.news.gov.bc.ca/releases/archive/2001-2005/2005OTP0044-000322.htm',
  locator: 'Provincial news release, 19 March 2005'
}
const spiritOfBC = {
  title: 'Province funds BC2008 community celebrations',
  url: 'https://archive.news.gov.bc.ca/releases/news_releases_2005-2009/2007OTP0062-000612.htm',
  locator: 'Provincial news release, 12 May 2007',
  note: 'Describes the Spirit of BC program as an initiative of 2010 Legacies Now with 98 community committees.'
}

export const winterGames2010 = {
  id: WINTER_GAMES_2010_PLACE.event,
  place: WINTER_GAMES_2010_PLACE,
  type: 'games',
  title: '2010 Olympic and Paralympic Winter Games',
  date: '12 February – 21 March 2010',
  dateTime: '2010-02-12',
  location: 'Vancouver and Whistler, British Columbia',
  teaser: 'The Province’s own emblem, campaigns and licence plates for the Winter Games in Vancouver and Whistler.',
  summary: 'The Province promoted the Games for years before they opened. It had its own Spirit of 2010 square, a health campaign tied to the host year, and a licence plate that drivers bought by the thousand.',
  artwork: {
    svg: (import.meta.env?.BASE_URL ?? '/') + 'initiatives/spirit-of-2010/spirit-of-2010.svg',
    filename: 'spirit-of-2010',
    width: 200, height: 201,
    alt: 'Spirit of 2010 in a blue square, with the numerals in blue, gold, green and red.',
    caption: 'The Province’s campaign emblem, rebuilt from a 2004 cover. It is not the emblem of the Games.'
  },
  context: 'The Province and the Games',
  platesNote: 'Reconstructions of the six kinds of Olympic plate, which carry the Vancouver 2010 emblem.',
  timeline: [
    {
      key: 'chosen', date: '2 July 2003', dateTime: '2003-07-02', title: 'Vancouver is chosen',
      description: 'The International Olympic Committee voted at its session in Prague. Vancouver won the second round over PyeongChang, 56 votes to 53.',
      references: [olympics]
    },
    {
      key: 'square', date: '2004', dateTime: '2004', dateNote: 'Emblem seen in print', quiet: true, title: 'The Spirit of 2010 square',
      description: 'The Province’s resort strategy carries the square on its cover, apart from the provincial signature.',
      references: [resort]
    },
    {
      key: 'actnow', date: '19 March 2005', dateTime: '2005-03-19', title: 'ActNow BC',
      description: 'The Premier launched a health program meant to make British Columbia the healthiest place ever to host an Olympic and Paralympic Games.',
      references: [actNow]
    },
    {
      key: 'plates', date: '16 April 2007', dateTime: '2007-04-16', title: 'The Olympic licence plate goes on sale',
      description: 'The plates came in six kinds, for cars, trucks, farm trucks, trailers, utility trailers and motorcycles. Drivers bought about 196,305 sets by the end of 2010.',
      references: [plates]
    },
    {
      key: 'olympics', date: '12–28 February 2010', dateTime: '2010-02-12', title: 'The Olympic Winter Games',
      description: 'The Games opened at BC Place. Events were held in Vancouver, at Cypress Mountain and at Whistler, with 2,536 participants from 82 countries.',
      references: [olympics]
    },
    {
      key: 'paralympics', date: '12–21 March 2010', dateTime: '2010-03-12', title: 'The Paralympic Winter Games',
      description: 'The Paralympic Games also opened at BC Place, with 502 athletes from 44 countries. Hockey and curling were in Vancouver, and the skiing events at Whistler.',
      references: [paralympics]
    }
  ],
  related: [
    { title: 'Spirit of 2010 campaign', section: 'Campaigns and initiatives', to: { view: 'initiatives', initiative: 'spirit-of-2010' } },
    { title: 'Spirit of BC campaign flag', section: 'Flags', to: { view: 'flags', flag: 'spirit-of-bc-campaign-flag' } },
    { title: 'ActNow BC', section: 'Government', to: { view: 'government', year: 2010, node: 'sub-actnow-bc' } },
    { title: 'BC Place', section: 'Government', to: { view: 'government', year: 2010, node: 'sub-bc-place' } },
    { title: 'BC150', section: 'Events', to: BC150_PLACE },
    { title: 'Expo 86', section: 'Events', to: EXPO_86_PLACE }
  ],
  sources: [olympics, paralympics, resort, actNow, spiritOfBC, plates]
}
