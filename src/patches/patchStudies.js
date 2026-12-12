import { MARK_BOX, renderMarkMarkup } from '../logo/renderLogoSvg.js'
import { BRAND_COLORS } from '../logo/logoColors.js'
import { add, caption, find, component } from './studyParts.js'
import { corrections, ferryRoundel, ferryArch, university, patrol, institute, blueRoundel } from './collectorStudies.js'

export const provincialSymbol = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${MARK_BOX.width} ${MARK_BOX.height}" fill="${BRAND_COLORS.white}">${renderMarkMarkup()}</svg>`

// Optional, local hypotheses. Start from the verified library SVG every time.
// A fabric colour is for the viewer only. Direct embroidery has transparent
// artwork and no rectangular fill or perimeter in its stitch plan.
export const patchStudies = {
  'MC24-O01': {
    fabric: '#243237', draw: changeArms, lettering: true,
    note: 'BRITISH and COLUMBIA follow the green scrolls. The crown, waves and sun use separate colours on blazer cloth.'
  },
  'MC25-O01': {
    draw: changeArms, lettering: true,
    note: 'Curved lettering on the green scrolls, a jewelled crown and a rising sun on the original dark oval.'
  },
  'MC32-O01': {
    fabric: '#17131b', draw: officerMark, logo: 'PofBC',
    note: 'The default PofBC crest and frame use one gold thread. The three uniform captions stay in their original positions.'
  },
  'MC41-O01': {
    draw: service, lettering: true,
    note: 'The supplied wreath and shield sit above a separate, downward-curving band with larger navy letters.'
  },
  'S56-O35': {
    draw: ferryRoundel, lettering: true,
    title: 'BC Ferry Corporation · roundel',
    note: 'The archive photo supports FERRY CORPORATION, separator dots and a white dogwood with a dark centre. The exact edition remains uncertain.'
  },
  'S56-O37': {
    draw: ferryArch, lettering: true,
    title: 'British Columbia · Ferries?', tentative: true,
    note: 'FERRIES would fit the single lower line. The archive arch has two lower lines and cannot confirm this reading.'
  },
  'S56-O48': {
    draw: university, lettering: true,
    title: 'Simon Fraser University · fan?', tentative: true,
    note: 'The shield matches the neighbouring SFU patch. Test SIMON FRASER UNIVERSITY above SECURITY SERVICES.'
  },
  'S56-O49': {
    draw: university, lettering: true,
    title: 'SFU · Security Services?', tentative: true,
    note: 'SECURITY SERVICES follows the lower edges. The book, crosses and quartered shield are shared with the adjacent fan.'
  },
  'S56-O19': {
    draw: patrol, lettering: true,
    title: 'Department of Highways · Patrol?', tentative: true,
    note: 'The top line appears to read DEPARTMENT OF HIGHWAYS. Check the first word against a larger image.'
  },
  'S56-O36': {
    draw: institute, lettering: true, logo: 'S56-O46',
    note: 'The four-part JIBC monogram comes from the published S56-O46 fan. It uses the roundel’s gold on navy.'
  },
  'S56-O47': {
    draw: blueRoundel, lettering: true,
    title: 'British Columbia · Police College?', tentative: true,
    note: 'POLICE COLLEGE is a tentative reading. The shape of the two interlocking curves is uncertain.'
  },
  'S56-O31': {
    draw: corrections, lettering: true,
    note: 'A red crown, folded side ribbons and a curved scroll around the existing Corrections shield.'
  },
  'MC03-O01': {
    draw: predator,
    note: 'A narrower patch, a slightly longer muzzle and more space between the lower caption and the border. The photograph is blurred.'
  },
  'S48-O01': {
    draw: square,
    note: 'Straight sides, a deeper green frame and a slightly larger evergreen.'
  },
  'MC31-O05': {
    fabric: '#292441',
    note: 'White cap embroidery with the cloth removed from the stitch plan.'
  },
  'FO-yellow-sky-dark': {
    draw: poster,
    note: 'Dark evergreen, sunset colours and double rules from the printed poster. Thread colours are estimates.'
  }
}

function service(root, face) {
  // Reuse the crown/wreath crop from the supplied shoulder insignia
  // (MC39), keeping the native paths intact. The cap has its own cloth band.
  const outer = component(root, 'cos-full-native-ribbon-edition')
  outer.setAttribute('data-component', 'co-service-wreath-emblem')
  outer.setAttribute('transform', 'translate(11 2.5) scale(.78)')
  const native = component(outer, 'supplied-cos-native-artwork')
  native.setAttribute('data-window', 'body')
  const window = root.ownerDocument.getElementById('e')
  const clip = window.firstElementChild || window.firstChild
  clip.setAttribute('d', 'M21.953 7H122.713V80C117 96 104 110 84 116H62C43 110 28 96 21.953 80Z')
  const cut = add(window.parentNode, 'clipPath', { id: 'exclude-folds' })
  add(cut, 'path', { d: 'M0 0H149V150H0Z M23 89H31L41 109L22 100Z M122 89H114L104 109L123 100Z M48 115.8H97V119H48Z', 'clip-rule': 'evenodd' })
  const content = find(native, '*', 'clip-path', 'url(#e)')
  add(native, 'g', { 'clip-path': 'url(#exclude-folds)' }).appendChild(content)
  add(root, 'path', { d: 'M9 80Q50 101 91 80L95 92Q50 116 5 92Z', fill: '#edeadd', stroke: '#29345b', 'stroke-width': 1.3 })
  caption(root, face, 'CONSERVATION OFFICER SERVICE', '#1a2350', [[8, 91], [50, 112], [92, 91]], 91, 8.4, 1.1)
}

function predator(root) {
  const layer = (id) => root.ownerDocument.getElementById(id)
  root.setAttribute('viewBox', '0 0 1312 1312')
  root.setAttribute('height', '1312')
  for (const key of ['base', 'border', 'upper-left', 'upper-right']) {
    layer(key).setAttribute('transform', 'scale(1 1.09)')
  }
  layer('animal').setAttribute('transform', 'translate(-23 50) scale(1.04 .999)')
  layer('predator').setAttribute('transform', 'translate(46 154) scale(.93 .89)')
  layer('branch').setAttribute('transform', 'translate(46 147) scale(.93 .89)')
}

// The generator's symbol includes its own rounded frame. Keep all of its
// native paths together and leave the uniform's three caption lines alone.
function officerMark(root) {
  const previous = component(root, 'plateforge-historical-arms')
  const cord = find(root, 'path', 'stroke', '#c8ab59')
  const mark = new DOMParser().parseFromString(provincialSymbol, 'image/svg+xml')
  const wrapper = add(root, 'g', {
    'data-component': 'provincial-mark', fill: cord.getAttribute('stroke'),
    transform: 'translate(5 12.5) scale(' + 90 / MARK_BOX.width + ')'
  })
  wrapper.appendChild(root.ownerDocument.importNode(mark.getElementsByTagName('g')[0], true))
  previous.parentNode.removeChild(previous)
  cord.parentNode.removeChild(cord)
}

function changeArms(root, face, id) {
  const arms = component(root, 'plateforge-historical-arms')
  const ink = arms.getElementsByTagName('path')[0]
  // Draw in the original historical component's coordinates, preserving the
  // supporters, crown outline, motto and proportions of that edition.
  const gold = '#bfa271'
  const red = '#bc1631'
  const blue = '#253868'
  const ivory = '#e2d8bb'
  const scroll = '#16503b'
  ink.setAttribute('fill', gold)
  ink.setAttribute('stroke', gold)
  ink.setAttribute('stroke-width', '1.2')
  const below = add(arms, 'g', { 'data-study-layer': 'crown-and-scroll' }, true)
  add(below, 'path', { fill: red, d: 'M468 477Q445 388 565 412L599 463L643 408Q758 391 726 477L707 511H484Z M510 70Q512 45 550 49Q584 43 590 70L579 92H520Z' })
  add(below, 'path', { fill: scroll, d: 'M126 1143C227 1154 371 1026 515 1043L542 1172H655L677 1043C830 1036 939 1152 1069 1144L1041 1222C939 1229 790 1100 712 1127L741 1236Q599 1288 458 1237L481 1127C391 1099 249 1225 151 1225Z' })
  const shield = add(arms, 'g', { 'data-study-layer': 'shield' })
  add(shield, 'rect', { x: 418, y: 577, width: 361, height: 191, fill: blue, stroke: gold, 'stroke-width': 8 })
  for (const [stroke, width] of [[ivory, 32], [red, 13]]) {
    add(shield, 'path', { d: 'M429 586L769 758M429 758L769 586', fill: 'none', stroke, 'stroke-width': width })
  }
  for (const [stroke, width] of [[ivory, 72], [red, 51]]) {
    add(shield, 'path', { d: 'M598 579V766M420 672H776', stroke, 'stroke-width': width })
  }
  add(shield, 'path', { d: 'M568 659L585 670L600 648L614 670L631 659L621 692H578Z', fill: gold, stroke: '#693f21', 'stroke-width': 4 })
  // Replace the engraved hatching with a light field and an open fan of
  // rays. Dark divisions keep the sun legible at the smaller sewing widths.
  const lower = 'M425 778H771C770 908 846 999 686 1041Q642 1047 598 1080Q553 1047 510 1041C353 999 425 908 425 778Z'
  add(shield, 'path', { d: lower, fill: ivory, stroke: gold, 'stroke-width': 10 })
  for (let y = 809; y < 996; y += 53) {
    add(shield, 'path', { d: 'M428 '+y+'q28 -14 57 0t57 0t56 0t56 0t56 0t57 0', fill: 'none', stroke: blue, 'stroke-width': 17 })
  }
  const bronze = '#79502e'
  const sun = add(shield, 'g', { 'data-study-layer': 'sun', fill: gold, stroke: bronze, 'stroke-width': 6, 'stroke-linejoin': 'round' })
  for (let i = -5; i <= 5; i++) {
    const tip = 830 + Math.abs(i) * 8 + (i % 2 ? 29 : 0)
    add(sun, 'path', { d: 'M583 964L598 ' + tip + 'L613 964Z', transform: 'rotate(' + (i * 15) + ' 598 1034)' })
  }
  add(sun, 'path', { d: 'M507 1034A91 91 0 0 1 689 1034Q640 1042 598 1074Q556 1042 507 1034Z' })
  for (const flip of ['', 'translate(1196 0) scale(-1 1)']) {
    add(shield, 'path', { d: 'M474 456Q457 375 562 406L573 457L538 443L529 465L511 433L498 463Z', fill: red, transform: flip })
  }
  for (let i = -3; i <= 3; i++) {
    add(shield, 'ellipse', { cx: 598 + 28 * i, cy: 540, rx: 9.5, ry: 7, fill: [blue, '#16503b', red, blue][Math.abs(i)] })
  }
  // The two baselines read in opposing directions. Mirror the fabric
  // and reverse the right baseline so the letters remain upright.
  for (const flip of ['', 'translate(1146 0) scale(-1 1)']) {
    const side = add(below, 'g', { transform: flip, stroke: gold, 'stroke-width': 7 })
    add(side, 'path', { d: 'M20 1038Q-222 828 9 620L62 684Q-89 837 110 1009L87 1066Z', fill: scroll })
    add(side, 'path', { d: 'M9 620C-35 638 -32 586 8 580Q64 573 62 684Z', fill: red })
    add(side, 'path', { d: 'M-89 1020L118 992L130 1062L-85 1086L-50 1053Z', fill: scroll })
  }
  const baseline = [[62, 994], [-100, 837], [44, 666]]
  caption(below, face, 'BRITISH', gold, baseline, 335, 47, 8)
  caption(below, face, 'COLUMBIA', gold, baseline.map(([x, y]) => [1146 - x, y]).reverse(), 335, 47, 6)
  // Both motto and branch name stay inside the oval on the cloth specimen.
  if (id === 'MC25-O01') {
    arms.setAttribute('transform', 'translate(15.43 6) scale(.06033)')
    const banner = component(root, 'branch-banner-border')
    for (const element of [banner, find(root, 'g', 'data-caption', 'FISH & WILDLIFE BRANCH').parentNode]) {
      element.setAttribute('transform', 'translate(11 1.5) scale(.78 .92) ' + (element.getAttribute('transform') || ''))
    }
  }
}

function square(root) {
  for (const name of ['border', 'field']) {
    component(root, name).setAttribute('d', 'M201 173H1047Q1065 173 1065 191V1041Q1065 1059 1047 1059H201Q183 1059 183 1041V191Q183 173 201 173Z')
  }
  component(root, 'field').setAttribute('transform', 'translate(624 616) scale(.88) translate(-624 -616)')
  component(root, 'map').setAttribute('transform', 'translate(575 625) scale(1.085 1.03) translate(-575 -625)')
  component(root, 'evergreen').setAttribute('transform', 'translate(785 510) scale(1.08 1.1) translate(-781 -485)')
}

function poster(root) {
  const scene = root.ownerDocument.getElementById('scene-clipped')
  while (scene.firstChild) scene.removeChild(scene.firstChild)
  const dark = '#211823'
  for (const ring of ['rim-inner-rule', 'inner-oval-rule']) {
    const line = root.ownerDocument.getElementById(ring)
    line.setAttribute('stroke', '#e7ab67')
    line.setAttribute('stroke-width', '6')
    if (ring === 'rim-inner-rule') {
      line.setAttribute('rx', '338')
      line.setAttribute('ry', '452')
    }
  }
  for (const key of ['lettering-upper', 'lettering-lower']) {
    root.ownerDocument.getElementById(key).setAttribute('transform', 'translate(380 500) scale(.968) translate(-380 -500)')
  }
  add(scene, 'rect', { x: 140, y: 150, width: 480, height: 700, fill: '#f6c339' })
  add(scene, 'path', { d: 'M357 150H620V700H411Z', fill: '#e99636' })
  add(scene, 'path', { d: 'M145 623L233 575L275 605L347 553L435 564L472 593L533 566L612 612V650H145Z', stroke: dark, 'stroke-width': 9, fill: '#dd8442' })
  add(scene, 'path', { d: 'M120 641H640V852H120Z', fill: dark })
  for (let y = 653; y < 711; y += 17) add(scene, 'path', { d: 'M144 '+y+'h480', stroke: '#e99636', 'stroke-width': 6 })
  add(scene, 'path', { d: 'M380 174L411 265L403 261L443 346L426 338L464 427L445 420L484 516L463 508L512 610H398V745H362V610H248L297 508L276 516L315 420L296 427L334 338L317 346L357 261L349 265Z', fill: dark })
}

export function studyDrawing(svg, id, face, logoSvg) {
  const study = patchStudies[id]
  if (!study) return svg
  const doc = new DOMParser().parseFromString(svg, 'image/svg+xml')
  const root = doc.documentElement
  if (study.fabric) {
    const field = component(root, 'presentation-base-field') ||
      find(root, 'path', 'fill', study.fabric)
    field.parentNode.removeChild(field)
  }
  study.draw?.(root, face, id, logoSvg)
  if (study.logo) root.setAttribute('data-logo-source', study.logo)
  // The source's geometry hashes and occurrence metadata apply to the original.
  for (const el of Array.from(root.getElementsByTagName('*'))) {
    if (el.hasAttribute('data-master-geometry-hash')) el.removeAttribute('data-master-geometry-hash')
    if (['metadata', 'desc', 'title'].includes(el.tagName)) el.parentNode.removeChild(el)
  }
  root.removeAttribute('aria-labelledby')
  if (study.tentative) root.setAttribute('data-wording', 'unverified')
  root.setAttribute('data-study-of', id)
  add(root, 'title', {}, true).textContent = id + ' — experimental artwork study'
  add(root, 'desc', {}).textContent = (study.tentative ? 'Unverified wording. ' : '') + study.note + ' Reference-based interpretation. Verify before use.'
  return new XMLSerializer().serializeToString(doc)
}
