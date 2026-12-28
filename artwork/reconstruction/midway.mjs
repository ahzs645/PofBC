// The paper reproduction is made of strips, with the mount compressed at
// the bottom. Offset measurements are in the printed 424 × 452 frame.
// A cubic B-spline moves the actual path coordinates smoothly across
// strips. The source grant stays at 490 × 590 with its original colours.
import svgpath from 'svgpath'
import { DOMParser, XMLSerializer } from '@xmldom/xmldom'

const offsets = [
  [[0.7,-0.33],[0.88,-0.34],[1.21,-0.49],[1.99,-0.84],[3.14,-1.29],[3.24,-0.28],[3.44,1.22],[3.44,1.36],[2.61,1.09],[1.63,0.92],[0.9,0.86]],
  [[1.09,-1.03],[1.45,-0.7],[1.24,-0.19],[1.11,0.26],[2.26,1.89],[2.43,3.27],[3.75,3.39],[4.95,1.82],[3.56,1.85],[2.56,2.2],[1.85,1.96]],
  [[1.18,-1.83],[1.71,-1.24],[1,0.41],[0.49,0.22],[2.35,1.29],[2.55,2.25],[3.66,1.89],[5.13,1.39],[3.3,2.89],[3.67,3.81],[3.04,3.13]],
  [[0.51,-2.1],[0.65,-1.3],[-0.03,0.46],[0.52,-0.1],[2.33,0.05],[4.23,1.14],[3.63,0.6],[3.32,2.95],[1.81,4.07],[4.09,4.61],[3.68,3.77]],
  [[-0.41,-1.63],[0.53,-1.18],[1.29,-1.02],[1.63,-0.96],[1.18,0.33],[3.5,1.61],[4.17,0.86],[3.41,2.42],[2.29,2.96],[3.02,3.7],[2.63,3.1]],
  [[-1.54,-1.2],[-1.32,-0.72],[0.74,-0.91],[0.35,0.21],[-0.26,0.51],[1.52,0.25],[1.35,1.86],[0.63,1.45],[3.29,2.08],[1.89,1.98],[0.97,1.61]],
  [[-1.97,-1.65],[-2.82,-1.93],[-0.31,-1.21],[-2.26,-0.21],[-1.44,0.02],[1.56,0.23],[1.23,0.78],[0.17,2.08],[2.35,4.14],[1.88,1.89],[0.12,0.97]],
  [[-1.05,-1.92],[-2.69,-2.92],[-1.83,-1.23],[-1.25,-1.1],[-0.12,-0.48],[-0.39,-0.01],[-0.35,0.48],[0.23,1.9],[0.67,3.48],[1.02,2.39],[-0.47,1.79]],
  [[-1.26,-1.59],[-3.3,-1.06],[-3.88,-0.79],[-0.76,-3.23],[0.37,-2.22],[-0.94,0.74],[0.45,1.71],[0.44,1.12],[1.11,1.58],[0.9,2.55],[-0.05,2.43]],
  [[-2.52,-3.26],[-3.61,-3.62],[-3.89,-3.54],[-2.97,-2.45],[-1.79,-0.8],[-0.52,2.65],[1.12,2.39],[-0.01,0.16],[-0.72,-0.02],[-0.32,1.23],[0.45,1.65]],
  [[-2.7,-5.25],[-5.14,-4.5],[-5.28,-2.19],[-3.82,0.15],[-0.21,0.6],[-0.14,2.89],[-1.51,3.43],[-0.57,2.97],[-0.15,3.38],[0.66,2.94],[-0.35,0.34]],
  [[-0.31,-5.54],[-3.73,-1.42],[-5.36,4.53],[-2.51,3.92],[-0.57,3.55],[-1.76,5.73],[-1.87,4.25],[-1.45,5.12],[-0.29,7.91],[-2.08,1.64],[-4.2,-2.66]],
  [[1.25,-5.03],[0.47,-6.29],[0.3,-8.31],[1.63,-14.03],[0.98,-10.93],[-2.74,-4.88],[-4.68,-10.65],[-5.23,-10.76],[-4.84,-3.43],[-4.72,-3.95],[-4.8,-3.99]],
  [[1.75,-4.33],[2.5,-9.77],[3.2,-16.5],[3.52,-21.83],[2.17,-21.11],[-1.8,-17.99],[-5.38,-19.5],[-6.35,-17.71],[-5.87,-11.81],[-4.84,-7.04],[-3.83,-3.7]],
]

function basis(t) {
  return [(1 - t) ** 3, 4 + t * t * (3 * t - 6), 1 + t * (3 + t * (3 - 3 * t)), t ** 3]
}

function place(x, y) {
  const u = x * (offsets[0].length - 1) / 490, v = y * (offsets.length - 1) / 590
  const i = Math.floor(u), j = Math.floor(v)
  const a = basis(u - i), b = basis(v - j)
  let ox = .8955 * x - 6.75, oy = .8205 * y - 4.15
  for (let m = 0; m < 4; m++) {
    const row = offsets[Math.max(0, Math.min(offsets.length - 1, j + m - 1))]
    for (let n = 0; n < 4; n++) {
      const [dx, dy] = row[Math.max(0, Math.min(row.length - 1, i + n - 1))]
      ox += a[n] * b[m] * dx / 36
      oy += a[n] * b[m] * dy / 36
    }
  }
  return [ox, oy]
}

function register(d, matrix) {
  const path = svgpath(d).transform(matrix).abs().unshort().unarc()
  if (path.err) throw Error(path.err)
  return path.iterate(([op, ...values], _, x, y) => {
    if (op === 'H') return [['L', ...place(values[0], y)]]
    if (op === 'V') return [['L', ...place(x, values[0])]]
    if (!['M', 'L', 'C', 'Q', 'Z', 'z'].includes(op)) throw Error(op)
    const segment = [op]
    for (let i = 0; i < values.length; i += 2) segment.push(...place(values[i], values[i + 1]))
    return [segment]
  }).round(2).rel().round(2).toString()
}

export function midwayPrint(art) {
  const doc = new DOMParser().parseFromString('<svg xmlns="http://www.w3.org/2000/svg">' + art + '</svg>', 'image/svg+xml')
  const main = doc.getElementById('artwork')
  const matrix = main.getAttribute('transform')
  main.removeAttribute('transform')
  for (const path of Array.from(main.getElementsByTagName('path'))) {
    path.setAttribute('d', register(path.getAttribute('d'), matrix))
  }
  for (const path of Array.from(doc.getElementsByTagName('path'))) {
    if (!path.getAttribute('id').startsWith('panel-')) continue
    const transform = path.getAttribute('transform')
    const parts = /^translate\(([.\d]+) ([.\d]+)\) (.+)$/.exec(transform)
    if (!parts) throw Error(transform)
    const [x, y] = place(Number(parts[1]), Number(parts[2]))
    path.setAttribute('transform', 'translate(' + x.toFixed(2) + ' ' + y.toFixed(2) + ') scale(.8955 .8205) ' + parts[3])
  }
  return Array.from(doc.documentElement.childNodes, node => new XMLSerializer().serializeToString(node)).join('')
}
