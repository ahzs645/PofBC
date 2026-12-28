import { draw } from '../contours.mjs'
import { held } from './native.mjs'

// One continuous path per ink. Give each occurrence its own IDs, even when
// two parts of a lockup come from the same source.
export async function layers(id, name, settings, source = held(id).bytes) {
  const { svg } = await draw({ id, title: name, source, note: '', settings })
  return svg.slice(svg.indexOf('<g id='), svg.lastIndexOf('</svg>')).trim()
    .replace('id="artwork"', 'id="' + name + '"').replaceAll('id="ink-', 'id="' + name + '-ink-')
}

export function place(part, [x, y, sx, sy = sx, kx = 0, ky = 0]) {
  return `<g transform="matrix(${sx} ${ky} ${kx} ${sy} ${x} ${y})">\n${part}\n</g>`
}
