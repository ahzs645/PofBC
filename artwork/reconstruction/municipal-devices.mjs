// The Union of BC Municipalities and Port Alice use a common device
// in the flag and the badge. Keep the variants on their own canvases.
const repeat = (n, draw) => Array.from({ length: n }, (_, i) => draw(i)).join('\n')

function dogwood(x, y, sx, sy, angle) {
  return `<g transform="translate(${x} ${y}) rotate(${angle}) scale(${sx} ${sy})" stroke="#452d28" stroke-linejoin="round" stroke-width="1.35">
    ${repeat(6, i => `<g transform="rotate(${i * 60})">
      <path fill="#fffefd" d="M-3.8 -6Q-10.5 -12 -10.3 -17.2Q-10.1 -21.6 -4.3 -24.3Q-1.2 -25.5 -.4 -28.2Q2.8 -25.4 6.1 -24.1C14.1 -19.7 10.3 -12.4 4 -6.3Q1.1 -3.9 -3.8 -6Z"/>
      <path fill="none" stroke="#dacecf" stroke-width=".72" d="M-.4 -8Q1 -15 -.8 -23M-3 -9Q-5 -15 -7 -16M2.6 -9L7.5 -16"/>
    </g>`)}
    <g fill="#d9a955" stroke-width="1.1">
      ${repeat(6, i => `<circle transform="rotate(${i * 60})" cy="-5.4" r="2.98"/>`)}
      <circle r="2.96"/>
    </g>
  </g>`
}

function houses(x, y, sx, sy, field, flag = false) {
  // Each house has the chimney on the same side when rotated. Keep the
  // three upper windows and the divisions in the ground-floor window.
  const house = `<path d="M128.2 180.5H171.8V216.1H181.4L150.8 238.1L140.3 230.7V237.3H133.1V225.2L119.4 216.1H128.2Z"/>
    <path fill="none" stroke="#744422" stroke-width="1.05" d="M128.2 216.1H171.8M133.1 225.2L140.3 230.7M139.3 226.3L161.4 226.3L150.8 234.9ZM133.3 186.8H153.9V199.3H133.3ZM138.1 186.8V199.3M149.2 186.8V199.3M160 180.5V195.6H168.1V180.5M158.3 195.6H169.9V199H158.3ZM133.7 205.9H140V215.2H133.7ZM146.8 205.9H153.6V215.2H146.8ZM160.7 205.9H167.7V215.2H160.7Z"/>`
  const link = `<path d="M136.8 27.1Q150 25.6 163.2 27.1Q165.6 27.4 165.5 30L164.4 46.6Q164.1 49.1 161.5 48.9Q150 48.2 138.5 48.9Q135.6 49 135.4 46.6L134.5 29.6Q134.2 27.4 136.8 27.1Z"/>
      <path fill="${field}" d="M141.5 33.5Q150 32.6 158.7 33.5L158.2 42.3Q150.1 41.8 141.9 42.3Z"/>`
  const narrow = 'M137.1 35.8Q137.2 34.6 138.7 34.4Q150 33.2 161.2 34.4Q162.6 34.6 162.9 35.8L162.5 39.8Q162.3 41.4 160.4 41.4Q150 40.3 139.6 41.4Q137.5 41.4 137.5 39.8Z'
  // Angles from twelve o'clock. The hand-painted links vary slightly in spacing.
  const angles = flag
    ? [0, 17.5, 35.6, 53.5, 71.5, 89.2, 106.9, 125.9, 145, 162.5, 180.3, 199, 217.1, 234.8, 252.1, 270.1, 288.5, 305.9, 324.5, 342.4]
    : [.6, 18.1, 35.2, 54.3, 72, 89.5, 107.4, 125.6, 144.4, 161.8, 179.8, 197.6, 215.7, 234.2, 251.5, 269.5, 287.1, 305.3, 323.9, 342.3]
  return `<g id="houses-and-chain" transform="translate(${x} ${y}) scale(${sx} ${sy}) translate(-150 -150)" fill="#d4a654" stroke="#432720" stroke-width="1.49" stroke-linejoin="round">
    ${repeat(5, i => `<g id="house-${i + 1}" transform="rotate(${i * 72 - .4} 150 150)">${house}</g>`)}
    <g id="chain" transform="${flag ? 'translate(1.7 1.25) scale(.988 .992)' : 'translate(0 0)'}" fill="#d3a456" stroke-width="1.26">
      ${angles.map((ang, i) => `<g id="broad-link-${i + 1}" transform="rotate(${ang} 150 150)">${link}</g>`).join('\n')}
      ${angles.map((ang, i) => `<path id="narrow-link-${i + 1}" transform="rotate(${+((ang + (angles[i + 1] ?? 360 + angles[0])) / 2).toFixed(2)} 150 150)" d="${narrow}"/>`).join('\n')}
    </g>
  </g>`
}

function municipalities(flag) {
  const field = flag ? '#0e43d3' : '#1245d4'
  if (!flag) return `<ellipse cx="149.8" cy="149.7" rx="146.8" ry="146.9" fill="${field}" stroke="#120c0b" stroke-width="3.1"/>
  ${houses(149.98, 149.9, 1, 1, field)}
  ${dogwood(150.1, 149.6, 1.032, 1.018, 0)}`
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
  ${houses(211.2, 154.1, .8057, .8067, field, true)}
  ${dogwood(62.3, 64.8, .992, 1.015, 12)}
  ${dogwood(357, 64.8, 1.012, 1.025, 44)}
  ${dogwood(63.7, 239.4, 1.043, 1.05, 41)}
  ${dogwood(358.7, 240.5, 1.035, 1.026, 15)}`
}

// Port Alice. The register fits the tips of both wings against the
// salmonberry circlet. The head, body, feet and tail are common.
function eagle(badge) {
  // The flight feathers are shortened at the circlet in the badge. The
  // shafts return to the same anchor points on the shoulder in both prints.
  const farWing = badge
    ? 'M233.5 65Q234 75 238 78L236.7 68Q239 76 241 77L241.3 70Q242 82 255 87.4'
    : 'M236 34.5Q230 56 234.4 63L237.4 52Q235 68 238.1 70L239.5 61Q238 79 256 88'
  const tips = badge ? [
    [361.7, 45.8], [363.1, 51.8], [362.5, 57.9], [361.4, 64.5], [358.3, 72.2]
  ] : [
    [368.1, 30.3], [367, 40.9], [365.7, 49.9], [364.8, 59.4], [362.7, 69.4]
  ]
  const flight = tips.map(([x, y], i) => {
    const a = 334.4 - i * 1.8, b = 60.3 + i * 6
    return `<path fill="${i % 2 ? '#956934' : '#86562b'}" d="M${a} ${b}Q${x - 9} ${y + 8} ${x} ${y}Q${x - 12} ${y + 15} ${a - 4} ${b + 10}Z"/>
      <path fill="none" stroke="#dabc83" stroke-width=".8" d="M${a - 1} ${b + 4.6}Q${x - 16} ${y + 15} ${x - 5} ${y + 4.7}"/>`
  }).join('\n')
  const secondaries = [[326, 91, 347, 82], [322, 96, 340, 90], [319, 101, 336.7, 97.4],
    [315.5, 106, 333, 103.6], [313, 111, 329.9, 109.3], [310.4, 116.4, 327.1, 114.7],
    [309, 121, 324.6, 120.3]].map(([x, y, r, s]) =>
    `<path fill="#946634" d="M${x} ${y}Q${r - 7} ${s + 1.5} ${r} ${s}Q${r - 3.1} ${s + 5.5} ${x - 2} ${y + 6}Z"/>
     <path stroke="#d4ad6a" stroke-width="1.05" fill="none" d="M${x} ${y + 2.1}Q${r - 6} ${s + 3} ${r - 2.8} ${s + 1.3}"/>`).join('\n')
  return `<g id="stooping-eagle" stroke="#412510" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.05">
    <g id="far-wing">
      <path fill="#754724" d="${farWing}C269.5 93.5 285.8 94 298 107.6L271 113C247 101.4 233.7 86.1 233.5 ${badge ? 65 : 59}Z"/>
      <path fill="none" stroke="#eed39a" stroke-width="1.04" d="M235.3 74.5C244 94.2 276 90 294.3 106.5"/>
      <path fill="none" stroke="#442407" stroke-width=".68" d="M237.8 81C249 96 274 92 291.3 106M237 77Q241 85 249 87"/>
    </g>
    <g id="white-tail" stroke="#705442" stroke-width=".76">
      <path fill="#fff" d="M310.7 137L325.8 134Q336 154 345.4 168.3L334.2 162.7L335.6 166.4L327.6 162.2L328.3 165.6L321.2 161.8L321.6 164.4L316.6 160Q313.4 155 310.7 137Z"/>
      <path fill="none" d="M316.2 151L321.2 161.8M321.1 151.3L327.6 162.2M326.1 151.1L334.2 162.7M333 155L341 166"/>
    </g>
    <g id="feet" transform="${badge ? 'translate(1 5.6)' : 'translate(0 0)'}" stroke="#a2570b" stroke-width=".61">
      <path fill="#fbb413" d="M292 140Q287.8 146.4 281.7 149.2C278.2 149.8 273.3 148.6 273.7 153.6Q276.7 151.4 280.2 152.3L276.4 155.1Q275.2 157.5 277.4 159.1Q280.2 156.5 283.5 155.2Q281.1 159.5 283.5 162.9L288 156.3Q293.6 158.4 294.9 154.8L288.5 152.6L296 143.9Z"/>
      <path fill="#ffc427" d="M302.1 144.9Q302.9 151.2 297.9 155.3L293 155Q289.7 155.4 289 159.2L296.2 158.4L290.3 162.2Q289.8 164 293.3 165.1L299 161.3Q296 166.3 298.6 168.7Q304 165.8 304.4 161.3Q309.4 161.2 311 164.2Q312.5 159.4 306.1 157L308.3 146.8Z"/>
      <path fill="#ffffc5" stroke="none" d="M274.8 152C279 149 282.8 154 292.4 143L285.7 153.9L282.7 151.9ZM276.7 157L285.7 153.4L278.2 157.6ZM291 157.3Q299 157 304.2 148L301.3 158ZM292 163L302.7 158.2L297.1 162.3ZM299 167L303 160.4L301.5 165Z"/>
      <path fill="#301811" stroke="none" d="M274.8 151.2Q271.3 152 273.8 156.8Q273.8 154.5 276 152.7ZM277.3 155.2Q273.7 158.6 278.7 161.6Q277.6 159.6 279.3 157.2ZM283.2 160.1Q282 162 284.6 165.2L285.9 161.2ZM293.9 154Q295.5 156 291.5 157.7Q296.8 157.1 295 154.5ZM291.4 155.8Q287.5 155.4 288.9 160L291.7 158ZM291.5 161.4Q287.9 163 292.3 166.3L293.6 163.9ZM298 165Q296.3 168 300.2 171.1L301.6 166.6ZM310.2 161L311.7 165.4Q314.1 162.2 310.2 161Z"/>
    </g>
    <g id="eagle-body">
      <path fill="#68401f" d="M289 114Q303 105 316.7 119.3C321.4 123.6 328.2 130 327.3 139.1Q326.2 148.8 313.4 143L307.3 155.5L304.8 150.1Q302.3 153 297.2 155.4Q300.4 149 299.6 143.8L293.6 151.2L292.9 146.6L289.4 150Q287.6 144.4 298.3 132.6Q292.9 129.4 289 114Z"/>
      <path fill="none" stroke="#301506" stroke-width=".72" d="M292 147L298.2 136.9L294 146M302 148L306.5 141.2L304.8 149L310.7 138.8L308 148M315.7 139.1L318.9 142.6M311.4 130L318.2 132.1M310.2 134L315 135.8"/>
      <path fill="none" stroke="#b78444" stroke-width=".95" d="M290.6 146.8L296.8 138M295.3 146.1L297.7 141M303.6 148.3L306.6 144.5M307.4 151L309.9 143"/>
    </g>
    <g id="white-head">
      <path fill="#fff" stroke="#8f7456" stroke-width=".61" d="M258.2 122.6C265.2 112.6 282.6 105.9 296.2 108.3L291.1 110.2L295.1 111.5L290.4 113L294.1 115L290.7 115.9L294 118.2L291.9 119L294 121.4L292.3 121.1L294.4 125.8L291.8 124L294.8 130.6Q287.4 121.1 270.8 127.9L265.3 125.1Z"/>
      <path fill="#ffbf11" stroke="#ad6709" stroke-width=".6" d="M258.6 122.5Q255.1 125.4 257.4 129.9Q258.7 124.6 263.2 126.7Q265.9 127.3 262.6 129.3L256.4 131.3L261.2 131.5L267.4 128.5L263.8 134.2Q270.3 131.4 271.6 127.6L266.9 125.2Q262.6 124.9 258.6 122.5Z"/>
      <path fill="#462807" stroke="none" d="M254.4 130.2Q258 132.2 262.9 129.6Q257.5 133.9 254.4 130.2ZM261.2 121.7Q265.6 119.8 270 119.9L266.6 121.4Q265.1 124.9 261.2 121.7Z"/>
      <ellipse cx="264.1" cy="121.6" rx="1.23" ry="1.09" fill="#d48304" stroke="#59402b" stroke-width=".49"/>
      <circle cx="264.4" cy="121.5" r=".72" fill="#150e05" stroke="none"/>
      <path stroke="#ba9d7e" stroke-width=".43" fill="none" d="M272 116.7L274.1 116M280 114.1L282 113.7M278 117.3L280 117.1M284.5 115.1L286.2 115.6M285.4 119L287.2 119.9M280 121.1L282.4 121.5M287 121.2L288.1 122.8"/>
    </g>
    <g id="near-wing" stroke="#361e0b" stroke-width="1.12">
      <path fill="#89582e" d="M296.5 108.7C305.9 96 313.8 78.2 320.4 68.2L334.3 60.4L335.1 88.8L322 124.8L305.6 129L294 120Z"/>
      ${flight}
      ${secondaries}
      <path fill="#704322" d="M300.3 124.6C301.1 108 316.5 93.1 318.4 88.2C324 77.7 331 79 332 75Q331.4 86.5 324 94.5C318 104 309.7 119 308.8 127.7Q303 131 300.3 124.6Z"/>
      <path fill="#8a5b30" d="M294.8 123.4Q291.8 116.8 296.8 107.2C306.6 93.6 313 79.7 320.4 68C323 64.9 329 63.6 336.4 60.4Q336.2 65.3 330.8 68L334.1 67Q332.6 71 328.3 73L331.3 72.3Q330.7 76 325.2 79L328.8 78.2Q327.1 84.1 319.2 86.8C317.4 98.5 301 109 301.1 127.6Z"/>
      <path fill="none" stroke="#c7995c" stroke-width="1.14" d="M316 79.2L330 74M320 73.9L333 68.8M312.3 86L326 80.3M308.5 92.2L316.8 89.5"/>
      <path fill="none" d="M320 71L334 66.2M316.8 76.5L331.7 71.5M313.2 83L329.8 77.1M311.2 88.1L319.2 86.8M298.8 116Q309 100 313.3 97M305.9 124.2Q313.2 105.2 320.3 99.6"/>
      <path fill="#efcd81" stroke="none" d="M300.6 127.8C284.8 111.5 315 91.1 319.8 70.1Q325.4 64.4 334.3 62.1L321.4 70C315 92 290 108.5 300.6 127.8Z"/>
    </g>
  </g>`
}

// Flower centres, sizes and petal directions measured in the larger print.
// The two lowest blossoms turn inwards to make room for the eagle's feet.
const flowers = [
  [149.5, 28.5, 1.07, [74, 136, 211, 279, 358]],
  [193.5, 37.5, .99, [20, 94, 173, 234, 304]],
  [235.5, 62.5, 1.03, [65, 135, 202, 271, 342]],
  [263.5, 105.5, 1.07, [5, 75, 140, 218, 300]],
  [274.5, 153.5, 1.07, [26, 99, 163, 237, 309]],
  [265.5, 204.5, 1.07, [51, 122, 195, 266, 335]],
  [236.5, 247.5, 1.13, [65, 143, 210, 289, 362]],
  [202.5, 270.5, 1.03, [16, 85, 174, 235, 289]],
  [149.5, 283.5, 1.07, [34, 120, 194, 267, 331]],
  [99.5, 274.5, 1.08, [60, 127, 201, 283, 355]],
  [60.5, 246.5, 1.07, [11, 91, 167, 231, 298]],
  [33.5, 209.5, 1.07, [32, 113, 184, 254, 331]],
  [24.5, 160.5, 1.07, [55, 131, 203, 262, 341]],
  [34.5, 107.5, 1.03, [5, 80, 156, 219, 285]],
  [58.5, 70.5, 1.03, [29, 91, 179, 253, 317]],
  [98.5, 40.5, 1.03, [47, 126, 194, 260, 339]]
]
function circlet() {
  const flowersOnBranch = flowers.map(([x, y, scale, petals], index) =>
    `<g id="salmonberry-${index + 1}" transform="translate(${x} ${y}) scale(${scale})" stroke-linejoin="round">
      ${petals.map(angle => `<path transform="rotate(${angle})" fill="#479933" stroke-width=".93" d="M-4 -.6Q-5 -8.4 -13 -18.7Q-3 -12.2 -1 -3Z"/>`).join('\n')}
      ${petals.map(angle => `<g transform="rotate(${angle})">
        <path fill="#ed1955" stroke="#480f18" stroke-width="1.36" d="M-.6 -1.7C-3.5 -4 -8.8 -20.7 .1 -21.5C8.9 -21.3 4.2 -5.1 -.6 -1.7Z"/>
        <path fill="#b20d33" stroke="none" d="M-1.8 -4L-3 -15L-.2 -8.6L.2 -17.2L1 -10.5L3.1 -14.5L1 -5Z"/>
        <path fill="none" stroke="#ff95b4" stroke-width="1.26" d="M-2.3 -18.6Q.5 -20.7 2.3 -16.6M-2.4 -16.7L-2.6 -14.6"/>
      </g>`).join('\n')}
      <circle r="3.42" fill="#f4d820" stroke-width="1.35"/>
      <circle r="1.36" fill="#fff79c" stroke="none" cx="-.6" cy="-.5"/>
    </g>`).join('\n')
  return `<g stroke="#251509">
    <path fill="none" stroke-width="2.36" d="M34 108C45 85 82 81 99 40C120 -3 174 77 235 63Q294 77 274 154C268 190 227 210 237 248Q225 305 149 283Q89 319 61 247Q3 199 25 160Q33 147 34 108Z"/>
    <path fill="none" stroke-width="2.14" d="M25 160C-6 123 49 98 58 70C86 8 115 22 149 28C176 24 208 1 235 63C254 92 257 115 274 154Q306 198 236 247Q206 290 150 284C130 274 107 253 61 247C21 240 20 212 25 160Z"/>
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
    add: '<g transform="matrix(1.0132 -.0099 .0218 1.0069 -6.02 2.43)">' + eagle(false) + '</g>'
  }
  if (id === 'cha-675-badge-3') return {
    full: '<g transform="matrix(1.52415 .06529 -.19484 1.55035 -292.615 -12.887)">\n' +
      eagle(true) + '\n</g>\n' + circlet()
  }
}
