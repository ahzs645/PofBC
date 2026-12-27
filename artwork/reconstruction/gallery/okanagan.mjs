import { contour } from '../contours.mjs'

import { inscribe } from './type-on-curve.mjs'

const positions = [
  [114.35, 325.22, -100.55, 25.9, 25.91],
  [111.87, 297.1, -90.12, 21.19, 26.05],
  [113.74, 268.78, -82.28, 28.04, 26.55],
  [117.11, 248.39, -76.33, 5.04, 24.8],
  [123.81, 228.28, -70.52, 30.23, 27.17],
  [137.55, 199.1, -60.74, 24.67, 24.56],
  [153.49, 174.39, -54.02, 25.2, 24.76],
  [171.6, 154, -44.6, 18.8, 25],
  [209.33, 125.57, -30.8, 25.23, 25.47],
  [225.85, 116.83, -26.76, 4.48, 26.16],
  [243.63, 110.01, -18.28, 23.71, 26.81],
  [270.13, 103.18, -10.83, 19.16, 26.48],
  [299.01, 98.43, -3.93, 25.3, 24.75],
  [317.49, 98.5, -0.05, 4.1, 26.18],
  [336.26, 101.09, 7.72, 26.43, 26.68],
  [363.73, 106.71, 17.52, 22.68, 24.68],
  [404.94, 127.53, 29.93, 21.27, 18.32],
  [423.29, 134.68, 34.57, 8.9, 24.79],
  [454.84, 163.81, 50.32, 26.58, 26.42],
  [472.46, 186.65, 58.26, 21.95, 25.8],
  [486.28, 211.88, 66.67, 23.33, 23.75],
  [496.72, 237.27, 71.66, 20.79, 24.51],
  [502.82, 265.84, 79.56, 26.5, 24.84],
  [504.57, 294.07, 90.51, 25.06, 23.49],
  [502.8, 320.68, 94.96, 17.15, 25.9],
  [210.04, 460.39, 27.92, 31.48, 25.76],
  [240.77, 474.31, 20.4, 26.41, 23.92],
  [270.61, 483.04, 11.5, 27.04, 23.53],
  [300.67, 486.75, 3.02, 24.56, 23.39],
  [330.2, 485.93, -7.23, 26.97, 24.33],
  [357.82, 480.54, -14.5, 28.41, 25.5],
  [388.02, 470.5, -24.12, 26.46, 24.08],
  [414.65, 456.41, -31.61, 24.02, 23.4],
]

const rays = [
  'M260 434L213 380L270 424Z',
  'M268 428L228 359L281 422Z',
  'M277 418L252 368L241 322L292 416Z',
  'M287 416L272 361L271 324L303 416Z',
  'M297 415L296 358L300 321L313 415Z',
  'M311 415L319 357L334 322L323 416Z',
  'M325 416L342 356L357 321L337 420Z',
  'M333 420L363 355L392 323L349 427Z',
  'M347 428L402 358L354 432Z',
  'M355 431L408 375L381 424Z',
]

// The stem, narrow bottom point and shield contours belong to the plaque.
// The upper flag has a tiny lower band on the crown and offset diagonal bars.
function shield() {
  return `<g id="apple" stroke="#241b15" stroke-width="2.8" stroke-linejoin="round">
  <path d="M301 190C300 178 295 158 304 148L312 149Q306 174 310 190" fill="#fffdf3"/>
  <defs>
  <clipPath id="apple-clip"><path d="M303 187C262 183 217 165 191 196C164 228 176 269 188 307Q200 361 235 413L259 437Q283 438 310 446Q348 432 380 424C415 372 441 289 440 231Q440 181 391 177C364 173 333 182 303 187Z"/></clipPath></defs>
  <g clip-path="url(#apple-clip)">
    <path d="M165 167H450V450H165Z" stroke="none" fill="#07184b"/>
    <g id="flag" fill="#fffdf3">
      <path d="M181 187L201 169L308 217L406 169L433 189L336 233L437 280L421 297L305 246L200 299L179 282L271 233Z"/>
      <path fill="#b4150d" d="M188 185L200 175L294 219H269Z M327 218L413 177L426 182L352 219Z M271 245H296L211 288H189Z M326 246H351L434 285H407Z"/>
      <path d="M291 172H327V217H445V250H327V291H291V250H168V217H291Z"/>
      <path fill="#c51c10" d="M295 171H322V223H448V244H322V291H295V244H166V223H295Z"/>
    </g>
    <g id="crown" fill="#f8d22a" stroke-width="2.2">
      <path d="M284 227L294 231L298 224L304 230L309 222L315 230L320 225L323 231L328 228L321 243H294Z"/>
      <path d="M293 239Q308 236 322 239L320 248H295Z"/>
      <path d="M295 243H320M303 238V243M313 238V243" stroke-width="1.5"/>
    </g>
    <g id="waves" fill="#fffdf3" stroke-width="1.5">
      <path d="M171 283C248 281 377 286 444 284V302Q421 297 400 301T362 301T322 301T280 301T236 302L177 304Z"/>
      <path d="M185 325Q290 322 432 323L428 339Q382 337 341 339L282 341L189 344Z"/>
      <path d="M198 364Q314 359 418 359L407 378L328 379L210 382Z"/>
    </g>
    <g id="setting-sun" fill="#ffdb0b">
      ${rays.map(d => `<path d="${d}"/>`).join('\n')}
      <path d="M249 441Q267 409 309 413Q345 414 365 433L311 452Z"/>
    </g>
  </g>
</g>`
}

const foldedBand = `<g id="ribbon" stroke="#24180e" stroke-width="2.3" stroke-linejoin="round" fill="#fffdf4">
  <path d="M107 380C96 354 89 327 89 295C89 174 188 78 308 77Q404 76 469 147C528 212 541 301 507 374L470 359C517 241 437 120 308 119C183 120 101 247 147 360Z"/>
  <path d="M147 440L185 418C256 485 364 478 434 414L472 431C392 530 232 534 147 440Z"/>
  <path d="M107 379L146 360Q180 368 186 418L147 440Q146 399 107 379Z M470 359L507 374Q474 388 472 431L434 414Q438 372 470 359Z"/>
  <path stroke-width="2" d="M115 375L130 386M121 372L135 382M127 369L141 379M133 367L147 376M139 364L153 374M145 419L151 437M152 416L158 433M159 411L165 430M166 409L172 426M174 405L179 421 M466 375L478 363M472 377L484 365M478 380L491 368M484 382L496 370M491 385L502 373 M440 401L437 415M447 403L443 418M453 407L450 420M459 408L456 423M465 412L462 425M470 417L468 428" fill="none"/>
</g>`

async function plate({ drawing: { native } }) {
  const inscription = inscribe('REGIONAL DISTRICT of CENTRAL OKANAGAN', positions,
    { id: 'inscription', type: 'arimo-400', fill: '#221b16' })
  const folds = await contour(native, (r, g, b, x, y) =>
    (x > 141 && x < 169 && y > 386 && y < 407) ||
    (x > 449 && x < 483 && y > 380 && y < 400) ? (243 - g) / 112 : 0,
  { id: 'unresolved-marks', fill: '#afa595', scale: 4, dust: 28 })
  return `<g id="round-plaque">
  <ellipse cx="308" cy="293" rx="266" ry="263" fill="#8b4919"/>
  <ellipse cx="308" cy="293" rx="243" ry="239" fill="#481f10"/>
</g>\n${shield()}\n${foldedBand}\n${inscription}\n${folds}`
}

export const okanagan = {
  'rd-central-okanagan-earlier-seal': {
    notes: 'The white band reads REGIONAL DISTRICT of CENTRAL and OKANAGAN. The provincial shield here has an apple stem, a pointed base and ten separate sun rays. The circular plaque is shown face-on.',
    fidelityNote: 'Two flat browns represent the wood. The band lettering is fitted in Arimo. Crown detail and a few diagonal joins are approximate. The small marks on the two ribbon folds are too indistinct to read.',
    body: plate,
  },
}
