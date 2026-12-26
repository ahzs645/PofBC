import { MARK_BOX, renderMarkMarkup } from '../logo/renderLogoSvg.js'
import { BRAND_COLORS } from '../logo/logoColors.js'
import { add, caption, find, component } from './studyParts.js'
import { corrections, ferryRoundel, ferryArch, university, patrol, institute, blueRoundel } from './collectorStudies.js'

export const provincialSymbol = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${MARK_BOX.width} ${MARK_BOX.height}" fill="${BRAND_COLORS.white}">${renderMarkMarkup()}</svg>`

// Optional, local hypotheses. Start from the verified library SVG every time.
// A fabric colour is for the viewer only. Direct embroidery has transparent
// artwork and no rectangular fill or perimeter in its stitch plan.
export const patchStudies = {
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
  const previous = component(root, 'crest')
  const lettering = find(root, 'g', 'data-caption', 'ENVIRONMENT').firstChild
  const mark = new DOMParser().parseFromString(provincialSymbol, 'image/svg+xml')
  // Over the rope frame it replaces: 309 wide, centred on (165.5, 192.5).
  const scale = 309 / MARK_BOX.width
  const wrapper = add(root, 'g', {
    'data-component': 'provincial-mark', fill: lettering.getAttribute('fill'),
    transform: `translate(11 ${192.5 - (MARK_BOX.height * scale) / 2}) scale(${scale})`
  })
  wrapper.appendChild(root.ownerDocument.importNode(mark.getElementsByTagName('g')[0], true))
  previous.parentNode.removeChild(previous)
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
