import { readFileSync } from 'node:fs'
import { DOMParser } from '@xmldom/xmldom'
import { contour } from '../contours.mjs'
import { capitals, typeface } from './lettering.mjs'

const colours = {
  form: ['#241f1e', '#d6ad81', '#f15c2c'],
  report: ['#0c0a15', '#d09f76', '#f0431b'],
  press: ['#373432', '#ddd9d0', '#908c85']
}

// The crest of the wing and two roundels stay constant in all three prints.
// Use the open spaces in the form PNG to set the gaps between tail feathers.
function wing([black, gold, orange], side) {
  return `<g id="${side}-wing"${side === 'right' ? ' transform="translate(475 1) scale(-1 1)"' : ''}>
  <path fill="${black}" d="M0 89Q7.2 99.3 21 108C18.6 90.8 17.35 70.8 19.95 58.7L46.48 99.1C43.4 78 38.72 46.5 43.1 35.7Q58.64 65.14 84.17 109.2L80.8 66.32Q95.67 92 113.53 118.73L21 115.5Q29.6 150 31.12 185.4Q14.45 159.4 2.1 136.52L17.68 147.23Q3.5 112.41 0 89Z"/>
  <path fill="${gold}" d="M6.6 103.7L20.9 108.37 22.66 76.19 46.5 99.1 48.31 62.9 84.68 109.5 84.15 83.6 113.4 118.68 25.92 119.8C39.7 191.3 89.74 251.65 166.6 283.96C88.66 257.81 42.2 209.3 9.6 145.22L19.89 149.91Z"/>
  <path fill="${orange}" d="M10 107.71L20.9 108.37 26.11 86.68 46.5 99.1 51.49 79 85.16 110.01 87.5 97.8 113.4 118.68 25.91 119.8C40.2 191.75 92.4 254.17 166.6 283.96C82.5 252.61 44 210.51 15 148.3L19.89 149.91Z"/>
  <path fill="${orange}" d="M35.73 127.36H123.65C137.6 144.5 169.29 160.6 196.35 162.34L214.47 166.86Q196 214.57 180.45 277.78C112.27 256.94 59.69 206 35.73 127.36Z"/>
  <path fill="${gold}" d="M123.6 127.4Q142.5 151.74 190.67 162.3L214.63 166.01 159.61 243.06 156.72 166.48 101.4 205.48Z"/>
  <path fill="${black}" d="M123.6 127.4C137.6 144.42 161.6 156.61 188.9 161.63Q196.8 162.8 205.2 158.35L214.1 166.59 165.52 220.49 162.27 154.29 114.41 186.3Z"/>
  <ellipse fill="${gold}" cx="85.54" cy="161.75" rx="8.72" ry="9.57"/>
  <ellipse fill="${gold}" cx="137.12" cy="218.5" rx="8.84" ry="9.4"/>
  <path fill="${orange}" stroke="${black}" stroke-width="1.12" stroke-linejoin="round" d="M7.45 208.01Q30.48 255.45 113.3 289.85H7.45Z"/>
</g>`
}

function eagle(edition) {
  const [black, gold, orange] = colours[edition]
  const transform = edition === 'form' ? '' : ' transform="matrix(.850672 0 0 .85096 -.52039 -30.612913)"'
  return `<g id="eagle"${transform}>
${wing(colours[edition], 'left')}
${wing(colours[edition], 'right')}
<g id="neck-and-bill">
  <path fill="${orange}" d="M200.45 161.3 208.51 147.18 201.51 148.9 210.79 132.9 204.34 136.2 212.93 117.47 207.5 121.21C218.5 94.53 228.45 82.5 242.15 82.3Q267 82.51 276.05 106.1L269 118Q251.5 115.5 254.47 129L259.1 144.83Q229.5 126.44 207.39 165.74Z"/>
  <path fill="${gold}" d="M219.74 129.3C220.75 109.84 221.43 86.47 241.6 82.22L253.41 146.77C240.54 139.6 230.12 139.62 218.81 147Z"/>
  <path fill="${black}" d="M188.5 161.6C212.02 165.16 217.55 129.39 247.74 140.41C239.04 122.94 222.18 83.63 241.85 82.33C258.62 81.08 272.67 94.11 276.09 106L266 108.88 269.3 118.66C251.45 116.05 251.14 121.31 258.6 141.05C267.8 161.67 283.1 164.28 296.45 159.64L262.42 168.16C256.1 151.05 247.47 143.93 237.41 143.98C224.02 143.89 217.22 151.11 213.54 167.88Z"/>
  <path fill="${orange}" d="M264.16 107.7 276.25 106.18Q282.66 108.65 283.97 114L279.22 128.09Q278.3 121.14 276.08 119.7L268.47 118.52 268.98 113.72Z"/>
  <path fill="${gold}" d="M264.16 107.7 276.25 106.18Q286.33 111.33 283.04 117.77Z"/>
</g>
<g id="tail">
  <path fill="${black}" d="M184.89 293.24 221.04 164.22Q226 150.34 237.06 150.41C247.8 150.27 251.56 158.1 254.91 168.95L292.11 293.24 283.39 295.63 246.58 171.54Q237.54 150.47 228.93 172.03L193.5 295.49Z"/>
  <path fill="${black}" d="M200.1 295.8 229.02 192.87 212.63 295.8ZM219.62 295.8 234.29 201.85 233.18 295.8ZM239.52 295.8 239.1 201.78 254.11 295.8ZM261.69 295.8 243.9 192.78 276.24 295.8Z"/>
</g>
</g>`
}

function initials(edition) {
  if (edition === 'form') return `<g id="initials">
  <path fill="#231f20" stroke="#d6ad81" stroke-width="3.26" stroke-linejoin="round" d="M8.22 315.8H39.42C56.03 333.45 86.12 365 93.44 370.65V315.8H130.23V410.55H99.32C85.61 400.52 65.26 382.61 44.89 359.43V410.55H8.22Z M146.32 315.8H183.33C184.35 325.79 205.53 363.7 216.52 380.26C230.81 359.69 247.89 329.09 249.42 315.8H287.33L235.7 410.55H197.54Z M303.43 315.8H337.8Q334.9 359.8 337.8 410.55H303.43Q306.69 363.2 303.43 315.8Z M351.06 315.8H466.15V341.37Q433.62 338.02 426.85 341.03V410.55H390.84V341.03Q384.7 338.02 351.06 341.37Z"/>
</g>`
  // The old report drawing already measured all four of these outlines.
  const [ink, edge] = colours[edition]
  return `<path id="initials" fill="${ink}" stroke="${edge}" stroke-width="2.7" stroke-linecap="round" stroke-linejoin="round" d="M2 236H54L93 276V245Q93 239 90 236H111Q107 240 107 245V284H62L23.3 245V276Q23.3 282 26 284H3Q7 281 7 276V245Q7 239 2 236Z M125 236H168Q166 239 170 245L192 275L214 245Q218 239 215 236H240Q234 239 230 245L201 284H161L132 244Q129 239 125 236Z M252 236H295Q291 239 291 245V275Q291 281 295 284H252Q256 281 256 275V245Q256 239 252 236Z M312 236H401L405 247Q400 244 393 244H374V275Q374 281 378 284H335Q339 281 339 275V244H320Q314 244 309 247Z"/>`
}

async function form({ drawing: { native } }) {
  const words = []
  for (const [id, a, b] of [['nicola', 0, 87], ['valley', 87, 172], ['institute', 172, 289], ['of', 289, 323], ['technology', 323, 476]]) {
    words.push(await contour(native, (r, g, b0, x, y, alpha) =>
      x > a && x < b && y > 419 ? alpha / 255 : 0, { id, fill: '#231f20', scale: 5, dust: 5, tolerance: .63 }))
  }
  return [eagle('form'), initials('form'), ...words].join('\n')
}

function press() {
  return `<g transform="matrix(1.361156 .00999 -.011177 1.362397 22.890312 10.192739)">
${eagle('press')}
</g>
<g transform="matrix(1.360948 .008439 -.00955 1.375319 18.111169 2.42607)">
${initials('press')}
</g>
<g id="institute-name" transform="matrix(1 .0068 0 1 0 0)" fill="#373432">
${capitals('NICOLA VALLEY INSTITUTE OF TECHNOLOGY', 416.96, 19.47, '23-37 39-43.4 45-58 59-74.7 76-88.1 88.6-105.9 122-137.2 137-152.5 154-165 167-179.8 181-194.1 196-211 228-232 234-248.7 250-262 263-278 279.2-283.4 285-299.3 300-314 316-329.8 331-345 360-376 377-389.7 405-419 421-434.7 436-449.8 451-465.4 467-481.66 483-498.85 500-512 514-529.8 531-545 547.5-562.64', 'arimo-700')}
</g>`
}

function heading(text, intervals, y) {
  const face = typeface('arimo-400')
  const boxes = intervals.split(' ').map(pair => pair.split('-').map(Number))
  const chars = [...text.replaceAll(' ', '')]
  if (chars.length !== boxes.length) throw Error('Check positions for ' + text)
  return chars.map((char, i) => {
    const glyph = face.glyphForCodePoint(char.codePointAt(0))
    const [a, b] = boxes[i]
    const { minX, maxX, minY, maxY } = glyph.bbox
    const length = /[gjyp]/.test(char) ? 82.3 : /[a-z]/.test(char) && !/[lfih]/.test(char) ? char === 't' ? 73 : 61.4 : 79.8
    const sx = +((b - a) / (maxX - minX)).toFixed(6)
    const sy = +(length / (maxY - minY)).toFixed(6)
    const top = y + (/[gjyp]/.test(char) ? 20.75 : /[a-z]/.test(char) && !/[lfih]/.test(char) ? char === 't' ? 7.4 : 19.4 : 0)
    return '<path transform="translate(' + a + ' ' + top.toFixed(3) + ') scale(' + sx + ' -' + sy + ') translate(' + -minX + ' ' + -maxY + ')" d="' + glyph.path.toSVG() + '"/>'
  }).join('\n')
}

function earlier() {
  const svg = new URL('../../../public/identity-collected/reconstructions/nvit-rider-initials-1999.svg', import.meta.url)
  const doc = new DOMParser().parseFromString(readFileSync(svg, 'utf8'), 'image/svg+xml')
  const paths = Array.from(doc.getElementsByTagName('g')[0].childNodes).filter(el => el.localName === 'path')
  if (paths.length !== 9 || !paths[8].getAttribute('d').startsWith('M9 282')) throw Error('Check rider and initials')
  const rider = paths.slice(0, 7).map(el => el.toString().replace(' xmlns="http://www.w3.org/2000/svg"', '')).join('\n')
  return `<path id="circle" fill="none" stroke="#514f3f" stroke-width="5.05" d="M55.6 265.35C-37.3 162 37.9 11.46 158.5 15.3C240.1 13.5 302.1 80.4 299.5 158C297.5 221 252.8 278.8 199.55 294.42"/>
<g id="rider" transform="matrix(1.229927 -.030167 .047495 1.331024 24.449438 34.031712)">
${rider}
</g>
<g id="three-line-name" transform="matrix(1 .0052 0 1 0 -2.04)" fill="#515142">
${heading('Nicola Valley', '394-445.6 456.9-464.5 471.8-511.4 514.2-556.45 564.45-572.35 580.9-624.33 649.55-703.44 701.55-745.17 750.93-759.01 769.1-777 784.65-826.66 830.6-871.16', 44.92)}
${heading('Institute of', '491.9-500.74 511.44-549.47 556.32-594.02 596.71-618.46 624.63-632.61 637.94-659.43 665.9-703.57 708.21-729.9 734.21-775.51 803.68-846.2 849.66-872.13', 175.54)}
${heading('Technology', '441.9-493.3 485.8-527.9 532.74-572.3 578.59-616.22 625.71-663.46 671.16-713.76 721.33-729.55 736.62-779.16 783.2-824.23 830-870.8', 306.36)}
</g>`
}

export const nvit = {
  'recovered-nvit-rider-circle-1989': {
    notes: 'The ring opens behind the mounted rider. The 1999 drawing supplies the silhouette, bridle and ground. The three-line title follows the newspaper.',
    fidelityNote: 'The 1989 reproduction is coarser around the rider and horse. The circle and Arimo lettering are approximate. The g and y in Technology extend below the edge of the surviving crop.',
    extraHeight: 12,
    body: earlier
  },
  'recovered-nvit-eagle-monochrome-2006': {
    notes: 'The eagle and initials in the March 2006 advertisement line up with those on the later report. The name has its own line of type.',
    fidelityNote: 'Three shades stand in for the newspaper’s halftone dots. The printed initials, wing markings and positions support this reconstruction. The underlying colours are unknown.',
    body: press
  },
  'recovered-nvit-eagle-colour-2012-report': {
    notes: 'The report, the March 2006 advertisement and the application form use the same outstretched eagle. The earlier advertisement also has these four serif initials.',
    fidelityNote: 'The two gold discs on each wing, tip markings, tail and open neck follow the larger application form. The ink colours and gold edge follow the report.',
    body: () => eagle('report') + '\n' + initials('report')
  },
  'recovered-nvit-eagle-fullname-colour': {
    notes: 'The application form places the eagle above a curved N, a wide V, a narrow I and an arched T. The full name below follows the form’s transparent image.',
    fidelityNote: 'The three printings share one drawing of the eagle. The hook of the bill and the thin gold outlines are approximate.',
    body: form
  }
}
