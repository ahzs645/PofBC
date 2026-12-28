import { contour, decode } from '../contours.mjs'
import { print } from './printing.mjs'
import { surface } from './relief.mjs'
import { typeface } from '../gallery/lettering.mjs'

const gilding = '281d12 432e1c 674a2c 977443 b39257 d7ad64 e4c680 f4dfaa fff0c8'
const china = '2e201a 564028 856744 a38565 c0aa8b dbc9b0 eee0d0 fdf1dc fffdfa'
const metal = '1c1411 251e19 352c24 544335 796752 927853 ac916b c6aa7a dac49a f2e4bc fff2d9'
const red = '451712 731f16 9f2c1f c94932 e36d58 f7ad97'
const pieces = {
  lion: [[237,8,113,119], metal + ' ' + gilding, `M253 43L254 39Q248 18 264 20L265 13L274 13L276 19Q293 20 284 44L285 55L281 58L283 67Q320 70 334 64Q340 58 331 57L320 62Q284 73 293 48Q298 39 322 44L341 43Q339 53 326 53L306 48Q287 59 312 61L325 56Q342 47 344 63Q342 74 330 75L336 89Q349 91 344 118L334 122L309 120L310 114Q317 108 320 98L284 99L282 122L251 125L260 87Q249 71 253 57L250 53Z M275 88Q280 91 289 86Q299 75 303 82L301 96H280Z M309 97L310 82Q315 72 316 86L315 96Z`],
  crown: [[239,95,107,102], metal + ' ' + gilding + ' ' + red, `M287 101L298 102L296 118L324 117Q342 118 341 146L334 155L328 175L332 185L330 194L256 195L252 185L258 173L251 155Q241 150 248 132Q253 118 268 118L288 118Z`],
  helmet: [[169,105,249,183], china + ' ' + gilding + ' ' + red, `M248 261L242 264L209 256Q214 239 224 233Q200 220 202 202L183 186Q173 172 174 162L193 167Q194 155 207 139Q199 119 219 111L222 141L218 167L239 159Q237 179 223 190Q209 215 244 217Q244 193 260 189L333 192Q345 214 360 208Q373 204 356 184L341 157L362 167L361 133L358 109Q376 109 374 138Q387 144 387 168L407 159Q414 157 410 172Q405 185 388 192L380 213L372 226L382 247L346 244L344 260L330 264Q311 276 292 279Q279 286 265 275Z`],
  ram: [[344,155,204,373], china + ' ' + metal + ' ' + gilding, `M451 209Q435 191 456 161Q452 187 462 192Q464 162 485 174L485 184Q505 171 519 182L545 170Q544 178 532 190C547 219 528 249 495 234Q493 269 472 288L468 310L480 333Q507 368 498 399L505 417L496 462L501 491L495 500Q489 524 474 522L475 514L467 516L471 492Q467 487 477 472Q487 434 478 426Q457 413 455 393Q426 407 442 421L444 433Q393 439 375 453L366 452L365 465L353 473L354 449L351 445L366 437Q394 431 417 421L400 391L396 394L393 399Q403 414 398 421L391 411L395 423L388 419L377 398L389 367Q393 340 408 313L382 265L382 279L355 280Q370 257 376 245L386 245L399 264Q423 252 441 248L454 237L443 240Q430 249 430 237L438 234L446 220Z M507 204Q519 191 522 205Q526 219 514 220Q502 218 507 204Z M418 326L449 361Q416 360 402 371L411 343Z`],
  stag: [[53,140,214,397], metal, `M109 212Q70 204 64 197Q71 200 80 200Q58 187 60 178L70 190Q69 177 73 160L75 194L83 200Q77 188 80 187L88 202L95 204Q89 192 92 186L101 206L116 209Q106 184 114 179L125 209L131 205Q124 185 131 180L134 199L148 173L143 149Q149 150 152 165L160 146Q161 159 152 180L162 174Q157 186 146 190L134 210Q140 206 147 201L140 214Q154 220 169 219Q177 216 174 225L169 229L154 230Q145 232 155 235L170 234Q173 240 165 242L136 244Q143 250 176 254Q188 259 193 268L208 252Q220 239 237 267L248 283H230L216 262L202 280L218 301L216 357L211 370L197 393Q192 394 193 386Q184 396 184 385Q183 377 195 368L190 362L196 342L196 322Q190 315 143 318Q133 318 127 303Q127 315 140 319L188 321Q179 346 160 371L184 373Q178 393 197 394Q197 408 185 425L251 441L265 477L259 474L252 462L257 479Q251 483 242 458Q232 452 161 435Q171 411 151 402Q139 431 123 442L132 484L145 507L141 511L146 531L138 530L126 517L115 509L109 502L108 481L98 445L99 410L88 420L104 370Q111 348 130 327L118 301Q88 281 98 235Q103 232 104 227Q78 224 69 206Q85 208 109 212Z`]
}
async function group(input, name) {
  const [bounds, inks, shape] = pieces[name]
  return surface(input, { name, bounds, inks: [...new Set(inks.split(' '))].join(' '), shape,
    size: Math.max(...bounds.slice(2)) * 3, dust: 10, tolerance: .37 })
}

function shield() {
  const shape = 'M209 280L381 277L381 341Q382 438 296 476Q210 438 210 341Z'
  const arms = 'M205 355Q224 357 239 351T270 352Q281 357 294 352T325 351Q340 356 349 353T385 354'
  return `<g id="arms" stroke="#312519" stroke-width="1.5" stroke-linejoin="round">
    <defs>
      <clipPath id="plate"><path d="${shape}"/></clipPath>
      <linearGradient id="gilding" x1="0" y1="0" x2="0" y2="1">
        <stop stop-color="#f5e1a5" offset="0"/><stop stop-color="#dfc17d" offset=".55"/><stop stop-color="#c29e5f" offset="1"/>
      </linearGradient>
    </defs>
    <g clip-path="url(#plate)">
      <path fill="#f3e8d9" d="${shape}"/>
      <g id="union" transform="rotate(-.5 296 310)" stroke-width=".8">
        <path fill="#20213c" d="M207 276H382V341H207Z"/>
        <path fill="none" stroke="#f7ecdc" stroke-width="17" d="M204 276L387 344M202 343L387 275"/>
        <path fill="#c23a2c" d="M206 279L277 302H258L207 287ZM309 302L376 276H389L315 302ZM205 342L272 317H286L220 341ZM308 317H331L389 335V344Z"/>
        <path fill="none" stroke="#faebd6" stroke-width="20" d="M205 310H386M295 278V342"/>
        <path fill="#b63628" d="M287 274H303V301H385V317H303V341H287V317H205V301H287Z"/>
        <path d="M284 304L287 316Q296 320 301 316L306 304L300 311L299 304L296 310L293 304L290 310Z" fill="url(#gilding)"/>
        <ellipse cx="294.8" cy="316.5" rx="6.7" ry="2.4" fill="#e7c473"/>
      </g>
      <g id="waves" fill="none" stroke="#24253e" stroke-width="17">
        <path d="${arms}"/><path d="${arms}" transform="translate(0 32)"/><path d="${arms}" transform="translate(0 64)"/>
      </g>
      <g id="sun" fill="url(#gilding)" stroke-width=".95">
        <path d="M269 447L225 413L241 417L272 434L252 397L244 364L278 431L295 352L306 431L348 365L322 438L367 411L347 446L296 478Z"/>
        <path d="M267 436Q249 424 248 413Q247 407 239 401C229 394 237 392 223 377Q233 378 238 388Q243 398 252 400Q265 403 267 436Z"/>
        <path d="M286 435Q279 423 278 407C278 397 265 388 271 360Q278 373 278 382Q279 392 286 400L290 435Z"/>
        <path d="M303 434Q300 408 310 393C315 381 310 373 322 361Q322 376 316 389L315 406L312 427Z"/>
        <path d="M325 437Q327 419 339 413Q346 409 347 399C350 384 364 389 370 378Q368 390 358 398C352 406 353 417 341 421Z"/>
        <path d="M249 455Q294 402 343 455L299 481Z"/>
      </g>
    </g>
    <path fill="none" d="${shape}"/>
  </g>`
}

function flowers() {
  // Seven flowers, each made of six individually cut pieces. Keep their
  // orientations and positions, including the two above the motto.
  const positions = [
    [191,462,14,1],[410,460,-9,1],[178,574,11,1],[241,577,-11,1.06],
    [301,580,4,1.07],[367,577,12,1.02],[430,570,-10,.99]
  ]
  const stems = positions.map(([x,y,a]) => {
    const leaves = [-168, -119, -55, -18, 17, 42].map(turn =>
      `<g transform="rotate(${turn})"><path fill="#15231e" stroke="#131715" stroke-width="1.25" d="M8 0Q25 -15 44 -2Q34 14 8 0Z"/><path stroke="#3c4632" stroke-width=".73" d="M9 0L41 -3"/></g>`)
    return `<g transform="translate(${x} ${y}) rotate(${a})">${leaves.join('')}</g>`
  }).join('\n')
  const dogwood = positions.map(([x,y,angle,k],i) => {
    const petals = [0, 60, 120, 180, 240, 300].map((turn, j) =>
      `<path transform="rotate(${turn})" stroke="#44372a" stroke-width=".8" fill="${['#f6eada','#e6d8c6','#f4e7d4'][(j+i)%3]}" d="M0 0L-10 -16Q-3 -26 10 -17Z"/>`).join('')
    return `<g id="dogwood-${i+1}" transform="translate(${x} ${y}) rotate(${angle}) scale(${k})">
      ${petals}
      <circle r="4.7" fill="url(#gilding)" stroke="#403224" stroke-width="1.2"/><circle cx="-1.1" cy="-1.8" r="1.45" fill="#fff5f0"/>
    </g>`
  }).join('\n')
  return `<g id="compartment">${stems}\n${dogwood}</g>`
}

async function letterPaths(input) {
  const { native } = await decode(input.source, { crop: [110, 470, 371, 81] })
  // Exclude the boundary of the ribbon and the undercut at both ends. The
  // hoof touches the S and P. Fit those two to the exposed portions.
  const words = [
    ['LENDOR',[155,170,187,204,223,237]],
    ['SINE',[264,286,301,322]],
    ['OCCASU',[355,375,392,408,432,454]]
  ]
  const paths = []
  for (const [word, starts] of words) {
    const path = await contour(native, (r,g,b) => (235 - r) / 207, {
      id: word.toLowerCase(), fill: '#191a32', corner: .89, tolerance: .44, scale: 6, dust: 15,
      component: ({ x, y, w, h }) => starts.some(n => Math.abs(n - (x + 110)) < 1.8)
        && (y + 470 > 473 && y + 470 < 530) && w < 22 && h >= 13 && h < 25
    })
    paths.push(path)
  }
  const f = typeface('tinos-700')
  const initial = [['S',129.6,542.7,-19,12.6],['P',146.7,535.6,-26,13.1]].map(([letter,x,y,angle,width]) => {
    const g = f.glyphForCodePoint(letter.codePointAt(0))
    const { minX, minY, maxX, maxY } = g.bbox
    const path = g.path.mapPoints((a, b) => [
      width * ((a - minX) / (maxX - minX) - .5),
      18 * (.5 - (b - minY) / (maxY - minY))
    ]).toSVG()
    return `<path id="initial-${letter}" transform="translate(${x} ${y}) rotate(${angle})" stroke="#191a32" stroke-width=".68" d="${path}"/>`
  })
  return `<g id="painted-letters" aria-label="SPLENDOR SINE OCCASU" fill-rule="evenodd" fill="#191a32">
    ${initial.join('\n')}
    <g transform="translate(110 470)">${paths.join('\n')}</g>
  </g>`
}

async function ribbon(input) {
  return `<g id="scroll" stroke="#302523" stroke-width="1.4" stroke-linejoin="round">
    <path fill="#9a2e21" d="M100 523Q123 479 145 481L158 504L141 529Z M176 536Q187 548 201 543Q202 528 227 526Q238 525 225 531L193 552Z M250 494L274 494L271 516Q254 510 250 494Z M328 519L325 491L348 491Q345 512 328 519Z M373 525Q403 523 425 537L413 549Z M444 496L469 469Q500 481 505 502L493 525Z"/>
    <path fill="#f5eadb" d="M130 485Q141 478 155 483L177 487L204 531Q192 551 179 534L152 499Q144 481 130 485Z M400 531L440 474Q447 470 468 470Q480 470 472 476Q469 469 461 478L432 542Q422 550 416 540Z"/>
    <path fill="#f2e7d6" d="M253 498Q256 523 296 522Q338 519 346 491L353 536Q327 567 253 541Z"/>
    <path fill="#f9efe2" d="M100 522Q109 538 150 519L252 469Q259 466 265 474L279 498L273 517L271 515Q282 484 250 499L153 547Q133 558 115 550Q108 545 100 522Z"/>
    <path fill="#f4e9d9" d="M323 496L327 519L331 516Q322 492 349 493C375 497 423 537 475 547Q492 550 496 542L505 506Q494 522 456 506C405 488 364 463 354 467Q339 465 323 496Z"/>
  </g>\n${await letterPaths(input)}`
}

export async function sculpture(input) {
  const parts = [flowers(), await ribbon(input),
    '<path fill="#b54332" stroke="#571c13" stroke-width=".63" d="M149 235Q163 237 176 232Q178 237 165 238L152 237Z M433 252L453 234L454 239Z"/>']
  for (const name of ['helmet','lion','crown','stag','ram']) parts.push(await group(input, name))
  parts.push(shield())
  return print(input,
    'Elek Imredy’s painted sculpture as seen from the front. The shield, dogwoods and ribbon are redrawn. The supporters, helmet, crown and crest follow the photographed relief. Tinos outlines complete the first S and P beneath the hoof. The modelling and hidden edges are approximate.',
    parts.join('\n'))
}
