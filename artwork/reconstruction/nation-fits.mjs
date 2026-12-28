import { contour, render } from './contours.mjs'
import { cayoose } from './nation-details.mjs'

// Keys are local published filenames without the extension. Swatches come from
// solid areas of the originals. Keeping a restricted palette avoids tracing
// antialiasing as a third colour along fine edges.
const swatches = {
  'gitsegukla-emblem': '000000 ff0000 ffffff',
  'gitsegukla-header': '000000',
  'matsqui-banner': 'ffffff 111312 ed1c2f',
  'adams-lake-horizontal': 'ffffff 1f1e1c',
  'cheam-bilingual': '000000 b22028 231f20',
  'cheam-roundel': '000000 b31c27',
  'doig-river-dark-type': 'ffffff 000000 603917 20a8e0 00652e 008641 ed1c24 00a651 fff200 fab31a 62bd47',
  'esketemc-horizontal': 'ffffff 000000 a50000 c36e42 d6bd68',
  'gwasala-nakwaxdaxw-logo': 'ffffff',
  'esketemc-territory': 'd6bd68 000000 a50000',
  'gitxaala-reverse': 'fafafb 231f1f 000000 95969a 9faab3 d01e28',
  'gwasala-nakwaxdaxw-dark-type': '101010 ffffff b52c2e c5c5c5 922224',
  'gwasala-nakwaxdaxw-figure': 'ffffff b52c2e 101010 c5c5c5 922224',
  'haisla-stacked': '231f20 e51e25',
  'hupacasath-red': 'b30000',
  'kitselas-dark-type': 'd42f29 221f1f ffffff',
  'kitsumkalum-white': 'ffffff',
  'kwakiutl-stacked': 'ffffff 1b1d2a',
  'kwikwasutinuxw-haxwamis-disc': 'ff9900 191000',
  'kyuquot-checleseht-capitals': 'ffffff 772817',
  'kyuquot-checleseht-horizontal': 'ffffff',
  'lake-babine-horizontal': 'ec1e24 231f20',
  'mowachaht-muchalaht-blue': '105595 040707 949699',
  'namgis-named': 'ffffff 070707',
  'quatsino-colour': '000000 fe0002 007236',
  'seabird-island-figure': 'ffffff 231f20 981b1e',
  'seabird-island-short': '000000 981b1e',
  'tahltan-gold': 'dbb062 ffffff',
  'takla-stacked': 'ffffff 1c1c1a 4f2d5f 802a2b',
  'tlaamin-horizontal': 'ffffff 090b0a f90b10',
  'tobacco-plains-dark-type': '093a22 e8ead1 0e6937 6ecddd 6f9371',
  'toquaht-tagline': '040707 ffffff d5372e',
  'toquaht-stacked': '040707 ffffff d5372e',
  'tsartlip-bilingual': 'ffffff d42c28 939393',
  'tsawout-black': '000000',
  'tsawout-named': 'ffffff 0b0b0b',
  'tsawwassen-footer': '7f7f73',
  'west-moberly-swan': '000000',
  'squamish-news': 'ffffff d33928 231f20',
  'tahltan-authorization': 'ffffff 92191e',
  'xatsull-posting': 'ffffff',
  'osoyoos-vertical': 'ffffff',
  'osoyoos-mobile': '464646',
  'haida-nation-black': 'ffffff 000000',
  'tsil-kaz-koh-green': 'ffffff 1b5c30',
  'lhooskuz-dene-named': 'ffffff 000000 fc0127',
  'adams-lake-emblem': '1f1e1c',
  'akisqnuk-large': 'ffffff 242021 8dd8f7 d1cb6b 71bbac a5acd8 f4bd85',
  'anspayaxw-emblem': '000000 ffffff c33435',
  'blueberry-river-logo': 'ffffff',
  'blueberry-river-emblem': 'd980b5 ffb71b 231f20 ffffff 006266 007f87',
  'boston-bar-logo': '000000 1a1a1b ed242f',
  'boston-bar-white': 'ffffff ed242f',
  'cayoose-creek-logo': 'ffffff 231f20 a2291d',
  'chawathil-logo': 'ffffff 493534 7a7788 eeea31',
  'cheam-header': '000000 b31c27',
  'cheam-footer': '000000 b4282e',
  'cheslatta-carrier-logo': 'ffffff 231f20 fff200',
  'coldwater-logo': '7cafb0 8c3231',
  'cooks-ferry-logo': 'ffffff a31923 231f20',
  'ditidaht-logo': 'ffffff 080707 e43325',
  'gitanmaax-logo': '231f20 ef4035 ffffff',
  'gitgaat-emblem': '000000 ffffff e42b30',
  'gitwangak-logo': 'ffffff 000000 e53731',
  'gitxaala-logo': '505151 ffffff 231f1f d01e28',
  'haida-nation-logo': 'ffffff c7292c',
  'haida-nation-logo-2': 'ffffff',
  'hagwilget-emblem': 'ffffff 7779b1 68446b 382348 771c34',
  'halalt-emblem': '744029 c66b50',
  'halalt-emblem-2': '040707 ed1b2e ffffff',
  'heiltsuk-black': 'ffffff 242122',
  'heiltsuk-council': 'ffffff',
  'heiltsuk-white': 'ffffff',
  'hesquiaht-logo': '000000 ffffff',
  'hesquiaht-horizontal': 'ffffff 050708 231f20',
  'hupacasath-header': 'bf1e2e ffffff',
  'iskut-emblem': '231f20 ed1c24 ffffff 000000',
  'iskut-wordmark': 'ffffff',
  'kanaka-bar-logo': 'ffffff bc5976 010101',
  'kitasoo-logo': 'ffffff',
  'kitselas-logo': '000000 d7292e',
  'kitsumkalum-emblem': '000000 ffffff f05026 939598',
  'kitsumkalum-logo': '2d2e2d db4f33',
  'klahoose-logo': '232323',
  'komoks-logo': 'ffffff 48584a 873a34 f3c300',
  'kwiakah-wordmark': '1e3a32',
  'kwikwasutinuxw-haxwamis-flat': 'ff9900 352307',
  'kwikwasutinuxw-haxwamis-shadow': 'ff9900 000000',
  'lake-babine-logo': 'ffffff ee1f25 231f20',
  'lax-kwalaams-large': 'ffffff dca682 f02d24 000000',
  'lheidli-tenneh-logo': '000000 ffffff bf1e2e',
  'lhooskuz-dene-emblem': 'ffffff 080808 fc0127',
  'lilwat-logo': '993535 ffffff b0b0b0',
  'lyackson-logo': '1e1b18 000000 c11514',
  'lyackson-emblem': '000000 c11514',
  'lyackson-white': 'ffffff 000000 c11514',
  'metlakatla-emblem': 'ffffff 000000 c8281e',
  'mcleod-lake-logo': 'ffffff f5f6f7 51a4da 050708 ed1c24 144f31 231f20 ca852a 6c331e',
  'mowachaht-muchalaht-logo': 'f4f5f6 981a23 1c1517',
  'namgis-emblem': 'e34c26 ffffff',
  'namgis-horizontal': 'ffffff ee5239',
  'nazko-logo': '7f0000',
  'nazko-logo-2': 'ffffff',
  'nquatqua-emblem': 'fafafa 100f0b',
  'okanagan-emblem': '009ba8',
  'old-massett-large': '000000 ffffff',
  'pauquachin-logo': 'ffffff 000000 821d30',
  'peters-white': 'ffffff',
  'peters-shadow': 'ffffff 292929',
  'quatsino-emblem': '005d39 ffffff',
  'ross-river-dena-council-logo': 'ffffff 6c181a 989898 141414',
  'saikuz-logo': '000000 eb1c2a ffffff',
  'samahquam-emblem': '000000',
  'seabird-island-logo': '000000 941215',
  'tsleil-waututh-logo': 'db1e26 000000 ffffff',
  'sumas-large': 'e01f29 221f20 ffffff',
  'semiahmoo-logo': '000000 e74324 ffffff',
  'skawahlook-logo': 'ffffff 12a89d 272262',
  'skeetchestn-logo': 'ffffff',
  'skidegate-emblem': '000000 ffffff db3e1f',
  'skowkale-logo': '201349 117ec2 258bcb',
  'skuppah-emblem': '713c17 e3d5bc',
  'squamish-emblem': '000000 d13828',
  'snaw-naw-as-logo': 'ffffff 097ec2 f5c217 231f20',
  'snpinktn-header': '183151 221f20 ffffff',
  'snuneymuxw-logo': 'ffffff',
  'snuneymuxw-horizontal': '000000',
  'songhees-logo': 'ffffff 9e1b30 231f20 fcb426',
  'splatsin-emblem': '000000',
  'spuzzum-wordmark': '201e1e ed7d31',
  'sqewlets-logo': 'ffffff 818181 000000 b52e2c',
  'squiala-logo': '040707 cf1f26 ffffff',
  'sqwa-logo': 'ffffff 878787 000000 961a1b',
  'skwlax-te-secwepemculecw-large': 'ffffff 0f0f0f 919fa8 63dafc 1b351a ca021f',
  'stellaten-logo': 'ffffff 000000 c62323',
  'stsailes-logo': 'ffffff 030303 bc2035',
  'stzuminus-horizontal': 'ffffff 136a79 24707f',
  'tahltan-logo': 'ffffff 231f20 c41923',
  'tahltan-logo-2': 'd71921 ffffff',
  'taku-river-tlingit-logo': '050707 a71e26 ffffff',
  'tla-o-qui-aht-logo': '1e1e1e 981e32',
  'tlatlasikwala-masthead': '000000 ffffff',
  'tlazten-emblem': 'cc1041',
  'tletinqox-emblem': 'ffffff 000000 00a0c6',
  'toquaht-logo': '040707 ffffff d5372e',
  'tsawout-logo': 'fdc973 ffffff',
  'tsawwassen-logo': 'bf2938',
  'tsideldel-logo': '373435 d52236',
  'tsil-kaz-koh-emblem': '000000 ffffff 7d5321 0b733c',
  'tsou-ke-emblem': '000000 ffffff e62524 151963',
  'tsou-ke-one-ink': '000000',
  'tsqescen-large': '000000 ffffff 1333be ffc91f dc0913',
  'tsuubaa-asatx-emblem': 'ffffff 000000 c10400',
  'upper-nicola-logo': '5c242a',
  'we-wai-kai-emblem': 'ffffff 000000 bd121e',
  'wetsuweten-first-nation-white': 'ffffff',
  'witset-emblem': 'ffffff ed1c24 000000',
  'wuikinuxv-logo': 'ffffff 858585 000000',
  'xatsull-logo': 'c20f2f',
  'xaxlip-logo': 'ffffff',
  'xaxtsa-logo': 'bf1e2e 020306 231f20 ffffff',
  'musqueam-logo': 'ffffff',
  'homalco-emblem': '00b0a0',
  'xwisten-logo': 'ffffff',
  'yaqan-nukiy-logo': '262626 c61a1a ffffff',
  'tkemlups-te-secwepemc-logo': '000000 ffffff fcb042 599c96 fa3614',
  'tkemlups-te-secwepemc-stacked': '000000 ffffff fd9d38 488c85 e93021',
  'tobacco-plains-logo': 'e8ead1 093a22 0e6937 6ecddd 6f9371 ffffff',
  'tobacco-plains-emblem': 'e8ead1 093a22 0e6937 6ecddd 6f9371',
  'tobacco-plains-horizontal': 'ffffff 373626',
  'yunesitin-emblem': 'ffffff 070707 c93423 1553eb 04124e 978d86',
}

// The diagonal, outer curve and two smaller hanging shapes run over the sky,
// trees and water. Follow their edge in the photograph's pixel coordinates.
const silhouette = `M154 120 Q152.2 116 155.8 115 L173.6 109.4 Q175 109 176.4 110.8
  Q201 147 247.5 169.8 L251.8 165.7 L257 147.6 L263.4 148 L263.8 152 L265 148 L270.7 148.2 L271.5 181.2
  L281 185 Q285.1 186.6 285 195 C285.5 215 262 239 242 242.4 Q233.7 244.6 211.4 243.6
  Q198 243.4 190.5 231 Q185.5 231 180.8 228 L181.6 233.7 C183.7 242.7 166.8 242.1 170.9 231.5
  L173.3 222.3 Q171 224.4 166.2 223.5 C174.1 237 151.5 238.3 159.7 220.5 L168.4 209.3
  Q160.8 193.2 167.5 188.1 L161.8 174.4 Q159 170 168.5 163 L170 156 Z`

// Keep the name, including its raised marks and underline, separate from
// the emblem. Remove the photograph only in this derivative.
const masthead = ({ data, info }) => {
  const cut = render(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="64 44 282 250"><path d="${silhouette}"/></svg>`, 282).pixels
  for (let i = 0; i < data.length; i += 4) {
    const y = Math.floor(i / 4 / info.width) + 44, x = i / 4 % info.width + 64
    const light = 0.25 * data[i] + 0.6 * data[i + 1] + 0.15 * data[i + 2]
    if (cut[i + 3]) {
      data[i + 3] = cut[i + 3]
    } else {
      const name = (y <= 134 && (x < 151 || x > 212 || y < 106)) || (y >= 258 && y < 290 && x >= 120 && x < 306)
      const ground = y <= 134 ? 181 : 115
      data[i + 3] = name ? Math.max(0, Math.min(255, Math.round(255 * (1 - light / ground)))) : 0
      data.fill(0, i, i + 3)
    }
  }
}

const outlineMasthead = drawing => {
  const edge = `  <path id="outline" transform="translate(-64 -44)" d="${silhouette}" fill="none" stroke="#000000" stroke-width="1.26" stroke-linejoin="round"/>`
  return drawing.svg.replace('</svg>', edge + '\n</svg>')
}

// The two thin printed rings survive in short sections of the small image.
// Use the measured centres and radii instead of tracing the breaks as gaps.
const rings = drawing => drawing.svg.replace('</svg>', `  <g id="rings" stroke="#d4c9c7" fill="none">
    <circle cx="89.7" cy="89.25" r="87.7" stroke-width="1.2"/>
    <circle cx="89.7" cy="89.25" r="55.3" stroke-width="1.4"/>
  </g>
</svg>`)

// The published alpha channel separates the face from the recessed edges.
const relief = ({ data }) => {
  for (let i = 0; i < data.length; i += 4) {
    data.set(data[i + 3] >= 235 ? [198, 107, 80] : [116, 64, 41], i)
  }
}
const copper = drawing => {
  // Fit the central reflections and the warm ends of the wings separately.
  // One path cuts all the reflected colours to the same face. The soft
  // shadow belongs to the relief, and leaves the openings transparent.
  const face = drawing.svg.match(/    <path id="ink-2".+/)[0]
  const mask = face.replace('id="ink-2" fill="#c66b50"', 'clip-rule="evenodd"')
  const [sx, sy] = drawing.svg.match(/scale\(([\d.]+) -([\d.]+)\)/).slice(1).map(Number)
  const rect = (id) => `<rect width="${Math.round(drawing.width / sx)}" height="${Math.round(drawing.height / sy)}" fill="url(#${id})"/>`
  const reflection = (id, x, y, radius, ink, opacity) =>
    `<radialGradient id="${id}" cx="${x}" cy="${y}" r="${radius}">
      <stop stop-color="${ink}" stop-opacity="${opacity}"/>
      <stop offset=".45" stop-color="${ink}" stop-opacity="${opacity * .73}"/>
      <stop offset="1" stop-color="${ink}" stop-opacity="0"/>
    </radialGradient>`
  const gradients = `  <defs>
    <linearGradient id="copper" x1="0" x2="0" y1="1" y2="0">
      <stop stop-color="#4b2219"/><stop offset=".16" stop-color="#a85431"/>
      <stop offset=".29" stop-color="#a95239"/><stop offset=".42" stop-color="#c0654a"/>
      <stop offset=".54" stop-color="#ce7053"/><stop offset=".68" stop-color="#b15c49"/>
      <stop offset=".81" stop-color="#743933"/><stop offset=".96" stop-color="#321d1a"/>
      <stop offset="1" stop-color="#23191a"/>
    </linearGradient>
    ${reflection('left', .105, .51, .258, '#ff985a', 1)}
    ${reflection('right', .861, .587, .26, '#ffac4c', 1)}
    ${reflection('centre', .488, .362, .312, '#ffb165', 1)}
    <filter id="relief" x="-12%" y="-12%" width="124%" height="124%" color-interpolation-filters="sRGB">
      <feGaussianBlur in="SourceAlpha" stdDeviation="1.17"/>
      <feOffset dy="1.8" result="base"/>
      <feFlood flood-color="#471909" flood-opacity=".76"/>
      <feComposite in2="base" operator="in" result="cast"/>
      <feOffset in="SourceAlpha" dx="-.52" dy=".82" result="top"/>
      <feComposite in="SourceAlpha" in2="top" operator="out" result="light"/>
      <feFlood flood-color="#ffc88a" flood-opacity=".72"/>
      <feComposite in2="light" operator="in" result="glint"/>
      <feOffset in="SourceAlpha" dx=".9" dy="-1.45" result="lower"/>
      <feComposite in="SourceAlpha" in2="lower" operator="out" result="edge"/>
      <feFlood flood-color="#3e1405" flood-opacity=".74"/>
      <feComposite in2="edge" operator="in" result="shade"/>
      <feMerge>
        <feMergeNode in="cast"/><feMergeNode in="SourceGraphic"/>
        <feMergeNode in="shade"/><feMergeNode in="glint"/>
      </feMerge>
    </filter>
  </defs>`
  return drawing.svg.replace('  <g id="artwork"', gradients + '\n  <g filter="url(#relief)">\n  <g id="artwork"')
    .replace('fill="#744029"', 'fill="#622a19" opacity=".52"')
    .replace(face, () => `    <clipPath id="surface">${mask.trim()}</clipPath>
    <g clip-path="url(#surface)">
      ${['copper', 'left', 'right', 'centre'].map(rect).join('\n      ')}
    </g>`)
    .replace('</svg>', '  </g>\n</svg>')
}

// The hairline in the 131-pixel header is less than one source pixel high.
const softShadow = drawing => {
  const silhouette = drawing.svg.match(/  <g id="artwork"[^>]+>[\s\S]*?<\/g>/)[0]
    .replace('id="artwork"', 'id="shadow"').replaceAll('id="ink-', 'id="shade-').replaceAll(/fill="#[0-9a-f]+"/g, 'fill="#3c3c3c"')
  return drawing.svg.replace('  <g id="artwork"', () => `  <defs>
    <filter id="soften" x="-20%" y="-20%" width="140%" height="140%" color-interpolation-filters="sRGB">
      <feGaussianBlur stdDeviation="24"/>
    </filter>
  </defs>
  <g filter="url(#soften)" opacity=".92">
${silhouette}
  </g>
  <g id="artwork"`)
}

// The Potrace groups have a flipped y axis. Define the start of each
// vertical blend at the top of its painted region in the source.
const blend = (ink, name, top, bottom) => ({ svg }) => svg
  .replace(/<g /, `<defs>
    <linearGradient id="${name}" x1="0" x2="0" y1="1" y2="0">
      <stop stop-color="${top}"/><stop offset="1" stop-color="${bottom}"/>
    </linearGradient>
  </defs>
  <g `)
  .replace(`fill="${ink}"`, `fill="url(#${name})"`)

const sun = { finish: blend('#fab31a', 'sun', '#ffc70d', '#f79927') }
const octagon = { finish: blend('#c36e42', 'octagon', '#b74328', '#d1985b') }

// The faint cuts in both sides of the neck are mostly one pixel wide.
// Follow the centre of the alpha falloff, including the irregular gaps
// between the short strokes at the back. Coordinates in the 41×40 PNG.
const shackan = drawing => {
  drawing.colours = 1
  return drawing.svg.replace('\n\n  </g>', `
    <path id="profile" fill="#000000" fill-rule="evenodd" d="
      M0 20.1 Q1.6 19.9 2.2 18.1 C2.2 13.8 1.4 10 6.3 7.2
      Q5.4 4.6 6.6 4 Q7.6 4.4 8.6 6.3 L9.7 6.4
      Q10.4 3.4 18.1 3.5 Q20.4 .35 24.9 0 L24.8 .95 Q21.4 1.5 20 4.1
      L21.3 4.35 Q25.1 1.4 28.2 1.3 L30.3 2.18 Q26.2 2.7 23.75 5.42
      Q27.75 3.08 30.5 2.58 L31.65 3.58 Q28.3 4.09 25.93 6.63
      Q30.3 4.07 32.95 3.68 L33.99 5 Q30.32 5.58 27.94 7.94
      Q31.2 6.25 34.53 5.58 L35.98 6.91 Q32.32 7.19 29.74 9.51
      Q33.64 7.89 35.76 7.8 L37.7 9.73 Q34 9.98 31.97 11.83
      Q35.65 10.98 37.56 11.28 L38.63 12.3 Q35.17 12.14 33.05 13.94
      Q36.81 12.96 38.24 13.1 L39.63 14.32 Q36.73 14.6 33.41 15.93
      Q36.93 15.42 39.68 15.6 L39.25 17 Q36.53 16.98 33.89 18.79
      Q37.27 17.86 40.23 18.1 L40.1 19.08 Q38.41 19.3 36.56 20 L40.28 20
      L40 23.47 L40.63 25.28 L35.75 25.43 L35.49 25.97 L41 26.12
      L41 27.27 L35.62 27.27 L28.23 34.13
      C25.75 32.06 25.34 24.69 25.3 19.88
      C25.27 14.4 21.29 8.21 13.71 8.02
      C19.16 10.2 23.74 14.03 23.81 19.83
      C24.21 25.77 24.91 33.67 27.49 35.5
      L21.8 39.92 Q18.94 39.31 16.21 37.33 L11.49 38.29
      C12.6 31.5 18.45 25.04 18.59 17.62
      Q18.69 12.05 11.54 9.83 L12.71 11.35 Q17.65 13.03 17.35 18.08
      C17.33 25.36 11.65 32.45 10.89 37.63 Q9.89 38.19 8.44 37.1 L3.14 34.13
      Q8.08 28.95 10.72 22.67 C12.1 19.71 15.52 17.7 13.04 13
      C13.59 18.08 11.21 17.94 9.3 21.56 L7.42 25.61
      Q4.89 26.64 3.52 25.74 L3.49 22.29 L4.36 19.43 Q1.4 22.43 0 21.26 Z
      M8.12 9.32 Q3.15 11.9 4.74 19.46 Q4.01 12.36 8.12 9.32 Z
      M7.47 13.53 L6.36 14.67 L7.74 15.15 Z
      M9.96 15.37 Q6.32 16.31 5.36 19.33 Q7.91 16.94 9.96 15.37 Z"/>\n  </g>`)
}

// In the 96 px disc the three colours touch. Find the separate white
// openings in the outer ring, and fit the almost symmetric centre line by
// line. The mouths of the small outer figures do vary around this circle.
const snuneymuxw = async drawing => {
  const openings = await contour(drawing.native, (r, g, b, x, y, a) => {
    const radius = Math.hypot(x - 48.32, y - 48)
    return radius > 32 && radius < 45.5 ? (g - 13) / 242 * a / 255 : 0
  }, { id: 'ring-openings', fill: '#ffffff', tolerance: 1.3, dust: 32, scale: 16 })
  const side = `<path d="M37.98 24.9 Q36.32 27.18 38.81 29.83 L31.21 28.82 Q34.23 26.12 37.98 24.9 Z
      M22.27 45.25 C22.74 38.87 31.54 36.73 46.91 42.11
      Q44.7 44.67 42.48 48.78 C40.81 51.04 38.6 50.57 24.16 51.33
      Q21.69 51.1 22.18 47.26 Q26.79 47.22 32.55 48.55
      C30.22 47.58 29.27 44.28 31.46 41.87 Q29.68 41.98 22.27 45.25 Z
      M43.79 50.01 Q46.71 49.59 46.69 52.48 Z
      M26.33 56.64 Q26.76 54.08 38.21 53.56
      C45.23 53.26 45.02 54.6 46.42 62.86 Q43.54 57.06 40.48 57.58 L27.02 57.31 Z"/>
      <path fill="#141416" d="M36.53 48.36 Q39.68 45.42 36.41 41.86 Q41.4 43.92 43.52 45.87 Z"/>`
  drawing.colours = 3
  return drawing.svg.replace('\n\n  </g>', `
    <circle id="paper" cx="48" cy="48" r="48" fill="#ffffff"/>
    <circle id="ring" cx="48.32" cy="48" r="47.4" fill="#950e14"/>
    ${openings}
    <circle id="border" cx="48.32" cy="48" r="30.53" fill="#ffffff"/>
    <circle id="centre" cx="48.32" cy="48" r="28.46" fill="#141416"/>
    <g fill="#ffffff">
      <ellipse cx="48.32" cy="26.17" rx="8.59" ry="4.55"/>
      <ellipse cx="48.32" cy="26.65" rx="5.27" ry="3.41" fill="#000000"/>
      <path d="M27.8 32.96 Q31.27 30.37 41.65 32.41 Q48.32 33.52 54.99 32.41
        Q65.37 30.37 68.84 32.96 Q65.7 31.41 53.96 33.41 Q49.39 34.02 48.32 40.27
        Q47.25 34.02 42.68 33.41 Q30.94 31.41 27.8 32.96 Z"/>
      <g id="left">${side}</g>
      <g id="right" transform="translate(96.64 0) scale(-1 1)">${side}</g>
      <ellipse cx="34" cy="45" rx="3.35" ry="3.76" fill="#000000"/>
      <ellipse cx="62.64" cy="45" rx="3.35" ry="3.76" fill="#000000"/>
      <path d="M26.6 61.18 Q40.76 61.34 42.27 62.85
        C45.58 65.07 45.71 72.18 48.32 72.18 C50.93 72.18 51.06 65.07 54.37 62.85
        Q55.88 61.34 70.04 61.18 C60.56 78.31 36.08 78.31 26.6 61.18 Z"/>
    </g>\n  </g>`)
}

const adjustments = {
  'snuneymuxw-red': { frameOnly: true, finish: snuneymuxw },
  'gitsegukla-emblem': { size: 3500, dust: 4 },
  'matsqui-banner': { size: 2560, dust: 5 },
  'doig-river-dark-type': sun,
  'doig-river-logo': sun,
  'esketemc-horizontal': octagon,
  'esketemc-stacked': { finish: blend('#c36e42', 'octagon', '#f4f4f4', '#fefefe') },
  'esketemc-territory': octagon,
  'cheam-roundel': { size: 3000, dust: 4 },
  'ehattesaht-chinehkint-stacked': { colours: 17, dust: 5, neutral: 30 },
  'gwasala-nakwaxdaxw-figure': { alpha: 65 },
  'kwikwasutinuxw-haxwamis-disc': { alpha: 200, dust: 2 },
  'quatsino-colour': { size: 2200 },
  'seabird-island-figure': { size: 2400, dust: 5 },
  'shxwhay-logo': { colours: 20, neutral: 30 },
  'shxwhay-reverse': { colours: 18, neutral: 30 },
  'tsartlip-bilingual': { size: 2400 },
  'tsawout-named': { size: 2250 },
  'tsawout-black': { size: 2500 },
  'toquaht-logo': { size: 3000, dust: 3 },
  'toquaht-tagline': { size: 2800, dust: 2 },
  'ahousaht-emblem': { colours: 22, dust: 8 },
  'cayoose-creek-logo': { frameOnly: true, finish: cayoose },
  'chawathil-logo': { dust: 2 },
  'ditidaht-logo': { neutral: 42 },
  'hagwilget-emblem': { dust: 8 },
  'halalt-emblem': { alpha: 118, size: 1200, isolate: relief, finish: copper },
  'halalt-emblem-2': { neutral: 30, alpha: 146 },
  'haida-nation-logo': { size: 2400, dust: 2 },
  'heiltsuk-black': { size: 2380 },
  'fort-nelson-large': { colours: 20, size: 1460, dust: 6, neutral: 26 },
  'lax-kwalaams-large': { size: 2200, dust: 3 },
  'simpcw-large': { size: 2560, colours: 9, dust: 3 },
  'yekooche-large': { size: 2400, dust: 3 },
  'mcleod-lake-logo': { dust: 10, neutral: 30 },
  'metlakatla-emblem': { neutral: 35 },
  'okanagan-emblem': { inputSize: 2447, size: 2120 },
  'peters-shadow': { alpha: 90 },
  'peters-white': { size: 1650, dust: 2 },
  'ross-river-dena-council-logo': { neutral: 27, finish: rings },
  'shackan-emblem': { frameOnly: true, finish: shackan },
  'skidegate-emblem': { neutral: 32 },
  'skwlax-te-secwepemculecw-large': { neutral: 23, dust: 8 },
  'songhees-logo': { neutral: 40 },
  'sqewlets-logo': { neutral: 30 },
  'squiala-logo': { alpha: 212, neutral: 28, finish: softShadow },
  'sqwa-logo': { neutral: 30, dust: 8 },
  'splatsin-emblem': { size: 1980, dust: 2 },
  'tlazten-banner': { colours: 18, size: 1460, dust: 20 },
  'tlatlasikwala-masthead': { crop: [64, 44, 282, 250], isolate: masthead, finish: outlineMasthead, dust: 9 },
  'tsou-ke-one-ink': { alpha: 30, opacity: 0.24 },
  'yunesitin-emblem': { neutral: 42, dust: 12 },
  'whispering-pines-clinton-logo': { nativeSvg: true, colours: 10, size: 935 }
}

export const fitFor = key => ({
  ...(swatches[key] && { inks: swatches[key].split(' ').map(hex => '#' + hex) }),
  ...adjustments[key]
})
