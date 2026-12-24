import { departmentalPlace } from '../gallery/movedGalleryPlaces.js'
import { BC150_PLACE, BC_CENTENARY_PLACE, CONFEDERATION_CENTENNIAL_PLACE, WINTER_GAMES_2010_PLACE } from './eventPlaces.js'

const releases = 'https://archive.news.gov.bc.ca/releases/news_releases_2005-2009/'
const funding = {
  title: 'Province funds BC2008 community celebrations',
  url: releases + '2007OTP0062-000612.htm',
  locator: 'Provincial news release, 12 May 2007',
  note: 'Calls 2008 the 150th anniversary of the founding of the Crown colony of British Columbia in 1858.'
}
const square = {
  title: 'Township of Langley captures BC150 spirit in a square',
  url: releases + '2007TSA0035-001007.htm',
  locator: 'Provincial news release, 6 August 2007'
}
const rail = {
  title: 'CP BC Spirit of 150 train connects past and future',
  url: releases + '2008OTP0014-000121.htm',
  locator: 'Provincial news release, 1 February 2008',
  note: 'Announces the June tour and the Free Spirit exhibition.'
}
const opening = {
  title: 'New Fort Langley Spirit Square opens at BC’s birthplace',
  url: releases + '2008otp0276-001764.htm',
  locator: 'Provincial news release, 19 November 2008'
}
const strategy = {
  title: 'Energy Efficient Buildings Strategy',
  url: 'https://www2.gov.bc.ca/assets/gov/farming-natural-resources-and-industry/electricity-alternative-energy/energy-efficiency/eebs-2008-web.pdf#page=28',
  locator: '2008, PDF p. 28',
  note: 'Carries the anniversary logo as vector artwork.'
}
const flag = {
  title: 'Flags of the World · British Columbia 150th anniversary flag',
  url: 'https://www.crwflags.com/fotw/flags/ca_bc150.html',
  locator: 'Photograph dated 3 November 2008'
}

export const bc150 = {
  id: BC150_PLACE.event,
  place: BC150_PLACE,
  type: 'anniversary',
  title: 'BC150',
  date: '2008',
  dateTime: '2008',
  location: 'British Columbia',
  teaser: 'A logo, a flag, a steam train and new town squares for 150 years since the founding of the colony.',
  summary: 'In 2008 the Province marked 150 years since the founding of the Crown colony of British Columbia. The anniversary had its own logo, a flag and a year of community celebrations.',
  artwork: {
    svg: (import.meta.env?.BASE_URL ?? '/') + 'identity-collected/bc-150-years/bc-150-years.svg',
    displayId: 'bc-150-years',
    filename: 'bc-150-years',
    width: 160, height: 71,
    alt: 'BC 150 Years logo with the words The Best Place on Earth.',
    caption: 'The anniversary logo, taken as vector artwork from a provincial strategy published in 2008.',
    gallery: departmentalPlace('bc-mark', 'bc-150-years')
  },
  context: 'How the anniversary was marked',
  timeline: [
    {
      key: 'funding', date: '12 May 2007', dateTime: '2007-05-12', title: 'Money for local celebrations',
      description: 'The Province announced $1 million to help communities hold their own events. The release still used the name BC2008.',
      references: [funding]
    },
    {
      key: 'square', date: '6 August 2007', dateTime: '2007-08-06', title: 'A Spirit Square for Fort Langley',
      description: 'The Township of Langley received $377,500 from the $20-million B.C. Spirit Square program, which shared the cost of public gathering places with local governments.',
      references: [square]
    },
    {
      key: 'exhibition', date: '13 March 2008', dateTime: '2008-03-13', title: 'Free Spirit in Victoria',
      description: 'The date announced for the opening of Free Spirit, a major exhibition about British Columbia. The Royal BC Museum prepared a travelling version for the rail tour, in a heritage baggage car.',
      references: [rail]
    },
    {
      key: 'rail', date: '1–30 June 2008', dateTime: '2008-06-01', title: 'The Spirit of 150 Rail Tour',
      description: 'The Province and Canadian Pacific announced a month of visits to communities along the railway. The train was to be drawn by the steam locomotive Empress 2816 and to carry a stage car.',
      references: [rail]
    },
    {
      key: 'flag', date: '3 November 2008', dateTime: '2008-11-03', dateNote: 'Flag photographed', quiet: true, title: 'The logo on a flag',
      description: 'A photograph from Canada Place in Vancouver shows the anniversary logo on a blue flag.',
      references: [flag]
    },
    {
      key: 'opening', date: '19 November 2008', dateTime: '2008-11-19', title: '150 years to the day',
      description: 'The Fort Langley Spirit Square opened on the anniversary of the day Governor James Douglas proclaimed the colony there.',
      references: [opening]
    }
  ],
  related: [
    { title: 'BC150 anniversary flag', section: 'Flags', to: { view: 'flags', flag: 'bc150-anniversary-flag' } },
    { title: 'BC Arts and Culture Endowment, which holds the BC150 Cultural Fund', section: 'Government', to: { view: 'government', node: 'sub-bc-arts-and-culture-endowment' } },
    { title: 'B.C. Centenary of 1958', section: 'Events', to: BC_CENTENARY_PLACE },
    { title: 'B.C. Confederation Centennial', section: 'Events', to: CONFEDERATION_CENTENNIAL_PLACE },
    { title: '2010 Olympic and Paralympic Winter Games', section: 'Events', to: WINTER_GAMES_2010_PLACE }
  ],
  sources: [funding, square, rail, opening, strategy, flag]
}
