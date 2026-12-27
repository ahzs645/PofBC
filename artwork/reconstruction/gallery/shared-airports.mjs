import { readFileSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { contour } from '../contours.mjs'
import { place } from './layers.mjs'

// These two larger, independently traced sources come from the district and
// airport repair batch. Run its recipes before rebuilding their smaller peers.
// Pin exact bytes so that a later change of path order cannot substitute a
// different letter or plane. Remove the tracing program's two-pixel margin.
function master(key, hash, counts) {
  const bytes = readFileSync(new URL(`../../../public/identity-collected/reconstructions/airport-${key}.svg`, import.meta.url))
  if (createHash('sha256').update(bytes).digest('hex') !== hash) throw Error(`Recheck airport source ${key}`)
  const paths = [...bytes.toString().matchAll(/<path[^>]*? d="([^"]+)"/g)].map(m => m[1].split(/(?=M)/))
  if (paths.map(p => p.length).join() !== counts.join()) throw Error(`Recheck ${key} path order`)
  return (group, select = () => true) => `<path transform="translate(-2 -2)" d="${paths[group].filter((_, i) => select(i)).join('')}"/>`
}

async function rockies({ drawing: { native } }) {
  const panel = master('cyxc-four-panel', 'd234c20ecc13f5ea3a1df7bd53c3b9da576494da1633e264c02aa5c436ec1403', [4,2,2,2,1])
  const eagle = place(panel(0, i => i === 3), [57.74555, 17.17994, .280033, .280625, .000625, 0])
  // The tile ends at x=822. Only the 380px version shows the end of this wing.
  const tip = '<path id="flight-feathers" d="M287 61.81Q290.63 63.98 291.63 64.04C293 64.39 294.06 65.61 295.78 65.91C297.8 66.3 297.56 67.79 294.41 67.2Q293.6 66.97 292.48 67.37C290.29 66.21 289.15 67.7 287.15 66.3Z"/>'
  const type = await contour(native, (r,g,b,x,y,a) => y > 87 ? a / 255 : 0,
    { fill: '#ffffff', id: 'airport-and-place', scale: 12, dust: 21, tolerance: .46 })
  return `<g id="rockies-eagle" fill="#ffffff" data-source="airport-cyxc-four-panel-advertising">${eagle}${tip}</g>\n${type}`
}

const brass = '#8c744b'
// At 12 pixels high the counters in British and Canada touch on the proof.
// Use the same slant, stroke and spacing in their repeat letters.
function localLines() {
  const letters = {
    B: 'M.4 0H4.7Q7.5 0 7.5 2.4V3.5Q7.5 4.96 5.88 5.22Q7.65 5.46 7.65 7V8.54Q7.65 11 5.2 11H.4ZM3.52 1.8V4.43Q4.58 4.63 4.58 3.53V2.71Q4.58 1.8 3.52 1.8ZM3.52 6.07V9.2Q4.65 9.2 4.65 8.25V7.15Q4.65 6.07 3.52 6.07Z',
    C: 'M7.55 4.44H4.48V2.42Q4.48 1.65 3.95 1.65T3.39 2.42V8.56Q3.39 9.39 3.93 9.39T4.47 8.56V6.55H7.55V7.9Q7.55 11.24 3.98 11.24Q.25 11.24 .25 7.9V3.1Q.25 -.27 3.98 -.27Q7.55 -.27 7.55 3.1Z',
    a: 'M.39 5.12V4.49Q.39 1.73 3.65 1.73Q6.9 1.73 6.9 4.59V11H4.1V10.31Q3.6 11.16 2.27 11.16Q.25 11.16 .25 9V7.99Q.25 6.43 1.96 5.94L3.97 5.02V4.17Q3.97 3.3 3.48 3.3T3.01 4.17V5.12ZM3.97 6.68Q3.01 7.18 3.01 7.96V8.74Q3.01 9.55 3.48 9.55T3.97 8.74Z',
    d: 'M4.1 0H7V11H4.1V10.32Q3.42 11.18 2.41 11.18Q.28 11.18 .28 9.08V3.78Q.28 1.77 2.41 1.77Q3.42 1.77 4.1 2.63ZM3.14 4.26V8.79Q3.14 9.56 3.63 9.56T4.1 8.79V4.26Q4.1 3.35 3.63 3.35T3.14 4.26Z',
    i: 'M.33 0H3.2V1.5H.33ZM.33 1.93H3.2V11H.33Z',
    n: 'M.27 1.93H3.16V2.66Q3.79 1.73 5.04 1.73Q7 1.73 7 4.14V11H4.1V4.29Q4.1 3.37 3.62 3.37T3.16 4.29V11H.27Z',
    r: 'M.27 1.93H3.19V3.08Q3.61 1.93 4.92 1.77V4.88Q3.19 4.7 3.19 6.28V11H.27Z',
    s: 'M6.4 4.82H3.87V4Q3.87 3.33 3.38 3.33T2.91 4.04Q2.91 4.84 4.48 5.4Q6.61 6.06 6.61 7.75V8.47Q6.61 11.22 3.43 11.22Q.24 11.22 .24 8.6V7.86H2.78V8.71Q2.78 9.52 3.36 9.52T3.87 8.7Q3.87 7.72 2.42 7.22Q.32 6.5 .32 4.89V4.34Q.32 1.7 3.44 1.7Q6.4 1.7 6.4 4.22Z',
    t: 'M.88 .79H3.78V1.93H4.6V3.41H3.78V8.54Q3.78 9.21 4.68 9.13V11H3.24Q.88 11 .88 8.8V3.41H.18V1.93H.88Z'
  }
  letters.h = letters.n.replace('M.27 1.93H3.16', 'M.27 0H3.16')
  const word = (name, x, y, offsets) =>
    `<g id="${name}" transform="matrix(.996 0 -.232 1.085 ${x + 2.56} ${y})">` +
    [...name].map((c, i) => `<path transform="translate(${offsets[i]} 0)" d="${letters[c]}"/>`).join('') +
    '</g>'
  return word('British', 243.12, 152.51, [0,8,13,16.6,21.51,25.53,32.7]) +
         word('Canada', 271.01, 167.60, [0,8,15.56,23.3,30.87,38.55])
}

async function columbia({ drawing: { native } }) {
  const calendar = master('cycz-signature', 'da20d6d608f0546d764e77f928973b0a16ab12260b6a6380443d757cfde68b51', [3,11,99])
  const leaf = `<path id="valley-leaf" fill="#e9242d" d="M19 37.43L26.6 38.8 29.62 34.03 37.11 38.82 34.19 23.34 40.55 26.47 48.16 10.86 55.48 21.8 61.92 15.65 58.87 33.83 66.42 24.19 69.19 28.12 77.66 24.03 73.54 35.09 78.17 36.97 67 46.28Q61 44.53 56.11 48L54.6 44.04Q51 38 44 40.62C34.44 43.05 31.19 55.27 38.11 61.54L31.17 64.74 32.71 57.72 19.14 50.06 23.32 47.52ZM46.16 49.14L48 51 54.55 51.47 53.99 53.92 46.5 53.62 44.28 55.79ZM46.54 64.74L50.45 63.57 50.15 67.42 45.54 67.48Z"/>`
  const name = await contour(native, (r,g,b,x,y,a) => y < 69 && g > r*.56 && r > b*1.18 && g < 189 ? a/255 : 0,
    { fill: brass, id: 'columbia-valley-airport', scale: 10, tolerance: .51, dust: 60 })
  const script = [19.247807, 11.355336, .44021, .438946, 0, .000097]
  const wing = place(calendar(1), script)
  const rule = place(calendar(2, i => i === 62), script)
  const fairmont = place(calendar(2, i => i > 62 && i !== 65 && i !== 71 && (i < 83 || i > 87) && i !== 92 && i !== 93 && i !== 95 && i !== 98),
    [219.839614, 121.649288, .23575, .238736, .001922, 0])
  const province = place(calendar(2, i => i >= 22 && i <= 40 && ![27,28,32,33,34,38,39].includes(i)),
    [136.121216, 54.35963, .321896, .2863, -.0036, .000828])
  return `${leaf}\n${name}
    <g fill-rule="evenodd" fill="${brass}">
      <g data-source="airport-cycz-signature-calendar-2027">${rule}<g id="cycz" fill="#2e378e">${wing}</g>
        <g id="fairmont-hot-springs">${fairmont}</g><g id="province-name">${province}</g>
      </g>${localLines()}
    </g>`
}
export const flightDetails = {
  'airport-cyxc-bird-wordmark': {
    notes: 'The eagle follows the airport’s larger advertising tile. The three lines of serif lettering and the tip of the far wing come from the white signature.',
    fidelityNote: 'The tile ends partway down the wing. The final nine pixels here follow the uncut wing in the smaller file.',
    body: rockies
  },
  'airport-cycz-cycz-wing-script-2023': {
    notes: 'The wing, aircraft and CYCZ script match the calendar. The words Fairmont Hot Springs and Columbia also match after adjustment for size. This file names Columbia Valley Airport.',
    fidelityNote: 'The leaf and its overlap with the C are specific to this version. British and Canada follow the strokes and spacing of the 12-pixel lines in the source.',
    body: columbia
  }
}
