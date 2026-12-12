// Experimental readings of the collector board. Each starts with the same
// physical proportions as its photograph, in a normalized drawing space.
import { add, caption, component, find } from './studyParts.js'
import { setCaption } from './outlinedCaption.js'

function reset(root, width, height) {
  while (root.firstChild) root.removeChild(root.firstChild)
  root.setAttribute('viewBox', '0 0 ' + width + ' ' + height)
}

const arc = (cx, cy, rx, ry, upper = true) => ({ type: 'ellipse', cx, cy, rx, ry, upper })

export function ferryRoundel(root, face) {
  reset(root, 100, 100)
  const cream = '#eee8ce'
  const dark = '#14251e'
  add(root, 'circle', { cx: 50, cy: 50, r: 48, fill: '#095337' })
  caption(root, face, 'BRITISH COLUMBIA', cream, arc(50, 50, 29, 29), 85, 10.6, 1.3)
  caption(root, face, 'FERRY CORPORATION', cream, arc(50, 50, 39.6, 39.6, false), 116, 10.6, 1.9)
  for (const x of [15.5, 84.5]) add(root, 'circle', { cx: x, cy: 50, r: 1.6, fill: cream })
  // The archive photograph shows a dark centre, narrow divisions and veins.
  const flower = add(root, 'g', { 'data-study-layer': 'dogwood', stroke: dark })
  for (let i = 0; i < 5; i++) {
    const petal = add(flower, 'g', { transform: 'rotate(' + (72 * i - 6) + ' 50 50)' })
    add(petal, 'path', { d: 'M47 45Q46 41 42 36Q40 33 44 31L50 27L56 31Q60 33 58 36Q54 41 53 45Z', fill: cream, 'stroke-width': 2.1, 'stroke-linejoin': 'round' })
    add(petal, 'path', { d: 'M50 45L46 36L49.5 41L50 33L51 41L54 37L51 45Z', fill: dark, stroke: 'none' })
  }
  add(flower, 'circle', { cx: 50, cy: 50, r: 6.6, fill: dark })
}

export function ferryArch(root, face) {
  reset(root, 100, 50)
  const ink = '#c49b4e'
  add(root, 'path', { d: 'M2 47C4 -13 94 -13 98 47Z', fill: '#191624', stroke: '#191624', 'stroke-width': 1.5 })
  add(root, 'path', { d: 'M6 43C11 -7 89 -7 94 43Z', fill: 'none', stroke: ink, 'stroke-width': 1 })
  caption(root, face, 'BRITISH COLUMBIA', ink, arc(50, 45, 34, 29), 86, 6.7, 0.5)
  caption(root, face, 'FERRIES', ink, [50, 37], 49, 7.8, 0.9)
}

export function patrol(root, face) {
  const ink = '#cfaa58'
  component(root, 'shared-rocker-border').setAttribute('d', 'M3 15Q50 -6 97 15L84 37H16Z')
  setCaption(find(root, 'g', 'data-caption', 'ENFORCEMENT OF HIGHWAYS'),
    { baseline: [[9, 22.5], [50, 4], [91, 22.5]], width: 83, capHeight: 5.6, tracking: 0.57 },
    'DEPARTMENT OF HIGHWAYS', face)
  const old = find(root, 'g', 'data-caption', 'PATROL')
  old.parentNode.removeChild(old)
  caption(root, face, 'PATROL', ink, [50, 32], 45, 9.6, 0.5)
}

export function institute(root, face, _id, logoSvg) {
  // Use the published fan's paths, including the two counters in the B.
  // Its blue ink, white field, border and type belong to the fan alone.
  const fan = new DOMParser().parseFromString(logoSvg, 'image/svg+xml')
  const paths = fan.getElementById('central-monogram')?.getElementsByTagName('path')
  if (paths?.length !== 4) throw new Error('Missing four-part JIBC monogram from S56-O46')
  const bridge = Array.from(root.childNodes).find((el) => el.nodeName === 'path' && el.getAttribute('fill') === 'none')
  const monogram = add(root, 'g', {
    'data-component': 'jibc-monogram', fill: bridge.getAttribute('stroke'),
    transform: 'translate(-1.1155 14.0861) scale(0.071048)'
  })
  for (const path of Array.from(paths)) {
    const copy = root.ownerDocument.importNode(path, false)
    copy.removeAttribute('fill')
    monogram.appendChild(copy)
  }
  root.removeChild(bridge)
  caption(root, face, 'JUSTICE INSTITUTE', '#253566', arc(50, 50, 33, 33), 97, 9.5, 0.8)
}

export function blueRoundel(root, face) {
  reset(root, 100, 100)
  const cream = '#e3decf'
  const navy = '#171e42'
  add(root, 'circle', { cx: 50, cy: 50, r: 47, fill: navy, stroke: cream, 'stroke-width': 3 })
  add(root, 'circle', { cx: 50, cy: 50, r: 30.5, fill: '#929588' })
  caption(root, face, 'BRITISH COLUMBIA', cream, arc(50, 50, 33, 33), 88, 7.8, 0.7)
  caption(root, face, 'POLICE COLLEGE', cream, arc(50, 50, 41, 41, false), 88, 7.8, 0.8)
  add(root, 'path', { d: 'M44 28C23 28 25 58 46 56L61 41C55 30 45 35 43 43C37 42 38 36 44 36Z', fill: '#7295bf' })
  add(root, 'path', { d: 'M49 78C29 59 44 38 59 42C75 45 76 66 60 71L56 61Q65 55 57 53Q50 52 50 61Z', fill: navy })
}

// Use the same quartering and book on the neighbouring shield and fan.
// Small charges are suggested by their colour groups at board resolution.
function universityArms(root, transform) {
  const navy = '#192d51'
  const paper = '#e8deca'
  const red = '#90272c'
  const gold = '#c09a55'
  const arms = add(root, 'g', { 'data-study-layer': 'sfu-shield', transform })
  const d = 'M1 1H49V25Q49 44 25 56Q1 44 1 25Z'
  add(arms, 'path', { d, fill: paper })
  add(arms, 'path', { d: 'M1 17H25V33H48Q44 46 25 56V33H2Q1 29 1 25Z', fill: navy })
  add(arms, 'path', { d: 'M1 1H49V17H1Z', fill: red })
  add(arms, 'path', { d: 'M18 5Q21 4 25 6Q29 4 32 5V13Q29 12 25 14Q21 12 18 13Z', fill: paper })
  add(arms, 'path', { d: 'M25 6V13M10 4V14M6 8H14M40 4V14M36 8H44', stroke: gold, 'stroke-width': 1.6 })
  for (const [x, y] of [[8, 21], [18, 21], [13, 28], [30, 37], [39, 37], [31, 45]]) {
    add(arms, 'circle', { cx: x, cy: y, r: 3.1, fill: paper })
  }
  for (const [x, y] of [[32, 21], [42, 21], [37, 28], [11, 37], [20, 37], [19, 45]]) {
    add(arms, 'circle', { cx: x, cy: y, r: 3, fill: red })
  }
  add(arms, 'path', { d, fill: 'none', stroke: navy, 'stroke-width': 1.2 })
}

export function university(root, face, id) {
  const navy = '#1d2e55'
  const cloth = '#e7e0cf'
  if (id === 'S56-O49') {
    reset(root, 90, 100)
    add(root, 'path', { d: 'M4 9Q27 9 45 3Q63 9 86 9L84 58Q83 77 45 97Q7 77 6 58Z', fill: cloth, stroke: navy, 'stroke-width': 2.8 })
    caption(root, face, 'SFU', navy, [45, 21], 34, 9.7, 1.8)
    for (const x of [18, 72]) add(root, 'path', { d: 'M-3 0H3M0 -3V3', transform: 'translate(' + x + ' 16)', stroke: '#bf9651', 'stroke-width': 3 })
    universityArms(root, 'translate(20 22)')
    caption(root, face, 'SECURITY', navy, [[10, 64], [17, 77], [42, 89]], 34, 6.8, 0.6)
    caption(root, face, 'SERVICES', navy, [[48, 89], [73, 77], [80, 64]], 34, 6.8, 0.6)
  } else {
    reset(root, 100, 65)
    add(root, 'path', { d: 'M3 37C14 -9 86 -9 97 37L50 62Z', fill: cloth, stroke: navy, 'stroke-width': 2.6 })
    caption(root, face, 'SIMON FRASER UNIVERSITY', navy, arc(50, 43, 37, 31), 93, 5.35, 0.45)
    universityArms(root, 'translate(37.5 15.7) scale(.5 .418)')
    add(root, 'path', { d: 'M37 40Q50 47 63 40', stroke: navy, 'stroke-width': 3.5, fill: 'none' })
    caption(root, face, 'SECURITY', navy, [[12, 38], [29, 47], [47, 56]], 37, 6.15, 0.5)
    caption(root, face, 'SERVICES', navy, [[53, 56], [71, 47], [88, 38]], 37, 6.15, 0.5)
  }
}

export function corrections(root, face) {
  const gold = '#cfaa62'
  const brick = '#952c2a'
  const crest = find(root, 'g', 'data-role', 'crest')
  const crown = crest.getElementsByTagName('g')[0]
  crown.setAttribute('transform', 'translate(33.1 4) scale(.93 .73)')
  crown.getElementsByTagName('path')[0].setAttribute('fill', brick)
  add(crown, 'path', { d: 'M8 13Q0 0 11 5M16 13Q24 0 13 5M12 1V13', fill: 'none', stroke: gold, 'stroke-width': 1.1 })
  for (const g of Array.from(root.getElementsByTagName('g'))) {
    if (g.hasAttribute('data-caption')) g.parentNode.removeChild(g)
  }
  const border = find(root, 'path', 'data-role', 'border')
  border.setAttribute('stroke', '#131925')
  border.setAttribute('d', 'M44 1Q58 1 57 15L61 24Q67 28 74 25C89 22 93 43 77 45L70 46L74 55Q47 78 15 55L19 46L12 45C-4 43 0 22 15 25Q22 28 28 24L32 15Q31 2 44 1Z')
  for (const transform of ['', 'translate(89 0) scale(-1 1)']) {
    const side = add(root, 'g', { transform })
    add(side, 'path', { d: 'M5 31Q15 27 30 30L28 35L30 40Q16 44 5 39Z', fill: brick, stroke: gold, 'stroke-width': 0.55 })
  }
  add(root, 'path', { d: 'M23 40Q44 56 66 40L69 47Q44 65 20 47Z', fill: '#55252b', stroke: gold, 'stroke-width': 0.7 })
  caption(root, face, 'BRITISH', gold, [[7, 36.5], [17, 39.5], [27, 36.5]], 20, 4.25, 0.3)
  caption(root, face, 'COLUMBIA', gold, [[62, 36.5], [72, 39.5], [82, 36.5]], 20, 4.25, 0.3)
  caption(root, face, 'CORRECTIONS', gold, [[23, 47], [44, 61], [66, 47]], 45, 4.4, 0.5)
  caption(root, face, 'SERVICE', gold, [[30, 60], [44, 64], [59, 60]], 28, 4.5, 0.3)
}
