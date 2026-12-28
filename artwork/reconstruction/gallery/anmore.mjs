import svgpath from 'svgpath'
import { published } from './native.mjs'

// Repeated letters share these eight-unit outlines. Keep the tracking
// measured between words on the profile photograph.
function motto() {
  const alphabet = {
    A: 'M0 8 3.57 0H4.54L8 8H6.43L5.7 6.21H2.28L1.53 8ZM2.84 4.92H5.16L4 2.24Z',
    T: 'M0 0H5.4V1.36H3.42V8H1.98V1.36H0Z',
    H: 'M0 0H1.43V3.21H5.38V0H6.81V8H5.38V4.6H1.43V8H0Z',
    O: 'M-.13 4A4.16 4.16 0 1 0 8.19 4 4.16 4.16 0 1 0-.13 4ZM1.31 4A2.72 2.72 0 1 0 6.75 4 2.72 2.72 0 1 0 1.31 4Z',
    M: 'M0 8 1.41 0H2.36L4.48 5.62 6.66 0H7.59L9 8H7.53L6.75 3.27 4.95 8H4.05L2.23 3.27 1.46 8Z',
    E: 'M0 0H5.22V1.36H1.43V3.26H4.73V4.63H1.43V6.65H5.22V8H0Z',
    I: 'M0 0H1.43V8H0Z',
    N: 'M0 8V0H.87L5.52 5.08V0H6.95V8H6.14L1.44 2.76V8Z',
    U: 'M0 0H1.43V4.78A1.83 1.83 0 0 0 5.09 4.78V0H6.52V4.85A3.26 3.26 0 0 1 0 4.85Z',
    R: 'M0 0H3.4C6.38 0 7.12 3.69 4.66 4.92L6.32 8H4.65L3.13 5.24H1.43V8H0ZM1.43 1.36V3.92H3.31A1.28 1.28 0 0 0 3.31 1.36Z',
  }
  const at = [6, 16, 29.4, 40.1, 51.1, 63.36, 77.4, 83, 98.25, 108.55, 118.12, 126.58, 137.19, 146.54]
  const glyphs = [...'ATHOMEINNATURE'].map((ch, i) =>
    `<path id="letter-${i}-${ch}" transform="translate(${at[i]} 158.27)" d="${alphabet[ch]}"/>`).join('')
  return `<g id="at-home-in-nature" fill="#ffffff"><path opacity=".31" d="M6.05 147.2H152v1.27H6.05Z"/>${glyphs}</g>`
}

const white = 'municipal-anmore-handbook-2025-stacked-white'
export const anmore = {
  'municipal-anmore-handbook-2025-social-stacked-tagline': {
    notes: 'The village’s white stacked signature supplies the A and both lines of the name. The profile pictured on page 6 of the resident handbook adds a rule and AT HOME IN NATURE.',
    fidelityNote: 'The small capitals and spacing of the last line are approximate. The photograph behind the white artwork remains in the original screenshot.',
    body: () => published(white, 'white-signature', {
      grid: [900, 839], fit: [5.465889, 2.98995, .164236, .163987], count: 2,
    }) + '\n' + motto(),
  },
  'municipal-anmore-handbook-2025-social-short-colour': {
    notes: 'The A uses the coloured paths in the handbook’s horizontal signature. ANMORE comes from the stacked signature in the same publication. The 68-pixel profile image omits VILLAGE OF.',
    fidelityNote: 'The original vector texture supplies details the profile image cannot resolve. Its internal colours and the exact spacing of the short version are uncertain.',
    body() {
      const symbol = published('municipal-anmore-handbook-2025-horizontal-colour', 'painted-a', {
        grid: [900, 235], fit: [-99.199787, 5.13, .16672, .1561], count: 2745, select: i => i > 0,
      })
      const letters = published(white, 'name-only', {
        grid: [900, 839], fit: [2.72187, -3.289748, .068325, .068926],
        colours: { '#ffffff': '#465d64' }, count: 2, select: i => i === 0,
        adapt(doc, [path]) {
          const parts = svgpath(path.getAttribute('d')).abs().toString().split(/(?=M)/)
          if (parts.length !== 20) throw Error('Check Anmore lettering')
          path.setAttribute('d', parts.slice(0, 9).join(''))
        },
      })
      return symbol + '\n' + letters
    },
  },
}
