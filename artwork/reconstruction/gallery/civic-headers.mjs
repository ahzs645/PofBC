import { contour, decode, hash } from '../contours.mjs'
import { place } from './layers.mjs'
import { held, published } from './native.mjs'

async function coquitlam(native) {
  const heading = await contour(native, (r,g,b,x,y,a) =>
    x > 1020 && x < 2550 && y > 430 && y < 2010 ? 0 : a/255,
  { id: 'city-port-coquitlam', fill: '#104985', scale: 2, dust: 21, corner: .72, tolerance: .65 })
  // The older report double-prints the blue paths, with a white
  // offset on the lettering. Keep each contour of the O once.
  const leaf = published('port-coquitlam-annual-report-serif-colour', 'leaf', {
    grid: [900,586], count: 102, fit: [231.94,185.79,4.842039,4.59722],
    select: i => i < 19 || [63,64,66,68,70].includes(i),
    colours: { '#004785':'#104985', '#62bb46':'#61bc47' },
  })
  return leaf + '\n' + heading
}

async function qualicum(native) {
  const letters = await contour(native, (r,g,b,x,y,a) => y < 287 ? a / 255 : 0,
    { id: 'town-of-qualicum-beach', fill: '#000', scale: 3, dust: 21, corner: .72, tolerance: .42 })
  // Each wave is bounded by two separately fitted edges. In particular,
  // the point just after the green crest is quite pronounced in print.
  return `${letters}
    <path id="green" fill="#105f57" d="M8 483.5C361.45 215.52 623.57 338.56 714 372C1070.32 555.04 1201.44 521.99 1328 502C1087.41 639.64 854.04 563.38 658 457C338.27 308.09 98.19 424.96 8 483.5Z"/>
    <path id="sky" fill="#6baadd" d="M771 339C1156.86 522.32 1485.62 385.46 1560 308.5C1523.57 402.8 1205.07 618.77 771 339Z"/>
    <path id="sand" fill="#c7a12d" d="M256 532C338.2 429.47 490.19 409.89 609 466C721.47 511.01 830.56 595.69 944 583.5C941.8 591.7 840.1 630.71 652 542.39C580.96 511.47 423.54 426.21 256 532Z"/>`
}

const district = 'tumbler-ridge-monogram-district-logo'
async function tumbler(header) {
  const { bytes } = held(district)
  const {native} = await decode(bytes,{})
  const border = await contour(header, (r,g,b,x,y,a) => a/255,
    { id: 'website-surround', fill: '#fff', scale: 2, corner: .74, dust: 27 })
  const black = await contour(native, (r,g,b,x,y,a) => a/255 * (1 - b / (r > 85 ? 255 : 163)),
    { id: 'hill-shadows-name', fill: '#000', scale: 2, corner: .77, tolerance: .59, dust: 25 })
  const blue = await contour(native, (r,g,b,x,y,a) => y > 407 && b > g
    ? a/255 * Math.min(1 - r/84, b/163) : 0, {
      id: 'cascading-r', fill: '#007ea3', scale: 2, corner: .77, tolerance: .62, dust: 25,
      component: ({ area }) => area > 75000,
    })
  // The top and bottom of each stripe have the same value. The two
  // sampled strips are separated by the crossbar of the monogram.
  const bands = [
    [0,'007ea3'],[31,'0081a7'],[65,'0083a8'],[99,'0086aa'],[132,'0088ad'],[166,'008caf'],
    [199,'008fb1'],[232,'0092b3'],[266,'0095b5'],[299,'0397b8'],[333,'0e9abb'],[366,'1a9dbd'],
    [399,'26a1c1'],[600,'69b5d0'],[634,'73b9d2'],[668,'7bbcd4'],[701,'84c1d8'],[735,'8dc5da'],
    [768,'96c9dd'],[802,'9fcde1'],[835,'a9d2e4'],[869,'b0d6e7'],[902,'b9dae9'],[936,'c3e0ec'],
    [969,'cce4ef'],[1002,'d4e9f2'],[1036,'dfeef4'],[1069,'eaf4fa'],[1103,'f4f9fc'],[1136,'ffffff'],
  ]
  const steps = bands.flatMap(([y,c],i) => [y, bands[i+1]?.[0] ?? 1200]
    .map(end => `<stop offset="${(end/1200).toFixed(6)}" stop-color="#${c}"/>`)).join('')
  const emblem = `<g data-source="${district}" data-sha256="${hash(bytes)}">
    <defs><linearGradient id="bands" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="1200">${steps}</linearGradient></defs>
    <path fill="#e7e7e8" d="M1263 10L2485 1232L1263 2454L42 1232Z"/>
    <path fill="url(#bands)" d="M1222 0L2444 1222L1222 2444L0 1222Z"/>
    ${black}
    ${blue}
  </g>`
  return border + place(emblem, [90.24,111.67,.56117737,.56104907])
}

function kitimat() {
  const gold = '#f1e7c9'
  // The page places this 91 × 99 image over a photograph. The mask
  // supplies the positions, spacing and extra weight of the old setting.
  const fits = [
    [-50.11,69.56,.4984,.477], [-45.14,70.51,.4544,.4628], [-45.14,70.51,.4544,.4628],
    [-45.14,70.51,.4544,.4628], [-44.1,69.31,.448,.486], [-54.87,70.08,.4877,.465], [-64.41,70.51,.5211,.4544],
  ]
  const emblem = published('source-recovered-municipal-kitimat-website-logo', 'kitimat', {
    count: 37, colours: { '#2e3285': gold },
    adapt(doc, paths) {
      paths[0].parentNode.removeAttribute('clip-path')
      const defs = doc.getElementsByTagName('defs')[0]
      defs.parentNode.removeChild(defs)
      for (const [i, path] of paths.entries()) {
        const [x,y,w,h] = fits[i-30] ?? [.04,.33,1.01828,1.0194]
        path.setAttribute('transform', `translate(${x} ${y}) scale(${w} ${h})`)
        path.setAttribute('stroke',gold)
        path.setAttribute('stroke-width', [1.03,1.84,1.84,1.84,.93,.97,.9][i-30] ?? .49)
        path.setAttribute('stroke-linejoin','round')
      }
    },
  })
  return emblem + `\n<path id="small-mark" fill="${gold}" d="M69.2 66.43H71.61V67.04H70.78V68.91H70.07V67.04H69.2ZM71.74 66.43H72.51L73.19 67.79L73.78 66.43H74.46V68.91H73.86V67.61L73.33 68.91H72.89L72.35 67.61V68.91H71.74Z"/>`
}

export const civicHeaders = {
  'kitimat-white-flower-2012': {
    notes: 'The district supplies thirty paths for the emblem and seven for the name. The 2012 guide stacks the two parts on a photograph. Its separate transparency mask gives the letter positions.',
    fidelityNote: 'The pale ink and wider strokes follow the print. The small mark at lower right spans only five pixels and is provisionally read as TM.',
    body: () => `<g transform="translate(19.44 17.47) scale(1.79264 1.79883)">${kitimat()}</g>`,
  },
  'source-recovered-municipal-tumbler-ridge-website-logo': {
    notes: 'The district’s Municipal Logo page supplies a larger printing of the cascading R, black hill and diamond. Its text dates the monogram to 2004. The white surround follows the website header.',
    fidelityNote: 'The stepped shading, lettering and comma after RIDGE come from the larger file. Check the grey offset and the fine black shadow under the R.',
    body: ({ drawing: { native } }) => tumbler(native),
  },
  'source-recovered-municipal-port-coquitlam-website-logo': {
    notes: 'Five paths in the annual report give the leaf, its veins and the open O in the website signature. The lettering changes from serif to sans serif.',
    fidelityNote: 'The leaf is fitted to the full-size website PNG. The letter outlines, including the tail of Q, follow that image.',
    body: ({ drawing: { native } }) => coquitlam(native),
  },
  'source-recovered-municipal-qualicum-beach-website-logo': {
    notes: 'The town website places two lines of capitals above three separate strokes of green, blue and gold. This layout differs from the two-line blue name on file.',
    fidelityNote: 'The paths follow the transparent edges of the town’s 1,570-pixel file. The ends of the waves taper to less than one pixel.',
    body: ({ drawing: { native } }) => qualicum(native),
  },
}
