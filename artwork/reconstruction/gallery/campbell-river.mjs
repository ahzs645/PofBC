// The airport's two PNGs have different inks, rules, tracking and size ratios.
// Measure the bird, the two sets of capitals and the initials once, at the
// native resolution of the larger, horizontal version. Leave paper cuts open.
const bird = `
  <path id="sky" d="M0 152 19 139 0 155ZM1 139 45 122 1 142ZM4 125 58 113 4 128ZM9 110 66 105 8 114Z
    M13.5 101A168.5 168.5 0 0 1 332.3 134Q312 139 293 136 318 136 323 125
    Q309 130 274 132L280 129Q281 127 280 123.5L254 134C241 139 234 144 209 168
    L237 176C243 178 239 181 244 183L250 185Q256 187 249 196L244 199L244 197
    L222 194L209 195L187 164C184 159 151 149 146 141C118 100 115 101 104 98
    L42 84Q39 90 44 95L69 94Z
    M302 142Q319 147 334 142L335 150Q319 149 302 142ZM310 151Q326 157 336 156L336.5 164Z"/>
  <path id="swell" d="M0 172C14 155 24 154 37 157C81 166 123 182 166 203
    Q185 212 209 211C238 210 245 203 276 181Q279 179 284 179H309
    C314 179 315 184 321 181L310 167Q326 180 333 177Q320 168 312 159Q327 169 336.8 170
    Q336 198 332 205C308 249 264 243 224 245Q269 263 318 246L314 253
    C272 280 220 263 151 239C55 206 35 199 4 210Q0 193 0 172Z"/>
  <path id="waves" d="M6 217C57 216 107 244 201 288Q247 306 274 299Q259 312 238 322
    C150 313 77 218 7 220ZM10 229C76 246 126 322 200 335Q167 340 139 334L33 246Q19 235 11 232Z
    M23 255Q51 280 88 317A168.5 168.5 0 0 1 23 255Z"/>`

const name = [
  'M70.4 13.1 58.7 24.3C54 19 48 15.8 41 15.8 27.9 15.8 17.6 26.5 17.6 39.9S27.9 64.1 41 64.1Q51 64 58.7 55.3L70.4 66.6C62.2 75.4 52.4 80 40.9 80 18.8 80 0 61.5 0 39.9S18.8 0 40.9 0Q58.4 0 70.4 13.1Z',
  'M73 78 104 1.2H123L154 78H135.6L130.7 66H96L91.2 78ZM102 51.1H125.2L113.6 23.3Z',
  'M160.5 78V1.2H177.5L201 43.6 224.3 1.2H241V78H224.3V31.5L201 73.9 177.5 31.5V78Z',
  'M256 78V1.2H291C308.2 1.2 320 12 320 27.4S308 53.7 291 53.7H273V78ZM273 38.1H290C297.2 38.1 302.5 34 302.5 27.4S297.2 16.9 290 16.9H273Z',
  'M328 78V1.2H367.5C381.1 1.2 390.5 9.4 390.5 20.6Q390.5 33 379.8 38C389 41.2 394 48.5 394 57.4 394 69.2 383.8 78 369.5 78ZM345 32.1H363.8Q373 32.1 373 23.9Q373 16 363.8 16H345ZM345 63.3H366Q376.3 63.3 376.3 54.6Q376.3 46 366 46H345Z',
  'M405 1.2H464V16.7H422V31H460V46.5H422V62.6H464V78H405Z',
  'M476 1.2H493V62.6H531.5V78H476Z',
  'M538 1.2H555V62.6H593.5V78H538Z',
  'M634.2 78V1.2H669C686 1.2 698 12.1 698 27.5Q698 45.8 680 51.8L699.3 78H680L662 53.8H651V78ZM651 38H668Q680.4 38 680.4 27.5T668 16.9H651Z',
  'M709.4 1.2H726.2V78H709.4Z',
  'M733 1.2H751.5L773 55.5 794.5 1.2H813L782.4 78H763.4Z'
]
function title() {
  return '<path d="' + name.join('') + '"/><path transform="translate(415.4)" d="' + name[5] + '"/><path transform="translate(257.8)" d="' + name[8] + '"/>'
}

const airport = `
  <path d="M0 46 20 0H25L45.2 46H39.8L35.4 35.8H9.4L5 46ZM11.4 31.2H33.4L22.4 5.9Z
    M64.5 0H69.2V46H64.5Z
    M149.7 0H168.3C178.1 0 185.1 6.4 185.1 14.9S178.1 29.8 168.3 29.8H154.4V46H149.7ZM154.4 25H168Q180.3 25 180.3 14.9T168 4.7H154.4Z
    M203.3 23A23.5 23.8 0 1 0 250.3 23A23.5 23.8 0 1 0 203.3 23ZM208.1 23A18.7 19.2 0 1 1 245.5 23A18.7 19.2 0 1 1 208.1 23Z
    M323.5 0H360V4.7H344.1V46H339.3V4.7H323.5Z"/>
  ${[93.3, 272.1].map(x => '<path transform="translate(' + x + ')" d="M0 46V0H19C28.4 0 35.4 6.4 35.4 14.9Q35.4 26.4 22.6 29.2L34.9 46H29L17 29.8H4.7V46ZM4.7 25H18.5Q30.6 25 30.6 14.9T18.5 4.7H4.7Z"/>').join('')}`

const initials = [
  'M0 0H8.6L14.9 13.3 21.2 0H29.8L18.7 21V32.5H11V21Z',
  'M0 0H16.2Q26.5 0 26.5 8.3Q26.5 13.2 22.2 15.5Q28 18 28 23.5Q28 32.5 17.2 32.5H0ZM7.7 12.8H15.1Q18.7 12.8 18.7 9.6T15.1 6.4H7.7ZM7.7 26H16Q20.1 26 20.1 22.6T16 19.2H7.7Z',
  'M0 0H7.7V25.5H27.9V32.5H0Z'
]

function signature(stacked) {
  const group = (id, transform, contents, fill) => '<g id="' + id + '" transform="' + transform + '"' +
    (fill ? ' fill="' + fill + '"' : '') + '>' + contents + '</g>'
  const code = (stacked ? [[329,279],[365,279],[400,279]] : [[427.4,91.8],[428,157.5],[428,223]])
    .map(([x,y], i) => group('YBL'[i], 'translate(' + x + ' ' + y + ') scale(' + (stacked ? 0.71 : 1) + ')',
      '<path d="' + initials[i] + '"/>')).join('')
  return [
    group('bird-and-waves', stacked ? 'translate(253.6 0) scale(.7201)' : 'scale(1)', bird, stacked ? '#006f97' : '#00689b'),
    '<path id="rule" fill="#00689b" d="' + (stacked ? 'M330 318.7H421V320.9H330Z' : 'M486 91.5H490V255.7H486Z') + '"/>',
    group('initials', 'scale(1)', code, stacked ? '#333333' : '#323232'),
    group('campbell-river', stacked ? 'translate(0 343.7) scale(.78365 .781)' : 'translate(537 90)', title()),
    group('airport', stacked ? 'translate(277.65 436.9) scale(.541 .535)' : 'translate(546 210)', airport)
  ].join('\n')
}

function version(stacked) {
  return {
    body: () => signature(stacked),
    fill: stacked ? '#24272a' : '#323232',
    notes: 'The two signatures share the bird in the open sky, the three waves and the same set of outlined letters. The rule, colour and spacing follow each source.',
    fidelityNote: stacked
      ? 'The bird is an opening. The soft mask in the airport’s lease restores the clear areas lost in the earlier extraction. Curves and spacing are approximate.'
      : 'Measured against the primary colour PNG. The fine tips of the feathers and the letter curves are approximate.'
  }
}

export const campbellRiver = {
  'airport-cybl-colour': version(false),
  'airport-cybl-ybl-stacked-2024': version(true)
}
