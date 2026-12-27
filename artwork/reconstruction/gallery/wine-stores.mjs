import { page, part } from './guide-components.mjs'

function vintage(year, left, top, finish, notes, fidelityNote) {
  return {
    notes, fidelityNote,
    body: () => page({ id: 'legend', left: left / 12, top: top / 12, scale: 12,
      body: '<defs>' + finish + '</defs>\n' + part('vqa-' + year) }),
  }
}

export const wineStores = {
  'bc-vqa-retail-2007': vintage(2007, 642, 3127,
    `<radialGradient id="gloss" gradientUnits="userSpaceOnUse" cx="64" cy="271.36" r="5.91">
      <stop stop-color="#f7f8f8"/><stop offset=".48" stop-color="#eaebec"/><stop offset="1" stop-color="#dcddde"/>
    </radialGradient>`,
    'The grey circle, bc grape cluster and angled VQA WINES come from the spring TASTE legend. Six original gradients run across the lettering and fruit.',
    'A soft radial highlight approximates the lower paper sheen inside the magazine’s clipping outline.'),
  'bc-vqa-retail-green-2008': vintage(2008, 321, 2070,
    `<linearGradient id="gloss" gradientUnits="userSpaceOnUse" x1="33" x2="34.2" y1="176.9" y2="183.8">
      <stop stop-color="#7dc67e"/><stop offset=".42" stop-color="#67bf6d"/>
      <stop offset=".71" stop-color="#48b859"/><stop offset="1" stop-color="#0cb14b"/>
    </linearGradient>`,
    'The later TASTE badge uses white letters on a green disc. The twelve printed shapes, including the counters in Q and A, retain their original positions.',
    'A gradient replaces the 18 × 11 pixel highlight inside the original outline. The purple page remains visible in the comparison.'),
}
