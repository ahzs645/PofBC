import { black, blue, green, white, fit, lettering, plate, put, rect, sign, split, styled } from './layout.js'
import { mark } from './icons/marks.js'

// These use the same grammar of lettering, rows and stacks as the library’s municipal blades.
// Dimensions from text alone and assumed sizes are identified alongside the individual records.
const street = (cap, y, more) => ({ text: 'street', cap, y, ...more })
const type = (cap, y, more) => ({ text: 'type', cap, y, ...more })
const block = (cap, y, more) => ({ text: 'block', cap, y, ...more })
const simple = (field, face, height, cap, y, more) => styled({
  height, minWidth: 3 * height, pad: height / 4, field, ink: white, face, types: 'short',
  rows: [{ cells: [street(cap, y), type(cap, y)] }], ...more
})

// Burnaby's 911 diagram puts N. on the name line on the old sign, beside AVE on the new one.
const burnaby = (input) => {
  const name = input.name.replace(/^North\s+/i, 'N. ')
  const { street: road, type: suffix } = split(name.replace(/\s+(North|N\.?)$/i, ''))
  const north = /\s+(North|N\.?)$/i.test(name) && suffix
  return sign({
    height: 200, minWidth: 765, pad: 52, field: '#00664c', ink: white, face: 'Overpass',
    rows: [{ align: 'spread', cells: [
      { text: 'name', cap: 79, y: 137, caps: true, stretch: .92 },
      [{ text: 'name2', cap: 34, y: 88, caps: true, gap: 35 }, block(34, 145, { gap: 35 })]
    ] }]
  }, { ...input, name: road, name2: north ? `${suffix} N.` : suffix })
}

const burnabyOverhead = styled({
  height: 300, minWidth: 1260, pad: 30, field: '#03846a', ink: white, face: 'gothic-c', types: 'short',
  rows: [{ align: 'spread', cells: [street(224, 264, { caps: true, stretch: .84 }),
    [type(94, 134, { caps: true, gap: 30 }), block(96, 268, { gap: 30 })]] }]
})

const westwood = styled({
  height: 170, minWidth: 700, pad: 38, radius: 17, field: '#057967', ink: white, face: 'guide-middle', types: 'short',
  borders: [{ inset: 0, width: 6 }],
  rows: [{ align: 'spread', cells: [street(100, 132), [type(51, 76), block(47, 137)]] }]
})
const westwoodOverhead = styled({
  height: 310, minWidth: 1230, pad: 87, radius: 8, field: '#075f9e', ink: white, face: 'guide-middle', types: 'short',
  borders: [{ inset: 0, width: 26, color: '#192938' }, { inset: 26, width: 15, radius: 14 }],
  rows: [{ cells: [street(156, 232, { track: .05 }), type(80, 150, { gap: 30 })] }]
})

// Richmond SD_ST-NAME specifies four lengths. Select a blank before fitting the name.
const richmondArm = ({ name }) => {
  const { street, type } = split(name)
  const main = lettering(street, 'guide-middle', 213, .02)
  const suffix = lettering(type, 'guide-middle', 92)
  const lengths = [1219, 1372, 1524, 1676]
  const width = lengths.find((n) => n >= main.width + suffix.width + 214) ?? lengths.at(-1)
  const run = fit(main, width - suffix.width - 178)
  const start = (width - run.width - suffix.width - 38) / 2
  const d = plate(width, 381, .381, white, 9)
  rect(d, 26, 24, width - 52, 325, 58, green)
  put(d, run, start, 301, white)
  put(d, suffix, start + run.width + 38, 156, white)
  put(d, lettering('RICHMOND', 'Arimo Medium', 19), width - 74, 374, black, 'right')
  return d
}

// The address on Tolmie reads “Av”. The schematic C18SS shows “St” without a full stop.
const saanich = (input) => {
  const { street: road, type: suffix } = split(input.name)
  return sign({
    height: 150, minWidth: 457, pad: 18, field: '#087a6c', ink: white, face: 'gothic-c',
    rows: [{ align: 'spread', cells: [
      { text: 'name', cap: 110, y: 129, stretch: .91 },
      [{ text: 'name2', cap: 45, y: 70, gap: 14 }, block(32, 124, { gap: 14, face: 'gothic-d' })]
    ] }]
  }, { ...input, name: road, name2: suffix === 'Ave' ? 'Av' : suffix })
}

const campbellRiver = styled({
  height: 150, minWidth: 625, pad: 105, ribs: 14, field: white, ink: black, face: 'Arimo Medium', types: 'short',
  rows: [{ align: 'spread', left: 72, cells: [
    street(81, 113, { caps: true }), [type(32, 57, { caps: true }), block(32, 122)]
  ] }]
})

// Comox R19 gives a nominal 150 mm height and lengths from 16 to 32 inches.
const comox = ({ name }) => {
  const { street, type } = split(name)
  const run = lettering([street, type].filter(Boolean).join(' ').toUpperCase(), 'Arimo Medium', 100, 0, .8)
  const width = Math.min(16, Math.max(8, Math.ceil((run.width + 193) / 50.8))) * 50.8
  const d = plate(width, 150, .15, '#084d9d', 1)
  for (const y of [15, 132]) rect(d, 0, y, width, 3, 0, '#053f82')
  mark(d, 'ship', 89, 75, 105, 110)
  put(d, fit(run, width - 193), (width + 134) / 2, 125, white, 'center')
  return d
}

const sooke = (privateRoad) => styled({
  height: 152.4, radius: 0, minWidth: privateRoad ? 850 : 762, pad: privateRoad ? 48 : 29,
  field: privateRoad ? '#2e5198' : '#00983e', ink: white, face: 'Arimo Medium', types: 'short',
  rows: [{ align: 'spread', cells: [
    street(privateRoad ? 89 : 95, 121, { stretch: .78 }),
    [type(43, 63, { gap: 53 }), block(42, 126)]
  ] }]
})

// CR-R19 gives two named and dimensioned examples. The city mark precedes the street name.
const campbellSignal = ({ name }) => {
  const parts = split(name)
  const main = lettering(parts.street, 'Arimo Medium', 153)
  const suffix = lettering(parts.type, 'Arimo Medium', 61)
  const fixed = parts.street === 'S.Dogwood' ? 1580 : parts.street === 'S. Alder' ? 1300 : undefined
  const width = fixed ?? Math.max(1300, main.width + suffix.width + 435)
  const d = plate(width, 300, .3, white, 14)
  const typeRun = fit(suffix, width - 500)
  const nameRun = fit(main, width - 410 - typeRun.width)
  const x = 330 + (width - 410 - typeRun.width - nameRun.width) / 2
  rect(d, 10, 10, width - 20, 280, 13, '#08679f')
  mark(d, 'campbell', 173, 150, 251, 240)
  put(d, nameRun, x, 215, white)
  put(d, typeRun, x + nameRun.width + 35, 128, white)
  return d
}

// Table 4-2 limits every blade, including those on private roads, to 400–800 mm long.
const langford = (height, reserved, privateRoad = false) => ({ name, district = '' }) => {
  const { street: road, type: suffix } = split(name)
  const text = [road, suffix].filter(Boolean).join(' ').toLocaleUpperCase('en-CA')
  const run = lettering(text, 'Arimo Medium', 100, 0, .83)
  const width = Math.min(800, Math.max(400, Math.ceil((run.width + 52 + reserved) / 50) * 50))
  const d = plate(width, height, height / 1000, privateRoad ? '#115199' : white, 0)
  if (!privateRoad) {
    const mono = height === 150 && district.trim().toLowerCase() === 'black'
    mark(d, mono ? 'langford-black' : 'langford', 11 + reserved / 2, height / 2, reserved, height - 16)
  }
  put(d, fit(run, width - 44 - reserved), (width + reserved) / 2, (height + 100) / 2, privateRoad ? white : black, 'center')
  return d
}

const penticton = styled({
  height: 300, minWidth: 1150, pad: 60, field: '#192952', ink: white, face: 'gothic-b', types: 'short',
  borders: [{ inset: 7, width: 7 }],
  rows: [{ cells: [street(201, 246, { caps: true }), type(159, 246, { caps: true, gap: 34 })] }]
})
const sunPeaks = styled({
  height: 150, minWidth: 565, pad: 33, field: '#125849', ink: white, face: 'gothic-c', types: 'short',
  rows: [{ align: 'spread', cells: [street(90, 111, { track: .02 }), type(49, 93, { gap: 48, face: 'gothic-d' })] }]
})
const roper = styled({
  height: 150, minWidth: 580, pad: 100, radius: 9, field: '#14513c', ink: white, face: 'gothic-b', types: 'stop',
  rows: [{ cells: [street(74, 112, { caps: true, track: .085 }), type(74, 112, { caps: true, track: .085 })] }]
})
const ubcFormer = styled({
  height: 200, minWidth: 650, pad: 36, field: '#134e87', ink: white, face: 'gothic-c', types: 'stop',
  art: (d) => mark(d, 'ubc', 73, 100, 104, 150),
  rows: [{ align: 'spread', left: 131, cells: [street(121, 155), [type(59, 88), block(57, 166)]] }]
})

export const municipal = {
  burnaby, 'burnaby-overhead': burnabyOverhead,
  'north-vancouver-mixed': styled({
    height: 150, pad: 26, minWidth: 600, radius: 0, field: white, ink: black, face: 'gothic-c', types: 'short',
    rows: [{ align: 'spread', stack: 'right', cells: [
      street(83, 110, { track: .09 }), [type(48, 66, { gap: 48 }), block(45, 129, { gap: 48 })]
    ] }]
  }),
  'westwood-street': westwood, 'westwood-overhead': westwoodOverhead,
  'richmond-overhead': richmondArm,
  'chilliwack-overhead': simple(white, 'guide-middle', 300, 181, 230, { ink: '#096444' }),
  saanich, comox, sooke: sooke(false), 'sooke-private': sooke(true),
  'north-saanich': simple(blue, 'Arimo Medium', 150, 89, 119),
  'campbell-river': campbellRiver, 'campbell-river-signal': campbellSignal,
  langford: langford(150, 120), 'langford-collector': langford(230, 164), 'langford-private': langford(150, 0, true),
  penticton, 'sun-peaks': sunPeaks, 'bonaparte-roper': roper, 'ubc-vancouver-former': ubcFormer,
  'lake-country': simple(green, 'gothic-c', 150, 91, 116),
  'lake-country-strata': simple(blue, 'gothic-c', 150, 91, 116),
  'west-kelowna': simple(green, 'guide-middle', 150, 90, 116),
  'coldstream-signal': simple(green, 'guide-middle', 400, 250, 311),
  'summerland-signal': simple(green, 'guide-middle', 400, 250, 311)
}
