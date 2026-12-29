// Use the same primitives and SVG escaping as the upstream renderer. No second copy of
// the ministry or city drawing tables. Only locally documented layouts are handled here.
import { dimensions, needed, svg } from '../../../vendor/sheetmetalsigns/src/drawing.ts'
import { municipal } from './municipal.js'
import { vancouver } from './vancouver.js'
import { bilingual } from './bilingual.js'
import { gurmukhiSigns } from './punjabi.js'
import { special } from './special.js'
import { photographs } from './photographs.js'
import { intersections } from './intersections.js'
import { iconGroup } from './icons/marks.js'
import { illustrated } from './illustrated.js'

const layouts = { ...municipal, ...vancouver, ...bilingual, ...gurmukhiSigns, ...special, ...photographs, ...intersections, ...illustrated }

// The kit draws straight baselines. Reuse its serialised text for arced labels.
// Paths and their IDs come from the layouts. All user lettering stays XML-escaped by the kit.
const withCurves = (d) => {
  if (!d.items.some((item) => item.curve || item.guideIcon || item.kind === 'icon')) return svg(d)
  const outer = svg({ ...d, items: [] }).slice(0, -6)
  const pieces = d.items.map((item) => {
    if (item.kind === 'icon') return iconGroup(item)
    const fragment = svg({ ...d, items: [item] })
    if (item.guideIcon) return fragment.slice(outer.length, -6).replace('<g ', '<g data-street-icon="' + item.guideIcon + '" ')
    if (!item.curve) return fragment.slice(outer.length, -6)
    const { id, curve } = item.curve
    const text = fragment.slice(fragment.indexOf('<text'), fragment.indexOf('</svg>'))
      .replace(/ transform="[^"]+"/, ` textLength="${item.width}" lengthAdjust="spacingAndGlyphs"`)
      .replace('>', `><textPath href="#${id}" startOffset="50%">`)
      .replace('</text>', '</textPath></text>')
    return `<defs><path id="${id}" d="${curve}"/></defs>${text}`
  })
  return outer + pieces.join('') + '</svg>'
}

export const localRenderer = {
  handles: (id) => Object.hasOwn(layouts, id),
  toSVG: (id, input) => withCurves(layouts[id](input)),
  fontsFor: (id, input) => needed(layouts[id](input)),
  measure: (id, input) => dimensions(layouts[id](input))
}
