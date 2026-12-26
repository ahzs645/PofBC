// The Forest Oval, drawn in any of its versions: a recipe of the vendored engine, and the options a
// service's edition adds to it. The Forests pages draw with this (ForestArtwork.jsx), and so does the
// capture that makes the patch library's outlined copies (Patcher's supplied/pofbc-forest-ovals).
//
// A version is a recipe with, if it needs them, `theme`, `colours`, `composition`, `content` (its
// wording), `roles` (its lettering: a face, a size, a spacing) and `options`:
//
//   banner: 'rocker'     the service banner with rounded ends, instead of the recipe's square-cut ribbon
//   scene: 'lakeshore'   the tree over green hills, golden brush, a dark treeline, a lake and its bank,
//                        instead of the blue mountains
//   marks: 'dots'        round marks between the upper and lower words, instead of diamonds
//   edge: 14             a sewn edge, this much wider than the rules, around the oval and banner together
//   sceneColours: {}     the lakeshore's colours, by the names in LAKESHORE
//
// Everything is geometry or artwork the oval already has: ellipses, straight cuts, rounded corners, the
// engine's own tree, hills and treeline, and its typeset lettering. Nothing here is traced.

import mountainRidge from '../../vendor/forestoval/shared-primitives/bc-ministry-v5/scenes/tree-parts/mountain-ridge.svg?raw'
import mountainBase from '../../vendor/forestoval/shared-primitives/bc-ministry-v5/scenes/tree-parts/mountain-base.svg?raw'
import { edgePaths, FRAME, lakeshoreShapes, LAKESHORE, rocker, SOURCE_TRANSFORM } from './forestOvalShapes.js'

const SVG = 'http://www.w3.org/2000/svg'
const node = (name, attributes, children = []) => {
  const element = document.createElementNS(SVG, name)
  for (const [key, value] of Object.entries(attributes)) element.setAttribute(key, value)
  element.append(...children)
  return element
}
const parsedFile = (file) => new DOMParser().parseFromString(file, 'image/svg+xml').documentElement
const parsed = (markup) => parsedFile(`<svg xmlns="${SVG}">${markup}</svg>`)

// Forest Oval's single-colour recreation retains both mountain edges as lines.
// Its engine recolours the filled mountain to paper; restore the same supplied
// line primitives behind the tree, in the source scene's own coordinate system.
const addMountainLines = (svg, artwork, ink) => {
  const mountain = parsed(artwork).querySelector('path[fill="#0091c4"]')
  const paths = svg.querySelectorAll('[data-layer="scene"] path, defs [data-primitive="scene-tree"] path')
  const target = [...paths].find((path) => path.getAttribute('d') === mountain?.getAttribute('d'))
  if (!target) return
  target.after(...[mountainRidge, mountainBase].map((primitive) => {
    const path = document.importNode(parsedFile(primitive).querySelector('path'), true)
    path.removeAttribute('id')
    path.setAttribute('stroke', ink)
    path.setAttribute('data-primitive', 'mountain-line')
    return path
  }))
}

/** The lakeshore, from the engine's own tree scene: its paths by the colours the source gives them. */
const setLakeshore = (svg, artwork, ink, chosen) => {
  const scene = svg.querySelector('defs [data-primitive="scene-tree"]')
  const colours = { ...LAKESHORE, ...chosen }
  const source = parsed(artwork)
  const by = (fill) => [...source.querySelectorAll(`path[fill="${fill}"]`)]
  const [sky, ...gaps] = by('#6dc9ef')
  const [treelineRight, treeAndLeft] = by('#008450')
  const shapes = lakeshoreShapes()
  const id = `${scene.id}-window`
  const treeOnly = `${scene.id}-tree`
  const ground = `${scene.id}-ground`
  const draw = (element, fill, extra = {}) => node('path', { d: element.getAttribute('d'), fill, ...extra })
  const place = (children, extra = {}) => node('g', { transform: SOURCE_TRANSFORM, ...extra }, children)
  const shape = (name) => node('path', { d: shapes[name], fill: colours[name], 'data-part': name })
  const outline = source.querySelector('path[fill="none"][stroke="#231f20"]')
  scene.replaceChildren(
    node('defs', {}, [
      node('clipPath', { id }, [node('path', { d: sky.getAttribute('d'), transform: SOURCE_TRANSFORM })]),
      node('clipPath', { id: treeOnly }, [node('path', { d: shapes.aboveTreeline })]),
      node('clipPath', { id: ground }, [node('path', { d: shapes.belowTree })])
    ]),
    place([draw(sky, colours.sky)]),
    node('g', { 'clip-path': `url(#${id})` }, [
      shape('brush'),
      shape('hills'),
      place([draw(source.querySelector('path[fill="#0091c4"]'), colours.hills)]),
      shape('treeline'),
      node('g', { 'clip-path': `url(#${ground})` }, [place([draw(treelineRight, colours.treeline), draw(treeAndLeft, colours.treeline)])]),
      shape('water'),
      shape('trunk'),
      shape('bank')
    ]),
    node('g', { 'clip-path': `url(#${treeOnly})` }, [place([draw(treeAndLeft, colours.tree), ...gaps.map((gap) => draw(gap, colours.sky))])]),
    place([node('path', { d: outline.getAttribute('d'), fill: 'none', stroke: ink, 'stroke-width': outline.getAttribute('stroke-width') })])
  )
}

const applyOptions = (svg, { banner, scene, marks, edge = 0, sceneColours }, { artwork, ink, paper }) => {
  const tab = svg.querySelector('[data-layer="tab-shape"]')
  const badge = svg.querySelector('[data-layer="badge"]')
  const depth = tab ? Number(tab.dataset.tabDepth) : 0
  if (banner === 'rocker' && tab) {
    tab.setAttribute('data-primitive', 'service-rocker')
    tab.replaceChildren(node('path', {
      d: rocker(depth, Number(tab.dataset.tabHalfSpan)), fill: paper, stroke: ink, 'stroke-width': FRAME.rule, 'stroke-linejoin': 'round'
    }))
  }
  if (scene === 'lakeshore') setLakeshore(svg, artwork, ink, sceneColours)
  if (marks === 'dots') {
    for (const mark of svg.querySelectorAll('[data-layer="separators"] path')) {
      const [, x, y, r] = mark.getAttribute('d').match(/^M ([-\d.]+) ([-\d.]+) l ([\d.]+)/).map(Number)
      mark.replaceWith(node('circle', { cx: x, cy: y + r, r: Math.round(r * 90) / 100 }))
    }
  }
  if (edge) {
    badge.prepend(node('g', { 'data-layer': 'edge', fill: ink, stroke: ink, 'stroke-width': FRAME.rule + 2 * edge, 'stroke-linejoin': 'round' },
      edgePaths(banner === 'rocker' && tab ? rocker(depth, Number(tab.dataset.tabHalfSpan)) : null).map((d) => node('path', { d }))))
  }
  if (edge || banner === 'rocker') {
    const top = FRAME.cy - FRAME.ry - (tab ? depth : 0), room = edge + FRAME.rule / 2 + 4
    const left = Math.min(FRAME.cx - FRAME.rx, ...(tab ? [rocker.reach(depth, Number(tab.dataset.tabHalfSpan))] : [])) - room
    const width = 2 * (FRAME.cx - left), height = FRAME.cy + FRAME.ry + room - (top - room)
    const scale = Number(svg.getAttribute('width')) / width
    const n = (value) => Math.round(value * 1000) / 1000
    svg.setAttribute('viewBox', [left, top - room, width, height].map(n).join(' '))
    svg.setAttribute('height', n(height * scale))
  }
}

/**
 * Draw one version.
 * @param {{ P: object, E: object }} runtime The engine, from loadLetteringRuntime().
 * @param {object} version See the head of this file. `recipe` is the engine's recipe id.
 * @returns {Promise<object>} The engine's result; `svg` is the drawing.
 */
export const drawForestOval = async (runtime, { recipe, theme, colours, composition, content, roles, options }) => {
  const { P, E } = runtime
  const [kabel] = await E.ensureFonts(['kabel-black'], false)
  const state = E.recipeState(recipe, {
    textFit: 'reference-calibrated',
    treeLettering: kabel?.status === 'ready' ? 'kabel-black' : 'reference-v2',
    autoProfile: true,
    separatorPlacement: 'follow-text',
    fanOut: true,
    centreInRing: true
  })
  let result = await E.render({
    ...state,
    ...(theme ? { theme } : {}),
    ...(colours ? { colours } : {}),
    ...(content ? { content: { ...state.content, ...content } } : {}),
    ...(roles ? { roles } : {})
  })
  if (composition === 'airtanker-package') {
    const { AIRTANKER } = await import('../../vendor/forestoval/shared-primitives/live-lettering/src/badges/airtanker.ts')
    result = await AIRTANKER.compose(result, runtime, null)
  }
  const { svg } = result
  // The composition repeats its diamond source twice. Its duplicate IDs
  // are unnecessary on the instances; keep one target for each source ID.
  if (composition) {
    const ids = new Set()
    for (const element of svg.querySelectorAll('[id]')) {
      if (ids.has(element.id)) element.removeAttribute('id')
      else ids.add(element.id)
    }
  }
  const inks = { ...P.THEMES[result.state.theme], ...result.state.colours }
  if (['forest-service', 'wildfire-management'].includes(recipe) && theme === 'mono') addMountainLines(svg, E.ART.treeInner, inks.ink)
  if (options) applyOptions(svg, options, { artwork: E.ART.treeInner, ink: inks.ink, paper: inks.paper })
  return result
}
