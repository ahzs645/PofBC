import { draw, render } from '../contours.mjs'

// Trace only inside hand-drawn outlines of the visible faces of an object.
// Neither the chair back nor the shadows on the wall are part of the arms.
// Keep foreground objects separate where they overlap a scroll or a leaf.
export async function surface(input, { name, bounds, inks, shape, size = 920, dust = 16, tolerance = .5, thin = false }) {
  const [x, y, width, height] = bounds
  const mask = render(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${bounds.join(' ')}" width="${width}" height="${height}"><path fill-rule="evenodd" d="${shape}"/></svg>`, Math.max(width, height))
  if (mask.width !== width || mask.height !== height) throw Error('Bad surface scale')
  const alpha = mask.pixels
  const result = await draw({
    ...input, settings: {
      crop: bounds, inks: inks.split(' ').map(c => '#' + c), size, dust, tolerance,
      underlay: true, corner: thin ? .85 : 1,
      isolate({ data }) {
        for (let i = 0; i < data.length; i += 4) data[i + 3] = alpha[i + 3]
      }
    }, note: name
  })
  const path = result.svg.match(/<g id="artwork"[^>]+transform="([^"]+)">([\s\S]*)<\/g>/)
  const inksOnly = path[2].trim().replaceAll('id="ink-', 'id="' + name + '-')
  return `<g id="${name}" fill-rule="evenodd">
    <g transform="translate(${x} ${y}) ${path[1]}">
    ${inksOnly}
    </g>
  </g>`
}
