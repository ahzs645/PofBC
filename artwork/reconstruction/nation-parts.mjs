// Use one source for a repeated element within a Nation's own artwork. Each
// standalone SVG includes the paths. No external references are needed to edit it.
import svgpath from 'svgpath'
import { contour, draw } from './contours.mjs'
import { nativeParts, nativeSource } from './nation-native.mjs'
import { lettering } from './nation-words.mjs'
import { fitFor } from './nation-fits.mjs'
import { spuzzum } from './nation-details.mjs'

const sources = {
  boston: { key: 'boston-bar-white' },
  cheam: { key: 'cheam-roundel' },
  doig: { key: 'doig-river-dark-type' },
  seabird: { key: 'seabird-island-figure', omit: '#ffffff' },
  esketemc: { key: 'esketemc-horizontal', crop: [0, 0, 151, 150] },
  gitsegukla: { key: 'gitsegukla-emblem' },
  gwasala: { key: 'gwasala-nakwaxdaxw-figure' },
  cowichan: { key: 'cowichan-clear', radius: [120, 120, 87] },
  haida: { key: 'haida-nation-logo', omit: '#ffffff' },
  hupacasath: { key: 'hupacasath-red' },
  babine: { key: 'lake-babine-logo', omit: '#ffffff' },
  shxwhay: { key: 'shxwhay-logo', radius: [254.4, 254.1, 178.7] },
  snuneymuxw: { key: 'snuneymuxw-logo' },
  squamish: { key: 'squamish-emblem' },
  tahltan: { key: 'tahltan-gold', omit: '#ffffff' },
  tkemlups: { key: 'tkemlups-te-secwepemc-logo', crop: [0, 0, 297, 250] },
  toquaht: { key: 'toquaht-logo', crop: [0, 0, 4100, 3728] },
  tsawout: { key: 'tsawout-black', crop: [0, 0, 657, 555] },
  tsawwassen: { key: 'tsawwassen-logo', crop: [0, 0, 323, 120] },
  xatsull: { key: 'xatsull-posting' },
  heiltsuk: { key: 'heiltsuk-black', omit: '#ffffff' },
  gold: { key: 'kwikwasutinuxw-haxwamis-disc' },
  lhooskuz: { key: 'lhooskuz-dene-emblem' },
  lyackson: { key: 'lyackson-emblem' },
  ehattesaht: { key: 'ehattesaht-chinehkint-emblem' },
  mowachaht: { key: 'mowachaht-muchalaht-blue', crop: [0, 0, 598, 756], inks: ['#105595'] },
  spuzzum: { key: 'spuzzum-emblem', paths: spuzzum },
  namgis: { key: 'namgis-horizontal', crop: [0, 0, 668, 425] },
  wetsuweten: { key: 'wetsuweten-first-nation-horizontal', crop: [0, 0, 124, 114] },
  'tobacco-plains': { key: 'tobacco-plains-logo', crop: [320, 216, 485, 485] },
  kitsumkalum: { key: 'kitsumkalum-emblem' },
  peters: { key: 'peters-white' },
}
const uses = {
  'snuneymuxw-logo': ['snuneymuxw', null, ''],
  'snuneymuxw-horizontal': ['snuneymuxw', [0, 0, 160, 171], 'translate(41.25155 17.57155) scale(.0851046 .0850636)',
    { inks: { '#ffffff': '#141414' } }],
  'snuneymuxw-gold': ['snuneymuxw', null, 'translate(.71929 .71944) scale(.1494117 .1494167)',
    { inks: { '#ffffff': '#000000' }, disc: [100, 100, 100, '#b4a586', .506] }],
  'haida-nation-black': ['haida', null, 'translate(-93.28017 -77.48431) scale(1.0003734 0.9999057)', { field: '#ffffff', inks: { '#c7292c': '#030708' } }],
  'hupacasath-red': ['hupacasath', null, ''],
  'hupacasath-header': ['hupacasath', null, 'translate(-0.02122 -0.25881) scale(0.332979 0.334285)',
    { inks: { '#b30000': '#bf1e2e' }, shadow: { colour: '#bf1e2e', target: '#ffffff', offset: [0, 1], opacity: 0.85 } }],
  'kitsumkalum-white': ['kitsumkalum', [0, 60, 800, 169], 'translate(-6.1 60.6) scale(.477 .477)',
    { inks: { '#ffffff': 'none', '#f05026': '#ffffff', '#939598': '#ffffff', '#000000': '#ffffff' } }],
  'lake-babine-horizontal': ['babine', [0, 0, 452, 442], 'translate(-0.42776 -2.378) scale(0.7013597 0.7009327)', { inks: { '#ee1f25': '#ec1e24' } }],
  'shxwhay-logo': ['shxwhay', [254.4, 254.1, 178.6], ''],
  'shxwhay-reverse': ['shxwhay', [246.4, 246.1, 172.9], 'translate(.01471 .01462) scale(.968663 .968606)'],
  'squamish-news': ['squamish', [0, 0, 304, 349], 'translate(78.19903 75.5871) scale(0.3922435 0.3918003)', { field: '#ffffff', inks: { '#d13828': '#d33928' } }],
  'tahltan-logo-2': ['tahltan', [0, 0, 317, 104], 'translate(0.23081 0.13698) scale(0.2566492 0.2574036)', { inks: { '#dbb062': '#d71921' } }],
  'tkemlups-te-secwepemc-logo': ['tkemlups', null, ''],
  'tkemlups-te-secwepemc-stacked': ['tkemlups', null, 'translate(-3.47976 -3.34234) scale(0.700663 0.701759)',
    { inks: { '#ffffff': 'none', '#599c96': '#488c85', '#fcb042': '#fd9d38', '#fa3614': '#e93021', '#9e6e29': '#be762a' } }],
  'toquaht-logo': ['toquaht', null, ''],
  'toquaht-tagline': ['toquaht', [[0, 0, 4150, 3707], [4150, 0, 7159, 2180]], 'translate(-0.232 -1.14815) scale(0.9999965 1.0010319)'],
  'toquaht-stacked': ['toquaht', null, 'translate(40.18116 25.81074) scale(0.8406763 0.8418668)'],
  'tsawout-black': ['tsawout', null, ''],
  'tsawout-logo': ['tsawout', null, 'translate(-94.18943 -54.31428) scale(1.080098 1.0780392)', { inks: { '#000000': '#fdc973' } }],
  'tsawwassen-logo': ['tsawwassen', null, ''],
  'tsawwassen-footer': ['tsawwassen', null, 'translate(2.98493 0.41873) scale(1.699725 1.696937)', { inks: { '#bf2938': '#7f7f73' } }],
  'wetsuweten-first-nation-stacked': ['wetsuweten', null, 'translate(55.17871 -0.91156) scale(1.078685 1.060895)', { inks: { '#000000': '#ffffff' } }],
  'xatsull-logo': ['xatsull', null, 'translate(6.21405 11.4851) scale(0.454836 0.453791)', { inks: { '#ffffff': '#c20f2f' } }],
  'xatsull-posting': ['xatsull', null, ''],
  'boston-bar-logo': ['boston', [96, 0, 204, 82], 'translate(101.122 19.43) scale(.13447 .13439)', { inks: { '#ffffff': '#000000' } }],
  'cowichan-logo': ['cowichan', [150, 150, 108.75], 'translate(.09 .37) scale(1.2476 1.24673)',
    { inks: { '#ff2529': '#ed2024', '#ffff06': '#fada06' }, field: '#ffffff' }],
  'cowichan-clear': ['cowichan', [120, 120, 87], ''],
  'haida-nation-logo-2': ['haida', [0, 0, 280, 268], 'translate(1.736 -4.916) scale(.18733)', { inks: { '#c7292c': '#ffffff' } }],
  'cheam-roundel': ['cheam', null, ''],
  'cheam-header': ['cheam', [0, 0, 120, 121], 'translate(0.0323 0.06716) scale(0.0388047 0.0388942)'],
  'cheam-footer': ['cheam', [0, 0, 90, 88], 'translate(0.029 -0.091) scale(0.0281581 0.0282703)', { inks: { '#b31c27': '#b4282e' } }],
  'cheam-bilingual': ['cheam', [0, 0, 320, 300], 'translate(23.5778 0.18314) scale(0.0965373 0.0962479)', { inks: { '#b31c27': '#b22028' } }],
  'seabird-island-figure': ['seabird', null, '', { field: '#ffffff' }],
  'seabird-island-logo': ['seabird', [0, 0, 72, 60], 'translate(2.4042 2.75415) scale(0.025652 0.0259113)',
    { inks: { '#981b1e': '#941215', '#231f20': '#000000' } }],
  'seabird-island-short': ['seabird', [0, 0, 72, 60], 'translate(5.18288 1.00536) scale(0.0232206 0.0233414)',
    { inks: { '#231f20': '#000000' } }],
  'doig-river-dark-type': ['doig', null, ''],
  'doig-river-logo': ['doig', null, '', { inks: { '#000000': '#ffffff' } }],
  // The 150 × 149 common area has identical transparency in the two files.
  'esketemc-horizontal': ['esketemc', null, ''],
  'esketemc-stacked': ['esketemc', null, 'translate(1 1)',
    { inks: { '#000000': '#1e1e1e', '#a50000': '#dcdcdc', '#d6bd68': '#ffffff' } }],
  'esketemc-territory': ['esketemc', null, 'translate(25.98409 8.90711) scale(.989604 .98864)'],
  'gitsegukla-emblem': ['gitsegukla', null, ''],
  'gitsegukla-header': ['gitsegukla', [0, 0, 304, 227], 'translate(34.21097 -20.33175) scale(0.0675038 0.0676265)'],
  'gwasala-nakwaxdaxw-figure': ['gwasala', null, ''],
  'gwasala-nakwaxdaxw-dark-type': ['gwasala', [0, 0, 510, 477], 'translate(0 -.32)'],
  'gwasala-nakwaxdaxw-logo': ['gwasala', [0, 0, 510, 477], 'translate(0 -.32)'],
  'tobacco-plains-dark-type': ['tobacco-plains', [0, 0, 1126, 704], 'translate(320 216)'],
  'heiltsuk-black': ['heiltsuk', null, '', { field: '#ffffff' }],
  'heiltsuk-white': ['heiltsuk', null, 'translate(-1.4 .1) scale(.0454 .0459)', { inks: { '#242122': '#ffffff' } }],
  // Masks use the decoded pixel coordinates. The transform uses the SVG
  // viewBox. The council header decodes at five times its display dimensions.
  'heiltsuk-council': ['heiltsuk', [0, 0, 610, 700], 'translate(-1.4 .1) scale(.0454 .0459)', { inks: { '#242122': '#ffffff' } }],
  'lyackson-emblem': ['lyackson', null, ''],
  'kwikwasutinuxw-haxwamis-disc': ['gold', null, '', { disc: [412.75, 412.35, 412.3, '#ffffff', .549] }],
  'kwikwasutinuxw-haxwamis-flat': ['gold', null, 'translate(-32.73716 -22.379) scale(.314952 .315038)'],
  'kwikwasutinuxw-haxwamis-shadow': ['gold', null, 'translate(-29.7317 -22.37606) scale(.314938 .315032)',
    { shadow: { colour: '#ff9900', offset: [0, 3], opacity: 0.64 } }],
  'lhooskuz-dene-named': ['lhooskuz', [[0, 90, 407, 274], [185, 44, 20, 50]], 'translate(-19.344 -13.134) scale(.86627)'],
  'lyackson-logo': ['lyackson', [0, 0, 76, 90], 'translate(-8.37 .013) scale(.11138 .11136)'],
  'lyackson-white': ['lyackson', [0, 0, 76, 90], 'translate(-8.37 .013) scale(.11138 .11136)', { disc: [36.2, 44.6, 34.7, '#ffffff'] }],
  'ehattesaht-chinehkint-stacked': ['ehattesaht', [0, 0, 512, 317], 'translate(120.45888 49.44039) scale(.72291 .722996)', { field: '#ffffff' }],
  'mowachaht-muchalaht-blue': ['mowachaht', null, ''],
  'mowachaht-muchalaht-logo': ['mowachaht', null, 'translate(26.47915 34.16004) scale(.5001008 .5004344)', { inks: { '#105595': '#981a23' } }],
  'namgis-named': ['namgis', null, 'translate(75.737 52.675) scale(.526707 .524857)',
    { inks: { '#ffffff': '#170c1c' }, field: '#ffffff' }],
  'spuzzum-emblem': ['spuzzum', null, ''],
  'spuzzum-horizontal': ['spuzzum', [206, 5, 390, 98], 'translate(217.96865 4.1225) scale(1.000668 1.004154)',
    { inks: { '#a0a0a0': '#a92c22', '#e8d7b5': '#e7d6b4', '#bc9a47': '#bb9947' } }],
  'namgis-emblem': ['namgis', null, 'translate(26.504 49.115) scale(.19368 .19316)', { disc: [90, 90, 81, '#e34c26'] }],
  'namgis-horizontal': ['namgis', [0, 0, 668, 425], 'scale(.212 .211764706)'],
  'wetsuweten-first-nation-white': ['wetsuweten', [124, 0, 236, 112], '', { wordsOnly: true }],
  'wetsuweten-first-nation-horizontal': ['wetsuweten', null, ''],
  'wetsuweten-first-nation-emblem': ['wetsuweten', null, 'translate(1.95 3.58) scale(.5513 .56505)'],
  'tobacco-plains-logo': ['tobacco-plains', [0, 0, 1126, 704], 'translate(320 216)'],
  'tobacco-plains-emblem': ['tobacco-plains', null, 'translate(7.6 7.6) scale(.364)'],
  'tobacco-plains-horizontal': ['tobacco-plains', [0, 0, 70, 100], 'translate(3 17) scale(.13)', { field: '#ffffff' }],
  'kitsumkalum-emblem': ['kitsumkalum', null, ''],
  'kitsumkalum-logo': ['kitsumkalum', [0, 60, 800, 169], 'translate(-6.1 60.5) scale(.477 .477)',
    { inks: { '#000000': '#2d2e2d', '#f05026': '#db4f33', '#ffffff': 'none', '#939598': '#2d2e2d' } }],
  'peters-white': ['peters', null, ''],
  'peters-shadow': ['peters', null, 'translate(86 57.5) scale(.66)', { shadow: { colour: '#ffffff', offset: [0, 5], opacity: 0.4 } }],
}

// Rectangles separate typesetting from an emblem. A circle isolates the central
// figure where lettering wraps around it. Keep the two masks complementary.
function mask(region, inside = true, field) {
  const regions = Array.isArray(region[0]) ? region : [region]
  return ({ data, info }) => {
    for (let y = 0; y < info.height; y++) {
      for (let x = 0; x < info.width; x++) {
        const hit = regions.some(([u, v, w, h]) => h === undefined
          ? (x + .5 - u) ** 2 + (y + .5 - v) ** 2 < w ** 2
          : x >= u && x < u + w && y >= v && y < v + h)
        if (hit !== inside) continue
        const i = (y * info.width + x) * 4
        if (field) data.fill(255, i, i + 4)
        else data[i + 3] = 0
      }
    }
  }
}

// The large registration symbol is separate from the figure. Neither
// 60-pixel header prints it. Separate its curves in the master as well.
function registration(core, show) {
  return core.replace(/fill="#231f20" d="([^"]+)"\/>/, (_, d) => {
    const mark = [], figure = []
    for (const path of svgpath(d).abs().toString().split(/(?=M)/)) {
      const [, x, y] = path.match(/^M([\d.-]+)[ ,]([\d.-]+)/)
      const symbol = x > 7730 && x < 8130 && y > 1190 && y < 1640
      ;(symbol ? mark : figure).push(path)
    }
    if (mark.length !== 4) throw Error('Check Seabird Island registration symbol')
    const sign = show ? `\n    <path id="registration" fill="#231f20" d="${mark.join('')}"/>` : ''
    return `fill="#231f20" d="${figure.join('')}"/>${sign}`
  })
}

const group = /  <g id="artwork"[^>]+>\n([\s\S]*?)\n  <\/g>/
const cached = new Map()
export function componentSource(key) {
  const family = uses[key]?.[0]
  return nativeSource(key) ?? sources[family]?.key
}

export async function shareParts(key, entry, byKey, vectors) {
  const published = nativeParts(key, vectors)
  if (published) {
    const { groups, shared, keep, field } = published
    const settings = { ...entry.settings }
    if (keep) settings.isolate = ({ data, info }) => {
      for (let i = 0; i < data.length; i += 4) {
        if (!keep(i / 4 % info.width, Math.floor(i / 4 / info.width))) data[i + 3] = 0
      }
    }
    const drawing = await draw({ ...entry, settings })
    if (field) groups.unshift(`  <path id="paper" fill="${field}" d="M0 0H${drawing.width}V${drawing.height}H0Z"/>`)
    if (keep) groups.push(drawing.svg.match(group)[0])
    if (key === 'snpinktn-header') {
      const upper = (r, y) => y < 204 && r < 15
      const name = await contour(drawing.native, (r, g, b, x, y, a) => upper(r, y) ? a / 255 : 0,
        { id: 'upper-name', fill: '#030303', scale: 3 })
      const rim = await contour(drawing.native, (r, g, b, x, y, a) => upper(r, y) ? 0 : a / 255,
        { id: 'name-and-rim', fill: '#221f20', scale: 3 })
      const field = await contour(drawing.native, (r, g, b, x, y, a) => (b - 32) / 49 * a / 255,
        { id: 'blue-field', fill: '#183151', scale: 3 })
      groups.unshift(name, rim, field)
    }
    if (key === 'lheidli-tenneh-logo') {
      const outline = await contour(drawing.native, (r, g, b, x, y, a) => a / 255,
        { id: 'keyline-and-letters', fill: '#ffffff', scale: 3 })
      const red = await contour(drawing.native, (r, g) => (r - g) / 161,
        { id: 'red-details', fill: '#bf1e2e', scale: 5, dust: 6 })
      groups.unshift(outline)
      groups.push(red)
    }
    drawing.svg = drawing.svg.replace(group, () => groups.join('\n'))
    drawing.shared = shared
    drawing.colours = new Set(Array.from(drawing.svg.matchAll(/fill="(#[a-f0-9]+)"/g), m => m[1])).size
    return drawing
  }
  const use = uses[key]
  if (!use || !byKey.has(sources[use[0]].key)) {
    const result = await draw(entry)
    if (entry.settings.opacity) result.svg = result.svg.replace('id="artwork"', `id="artwork" opacity="${entry.settings.opacity}"`)
    return result
  }
  const [family, region, matrix, { inks, field, disc, shadow, wordsOnly } = {}] = use
  const master = sources[family]
  if (!cached.has(family)) {
    const settings = { ...fitFor(master.key), crop: master.crop }
    if (master.inks) settings.inks = master.inks
    if (master.paths) settings.frameOnly = true
    if (master.radius) settings.isolate = mask(master.radius, false)
    cached.set(family, draw({ ...byKey.get(master.key), settings }))
  }
  const component = await cached.get(family)
  const settings = { ...entry.settings }
  if (!region) settings.frameOnly = true
  if (region) settings.isolate = mask(region, true, field)
  const outer = await draw({ ...entry, settings })
  let core = component.svg.match(group)[0].replace('id="artwork"', 'id="shared-emblem"').replaceAll('id="ink-', 'id="emblem-ink-')
  if (master.paths) core = core.replace('\n\n  </g>', '\n' + master.paths + '\n  </g>')
  if (family === 'seabird') core = registration(core, key === master.key)
  if (master.omit) core = core.split('\n').filter(line => !line.includes('fill="' + master.omit + '"')).join('\n')
  for (const [original, next] of Object.entries(inks ?? {})) core = core.replaceAll('fill="' + original + '"', 'fill="' + next + '"')
  const layers = []
  if (key === 'snuneymuxw-gold') core = core.replace('id="shared-emblem"', 'id="shared-emblem" opacity=".8254"')
  if (key === 'snuneymuxw-horizontal') layers.push('  <rect id="panel" fill="#ffffff" x="37" y="14" width="123" height="124"/>')
  // The white border is part of the horizontal layout alone. Preserve
  // the negative space of the standalone scene on transparent backgrounds.
  if (key === 'tkemlups-te-secwepemc-stacked') {
    layers.push(await contour(outer.native, (r, g, b, x, y, a) => y < 175 ? a / 255 : 0,
      { id: 'scene-paper', fill: '#ffffff', scale: 6, dust: 2 }))
  }
  if (key === 'wetsuweten-first-nation-stacked') {
    core = core.replace('id="emblem-ink-2" fill="#ffffff"',
      'id="emblem-ink-2" fill="none" stroke="#ffffff" stroke-width="34" stroke-linejoin="round"')
  }
  if (field && !region) layers.push(`  <path id="paper" fill="${field}" d="M0 0H${outer.width}V${outer.height}H0Z"/>`)
  if (region) layers.push(outer.svg.match(group)[0])
  if (key === 'mowachaht-muchalaht-logo') {
    layers.push(await contour(outer.native, (r, g, b, x, y, a) => x < 340 ? a / 255 : 0,
      { id: 'pale-surround', fill: '#f4f5f6', scale: 3 }))
  }
  if (key === 'namgis-named') {
    layers.push(await contour(outer.native, (r, g, b) => (255 - g) / 243,
      { id: 'lettering', fill: '#170c1c', scale: 5, dust: 3,
        component: ({ y, h }) => y + h < 66 || y > 268 }))
  }
  await lettering(layers, key, master.key, byKey.get(master.key), group)
  if (key === 'spuzzum-horizontal') {
    const words = byKey.get('spuzzum-wordmark')
    await lettering(layers, key, 'spuzzum-wordmark', words, group)
    outer.sharedWords = { source: words.id, sha256: words.logo.sha256 }
  }
  if (disc) layers.push(`  <circle id="disc" cx="${disc[0]}" cy="${disc[1]}" r="${disc[2]}" fill="${disc[3]}"${disc[4] ? ` opacity="${disc[4]}"` : ''}/>`)
  if (shadow) {
    const shade = core.replaceAll(shadow.colour, shadow.target ?? '#161616').replaceAll('id="', 'id="shadow-')
    layers.push(`  <g transform="translate(${shadow.offset.join(' ')}) ${matrix}" opacity="${shadow.opacity}">\n${shade}\n  </g>`)
  }
  if (!wordsOnly) layers.push(matrix ? `  <g transform="${matrix}">\n${core}\n  </g>` : core)
  outer.svg = outer.svg.replace(group, () => layers.join('\n'))
  outer.colours = new Set(Array.from(outer.svg.matchAll(/fill="(#[a-f0-9]+)"/g), m => m[1])).size
  if (key !== master.key) {
    outer.shared = { source: byKey.get(master.key).id, sha256: component.sourceSha256 }
  }
  return outer
}
