import { typeface } from './gallery/lettering.mjs'
import measured from './arm-scrolls.json' with { type: 'json' }
import { escapeXml } from './contours.mjs'
import { Resvg } from '@resvg/resvg-js'

// The measurements record the centre of each printed capital, its slope
// in degrees and the ink width and height. Do not straighten the ribbons.
const number = x => +x.toFixed(7)

function letters(id, [label, family, bounds], colour, weight = 0) {
  const face = typeface(family)
  const chars = [...label.replaceAll(' ', '')]
  if (chars.length !== bounds.length) throw Error('Check the lettering on ' + label)
  const paths = chars.map((c, i) => {
    const [x, y, angle, width, height] = bounds[i]
    const glyph = face.glyphForCodePoint(c.codePointAt(0))
    if (!glyph.id) throw Error('Missing outline for ' + c)
    // Reserve the descender of Q and space for accents outside the cap height.
    const box = c === 'Q' ? 'O' : c === 'Ê' ? 'E' : c
    const { minX, minY, maxX, maxY } = face.glyphForCodePoint(box.codePointAt(0)).bbox
    const sx = number(width / (maxX - minX))
    const sy = number(height / (maxY - minY))
    const extra = weight ? ` stroke="${colour}" stroke-width="${number(weight / sy)}" stroke-linejoin="round"` : ''
    return `    <path transform="translate(${x} ${y}) rotate(${angle}) scale(${sx} ${-sy}) translate(${number(-(minX + maxX) / 2)} ${number(-(minY + maxY) / 2)})"${extra} d="${glyph.path.toSVG()}"/>`
  })
  return `  <g id="${id}" aria-label="${escapeXml(label)}" fill="${colour}">\n${paths.join('\n')}\n  </g>`
}

// Clear the old type inside the new panel before tracing the rest. Keep
// the painted folds, turnbacks and any relief visible behind the panel.
function scroll(panels, { decoration = '', ground } = {}) {
  const paths = panels.map(({ name, d, outline, stroke, paper, transform = '', text }) =>
    `<g id="${name}-scroll" transform="${transform || 'translate(0 0)'}">
  <path fill="${paper}" stroke="${outline}" stroke-width="${stroke}" stroke-linejoin="round" d="${d}"/>
${text}
</g>`).join('\n')
  return {
    remove({ data, info: { width, height } }) {
      const masks = panels.map(({ d, stroke, transform }) =>
        `<path transform="${transform || 'translate(0 0)'}" stroke="black" stroke-width="${stroke}" d="${d}"/>`).join('')
      const image = new Resvg(`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">${masks}</svg>`).render()
      const pixels = image.pixels
      // Where the panel forms the lower silhouette, clear any faded
      // remains of the old outline down to the edge of the paper.
      if (ground) for (let x = ground[0]; x < ground[1]; x++) {
        let p = ((height - 1) * width + x) * 4 + 3
        while (p >= 0 && pixels[p] < 150) p -= 4 * width
        if (p >= 0) for (; p < pixels.length; p += width * 4) data[p] = 0
      }
      for (let i = 3; i < pixels.length; i += 4) if (pixels[i] >= 150) data[i] = 0
    },
    add: decoration + paths
  }
}

function northVancouver(first) {
  // Both registrations retain the same inscription and the same three
  // folds. The paper of the earlier impression is distorted near the edges.
  const settings = first
    ? { outline: '#998a81', paper: '#fffdfb', stroke: .68 }
    : { outline: '#6d443b', paper: '#fffefe', stroke: 1.05 }
  const fit = first ? [
    '',
    'matrix(1.005 -.008 .013 1 -2.98 -1.74)',
    'matrix(1.0109 -.0254 .0276 1.0127 -10.96 1.36)'
  ] : []
  const shapes = [
    first
      ? 'M30.4 455.5C64.4 473.3 149 426.9 162 445C174 459 133 470.9 126 484C92 486 61 506.7 33.5 486Q35 465 30.4 455.5Z'
      : 'M26.1 451.6C59 470 134 437.1 155 442.4C184.6 450.5 129 467 122 483.3C95 482.3 57.7 507.1 31.3 486.7C33.2 475 32.1 461.2 26.1 451.6Z',
    'M127.5 498C182.1 546.5 306.1 551.1 365.5 496.7Q360.9 517 363.5 536.1C297.9 580.3 202.5 582.5 127.8 533.6Q133.4 516.6 127.5 498Z',
    'M333.5 461C323 448 337 440 355 445.7C385 452.1 422 480.8 464.4 466Q457.7 475.9 459.7 495.3C450 507.7 424 503.1 408 498.2C392 493.9 380 486 367 484.8C360.8 475.4 343.3 470.5 333.5 461Z'
  ]
  return scroll(shapes.map((d, i) => ({
    name: 'north-' + i, ...settings, d, transform: fit[i],
    text: first && !i
      ? '<g transform="matrix(1.029 .0352 .0441 1.0932 -26.49 -44.18)">' + letters('panel-0', measured.north[0], '#384665') + '</g>'
      : letters('panel-' + i, measured.north[i], first ? '#384665' : '#535894')
  })), { ground: [125, 371] })
}

function burnaby() {
  return scroll([{
    name: 'burnaby', paper: '#f3eee5', outline: '#382b28', stroke: 1.35,
    d: 'M88.1 550.6Q99.4 539 105.6 521.1C130 521.3 187.1 563.3 248 563.3C308 563.3 366.4 523.7 383.1 521.6Q391 541 400.4 550.9C369 549.4 310 592.6 248 592.9C190.4 593.3 118.4 551.4 88.1 550.6Z',
    text: letters('by-river-and-sea', measured.burnaby[0], '#233968', .19)
  }])
}

function langley() {
  // The two clauses are separated by a space in the painted ribbon.
  const gold = `<linearGradient id="fold" x2="100%" y2="0%">
    <stop stop-color="#ba7932"/><stop offset=".11" stop-color="#f9e2b0"/>
    <stop offset=".46" stop-color="#edd199"/><stop offset=".88" stop-color="#fae5bb"/>
    <stop offset="1" stop-color="#bc823b"/>
  </linearGradient>\n`
  return scroll([{
    name: 'langley', paper: 'url(#fold)', outline: '#572908', stroke: 1.55,
    d: 'M78 527.8C78.4 537.9 162.1 584.4 239.4 584.4C322.7 584.4 399.7 536.8 401.3 527.8Q398.4 548 400.4 566.9C396.2 578.2 319.5 620.6 231.3 618.3C167.4 619.7 83.9 588.6 78 567.7Q80.2 546.7 78 527.8Z',
    text: letters('strength-of-purpose', measured.langley[0], '#57250a', .49)
  }], { decoration: gold, ground: [81, 397] })
}

export function mottoScroll(id) {
  if (id === 'cha-610-arms-1') return bcit()
  if (id === 'cha-1370-arms-1') return dawsonCreek()
  if (id === 'cha-748-arms-1') return township()
  if (id === 'cha-822-arms-1') return mapleRidge()
  if (id === 'cha-1564-arms-1') return mission()
  if (id === 'cha-587-arms-1') return princeGeorge()
  if (id === 'cha-523-arms-1') return oliver()
  if (id === 'cha-3735-arms-1') return powellRiver()
  if (id === 'cha-1558-arms-1') return tumblerRidge()
  if (id === 'cha-1501-arms-1') return whiteRock()
  if (id === 'cha-1449-arms-1' || id === 'cha-1460-arms-1') return northVancouver(id === 'cha-1449-arms-1')
  if (id === 'cha-1502-arms-1') return burnaby()
  if (id === 'cha-1812-arms-1') return langley()
}

export function inscription(key, colour, weight) {
  return letters('inscription', measured[key][0], colour, weight)
}

function powellRiver() {
  // The point of the shield interrupts the first S. The slab has a
  // separate front edge and both sides slope in towards the shield.
  const top = 'M151 366L162.6 347.7H233.6L246.2 354.8L257.4 347.7L327 348.2L340 366.6Z'
  const text = `<g id="ora-solis" fill="#996332" aria-label="ORA SOLIS">
    <path fill-rule="evenodd" d="M183.8 351.6C192 351.6 190.8 362.7 182.7 362.7C174.6 362.7 176.8 351.6 183.8 351.6ZM183.8 352.9C179.9 352.9 177.8 361.3 182.7 361.3C186.9 361.3 189 352.9 183.8 352.9Z"/>
    <path fill-rule="evenodd" d="M194 352H202C207 352 207.4 356 202 357Q204 357.5 205 360.5L206.5 362H203Q202.8 357.2 197.8 357.2L197.4 361L199 362H193L194.7 361L195.7 353ZM198.1 353L197.8 356.3C204.8 356.3 205 352.7 198.1 353Z"/>
    <path fill-rule="evenodd" d="M210 362L217.5 352H220L226.2 362H221.9L222.6 361L221.2 358H215.1L213 361L214 362ZM216 356.8H220.4L218.3 353.6Z"/>
    <path d="M252 352.5Q255 351.7 257.5 352.7L257.2 354.6Q254 352.8 250.4 353.9C249 356.5 258.2 354.9 258.2 359Q258 363.4 247 361.5V359.4Q252.4 362.4 255.3 359.8Q256.3 358.5 251 357.4Q247 356.5 247.8 354.9Z"/>
    <path fill-rule="evenodd" d="M266.6 352C274.7 352 274.5 362.6 266.4 362.6C258.8 362.6 258.7 352 266.6 352ZM266 353C262 353.4 262.5 361.6 266.7 361.5C271 361.4 270.3 352.8 266 353Z"/>
    <path d="M274 352H279.5L278.2 353L278.8 361H283.3L284.6 359H285V362H274L276.1 361L275.5 353ZM287 352H292L291 353L292.3 361L294 362H289L290 361L288.3 353ZM305 352.4L305.4 354.7Q299.4 351.8 299.2 354.9C300 357 308.5 355 308.2 359.6Q307.6 363.4 298.1 361.5L297.9 359.3Q303 362.3 305.5 359.6C305.9 357.2 297.4 358.7 296.9 354.7Q296.8 351.5 305 352.4Z"/>
  </g>`
  return scroll([{ name: 'ora', text, d: top, outline: '#251808', paper: '#fce7c4', stroke: 1.35 },
    { name: 'base', text: '', d: 'M151 366L340 366.6V373L151 372.4Z', outline: '#331e0c', paper: '#e6bc89', stroke: 1.6 }])
}

function tumblerRidge() {
  const ink = '#1e1652'
  const points = [[227.5, 385.1], [223.7, 389.1], [231.3, 388.6], [228, 393]]
    .map(([x, y]) => `M${x} ${y - 1.95}l1.9 1.9 -1.9 2 -1.9 -1.9Z`).join('')
  return scroll([{
    name: 'tumbler', paper: '#fef9df', outline: '#3c1215', stroke: 1.7,
    d: 'M111 394.4C142 394 187 372 244 372C311 372 359 397 379.3 398.4Q375 403.3 373.6 421.4Q371.4 431.3 359.5 427.3C275 396.5 222.8 400 134 425.7Q122 430 121 416.4Q118.8 402.1 111 394.4Z',
    text: letters('invitatio', measured.tumbler[0], ink, 1.06) +
      `<path fill="${ink}" d="${points}"/>` + letters('prosperitati', measured.tumbler[1], ink, 1)
  }])
}

function oliver() {
  const faces = [
    'M39.3 548.3C50.4 531.3 99 527.8 129.6 548.7C168.5 578.5 175.8 613.6 230.1 600Q226.5 620 233.5 633.3C209.5 645.2 172.4 638.3 143 612.6C110.2 583.1 88.2 554 42.4 588.8Q45 572 39.3 548.3Z',
    'M249.2 599.1C306 611.9 313.5 582 348 550.5C377 522 415 526.5 436 540.2Q431 566.1 434.6 582.8C385 552 365.5 582.4 335 609.4C309.4 633.4 278.5 644 247.4 633.4Q253 615.4 249.2 599.1Z'
  ]
  return scroll(faces.map((d, i) => ({
    name: 'oliver-' + i, paper: '#fff', outline: '#5b2f31', stroke: 1.8, d,
    text: letters(i ? 'blest' : 'borne', measured.waters[i], '#416985')
  })), { ground: [93, 380] })
}

function whiteRock() {
  const faces = [
    'M147 454C158 469 253.3 468.8 266 458Q263 462.2 264 479.8C243 492.6 165 490.4 145.6 477L147 461Z',
    'M56 476C59 468.6 130 427.7 150.5 432.3C169.7 440.3 126 455.6 148.8 462.6C124 453 79 494.7 59.5 497.5Q52 490.2 56 476Z',
    'M266 462C278.6 454.6 235.3 440.1 257.4 432.4C276 424.9 350 468.7 356.1 474Q361.6 486.5 356.2 498.7C338.7 495 284.8 452.4 266 462Z'
  ]
  return scroll(faces.map((d, i) => ({
    name: 'white-rock-' + i, paper: '#fff', outline: '#281d19', stroke: 1.8, d,
    text: letters(['commitment', 'culture', 'community'][i], measured['white-rock'][[1, 0, 2][i]], '#253061', .14)
  })), { ground: [61, 354] })
}

function dawsonCreek() {
  const rim = '<path d="M63 428C172 394 320 396 426 428L405 447C304 420 181 418.5 81 447Z" stroke="#c5884f" stroke-width="1.15" fill="none"/>' +
    '<path fill="#c38856" d="M64 428L73 426Q77 439 90 445L81 447ZM426 428L418 426L401 445L405 447Z"/>'
  const text = rim + letters('frontiers', measured.dawson[0], '#302521', .45) +
    '<circle fill="#dfa44b" cx="238" cy="415.7" r="2.2"/>' +
    letters('beginnings', measured.dawson[1], '#302521', .45)
  return scroll([{
    name: 'dawson', text, outline: '#6a3522', paper: '#fff', stroke: 1.8,
    d: 'M54.7 427.4C168.4 391.1 319.7 392.6 434.5 426.1L410.3 447.5Q406.6 451 401.5 449.6C297 422.5 181 421.9 84.7 450Q79.7 451 76.3 448Z'
  }], { ground: [56, 434] })
}

function township() {
  const paths = [
    'M54 537C106.1 542.4 172.4 485 220 509.2Q217.2 531 218.7 540.4C175.6 523 108 574.8 69 568.5Q63 566.5 54 537Z',
    'M151.5 547.2C201 599.5 294.8 603.6 335.8 545.6L354 575.2C307.2 634.1 195.7 642.2 134.4 577.5Z',
    'M272.5 505.7C326.9 488.4 392.7 539 441.4 533.6Q433 544 426.6 564C400.7 574 310.4 523.4 273.8 536.6Q276 519 272.5 505.7Z'
  ]
  const turn = `<linearGradient id="turnback">
    <stop stop-color="#fed83e"/><stop offset=".12" stop-color="#ffffff"/>
    <stop offset=".88" stop-color="#ffffff"/><stop offset="1" stop-color="#fdd931"/>
  </linearGradient>\n`
  return scroll(paths.map((d, i) => ({
    name: 'township-' + i, outline: '#40260b', paper: 'url(#turnback)', stroke: 2.2, d,
    text: letters(['nothing', 'without', 'effort'][i], measured['langley-township'][i], '#224f8a', .15)
  })), { decoration: turn, ground: [196, 293] })
}

function mission() {
  return scroll([{
    name: 'mission', outline: '#9e491d', paper: '#fffceb', stroke: 1.8,
    d: 'M77.4 520.3C109 543.7 191.4 565.3 251.1 565C320.7 565.1 400.3 541.5 425.9 519.9L429.5 541.1C426.5 563 319.5 597 251.1 596.3C176 595.8 83.2 561 73.5 549.4Z',
    text: letters('the-future', measured.mission[0], '#18351e', .19)
  }], { ground: [74, 430] })
}

function mapleRidge() {
  const ink = '#171860'
  const ornaments = [[48.3, 533.4], [266.4, 637.3], [445.6, 530.3]]
    .map(([x, y]) => `M${x} ${y - 3.8}l2.6 3.8 -2.6 3.8 -2.6 -3.8Z`).join('')
  const text = letters('rivers', measured.maple[0], ink, .11) +
    `<path fill="#d29816" d="${ornaments}"/>` + letters('peaks', measured.maple[1], ink, .11)
  return scroll([{
    name: 'maple', text, paper: '#fff', outline: '#391208', stroke: 2.35,
    d: 'M21 546.4Q30 532 34 518C84 501.5 112 622.3 245 621.4C375.2 621.1 404.9 506.1 460.8 514L470.9 544.4C432 524.6 390.8 654.4 245 655.4C130.5 655.1 58.2 527.8 21 546.4Z'
  }], { ground: [101, 392] })
}

function princeGeorge() {
  return scroll([{
    name: 'destiny', paper: 'url(#sides)', outline: '#623115', stroke: 1.6,
    d: 'M68.7 468.2Q87 441.1 96 441.1C116 439.9 165.9 524.9 244 524.5C327.9 524.3 360.8 441 398.7 441Q405 441 414.5 465C384.1 461 337.7 555.5 244 556.6C160.6 558.6 104.2 449.9 68.7 468.2Z',
    text: letters('shaping', measured['prince-george'][0], '#162571', .16)
  }], {
    decoration: '<linearGradient id="sides"><stop stop-color="#ffde41"/><stop offset=".096" stop-color="#fff"/><stop offset=".9" stop-color="#fff"/><stop offset="1" stop-color="#ffde41"/></linearGradient>',
    ground: [110, 374]
  })
}

function bcit() {
  const paths = [
    'M52 455Q81 489 149 455C169 448 180 450 177 458Q169 465 169 489C151 487.4 110 526 64 502Q56 499 52 455Z',
    'M169 488C190 495.4 302 503 320 489.4Q310 501 307 516Q303 527.7 248 528.1Q186 526.8 181.5 517Q179 495.9 169 488Z',
    'M309 457.4C300 431 392 501.5 434 468.2L429.1 497C423.4 538 333 487 315 493.8Q329.5 476 309 457.4Z'
  ]
  return scroll(paths.map((d, i) => ({
    name: 'bcit-' + i, outline: '#764017', paper: '#fff', stroke: 1.45, d,
    text: letters(['quisque', 'dominus', 'summi'][i], measured.bcit[i], '#1163ad', .8)
  })), { ground: [54, 432] })
}
