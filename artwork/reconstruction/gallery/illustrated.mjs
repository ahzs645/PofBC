import { contour } from '../contours.mjs'

const lined = (d, width, ink) => d.replace('<path ', '<path stroke="' + ink +
  '" stroke-width="' + width + '" stroke-linejoin="round" paint-order="stroke fill" ')

async function fort({ drawing: { native } }) {
  // The purple keyline separates both rows from the sky and the lake.
  const title = await contour(native, (r, g) => (g - 78) / 128, {
    id: 'fort-nelson', scale: 2, fill: 'url(#green)', tolerance: .9,
    component: ({ y, h, area }) => y > 14 && y < 160 && h > 80 && area > 3900
  })
  const tagline = await contour(native, (r, g) => (g - 84) / 160, {
    id: 'adventure-at-its-peak', scale: 2, fill: '#ffffff',
    component: ({ x, y, h, area }) => y > 194 && y < 285 && h > 65 && area > 2100 ||
      (x > 590 && x < 600 && y > 240 && y < 255 && area > 80)
  })
  return `<defs><linearGradient id="green" x1=".44" y1="1" x2=".5" y2=".1">
  <stop offset="0" stop-color="#86c34a"/><stop offset="1" stop-color="#ffffff"/>
</linearGradient></defs>
${lined(title, 74, '#343289')}
${lined(tagline, 57, '#343289')}`
}

async function seafest({ drawing: { native } }) {
  const word = await contour(native, (r, g, b) => (b - 200 + Math.min(b - r - 5, 30)) / 45, {
    id: 'seafest', scale: 3, fill: 'url(#sea)', tolerance: .65,
    component: ({ x, area }) => x > 15 && x < 26 && area > 20000
  })
  return `<defs><linearGradient id="sea" x1=".5" x2=".5" y1="1" y2="0">
  <stop offset="0" stop-color="#56c0ee"/><stop offset="1" stop-color="#ffffff"/>
</linearGradient></defs>
${lined(word, 45, '#221d20')}`
}

async function ksan({ drawing: { native } }) {
  const red = await contour(native, (r, g, b, x, y) => y > 221 ? 0 : (r - g - 5) / 142,
    { id: 'carved-name', fill: '#be2024', scale: 4, dust: 16, tolerance: .55 })
  const lower = await contour(native, (r, g, b, x, y) => y > 228 ? (g - 5) / 125 : 0,
    { id: 'village-and-museum', fill: '#818080', corner: .7 })
  return `<defs><linearGradient id="detail" x1="0" x2="1" y1="0" y2="0">
  <stop offset="0" stop-color="#cfe2da"/><stop offset=".42" stop-color="#a9dce0"/>
  <stop offset=".51" stop-color="#f4c469"/><stop offset=".58" stop-color="#dcf1f8"/>
  <stop offset="1" stop-color="#c8e7e5"/>
</linearGradient></defs>
${red}
<path id="central-detail" fill="url(#detail)" d="M325 0H415L387 141Q384 151 374 151Q365 150 363 141Z"/>
<path id="tip" fill="#bd8656" d="M361 135Q374 140 389 135L387 143Q383 151 374 150Q365 149 361 135Z"/>
${lower}`
}

async function map({ drawing: { native } }) {
  const fill = await contour(native, (r, g, b, x, y) => {
    // Separate the guide's long orange rules from the coast at both crossings.
    if ((y > 181 && y < 222 && x > y - 181 + 273) || (y > 211 && x < 82) ||
        (y > 203 && y < 260 && x > 108 && x < 119) || x > 390) return 0
    if (x > 155 && x < 220 && y > 97 && y < 191) return 1
    return (r - 85) / 164
  }, {
    id: 'map', scale: 4, fill: 'url(#land)',
    component: ({ x, area }) => area > 35000 || (x > 70 && x < 80 && area > 400)
  })
  const district = await contour(native, (r, g, b, x, y) => {
    if (x < 146 || x > 226 || y < 132 || y > 211) return 0
    return (b - 32) / 38
  }, { id: 'bulkley-nechako', fill: '#f79548', corner: .5 })
  const line = await contour(native, (r, g, b) => (b + g + r - 564) / 181,
    { id: 'coast-and-border', scale: 4, fill: '#ffffff', dust: 2, corner: .7,
      component: ({ x }) => x < 390 })
  return `<defs>
  <radialGradient id="land" cx=".47" cy=".62" r=".44">
    <stop offset=".35" stop-color="#ffc21f"/><stop offset="1" stop-color="#f79548"/>
  </radialGradient>
  <linearGradient id="pin" x1="0" x2="0" y1="0" y2="1">
    <stop offset="0" stop-color="#00a5e0"/><stop offset="1" stop-color="#84d5f7"/>
  </linearGradient>
</defs>
${fill}
${district}
${line}
<path id="locator" fill="url(#pin)" d="M184.5 185L160 136A26.6 26.6 0 1 1 209 136ZM171.3 127A13.2 13.2 0 1 1 197.7 127A13.2 13.2 0 1 1 171.3 127Z"/>`
}

export const illustrated = {
  'fort-nelson-adventure-peak-2012': {
    body: fort,
    notes: 'Both lines follow the continuous strokes of the print, including the looped l and the full line Adventure at its Peak.',
    fidelityNote: 'The green fade and the widths of the violet outlines are estimates. The mountain photograph and shadow are omitted.'
  },
  'seafest-harbour-2015': {
    body: seafest,
    notes: 'The two loops of the S, the low join of the f and the terminal t follow the Seafest word on the harbour advertisement.',
    fidelityNote: 'The gradient is approximate. The right end of the crossbar meets the edge of the scan. The tugboat and shadow belong to the backdrop.'
  },
  'ksan-museum-2012': {
    body: ksan,
    notes: 'The red name and fine cuts follow the printed ’Ksan signature. The line below reads ’KSAN HISTORICAL VILLAGE & MUSEUM.',
    fidelityNote: 'The pale central detail is cropped at the top of the page. The shading is simplified and some of the narrow parallel incisions are indistinct.'
  },
  'bulkley-nechako-map-pin-2015': {
    body: map,
    notes: 'The provincial outline, white inlets, central orange area and blue locator follow the printed map. The opening in the pin crosses the top edge of the region.',
    fidelityNote: 'Small islands and the two gradients are approximate. The guide’s long rules and small map labels are outside the emblem.'
  }
}
