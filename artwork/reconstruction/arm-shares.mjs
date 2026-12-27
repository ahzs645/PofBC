// Measured placements of the full badge in the flag artwork. Each flag
// retains its own background, pole, canton, fringe and corner ornaments.
// [badge, background, clearance x/y/x2/y2, destination x/y/width/height].
const placements = {
  'cha-2209-flag-2': ['cha-2209-badge-3', '222d96', [127, 55, 280, 248], [109.72, 52.219, 192.04, 215.1]],
  'cha-2322-flag-1': ['cha-2322-badge-2', '111962', [142, 64, 270, 240], [146.7, 69.3, 120.7, 162.4]],
  'cha-1394-flag-1': ['cha-1394-badge-2', '1a569d', [187, 55, 339, 226], [189.79, 55.01, 140.6, 172.78]],
  'cha-350-flag-1': ['cha-350-badge-2', '1d62b9', [208, 82, 360, 251], [213.93, 85.64, 135.6, 161.48]],
  'cha-3642-flag-2': ['cha-3642-badge-3', '1d3e66', [125, 50, 312, 282], [125.57, 54.16, 186.25, 227.71]],
  'cha-2052-flag-2': ['cha-2052-badge-3', '0062b9', [121, 61, 288, 276], [126.49, 71.76, 158.22, 194.52]],
  'cha-2275-flag-1': ['cha-2275-badge-2', '0d1d7d', [115, 49, 278, 237], [92.91, 38.6, 208.05, 209.35]],
  'cha-345-flag-3': ['cha-345-badge-4', 'cdae51', [186, 70, 262, 174], [177.29, 75.68, 95.94, 93.83]],
  'cha-1644-flag-2': ['cha-1644-badge-4', '014725', [234, 96, 336, 197], [216.85, 74.13, 135.12, 136.08]]
}

const families = [
  ['Bald eagle', 'cha-675-flag-2', 'cha-675-badge-3'],
  ['Houses, chain and dogwood', 'cha-914-flag-1', 'cha-914-badge-2'],
  ['Canton of the arms', 'cha-1507-flag-2', 'cha-1508-flag-1'],
  ['Port Moody arms', 'port-moody-full-2018', 'port-moody-bailey-1988', 'port-moody-simplified-colour-2024', 'port-moody-simplified-mono-2020'],
  ['Four hearts', 'cha-1690-badge-3', 'cha-1690-flag-2', 'cha-1690-arms-1'],
  ['Swan', 'cha-1321-flag-2', 'cha-1321-flag-3'],
  ['Books, flowers and coronets', 'cha-1147-arms-1', 'cha-1393-arms-1', 'cha-1393-flag-2'],
  ['Motto scrolls', 'cha-1449-arms-1', 'cha-1460-arms-1'],
  ['Service shield', 'cha-357-arms-1', 'cha-357-flag-2', 'cha-357-badge-3'],
  ['Hummingbird', 'cha-2903-badge-3', 'cha-2903-flag-2', 'cha-2903-arms-1', 'institution-ufv-full-arms-colour-2019-source', 'institution-ufv-coat-official'],
  ['Sun and cross', 'cha-616-badge-3', 'cha-616-flag-2'],
  ...Object.entries(placements).map(([id, [badge]]) => ['Badge', badge, id])
]
export const sharedParts = Object.fromEntries(families.flatMap(([label, ...members]) =>
  members.map(id => [id, { label, records: members.filter(other => other !== id) }])
))
// The UFV reproduction, the register and the website use the same two
// herons, shield, plants and inscription. The presentation seal has its
// own monochrome hatching and lettering, so it stays a separate study.
const colourPrint = 'institution-ufv-full-arms-colour-2019-source'
const originals = 'fefefe 359744 fec62f 292929 5a99c9 8e423a b1bdd6 22356a 6b7483 dadde6 76c566 9199a5 515152 729246 db423d cda99a 2a693e'.split(' ')
const colourways = {
  'cha-2903-arms-1': {
    fit: 'translate(-41.769 32.6393) scale(.749442 .749804)',
    inks: 'ffffff 3aac4a ffdb33 232323 64afdf a3493e c5d4e8 233a74 7e8795 eceff5 84d871 a6aeba 555658 84a63a f24742 dec0b3 327647'
  },
  'institution-ufv-coat-official': {
    fit: 'translate(18.0015 43.486) scale(.474558 .475321)',
    inks: 'ffffff 5d934a efc343 262626 7198c7 7d443c b0bad2 2d3965 6b727d d8dce5 8dbb67 8d939f 525451 7a8f3d c94640 bda499 486a46'
  }
}
export const masterFor = id => id === 'cha-1508-flag-1' ? 'cha-1507-flag-2'
  : colourways[id] ? colourPrint : placements[id]?.[0]

export function fromMaster(id, master) {
  if (id === 'cha-1508-flag-1') return westVancouver(master)
  const layout = colourways[id]
  if (!layout) return fittedBadge(id, master)
  const ink = layout.inks.split(' ')
  const body = master.svg.split('</desc>')[1].split('</svg>')[0]
  const palette = [...body.matchAll(/id="ink-\d+" fill="#(\w+)"/g)].map(m => m[1])
  if (palette.join(' ') !== originals.join(' ')) throw Error('Check the 2019 print palette')
  const artwork = body.replace('id="artwork"', 'id="print"')
    .replace(/(id="ink-)(\d+)(" fill="#)\w+/g, (_, start, n, attr) => start + n + attr + ink[n - 1])
  return { full: '<g id="ufv" data-master="' + colourPrint + '" data-master-sha256="' +
    master.sha256 + '" transform="' + layout.fit + '">' + artwork + '</g>' }
}

function fittedBadge(id, badge) {
  const [key, hex, [left, top, right, bottom], [x, y, w, h]] = placements[id]
  const rgb = hex.match(/../g).map(s => parseInt(s, 16))
  const sx = +(w / badge.width).toFixed(7), sy = +(h / badge.height).toFixed(7)
  const transform = 'translate(' + x + ' ' + y + ') scale(' + sx + ' ' + sy + ')'
  const content = badge.svg.split('</desc>')[1].split('</svg>')[0]
    .replaceAll('id="', 'id="badge-').replaceAll('url(#', 'url(#badge-')
  let group = '  <g id="badge" data-source="' + key + '" data-sha256="' + badge.sha256 +
    '" transform="' + transform + '">' + content + '  </g>\n'
  // Only the badge above the title ribbon appears in this impression.
  // Clip the wreath above the returning scroll. Retain the dogwood tip.
  if (id === 'cha-2209-flag-2') {
    group = group.replace(/<g aria-label="BRITISH COLUMBIA SHERIFF SERVICE"[\s\S]*?<\/g>/, '')
    const edge = 'M125 50H282V207H263L262 216L258 217L254 225L246 224L243 233L235 232L231 237L219 237L218 240L200 242L192 240L183 236L174 235L165 230L157 221L153 214L145 210H125Z'
    group = '  <clipPath id="wreath"><path d="' + edge + '"/></clipPath>\n' +
      '  <g clip-path="url(#wreath)">\n' + group + '  </g>\n'
  }
  // Port Coquitlam prints its three salmon on a plain white circle. The
  // thin red perimeter of the stand-alone badge is absent from the flag.
  if (id === 'cha-1644-flag-2') {
    group = '  <clipPath id="fish"><circle cx="285.3" cy="144.5" r="45.8"/></clipPath>\n' +
      '  <g clip-path="url(#fish)"><circle cx="285.3" cy="144.5" r="46.8" fill="#ffffff"/>\n' +
      group + '  </g>\n'
  }
  return {
    remove({ data, info }) {
      for (let y = top; y < bottom; y++) {
        for (let x = left; x < right; x++) data.set(rgb, 4 * (y * info.width + x))
      }
    },
    add: group
  }
}

// Both grants describe the West Vancouver arms. The second print
// compresses the square banner to the aspect of its blue flag's canton.
function westVancouver(master) {
  const content = master.svg.split('</desc>')[1].split('</svg>')[0]
    .replaceAll('id="', 'id="canton-').replaceAll('url(#', 'url(#canton-')
  return { full: `  <path fill="#074782" stroke="#191d3a" stroke-width="2.3" d="M14.6 13.2H387.4L386.8 233.7L12.9 234.7Z"/>
  <path fill="#f3ede0" d="M14.1 13H199V128H14Z"/>
  <clipPath id="panel"><path d="M14 13H199V128H14Z"/></clipPath>
  <g id="banner" data-master="cha-1507-flag-2" data-master-sha256="${master.sha256}" clip-path="url(#panel)">
    <g transform="matrix(.757 -.001 -.002 .457 -1.6 4.3)">${content}</g>
  </g>
  <path stroke="#18203e" fill="none" stroke-width="1.65" d="M14.6 12.8L199.5 13.3L198.7 128L13.8 127.5Z"/>` }
}
