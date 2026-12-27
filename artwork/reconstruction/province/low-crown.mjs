// The 1935 report and three other impressions separate the low open crown
// from the later domed cut. Local drawing grids below are 4 units per pixel.
import { lowCrownInk } from './impressions.mjs'
import { inscription } from './print-mottos.mjs'
import { print, caption } from './printing.mjs'

const ink = '#191818'
const paper = '#ffffff'
const path = (d, width = 5, fill = 'none') => `<path stroke-width="${width}" fill="${fill}" d="${d}"/>`
const layer = (id, x, y, content) => `<g id="${id}" transform="translate(${x} ${y}) scale(.25)">\n${content}\n</g>`
const set = (count, fn) => Array.from({ length: count }, (_, i) => fn(i)).join('\n')
const fraction = x => +x.toFixed(2)

// Follow the relative density of the dots on the two supporters. Dots
// outside the hand-drawn contour are removed by the clipping path.
function stipple(id, tone, d, x0, y0, [l, t, r, b]) {
  const dots = []
  for (let row = 0, y = t; y <= b; y += 9, row++) {
    for (let x = l + (row % 2) * 4.5; x <= r; x += 9) {
      const f = tone(x0 + x / 4, y0 + y / 4)
      const radius = fraction(Math.min(4.45, Math.sqrt(Math.max(0, f - .1)) * 4.92))
      if (radius < .95) continue
      dots.push(`M${fraction(x - radius)} ${y}a${radius} ${radius} 0 1 0 ${2 * radius} 0a${radius} ${radius} 0 1 0 ${-2 * radius} 0Z`)
    }
  }
  return `<defs><clipPath id="${id}"><path d="${d}"/></clipPath></defs>
  ${path(d, 6, paper)}
  <path clip-path="url(#${id})" fill="${ink}" stroke="none" d="${dots.join('')}"/>`
}

function stag(tone) {
  const neck = 'M362 217Q335 261 359 310Q380 343 426 360Q415 377 410 411C387 461 333 452 300 512Q279 546 299 566L315 548Q338 602 280 637L288 749L325 764L308 736L306 662Q312 651 335 636Q410 588 401 551Q421 532 455 500Q520 453 546 416L585 421L560 463L551 466L535 498L577 473Q603 450 608 401Q603 391 546 380Q533 329 421 285L420 268L470 262L492 245L494 226L458 222Q441 203 398 209Q383 192 333 210Q348 223 362 217Z'
  const far = 'M409 500Q462 478 489 491Q528 506 474 590L577 636L557 660L540 658Q496 625 449 610Q468 584 452 551L377 548Z'
  return layer('stag', 0, 40, `
    <g id="antlers">
      ${path('M402 213C355 174 320 197 278 160Q219 137 171 127Q166 116 213 122Q190 104 183 65Q196 68 209 92Q224 113 256 121Q256 84 236 62Q268 67 275 131Q290 142 310 154Q309 124 284 84Q314 85 334 168L354 176Q340 147 347 119Q354 112 359 142L387 186L402 213Z', 5, paper)}
      ${path('M397 201Q399 137 356 108Q307 73 308 9Q315 9 320 54Q327 73 355 88Q367 78 370 70Q372 101 365 101L389 123Q395 77 356 42Q407 53 404 142L412 170Q439 135 421 84Q460 122 429 177Q459 173 477 131Q491 181 414 203Z', 5, paper)}
      ${path('M175 126L218 127M303 85L325 145M357 103Q401 132 398 176M426 182Q450 177 467 164', 3)}
    </g>
    ${path('M518 343L593 295L622 329L540 391Z', 6, paper)}
    ${path('M559 321L582 351M575 311L594 341M587 304L606 329', 4)}
    ${stipple('stag-far-leg', tone, far, 0, 40, [370, 485, 558, 651])}
    ${stipple('stag-profile', tone, neck, 0, 40, [277, 204, 607, 749])}
    ${path('M335 210Q366 203 381 218L365 226ZM419 239Q429 215 448 234ZM471 227L494 226L485 244L480 232ZM418 265L451 257L473 258L429 268ZM347 245Q335 302 392 337L426 359L430 391L441 360L523 379L486 364L518 368L435 336L468 342L384 301L415 307L363 269L372 282Z', 3, ink)}
    ${path('M351 230Q366 234 386 221M374 240L392 227M392 252L414 243M417 221L439 219M421 263L391 265M393 278Q497 292 543 364M421 360Q491 354 542 383M433 407Q496 427 544 416M309 537L321 550M463 547L494 528M456 598L467 596M514 630L534 619M560 463L577 471M552 479L565 474M286 649L305 659M287 733L309 735', 4)}
    ${path('M397 247Q409 249 418 243M410 294L467 314M395 301L452 321M428 326L481 346M464 322L509 344M486 343L518 371M471 354L527 369M398 331L431 343M408 272Q458 276 493 303M346 552L345 564M299 739L301 754M540 638L550 646', 5)}
  `)
}

function ram(tone) {
  const far = 'M189 387Q115 388 109 422C101 451 136 472 171 487L92 507L99 530L126 538L202 503L192 465L247 440Z'
  const side = 'M217 112L142 142L173 163Q147 185 94 211Q73 235 80 247L21 269Q6 319 38 369L42 382L67 393L64 362Q30 322 46 296L84 293Q109 371 174 394L215 431Q242 493 290 529L294 591L278 626L310 625L321 530Q276 461 296 440L310 455C342 358 237 338 215 268Q210 245 233 202Q252 180 245 119Z'
  return layer('ram', 229, 72, `
    ${path('M123 224L39 193L9 222L100 250Z', 7, paper)}
    ${path('M43 195L26 219M52 200L37 228M78 209L59 235', 4)}
    ${stipple('ram-far-leg', tone, far, 229, 72, [92, 382, 243, 532])}
    ${stipple('ram-profile', tone, side, 229, 72, [7, 113, 321, 621])}
    ${path('M129 85C119 37 173 -4 203 45L187 91L163 69L145 92ZM202 51C308 -11 360 131 242 147L226 120Q282 112 252 84L220 98Z', 7, paper)}
    ${path('M147 36L165 59M184 23L172 54M197 29L183 62M220 41L222 83M241 36L237 78M264 36L249 74M284 44L260 78M295 57L264 84M303 79L269 93M302 103L268 101M291 120L263 109M275 133L257 116M253 142L246 124', 4)}
    ${path('M143 77Q163 35 203 61L205 89Q235 68 251 84L223 108L236 143Q252 158 225 175Q203 171 182 160L153 151L123 160L116 137L143 110L106 94L113 85L138 93Z', 5, paper)}
    ${path('M155 106Q182 98 193 127L159 121ZM119 137L139 129L134 141L118 145ZM209 89L241 82L218 102ZM152 152Q191 161 208 191L208 178L226 198L220 187L236 188L242 151L211 164Z', 3, ink)}
    ${path('M142 87L164 71L180 83M139 99L172 90M134 148L151 147M133 142Q125 145 119 144M152 118Q165 112 173 121M181 129L188 128M111 202L146 198M76 248L142 213M80 294L124 291M36 366L57 359M51 377L59 388M153 382L190 391M286 449L295 417M185 482L192 481M116 503L126 530M292 526L315 510M295 592L312 601M288 615L301 610M253 132Q293 113 276 78M245 135L245 112M264 120L255 109', 5)}
  `)
}

function shield() {
  const rim = 'M45 29L414 29L414 380Q410 480 324 474Q267 466 228 506Q201 469 127 474Q48 474 45 394Z'
  const sun = 'M55 403L119 437Q106 395 49 387L132 414L59 348L154 400L95 298Q124 310 176 389L127 264L202 391Q184 334 172 240Q198 312 219 387L228 237L243 387Q249 314 274 269L262 389L333 264L282 396L367 302Q329 364 305 407L402 317L323 419Q359 398 409 350L338 443L407 409L351 468Q271 461 228 506Q196 466 119 474L59 440L98 452Z'
  return layer('shield', 135, 120, `
    <defs>
      <clipPath id="inside-shield"><path d="${rim}"/></clipPath>
      <clipPath id="flag-limit"><path d="M45 31H413V206H45Z"/></clipPath>
    </defs>
    ${path(rim, 6, paper)}
    <g clip-path="url(#inside-shield)">
      <g clip-path="url(#flag-limit)">
        ${set(18, i => path('M40 ' + (31 + i * 10) + 'H418', 3))}
        ${path('M37 17L418 221M421 18L39 221', 48, ink)}
        <g stroke="${paper}">${path('M37 17L418 221M421 18L39 221', 39)}</g>
        ${path('M42 17L414 217M416 18L41 219', 16, ink)}
        ${path('M229 17V214M35 119H420', 66, ink)}
        <g stroke="${paper}">${path('M229 17V214M35 119H420', 56)}</g>
        ${set(30, i => path('M' + (51 + 12.4 * i) + ' 99v40', 5))}
        ${set(4, i => path('M' + (211 + i * 12) + ' 27v184', 5))}
        ${path('M44 94H201M257 94H417M45 145H201M257 145H416M201 26V94M257 26V94M201 145V213M257 145V213', 4)}
        ${path('M168 83L201 100L207 79L224 102L231 68L242 101L257 77L264 99L291 81L269 144Q232 163 192 144Z', 5, paper)}
        ${path('M186 120Q232 110 274 120M189 131Q230 122 273 131M194 140Q230 133 270 140', 4)}
      </g>
      ${path('M45 206H414', 5)}
      ${set(3, j => set(5, i =>
        path(`M42 ${237 + i * 10 + j * 80}q30 9 62 0t62 0t62 0t62 0t62 0t66 0`, i === 0 ? 4 : 2.6)))}
      ${path(sun, 4.5, paper)}
      ${path('M101 445L57 414M123 422L56 389M154 400L98 301M177 389L133 276M202 383L177 251M219 380L228 237M243 386L270 281M263 386L325 279M284 398L365 303M302 402L397 327M323 418L404 356M343 443L405 412', 5)}
    </g>
    ${path(rim, 5)}
  `)
}

function crest() {
  const band = 'M36 353Q246 223 468 351L419 437L72 437Z'
  const stud = (x, y, radius) => `<circle cx="${x}" cy="${y}" r="${radius}" stroke-width="4.5" fill="${paper}"/>`
  const trefoil = `M0 -36Q-19 -17 -7 4Q-32 -21 -36 -4Q-38 11 -22 9Q-23 -4 -9 12L-14 19H14L9 12Q23 -4 22 9Q38 11 36 -4Q32 -21 7 4Q19 -17 0 -36Z`
  return layer('crest-and-crown', 130, 14, `
    <g id="crest-lion">
      ${path('M283 216L242 201L239 248L217 280L180 295L183 302L229 303Q256 302 257 268L283 230Z', 5, paper)}
      ${path('M159 164L160 205Q193 268 149 283L155 298L198 291Q211 281 211 254L218 216L271 217Q292 249 324 262L310 278L308 291L352 306Q368 263 339 215Q358 178 335 154L269 140Q240 136 218 114Z', 7, paper)}
      ${path('M333 172Q400 171 353 135Q324 120 258 118C217 112 231 67 272 86L281 106Q307 106 321 94L293 92L319 88Q290 78 272 76C214 48 204 128 254 134Q369 138 333 172Z', 5, paper)}
      ${path('M331 193L347 163M327 185L339 166M319 184L326 169M213 165L204 199M220 173L212 202M228 183L222 199M241 194L235 213M253 195L248 216M270 196L264 213M282 201L277 213M300 223L310 222M322 245L343 243M176 221L194 224M170 215Q200 222 213 196M167 297L169 289M186 295L187 287M184 237L193 239M172 278L169 291', 3)}
      ${path('M121 97L111 77L139 84Q165 74 194 82L214 75L210 99Q244 125 208 173L202 161L181 202L169 213Q136 192 119 160L113 153Q100 112 121 97Z', 6, paper)}
      ${path('M132 113L155 109L150 118L133 118ZM174 109L190 116L178 119ZM153 128L173 128L164 138ZM146 149L174 149L166 154Z', 4, ink)}
      ${path('M106 117Q99 141 126 168M112 130L115 153M120 171L135 184M121 112L123 100L133 98M134 174L133 161M149 162L151 180M178 179L190 152M162 178L167 195M202 112L202 137', 4)}
      ${path('M121 43Q155 21 214 42L200 78H139Z', 6, paper)}
      ${path('M145 38L150 72M194 36L187 74M135 63H204M152 50H178M165 32V61', 6)}
      ${stud(165, 34, 6)}
    </g>
    <g id="open-crown">
      ${path(band, 6, paper)}
      ${path('M52 374Q244 265 448 375L414 431L82 428Z', 6, ink)}
      ${set(22, i => {
        const x = 48 + i * 19.25
        return stud(x, fraction(295 + .00139 * (x - 248) ** 2), 8.5)
      })}
      ${set(5, i => `<g transform="translate(${94 + 78*i} ${[387,365,356,365,387][i]}) rotate(${[-28,-14,0,14,28][i]}) scale(${i % 2 ? 1.1 : .83})">${path(trefoil, 3, paper)}</g>`)}
      ${path('M74 401Q114 431 155 403Q205 431 249 397Q293 430 337 402Q385 432 426 396L421 419Q380 450 337 423Q294 452 251 420Q212 449 155 424Q112 449 79 423Z', 5, paper)}
      ${path('M207 294L224 282L246 335L267 280L288 293L265 357H236Z', 5, paper)}
      ${path('M223 334L242 344L233 322L264 323L257 344L278 335V376L260 366L268 390H231L239 366L223 375Z', 5, paper)}
      ${path('M230 228H269L266 264Q292 287 265 309H231Q206 286 232 263Z', 5, paper)}
      ${path('M221 291H278M249 267V298M239 244H260M249 229V257', 4)}
      ${path('M65 430H426V454H65Z', 5, paper)}
      ${set(8, i => path(`M${78 + i * 44} 442l15 -5l15 5l-15 5Z`, 3, ink))}
    </g>
  `)
}

function back() {
  return `<g id="forked-tails" fill="${paper}" stroke-width="1.5">
    <path d="M17 215Q27 217 37 214Q50 213 64 216Q74 218 95 212Q106 209 106 219L97 227L72 235Q53 228 39 231L21 232L39 224Z"/>
    <path d="M363 213Q349 214 340 211Q311 216 291 212Q276 210 278 220L309 232Q328 227 341 230Q350 229 363 231L335 220Z"/>
    ${path('M27 217L41 220M35 219L37 221M30 231L44 227M36 226L46 225M45 219L44 224M47 218L47 222M344 215L355 215M338 217L350 217M339 225L347 228M348 227L356 230M68 219L70 228M82 220Q102 224 105 214M279 215Q289 222 307 223', .85)}
    ${set(7, i => path(`M${59 + i * 1.3} 219v10M${93 + i * 1.7} 214v6M${284 + i * 1.8} 214v5M${312 + i * 1.25} 218v10`, .62))}
  </g>`
}

function front() {
  return `<g id="motto-scrolls" fill="${paper}" stroke-width="1.65">
    <path d="M64 248Q69 241 66 229C92 245 119 201 147 202L147 219C123 218 91 254 64 248Z"/>
    <path d="M238 201C262 199 281 235 315 231L317 245C288 257 261 220 238 217Z"/>
    <path d="M146 237Q154 235 161 237L158 248L143 243ZM227 236L239 236L242 243L227 247Z"/>
    <path d="M144 240Q192 264 239 240L244 257Q191 282 138 257Z"/>
  </g>`
}

let cached
async function block() {
  if (!cached) {
    const tone = await lowCrownInk()
    cached = `<g id="low-crown-engraving" fill="${paper}" stroke="${ink}" stroke-linejoin="round" stroke-linecap="round">
      ${back()}
      ${shield()}
      ${crest()}
      ${stag(tone)}
      ${ram(tone)}
      ${front()}
      ${inscription(11, ink)}
    </g>`
  }
  return cached
}

const note = 'The low, open crown and forked scroll follow the 1935 museum report. Stippling follows the tone of the available impressions. The crown details, engraved lines and individually outlined letters are interpretive.'
export const lowCrown = {
  10: {
    async build(input) {
      return print(input, note + ' The caption on the 1915 report is set in outlined Barlow Condensed Bold.',
        `<g transform="matrix(1.002692 -.007201 .014298 1.004854 20.459 -3.221)">${await block()}</g>
         ${caption([96, 286, 231, 18.8], [33, 314, 367, 21.4])}`)
    }
  },
  11: {
    async build(input) {
      return print(input, note, await block())
    }
  }
}
