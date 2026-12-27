import { page, part } from './guide-components.mjs'
import { place } from './layers.mjs'

// In the 2015 guide, the ink, grey feathers, thin outlines, lettering and
// even the individual fish scales are all original paths. The two tiny
// multicolour images use repeated vector clipping masks. Reuse those
// contours with stops sampled in PDF coordinates from objects 2280–2288.
function district() {
  return `<defs>
  <radialGradient id="sun" gradientUnits="userSpaceOnUse" cx="483.947" cy="685.498" r="12.35">
    <stop stop-color="#ee2724"/><stop offset=".12" stop-color="#f04a23"/>
    <stop offset=".24" stop-color="#f26521"/><stop offset=".36" stop-color="#f47d20"/>
    <stop offset=".49" stop-color="#f7911d"/><stop offset=".61" stop-color="#faa819"/>
    <stop offset=".73" stop-color="#febf0e"/><stop offset=".85" stop-color="#ffd600"/>
    <stop offset="1" stop-color="#fff200"/>
  </radialGradient>
  <linearGradient id="fish" gradientUnits="userSpaceOnUse" x1="489.695" y1="715.685" x2="493.787" y2="706.493">
    <stop stop-color="#8dd8f8"/><stop offset=".095" stop-color="#addcd1"/>
    <stop offset=".224" stop-color="#d3e497"/><stop offset=".353" stop-color="#f6ec43"/>
    <stop offset=".415" stop-color="#fff200"/><stop offset=".482" stop-color="#ffdd00"/>
    <stop offset=".611" stop-color="#fdba11"/><stop offset=".74" stop-color="#f8961d"/>
    <stop offset=".87" stop-color="#f37520"/><stop offset="1" stop-color="#ef4a23"/>
  </linearGradient>
</defs>
${part('bulkley')}`
}

function sunburst() {
  // The original wavy field is split into three adjoining clips. The
  // district's later version has different lettering below the image.
  const field = `<defs>
  <linearGradient id="field" gradientUnits="userSpaceOnUse" x1="54.7" y1="0" x2="135.5" y2="0">
    <stop stop-color="#0ba44d"/><stop offset=".121" stop-color="#44ab59"/>
    <stop offset=".238" stop-color="#63b26c"/><stop offset=".319" stop-color="#72b478"/>
    <stop offset=".426" stop-color="#8cac83"/><stop offset=".52" stop-color="#a39e8d"/>
    <stop offset=".62" stop-color="#989593"/><stop offset=".806" stop-color="#677099"/>
    <stop offset=".915" stop-color="#4d5c9a"/><stop offset="1" stop-color="#3a5097"/>
  </linearGradient>
</defs>`
  return page({ id: 'brand-guide', body: field + part('boundary'), left: 50, top: 295.4, scale: 5 })
}

const notes = 'The travel guide preserves 196 original paths, including the two inscriptions, mountain, trees, birds and salmon. The website and the guide use the same colour seal.'
const fidelityNote = 'The sun and fish retain their original contours. Reconstructed gradients replace the five small image fills.'

export const bulkley = {
  'rd-bulkley-nechako-website': {
    notes, fidelityNote: fidelityNote + ' The website crops the seal at its outer circle.',
    body: () => place(`<g transform="translate(-458.49 -662.038)">${district()}</g>`,
      [-11.887882, -12.276211, 1.025397 * 875 / 67.37, 1.025329 * 875 / 67.37]),
  },
  'bulkley-nechako-seal-2015': {
    notes: notes + ' The guide adds a blue rim.',
    fidelityNote: fidelityNote + ' The blue rim follows the printed edge.',
    body: () => `<circle id="rim" cx="111.525" cy="110.169" r="108.16" fill="#62c6f1"/>
${page({ id: 'district', body: district(), left: 455, top: 659 })}`,
  },
  'rd-kootenay-boundary-sunburst-earlier': {
    notes: 'The district’s brand refresh guide preserves both lines of lettering, the original sunburst and the wavy edge above it. The later version moves the first line below the sun.',
    fidelityNote: 'The reconstructed green-to-blue gradient follows samples across the printed field.',
    body: sunburst,
  },
}
