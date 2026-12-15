import { POSTERS } from '../catalogue.js'

const order = ['overview', 'headline', 'hand', 'cigarette', 'flame', 'careful', 'credit', 'seal', 'imprint']

export const FIREFINGER = {
  id: 'firefinger',
  order,
  regions: order.slice(1),
  spotlight: { keep: ['ffp-stock'] },
  parts: {
    overview: {
      label: 'Whole poster',
      box: POSTERS.firefinger.view,
      pad: 0.04,
      panel: {
        eyebrow: 'British Columbia Forest Service · Fire prevention',
        heading: 'Don’t Be a Firefinger',
        lede: 'A red hand holds a cigarette. A flame reaches up from the edge of the sheet to meet the fingertip.',
        blocks: [
          { facts: [
            ['Date', 'Undated'],
            ['Reference', 'A supplied 575 × 850 pixel scan bearing the BC Forest Discovery Centre watermark'],
            ['Drawing', 'Nine vector layers, including the reconstructed one-ink oval'],
            ['Ink overlap', '97.2% of the area with ink in either image is shared, including the seal and excluding the worn edges.']
          ] },
          { palette: [
            { name: 'Hand and flame', value: '#DF4E35' },
            { name: 'Flame centre', value: '#EFC14B' },
            { name: 'Lettering and cigarette', value: '#696762' },
            { name: 'Paper', value: '#E3D6C0' }
          ] },
          { note: 'The colours approximate the scan. The 11.5 × 17 inch export preserves its proportions. The original print size is unknown.' },
          { downloads: [
            { label: 'Interactive comparison and ink map (HTML)', file: 'posters/firefinger/Comparison.html' },
            { label: 'Layered poster, editable lettering, font and overlap study (ZIP)', file: 'posters/firefinger/Firefinger.zip' }
          ] }
        ]
      }
    },
    headline: {
      label: 'Headline',
      hint: 'DON’T BE A FIREFINGER',
      box: { x: 4, y: 0, w: 479, h: 429 },
      layer: '#ffp-headline',
      hit: 'letters',
      gap: 2,
      pad: 0.05,
      panel: {
        eyebrow: 'The lettering',
        heading: 'DON’T BE A FIREFINGER',
        lede: 'The capitals rise at 42 degrees. The apostrophe sits above the first line, and the A and the last R run into the top edge.',
        blocks: [
          'Helvetica Bold came closest in a comparison of twelve typefaces across 27 large characters. Its lead over Helvetica Neue Bold was only about 0.05 percentage points.',
          { note: 'The original face remains uncertain. The reconstruction uses Firefinger Display, a new alphabet drawn for this poster.' }
        ]
      }
    },
    hand: {
      label: 'Hand',
      hint: 'The pointing finger',
      box: { x: 55, y: 254, w: 520, h: 368 },
      layer: '#ffp-hand',
      hit: 'shape',
      pad: 0.05,
      panel: {
        eyebrow: 'The illustration',
        heading: 'The pointing finger',
        lede: 'The index finger crosses the cigarette and points down to the flame. Thin gaps of bare paper separate the fingers, thumb and palm.'
      }
    },
    cigarette: {
      label: 'Cigarette',
      hint: 'Two exposed ends',
      box: { x: 26, y: 377, w: 424, h: 139 },
      layer: '#ffp-cigarette',
      hit: 'shape',
      pad: 0.12,
      panel: {
        eyebrow: 'The illustration',
        heading: 'The cigarette',
        lede: 'Two lengths of charcoal outline line up across the red finger. A band and an open ellipse mark the right end.'
      }
    },
    flame: {
      label: 'Flame',
      hint: 'Red and yellow',
      box: { x: 0, y: 552, w: 86, h: 183 },
      layer: '#ffp-flame',
      hit: 'shape',
      pad: 0.15,
      panel: {
        eyebrow: 'The illustration',
        heading: 'A flame at the fingertip',
        lede: 'The outer flame shares the red of the hand. The centre is the only yellow on the sheet.'
      }
    },
    careful: {
      label: 'BE CAREFUL',
      hint: 'The warning',
      box: { x: 136, y: 661, w: 391, h: 52 },
      layer: '#ffp-caution',
      hit: 'letters',
      pad: 0.14,
      panel: {
        eyebrow: 'The warning',
        heading: 'BE CAREFUL',
        lede: 'The last two words sit level beneath the curled fingers, leaving the lower left open for the flame.'
      }
    },
    credit: {
      label: 'Credit',
      hint: 'British Columbia Forest Service',
      box: { x: 77, y: 767, w: 377, h: 18 },
      layer: '#ffp-credit',
      hit: 'letters',
      pad: 0.18,
      panel: {
        eyebrow: 'The issuer',
        heading: 'British Columbia Forest Service',
        lede: 'Small capitals spell out the service’s name to the left of its oval seal.'
      }
    },
    seal: {
      label: 'Oval seal',
      hint: 'Conifer and landscape',
      box: { x: 475, y: 742, w: 52, h: 63 },
      layer: '#ffp-forest-service-one-ink-oval',
      pad: 0.22,
      panel: {
        eyebrow: 'The mark',
        heading: 'The one-ink oval',
        lede: 'A conifer stands between the two curved inscriptions. The paper shows through the lettering, sky and water.',
        blocks: [
          { note: 'The drawing uses the one-ink oval reconstructed for Matches Are Not for Children!! The lettering and landscape differ in detail from this scan.' },
          { links: [{
            label: 'Forest Service, one-ink oval seal',
            to: { view: 'internal', internal: 'forests', 'internal-logo': 'forest-service-one-ink-oval' }
          }] }
        ]
      }
    },
    imprint: {
      label: 'Print code',
      hint: 'Lower left',
      box: { x: 16, y: 837, w: 30, h: 7 },
      layer: '#ffp-imprint',
      pad: 0.5,
      panel: {
        eyebrow: 'The imprint',
        heading: 'A tiny print code',
        lede: 'The characters are only five pixels high. The reconstruction reads them provisionally as “F. P. 50”.'
      }
    }
  }
}
