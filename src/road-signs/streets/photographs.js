import { black, white, center, drawing, fit, hung, lettering, ordinal, path, plate, put, rect, sign, split, styled, towns } from './layout.js'
import { punjabi } from './lettering.js'
import { mark } from './icons/marks.js'

// Photographic records describe the particular intersection shown. The examples in
// records.js distinguish a photograph from a city-wide specification.
const harbour = '#086f60'
const navy = '#073670'
const capitals = (field, options = {}) => styled({
  height: 150, minWidth: 560, pad: 48, field, ink: white, face: 'gothic-c', types: 'short',
  rows: [{ cells: [{ text: 'street', cap: 94, y: 123, caps: true }, { text: 'type', cap: 78, y: 117, caps: true }] }],
  ...options
})
const trail = capitals('#0774b6', {
  ribs: 13, face: 'gothic-b',
  rows: [{ cells: [{ text: 'street', cap: 99, y: 125, caps: true }, { text: 'type', cap: 99, y: 125, caps: true, gap: 62 }] }]
})
const wilson = capitals('#123474', {
  ribs: 12, minWidth: 675, face: 'Arimo Medium',
  rows: [{ cells: [{ text: 'name', cap: 91, y: 121, caps: true, track: .05 }] }]
})
const oldTown = capitals('#125842', {
  height: 200, radius: 7, pad: 27, minWidth: 684, face: 'gothic-b', borders: [{ inset: 12, width: 5, radius: 5 }],
  art: (d) => mark(d, 'sicamous', 87, 101, 110, 60),
  rows: [{ left: 154, cells: [
    { text: 'street', cap: 95, y: 149, caps: true, track: .04 },
    { text: 'type', cap: 53, y: 109, caps: true, gap: 44 }
  ] }]
})

// On the Mission sign the upper arrow sits beside ROUTE 11, well inside the left edge.
const mission = ({ name, name2 = '' }) => {
  const { street, type } = split(name)
  const top = lettering(name2.toUpperCase(), 'gothic-c', 133)
  const main = lettering(street.toUpperCase(), 'gothic-c', 139)
  const suffix = lettering(type === 'Connector' ? 'CONN' : type.toUpperCase(), 'gothic-c', 64)
  const width = Math.max(1720, top.width + 440, main.width + suffix.width + 493)
  const d = plate(width, 414, .414, '#067a5c', 6)
  const left = (width - top.width - 249) / 2
  const lower = (width - main.width - suffix.width - 342) / 2
  if (name2) {
    mark(d, 'arrow-bc-left', left + 93, 110, 195)
    put(d, top, left + 249, 182, white)
  }
  put(d, main, lower, 370, white)
  put(d, suffix, lower + main.width + 48, 306, white)
  mark(d, 'arrow-bc-right', width - lower - 93, 302, 195)
  return d
}
const larryFisher = capitals(black, {
  borders: [{ inset: 0, width: 6 }], pad: 25, face: 'gothic-c',
  rows: [{ cells: [{ text: 'street', cap: 94, y: 122, caps: true }, { text: 'type', cap: 50, y: 75, caps: true, gap: 24 }] }]
})
const surreyCorner = capitals('#006950', {
  radius: 9, minWidth: 485, pad: 35,
  rows: [{ align: 'spread', cells: [{ text: 'street', cap: 96, y: 118, caps: true }, { text: 'type', cap: 78, y: 103, caps: true }] }]
})
const guruNanak = ({ name, name2 = '', name3 = '' }) => {
  const base = towns.surrey({ name })
  if (!name2 && !name3) return base
  const strip = plate(base.width, 151, .151, white, 9)
  rect(strip, 10, 0, strip.width - 20, 141, 5, '#232127')
  put(strip, fit(lettering(name2.toUpperCase(), 'Tinos Bold', 54, 0, .74), strip.width - 56), strip.width / 2, 62, white, 'center')
  center(strip, fit(punjabi(name3, 77), strip.width - 68), 121, white)
  return hung(base, strip)
}

const poppy = (field, kind) => (input) => {
  const clinton = kind === 'clinton'
  const richmond = kind === 'richmond'
  return sign({
    height: 160, minWidth: clinton ? 490 : 552, pad: 38, field, ink: white, face: 'gothic-c', types: clinton ? 'full' : 'short',
    radius: clinton ? 1 : 13, borders: [{ inset: 0, width: 5 }],
    rows: [{ left: 146, align: 'spread', cells: [
      { text: 'street', cap: 100, y: 131, caps: clinton || richmond, stretch: richmond ? .91 : 1 },
      richmond
        ? [{ text: 'type', caps: true, cap: 44, y: 65, gap: 26 }, { text: 'block', cap: 43, y: 132, gap: 26 }]
        : { text: 'type', caps: clinton, cap: clinton ? 76 : 54, y: 121, gap: 25 }
    ] }],
    art: (d) => mark(d, richmond ? 'poppy-richmond' : clinton ? 'poppy-compact' : 'poppy-main', 79, 80, 108)
  }, input)
}

const vernon = ({ name }) => {
  const { street, type } = split(name)
  const { number, suffix } = ordinal(street)
  return sign({
    height: 300, minWidth: 766, pad: 36, field: navy, ink: white, face: 'gothic-c', radius: 10,
    rows: [{ cells: [
      { text: 'name', cap: 195, y: 248, caps: true }, { text: 'name2', cap: 68, y: 111, gap: 6, caps: true },
      { text: 'name3', cap: 195, y: 248, caps: true, gap: 23 }
    ] }]
  }, { name: number, name2: suffix, name3: type })
}

const pittMeadows = styled({
  height: 300, minWidth: 1100, pad: 100, field: '#096597', ink: white, face: 'gothic-d', types: 'short',
  borders: [{ inset: 0, width: 24, color: '#303c42' }, { inset: 24, width: 19 }],
  rows: [{ cells: [{ text: 'street', cap: 152, y: 222, caps: true }, { text: 'type', cap: 61, y: 142, gap: 26, caps: true }] }]
})
const portMoody = styled({
  height: 300, minWidth: 1190, pad: 60, field: harbour, ink: white, face: 'guide-middle', types: 'short',
  rows: [{ cells: [{ text: 'street', cap: 153, y: 218 }, { text: 'type', cap: 75, y: 134, gap: 30 }] }]
})

const babich = styled({
  height: 300, minWidth: 1110, pad: 70, radius: 16, field: '#147cc3', ink: white, face: 'guide-middle', types: 'short',
  borders: [{ inset: 0, width: 13 }],
  rows: [{ cells: [{ text: 'street', cap: 165, y: 230 }, { text: 'type', cap: 83, y: 181, gap: 51 }] }]
})
const lonsdale = styled({
  height: 300, minWidth: 1280, pad: 50, field: '#127055', ink: white, face: 'guide-middle', types: 'short',
  rows: [{ cells: [{ text: 'street', cap: 206, y: 259 }, { text: 'type', cap: 87, y: 135, gap: 45 }] }]
})
const parksville = styled({
  height: 300, minWidth: 1040, pad: 52, field: '#899441', ink: white, face: 'guide-narrow', types: 'short',
  bands: [{ color: white, y: 79, height: 5 }],
  art: (d) => mark(d, 'parksville', d.width / 2, 40, 73),
  rows: [{ cells: [{ text: 'street', cap: 139, y: 262 }, { text: 'type', cap: 139, y: 262, gap: 51 }] }]
})
const delta = capitals('#0c855e', {
  height: 250, minWidth: 1000, face: 'gothic-c', types: 'full', pad: 50,
  rows: [{ cells: [{ text: 'name', cap: 160, y: 203, caps: true }] }]
})

// A street can have no exit for cars while retaining a connection on foot or by bike.
const colwood = ({ name, district = '', name2 = '' }) => {
  const { street, type } = split(name)
  const main = lettering(street, 'gothic-c', 121)
  const suffix = lettering(type, 'gothic-c', 75)
  const [first, ...other] = district.trim().toUpperCase().split(/\s+/)
  const warning = [first, other.join(' ')].filter(Boolean).map((line) => fit(lettering(line, 'Arimo Medium', 54), 143))
  const exit = warning.length ? 183 : 0
  const connection = lettering(name2.toUpperCase(), 'gothic-c', 34)
  const end = name2 ? Math.max(259, connection.width + 86) : 0
  const blue = Math.max(579, main.width + suffix.width + 256)
  const d = plate(blue + exit + end + 26, 202, .202, white, 4)
  rect(d, 13, 15, blue, 172, 3, '#214883')
  mark(d, 'castle', 107, 109, 157, 82)
  put(d, main, 203, 153, white)
  put(d, suffix, 229 + main.width, 129, white)
  if (exit) {
    rect(d, blue + 25, 15, exit - 12, 172, 2, '#eab036')
    warning.forEach((run, i) => put(d, run, blue + 19 + exit / 2, warning.length === 1 ? 128 : 89 + i * 72, black, 'center'))
  }
  if (end) {
    const x = blue + exit + 25
    path(d, `M0 0H${end - 81}L${end - 12} 86L${end - 81} 172H0Z`, '#078258', 0, x, 15)
    put(d, fit(connection, end - 93), x + (end - 72) / 2, 64, white, 'center')
    mark(d, 'walker-adye', x + (end - 72) / 2 - 49, 119, 56, 91)
    mark(d, 'bicycle-adye', x + (end - 72) / 2 + 42, 121, 113, 74)
  }
  return d
}

const silkRoad = ({ name, block = '', district = '' }) => {
  const { street, type } = split(name)
  const main = lettering([street, type].filter(Boolean).join(' '), 'Overpass', 114, .035, .87)
  const route = lettering(district.toUpperCase(), 'Arimo Medium', 37, .56)
  const number = lettering(String(block), 'Arimo Medium', 49)
  const w = Math.max(1060, main.width + number.width + 275, route.width + 412)
  const h = district ? 66 : 0
  const d = drawing(w, 175, .175, h)
  const x = w - 162 - number.width / 2
  if (district) {
    path(d, `M145 0H${w - 258}L${w - 164} ${h / 2}L${w - 258} ${h}H145Z`, '#ae2528')
    put(d, route, (w - 225) / 2, 52, white, 'center')
    rect(d, w - 345, 5, 57, 57, 4, '#09825e')
    mark(d, 'walker-silk', w - 316, 33, 32, 45)
  }
  rect(d, 0, h, w, 175, 1, black)
  put(d, main, 84, h + 134, white)
  put(d, number, x, h + 79, white, 'center')
  rect(d, x - 32, h + 93, 64, 60, 5, '#09825e')
  mark(d, 'bicycle-silk', x, h + 123, 55)
  return d
}

const rotary = ({ name, district = '' }) => {
  const { street, type } = split(name)
  const main = lettering([street, type && `${type}.`].filter(Boolean).join(' '), 'Arimo Medium', 168)
  const tab = lettering(district.toUpperCase(), 'Arimo Medium', 55, .12)
  const w = Math.max(1570, main.width + 431, tab.width + 542)
  const d = drawing(w, 260, .26, district ? 101 : 0)
  const y = d.plate.y
  if (district) {
    rect(d, w - 1300, 0, 932, 101, 14, white)
    rect(d, w - 1284, 13, 900, 88, 8, '#e3a446')
    mark(d, 'rotary', w - 1234, 57, 66)
    put(d, fit(tab, 788), w - 801, 81, '#342021', 'center')
  }
  rect(d, 0, y, w - 337, 260, 2, '#1b1d2c')
  put(d, main, (w - 337) / 2, y + 204, white, 'center')
  rect(d, w - 337, y, 337, 260, 2, '#136967')
  path(d, 'M0 246L299 6', white, 4, w - 326, y)
  mark(d, 'walker-seventh', w - 255, y + 79, 104, 129)
  mark(d, 'bicycle-seventh', w - 116, y + 185, 170, 101)
  return d
}

// On the 2011 plates, only the ordinal suffix is raised.
const newWestSignals = ({ name }) => {
  const { street, type } = split(name)
  const { number, suffix } = ordinal(street)
  const main = lettering(number.toUpperCase(), 'Arimo Medium', 188, 0, 1.18)
  const raised = lettering(suffix.toUpperCase(), 'Arimo Medium', 106, 0, 1.22)
  const end = lettering(type ? type.toUpperCase() + '.' : '', 'Arimo Medium', 188, 0, 1.2)
  const gap = suffix ? 10 : 0
  const space = type ? (suffix ? 30 : 64) : 0
  const lineWidth = main.width + gap + raised.width + space + end.width
  const d = plate(lineWidth + 76, 260, .26, '#113476', 8)
  rect(d, 7, 7, d.width - 14, 246, 5, white, 14)
  const x = 38 + main.width + gap
  put(d, main, 38, 225, white)
  put(d, raised, x, 143, white)
  put(d, end, x + raised.width + space, 225, white)
  return d
}

const uptown = ({ name }) => {
  const { street, type } = split(name)
  const main = lettering(street.toUpperCase(), 'gothic-c', 154, -.018, 1.05)
  const end = lettering(type.toUpperCase(), 'gothic-c', 154, -.018, 1.05)
  const width = main.width + (type ? 39 + end.width : 0)
  const d = plate(Math.max(1220, width + 570), 290, .29, '#066eaa', 10)
  rect(d, 6, 6, 411, 278, 5, '#0a3256')
  rect(d, 412, 8, 9, 274, 0, white)
  rect(d, 6, 6, d.width - 12, 278, 7, white, 12)
  mark(d, 'uptown', 213, 145, 334, 246)
  const x = (d.width + 419 - width) / 2
  put(d, main, x, 222, white)
  if (type) put(d, end, x + main.width + 39, 222, white)
  return d
}

const rose = styled({
  height: 460, minWidth: 1470, pad: 61, radius: 22, field: '#2b64ab', ink: white, types: 'short', face: 'guide-middle',
  borders: [{ inset: 0, width: 13 }], bands: [{ y: 258, height: 11, color: white }],
  art: (d) => mark(d, 'arrow-rose', 214, 358, 241, 154),
  rows: [
    { align: 'spread', cells: [
      { text: 'street', cap: 169, y: 212, caps: true },
      [{ text: 'type', cap: 68, y: 111, caps: true }, { text: 'block', cap: 70, y: 214 }]
    ] },
    { left: 420, cells: [
      { text: '=(', cap: 124, y: 418 }, { text: 'street2', cap: 112, y: 403, gap: 20 },
      { text: '=AV', cap: 44, y: 338 }, { text: '=)', cap: 124, y: 418, gap: 15 }
    ] }
  ]
})

export const photographs = {
  'kamloops-spurraway': styled({
    height: 150, minWidth: 955, pad: 65, field: '#127466', ink: white, face: 'Arimo', types: 'short',
    rows: [{ align: 'spread', cells: [
      { text: 'street', cap: 94, y: 121, caps: true, stretch: .84, track: -.01 },
      [{ text: 'block', cap: 46, y: 69, gap: 37 }, { text: 'type', cap: 46, y: 125, caps: true }]
    ] }]
  }),
  'kamloops-signal': styled({
    height: 290, minWidth: 842, pad: 64, radius: 17, field: '#086f57', ink: white, face: 'gothic-c', types: 'short',
    borders: [{ inset: 0, width: 10 }],
    rows: [{ cells: [{ text: 'street', cap: 166, y: 230, caps: true }, { text: 'type', cap: 166, y: 230, caps: true, gap: 67 }] }]
  }),
  colwood, 'mission-connector': mission, 'sicamous-old-town': oldTown,
  'abbotsford-signal': babich, 'north-vancouver-city': lonsdale, 'delta-signal': delta, 'parksville-signal': parksville,
  'surrey-corner': surreyCorner, 'surrey-fisher': larryFisher, 'surrey-guru-nanak': guruNanak,
  'richmond-poppy': poppy('#397868', 'richmond'), 'chilliwack-poppy': poppy('#00866a', 'chilliwack'),
  'clinton-vimy': poppy('#096e48', 'clinton'), 'port-moody': portMoody,
  'new-westminster-signals': newWestSignals, 'new-westminster-uptown': uptown,
  'kamloops-victoria': styled({
    height: 300, minWidth: 990, pad: 68, radius: 17, field: '#136b59', ink: white, types: 'short', face: 'gothic-d',
    borders: [{ inset: 0, width: 8 }],
    rows: [{ cells: [{ text: 'street', cap: 148, y: 224, caps: true }, { text: 'type', cap: 93, y: 209, caps: true, gap: 50 }] }]
  }),
  'duncan-craig': styled({
    height: 150, minWidth: 680, pad: 48, field: white, ink: '#141418', types: 'short', face: 'Arimo Medium',
    rows: [{ cells: [{ text: 'street', cap: 93, y: 106 }, { text: 'type', cap: 54, y: 68, gap: 27 }] }]
  }),
  'pitt-meadows': pittMeadows, 'new-westminster-crosstown': rotary,
  'penticton-corner': capitals('#08459a', { ribs: 11 }), 'vernon-signal': vernon,
  'vancouver-silk-road': silkRoad, 'kelowna-guisachan': rose, kitimat: wilson, trail
}
