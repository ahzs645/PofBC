// B.C. Centenary, 1858–1958. Construction coordinates for the two dated prints
// run from the tree tips at y=0 to the foot of CENTENARY at y=406. The axis
// through the little crown is x=0. The colour printing has its own proportions.
const path = (d) => `<path d="${d}"/>`
const at = (x, y, d) => `<path transform="translate(${x} ${y})" d="${d}"/>`
const pair = (drawing) => `${drawing}<g transform="scale(-1 1)">${drawing}</g>`

// Squared corners inside the chamfered display capitals, round stops on the baseline.
const initials = `
  <path d="M-69 21H-21L-11 31V62L-19 70L-11 78V112L-21 122H-69Z
    M-48 41V61H-32V41Z M-48 81V102H-32V81Z"/>
  <circle cx="-4.5" cy="117" r="5"/>
  <path d="M13 21H48L58 31V55H37V41H23V102H37V88H58V112L48 122H13L3 112V31Z"/>
  <circle cx="65" cy="117" r="5"/>`

const figures = {
  1: 'M0 0H7.5V38H0Z',
  8: 'M4 0H15L19 4V15L15.5 18.5L19 22V34L15 38H4L0 34V22L3.5 18.5L0 15V4Z M6.6 6V15.5H12.4V6Z M6.6 21.5V32H12.4V21.5Z',
  5: 'M0 0H18V6.5H7V14.5H15L19 18.5V34L15 38H4L0 34V27H7V31.5H12V21H4L0 17Z',
  9: 'M4 0H15L19 4V34L15 38H4L0 34V27H7V31.5H12V23H4L0 19V4Z M6.8 6.5V16.5H12.2V6.5Z'
}
const year = (x, second) => [1, second, 5, 8].map((number, i) => at(x + [0, 15, 42, 69][i], 193, figures[number])).join('')

const letters = {
  C: 'M29 12.3C26.6 9.9 24 9 20.6 9C14.9 9 10.7 13.7 10.7 20S14.9 31 20.8 31C24 31 27 29.9 29 27.8V39C26 40.3 23.2 41 20.1 41C9 41 0 32 0 20.2C0 8.7 9.1 -1 20.6 -1C23.4 -1 26.2 -.4 29 .9Z',
  E: 'M0 0H21V8.8H10.3V15.5H20.5V24.3H10.3V31.2H21V40H0Z',
  N: 'M0 0H10L27 23.9V0H37V40H27L10 16V40H0Z',
  T: 'M0 0H26V8.8H18.2V40H7.8V8.8H0Z',
  A: 'M0 40L14.4 0H26L40 40H29L26.5 33H13L10.3 40Z M15.6 25H24L19.9 11.6Z',
  R: 'M0 0H16C24.8 0 29 4.7 29 12.6C29 18.2 26.2 22.6 20.7 24L32.5 40H19.7L10.2 24.8V40H0Z M10.2 8V18H12C16.3 18 18.4 16.3 18.4 13S16.3 8 12 8Z',
  Y: 'M0 0H12.4L19.1 11L26 0H38L24 20.8V40H13.7V20.8Z'
}
const centenary = [...'CENTENARY'].map((letter, i) =>
  at([-152, -118, -92, -51, -21, 5, 45, 87, 115][i], 366, letters[letter])).join('')

// Gaps between the branch tiers carry the two dates. The inner ends stop
// at the shield so that the entire drawing works as a single ink on clear film.
const fir = `
  <path d="M-105 0C-103 12 -99 22 -91 30L-94 31Q-91 40 -81 47
    Q-85 51 -97 48Q-94 59 -88 66L-91 66Q-86 78 -76 92
    Q-81 95 -96 91Q-94 100 -87 105L-91 105Q-84 124 -69 136
    Q-82 138 -96 133Q-91 147 -81 153L-87 154Q-81 167 -69 182V185
    Q-109 182 -158 186Q-135 177 -121 153L-130 154Q-117 147 -113 133
    C-129 135 -139 143 -156 136Q-130 130 -119 106L-125 107Q-117 101 -114 91
    Q-128 97 -136 93Q-124 85 -117 69L-122 70Q-112 59 -110 50
    Q-122 54 -130 51Q-120 43 -116 32L-119 33Q-108 19 -105 0Z"/>
  <path d="M-144 241Q-109 239 -76 241L-69 247V275
    C-84 275 -94 269 -105 269C-124 270 -139 289 -173 270
    Q-158 266 -150 254L-157 254Q-148 249 -144 241Z"/>`
const trunk = 'M-112 266H-98L-97 347Q-97 352 -105 352Q-113 352 -113 347Z'

// Counterchanged diagonal bands follow the printed flag. Its centre is a
// coronet reserved out of St George’s cross, with a separate band at the foot.
const saltire = 'M-69 137H-53L-20 154H-36Z M17 154L50 137H66L33 154Z M-66 202L-33 185H-17L-50 202Z M20 185H36L69 202H53Z'
const quarters = 'M-69 143L-48 154H-69Z M-42 137H-17V150Z M17 137H40L17 149Z M69 142V154H46Z M-69 185H-46L-69 197Z M-40 202L-17 190V202Z M17 189L42 202H17Z M48 185H69V196Z'
const cross = 'M-69 159H-12V137H12V159H69V180H12V202H-12V180H-69Z'
const crown = 'M-11 177Q-11.8 171 -15 166L-9.5 168L-10.5 162L-5 165L-4.8 160L-1.6 163V161H-3.2V159H-1.5V157H1.5V159H3.2V161H1.6V163L4.8 160L5 165L10.5 162L9.5 168L15 166Q11.8 171 11 177Q0 174 -11 177Z M-10.8 179Q0 176.2 10.8 179V182Q0 184.8 -10.8 182Z'
const shield = 'M-69 137H69V287C69 304 60 306 43 308Q13 311 0 321Q-13 311 -43 308C-60 306 -69 304 -69 287Z'

// Sunlight is the paper. Draw the tapered shadow between each pair of rays
// and let the fine lines of water break at the leading edges of the rays.
const sea = `
  <path d="M0 210C9 215 21 209 32 209C47 209 56 215 69 211V291
    Q67 299 56 300Q63 296 66 288Q60 293 53 293Q63 287 67 274
    C61 279 56 286 49 286C59 276 58 269 68 259
    C57 263 54 276 43 280C53 269 52 255 64 244
    C53 248 48 270 35 274C47 260 41 244 55 231
    C40 239 42 259 26 269C35 249 29 233 40 220
    C25 231 27 253 16 265C20 247 14 231 21 212
    C9 227 15 248 5.7 263C1 248 6 225 0 210Z
    M3.4 217Q10 219 16 217L14.8 220Q10 222 4 220Z
    M6 229Q9 231 12 229L11.6 233Q9 234 6 232Z
    M22 215C38 211 51 219 68 215V218C52 222 40 214 21.5 218Z
    M21 223L31 221L27 226L20.5 228Z M21 236L24 235L20.5 245Z
    M42 222Q56 226 68 223V229Q56 232 39 228Z
    M37 236Q40 235 43 237L36 245Z M55 239L68 237V241L52 244Z
    M63 252L68 251V255L60 257Z"/>`

const printedShield = `
  <g data-part="shield">
    <path d="${cross} ${crown}"/>
    ${path(saltire)}
    ${path(quarters)}
    <g data-part="sun-and-water">${pair(sea)}</g>
    <path fill="none" stroke="currentColor" stroke-width="2.6" d="${shield}"/>
  </g>`

// A small mill, a buoy and the harbour on the other side. The skyline
// survives independently of the outline of the coast in the colour printing.
const waterfront = `
  <g data-part="waterfront">
    <path d="M-91 338V329H-88V313H-83V329H-80V315H-76V328H-71V325H-63V332H-57V328H-53V332H-50V319H-45V332H-40V350Q-47 356 -55 351V341H-59V351L-64 349V338Z
      M-92 341H-66V349Q-78 355 -92 350Z M-51 336V344H-48V336Z"/>
    <path d="M-24 329H-19V342L-14 345V350Q-21 354 -29 350V345L-24 342Z"/>
    <path d="M10 342H19V338H38L40 332H37V328H45V338H49V332H52V341H56V329H62V338H85V347H81V344H77V349H73V345H70V349H67V344H63V352H55L49 346L46 343L42 346L32 351H22L20 349L16 351L10 349Z
      M14 345V347H19V345Z M25 342V345H35V342Z
      M87 338H93V344H87Z"/>
  </g>`

const coast = `
  <g data-part="mountains" stroke="currentColor" fill="none" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round">
    <path d="M-114 329L-124 323L-130 330L-135 330L-140 337L-134 343L-132 351L-136 355
      Q-129 361 -119 354 Q-106 359 -94 354 Q-80 362 -68 354 Q-57 361 -45 355
      Q-37 361 -24 354 Q-14 361 -1 355 Q10 361 22 354 Q33 361 44 354 Q55 359 67 353
      Q80 359 91 354 Q99 359 111 353 Q117 351 125 356 Q139 361 142 350L140 344L126 338L112 334"/>
    <path d="M-98 324L-88 316M-84 313L-79 310L-73 312L-55 323L-44 317L-26 327L-16 323L-8 327L-1 324L8 329L20 326L26 329L47 316L56 319L73 331L80 329L98 338
      M-32 323L-22 318L-12 314 M12 314L32 325M19 326L11 335 M-14 325L-19 329
      M-123 337L-130 330 M-130 330L-114 335 M113 342L123 346L126 355"/>
  </g>
  <path d="M-98 341L-90 332V350H-98Z M91 341L98 335V349H91Z M112 339L124 346V351H112Z"/>`

// Staggered rows of scallops, narrowing towards the centre of the water.
const waves = (y, count, step) => {
  const edge = (width, rise) => `q${width / 2} ${rise} ${width} 0`.repeat(count)
  return path(`M${-count * step / 2} ${y}${edge(step, 6)}v4${edge(-step, 7)}Z`)
}

const print = (outline) => `
  <g data-part="initials"${outline ? ' fill="none" stroke="currentColor" stroke-width="2.5"' : ''}>${initials}
  </g>
  <g data-part="firs">${pair(fir)}</g>
  <g data-part="1858">${year(-166, 8)}</g>
  <g data-part="1958">${year(78, 9)}</g>${printedShield}${coast}
  <g data-part="trunks"${outline ? ' fill="none" stroke="currentColor" stroke-width="2.6"' : ''}>${pair(path(trunk))}</g>${waterfront}
  ${outline
    ? `<g data-part="waves">${[9, 7, 5, 3].map((n, i) => waves(365 + 17 * i, n, 27)).join('')}</g>`
    : `<g data-part="centenary">${centenary}</g>`}`

// Evergreen Press version. This drawing has finer, more numerous branches,
// a taller flag and a yellow sun outlined all the way to its base.
const spruce = `
  <path fill="#a03f20" d="M-129 176H-121V258L-125 262L-129 260Z"/>
  <path fill="#194f33" d="M-125 0Q-121 21 -113 35L-121 29Q-115 46 -107 57L-117 52
    Q-111 68 -103 75L-113 69L-98 94L-108 87Q-101 104 -94 112L-104 104
    Q-99 118 -91 129L-101 122L-89 144L-98 140L-87 160L-97 155L-83 176L-91 172
    Q-88 183 -83 193Q-105 191 -125 178C-143 186 -151 195 -172 201
    Q-164 194 -158 184L-171 191L-156 169L-169 176Q-158 166 -151 151L-161 157
    L-148 134L-158 140L-145 118L-157 126Q-147 114 -141 101L-151 109L-138 84L-146 90
    L-134 65L-142 72L-130 50L-141 56Q-132 44 -129 30L-136 35Z"/>`

const sunlight = `M0 107
  C-14 125 1 145 -6 166C-14 145 -12 123 -30 112C-19 124 -25 147 -18 167
  C-29 155 -31 127 -54 120C-38 131 -41 151 -30 171
  C-43 161 -46 140 -61 137C-50 146 -53 161 -39 178
  C-51 172 -57 152 -69 150C-57 161 -62 168 -47 185
  C-58 182 -64 165 -76 166C-68 170 -65 183 -53 193
  C-67 187 -67 182 -80 181Q-69 188 -57 201L-74 195L-60 206
  C-43 209 -13 208 0 223C13 208 43 209 60 206L74 195L57 201
  Q69 188 80 181C67 182 67 187 53 193C65 183 68 170 76 166
  C64 165 58 182 47 185C62 168 57 161 69 150C57 152 51 172 39 178
  C53 161 50 146 61 137C46 140 43 161 30 171
  C41 151 38 131 54 120C31 127 29 155 18 167
  C25 147 19 124 30 112C12 123 14 145 6 166C13 143 -3 128 0 107Z`

const colourShield = 'M-83 23H83V179C83 207 63 206 40 209Q11 212 0 223Q-11 212 -40 209C-63 206 -83 207 -83 179Z'
const colour = `
  <g fill="#14659c">
    <path d="M-135 234H-128V265H-135Z M126 240H139L136 247H126Z"/>
    <g transform="translate(3 -242) scale(1.33 1.45)">${waterfront}</g>
    <g data-part="waves">${waves(282, 10, 20)}${waves(314, 5, 20)}</g>
  </g>
  <g data-part="firs">${pair(spruce)}</g>
  <g data-part="shield">
    <path fill="#ffffff" d="${colourShield}"/>
    <g transform="translate(0 -152.9) scale(1.2 1.285)" data-part="flag">
      <path fill="#21689c" d="${quarters}"/>
      <path fill="#bd1325" d="${saltire} ${cross}"/>
      <path fill="#f4ce00" transform="translate(0 65) scale(.66 .62)" d="${crown}"/>
    </g>
    <path d="${sunlight}" fill="#f4ce00" stroke="#41533b" stroke-width="2.3"/>
    <path fill="none" stroke="#284969" stroke-width="2.4" d="${colourShield}"/>
  </g>`

export const BC_CENTENARY = [
  { id: 'black', label: 'Black', ink: '#000000', viewBox: [-173, 0, 346, 407], body: print(false),
    hint: 'Solid B.C. initials above the dates, with CENTENARY below the waterfront.' },
  { id: 'gold', label: 'Gold', ink: '#b37b14', viewBox: [-211.06, 0, 422.12, 412],
    hint: 'The wider print has outlined initials and trunks, with four rows of waves below.',
    body: `<g transform="scale(1.22 .97)">${print(true)}</g>` },
  { id: 'colour', label: 'Colour', viewBox: [-172, 0, 344, 322], body: colour,
    hint: 'The Evergreen Press emblem has a taller shield, fine boughs and no lettering.' }
]
