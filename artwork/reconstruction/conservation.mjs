// Service-specific provincial shield. The native drawing in the Bear Smart
// Communities brochure (p. 1) is the source of the nine rays, waves and
// canton, including the little coronet. The surrounding blue is separate.
import { published } from './gallery/native.mjs'
import { policeInscription } from './police-lettering.mjs'

const layouts = {
  // Left shoulder, scale and skew in the register grid.
  'cha-357-arms-1': [205.3, 290.8, 1.1115, 1.11, -.007, .014],
  'cha-357-flag-2': [110.9, 42.4, 1.007, .9985, -.001, .007],
  'cha-357-badge-3': [209.2, 268.7, .9715, 1.0165, -.008, .009]
}

let provincial
function template() {
  return provincial ??= published('cos-badge-native', 'service-shield', {
    count: 21879, grid: [490, 635],
    // Preserve the two page clips. Wreath fragments intervene between
    // the outline and the 143 paths inside it in the PDF paint order.
    select: i => i < 2 || i === 21709 || i >= 21736,
    colours: {
      '#0f5caa': '#1b4192', '#ce312f': '#b42916', '#ce3130': '#b42916',
      '#e1b32c': '#daae67', '#e1b22c': '#dcb371'
    }
  })
}

export function conservation(id) {
  if (!layouts[id]) return
  const [x, y, sx, sy, kx, ky] = layouts[id]
  const shield = `<g transform="matrix(${sx} ${ky} ${kx} ${sy} ${x} ${y}) translate(-208.12 -270.45)">
${template()}
</g>`
  if (id === 'cha-357-flag-2') return {
    full: `<g id="flag" transform="matrix(1 .005 -.009 1 0 0)">
  <path d="M6 5H291V176H6Z" fill="#115abe" stroke="#14264c" stroke-width="1.5"/>
  <path d="M25.5 25.8H272.8V157H25.5Z" fill="none" stroke="#fff" stroke-width="5"/>
</g>\n` + shield
  }
  const lettering = policeInscription(id)
  return {
    remove(image) {
      const { data, info: { width } } = image
      for (let v = Math.floor(y) - 2; v < y + 96 * sy + 2; v++) {
        for (let u = Math.floor(x) - 3; u < x + 73 * sx + 3; u++) {
          data.set([14, 74, 164, 255], (v * width + u) * 4)
        }
      }
      lettering?.remove(image)
    },
    add: shield + (lettering?.add ?? '')
  }
}
