// Two Forest Service tree-oval emblems whose sources are not sewn patches: the Airtanker Operations
// decal on an aircraft (the same design was also sewn, and that patch stays among the patches), and
// the one-colour Wildfire Management emblem known only as a digital image. Their drawings are the Forest Oval engine's
// (vendor/patcher/library/supplied/pofbc-forest-ovals/forest-service), unchanged.

import { AIRTANKER_STICKER_ID, STICKERS, WILDFIRE_STICKER_ID } from '../catalogue.js'

const FOREST_OVAL = 'https://github.com/ahzs645/forestoval/tree/44ec88fc53cd2e4eb45e1f15ab094a98582a0fc2'
const ovalLinks = [
  { label: 'The Forest Service tree oval patch', to: { view: 'patches', patch: 'FO-forest-service' } },
  { label: 'Forest Service logos', to: { view: 'internal', internal: 'forests' } }
]

export const AIRTANKER_REFERENCE_BOX = { x: -9.81, y: 0.96, w: 1467.61, h: 1068.08 }
export const WILDFIRE_REFERENCE_BOX = { x: -75.79, y: -104.95, w: 840.52, h: 947.88 }

export const airtankerSticker = {
  spotlight: {},
  parts: {
    overview: {
      label: 'Whole decal', box: STICKERS[AIRTANKER_STICKER_ID].view, pad: 0.04,
      panel: {
        eyebrow: 'B.C. Forest Service · air operations',
        heading: 'Airtanker Operations',
        lede: 'The Forest Service tree oval in gold on navy, between cream wings, over a curved band lettered AIRTANKER OPERATIONS in red.',
        blocks: [
          { facts: [
            ['Source', 'A photograph of the emblem painted or applied on an aircraft’s fuselage'],
            ['Date', 'Unknown. No photograph date or aircraft is recorded.'],
            ['Artwork', 'Forest Oval engine package: shared tree oval, wings and band, with fitted lettering'],
            ['Also', 'Sewn as a cloth patch, on a navy wing-shaped backing with gold wings. The patch is among the patches.']
          ] },
          { note: 'The overlay is aligned by the emblem’s outer edges. The drawing’s wings and lower band sit a little higher against the oval than on the aircraft, so the red lettering does not coincide.' },
          { sources: [{ label: 'Forest Oval, Airtanker reference photograph', href: `${FOREST_OVAL}/shared-primitives/references/airtanker.jpg` }, { label: 'Forest Oval, Airtanker reconstruction notes', href: `${FOREST_OVAL}/airtanker-operations` }] },
          { links: [{ label: 'The Airtanker Operations patch', to: { view: 'patches', patch: 'FO-airtanker' } }, ...ovalLinks] }
        ]
      }
    },
    oval: {
      label: 'Tree oval', hint: 'gold tree and lettering on navy',
      box: { x: 389, y: 25, w: 670, h: 850 }, pad: 0.04,
      layer: '#airtanker-package-1-L2-oval-frame, #airtanker-package-1-L3-tree-scene, [data-layer="live-lettering"], [data-layer="separators"]',
      panel: {
        eyebrow: 'Crest', heading: 'The tree oval in two inks',
        lede: 'FOREST SERVICE and BRITISH COLUMBIA ring a lone conifer, mountains and a stand of small trees, all in gold on navy. Two red diamonds divide the lettering.'
      }
    },
    wings: {
      label: 'Wings', hint: 'cream feathers either side',
      box: { x: 22, y: 400, w: 1404, h: 373 }, pad: 0.04,
      layer: '#airtanker-package-1-L1-wings',
      panel: {
        eyebrow: 'Insignia', heading: 'Aviator’s wings',
        lede: 'Each wing has five cream feathers outlined in navy. The pair is mirrored and runs behind the oval.'
      }
    },
    band: {
      label: 'Band', hint: 'AIRTANKER OPERATIONS',
      box: { x: 259, y: 577, w: 930, h: 468 }, pad: 0.04,
      layer: '#airtanker-package-1-L0-lower-band, [data-layer="badge-lettering"]',
      panel: {
        eyebrow: 'Lettering', heading: 'AIRTANKER OPERATIONS',
        lede: 'Red capitals follow the cream band’s curve under the oval.'
      }
    }
  },
  order: ['overview', 'oval', 'wings', 'band'],
  regions: ['oval', 'wings', 'band']
}

export const wildfireSticker = {
  spotlight: {},
  parts: {
    overview: {
      label: 'Whole emblem', box: STICKERS[WILDFIRE_STICKER_ID].view, pad: 0.04,
      panel: {
        eyebrow: 'B.C. Forest Service · wildfire management',
        heading: 'Wildfire Management, one colour',
        lede: 'The Forest Service tree oval in black, with WILDFIRE MANAGEMENT on a ribbon across its top.',
        blocks: [
          { facts: [
            ['Source', 'A small greyscale digital image'],
            ['Date', 'Unknown'],
            ['Artwork', 'Forest Oval engine drawing: shared frame and base scene, with fitted lettering'],
            ['Was', 'Listed among the patches as FO-wildfire-management-black. The source shows no cloth, stitching or merrowed edge.']
          ] },
          { note: 'The sewn Wildfire Management patch is still among the patches, in colour.' },
          { sources: [{ label: 'Forest Oval, Wildfire Management reference image', href: `${FOREST_OVAL}/shared-primitives/references/wildfire-management-alt1.jpeg` }] },
          { links: [{ label: 'The sewn Wildfire Management patch', to: { view: 'patches', patch: 'FO-wildfire-management' } }, ...ovalLinks] }
        ]
      }
    },
    ribbon: {
      label: 'Ribbon', hint: 'WILDFIRE MANAGEMENT',
      box: { x: -24, y: -93, w: 725, h: 311 }, pad: 0.04,
      layer: '[data-layer="tab-shape"]',
      panel: {
        eyebrow: 'Lettering', heading: 'The ribbon',
        lede: 'Condensed capitals on a white ribbon that caps the oval.'
      }
    },
    scene: {
      label: 'Scene', hint: 'the tree, mountains and small trees',
      box: { x: 123, y: 114, w: 429, h: 610 }, pad: 0.05,
      layer: '[data-layer="scene"]',
      panel: {
        eyebrow: 'Crest', heading: 'The base oval’s scene',
        lede: 'The same full-branched tree, mountain band and small trees as the Forest Service tree oval, in black and grey.'
      }
    }
  },
  order: ['overview', 'ribbon', 'scene'],
  regions: ['ribbon', 'scene']
}
