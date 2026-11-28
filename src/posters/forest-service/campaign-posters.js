import { POSTERS } from '../catalogue.js'

const CAMPER = 'bc-campers-code'
const ASHTRAY = 'put-er-there-pal'

const camper = {
  id: CAMPER,
  spotlight: { keep: ['camp-background', 'camp-code-panel', 'camp-orange-rule'] },
  regions: ['headline', 'campfire', 'rules', 'signature'],
  order: ['overview', 'headline', 'campfire', 'rules', 'signature'],
  parts: {
    overview: {
      label: 'Whole poster',
      box: POSTERS[CAMPER].view,
      pad: 0.03,
      story: ['The poster pairs a scene at the campfire with five rules. The illustration makes the setting familiar, and the list tells visitors what to do there.'],
      panel: {
        eyebrow: 'British Columbia Forest Service',
        heading: 'The Camper’s Code',
        lede: 'This poster addresses campers and picnickers with five rules on caring for a campsite and putting out a campfire.',
        blocks: [{ facts: [['Date', 'Undated'], ['Artwork', 'Vector reconstruction from a supplied image']] }]
      }
    },
    headline: {
      label: 'Headline',
      hint: 'Campers! Picnickers!',
      box: { x: 65, y: 15, w: 989, h: 440 },
      pad: 0.04,
      layer: '#camp-headline',
      story: ['Two exclamations call out to the people arriving for a meal or an overnight stay. The letters rise across the treetops.'],
      panel: {
        eyebrow: 'Lettering',
        heading: 'Campers! Picnickers!',
        lede: 'Large yellow letters climb across the dark evergreen silhouettes.'
      }
    },
    campfire: {
      label: 'Campfire',
      hint: 'Three campers tending the fire',
      box: { x: 620, y: 849, w: 434, h: 499 },
      layer: '#camp-campsite, #camp-halo',
      story: ['One camper tends the fire while another watches with a child. The pail and grill put the focus on a fire that is being looked after.'],
      panel: {
        eyebrow: 'Illustration',
        heading: 'Around the campfire',
        lede: 'Three campers gather around a small fire with a pail and grill. A white dry-brush field frames the scene.'
      }
    },
    rules: {
      label: 'Five rules',
      hint: 'The Camper’s Code on the cream panel',
      box: { x: 49, y: 491, w: 546, h: 829 },
      layer: '#camp-script-heading, #camp-rules',
      story: ['The tilted panel takes the reader from making camp to leaving it. The final rule asks campers to make sure their fire is dead out.'],
      panel: {
        eyebrow: 'The code',
        heading: 'Five rules for the campsite',
        lede: 'The rules cover protecting trees and shrubs, choosing a place for a fire, dealing with refuse, taking care with fire and smoking materials, and leaving a dead-out fire.'
      }
    },
    signature: {
      label: 'Forest Service credit',
      hint: 'The service’s name in the blue footer',
      box: { x: 14, y: 1366, w: 1040, h: 93 },
      layer: '#camp-service-banner',
      story: ['At the foot of the sheet, a strip of orange separates the picture and instructions from the name of the service that issued them.'],
      panel: {
        eyebrow: 'Issuer',
        heading: 'British Columbia Forest Service',
        lede: 'The service signs the poster in widely spaced capitals beneath the orange rule.'
      }
    }
  }
}

const ashtray = {
  id: ASHTRAY,
  spotlight: { keep: ['pal-poster-illustration', 'pal-footer-field'], dim: 0.35 },
  regions: ['headline', 'ashtray', 'badge', 'slogans'],
  order: ['overview', 'headline', 'ashtray', 'badge', 'slogans'],
  parts: {
    overview: {
      label: 'Whole poster',
      box: POSTERS[ASHTRAY].view,
      pad: 0.03,
      story: ['The scene starts with a driver on a forest road. The picture brings the ashtray up close, so the destination in the headline is clear.'],
      panel: {
        eyebrow: 'British Columbia Forest Service',
        heading: 'Put ’Er There, Pal',
        lede: 'A roadside scene and an oversized hand draw attention to the poster’s instruction to use the car ashtray.',
        blocks: [{ facts: [['Date', 'Undated'], ['Artwork', 'Vector reconstruction with a replacement Forest Service badge']] }]
      }
    },
    headline: {
      label: 'Headline',
      hint: 'Put ’er there pal',
      box: { x: 193, y: 236, w: 878, h: 94 },
      pad: 0.1,
      layer: '#pal-headline',
      story: ['The headline addresses the motorist as “pal.” The smoke cuts through the line and leads the eye down to the cigarette.'],
      panel: {
        eyebrow: 'Lettering',
        heading: 'Put ’er there pal',
        lede: 'The blunt headline crosses the smoke curling up against the blue sky.'
      }
    },
    ashtray: {
      label: 'Ashtray',
      hint: 'The driver holds out the ashtray',
      box: { x: 299, y: 693, w: 744, h: 597 },
      layer: '#pal-poster-illustration, #pal-rebuilt-smoke, #pal-ember',
      story: ['The hand holds the ashtray out far enough to dominate the picture. A small red ember picks out the reason for the warning.'],
      panel: {
        eyebrow: 'Illustration',
        heading: 'The ashtray and the ember',
        lede: 'The hand and ashtray fill the foreground, and the ember sends a ribbon of smoke up past the headline.'
      }
    },
    badge: {
      label: 'Forest Service badge',
      hint: 'The yellow-sky oval at lower left',
      box: { x: 55, y: 995, w: 264, h: 346 },
      pad: 0.1,
      layer: '#pal-forest-service-badge',
      story: ['At lower left, a rounded badge carries the service’s name around a conifer, mountains and water. This reconstruction uses the yellow-sky redraw from the logo collection.'],
      panel: {
        eyebrow: 'Replacement artwork',
        heading: 'Forest Service, yellow-sky oval',
        lede: 'This edition uses the olive-and-cream redraw from the logo collection, fitted to the original badge’s position.',
        blocks: [{ links: [{
          label: 'Open the yellow-sky oval',
          to: { view: 'internal', internal: 'forests', 'internal-logo': 'forest-service-yellow-sky' }
        }] }]
      }
    },
    slogans: {
      label: 'Footer slogans',
      hint: 'Use your ashtray. Keep B.C. green!',
      box: { x: 25, y: 1301, w: 1029, h: 153 },
      pad: 0.07,
      layer: '#pal-use-your-ashtray, #pal-keep-bc-green',
      story: ['The footer gives the driver one action to take. The larger yellow line underneath reads KEEP B.C. GREEN!'],
      panel: {
        eyebrow: 'Footer',
        heading: 'Use your ashtray',
        lede: 'The smaller italic line sits above the bold appeal to keep B.C. green.'
      }
    }
  }
}

export const CAMPAIGN_POSTERS = {
  [CAMPER]: camper,
  [ASHTRAY]: ashtray
}
