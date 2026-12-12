// These are reversible 3D interpretations of the photographed specimens.
// The source SVG and the original 3D profile are never edited.
const early = 'ranger-metal-early'
const green = ['ranger-metal-green-full', 'ranger-metal-green-inset']
const caps = ['parks-cap-simple', 'parks-cap-full', 'parks-cap-dogwood']

// Centrelines on a 50 by 80 grid. Keep the straight 1 and curved 7 visible in
// S11, the wide 2s in S12 and the tall, narrow bowls of the 6s in S17.
const strokes = {
  0: 'M25 0Q2 0 2 24V55Q2 80 25 80Q48 80 48 55V24Q48 0 25 0Z',
  1: 'M11 14L27 1V80',
  2: 'M3 19C5 -7 48 -8 47 20C46 42 6 49 3 79H48',
  4: 'M38 80V0L1 54H50',
  6: 'M44 12C41 2 31 -2 21 1C3 6 1 33 3 56C5 88 46 87 47 56C48 24 6 25 3 52',
  7: 'M1 1H49C33 26 17 45 15 80',
  9: 'M5 68Q11 80 24 80C44 80 50 57 47 24C44 -9 3 -8 3 24C3 55 43 55 47 28'
}

// Horizontal pitch, centre line scale, stroke and centre of the plaque in
// the Patcher shield template. The dimensions are estimates from the individual crops.
const serials = {
  174: [68, 0.95, 11, 911], 229: [98, 1.10, 17, 911],
  266: [68, 1.05, 12, 912], 120: [57, 0.96, 13, 905],
  672: [74, 0.93, 13, 964], 1229: [62, 0.82, 15, 966]
}

function detail (parent, component, d, width = 0) {
  const path = parent.ownerDocument.createElementNS(parent.namespaceURI, 'path')
  path.setAttribute('data-component', component)
  path.setAttribute('d', d)
  path.setAttribute('fill', width ? 'none' : '#c3cdd3')
  if (width) {
    path.setAttribute('stroke', '#65726c')
    path.setAttribute('stroke-width', String(width))
    path.setAttribute('stroke-linecap', 'round')
  }
  parent.appendChild(path)
  return path
}

// The folded ends lie on both sides of the same centreline. Each has a
// hollow behind a brighter lip. The return below the green band turns down.
function bothEnds (template, component, d, width = 0) {
  const left = detail(template, component, d, width)
  const right = left.cloneNode(false)
  right.setAttribute('transform', 'translate(1000 0) scale(-1 1)')
  template.appendChild(right)
}

function greenScrolls (template) {
  const upper = template.querySelector('[data-component="park-ranger-upper-ribbon"]')
  const lower = template.querySelector('[data-component="park-ranger-lower-ribbon"]')
  if (!upper || !lower) return
  upper.setAttribute('d', 'M132 275Q500 21 868 275Q906 316 839 365Q500 138 161 365Q94 316 132 275Z')
  lower.setAttribute('d', 'M171 672Q500 895 829 672Q884 695 905 749Q500 1048 95 749Q116 695 171 672Z')
  bothEnds(template, 'fold-reverse', 'M128 275Q86 325 163 365Q209 380 228 346Q244 307 211 316L179 338Q189 312 128 275Z')
  bothEnds(template, 'fold-lip', 'M143 356Q164 334 207 317Q235 308 229 339Q222 371 173 370Q192 360 201 343Q177 359 143 356Z')
  bothEnds(template, 'fold-seam', 'M158 361Q202 371 220 343M147 351Q176 331 214 321', 3)
  bothEnds(template, 'fold-reverse', 'M96 748Q78 767 93 792L168 856L196 813Z')
  bothEnds(template, 'fold-lip', 'M94 746Q87 774 125 795L179 831L167 859Q89 814 82 778Q79 761 94 746Z')
  bothEnds(template, 'fold-seam', 'M97 763Q100 783 174 831', 4)
  const inset = template.querySelector('[data-component="historical-framed-armorial-badge"] > path')
  inset?.setAttribute('d', 'M404 339Q325 340 324 414L321 591Q321 659 402 666Q500 678 598 666Q679 659 679 591L676 414Q675 340 596 339Z')
}

// Narrow flutes, the rolled return and a slight arc on the lower inscription.
function capScroll (template) {
  const paths = template.querySelectorAll(':scope > path[data-role="border"]')
  if (paths.length !== 4) return
  // End each wing at the central plaque so its rim cannot cut through the arms.
  const wing = 'M10 290Q69 333 172 287Q260 252 346 273L351 334Q272 324 142 392Q39 420 13 374Z'
  paths[0].setAttribute('d', wing)
  paths[0].setAttribute('stroke', 'none')
  const right = paths[0].cloneNode(false)
  right.setAttribute('transform', 'translate(1000 0) scale(-1 1)')
  template.appendChild(right)
  bothEnds(template, 'wing-rim', 'M332 271Q260 252 172 287Q69 333 10 290L13 374Q39 420 142 392Q260 330 330 333', 4)
  const panel = template.querySelector('[data-component="historical-framed-armorial-badge"] > path, path[d^="M405 8"]')
  panel?.setAttribute('data-component', 'cap-panel')
  const curl = 'M11 298Q6 265 52 274Q82 282 125 268L65 261Q55 232 97 229Q157 223 160 262L154 299Q57 341 11 298Z'
  paths[1].setAttribute('d', curl)
  paths[2].setAttribute('d', curl)
  paths[2].setAttribute('transform', 'translate(1000 0) scale(-1 1)')
  const parks = template.querySelector('[data-caption="PARKS"]')
  const lower = parks ? 462 : 487
  paths[3].setAttribute('d', 'M259 366Q500 446 741 366L751 ' + lower + 'Q500 ' + (lower + 82) + ' 249 ' + lower + 'Z')
  const band = 'M265 365Q253 342 324 337L360 303H640L676 337Q747 342 735 365Q500 445 265 365Z'
  detail(template, 'scroll-band', band)
  const grooves = []
  for (let i = -37; i <= 37; i++) {
    const t = i / 38
    const top = Math.abs(t) < 0.63 ? 306 : 338 + Math.pow(Math.abs(t), 6) * 8
    grooves.push('M' + (500 + t * 221) + ' ' + top + 'L' + (500 + t * 228) + ' ' + (402 - 40 * t * t))
  }
  detail(template, 'scroll-flutes', grooves.join(''), 3.1)
  bothEnds(template, 'fold-reverse', 'M72 252Q99 220 143 243Q144 267 76 266Z')
  bothEnds(template, 'fold-lip', 'M62 246Q68 270 141 244Q137 276 69 267Z')
  bothEnds(template, 'fold-seam', 'M16 292Q36 321 144 294', 4)
  for (const caption of ['BRITISH', 'COLUMBIA']) {
    const group = template.querySelector('[data-caption="' + caption + '"]')
    for (const glyph of group?.children ?? []) {
      const transform = glyph.getAttribute('transform')
      const first = transform.match(/^translate\(([\d.]+) [\d.]+\) rotate\([^)]+\)/)
      if (!first) continue
      const x = Number(first[1])
      const u = (x < 500 ? x : 1000 - x) - 174
      const y = 342 - 22 * Math.tanh(u / 66)
      const angle = (x < 500 ? -17 : 17) / Math.cosh(u / 65) ** 2
      const scale = caption === 'BRITISH' ? '1 .82' : '.96 .94'
      glyph.setAttribute('transform', transform.replace(first[0], 'translate(' + x + ' ' + y + ') rotate(' + angle + ') scale(' + scale + ')'))
    }
  }
  const line = parks ?? template.querySelector('[data-caption="PARKS BRANCH"]')
  line?.setAttribute('transform', parks ? 'translate(30 114) scale(.94 .76)' : 'translate(10 48) scale(.98 .91)')
  for (const path of line?.children ?? []) {
    const transform = path.getAttribute('transform')
    const x = Number(transform?.match(/translate\(([\d.]+)/)?.[1])
    if (!Number.isFinite(x)) continue
    const offset = (x - 500) / 200
    path.setAttribute('transform', 'translate(0 ' + (-24 * offset * offset) + ') ' + transform.replace('rotate(0.00000)', 'rotate(' + (-10 * offset) + ')'))
  }
}

// Centre the medallion on the button. The old drawing puts it below
// the centre, and leaves the crown's arches and cap undecorated.
function constable (template) {
  for (const circle of template.querySelectorAll(':scope > path[data-role="border"]:not(:first-of-type)')) {
    circle.setAttribute('transform', 'translate(0 -65)')
  }
  const title = template.querySelector('[data-caption="BRITISH COLUMBIA"]')
  title?.setAttribute('transform', 'translate(40 8) scale(.92 .92)')
  template.querySelector('[data-caption="DEPARTMENT OF FORESTS"]')?.setAttribute('transform', 'translate(0 14)')
  // The photographed band carries a cross between two small fleurs.
  const fleur = 'M407 481C381 466 366 494 388 508Q384 489 405 501L408 521H397V529H435V521H424L426 501Q447 489 443 508C465 494 450 466 424 481Q438 462 415 438Q393 462 407 481Z'
  bothEnds(template, 'crown-fleur', fleur)
  detail(template, 'crown-fleur', 'M480 481L490 483L488 465H512L510 483L520 481V505L509 500L513 523H487L491 500L480 505Z')
  detail(template, 'crown-gem', 'M493 496L500 483L507 496L500 509Z')
  detail(template, 'crown-gem', 'M376 620Q500 637 624 620Q503 671 376 620Z')
  const arch = 'M331 414Q353 320 484 336L500 343L516 336Q647 320 669 414'
  detail(template, 'crown-arch', arch, 9)
  const beads = []
  for (let i = 0; i <= 20; i++) {
    const a = Math.PI * i / 20
    const x = 500 + 165 * Math.cos(a)
    const y = 451 - 122 * Math.sin(a)
    beads.push('M' + (x - 9) + ' ' + y + 'a9 9 0 1 0 18 0a9 9 0 1 0 -18 0Z')
  }
  detail(template, 'crown-beads', beads.join(''))
  detail(template, 'crown-arch', 'M346 451Q381 489 412 416Q436 488 500 447Q564 488 588 416Q619 489 654 451M485 336L500 445L515 336', 8)
  detail(template, 'crown-beads', 'M478 292L486 275H514L522 292L510 306H490Z')
  for (const node of template.querySelectorAll('[data-component="crown-beads"], [data-component="crown-arch"]')) {
    node.setAttribute('transform', 'translate(0 65)')
  }
}

// Broken horizontal ripples and the two engraved slopes on S21. Preserve
// the source mountain ridge and the upper edge of the lake.
function landscape (template) {
  for (const wave of template.querySelectorAll(':scope > path[d^="M230 "]')) wave.remove()
  // End at the inside of the oval rim. The narrow ripples sit above this field.
  detail(template, 'lake', 'M199 839H801A329 472 0 0 1 199 839Z')
  const water = [
    'M275 871l101 2m14 0h29M543 874h38m24 -5l95 3',
    'M313 891l65 -3m-21 10l71 -2M561 897l88 3m-43 -11l94 1',
    'M343 912l53 -1m14 5l45 -3M533 913h62m13 -1h49',
    'M281 937l90 -3m33 2h29M573 934l49 -2m10 4l60 -2',
    'M302 953l114 2m-50 15l90 -4M531 954h69m10 12l57 1'
  ]
  detail(template, 'ripples', water.join(''), 5)
  detail(template, 'shore', 'M223 831Q279 787 326 791L479 839H220ZM521 839L622 805Q680 781 778 831V839Z')
  const hatching = []
  for (let x = 251; x < 450; x += 12) {
    const height = 8 + 30 * Math.exp(-(((x - 320) / 63) ** 2))
    hatching.push('M' + x + ' 836v-' + height + 'M' + (1000 - x) + ' 836v-' + (height * 0.91))
  }
  detail(template, 'shore-hatching', hatching.join(''), 3.8)
}

// The two oval forestry badges have solid tiers of branches around the
// trunk. Keep their separate silhouettes and the gap above FOREST.
function pineStudy (root, pine, lands) {
  for (const line of pine.querySelectorAll('path[stroke-width]')) line.remove()
  const levels = lands ? [14, 51, 88, 124, 159, 196] : [14, 55, 101, 154, 211, 268]
  const spans = lands ? [24, 36, 49, 60, 66, 76] : [22, 34, 46, 61, 74, 85]
  for (const [i, y] of levels.entries()) {
    const reach = spans[i] + (i % 2 ? 2 : -1)
    const l = 100 - reach
    const r = 100 + reach
    const drop = y + (lands ? 30 : 38)
    // Broader, darker boughs show between the polished tips of the needles.
    if (i > 0) {
      detail(pine, 'pine-shadow', 'M100 ' + (y - 5) + 'Q' + l + ' ' + (drop - 21) + ' ' + (l - 2) + ' ' + (drop + 13) +
        'l12 -8l-1 8L97 ' + (y + 25) + 'L' + (r - 10) + ' ' + (drop + 12) +
        'l-2 -8l14 7Q' + r + ' ' + (drop - 20) + ' 100 ' + (y - 5) + 'Z')
    }
    detail(pine, 'branch', 'M100 ' + y + 'Q' + (l + 7) + ' ' + (drop - 19) + ' ' + l + ' ' + (drop + 4) +
      'l13 -10l-2 9l14 -13L100 ' + (y + 16) + 'L' + (r - 24) + ' ' + (drop - 10) +
      'l14 12l-3 -10l13 11Q' + (r - 5) + ' ' + (drop - 19) + ' 100 ' + y + 'Z')
    if (i >= 1) {
      const needles = []
      for (const sign of [-1, 1]) {
        for (let j = 1; j <= 3; j++) {
          const point = reach * j / 4
          const tip = drop - 7 + (j % 2) * 5 + sign * 2
          const x = 100 + sign * point
          needles.push('M100 ' + (y + 4) + 'Q' + x + ' ' + (y + 12) + ' ' + (x + sign * 3) + ' ' + tip + 'L' + (x - sign * 6) + ' ' + (tip - 6) + 'Z')
        }
      }
      detail(pine, 'pine-tips', needles.join(''))
    }
  }
  if (lands) {
    // Leave vertical space for the V in SERVICE. SVGLoader cannot apply
    // the catalogue's clip path around the letters.
    pine.querySelector('path')?.setAttribute('d', 'M100 0L94 35L96 397H104L105 35ZM96 489Q93 531 87 551L44 574L12 592Q50 595 79 580L95 569L108 566L132 582L170 589L195 587L151 568L118 550Q108 531 104 489Z')
    detail(pine, 'root-mound', 'M6 592Q48 582 75 561L98 539L120 560Q144 582 193 589Q102 616 6 592Z')
    detail(pine, 'root-groove', 'M37 591Q72 585 96 559M71 596L96 575M113 564Q137 581 164 590M110 576L126 594', 4)
    for (const word of ['FOR', 'EST', 'SERVICE']) {
      const line = root.querySelector('[data-caption="' + word + '"]')
      line?.setAttribute('transform', word === 'SERVICE' ? 'translate(40 5) scale(.92 1)' : 'translate(65 -12) scale(.87 1)')
    }
  }
}

export function prepareStudy (root, family) {
  const template = root.querySelector('[data-template]')
  if (template?.getAttribute('data-template') === 'parks-cap-scroll-badge') capScroll(template)
  if (template?.getAttribute('data-template') === 'forest-constable-crown-roundel') constable(template)
  const pine = root.querySelector('[data-component="historic-pine"]')
  if (pine) pineStudy(root, pine, family === 'lands-metal-oval')
  if (family === 'tree-metal-oval' && template) landscape(template)
  const flower = root.querySelector('[data-component="five-petal-dogwood"]')
  if (flower) {
    flower.querySelector('path[stroke-linejoin]')?.setAttribute('data-role', 'disc')
    for (const petal of flower.querySelectorAll('path[transform]')) {
      petal.setAttribute('d', 'M0 0C-28 -23 -57 -41 -42 -71Q-34 -82 -15 -87Q-6 -96 2 -91C16 -85 34 -87 43 -71C56 -52 36 -25 0 0Z')
      const vein = petal.cloneNode(false)
      vein.setAttribute('d', 'M0 -29Q-4 -45 -2 -69M-7 -28Q-21 -38 -24 -57M7 -28Q21 -38 25 -58')
      vein.setAttribute('stroke-width', '1.5')
      vein.setAttribute('fill', 'none')
      flower.appendChild(vein)
    }
  }
  const plain = family === early
  if (!plain && !green.includes(family)) return
  if (!plain && template) greenScrolls(template)
  const plate = root.querySelector('[data-component="serial-plaque"]')
  const labels = Array.from(root.querySelectorAll('[data-caption]'))
  const number = labels.find((n) => Object.hasOwn(serials, n.getAttribute('data-caption')))
  if (!plate || !number) return
  const digits = number.getAttribute('data-caption')
  const [pitch, scale, width, y] = serials[digits]
  // The plate is a narrow, polished tab on the early shield. The enamel
  // edition has a shallow, flared tab following the bottom of the badge.
  plate.setAttribute('d', plain
    ? 'M348 838H652Q668 838 668 855V962Q668 981 652 981H348Q332 981 332 962V855Q332 838 348 838Z'
    : 'M354 907Q500 938 646 907L669 1004Q500 1054 331 1004Z')
  plate.setAttribute('stroke-width', plain ? '9' : '7')
  number.replaceChildren()
  for (let i = 0; i < digits.length; i++) {
    const digit = root.ownerDocument.createElementNS(root.namespaceURI, 'path')
    const x = 500 + (i - (digits.length - 1) / 2) * pitch
    const sx = digits === '266' ? 0.86 : digits === '229' ? 1.29 : scale
    digit.setAttribute('d', plain && digits[i] === '1' ? 'M25 1V79' : strokes[digits[i]])
    digit.setAttribute('transform', `translate(${x} ${y}) scale(${sx} ${scale}) translate(-25 -40)`)
    digit.setAttribute('fill', 'none')
    digit.setAttribute('stroke', '#18202a')
    digit.setAttribute('stroke-width', String(width))
    digit.setAttribute('stroke-linecap', 'round')
    digit.setAttribute('stroke-linejoin', 'round')
    number.appendChild(digit)
  }
  for (const group of labels) {
    const name = group.getAttribute('data-caption')
    if (plain && name === 'BRITISH COLUMBIA') group.setAttribute('transform', 'translate(42 -1) scale(.916 .93)')
    if (plain && name === 'PARK RANGER') {
      group.setAttribute('transform', 'translate(-21 51) scale(1.042 .93)')
      Array.from(group.children).forEach((path, i) => {
        path.setAttribute('transform', 'translate(' + (i < 4 ? -10 : 10) + ' 0) ' + path.getAttribute('transform'))
      })
    }
    // Leave more space between the letters of the two enamel inscriptions.
    if (!plain && (name === 'BRITISH COLUMBIA' || name === 'PARK RANGER')) {
      group.setAttribute('transform', name === 'BRITISH COLUMBIA'
        ? 'translate(-38 -4) scale(1.076 1)' : 'translate(-82 -17) scale(1.164 1)')
      for (const glyph of group.querySelectorAll('path[transform]')) {
        glyph.setAttribute('transform', glyph.getAttribute('transform').replace('scale(', 'scale(.85 1) scale('))
      }
    }
  }
}

export function studyTexture (family, fallback) {
  if (family === early) return 'struck'
  if (family === 'forest-fire-officer-metal' || family === 'lands-metal-oval' || family === 'tree-metal-oval') return 'bronze'
  return fallback
}

export function studyFinish (piece, look, family) {
  const enamel = green.includes(family)
  const ranger = family === early || enamel
  if (ranger && piece.component === 'serial-plaque') {
    return piece.kind === 'fill'
      ? { ...look, color: '#aebac4', thickness: 0.48, bevel: 0.055, roughness: 0.135 }
      : { ...look, color: '#dce2e3', thickness: 0.61, bevel: 0.09, roughness: 0.22 }
  }
  if (ranger && /^\d+$/.test(piece.caption)) {
    return { part: 'recess', color: '#11161d', metalness: 0.48, roughness: 0.56, thickness: 0.23, bevel: 0 }
  }
  if (enamel && piece.caption && piece.kind === 'stroke') {
    return { ...look, color: '#cdd6d3', thickness: 0.255, bevel: 0, roughness: 0.3 }
  }
  if (enamel && look.part === 'enamel') {
    return { ...look, color: '#004a25', roughness: 0.44, metalness: 0.16, thickness: piece.caption ? 0.31 : 0.18 }
  }
  if (ranger && look.part === 'ground') return { ...look, color: '#abb2b5', roughness: 0.39 }
  if (ranger && look.part === 'plate') {
    const inset = family === 'ranger-metal-green-inset'
    return { ...look, color: inset ? '#9aa4a6' : '#363e44', roughness: inset ? 0.52 : 0.35 }
  }
  if (caps.includes(family) && look.part === 'plate') return { ...look, color: '#838d97', roughness: 0.4 }
  if ((ranger || caps.includes(family)) && look.part === 'lettering') {
    return { ...look, color: '#bcc4cd', thickness: 0.57, bevel: 0.235, bevelSegments: 3, roughness: 0.235 }
  }
  if (piece.component === 'cap-panel') return { ...look, color: piece.kind === 'fill' ? '#858c8d' : '#d2d9da', roughness: 0.39, thickness: piece.kind === 'fill' ? 0.5 : 0.72 }
  if (piece.component === 'wing-rim') return { ...look, color: '#b6c3cb', thickness: 0.41 }
  if (piece.component === 'fold-reverse') return { ...look, color: '#4c575e', thickness: 0.46, bevel: 0.12, roughness: 0.42 }
  if (piece.component === 'fold-lip') return { ...look, color: '#c9cdd0', thickness: 0.75, bevel: 0.16, roughness: 0.24 }
  if (piece.component === 'fold-seam') return { ...look, color: '#58646b', thickness: 0.96, bevel: 0.02, roughness: 0.45 }
  if (piece.component === 'scroll-band') return { ...look, color: '#78838b', thickness: 0.15, bevel: 0.02 }
  if (piece.component === 'scroll-flutes') return { ...look, color: '#d3d4da', thickness: 0.3, bevel: 0.06 }
  if (family === 'forest-constable') {
    if (piece.component === 'crown-gem') return { ...look, color: '#535457', thickness: 1.02, roughness: 0.52 }
    if (piece.component === 'crown-fleur') return { ...look, color: '#dcd9cf', thickness: 0.89, bevel: 0.12, roughness: 0.35 }
    if (piece.component === 'crown-beads') return { ...look, color: '#e0dcd2', thickness: 0.82, bevel: 0.21 }
    if (piece.component === 'crown-arch') return { ...look, color: '#b5b3ab', thickness: 0.7 }
    if (look.part === 'plate') return { ...look, color: '#d4d1cd', metalness: 0.53, roughness: 0.65 }
    if (piece.caption) return { ...look, color: '#191814', metalness: 0.18, roughness: 0.62 }
    if (look.part === 'ground') return { ...look, color: '#e6e4dc', metalness: 0.36, roughness: 0.48 }
  }
  if (family === 'forest-fire-officer-metal' || family === 'lands-metal-oval' || family === 'tree-metal-oval') {
    if (piece.component === 'root-mound') return { ...look, color: '#97714b', thickness: 0.73, roughness: 0.52 }
    if (piece.component === 'pine-shadow') return { ...look, color: '#323733', thickness: 0.39, bevel: 0.07, roughness: 0.66 }
    if (piece.component === 'pine-tips') return { ...look, color: '#8d6239', thickness: 0.71, roughness: 0.48 }
    if (piece.component === 'lake') return { ...look, part: 'ground', color: '#313d3c', thickness: 0.205, bevel: 0, metalness: 0.54, roughness: 0.63 }
    if (piece.component === 'shore') return { ...look, color: '#875433', thickness: 0.32, roughness: 0.62 }
    if (piece.component === 'ripples') return { ...look, color: '#886142', thickness: 0.25, roughness: 0.63 }
    if (piece.component === 'root-groove' || piece.component === 'shore-hatching') {
      return { ...look, color: '#372a22', thickness: piece.component === 'root-groove' ? 0.99 : 0.50, roughness: 0.65 }
    }
    if (look.part === 'ground') {
      const color = family === 'lands-metal-oval' ? '#272830' : family === 'tree-metal-oval'
        ? piece.share > 0.7 ? '#2c3637' : '#825333' : '#412d21'
      // Leave real clearance above the outer oval when the badge bends.
      const inset = family === 'tree-metal-oval' && piece.share <= 0.7
      return { ...look, color, metalness: 0.58, thickness: inset ? 0.15 : look.thickness }
    }
    if (look.part === 'lettering' || look.part === 'rim' || look.part === 'emblem' || look.part === 'detail') {
      const color = family === 'lands-metal-oval' ? '#77582c' : piece.component === 'forest-service-conifer' ? '#714524' : '#895c3d'
      return { ...look, color, metalness: 0.78, roughness: 0.59, bevelSegments: 2 }
    }
  }
  return look
}

// Give the dark chasing and the polished high points distinct levels.
// A shared height lets bevels bury the smaller marks in the model.
export function studyEmblem (piece) {
  const component = piece.emblem.getAttribute('data-component')
  if (component === 'five-petal-dogwood') {
    const dot = piece.kind === 'fill' && piece.paint === '#65726c'
    const edge = piece.kind === 'stroke'
    const centre = piece.role === 'disc'
    Object.assign(piece, {
      color: dot ? '#f0f2ed' : edge ? '#54616b' : centre ? '#53606a' : '#87949d',
      thickness: dot ? 0.9 : edge ? 0.64 : centre ? 0.5 : 0.31,
      roughness: dot ? 0.21 : edge ? 0.52 : 0.35,
      bevel: Math.min(piece.bevel, edge ? 0.02 : 0.11)
    })
  }
  if (component === 'plateforge-historical-arms') {
    Object.assign(piece, { color: '#dae0e5', roughness: 0.34 })
  }
  if (component === 'uploaded-bc-modern-arms') {
    // Two distinct heights on the composited outlines avoid face flicker.
    const chase = piece.paint === 'rgb(101, 114, 108)' || piece.paint === '#65726c'
    Object.assign(piece, {
      color: chase ? '#475159' : '#e2e4e4',
      thickness: chase ? 0.29 : 0.47,
      roughness: chase ? 0.58 : 0.36,
      bevel: 0
    })
  }
}
