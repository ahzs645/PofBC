import { ShelfView } from '../posters/ShelfView.jsx'
import { AIRTANKER_STICKER_ID, FOREST_FIRE_STICKER_ID, PARKS_STICKER_ID, STICKERS, STICKER_SERIES, WILDFIRE_STICKER_ID } from './catalogue.js'
import airtankerThumb from './forest-service/airtanker-operations.svg?url'
import wildfireThumb from './forest-service/wildfire-management.svg?url'
import forestFireThumb from './forest-service/prevent-forest-fires.svg?url'
import goFerriesThumb from './bc-ferries/go-bc-ferries.svg?url'
import queenThumb from './bc-ferries/queen-of-sidney.svg?url'
import thumbnail from './i-heart-bc-parks.svg?url'
import svgRaw from './i-heart-bc-parks.svg?raw'
import photoCrop from './i-heart-bc-parks-reference.webp'

const { view } = STICKERS[PARKS_STICKER_ID]

const thumbnails = {
  [PARKS_STICKER_ID]: thumbnail,
  [FOREST_FIRE_STICKER_ID]: forestFireThumb,
  [AIRTANKER_STICKER_ID]: airtankerThumb,
  [WILDFIRE_STICKER_ID]: wildfireThumb,
  'go-bc-ferries': goFerriesThumb,
  'queen-of-sidney': queenThumb
}
const itemsOf = (entry) => entry.stickers

const sources = [
  { label: 'Becoming Design Office, photograph of the vehicle sticker', href: 'https://cdn.prod.website-files.com/60d2303d770c7e4f4545cdd3/63bf52089924f4e6821c2222_Image-Right-Align-3.avif' },
  { label: 'Becoming’s BC Parks case study and brand guide excerpts', href: 'https://www.wearebecoming.ca/work/bc-parks' },
  { label: 'Internet Archive, Becoming’s BC Parks case study captured 24 March 2023', href: 'https://web.archive.org/web/20230324115407/https://www.wearebecoming.ca/work/bc-parks' }
]

const parts = {
  overview: {
    label: 'Whole sticker', box: view, pad: 0.05,
    panel: {
      eyebrow: 'BC Parks outreach', heading: 'I ♥ BC PARKS',
      lede: 'A red heart sits between the I and BC PARKS. The white edge follows the outlines of the letters across the back of a vehicle.',
      blocks: [
        { facts: [
          ['Artwork', 'Vector reconstruction of the horizontal sticker'],
          ['Reference', 'Vehicle photograph published by Becoming Design Office'],
          ['Date', 'Issue date unknown. The 24 March 2023 archive of the design studio’s case study links to the same vehicle photograph.'],
          ['Size', 'Original dimensions unknown. The export uses a proportional 7.4 × 1.14 inch page.']
        ] },
        { note: 'The photograph was cropped and its baseline levelled before the contours were fitted with curves. The brand guide also shows a stacked arrangement.' },
        { sources },
        { links: [{ label: 'BC Parks logos', to: { view: 'gallery', logos: 'bc-parks' } }] }
      ]
    }
  },
  lettering: {
    label: 'Lettering', box: { x: 22, y: 22, w: 698, h: 75 }, pad: 0.06,
    layer: '#sticker-letters', hit: 'shape',
    panel: {
      eyebrow: 'Lettering', heading: 'Eight rounded capitals',
      lede: 'The narrow I and the broad, closely spaced capitals of PARKS are drawn from the photograph. Each letter has its own editable outline.',
      blocks: [{ note: 'The source does not identify a typeface.' }]
    }
  },
  heart: {
    label: 'Heart', box: { x: 84, y: 20, w: 82, h: 74 }, pad: 0.18, layer: '#sticker-heart',
    panel: {
      eyebrow: 'Symbol', heading: 'The heart',
      lede: 'Two rounded lobes meet above a low, curved point. The heart reaches just above and below the neighbouring I.',
      blocks: [{ palette: [{ name: 'Red sampled from the photograph', value: '#F4646B' }] }]
    }
  }
}

const bcFerries = (id) => () => import('./bc-ferries/index.js').then(({ loaderFor }) => loaderFor(id)())
const forestOval = (key, drawing, reference, boxKey, caption) => async () => {
  const [module, { default: svgRaw }, { default: src }] = await Promise.all([import('./forest-service/forest-ovals.js'), drawing(), reference()])
  return { ...module[key], svgRaw, reference: { src, box: module[boxKey], caption } }
}
const loaders = {
  [AIRTANKER_STICKER_ID]: forestOval('airtankerSticker', () => import('./forest-service/airtanker-operations.svg?raw'), () => import('./forest-service/airtanker-operations-reference.webp'), 'AIRTANKER_REFERENCE_BOX',
    'The reference photograph of the decal on the aircraft, aligned by the emblem’s outer edges.'),
  [WILDFIRE_STICKER_ID]: forestOval('wildfireSticker', () => import('./forest-service/wildfire-management.svg?raw'), () => import('./forest-service/wildfire-management-reference.webp'), 'WILDFIRE_REFERENCE_BOX',
    'The greyscale reference image, aligned by the emblem’s outer edges.'),
  'go-bc-ferries': bcFerries('go-bc-ferries'),
  'queen-of-sidney': bcFerries('queen-of-sidney'),
  [FOREST_FIRE_STICKER_ID]: async () => {
    const [{ forestFireSticker }, { default: svgRaw }, { default: src }] = await Promise.all([
      import('./forest-service/prevent-forest-fires.js'),
      import('./forest-service/prevent-forest-fires.svg?raw'),
      import('./forest-service/prevent-forest-fires-reference.webp')
    ])
    const reference = { src, box: STICKERS[FOREST_FIRE_STICKER_ID].view, caption: 'Supplied reference image of the Forest Service sticker.' }
    return { ...forestFireSticker, svgRaw, reference }
  },
  [PARKS_STICKER_ID]: async () => ({
    svgRaw, parts, order: ['overview', 'lettering', 'heart'], regions: ['lettering', 'heart'],
    spotlight: { keep: ['sticker-backing'] }, reference: { src: photoCrop, box: view, caption: 'Becoming’s vehicle photograph, cropped and levelled.' }
  })
}

export const StickersView = () => (
  <ShelfView view="stickers" param="sticker" title="Stickers" noun="sticker"
    series={STICKER_SERIES} itemsOf={itemsOf} items={STICKERS} loaders={loaders} thumbnails={thumbnails} />
)
