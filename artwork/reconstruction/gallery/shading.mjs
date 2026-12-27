import { contour } from '../contours.mjs'
import { place } from './layers.mjs'
import { published } from './native.mjs'

// These source SVGs have intact masks and lettering. Work within the
// original clip paths, retaining their coordinates, colour and order.
function gradient(id, cx, cy, r, stops) {
  return `<radialGradient gradientUnits="userSpaceOnUse" id="${id}" cx="${cx}" cy="${cy}" r="${r}">${stops.map(([offset, colour]) =>
    `<stop offset="${offset}%" stop-color="#${colour}"/>`).join('')}</radialGradient>`
}

function rays(cx, cy, radius) {
  const sun = gradient('sun', cx, cy, radius, [
    [48, 'ffe7bb'], [62, 'ffd17a'], [78, 'febf33'], [92, 'fdb913'],
  ])
  const light = gradient('light', cx, cy, radius, [
    [49, 'ffffff'], [62, 'fff0d3'], [76, 'ffdc9b'], [89, 'ffc758'], [100, 'fdbc2a'],
  ])
  const field = fill => `<rect x="${cx - radius - 1}" y="${cy - radius - 1}" width="${2 * radius + 2}" height="${radius + 1}" fill="${fill}"/>`
  return [
    `<g><defs>${sun}${light}</defs>${field('url(#sun)')}</g>`,
    ...Array(7).fill(field('url(#light)')),
    field('#ffffff'),
  ]
}

function globe() {
  const light = gradient('globe', 6.6, 7.6, 9.6, [
    [0, 'ffffff'], [30, 'e4ebef'], [62, 'cdd9df'], [91, 'bccbd2'],
  ])
  return [`<g><defs>${light}</defs><rect width="18" height="18" fill="url(#globe)"/></g>`]
}

// The photograph in the disc is a long exposure, with an off-centre
// rotation. Use the local brightness along that family of circles to
// locate runs of light. Omit the white letter and the edge of the mask.
function trails({ data, info }) {
  const { width, height } = info
  const ox = 172, oy = 163
  const light = (x, y) => {
    if (Math.hypot(x - 255, y - 122) > 119) return null
    const i = (Math.floor(y * height / 358) * width + Math.floor(x * width / 512)) * 4
    const r = data[i], g = data[i + 1], b = data[i + 2]
    if (data[i + 3] < 230 || (r > 195 && x > 220 && x < 302 && y > 37 && y < 207)) return null
    return (r + 2 * g + b) / 4
  }
  const sky = gradient('sky', ox, oy, 216, [
    [0, '539783'], [12, '30a492'], [19, '239d8b'], [30, '308c80'], [39, '2d807b'],
    [46, '2b727a'], [53, '2c6a80'], [63, '2b5b78'], [77, '1a3c4e'], [90, '102b37'], [100, '0e2630'],
  ])
  const lines = []
  const n = x => +x.toFixed(2)
  for (let radius = 4; radius <= 213; radius += 1.26) {
    const step = 1 / radius
    const point = (angle, r = radius) => [ox + r * Math.cos(angle), oy + r * Math.sin(angle)]
    let start = null, total = 0, count = 0
    for (let a = -Math.PI; a < Math.PI + step; a += step) {
      const level = light(...point(a))
      const sides = [-3.2, 3.2].map(d => light(...point(a, radius + d)) ?? level)
      const contrast = level - (sides[0] + sides[1]) / 2
      if (a < Math.PI && level && contrast > 7) {
        start ??= a
        total += contrast
        count++
      } else if (count) {
        if (count >= 3) {
          const p = point(start).map(n).join(' '), q = point(a).map(n).join(' ')
          const alpha = n(Math.min(.97, total / count / Math.max(88, 125 - .2 * radius)))
          lines.push(`<path opacity="${alpha}" d="M${p}A${n(radius)} ${n(radius)} 0 0 1 ${q}"/>`)
        }
        start = null
        count = total = 0
      }
    }
  }
  return [`<g clip-path="url(#disc)"><g transform="translate(35.5 667.047) scale(.250123 .249869)">
    <defs>${sky}</defs><rect x="132" width="246" height="250" fill="url(#sky)"/>
    <g id="star-trails" stroke="#c1e4ff" stroke-width="1.3" stroke-linecap="round" fill="none">${lines.join('\n')}</g>
  </g></g>`]
}

// The blue globe has two clipped highlights behind the white land and a
// multiply rim above it. A transparent edge gradient replaces the blend.
function blueGlobe() {
  return published('bcimc-2015-report-with-shading', 'blue-globe', {
    count: 133, grid: [1084, 712], fit: [5.680318, 6.961279, .988277, .988119],
    replaceImages: () => [
      `<g><defs>
        <linearGradient id="north" x2="0" y2="100%">
          <stop stop-color="#d5def1"/><stop offset="26%" stop-color="#87a7d7"/>
          <stop offset="50%" stop-color="#337ec1"/><stop offset="83%" stop-color="#0069b5"/>
        </linearGradient>
      </defs><rect x="170" y="513" width="17" height="13" fill="url(#north)"/></g>`,
      `<g><defs>
        <radialGradient id="south"><stop stop-color="#afc3e3"/><stop offset="53%" stop-color="#5088c6"/>
          <stop offset="87%" stop-color="#0069b5"/></radialGradient>
      </defs><rect x="170" y="523" width="17" height="11" fill="url(#south)"/></g>`,
      `<g><defs>
        <radialGradient id="edge">
          <stop stop-color="#003f94" stop-opacity="0" offset="74%"/>
          <stop stop-color="#003f94" stop-opacity=".2" offset="90%"/>
          <stop stop-color="#003f94" stop-opacity=".75" offset="100%"/>
        </radialGradient>
      </defs><circle cx="178.609" cy="523.509" r="10.54" fill="url(#edge)"/></g>`,
    ],
    adapt(doc) {
      for (const g of Array.from(doc.getElementsByTagName('g'))) {
        if (g.getAttribute('style') === 'mix-blend-mode:multiply') g.removeAttribute('style')
      }
    },
  })
}

function tenYears({ id }) {
  return published(id, 'ten-years', {
    count: 87, replaceImages: () => Array(15).fill('<g/>'),
    adapt(doc, paths) {
      // The fifteen little pieces are the background shadow, split into
      // tiles. Reuse the 10 and the three wave shapes to cast one shadow.
      const root = doc.documentElement
      const paint = paths.slice(33)
      const defs = doc.getElementsByTagName('defs')[0]
      const clips = new Set(paint.map(p => p.parentNode.getAttribute('clip-path')))
      for (const node of Array.from(defs.childNodes)) {
        if (node.nodeType === 1 && !clips.has('url(#' + node.getAttribute('id') + ')')) defs.removeChild(node)
      }
      for (const use of Array.from(doc.getElementsByTagName('use'))) {
        let group = use
        while (group.parentNode !== root) group = group.parentNode
        root.removeChild(group)
      }
      const filter = doc.createElement('filter')
      filter.setAttribute('id', 'shade')
      const blur = doc.createElement('feGaussianBlur')
      blur.setAttribute('stdDeviation', '1.45')
      filter.appendChild(blur)
      defs.appendChild(filter)
      const shadow = doc.createElement('g')
      shadow.setAttribute('transform', 'translate(2.4 1.25)')
      shadow.setAttribute('opacity', '.5')
      shadow.setAttribute('filter', 'url(#shade)')
      for (const i of [33, 34, 83, 84, 85]) {
        const part = paths[i].cloneNode(true)
        part.setAttribute('fill', '#231f20')
        shadow.appendChild(part)
      }
      root.insertBefore(shadow, paint[0])
      for (const path of paint) {
        path.setAttribute('fill', path.getAttribute('fill').includes('100%') ? '#ffffff' : '#231f20')
      }
    },
  })
}

export const shading = {
  'fwcp-columbia-ten-years': {
    notes: 'All 54 foreground paths come directly from the printed badge, including the two inscriptions, bear track, fish, script lettering and waves.',
    fidelityNote: 'The fifteen bitmap tiles are replaced by a shadow cast from the original numeral and waves. Its softness and offset are approximate.',
    body: tenYears,
  },
  'bcimc-2015-globe': {
    notes: 'The 2014/15 report retains the continents, islands, letters and panels as 127 native paths. Three small image fills supply the original highlights and edge of the globe.',
    fidelityNote: 'The drawing substitutes three gradients for the clipped images. The PDF extraction preserves the shading for comparison.',
    body: blueGlobe,
  },
  'bcimc-2015-tagline': {
    notes: 'The newsletter repeats the 2014/15 report globe beside INVESTING RESPONSIBLY FOR RESULTS. Both drawings use the same 127 published paths and three reconstructed gradients.',
    fidelityNote: 'The blue lettering follows the scan. Its thin strokes and the highlights on the globe are approximate.',
    async body({ drawing }) {
      const letters = await contour(drawing.native, (r, g, b, x) => x < 846 ? (243 - r) / 243 : 0,
        { id: 'investing-responsibly', fill: '#006ab6', scale: 4, dust: 2, tolerance: .28 })
      return letters + place(blueGlobe(), [861.046669, 19.03228, .226602, .226529])
    },
  },
  'bc-vital-statistics-agency-signature': {
    notes: 'The agency name, divider, mountains, lettering and radiating shapes are the printed paths. Nine image fills in the provincial symbol become two gradients and the white sun.',
    fidelityNote: 'Only the shading of the sky and rays is approximate. The original lockup is retained with all nine image fills.',
    body: ({ id, drawing }) => published(id, 'vital', { grid: [drawing.width, drawing.height], count: 49, replaceImages: () => rays(79.23, 80.46, 27.6) }),
  },
  'actnow-bc-government-lockup': {
    notes: 'The report supplies the original ActNow BC lettering, the provincial signature and tagline, and all nine clipping paths for the sky and rays.',
    fidelityNote: 'The gradients follow the same sunrise as the Vital Statistics Agency and Emergency Management signatures. The shading is approximate.',
    body: ({ id, drawing }) => published(id, 'actnow', { grid: [drawing.width, drawing.height], count: 56, replaceImages: () => rays(352.61, 50.23, 24.25) }),
  },
  'emergency-management-bc': {
    notes: 'The report’s nine clipped image fills are replaced by two gold gradients and a white sun. Its own paths define the rays, peaks, dividing rule and lettering.',
    fidelityNote: 'The gradients follow the colours of the small embedded images. The solid gold edition remains a separate vector.',
    body: ({ id, drawing }) => published(id, 'emergency', { grid: [drawing.width, drawing.height], count: 48, replaceImages: () => rays(102.64, 696.48, 35.56) }),
  },
  'bcimc-2003-boxed-initials': {
    notes: 'The report retains the shapes of both boxes, all 31 letters of the name, the Americas and the offset shadow. Only the 18 × 18 image under the continents is replaced.',
    fidelityNote: 'The pale highlight on the globe is approximate. The earlier vector uses a different typeface and omits the shadow.',
    body: ({ id, drawing }) => published(id, 'investments', { grid: [drawing.width, drawing.height], count: 53, replaceImages: globe }),
  },
  'innovate-bc-2024-colour': {
    notes: 'The clipping outline, white i and complete two-colour wordmark come from the annual report. Short editable arcs follow the brightest trails in the clipped photograph.',
    fidelityNote: 'The blue and green sky and individual light trails are an interpretation. The source SVG retains the photograph.',
    body: ({ id, drawing }) => published(id, 'innovate', { grid: [drawing.width, drawing.height], replaceImages: () => trails(drawing.native) }),
  },
}
