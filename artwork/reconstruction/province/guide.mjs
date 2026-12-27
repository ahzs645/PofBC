import { hash } from '../contours.mjs'
import { print } from './printing.mjs'
import source from './guide.json' with { type: 'json' }

function paths(records) {
  return records.map(record => '<path ' + Object.entries(record)
    .map(([name, value]) => name + '="' + value + '"').join(' ') + '/>').join('\n')
}

const fit = ([u, v, w, h], [x, y, width, height]) => {
  const sx = +(width / w).toFixed(7), sy = +(height / h).toFixed(7)
  return `translate(${x} ${y}) scale(${sx} ${sy}) translate(${-u} ${-v})`
}

// The guide shows SAMPLE at different sizes and opacity in every layout.
// Reuse the six printed glyph outlines on page 3, including for the small
// web specimen whose magenta marking runs diagonally across the arms.
function sample(target, fill = '#183968', opacity = .58) {
  return `<g aria-label="SAMPLE" fill="${fill}" opacity="${opacity}" transform="${fit([310.52,501.83,48.25,8.34],target)}">
  ${paths(source.sample)}
</g>`
}

function english() {
  return `<path aria-label="BRITISH COLUMBIA" fill="${source.wordmark.fill}" transform="${source.wordmark.transform}" d="${source.wordmark.contours.join('')}"/>`
}

// Retain the actual B, R, I, T, A, C, O, L, M and U outlines. The French
// caption uses different spacing. Fit N, E and the tail of Q to layout C.
const alphabet = {
  C: [[2],[-8.95,-.26,5.7,6.22]], O: [[0,1],[-2.88,-.23,5.49,5.15]],
  L: [[6],[2.77,-.15,4.24,4.95]], U: [[7],[6.9,-.23,5.57,5.05]],
  M: [[9],[12.6,-.15,6.68,4.96]], B: [[10,11,12],[19.84,-.13,4.46,4.95]],
  I: [[8],[24.74,-.15,2.1,4.95]], R: [[19,20],[1.43,6.83,4.98,5.01]],
  T: [[15],[9.44,6.83,4.97,5.18]], A: [[13,14],[27.29,-.15,5.2,5.03]]
}
const extra = {
  N: 'M0 0H24L82 76V22Q82 6 66 5V0H100V5Q90 6 90 22V100H84L18 17V79Q18 95 34 95V100H0V95Q12 94 12 79V19Q12 6 0 5Z',
  E: 'M0 0H97L98 23H93Q90 7 73 7H31V46H58Q73 46 74 30H80V68H74Q73 52 58 52H31V84Q31 94 48 94H67Q89 94 94 76H100L94 100H0V95Q15 94 15 85V15Q15 6 0 5Z',
  '-': 'M1 43L100 32L98 58L0 68Z'
}

function french() {
  function line(text, boxes) {
    return [...text].map((letter, i) => {
      const [x, y, w, h] = boxes[i]
      if (extra[letter]) return `<path d="${extra[letter]}" transform="${fit([0,0,100,100],boxes[i])}"/>`
      const [indices,bounds] = alphabet[letter === 'Q' ? 'O' : letter]
      const d = indices.map(n => source.wordmark.contours[n]).join('')
      const scale = fit(bounds, [x,y + h,w,-h])
      const tail = letter === 'Q' ? '<path d="M1133 431C1144 431 1149 443 1162 438Q1153 445 1131 435L1128 432Z"/>' : ''
      return `<path transform="${scale}" d="${d}"/>` + tail
    }).join('\n')
  }
  return `<g aria-label="COLOMBIE-BRITANNIQUE" fill="${source.wordmark.fill}" fill-rule="evenodd">
    ${line('COLOMBIE-', [[889,339,41,45],[931,346,41,38],[974,346,30,38],[1006,346,40,38],[1047,346,45,38],[1097,346,32,38],[1132,346,14,38],[1152,346,28,38],[1186,357,19,15]])}
    ${line('BRITANNIQUE', [[848,392,36,43],[888,397,35,38],[930,397,15,38],[947,397,36,38],[982,398,31,37],[1017,397,39,38],[1059,397,39,38],[1103,397,15,38],[1120,397,40,38],[1160,397,39,38],[1203,397,30,38]])}
  </g>`
}

function master(svg) {
  const body = svg.slice(svg.indexOf('<g id="artwork"'), svg.lastIndexOf('</svg>'))
  return `<g id="period-arms" data-master-sha256="${hash(svg)}">\n${body}</g>`
}

function government(input, svg) {
  return print(input,
    'The illustration is shared with Nos. 22 and 24. The web specimen carries a diagonal magenta SAMPLE mark.',
    `<g transform="matrix(.362589 .002601 -.003663 .35581 -.0686 1.2546)">${master(svg)}</g>
    <g transform="rotate(-40 86 109)">${sample([22.5,95,127,28], '#de00c0', .56)}</g>`)
}

function layouts(input, svg) {
  return print(input,
    'Three SAMPLE arrangements from page 3 of the provincial emblems guide. The drawing is shared with No. 22. The English outlines and most French letterforms follow the shield caption on that page. The additional French characters, colours and spacing are approximate.',
    `<defs>${master(svg)}</defs>
    <g id="guide" data-pdf="${source.sha256}" data-page="3">
      <g id="alone">
        <use href="#period-arms" transform="matrix(.522539 .002977 -.003734 .525233 25.6152 25.4225)"/>
        ${sample([32,157,252,44])}
      </g>
      <g id="english">
        <use href="#period-arms" transform="matrix(.523204 .003232 -.004275 .524412 471.5492 25.0247)"/>
        ${sample([450,204,299,53])}
        <g transform="${fit([525.467,516.28,41.44,12.91],[436,334,326,101])}">${english()}</g>
      </g>
      <g id="french">
        <use href="#period-arms" transform="matrix(.521314 .003807 -.004079 .524455 913.0698 25.1062)"/>
        ${sample([892,204,298,53])}
        ${french()}
      </g>
      <g id="labels" aria-label="[A] [B] [C]" transform="translate(-495 -811) scale(3)">
        ${paths(source.labels.flat())}
      </g>
    </g>`)
}

function shield(input) {
  return print(input,
    'Layout E, page 3. The caption uses the guide’s original paths. The shield follows the matching paths in its clipped artwork. Its SAMPLE mark is reconstructed from the marked example. This is a study, not a source file.',
    `<g id="guide-e" data-pdf="${source.sha256}" data-page="3">
      <g transform="translate(-1533 -1428) scale(3)">
        <g id="shield">${paths(source.shield)}</g>
        ${english()}
      </g>
      ${sample([40,49,132,29], '#183968', .58)}
      <path d="M0 8.3H195 M0 116H195" stroke="#111" stroke-width="1.52"/>
    </g>`)
}

export const guide = {
  25: { from: 22, build: government },
  28: { from: 22, build: layouts },
  31: { build: shield }
}
