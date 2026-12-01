import { FOREST_FIRE_STICKER_ID, STICKERS } from '../catalogue.js'

const { view, title } = STICKERS[FOREST_FIRE_STICKER_ID]

export const forestFireSticker = {
  spotlight: { keep: ['diecut-paper'] },
  parts: {
    overview: {
      label: 'Whole sticker', box: view, pad: 0.05,
      panel: {
        eyebrow: 'B.C. Forest Service · fire prevention',
        heading: title,
        lede: 'A wall of red flame rises behind firs and charred trees. Raised yellow edges give the cream lettering the look of a sign.',
        blocks: [
          { facts: [
            ['Issued by', 'B.C. Forest Service, as printed'],
            ['Date', 'Original issue date unknown'],
            ['Artwork', 'Vector reconstruction from the supplied reference image'],
            ['Size', 'Original dimensions unknown. The export uses a proportional 14.48 × 10.86 inch page.']
          ] },
          { note: 'The 1960 Protection Bulletin pictures a different decal with the same slogan. Its date applies to the “Be Careful” design shown there.' },
          { sources: [{ label: 'B.C. Forest Service, Protection Bulletin No. 3 (1960), p. 5', href: 'https://a100.gov.bc.ca/pub/eirs/finishDownloadDocument.do?subdocumentId=21448#page=5' }] },
          { links: [
            { label: 'Be Careful: Prevent Forest Fires', to: { view: 'posters', poster: 'be-careful' } },
            { label: 'Prevent Forest Fires: Fire Destroys Timber and Payrolls', to: { view: 'posters', poster: 'prevent-forest-fires' } }
          ] }
        ]
      }
    },
    flame: {
      label: 'Flame', hint: 'the vermilion blaze and its pale edge',
      box: { x: 451, y: 4, w: 863, h: 749 }, pad: 0.04,
      layer: '#flame-island, #prevent-lettering',
      panel: {
        eyebrow: 'Illustration', heading: 'The flame',
        lede: 'A warm paper edge follows the red flame around the yellow PREVENT lettering.'
      }
    },
    trees: {
      label: 'Charred trees', hint: 'black trunks in the yellow clearing',
      box: { x: 746, y: 609, w: 378, h: 173 }, pad: 0.12, layer: '#charred-forest, #yellow-fire',
      panel: {
        eyebrow: 'Illustration', heading: 'The burned grove',
        lede: 'Tapered trunks, broken branches and fallen sticks are drawn separately in the clearing.'
      }
    },
    lettering: {
      label: 'Lettering', hint: 'FOREST FIRES and the service credit',
      box: { x: 109, y: 824, w: 1314, h: 241 }, pad: 0.04,
      layer: '#caption-panel, #title-lettering, #title-extrusion, #service-credit',
      panel: {
        eyebrow: 'Lettering', heading: 'FOREST FIRES',
        lede: 'Cream faces and yellow facets form the headline. The service credit uses fitted Open Sans ExtraBold outlines.'
      }
    }
  },
  order: ['overview', 'flame', 'trees', 'lettering'],
  regions: ['flame', 'trees', 'lettering']
}
