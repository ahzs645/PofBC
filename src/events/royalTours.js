import { CONFEDERATION_CENTENNIAL_PLACE, EXPO_86_PLACE, ROYAL_TOURS_PLACE } from './eventPlaces.js'

const tours = {
  title: 'Canadian Heritage · Past Royal Tours',
  url: 'https://www.canada.ca/en/canadian-heritage/services/past-royal-tours.html',
  note: 'Lists each tour’s dates, members of the Royal Family and places. The dates are for the whole tour of Canada.'
}
const plates = {
  title: 'BCpl8s · Royal visit licence plates',
  url: 'https://www.bcpl8s.ca/Royal.html',
  note: 'Photographs and notes on the plates made for the 1951, 1987 and 1994 visits, and on the royal car’s own plate.'
}
const fair = {
  title: 'Bureau International des Expositions · Vancouver 1986',
  url: 'https://www.bie-paris.org/site/en/1986-vancouver',
  note: 'Dates the opening of Expo 86 to 2 May 1986.'
}

export const royalTours = {
  id: ROYAL_TOURS_PLACE.event,
  place: ROYAL_TOURS_PLACE,
  type: 'royal',
  title: 'Royal tours',
  date: '1951–2016',
  dateTime: '1951',
  location: 'British Columbia',
  teaser: 'Licence plates made for the cars of the Queen and the Royal Family, and the visits they were made for.',
  summary: 'Several visits by the Royal Family left something behind in the province’s design record: a licence plate for the motorcade. For the Queen’s visit in 1987, British Columbia made twenty pairs numbered ROYAL 1 to ROYAL 20.',
  artwork: {
    svg: new URL('../../artwork/events/royal-tours/royal-plate-1987.svg', import.meta.url).href,
    filename: 'royal-visit-plate-1987',
    width: 300, height: 150,
    alt: 'White licence plate reading Beautiful British Columbia and ROYAL 18 in red, with a small waving provincial flag.',
    caption: 'Reconstruction of ROYAL 18, one of the twenty pairs made for the 1987 visit. Proportions, colours and lettering are approximate.'
  },
  context: 'Selected visits',
  platesNote: 'The 1951 plate was used across Canada, not only in British Columbia.',
  timeline: [
    {
      key: 'tour-1951', date: 'October 1951', dateTime: '1951-10', title: 'Princess Elizabeth’s tour',
      description: 'The Princess reached Vancouver on 20 October 1951. The tour’s cars carried a crimson plate with the Royal Arms of Canada between a gold 19 and 51, used across the country.',
      references: [plates]
    },
    {
      key: 'tour-1971', date: '3–12 May 1971', dateTime: '1971-05-03', title: 'A centenary visit',
      description: 'The Queen, with Princess Anne, marked a century since British Columbia joined Confederation. The tour kept to the province: Victoria, Vancouver, Tofino, Kelowna, Vernon, Penticton, Williams Lake and Comox.',
      references: [tours]
    },
    {
      key: 'tour-1986', date: '30 April – 7 May 1986', dateTime: '1986-04-30', title: 'The week Expo 86 opened',
      description: 'The Prince and Princess of Wales visited Victoria, Vancouver, Prince George, Kamloops and Nanaimo. The world’s fair opened in Vancouver on 2 May.',
      references: [tours, fair]
    },
    {
      key: 'tour-1987', date: '9–24 October 1987', dateTime: '1987-10-09', title: 'ROYAL 1 to ROYAL 20',
      description: 'The Queen visited Vancouver, Victoria and Esquimalt around the Commonwealth Heads of Government Meeting, then Saskatchewan and Quebec. British Columbia made twenty pairs of plates with red lettering for the visit.',
      references: [tours, plates]
    },
    {
      key: 'tour-1994', date: '13–22 August 1994', dateTime: '1994-08-13', title: 'The Commonwealth Games in Victoria',
      description: 'The Queen’s tour of Canada included Victoria for the Commonwealth Games, and Prince George. The plates carried a badge with her cipher, a crown and a maple leaf, and VICTORIA B.C. in a blue panel.',
      references: [tours, plates]
    },
    {
      key: 'tour-2002', date: '4–15 October 2002', dateTime: '2002-10-04', title: 'The Golden Jubilee',
      description: 'The Queen visited Victoria and Vancouver during a tour of Canada for her Jubilee.',
      references: [tours]
    },
    {
      key: 'tour-2016', date: '24 September – 1 October 2016', dateTime: '2016-09-24', title: 'The Duke and Duchess of Cambridge',
      description: 'The tour took in Victoria, Vancouver, Haida Gwaii, Bella Bella and Kelowna in British Columbia, then Whitehorse and Carcross in Yukon.',
      references: [tours]
    }
  ],
  related: [
    { title: 'Expo 86', section: 'Events', to: EXPO_86_PLACE },
    { title: 'B.C. Confederation Centennial', section: 'Events', to: CONFEDERATION_CENTENNIAL_PLACE },
    { title: 'Lieutenant Governor', section: 'Government', to: { view: 'government', node: 'lieutenant-governor' } }
  ],
  sources: [tours, plates, fair]
}
