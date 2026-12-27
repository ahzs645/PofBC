import svgpath from 'svgpath'
import { contour } from '../contours.mjs'
import { published } from './native.mjs'

function lodges(short) {
  const piece = (name, select, fit) => published('backcountry-lodges-of-bc-colour-vector', name, {
    grid: [900, 583], count: 48, select, fit,
    colours: {
      '#f2923d': short ? '#f1913e' : '#080405',
      '#1f485e': short ? '#ffffff' : '#dc1733',
    },
  })
  const scene = piece('roof-and-peaks', i => i >= 43 && i <= 46, short
    ? [-.008513, -.268062, .202752, .202213]
    : [-.884775, .400909, .257129, .258266])
  if (short) {
    const b = 'M0 54.8H14.65C30.1 54.8 32.1 71.1 21 75.6C34.3 78.8 31.4 99.2 15.9 99.2H0ZM7.8 61V73.4H14C22.9 73.4 22.9 61 14 61ZM7.8 79.5V93H15C24.2 93 24.2 79.5 15 79.5Z'
    return `${scene}
<g fill="#f1913e" id="blbca">
<path d="${b}"/>
<path d="M37.6 54.8H45.4V92.4H64.8V99.2H37.6Z"/>
<path transform="translate(70.3 0)" d="${b}"/>
<path d="M140.3 66.3C130.1 55.3 112.7 60.2 112.7 76.9C112.7 93.2 128.8 98.8 140.9 86.9V96.3C125.6 106 104.8 98.9 104.8 76.9C104.8 57 122.4 47.5 140.3 56.8Z"/>
<path d="M141.2 99.2L163.4 53.3H164.6L185.1 99.2H176.4L173 91.5H153.3L149.9 99.2ZM156.5 85.3H170L163.4 69Z"/>
</g>`
  }
  return [
    scene,
    piece('backcountry', i => i >= 6 && i <= 16, [-1.776918, .368694, .257833, .257787]),
    piece('lodges', i => i < 6, [-3.643331, -.657514, .260046, .259837]),
    piece('association', i => (i >= 17 && i <= 42) || i === 47, [-1.185005, 9.490275, .257341, .241549]),
  ].join('\n')
}

async function ale({ drawing: { native } }) {
  const type = (name, from, to, fit) => published('bc-ale-trail-pint-2018', name, {
    grid: [900, 1440], count: 27, fit, select: i => i >= from && i <= to,
    colours: { '#4f4f50': '#050505' },
  })
  // Several of the lower letters have a different ductus in the stack.
  const variations = await contour(native, (r,g,b,x,y) =>
    (y > 26 && y < 72 && x > 101 && x < 144) ||
    (y >= 72 && ((x > 69 && x < 119) || x >= 130)) ? 1 - g / 255 : 0,
  { id: 'al-ral', scale: 11, fill: '#050505', corner: .9, tolerance: .53 })
  return [
    type('the', 14, 16, [31.146697, -24.617839, .148882, .149371]),
    type('bc', 17, 18, [-2.797881, -24.591978, .148697, .149152]),
    type('e', 21, 21, [61.906521, -63.956443, .149702, .148949]),
    type('t', 22, 22, [26.560325, -63.820833, .149263, .148819]),
    type('i', 25, 25, [28.997973, -64.170783, .149963, .149142]),
    variations,
  ].join('\n')
}

function bird() {
  const words = published('bc-bird-trail-stacked-olive', 'trail', {
    grid: [900, 616], fit: [7.52282, 24.311678, .115496, .115205], count: 1,
    colours: { '#424a2f': '#ffffff' },
  })
  return `<rect width="119" height="119" fill="#75adac"/>
<path id="bird" fill="#042d32" d="M34.6 43.1Q35.4 44.3 37.2 44.4Q42 45.5 42.8 49L46.7 50.8L42 52L41.1 61.6L38.2 67L36.5 69.6L37 72.5L35.8 73L34.9 70.8L31.8 72.6L29 76.2L25.4 82.1L19.2 86.9L25.1 72L25.5 66.4Q25.9 61 31.8 54.2Q34.5 51.2 34.3 47.6Z"/>
${words}`
}

// The original is a single compound path. Separate the counterforms of
// gardens with their letters so the line below can keep its own colour.
function gardens() {
  const words = published('gardens-bc-black-website-vector', 'gardens-bc', {
    count: 1, grid: [900, 297], fit: [35.197011, 33.295725, .178614, .167178],
    adapt(doc, [main]) {
      const parts = svgpath(main.getAttribute('d')).abs().unshort().round(5).toString().split(/(?=M)/)
      if (parts.length !== 33) throw Error('Check Gardens BC paths')
      const province = main.cloneNode()
      main.setAttribute('d', parts.slice(0, 11).join(''))
      main.setAttribute('fill', '#f58436')
      province.setAttribute('d', parts.slice(11).join(''))
      province.setAttribute('fill', '#ffffff')
      main.parentNode.appendChild(province)
    },
  })
  return '<rect width="232" height="123" fill="#1b1b1b"/>\n' + words
}

export const trails = {
  'backcountry-lodges-of-bc-red-2015': {
    notes: 'The red and black signature uses all 48 outlines of the orange and blue lodge artwork. The mountain, name and small type have separate registration.',
    fidelityNote: 'The letters and peaks agree across both printings. Ink colours and line spacing follow this earlier copy.',
    body: () => lodges(false),
  },
  'backcountry-lodges-of-bc-blbca-site': {
    notes: 'The roof, chimney and mountain use the four original paths from the full signature. The white summit shows best on a dark ground.',
    fidelityNote: 'The initials follow the shorter website lockup, including the repeated B and pointed A.',
    body: () => lodges(true),
  },
  'bc-ale-trail-appendix-2024': {
    notes: 'THE, BC and the E, T and I use the individual letters from the pint glass. The two As have different widths.',
    fidelityNote: 'The two Ls and the R also follow this printing. Their slightly uneven strokes have been retained.',
    body: ale,
  },
  'bc-bird-trail-appendix-2024': {
    notes: 'The three white lines use the published olive wordmark. The bird sits behind the C and T.',
    fidelityNote: 'The beak, feet, tail and background colour are estimates from the 119-pixel square.',
    body: bird,
  },
  'gardens-bc-appendix-2024': {
    notes: 'The published website outlines separate into an orange name and a white location line.',
    fidelityNote: 'The two inks and the charcoal field are sampled from the printed signature. The soft fringe around the letters stays in the print.',
    body: gardens,
  },
}
