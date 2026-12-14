import { handleWithCareSources as sources } from './handleWithCareSources.js'

export const handleWithCareDetail = (entry) => ({
  id: entry.id, title: entry.title, sources,
  hero: { title: entry.title, eyebrow: entry.subtitle, description: entry.summary },
  relatedLinks: [
    { label: 'Edit colours and download either layout', to: { view: 'gallery', mark: entry.id } },
    { label: 'Environment Youth Corps', to: { view: 'initiatives', initiative: 'environment-youth-corps' } }
  ],
  sections: [
    {
      id: 'marks', label: 'Logos', type: 'records', layout: 'marks', title: 'Two arrangements of the campaign mark',
      records: [
        {
          id: 'stacked', title: 'Stacked', kind: 'campaign-identity',
          description: 'The recycling report puts the landscape above two lines of lettering. ITC Caslon No. 224 Bold at about 80% width is the closest visual match. The original typeface is unconfirmed.',
          image: {
            ...entry.cover, evidenceType: 'vector-reconstruction', sourceId: 'report', sourceLocator: 'Front cover',
            sourceImageUrl: 'https://ised-isde.canada.ca/cipo/trademark-search/media/904429.png',
            date: '1990-04', dateLabel: 'Report date'
          },
          sourceRefs: [{ sourceId: 'cipo' }, { sourceId: 'report', locator: 'Front cover' }]
        },
        {
          id: 'horizontal', title: 'Horizontal', kind: 'campaign-identity',
          description: 'On ministry stationery the landscape sits to the left of the two lines. The order’s small footer gives an approximate scale for the symbol and lettering.',
          image: {
            file: 'initiatives/handle-with-care/bc-handle-with-care-horizontal.svg',
            alt: 'The landscape beside the words British Columbia and Handle with care',
            caption: 'Vector reconstruction of the horizontal mark on ministry stationery',
            evidenceType: 'vector-reconstruction', sourceId: 'order', sourcePage: 22,
            date: '1996-01-16', dateLabel: 'Order date'
          }
        }
      ]
    },
    {
      id: 'timeline', label: 'Timeline', type: 'timeline', title: 'The campaign in print',
      records: [
        {
          id: 'water', title: 'Water conservation', date: '21 March 1990',
          description: 'A newspaper advertisement shows the landscape and slogan together. The campaign’s launch date is unknown.',
          sourceRefs: [{ sourceId: 'water-ad', locator: 'p. A13' }]
        },
        {
          id: 'recruitment', title: 'Environment Youth Corps', date: '13 June 1990',
          description: 'A recruitment advertisement pairs the campaign mark with the separate Environment Youth Corps logo.',
          sourceRefs: [{ sourceId: 'corps-ad', locator: 'p. A10' }]
        },
        {
          id: 'official-mark', title: 'Official mark 0904429', date: '31 October 1990',
          description: 'The Canadian Intellectual Property Office records a filing on 19 July 1990 and public notice on 31 October.',
          sourceRefs: [{ sourceId: 'cipo' }]
        },
        {
          id: 'stationery', title: 'Ministry stationery', date: '16 January 1996',
          description: 'The horizontal mark appears at the foot of a Water Act order. The campaign’s end date is unknown.',
          sourceRefs: [{ sourceId: 'order', page: 22 }]
        }
      ]
    },
    { id: 'sources', label: 'Sources', type: 'sources', records: sources }
  ]
})
