export const PARKS_STICKER_ID = 'i-heart-bc-parks'
export const FOREST_FIRE_STICKER_ID = 'bc-forest-fire-prevention'

export const STICKER_SERIES = [
  { id: 'bc-parks', title: 'BC Parks', kind: 'Outreach', stickers: [PARKS_STICKER_ID] },
  { id: 'forest-service', title: 'British Columbia Forest Service', kind: 'Fire prevention', stickers: [FOREST_FIRE_STICKER_ID] },
  { id: 'bc-ferries', title: 'British Columbia Ferries', kind: 'Car decals', stickers: ['go-bc-ferries', 'queen-of-sidney'] }
]

export const STICKERS = {
  [PARKS_STICKER_ID]: {
    id: PARKS_STICKER_ID, series: 'bc-parks', title: 'I ♥ BC PARKS', format: 'Vehicle sticker',
    when: 'Undated · photographed by March 2023',
    made: 'vector', view: { x: 0, y: 0, w: 740, h: 114 }, page: { w: 7.4, h: 1.14 }
  },
  [FOREST_FIRE_STICKER_ID]: {
    id: FOREST_FIRE_STICKER_ID, series: 'forest-service', title: 'Prevent Forest Fires', format: 'Sticker',
    when: 'Undated',
    blurb: 'A warning in yellow and cream lettering over flames, firs and a stand of charred trees.',
    made: 'vector', view: { x: 0, y: 0, w: 1448, h: 1086 }, page: { w: 14.48, h: 10.86 }
  },
  'go-bc-ferries': {
    id: 'go-bc-ferries',
    issuer: 'BC Ferries',
    subject: 'Coastal travel',
    format: 'Decal',
    blurb: 'The ferry system sold as a trip to the coast, its routes round the rim.',
    series: 'bc-ferries',
    title: 'GO B.C. FERRIES',
    when: 'Likely late 1961–64, from its routes and wording',
    made: 'vector',
    view: { x: 0, y: 0, w: 1354, h: 1161 },
    page: { w: 5.4, h: 4.63 }
  },
  'queen-of-sidney': {
    id: 'queen-of-sidney',
    issuer: 'BC Ferries',
    subject: 'Coastal travel',
    format: 'Decal',
    blurb: 'One ship as a souvenir, seen through a ship’s wheel.',
    series: 'bc-ferries',
    title: 'Queen of Sidney',
    when: 'Undated · 1963 or later, from the ship’s name',
    made: 'vector',
    view: { x: 0, y: 0, w: 1305, h: 1206 },
    page: { w: 5.2, h: 4.81 }
  },
}
