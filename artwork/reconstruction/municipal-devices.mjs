// The Union of BC Municipalities and Port Alice use a common device
// in the flag and the badge. Keep the variants on their own canvases.
const repeat = (n, draw) => Array.from({ length: n }, (_, i) => draw(i)).join('\n')

function dogwood(x, y, sx, sy, angle) {
  return `<g transform="translate(${x} ${y}) rotate(${angle}) scale(${sx} ${sy})" stroke="#452d28" stroke-linejoin="round" stroke-width="1.35">
    ${repeat(6, i => `<g transform="rotate(${i * 60})">
      <path fill="#fffefd" d="M-3.8 -6Q-10.5 -12 -10.3 -17.2Q-10.1 -21.6 -4.3 -24.3Q-1.2 -25.5 -.4 -28.2Q2.8 -25.4 6.1 -24.1C14.1 -19.7 10.3 -12.4 4 -6.3Q1.1 -3.9 -3.8 -6Z"/>
      <path fill="none" stroke="#ded1d3" stroke-width=".72" d="M-.4 -8Q1 -15 -.8 -23M-3 -9Q-5 -15 -7 -16M2.6 -9L7.5 -16"/>
    </g>`)}
    <g fill="#d9a955" stroke-width="1.1">
      ${repeat(6, i => `<circle transform="rotate(${i * 60})" cy="-5.4" r="2.98"/>`)}
      <circle r="2.96"/>
    </g>
  </g>`
}

function houses(x, y, sx, sy, field) {
  // Twenty wide and twenty narrow links alternate around five houses.
  const house = `<path d="M128.1 180.4H171.6V216H181.1L150.6 238.2L139.4 230.4V237H132V224.7L119.2 216H128.1Z"/>
    <path fill="none" stroke="#805223" stroke-width=".82" d="M128.1 216H171.6M132 224.7L139.4 230.4M139.3 226L161 226 150.4 234.8ZM133 186H153.5V198H133ZM137 186V198M149.5 186V198M160 180.4V195.6H168V180.4M158.5 196H169.6V199.1H158.5ZM133.5 205.1H140V214H133.5ZM146.8 205.1H153V214H146.8ZM160.8 205.1H167.5V214H160.8Z"/>`
  return `<g id="houses-and-chain" transform="translate(${x} ${y}) scale(${sx} ${sy}) translate(-150 -150)" fill="#d2a34b" stroke="#432720" stroke-width="1.55" stroke-linejoin="round">
    ${repeat(5, i => `<g transform="rotate(${i * 72} 150 150)">${house}</g>`)}
    ${repeat(20, i => `<g transform="rotate(${i * 18} 150 150)">
      <path d="M135.5 28Q150.6 25.3 165 28L165.9 47Q150 45 134.6 47Z"/>
      <path fill="${field}" d="M141 33.5Q150 32.3 159 33.5L159.4 41Q150 40 140.5 41Z"/>
    </g>`)}
    ${repeat(20, i => `<path transform="rotate(${9 + i * 18} 150 150)" d="M137 34Q150 32.1 163 34V40Q150 38.2 137 40Z"/>`)}
  </g>`
}

function municipalities(flag) {
  const field = flag ? '#123fd1' : '#1244d5'
  if (!flag) return `<ellipse cx="149.8" cy="149.7" rx="146.8" ry="146.9" fill="${field}" stroke="#120c0b" stroke-width="3.1"/>
  ${houses(149.9, 149.6, 1, 1, field)}
  ${dogwood(150.1, 149.1, 1, 1, 0)}`
  return `<g stroke="#140e12" stroke-linejoin="round">
    <path stroke-width="2.05" fill="${field}" d="M7.4 28Q210.9 27 394.1 29.6L395.8 278.5Q191 278.1 7.7 279Z"/>
    <path d="M7.7 29H25L25.7 278H8Z" fill="#032baa" stroke-width="1.5"/>
    <path d="M10 279H26L25.5 326Q15 334 11 347Z" fill="#f6f4f5"/>
    <path d="M19.9 279H25V325L20 329Z" fill="#979699" stroke="none"/>
    <path d="M5 13L17 2L30 14L26 22H9Z" fill="#c2c4cb"/>
    <path d="M7 13L17 3L14 15Z" fill="#fff" stroke="none"/>
    <path d="M10 14H26L17 3L21 13H11M8 17H28M9 21H26V27H8Z" fill="#72717a"/>
    <path d="M12 22H20V26H12Z" fill="#f9f9f9" stroke="none"/>
  </g>
  ${houses(211.2, 154.1, .8057, .8067, field)}
  ${dogwood(62.3, 64.8, .992, 1.015, 12)}
  ${dogwood(357, 64.8, 1.012, 1.025, 44)}
  ${dogwood(63.7, 239.4, 1.043, 1.05, 41)}
  ${dogwood(358.7, 240.5, 1.035, 1.026, 15)}`
}

// Port Alice. The register fits the tips of both wings against the
// salmonberry circlet. The head, body, feet and tail are common.
function eagle(badge) {
  const wingA = badge
    ? 'M233.6 62C236 87 284 89 298 110L271 114Q230 96 233.6 62Z'
    : 'M236.4 34.6Q231 56 233.5 60L237 52L235 70L237 61Q239 85 272 95Q289 99 298 110L271 114C247 98 219 79 236.4 34.6Z'
  const wingB = badge
    ? 'M294 113L318 70Q322 61 332 58L358 48L344 58L364 52L344 66L367 59L341 75L362 71L336 89Q331 103 321 124L297 129Z'
    : 'M294 113L313 81Q320 63 326 60L368 30L344 54L367 41L343 64L365 51L342 73L364 59L340 82L362 69L337 92Q329 112 321 124L297 129Z'
  return `<g id="stooping-eagle" stroke="#412510" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.05">
    <path fill="#795031" d="${wingA}"/>
    <path fill="none" stroke="#c89356" stroke-width=".75" d="M236 73Q245 90 266 95Q279 98 291 106"/>
    <path fill="#fff" stroke="#968374" stroke-width=".68" d="M305 138L328 136Q338 157 345 168L336 164L332 161L333 165L326 161L326 164L320 160L319 163L314 159Z"/>
    <path fill="none" stroke="#9a8679" stroke-width=".76" d="M313.5 146L320 162M317 144L326 162M321 143L333 164M325 143L337 164"/>
    <path fill="#f9b011" stroke="#955411" stroke-width=".65" d="M293 141L285 152L280 149Q276 148 275 154L279 152L284 155L278 157L277 161L285 158L284 162L288 159L290 155L296 153L294 151L290 151L296 143Z"/>
    <path fill="#eea720" stroke="#935111" stroke-width=".66" d="M302 146L299 155L293 153L290 157L297 158L292 160L291 164L298 162L296 165L298 168L302 163L303 160L307 162L309 159L305 156L306 145Z"/>
    <path fill="#fffacc" stroke="none" d="M279 150L286 154L293 146L287 156ZM293 155L300 157L304 148L302 158ZM295 160L302 159L297 162Z"/>
    <path fill="#341a11" stroke="none" d="M278 151L274 152L274 157ZM278 157Q275 160 280 163L279 158ZM284 160L286 164L287 159ZM291 156L288 159L292 158ZM292 160L289 165L293 164ZM297 165L298 171L300 165ZM306 160L306 164L310 161Z"/>
    <path fill="#684224" d="M291 106Q307 108 313 123Q326 122 328 138Q328 149 317 147L313 144L307 156L307 149L301 155L303 143L297 148L299 140L289 150L293 137L282 125Z"/>
    <path fill="#fff" stroke="#9c8567" stroke-width=".7" d="M257.6 127.5Q257 119 271 113Q282 107 296 108L289 112L294 114L288 116L294 119L289 121L294 123L290 126L294 129L290 128L292 134Q280 123 266 132L259 131Z"/>
    <path fill="#ffbc14" stroke="#b16f08" stroke-width=".56" d="M258 124Q257 128 263 126L267 128L271 127Q269 131 261 136L264 130L260 129L259 133Q255 130 258 124Z"/>
    <path fill="#1a0f0a" stroke="none" d="M260 125L266 122L264 125ZM257 134L261 135L257 136Z"/>
    <path fill="#83552d" d="${wingB}"/>
    <path fill="#644023" d="M296 123L317 81Q320 73 330 71L337 65L329 78L337 72L329 88Q326 105 311 124L304 127Z"/>
    <path fill="#b28b60" d="M330 90L345 77L333 97L318 117L316 115Z"/>
    <path stroke="#462615" fill="none" d="M299 118Q311 101 317 87M303 122Q313 108 321 92M310 121Q319 110 326 94M314 121L323 120M325 99L335 91M328 88L339 80M331 79L344 68M335 69L343 57M314 115L326 112M318 108L331 104M322 101L334 95M326 94L342 80M329 86L346 71M332 76L345 62M334 68L345 54"/>
    <path fill="none" stroke="#dbaf73" stroke-width="1.1" d="M296 121Q304 100 317 80M320 114L325 113M322 107L329 105M326 98L332 94M330 90L337 83M332 83L342 75M337 69L344 64"/>
  </g>`
}

// [centroid x, centroid y, petal angle, scale] for the sixteen flowers.
const flowers = [
  [149.5, 28.5, 68, 1.07],
  [193.5, 37.5, 20, 0.99],
  [235.5, 62.5, 59, 1.03],
  [263.5, 105.5, 3, 1.07],
  [274.5, 153.5, 23, 1.07],
  [265.5, 204.5, 49, 1.07],
  [236.5, 247.5, 69, 1.17],
  [202.5, 270.5, 18, 1.03],
  [149.5, 283.5, 47, 1.07],
  [99.5, 274.5, 61, 1.12],
  [60.5, 246.5, 16, 1.12],
  [33.5, 209.5, 39, 1.07],
  [24.5, 160.5, 55, 1.07],
  [34.5, 107.5, 5, 1.03],
  [58.5, 70.5, 29, 1.03],
  [98.5, 40.5, 49, 1.03]
]
function circlet() {
  const flowersOnBranch = flowers.map(([x, y, angle, scale]) =>
    `<g transform="translate(${x} ${y}) rotate(${angle}) scale(${scale})" stroke-linejoin="round" stroke-width="1.55">
      ${repeat(5, i => `<g transform="rotate(${i * 72})">
        <path fill="#35993a" d="M-5 -4L-13 -18L-1 -6Z"/>
        <path fill="#ee124e" d="M0 -2C-3.2 -4 -8.1 -20 .1 -21.6C7 -21.3 4.6 -6 0 -2Z"/>
        <path fill="#9f1029" stroke="none" d="M-1 -4L-2.8 -16L.5 -10L2.8 -14L1 -5Z"/>
        <path fill="none" stroke="#ff93a2" d="M.8 -17.5Q3.3 -16.7 2.8 -13"/>
      </g>`)}
      <circle r="3.1" fill="#fbd833"/>
    </g>`).join('\n')
  return `<g stroke="#251509">
    <path fill="none" stroke-width="2.8" d="M34 108C46 85 87 79 99 40C119 2 173 79 235 63Q290 69 274 154Q286 213 223 265Q171 305 99 274C51 258 15 234 25 160Q50 127 34 108Z"/>
    <path fill="none" stroke-width="2.4" d="M25 160C24 117 46 34 98 40C151 32 199 7 228 55C252 81 254 105 277 152C260 211 303 236 202 271C149 307 40 250 33 210Q40 180 25 160Z"/>
    ${flowersOnBranch}
  </g>`
}

export function municipalDevice(id) {
  if (id === 'cha-914-flag-1' || id === 'cha-914-badge-2') return { full: municipalities(id === 'cha-914-flag-1') }
  if (id === 'cha-675-flag-2') return {
    remove({ info, data }) {
      for (let y = 17; y < 190; y++) for (let x = 210; x < 380; x++) {
        data.set([255, 255, 255, 255], 4 * (y * info.width + x))
      }
    },
    add: eagle(false)
  }
  if (id === 'cha-675-badge-3') return {
    full: '<g transform="matrix(1.5252 .0581 -.2049 1.55925 -292.71 -12.66)">\n' +
      eagle(true) + '\n</g>\n' + circlet()
  }
}
