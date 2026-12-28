import { readFileSync } from 'node:fs'
import { hash } from '../contours.mjs'

// Keep the archive's actual compound path through the neck, including both
// eye contours, the beak, the two wing tips and the three crest separations.
// Only the illustrated part turns. In both prints the letters read BCE.
const source = 'identity-collected/bc-electric-historical-identity/bce-thunderbird-script-reconstruction.svg'
const emblem = readFileSync(new URL('../../../public/' + source, import.meta.url), 'utf8')
const parts = emblem.match(/<path id="transparent-emblem"[^>]* d="([^"]+)"/)[1].split(/(?=M )/)
if (!parts[14].startsWith('M 281.4,242.5') || !parts[15].startsWith('M 398.65 394')) throw Error('Review the BC Electric master')
const head = parts[0].replace(/C 214.0,309.9[^]+?358.5,314.5/, 'L 258,327 L 361,329 L 358.5,314.5') + parts.slice(1, 15).join('')

// Three connected, sloping display letters. The initials are much smaller
// than the script on the earlier emblem, particularly on the museum cover.
const code = `<path id="BCE" fill="#ffffff" d="
 M1 77C5 37 35 1 67 1C110 1 127 24 99 50C120 63 116 82 104 93L135 85L132 93
 C94 105 74 103 49 102L51 95Q76 91 74 59L65 59C59 84 48 102 24 102Q-2 103 1 77Z
 M13 79Q24 86 38 22Q16 42 13 79ZM67 48Q89 44 85 17Q84 12 78 12Z
 M216 80Q185 106 158 102C111 99 121 37 158 11C186 -8 220 0 220 25Q220 55 182 54
 C189 43 203 10 192 12C176 15 139 111 211 74Z
 M258 46C244 15 271 -1 301 0C335 1 337 31 305 38Q309 12 302 13C290 15 287 45 297 46
 C332 55 316 102 264 103C212 104 214 84 204 86L208 76L221 72Q227 50 258 46Z
 M260 91Q275 98 287 54Q268 51 260 91Z"/>`

function version(left) {
  return {
    notes: 'The head, wing and cut-outs use the archive’s existing B.C. Electric script emblem. Both initials versions use the same three letter outlines. The shape of each oval follows its own print.',
    fidelityNote: left
      ? 'The bird faces left on the bus. Only the bird is reversed. The eye, crest and script are approximate in this small cover photograph.'
      : 'The bird faces right in the annual report. The tiny printed joins and the eye cannot be read with certainty.',
    fill: left ? '#da2f17' : '#fc501a',
    body() {
      // Register the bird, backing and initials independently on the museum’s
      // 57 × 75 crop. Only the bird changes direction on this printing.
      const transform = left ? 'matrix(-.11564 0 0 .1365 62.075 -.9)' : 'matrix(.18 0 0 .18 -8.1 .7)'
      const oval = left
        ? 'M5.7 53C7 43 16 40 28 39C43 36 51 38 53.8 46C56 57 43 69 29 69.8C13 71 5 65 5.7 53Z'
        : 'M11 74C11 61 25 57 43 56.4C70 55 84.6 59 84.6 72C84.6 86 67 96.5 45 96.5C25 96.5 11 87 11 74Z'
      const lettering = left ? 'translate(14.539 50.2035) scale(1.02 .995) rotate(-3.5) scale(.089 .108)' : 'translate(24.9 67.2) scale(.143 .142)'
      return `<path id="thunderbird" data-master="${source}" data-master-sha256="${hash(emblem)}" transform="${transform}" d="${head}"/>
<path id="oval"${left ? ' transform="matrix(.98 0 0 .98 -.2325 3.33)"' : ''} d="${oval}"/>
<g transform="${lettering}">${code}</g>`
    }
  }
}

export const electric = {
  'bce-thunderbird-initials-guide-1957': version(true),
  'bce-thunderbird-right-initials-report-1959': version(false)
}
