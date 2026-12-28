// Port Moody Fire Rescue. Reuse the simplified civic drawing at the size
// of the red impression. Only the previous hand-drawn centre is replaced.
import { DOMParser } from '@xmldom/xmldom'
import svgpath from 'svgpath'
import { portMoodyFire } from '../../../reconstruction/port-moody.mjs'

const red = '#c42026'
const placement = 'translate(-28.52 -27.11) scale(.1342 .1332)'
// Match the surviving keylines at 400 px. The red stamp shows a wider
// crown, a slightly higher cougar and a heavier shield rim than the City print.
const adjustments = {
  'mural-crown': ['scale(1.08 1)', 1],
  'mule-deer': ['translate(-.1 0)', 1.08],
  cougar: ['translate(0 -.48)', 1.22],
  compartment: ['scale(.987 1)', 1.55],
  shield: ['scale(1.01 1.01)', 1.54],
}

// The standalone studio stores geometry in emblem units. Flatten only the
// transforms and style inheritance on the city's authored paths and discs.
function parts(node, transform = placement, stroke = 'none', width = 1, weight = 1) {
  const adjustment = adjustments[node.getAttribute('id')]
  if (adjustment) {
    transform = adjustment[0] + ' ' + transform
    weight = adjustment[1]
  }
  transform += ' ' + (node.getAttribute('transform') || '')
  stroke = node.getAttribute('stroke') || stroke
  width = Number(node.getAttribute('stroke-width') || width)
  if (node.tagName === 'g') {
    return Array.from(node.childNodes).filter(n => n.nodeType === 1)
      .flatMap(child => parts(child, transform, stroke, width, weight))
  }
  let d = node.getAttribute('d')
  if (node.tagName === 'circle') {
    const x = Number(node.getAttribute('cx')), y = Number(node.getAttribute('cy')), r = Number(node.getAttribute('r'))
    d = `M${x - r} ${y}a${r} ${r} 0 1 1 ${r * 2} 0a${r} ${r} 0 1 1 ${-2 * r} 0Z`
  } else if (node.tagName !== 'path' || !d) throw Error('Check the Port Moody artwork')
  const outline = svgpath(d).transform(transform).abs().round(3)
  if (outline.err) throw Error(outline.err)
  const fill = node.getAttribute('fill')
  const part = { t: 'path', d: outline.toString(), fill: fill === 'none' ? null : fill }
  if (stroke !== 'none') {
    part.ink = [stroke, Math.round(width * 13.4 * (stroke === red ? weight : .7)) / 100]
    part.cap = true
  }
  return [part]
}

export default function update(spec) {
  if (spec.parts[4]?.r !== 43.5 || spec.parts[31]?.s !== 'PORT MOODY') throw Error('Check Port Moody roundel')
  const root = new DOMParser().parseFromString(portMoodyFire(red), 'image/svg+xml').documentElement
  spec.parts.splice(5, 26, { t: 'group', of: parts(root) })
}
