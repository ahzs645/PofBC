import { contour } from '../contours.mjs'
import { inscribe } from './type-on-curve.mjs'

const blue = '#000099'

// Follow the slightly skewed ellipse, the barn and the vertical flutes
// behind the head. The mottling in the halftone is paper, not extra spots.
async function dairy({ drawing }) {
  const cow = await contour(drawing.native, (r, g, b, x, y) => {
    // The archive now stores the upright cover. Only the hand-set coordinates
    // below use the PDF image object's bottom-up vertical axis.
    y = drawing.height - y
    if (y > 231 || x < 43 || x > 307 || y > 213 && x < 51 && x + y < 268 ||
        x > 230 && y > 160 && x > (y - 160) * .89 + 236 ||
        y < 31 || y < 80 && x > 227 && y < (x - 250) * .37 + 48) return 0
    return (160 - r) / 160
  }, { id: 'cow', fill: blue, scale: 4, tolerance: .58, dust: 7, component: p => p.area > 43 })
  const silo = (x, y, w, top) => {
    const slats = Array.from({ length: 7 }, (_, i) =>
      `M${x + 2 + i * 5} ${top}V${y - 1}`).join('')
    return `<path d="M${x} ${top}h${w}V${y}q${-w / 2} 4 ${-w} 0Z" fill="#9199d4"/>
  <path d="${slats}" stroke-width="1" stroke="#c5ccec"/>
  <path d="${slats}" transform="translate(1.9 0)" stroke="#5b68bc"/>
  <path d="M${x} ${y}q${w / 2} 4 ${w} 0c0 23 ${-w} 23 ${-w} 0Zm0 2q${w / 2} 4 ${w} 0" fill="#dce2f7" stroke-width=".8"/>`
  }
  const upright = `translate(0 ${drawing.height}) scale(1 -1)`
  return `<g transform="${upright}">
<g id="dairy-farm" stroke="${blue}" stroke-linejoin="round">
  <ellipse cx="198" cy="178" rx="150" ry="145" transform="rotate(-11 198 178)" stroke-width="5" fill="#dce1fa"/>
  <path d="M51 178L159 155L321 180V222L77 311L52 277L46 235L52 234L52 183Z" fill="#ffffff"/>
  <path d="M53 177L146 163L321 180V190L233 185L52 186Z" fill="#9da5d9"/>
  <path d="M65 174L84 176V222H65Z M210 185L242 188V217H210ZM266 190L312 192V216L266 217Z" fill="#c1c9ea" stroke-width=".52"/>
  <path d="M54 234L59 275L81 307L111 278L124 221L325 221L317 255L291 276L77 311L52 277L46 235Z" fill="#7a91cc" stroke-width="1.55"/>
  <path d="M53 235L57 276L80 309H75L51 277L45 235Z" fill="${blue}"/>
  <path d="M111 278L317 255" stroke="#343f92" stroke-width=".8"/>
  <path d="M73 246H99V272L73 271Z" fill="#e3e6f9"/>
  ${silo(125.5, 312, 38, 200)}
  ${silo(174.5, 304, 35, 201)}
</g>
<path id="blaze" fill="#ffffff" d="M69 109L103 62Q137 36 161 42C193 43 221 78 249 65L270 66L288 103L294 119L276 124L236 160L234 174Q226 187 216 190L201 205Q188 219 157 211Z"/>
</g>
${cow}
<g transform="${upright}">
<path fill="#ffffff" d="M275 104Q282 106 281 99Q285 110 275 104ZM167 165Q162 159 171 151Q177 145 186 149L182 142L191 148L182 163Z"/>
<path fill="${blue}" d="M175 166C154 164 176 140 186 152C174 144 159 164 175 166Z M182 167C192 146 169 151 170 161L175 165Q169 160 177 155Q184 157 182 167Z M174 165C168 157 182 153 182 165Z"/>
<path stroke="#c7cfeb" fill="none" stroke-width=".64" d="M202 201C209 193 232 188 239 175"/>
</g>`
}

const tooth = (cx, cy, peaks, outer, inner) => Array.from({ length: peaks * 2 }, (_, i) => {
  const r = i % 2 ? inner : outer, a = i * Math.PI / peaks
  return (i ? 'L' : 'M') + +(cx + r * Math.sin(a)).toFixed(2) + ' ' + +(cy - r * Math.cos(a)).toFixed(2)
}).join('') + 'Z'

function legend(above) {
  const dir = above ? -1 : 1
  const angles = above ? [-53, -42, -30.1, -20, -10.1, 1.8, 12.35, 22.7, 32.15, 43.35, 54]
    : [-53.6, -42.05, -30.45, -20.1, -10, 1.3, 11.8, 21.85, 31.7, 42.55, 53.7]
  const positions = angles.map((angle, i) => {
    const a = angle * Math.PI / 180
    return [+(186.5 + 121.45 * Math.sin(a)).toFixed(2), +(186.5 + dir * 121.45 * Math.cos(a)).toFixed(2),
      -dir * angle, [18, 18, 18, 9, 18.5, 15.1, 17, 12.9, 18.3, 17.55, 17.7][i], 17.5]
  })
  return inscribe('ANNIVERSARY', positions, { fill: 'url(#letter-silver)', id: above ? 'upper-legend' : 'lower-legend' })
}

function anniversary() {
  const face = tooth(186.5, 186.5, 20, 181.3, 158.7)
  const silver = (id, coords, stops) => {
    const [x1, y1, x2, y2] = coords
    return `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}">
    ${stops.map(([t, hex]) => `<stop offset="${t}" stop-color="#${hex}"/>`).join('')}
  </linearGradient>`
  }
  return `<defs>
  <filter id="soften" x="-10%" y="-10%" width="124%" height="124%"><feGaussianBlur stdDeviation="4.6"/></filter>
  ${silver('edge', [277, 30, 96, 343], [[0, 'a8aaad'], [.34, 'e3e4e5'], [.64, 'b0b2b5'], [1, 'a2a4a6']])}
  ${silver('rim', [190, 39, 190, 335], [[0, '818285'], [.45, 'e7e7e8'], [1, 'f2f2f2']])}
  ${silver('plate', [271, 70, 102, 303], [[0, '9fa1a3'], [.26, 'd0d1d2'], [.54, 'fcfcfc'], [.775, 'dadbdc'], [1, 'acadaf']])}
  ${silver('letter-silver', [211, 75, 162, 300], [[0, 'e0e1e2'], [.32, 'c0c1c3'], [.68, 'eeeeef'], [1, 'f3f3f4']])}
  ${silver('numerals', [175, 138, 175, 234], [[0, 'd4d5d6'], [.51, 'f6f6f6'], [1, 'bcbec0']])}
  ${silver('relief', [175, 138, 175, 234], [[0, '9d9fa0'], [.6, 'f3f4f4'], [1, '8e9194']])}
</defs>
<path d="${face}" transform="translate(8.6 7.1)" opacity=".45" filter="url(#soften)"/>
<path d="${face}" fill="url(#edge)" stroke="#dfdfe0" stroke-width="2.95"/>
<circle cx="186.5" cy="186.5" r="145" fill="url(#plate)" stroke="url(#rim)" stroke-width="1.6"/>
<circle cx="186.5" cy="186.5" r="101.2" fill="none" stroke="#ffffff" stroke-width="1.6" opacity=".55"/>
<circle cx="186" cy="187.2" r="100.6" fill="none" stroke="#838587" stroke-width="1.4" opacity=".35"/>
<g stroke="#b6b8ba" stroke-width=".51" stroke-opacity=".71">
  ${legend(true)}
  ${legend(false)}
  <path fill="url(#numerals)" transform="translate(0 -14)" d="${tooth(64, 201.6, 5, 14.6, 6.5)}${tooth(307.5, 201.6, 5, 14.6, 6.5)}"/>
</g>
<g id="twenty-fifth" aria-label="25th" fill="url(#numerals)" stroke="url(#relief)" stroke-width=".88" stroke-linejoin="round">
  <path d="M112.7 229.9C140 203.3 160.9 182.8 160.9 160C160.9 140.5 134.3 145.1 131.6 158C139.7 161 135.9 170.2 129.8 170.2C126.7 170.2 124.5 167.6 124.5 162.4C124.5 137 173.4 126.6 173.4 155.6C173.4 182 151.8 199.7 126.8 221.6H152.3Q160 221.6 164.7 210.2L168.5 211.3L160.6 233.7H112.7Z"/>
  <path d="M194.3 140.7Q225.8 145.3 234.6 137.6L231.2 143.2Q220.4 157.1 198.1 152.6L190.8 177C202.9 169.1 227.1 171.1 227.1 197.3C227.1 226.5 209.2 236 190.6 236C175.1 236 171.9 231.1 172.5 223.6C173.4 213.9 185.5 218 178 226.2C187.2 233.2 213.8 231.4 213.8 199.3C213.8 176.2 191.9 179.2 185.8 188.4L181.6 186.2Z"/>
  <path d="M237 212L239 207L241.4 205L240.6 212H244L243 214.2H240L236.3 229.4L240.5 226.4L241.5 227.7Q230 240 234.3 225.2L236.5 214.4H233L233.5 212Z M246 201.8L252.8 199.3L247.8 219.4Q262.8 202.6 259.6 218L257 229.3L260 226.8L260.9 228.7Q250.7 240 253.8 226.8L256.7 215.4Q253.9 209.7 247 222.9L245.1 232H241.6L248.6 203.3Z"/>
</g>`
}

export const medals = {
  'bc-milk-marketing-board-cow-emblem': {
    notes: 'The dark head follows the two-colour cover. The barn, silos, window and sloping roof lines are separate shapes behind it.',
    fidelityNote: 'The light blue tints stand for coarse printed screens. The fluting, eye and small roof shadows are approximate.',
    body: dairy,
  },
  'bcirpu-anniversary-2024': {
    notes: 'The report shows a silver badge with twenty points, two stars and ANNIVERSARY twice around 25th. The figures and stars follow the symposium illustration.',
    fidelityNote: 'Tinos Bold approximates the capitals. The highlights, bevels and shadow are an interpretation of the small image on page 10.',
    body: anniversary,
  },
}
