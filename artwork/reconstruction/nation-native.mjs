// Fit identified parts of a Nation’s published SVG or PDF to that Nation’s
// own website artwork. Ranges are zero-based, end exclusive, in paint order.
import { readFileSync } from 'node:fs'
import { DOMParser, XMLSerializer } from '@xmldom/xmldom'
import { hash } from './contours.mjs'

const kitselas = { '#d8282e': '#d7292e', '#231f20': '#000000' }
const contrast = { '#863a35': '#ffffff' }
const band = { '#863a35': '#873a34', '#f2c407': '#f3c300', '#49594c': '#48584a' }
const inlet = { '#030505': '#000000', '#db1f26': '#db1e26' }
const uchucklesaht = { '#942923': '#902223', '#007647': '#0d7246' }
const black = { white: '#000000' }
const gitxaala = colour => ({
  master: 'gitxaala-white', count: 14, keep: x => x < 210, classes: { 'cls-1': colour },
  parts: [[0, 8, 'translate(246.37 80.87) scale(2.81787 2.82167)'],
    [8, 14, 'translate(-110.86 152.93) scale(2.80435 2.83027)']]
})

const placements = {
  'danaxdaxw-awaetlala-circle': {
    master: 'danaxdaxw-awaetlala-logo', count: 82, selector: 'path,polygon,ellipse',
    classes: { '': '#000000', st0: '#a9dae6', st1: '#231f20', st2: '#692f14', st3: '#385229',
      st4: '#ffffff', st5: '#6e2c13', st6: '#712a15', st7: '#39562c' },
    parts: [[0, 60, 'translate(-53.03816 -41.55448) scale(1.0008631 1.0004108)']]
  },
  'haisla-stacked': {
    master: 'haisla-logo', count: 61, selector: 'path,polygon',
    classes: { '': '#231f20', 'cls-1': 'none', 'cls-2': '#e51e25' },
    parts: [[0, 49, 'translate(352.78971 60.40408) scale(4.1687583 4.1667406)'],
      [49, 61, 'translate(-542.709 606.198) scale(4.1684827 4.1649087)']]
  },
  'kwakiutl-stacked': {
    // The lettering in the published SVG is live type. Follow the stacked
    // letters independently and reuse only the figure.
    master: 'kwakiutl-logo', count: 1, keep: (x, y) => y > 248, field: '#ffffff',
    parts: [[0, 1, 'translate(141.81513 67.78682) scale(1.6016641 1.6030352) translate(-276 -74.686)']]
  },
  'tlaamin-horizontal': {
    master: 'tlaamin-logo', count: 33, field: '#ffffff',
    parts: [[0, 21, 'translate(755.59839 -266.60118) scale(8.344849 8.362396)', { '#060606': '#090b0a' }],
      [21, 33, 'translate(-90.41417 194.9824) scale(8.0356525 8.0375835)',
        { '#060606': '#090b0a', '#E92B28': '#f90b10' }]]
  },
  'tsartlip-bilingual': {
    // The arrangement of the words and diacritics differs below the leaf.
    master: 'tsartlip-stacked', count: 26, field: '#ffffff', keep: (x, y) => y >= 1620,
    classes: { 'cls-1': '#d42c28', 'cls-2': '#939393' },
    parts: [[0, 7, 'translate(287.82118 185.37571) scale(1.5174934 1.5166356)']]
  },
  'blueberry-river-logo': {
    // The lower edge of the mountain and several joints differ between
    // the two lockups. Only the type and the rule are common to both.
    master: 'blueberry-river-reverse', count: 34, selector: 'path,polygon,rect',
    classes: { 'cls-2': '#ffffff', 'cls-4': '#ffffff' }, keep: (x, y) => y < 970,
    include: [...Array(26).keys(), 31],
    parts: [[0, 32, 'translate(-32.932 -18.865) scale(3.93109 3.93581)']]
  },
  'lheidli-tenneh-logo': {
    master: 'lheidli-tenneh-background', count: 36, classes: { 'cls-4': '#000000' },
    parts: [[0, 36, 'translate(3.555 3.292) scale(.7078 .70826)']]
  },
  'snpinktn-header': {
    master: 'snpinktn-oval', count: 22,
    // Exclude both rims, the field and a stray fragment at the page foot.
    parts: [[3, 21, 'translate(-177.767 -76.608) scale(1.461698 1.276007)', { '#fbf7f7': '#ffffff' }]]
  },
  'cooks-ferry-logo': {
    master: 'cooks-ferry-horizontal', count: 66, keep: (x, y) => y > 620, field: '#ffffff',
    include: [1, 2, 18, 29, 54, 56, 63, 64, 65],
    parts: [[0, 66, 'translate(194.41 114.87) scale(1.29177 1.29168)']]
  },
  'gitxaala-reverse': gitxaala('#fafafb'),
  'gitxaala-logo': gitxaala('#505151'),
  'mamalilikulla-logo': {
    master: 'mamalilikulla-screen', count: 39, full: true, field: '#ffffff',
    parts: [[0, 39, 'translate(-19.393 17.491) scale(.12652 .12648)']]
  },
  'tsou-ke-one-ink': {
    // The source contains an additional, off-canvas copy. Use just the
    // 1,536 visible shapes of the emblem before the white wordmark.
    master: 'tsou-ke-white', count: 3110, selector: 'path,polygon,ellipse',
    classes: { st0: '#000000' }, opacity: .24,
    parts: [[0, 1536, 'translate(.158 .352) scale(1.00035 1)']]
  },
  'uchucklesaht-logo': {
    master: 'uchucklesaht-white', count: 378, field: '#ffffff',
    parts: [[0, 351, 'translate(7.726 47.298) scale(1.51819 1.52248)']]
  },
  'uchucklesaht-horizontal': {
    master: 'uchucklesaht-white', count: 378,
    parts: [
      [0, 351, 'translate(188.047 149.345) scale(3.03265 3.07032)', uchucklesaht],
      [351, 378, 'translate(-175.393 3.162) scale(4.96558 4.94412)', black]
    ]
  },
  'osoyoos-vertical': {
    master: 'osoyoos-emblem', count: 291, keep: (x, y) => y >= 112,
    parts: [[0, 291, 'translate(3.83 .17) scale(1.3445 1.3443) translate(-29.52 -26.204)']]
  },
  'osoyoos-mobile': {
    master: 'osoyoos-emblem', count: 291, keep: x => x >= 42,
    parts: [[0, 291, 'translate(0 .1) scale(.4876 .4955) translate(-29.52 -26.204)']]
  },
  'kitselas-logo': {
    master: 'kitselas-stacked', count: 45,
    parts: [
      [0, 8, 'translate(-3462.14 -1447.54) scale(7.435465 7.508101)', kitselas],
      [8, 19, 'translate(-3488.56 -1455.98) scale(7.481063 7.541199)', kitselas],
      [19, 45, 'translate(-59.166 52.299) scale(5.524721 5.524271) translate(-564 -123)', kitselas]
    ]
  },
  'komoks-logo': {
    master: 'komoks-council', count: 108,
    parts: [
      [86, 104, 'translate(-297.36 -25.03) scale(2.61908 2.6277) translate(-41 -26)', contrast],
      [104, 108, 'translate(-297.36 -25.03) scale(2.61908 2.6277) translate(-41 -26)', band]
    ]
  },
  'tsleil-waututh-logo': {
    master: 'tsleil-waututh-stacked', count: 83,
    // The upper line in the website signature is absent from the English-only lockup.
    keep: (x, y) => x > 800 && y < 430,
    parts: [
      [0, 81, 'translate(-132.7997 31.1309) scale(10.284844 10.280649) translate(-50 -33)', inlet],
      [81, 82, 'translate(165 -1095.45) scale(13.240772 13.284182)', inlet],
      [82, 83, 'translate(164.815 -1116.71) scale(13.239171 13.435801)', inlet]
    ]
  },
  'lilwat-logo': {
    master: 'lilwat-report', count: 105,
    parts: [[0, 105, 'translate(-1914.04 -1262.62) scale(23.149986 23.1502)',
      { '#961f1f': '#993535', '#aeaeae': '#b0b0b0' }]]
  }
}

export const nativeSource = key => placements[key]?.master

export function nativeParts(key, vectors) {
  const fit = placements[key]
  if (!fit || !vectors.has(fit.master)) return null
  const { source, logo } = vectors.get(fit.master)
  const text = readFileSync(source, 'utf8')
  if (hash(text) !== logo.sha256) throw Error('Changed published vector for ' + fit.master)
  const doc = new DOMParser().parseFromString(text, 'image/svg+xml')
  const tags = (fit.selector ?? 'path').split(',')
  const serializer = new XMLSerializer()
  const serialize = el => serializer.serializeToString(el).replace(' xmlns="http://www.w3.org/2000/svg"', '')
  const paths = Array.from(doc.getElementsByTagName('*')).filter(el => tags.includes(el.tagName))
  if (paths.length !== fit.count) throw Error('Verify the components of ' + fit.master)
  const elements = paths.map((el, index) => {
    if (fit.include && !fit.include.includes(index)) return ''
    if (doc.documentElement.getAttribute('fill') === 'none' && !el.hasAttribute('fill')) el.setAttribute('fill', 'none')
    if (fit.classes) {
      const fill = fit.classes[el.getAttribute('class') ?? '']
      if (!fill && index < fit.parts.at(-1)[1]) throw Error('Unmapped ink in ' + fit.master)
      el.removeAttribute('class')
      if (fill) el.setAttribute('fill', fill)
    }
    if (key === 'cooks-ferry-logo') el.setAttribute('fill', index === 1 ? '#a31923' : '#ffffff')
    return serialize(el)
  })
  const groups = fit.parts.map(([start, end, transform, inks = {}], i) => {
    const markup = fit.full ? Array.from(doc.documentElement.childNodes).map(serialize).join('') :
      elements.slice(start, end).filter(Boolean).join('\n    ').replace(/fill="([^"]+)"/g,
        (match, colour) => inks[colour] ? 'fill="' + inks[colour] + '"' : match)
    const opacity = fit.opacity ? ' opacity="' + fit.opacity + '"' : ''
    return '  <g id="component-' + (i + 1) + '" data-source="' + logo.id + '" data-sha256="' + logo.sha256 +
      '" transform="' + transform + '"' + opacity + '>\n    ' + markup + '\n  </g>'
  })
  return { shared: { source: logo.id, sha256: logo.sha256 }, groups, keep: fit.keep, field: fit.field }
}
