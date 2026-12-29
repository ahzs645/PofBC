import { drawing, lettering, ordinal, path, plate, put, rect, sign, split, styled, white } from './layout.js'
import { guideArrows } from './icons/arrows.js'
import { mark } from './icons/marks.js'

// A compass point after the street type is a separate part of these names.
const parts = (name) => {
  const [, road, direction] = /^(.*)\s+(North|South|East|West|[NSEW]\.?)$/i.exec(name.trim()) ?? []
  return { ...split(road ?? name), compass: direction?.[0].toUpperCase() ?? '' }
}

// The outer end has the coloured panel. Birch faces the camera. First crosses behind it.
const hundredMile = ({ name, side = '' }) => {
  const { street, type } = split(name)
  const text = lettering([street, type].filter(Boolean).join(' '), 'Roboto Slab', 70, .016)
  const width = Math.max(908, text.width + 394)
  const d = plate(width, 180, .18, '#f4f5f1', 0)
  const right = /^r/i.test(side)
  path(d, right ? `M${width} 0h-291q117 12 165 180h126Z` : 'M0 0H291Q174 12 126 180H0Z', '#47c498')
  rect(d, right ? width - 35 : 0, 0, 35, 180, 0, '#21385b')
  put(d, text, width / 2 + (right ? -75 : 75), 124, '#192d4c', 'center')
  return d
}

const burnsLake = ({ name }) => {
  const { street, type } = split(name)
  return sign({
    height: 150, minWidth: 810, pad: 50, field: '#008d83', ink: white, face: 'gothic-b', ribs: 10,
    rows: [{ cells: [
      { text: 'name', cap: 103, y: 129, caps: true, track: .02 },
      { text: 'name2', cap: 74, y: 109, gap: 95, caps: true }
    ] }]
  }, { name: street.replace(/\bLake$/i, 'LK'), name2: type })
}

const revelstoke = ({ name }) => {
  const { street, type, compass } = parts(name)
  return sign({
    height: 160, minWidth: 770, pad: 56, field: '#252735', ink: white, face: 'Arimo', ribs: 11,
    rows: [{ cells: [
      { text: 'name', cap: 85, y: 122, caps: true }, { text: 'name2', cap: 55, y: 92, gap: 35, caps: true },
      { text: 'name3', cap: 85, y: 122, gap: 27 }
    ] }]
  }, { name: street, name2: type, name3: compass })
}

const portAlberni = styled({
  height: 150, minWidth: 641, pad: 38, field: '#114a84', ink: white, face: 'gothic-b', types: 'short', ribs: 8,
  rows: [{ align: 'spread', cells: [
    { text: 'street', cap: 101, y: 125, caps: true },
    [{ text: 'type', cap: 45, y: 69, gap: 33, caps: true }, { text: 'block', cap: 40, y: 121, gap: 33 }]
  ] }]
})

const oakBay = styled({
  height: 150, minWidth: 674, pad: 35, field: '#205444', ink: white, face: 'gothic-c', types: 'short',
  borders: [{ inset: 0, width: 16, color: '#1d2c34' }],
  rows: [{ cells: [{ text: 'street', cap: 85, y: 109 }, { text: 'type', cap: 44, y: 72, gap: 17 }] }]
})

// Baker Street has a two-line serif sign. Its cross street has an arched cap and a separate
// historical name field. Leave the cap unlettered where the photograph cannot resolve it.
const baker = styled({
  height: 228, minWidth: 580, pad: 51, field: '#087b64', ink: white, face: 'Tinos Bold', types: 'full',
  borders: [{ inset: 0, width: 7 }],
  rows: [
    { cells: [{ text: 'street', cap: 94, y: 114, caps: true, track: .018 }] },
    { cells: [{ text: 'type', cap: 65, y: 201, caps: true }] }
  ]
})

const avenue = ({ name, name2 = '' }) => {
  const { street, full, compass } = parts(name)
  const { number, suffix } = ordinal(street)
  const words = [
    lettering(number.toUpperCase(), 'gothic-c', 96),
    lettering(suffix.toUpperCase(), 'gothic-c', 50),
    lettering([full, compass].filter(Boolean).join(' ').toUpperCase(), 'gothic-c', 96)
  ]
  const lower = lettering(name2.toUpperCase(), 'gothic-c', 42)
  const span = words[0].width + words[1].width + words[2].width + 36
  const width = Math.max(612, span + 56, lower.width + 84)
  const d = drawing(width, 207, .207, 63)
  const field = '#107d60'
  const arch = (inset) => `M${inset} ${63 + inset}H${width * .18}Q${width * .5} ${-63 + inset} ${width * .82} ${63 + inset}H${width - inset}V${270 - inset}H${inset}Z`
  path(d, arch(0), white)
  path(d, arch(6), field)
  mark(d, 'cranbrook', width / 2, 50, 22)
  const x = (width - span) / 2
  put(d, words[0], x, 181, white)
  put(d, words[1], x + words[0].width + 5, 135, white)
  put(d, words[2], x + words[0].width + words[1].width + 36, 181, white)
  rect(d, 24, 194, width - 48, 4, 0, white)
  put(d, lower, width / 2, 248, white, 'center')
  return d
}

// At the two remaining signs photographed before replacement, only the sign with a
// second name puts its ordinal in brackets and abbreviates STREET.
const kootenay = ({ name, name2 = '' }) => {
  const { street, type, full, compass } = parts(name)
  const { number, suffix } = ordinal(name2 || street)
  return sign({
    height: 152, minWidth: 625, pad: 39, field: name2 ? '#0a5baf' : '#103f9b', ink: white, face: 'gothic-c',
    ribs: name2 ? 13 : 0,
    rows: [{ cells: [
      ...(name2 ? [{ text: 'street', cap: 83, y: 119, caps: true }, { text: '=(', cap: 98, y: 127, gap: 36 }] : []),
      { text: 'name2', cap: name2 ? 83 : 97, y: name2 ? 119 : 125, gap: 10, caps: true },
      { text: 'name3', cap: 49, y: name2 ? 86 : 78, gap: 6, caps: true },
      ...(name2 ? [{ text: '=)', cap: 98, y: 127, gap: 11 }] : []),
      { text: 'district', cap: name2 ? 83 : 97, y: name2 ? 119 : 125, caps: true, gap: 55 }
    ] }]
  }, { name: name2 ? street : '', name2: number, name3: suffix, district: [name2 ? type : full, compass].filter(Boolean).join(' ') })
}

const bakerSignal = styled({
  height: 300, minWidth: 1110, pad: 82, field: '#086559', ink: white, face: 'gothic-c', types: 'short',
  rows: [{ cells: [{ text: 'street', cap: 184, y: 242, caps: true }, { text: 'type', cap: 184, y: 242, caps: true, gap: 98 }] }]
})

const saanichSignal = ({ name, name2, block = '', block2 = '' }) => {
  const pair = Boolean(name2)
  const row = (second, y, side) => ({
    cells: [
      { text: second ? 'street2' : 'street', cap: 161, y: y + 201 },
      [
        { text: second ? 'type2' : 'type', cap: 70, y: y + 104, gap: 39 },
        { text: second ? 'name3' : 'block', cap: 68, y: y + 203, gap: 39 }
      ]
    ],
    arrow: side && { side, size: 128, y: y + 141 }
  })
  const d = sign({
    height: pair ? 550 : 275, minWidth: 1010, pad: 47, field: '#106052', ink: white, types: 'short', face: 'guide-narrow',
    bands: pair ? [{ y: 273, height: 5, color: white }] : [],
    rows: pair ? [row(false, 0, 'right'), row(true, 275, 'left')] : [row(false, 0)]
  }, { name, name2, block, name3: block2 })
  return pair ? guideArrows(d, ['arrow-bc-right', 'arrow-bc-left']) : d
}

export const intersections = {
  'coquitlam-mall': styled({
    height: 300, minWidth: 845, pad: 90, radius: 0, field: '#113873', ink: white,
    face: 'gothic-c', types: 'full', plate: { color: '#d5dcdb', inset: 29, radius: 0 },
    rows: [{ cells: [{ text: 'name', cap: 119, y: 212, caps: true, track: .055 }] }]
  }),
  '100-mile-house': hundredMile, 'burns-lake': burnsLake, revelstoke, 'port-alberni': portAlberni, 'oak-bay-frame': oakBay,
  'cranbrook-baker': baker, 'cranbrook-avenue': avenue, 'cranbrook-signal': bakerSignal, 'cranbrook-north': kootenay,
  'cranbrook-tenth': kootenay, 'saanich-signal': saanichSignal, 'saanich-turns': saanichSignal
}
